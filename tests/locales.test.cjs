const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const ts = require("typescript");

const source = fs.readFileSync(path.join(__dirname, "../lib/locales.ts"), "utf8");
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
const moduleObject = { exports: {} };
vm.runInNewContext(compiled, { module: moduleObject, exports: moduleObject.exports, URL });
const { switchLocalePath } = moduleObject.exports;

test("language changes preserve page, query and fragment", () => {
  assert.equal(switchLocalePath("/services/?service=Immigration#details", "zh-CN"), "/zh-CN/services/?service=Immigration#details");
  assert.equal(switchLocalePath("/zh-CN/services/?service=Immigration#details", "es"), "/es/services/?service=Immigration#details");
  assert.equal(switchLocalePath("/es/services/?service=Immigration#details", "en"), "/services/?service=Immigration#details");
  assert.equal(switchLocalePath("/", "ne"), "/ne/");
  assert.throws(() => switchLocalePath("//example.com/", "es"));
});
