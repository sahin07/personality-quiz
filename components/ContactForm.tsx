"use client";

import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"ready" | "sending" | "sent" | "error">("ready");

  async function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    const body = JSON.stringify(Object.fromEntries(new FormData(event.currentTarget)));
    try {
      const response = await fetch("/api/contact/", { method: "POST", headers: { "Content-Type": "application/json" }, body });
      setStatus(response.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") return <p className="lead" role="status"><strong>Thank you. Your message has arrived.</strong></p>;
  return (
    <form className="form" onSubmit={send}>
      <label>Your name<input name="name" required maxLength={80} autoComplete="name" /></label>
      <label>Your email<input name="email" type="email" required maxLength={200} autoComplete="email" /></label>
      <label>Message<textarea name="message" required minLength={10} maxLength={3000} rows={7} /></label>
      {/* People never see this field. Spam robots fill it in. */}
      <label className="trap" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <button type="submit" className="button" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send message"}</button>
      <p role="status">{status === "error" && "Your message didn’t send. Please try again in a minute."}</p>
    </form>
  );
}
