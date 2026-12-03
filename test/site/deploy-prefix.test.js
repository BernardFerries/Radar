import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import infra from "../../src/_data/infra.json" with { type: "json" };

// A custom domain serves the site at the root, a project page under /<repo>/: the deploy
// prefix must follow site_url, or every asset and internal link 404s in production.
test("Pages deploy builds under the path of site_url", () => {
  const workflow = fs.readFileSync(new URL("../../.github/workflows/pages.yml", import.meta.url), "utf8");
  const prefix = workflow.match(/^\s*ELEVENTY_PATH_PREFIX:\s*(\S+)/m)?.[1] ?? "/";
  const sitePath = new URL(infra.site_url).pathname.replace(/\/*$/, "/");
  assert.equal(prefix, sitePath);
});
