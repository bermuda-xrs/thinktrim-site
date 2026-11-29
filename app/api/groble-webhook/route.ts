import { createHmac, timingSafeEqual } from "node:crypto";
import { Resend } from "resend";

// Groble webhook receiver: https://www.groble.im/help/guides/webhook
// Signature = HEX(HMAC-SHA256(secret, `${timestamp}.${rawBody}`)), timestamp within ±5 min.

// ponytail: in-memory dedupe per server instance; a retry on another instance could email twice.
// Swap for a KV/DB set if duplicate emails become a problem.
const seen = new Set<string>();

const MAIL_TYPES: Record<string, string> = {
  "payment.completed": "PAID",
  "payment.cancel_requested": "CANCEL REQUESTED",
  "payment.refunded": "REFUNDED",
};

function sigOk(secret: string, ts: string, body: string, given: string | null) {
  if (!given) return false;
  const want = createHmac("sha256", secret).update(`${ts}.${body}`).digest("hex");
  const a = Buffer.from(want);
  const b = Buffer.from(given);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(req: Request) {
  const secret = process.env.GROBLE_WEBHOOK_SECRET;
  if (!secret) return Response.json({ error: "config" }, { status: 500 });

  const body = await req.text(); // raw bytes as text, before any JSON parsing
  const ts = req.headers.get("x-groble-timestamp") ?? "";
  const fresh = Math.abs(Date.now() / 1000 - Number(ts)) <= 300;
  const ok =
    fresh &&
    (sigOk(secret, ts, body, req.headers.get("x-groble-signature")) ||
      sigOk(secret, ts, body, req.headers.get("x-groble-signature-previous")));
  if (!ok) return Response.json({ error: "signature" }, { status: 401 });

  const key = req.headers.get("x-groble-idempotency-key");
  if (key && seen.has(key)) return Response.json({ ok: true, duplicate: true });

  let evt: { type?: string; occurredAt?: string; data?: { object?: Record<string, any> } };
  try {
    evt = JSON.parse(body);
  } catch {
    return Response.json({ error: "bad" }, { status: 400 });
  }

  const label = MAIL_TYPES[evt.type ?? ""];
  if (!label) return Response.json({ ok: true, ignored: evt.type }); // other events: acknowledge only

  const o = evt.data?.object ?? {};
  const opts = (o.options ?? []).map((x: any) => `${x.name} x${x.quantity}`).join(", ");
  const text = [
    `Groble order: ${label}`,
    `Product: ${o.content?.title ?? "?"}`,
    `Option: ${opts || "?"}`,
    `Amount: ${o.pricing?.finalAmount ?? "?"} ${o.pricing?.currency ?? "KRW"}`,
    `Buyer: ${o.buyer?.displayName ?? "(not provided)"} <${o.buyer?.email ?? "no email"}>`,
    `Order id: ${o.merchantUid ?? "?"}`,
    `Time: ${o.payment?.purchasedAt ?? evt.occurredAt ?? "?"}`,
    "",
    "Next: match the buyer email to their /request form email.",
  ].join("\n");

  const rk = process.env.RESEND_API_KEY;
  const to = process.env.TO_EMAIL;
  if (!rk || !to) return Response.json({ error: "config" }, { status: 500 }); // non-2xx so Groble retries

  const { error } = await new Resend(rk).emails.send({
    from: process.env.FROM_EMAIL || "ThinkTrim <onboarding@resend.dev>",
    to,
    subject: `ThinkTrim order ${label}: ${o.content?.title ?? ""}`.slice(0, 150),
    text,
  });
  if (error) return Response.json({ error: "send" }, { status: 500 }); // retry later

  if (key) seen.add(key); // only after the email went out, so failures retry
  if (seen.size > 5000) seen.clear();
  return Response.json({ ok: true });
}
