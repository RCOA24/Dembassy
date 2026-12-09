import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const locales = ["en", "zh-CN", "fil", "ne", "hi", "es", "th", "si", "it", "de", "fr"];
const directory = resolve(process.argv[2] ?? "messages");

function flatten(value, path = "", output = new Map()) {
  if (typeof value === "string") {
    output.set(path, value);
  } else if (value && typeof value === "object" && !Array.isArray(value)) {
    for (const [key, item] of Object.entries(value)) {
      flatten(item, path ? `${path}.${key}` : key, output);
    }
    if (!Object.keys(value).length) throw new Error(`Empty namespace: ${path || "(root)"}`);
  } else {
    throw new Error(`Expected a string or namespace at ${path || "(root)"}`);
  }
  return output;
}

async function main() {
  const dictionaries = new Map();
  for (const locale of locales) {
    const filename = resolve(directory, `${locale}.json`);
    try {
      dictionaries.set(locale, flatten(JSON.parse(await readFile(filename, "utf8"))));
    } catch (error) {
      throw new Error(`${filename}: ${error.message}`);
    }
  }
  const source = dictionaries.get("en");
  const errors = [];
  for (const [locale, messages] of dictionaries) {
    for (const [key, value] of messages) {
      if (!value.trim()) errors.push(`${locale}: empty message ${key}`);
      if (!source.has(key)) errors.push(`${locale}: unexpected key ${key}`);
    }
    for (const key of source.keys()) {
      if (!messages.has(key)) errors.push(`${locale}: missing key ${key}`);
    }
  }
  if (errors.length) throw new Error(errors.join("\n"));
  console.log(`Validated ${source.size} message keys across ${locales.length} locales.`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
