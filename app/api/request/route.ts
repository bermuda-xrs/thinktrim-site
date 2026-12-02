import { Resend } from "resend";

const SIZES = ["27B", "128B"];
const MAX = { name: 100, email: 200, model: 150, modelUrl: 300, useCase: 1500, message: 3000 };

// ponytail: in-memory per-instance limiter (resets on cold start, not shared across instances).
// Swap for Upstash/Vercel KV if abuse shows up.
const hits = new Map<string, number[]>();
const WINDOW = 10 * 60_000;
const LIMIT = 3;
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > LIMIT;
}

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (limited(ip)) return Response.json({ error: "rate" }, { status: 429 });

  let raw: Record<string, unknown>;
  try {
    raw = await req.json();
  } catch {
    return Response.json({ error: "bad" }, { status: 400, headers: {} });
  }

  // Honeypot: pretend success so bots learn nothing.
  if (str(raw.website)) return Response.json({ ok: true });

  const d = {
    name: str(raw.name), email: str(raw.email), model: str(raw.model), modelUrl: str(raw.modelUrl),
    size: str(raw.size), useCase: str(raw.useCase), message: str(raw.message),
    rights: str(raw.rights), consent: str(raw.consent),
  };

  const fields: string[] = [];
  for (const k of ["name", "email", "model", "modelUrl", "useCase"] as const)
    if (!d[k] || d[k].length > MAX[k]) fields.push(k);
  if (d.message.length > MAX.message) fields.push("message");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email) && !fields.includes("email")) fields.push("email");
  try {
    const u = new URL(d.modelUrl);
    if (!/^https?:$/.test(u.protocol) && !fields.includes("modelUrl")) fields.push("modelUrl");
  } catch {
    if (!fields.includes("modelUrl")) fields.push("modelUrl");
  }
  if (!SIZES.includes(d.size)) fields.push("size");
  if (d.rights !== "yes") fields.push("rights");
  if (d.consent !== "yes") fields.push("consent");
  if (fields.length) return Response.json({ error: "invalid", fields }, { status: 400 });

  const key = process.env.RESEND_API_KEY;
  const to = process.env.TO_EMAIL;
  if (!key || !to) return Response.json({ error: "config" }, { status: 500 });

  const text = [
    `Name: ${d.name}`, `Email: ${d.email}`, `Model: ${d.model}`, `Link: ${d.modelUrl}`,
    `Size: ${d.size}`, `Rights confirmed: yes`, `Privacy consent: yes (${new Date().toISOString()})`, "", "Use case:", d.useCase, "", "Message:", d.message || "(none)",
  ].join("\n");

  const { error } = await new Resend(key).emails.send({
    from: process.env.FROM_EMAIL || "ThinkTrim <onboarding@resend.dev>",
    to,
    replyTo: d.email,
    subject: `ThinkTrim tune request: ${d.model}`.slice(0, 150),
    text,
  });
  if (error) return Response.json({ error: "send" }, { status: 502 });
  return Response.json({ ok: true });
}
