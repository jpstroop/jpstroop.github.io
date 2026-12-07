import type { APIRoute } from "astro";
import type { GetStaticPaths } from "astro";
import dovetailDesign from "dovetail-designer/schema/dovetail-design.schema.json";
import dovetailDesigns from "dovetail-designer/schema/dovetail-designs.schema.json";
import moldingProfile from "molding-designer/schema/molding-profile.schema.json";
import moldingProfiles from "molding-designer/schema/molding-profiles.schema.json";

const SCHEMAS: ReadonlyArray<{ readonly $id: string }> = [
  dovetailDesign,
  dovetailDesigns,
  moldingProfile,
  moldingProfiles,
];

/** Each tool's JSON Schemas, served at the address in its `$id`. */
export const getStaticPaths = (() =>
  SCHEMAS.map((schema) => ({
    params: { file: schema.$id.slice(schema.$id.lastIndexOf("/") + 1) },
    props: { schema },
  }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) =>
  new Response(JSON.stringify(props["schema"], null, 2), {
    headers: { "Content-Type": "application/schema+json" },
  });
