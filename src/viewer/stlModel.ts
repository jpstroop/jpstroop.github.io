import type { BufferGeometry } from "three";
import { STLLoader } from "three/examples/jsm/loaders/STLLoader.js";

const HEADER_BYTES = 80;
const COUNT_BYTES = 4;
const FACET_BYTES = 50;

/** A model's file that couldn't be fetched, or that isn't a whole binary STL. */
export class ModelFileError extends Error {
  override readonly name = "ModelFileError";
}

async function fetchBytes(url: string, signal: AbortSignal): Promise<ArrayBuffer> {
  try {
    const response = await fetch(url, { signal });
    if (!response.ok) {
      throw new ModelFileError(`${url} answered with status ${response.status}.`);
    }
    return await response.arrayBuffer();
  } catch (error: unknown) {
    if (error instanceof TypeError) {
      throw new ModelFileError(`${url} couldn't be fetched.`, { cause: error });
    }
    throw error;
  }
}

function isBinaryStl(bytes: ArrayBuffer): boolean {
  const start = HEADER_BYTES + COUNT_BYTES;
  if (bytes.byteLength <= start) {
    return false;
  }
  const facets = new DataView(bytes).getUint32(HEADER_BYTES, true);
  return bytes.byteLength === start + facets * FACET_BYTES;
}

/**
 * Fetches a binary STL as a geometry with its bounding sphere computed. Throws a
 * {@link ModelFileError} when the file can't be fetched or isn't a whole binary STL, and the
 * signal's reason when it is aborted.
 */
export async function loadStlModel(url: string, signal: AbortSignal): Promise<BufferGeometry> {
  const bytes = await fetchBytes(url, signal);
  if (!isBinaryStl(bytes)) {
    throw new ModelFileError(`${url} isn't a whole binary STL.`);
  }
  const geometry = new STLLoader().parse(bytes);
  geometry.computeBoundingSphere();
  if (!Number.isFinite(geometry.boundingSphere?.radius)) {
    throw new ModelFileError(`${url} has corners that aren't numbers.`);
  }
  return geometry;
}
