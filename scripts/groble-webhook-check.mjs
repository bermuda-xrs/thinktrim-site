// Run: GROBLE_WEBHOOK_SECRET=test npx next start -p 3100   (no Resend keys), then
//      node scripts/groble-webhook-check.mjs
import { createHmac } from "node:crypto";
import assert from "node:assert/strict";

const URL = "http://localhost:3100/api/groble-webhook";
const secret = "test";

async function send(type, { ts = Math.floor(Date.now() / 1000), sig, key = crypto.randomUUID() } = {}) {
  const body = JSON.stringify({ id: "evt_t", type, occurredAt: new Date().toISOString(), data: { object: {} } });
  const good = createHmac("sha256", secret).update(`${ts}.${body}`).digest("hex");
  const r = await fetch(URL, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-groble-timestamp": String(ts),
      "x-groble-signature": sig ?? good,
      "x-groble-idempotency-key": key,
    },
    body,
  });
  return r.status;
}

assert.equal(await send("subscription.terminated", { sig: "bad" }), 401, "bad signature rejected");
assert.equal(await send("subscription.terminated", { ts: 1000 }), 401, "stale timestamp rejected");
assert.equal(await send("subscription.terminated"), 200, "valid, unhandled event acknowledged");
assert.equal(await send("payment.completed"), 500, "valid paid event without Resend keys fails so Groble retries");
console.log("webhook checks passed");
