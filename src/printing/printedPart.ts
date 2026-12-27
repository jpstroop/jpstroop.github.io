import { statSync } from "node:fs";
import { publicDir } from "astro:config/server";
import type { ViewedModel } from "../viewer/viewerState";

const BYTES_PER_KB = 1000;

/** A part to print, with the addresses of its STL and STEP files. */
export interface PrintedPart extends ViewedModel {
  readonly step: string;
}

/** Several parts to print together, with the address of their 3MF file. */
export interface PrintedSet {
  /** What the page calls it. */
  readonly name: string;
  readonly threeMf: string;
}

/** A part whose files are at one address with the endings `.stl` and `.step`. */
export function printedPart(name: string, address: string): PrintedPart {
  return { name, stl: `${address}.stl`, step: `${address}.step` };
}

/** The size of a file in `public/`, in KB, from its address. The build fails if it is missing. */
export function fileSize(address: string): string {
  return `${Math.round(statSync(new URL(`.${address}`, publicDir)).size / BYTES_PER_KB)} KB`;
}
