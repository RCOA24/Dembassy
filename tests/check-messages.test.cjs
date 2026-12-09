const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const locales = ["en", "zh-CN", "fil", "ne", "hi", "es", "th", "si", "it", "de", "fr"];
const checker = path.resolve(__dirname, "../scripts/check-messages.mjs");

test("dictionary validation detects missing, extra and empty translations", (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "dembassy-messages-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  for (const locale of locales) {
    fs.writeFileSync(path.join(dir, `${locale}.json`), JSON.stringify({ nav: { home: "Home", contact: "Contact" } }));
  }
  const run = () => spawnSync(process.execPath, [checker, dir], { encoding: "utf8" });
  assert.equal(run().status, 0);
  fs.writeFileSync(path.join(dir, "es.json"), JSON.stringify({ nav: { home: "", extra: "Extra" } }));
  const result = run();
  assert.equal(result.status, 1);
  assert.match(result.stderr, /es: empty message nav.home/);
  assert.match(result.stderr, /es: unexpected key nav.extra/);
  assert.match(result.stderr, /es: missing key nav.contact/);
});
