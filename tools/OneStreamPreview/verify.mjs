import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
const read = file => readFileSync(new URL("../../" + file, import.meta.url), "utf8");
const site = read("web/portfolio.js");
const output = execFileSync("dotnet", ["run", "--project", "tools/OneStreamPreview", "-c", "Release"],
  { cwd: root, encoding: "utf8" }).trim().split(/\r?\n/).at(-1);
const expected = JSON.parse(output);
const preview = JSON.parse(site.match(/const results = (\[.*\]);/)[1]);
assert.deepEqual(preview, expected, "The chart no longer matches the C# model. Refresh the results series.");
const report = read("projects/onestream-workspace-assemblies/flash-2026M3.html");
for (const scope of ["monthly", "ytd"]) {
  const { actual, budget } = expected.at(-1)[scope];
  const section = report.split('id="' + scope + '-report"')[1].split("</section>")[0];
  for (const value of [actual, budget, actual - budget]) {
    assert.ok(section.includes(value.toLocaleString("en-US")), "Stale report: " + scope + " " + value);
  }
}
const pages = readdirSync(new URL("../../projects/", import.meta.url), {withFileTypes: true})
  .filter(entry => entry.isDirectory()).map(entry => entry.name).sort();
const slugs = [...site.matchAll(/slug: "([a-z0-9-]+)"/g)].map(match => match[1]).sort();
assert.deepEqual(pages, slugs);
for (const slug of pages) {
  const page = read("projects/" + slug + "/index.html");
  assert.ok(page.includes('data-project="' + slug + '"'), slug);
  for (const asset of ["portfolio.js", "portfolio.css"]) {
    const url = read("index.html").split("web/" + asset)[1].split('"')[0];
    assert.ok(page.includes("../../web/" + asset + url), slug + ": stale " + asset);
  }
}
console.log("Verified " + pages.length + " project routes, shared assets and C# figures for the chart and report.");
