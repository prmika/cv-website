import { describe, expect, it } from "vitest";
import i18n from "../../src/i18n";

type Tree = { [key: string]: string | Tree };

const flatten = (obj: Tree, prefix = ""): string[] =>
  Object.entries(obj).flatMap(([k, v]) =>
    typeof v === "object" ? flatten(v, `${prefix}${k}.`) : [`${prefix}${k}`],
  );

const bundle = (lng: string) => i18n.getResourceBundle(lng, "translation") as Tree;

describe("i18n parity", () => {
  const en = flatten(bundle("en"));
  const fi = flatten(bundle("fi"));

  it("has keys", () => {
    expect(en.length).toBeGreaterThan(0);
  });

  it("every en key exists in fi", () => {
    expect(en.filter((k) => !fi.includes(k))).toEqual([]);
  });

  it("every fi key exists in en", () => {
    expect(fi.filter((k) => !en.includes(k))).toEqual([]);
  });

  it("has identical key sets", () => {
    expect([...en].sort()).toEqual([...fi].sort());
  });
});
