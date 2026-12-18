import { test } from "node:test";
import assert from "node:assert/strict";
import { convert, demoInput } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo conversion: -20 C, -20% time", () => {
  const r = convert(demoInput());
  assert.equal(r.air_fryer_c, 200);
  assert.equal(r.air_fryer_f, 392);
  assert.equal(r.minutes, 20);
  assert.equal(r.shake_at_minute, 10);
});

test("frozen adds time", () => {
  const r = convert({ ...demoInput(), frozen: true });
  assert.equal(r.minutes, 25);
});

test("crowded basket warns and adds time", () => {
  const r = convert({ ...demoInput(), crowded: true });
  assert.equal(r.minutes, 24);
  assert.ok(r.warnings.some((w) => w.includes("Crowded")));
});

test("temperature cap warning", () => {
  const r = convert({ ...demoInput(), oven_c: 300 });
  assert.equal(r.air_fryer_c, 230);
  assert.ok(r.warnings.some((w) => w.includes("230")));
});

test("thick pieces warn about center", () => {
  const r = convert({ ...demoInput(), thickness_cm: 6 });
  assert.ok(r.warnings.some((w) => w.includes("internal temperature")));
});

test("validation", () => {
  assert.throws(() => convert({ ...demoInput(), oven_c: 500 }));
  assert.throws(() => convert({ ...demoInput(), oven_minutes: 0 }));
  assert.throws(() => convert({ ...demoInput(), thickness_cm: 0 }));
});

test("grafico deterministic", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().includes("air temp C"));
});
