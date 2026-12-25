import { test } from "node:test";
import assert from "node:assert/strict";
import { createApp } from "../../app/backend/src/app.js";

test("health ok jika database tersambung", async () => {
  const server = createApp({ query: async () => {} }).listen(0);
  const res = await fetch(`http://localhost:${server.address().port}/api/health`);
  assert.equal(res.status, 200);
  server.close();
});