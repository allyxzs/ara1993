import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let server: Server;
let base = "";

before(async () => {
  server = criarServidor(0);
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  base = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("health", async () => {
  const h = await (await fetch(`${base}/api/health`)).json() as { agente: string; porta: number };
  assert.equal(h.agente, "ara1993");
  assert.ok(h.porta > 0);
});

test("demo endpoint", async () => {
  const d = await (await fetch(`${base}/api/demo`)).json() as { air_fryer_c: number };
  assert.equal(d.air_fryer_c, 200);
});

test("post convert", async () => {
  const r = await fetch(`${base}/api/convert`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ food: "wings", oven_c: 200, oven_minutes: 40, thickness_cm: 3, frozen: false, crowded: false }),
  });
  const d = await r.json() as { air_fryer_c: number; minutes: number };
  assert.equal(d.air_fryer_c, 180);
  assert.equal(d.minutes, 32);
});

test("bad input is 400", async () => {
  const r = await fetch(`${base}/api/convert`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{}",
  });
  assert.equal(r.status, 400);
});
