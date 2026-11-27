import { NextResponse } from "next/server";

// Receives waitlist signups.
// Set WAITLIST_WEBHOOK_URL in Vercel (Project Settings > Environment Variables) to forward each
// signup to Zapier, Make, a Google Apps Script, Mailchimp automation, etc.
// Until it is set, signups are only written to the server log and are NOT stored.
export async function POST(req: Request) {
  let body: Record<string, string>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: pretend success for bots
  if (body.company) return NextResponse.json({ ok: true });

  const firstName = (body.firstName ?? "").trim();
  const lastName = (body.lastName ?? "").trim();
  const email = (body.email ?? "").trim();
  if (!firstName || !lastName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Invalid fields" }, { status: 400 });
  }

  const payload = { firstName, lastName, email, source: "pro-waitlist", createdAt: new Date().toISOString() };
  const hook = process.env.WAITLIST_WEBHOOK_URL;

  if (!hook) {
    console.warn("WAITLIST_WEBHOOK_URL is not set; signup not stored:", payload.email);
    return NextResponse.json({ ok: true });
  }

  try {
    const res = await fetch(hook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Waitlist webhook failed", err);
    return NextResponse.json({ error: "Could not save signup" }, { status: 502 });
  }
}
