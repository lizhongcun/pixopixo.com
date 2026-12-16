import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const routes = {
  "/": "app/page.tsx",
  "/about": "app/about/page.tsx",
  "/contact": "app/contact/page.tsx",
  "/privacy": "app/privacy/page.tsx",
  "/terms": "app/terms/page.tsx",
  "/community-guidelines": "app/community-guidelines/page.tsx",
  "/support": "app/support/page.tsx",
  "/delete-account": "app/delete-account/page.tsx",
};

test("all required public routes have a server-rendered page", async () => {
  for (const [route, file] of Object.entries(routes)) {
    const source = await readFile(file, "utf8");
    assert.match(source, /export default function/, `${route} must export a page`);
    assert.doesNotMatch(source, /["']use client["']/, `${route} legal content must not depend on client JavaScript`);
  }
});

test("footer links to every public page", async () => {
  const source = await readFile("app/site-shell.tsx", "utf8");
  for (const route of Object.keys(routes).filter((route) => route !== "/")) {
    assert.ok(source.includes(`href=\"${route}\"`), `footer must link to ${route}`);
  }
});

test("site contains no empty hash links or fake javascript links", async () => {
  const files = ["app/page.tsx", "app/site-shell.tsx", ...Object.values(routes)];
  for (const file of new Set(files)) {
    const source = await readFile(file, "utf8");
    assert.doesNotMatch(source, /href=["']#["']|href=["']javascript:/i, `${file} contains a fake link`);
  }
});

test("custom 404 and discovery metadata exist", async () => {
  await Promise.all(["app/not-found.tsx", "app/robots.ts", "app/sitemap.ts"].map((file) => readFile(file, "utf8")));
});

test("the sitemap includes all public pages", async () => {
  const source = await readFile("app/sitemap.ts", "utf8");
  for (const route of Object.keys(routes)) {
    assert.ok(source.includes(JSON.stringify(route === "/" ? "" : route)), `missing sitemap entry for ${route}`);
  }
});

test("public copy contains no internal release notes", async () => {
  for (const file of Object.values(routes)) {
    const source = await readFile(file, "utf8");
    assert.doesNotMatch(source, /this repository|central (site|compliance) configuration|before publication|Play Console|once the listing is live/i, file);
  }
});
