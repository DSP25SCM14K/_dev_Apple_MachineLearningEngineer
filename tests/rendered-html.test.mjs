import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
async function render() {
  const url = new URL("../dist/server/index.js", import.meta.url);
  url.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(url.href);
  return worker.fetch(new Request("http://localhost/", { headers: { accept: "text/html" } }), { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } }, { waitUntil() {}, passThroughOnException() {} });
}

test("renders the complete ML portfolio", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Models matter/);
  assert.match(html, /Learning is a system behavior/);
  assert.match(html, /Real-Time Stock Market Analysis/);
  assert.match(html, /TradeSentinel/);
  assert.doesNotMatch(html, /linkedin/i);
  assert.doesNotMatch(html, /<footer/i);
});

test("preserves every experience bullet and project-link rule", async () => {
  const source = await readFile(new URL("app/Portfolio.tsx", root), "utf8");
  const experienceBlock = source.slice(source.indexOf("const experience"), source.indexOf("const projects"));
  assert.equal((experienceBlock.match(/^\s+"(?:Improved|Achieved|Scaled|Cut|Accelerated|Boosted|Ensured|Enabled|Reduced|Strengthened|Drove)/gm) || []).length, 15);
  assert.equal((source.match(/source: "https:\/\/github\.com\/devthedevil\//g) || []).length, 16);
  assert.equal((source.match(/demo: "https:\/\//g) || []).length, 4);
  assert.match(source, /project\.demo &&/);
  assert.doesNotMatch(source, /linkedin/i);
  assert.doesNotMatch(source, /<footer/i);
});

test("ships resume and bespoke social artwork", async () => {
  await Promise.all([access(new URL("public/Dev-Kumar-Resume.docx", root)), access(new URL("public/og.png", root))]);
});
