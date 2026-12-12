/**
 * Checks a tool release sent to the update job and prints the dtaw-common the site should install
 * with it.
 *
 * Reads PACKAGE, REPOSITORY and TAG from the environment, the site's package.json and the other
 * tool from node_modules. Each tool takes dtaw-common as a peer, at a release tag or a semver range
 * of releases. The site keeps its dtaw-common when the release and the other tool on the site both
 * take it, and otherwise moves to the newest dtaw-common release, no older than the site's, that
 * both take. When there is none, it fails and says why: no release matches, the release takes an
 * older dtaw-common than the site's, or the other tool on the site takes none of the newer ones the
 * release takes. In the last case it names the other tool's latest release and the dtaw-common to
 * bring in with both, when that release takes one the new release takes too.
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { compare } from "semver";
import { satisfies } from "semver";
import { validRange } from "semver";

const tools = {
  "dovetail-designer": "jpstroop/dovetail_designer",
  "molding-designer": "jpstroop/molding_designer",
};
const commonRepository = "jpstroop/dtaw-common";
const versionTag = /^v(\d+\.\d+\.\d+)$/;
const commonSpec = /^github:jpstroop\/dtaw-common#(?:v(\d+\.\d+\.\d+)|semver:(.+))$/;

function fail(message) {
  console.error(message);
  process.exit(1);
}

function readJson(path) {
  return JSON.parse(readFileSync(path, "utf8"));
}

function run(command, args, failure) {
  try {
    return execFileSync(command, args, { encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] });
  } catch {
    return fail(failure);
  }
}

function commonRange(spec) {
  const match = commonSpec.exec(spec ?? "");
  return match === null ? undefined : (match[1] ?? validRange(match[2]) ?? undefined);
}

function describeCommon(spec) {
  if (spec === undefined) {
    return "no dtaw-common";
  }
  const match = commonSpec.exec(spec);
  return `dtaw-common ${match === null ? spec : (match[2] ?? `v${match[1]}`)}`;
}

function peerCommon(repository, tag) {
  return run(
    "npm",
    ["view", `github:${repository}#${tag}`, "peerDependencies.dtaw-common"],
    `Could not read ${repository} ${tag}.`,
  ).trim();
}

function releases(repository) {
  return run(
    "git",
    ["ls-remote", "--tags", "--refs", `https://github.com/${repository}.git`],
    `Could not list the releases of ${repository}.`,
  )
    .split("\n")
    .map((line) => versionTag.exec(line.split("refs/tags/")[1] ?? "")?.[1])
    .filter((version) => version !== undefined)
    .sort(compare);
}

function otherToolAdvice(other, commons, oldest) {
  const latest = releases(tools[other]).at(-1);
  const range = latest && commonRange(peerCommon(tools[other], `v${latest}`));
  const common =
    range &&
    commons.findLast((version) => compare(version, oldest) >= 0 && satisfies(version, range));
  return common === undefined
    ? `No ${other} release yet takes a dtaw-common from v${oldest} on that this release takes: release one, then bring both in together as the README describes.`
    : `Bring in ${other} v${latest} and dtaw-common v${common} with this release as the README describes.`;
}

const { PACKAGE: tool, REPOSITORY: repository, TAG: tag } = process.env;

if (!Object.hasOwn(tools, tool ?? "") || tools[tool] !== repository) {
  fail(`Unknown tool: ${tool} from ${repository}`);
}
if (!versionTag.test(tag ?? "")) {
  fail(`Not a version tag: ${tag}`);
}

const site = readJson("package.json").dependencies;
const siteCommon = commonSpec.exec(site["dtaw-common"] ?? "")?.[1];
if (siteCommon === undefined) {
  fail(`The site's dtaw-common is not a dtaw-common release tag: ${site["dtaw-common"]}`);
}

const peer = peerCommon(repository, tag);
const wanted = commonRange(peer);
if (wanted === undefined) {
  fail(`${tool} ${tag} does not take dtaw-common releases as a peer: ${peer || "none"}`);
}

const other = Object.keys(tools).find((name) => name !== tool);
const otherPackage = readJson(`node_modules/${other}/package.json`);
const otherPeer = otherPackage.peerDependencies?.["dtaw-common"];
const otherRange = commonRange(otherPeer);
const fitsBoth = (version) =>
  satisfies(version, wanted) && otherRange !== undefined && satisfies(version, otherRange);

const candidates = fitsBoth(siteCommon) ? [siteCommon] : releases(commonRepository);
const common = candidates.findLast(
  (version) => compare(version, siteCommon) >= 0 && fitsBoth(version),
);
if (common === undefined) {
  const commons = candidates.filter((version) => satisfies(version, wanted));
  const newest = commons.at(-1);
  if (newest === undefined) {
    fail(`${tool} ${tag} takes ${describeCommon(peer)}, and no dtaw-common release matches it.`);
  }
  if (compare(newest, siteCommon) < 0) {
    fail(
      `${tool} ${tag} takes ${describeCommon(peer)}, older than the site's v${siteCommon}. Release ${tool} against dtaw-common v${siteCommon}.`,
    );
  }
  console.error(
    `${tool} ${tag} takes ${describeCommon(peer)}, but ${other} v${otherPackage.version} on the site takes ${describeCommon(otherPeer)}.`,
  );
  fail(otherToolAdvice(other, commons, siteCommon));
}

console.log(`github:${commonRepository}#v${common}`);
