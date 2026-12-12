// Checks that the en and fi trees in src/i18n.ts have identical keys and warns on empty values.
import { readFileSync } from "node:fs";

const src = readFileSync(new URL("../src/i18n.ts", import.meta.url), "utf8");
const start = src.indexOf("const resources = ") + "const resources = ".length;
const end = src.indexOf("\n};", start) + 2;
const resources = new Function(`return (${src.slice(start, end)})`)();

const flatten = (obj, prefix = "") =>
  Object.entries(obj).flatMap(([k, v]) =>
    typeof v === "object" ? flatten(v, `${prefix}${k}.`) : [[`${prefix}${k}`, v]],
  );

const en = new Map(flatten(resources.en.translation));
const fi = new Map(flatten(resources.fi.translation));
let problems = 0;
const report = (msg) => { problems++; console.log(msg); };

for (const k of en.keys()) if (!fi.has(k)) report(`missing in fi: ${k}`);
for (const k of fi.keys()) if (!en.has(k)) report(`missing in en: ${k}`);
for (const [lang, map] of [["en", en], ["fi", fi]])
  for (const [k, v] of map) if (!v.trim()) console.log(`warning: empty ${lang}: ${k}`);

console.log(`en keys: ${en.size}, fi keys: ${fi.size}, problems: ${problems}`);
process.exit(problems ? 1 : 0);
