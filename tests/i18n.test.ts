import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGINA } from "../src/pagina.ts";

test("i18n same keys in EN/PT/ES", () => {
  const m = PAGINA.match(/const I18N = (\{.*\});/);
  assert.ok(m);
  const i18n = JSON.parse(m[1]) as Record<string, Record<string, string>>;
  assert.deepEqual(Object.keys(i18n).sort(), ["en", "es", "pt"]);
  assert.deepEqual(Object.keys(i18n.pt).sort(), Object.keys(i18n.en).sort());
  assert.deepEqual(Object.keys(i18n.es).sort(), Object.keys(i18n.en).sort());
});

test("selector and saved preference", () => {
  for (const token of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage", "ara1993-lang"]) {
    assert.ok(PAGINA.includes(token), `missing ${token}`);
  }
});

test("three READMEs link each other", () => {
  for (const name of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const text = readFileSync(new URL(`../${name}`, import.meta.url), "utf-8");
    for (const other of ["README.md", "README.pt-BR.md", "README.es.md"]) {
      assert.ok(text.includes(other), `${name} missing ${other}`);
    }
  }
});
