"use client";

import { useState } from "react";
import Link from "next/link";

export function Waitlist() {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("loading");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus("ok");
      form.reset();
    } catch {
      setStatus("err");
    }
  }

  return (
    <form className="waitlist" id="waitlist" onSubmit={onSubmit}>
      <h3>Join the Pro waitlist</h3>
      <p className="lead">Be the first to know when Pro launches.</p>
      <div className="form-row">
        <input className="input" name="firstName" placeholder="First name" required autoComplete="given-name" />
        <input className="input" name="lastName" placeholder="Last name" required autoComplete="family-name" />
      </div>
      <input
        className="input"
        style={{ marginTop: 16 }}
        type="email"
        name="email"
        placeholder="Email address"
        required
        autoComplete="email"
      />
      {/* Honeypot field to catch bots */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" style={{ display: "none" }} aria-hidden="true" />
      <button className="btn btn-green" type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Joining…" : "Join waitlist"}
      </button>
      {status === "ok" && <p className="form-msg ok">You're on the list 🎉 We'll email you when Pro is ready.</p>}
      {status === "err" && <p className="form-msg err">Something went wrong. Please try again.</p>}
      <p className="fineprint">
        Cross Check It is based in the EU and follows GDPR guidelines. We only use your data to send you emails about
        Pro access and Cross Check It updates, and we never sell it. <Link href="/privacy">Read our guidelines</Link>.
      </p>
    </form>
  );
}
