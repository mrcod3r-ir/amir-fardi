"use client";

import { useState } from "react";
import { contactSection, pick, type Locale } from "@content/site";

export function ContactForm({ locale }: { locale: Locale }) {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err" | "invalid">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const msg = String(data.get("message") || "").trim();
    const honeypot = String(data.get("company") || "");

    if (!name || !email || !msg) {
      setStatus("invalid");
      return;
    }
    if (honeypot) {
      // bot filled the hidden field — silently succeed without sending
      setStatus("ok");
      form.reset();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message: msg, honeypot }),
      });
      if (res.ok) {
        setStatus("ok");
        form.reset();
      } else {
        setStatus("err");
      }
    } catch {
      setStatus("err");
    }
  }

  const note =
    status === "ok"
      ? pick(contactSection.formOk, locale)
      : status === "err"
      ? pick(contactSection.formErr, locale)
      : status === "invalid"
      ? pick(contactSection.formInvalid, locale)
      : "";
  const noteColor =
    status === "ok" ? "var(--c-teal)" : status === "err" || status === "invalid" ? "var(--c-clay)" : "var(--c-muted)";

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      {/* honeypot — hidden from humans, catches bots */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <input
        type="text"
        name="name"
        placeholder={pick(contactSection.formName, locale)}
        aria-label={pick(contactSection.formName, locale)}
        required
      />
      <input
        type="email"
        name="email"
        placeholder={pick(contactSection.formEmail, locale)}
        aria-label={pick(contactSection.formEmail, locale)}
        required
      />
      <textarea
        name="message"
        placeholder={pick(contactSection.formMsg, locale)}
        aria-label={pick(contactSection.formMsg, locale)}
        required
      />
      <button type="submit" className="btn btn-primary" style={{ justifySelf: "start" }} disabled={status === "sending"}>
        {status === "sending" ? pick(contactSection.sending, locale) : pick(contactSection.send, locale)}
      </button>
      {note ? (
        <p style={{ margin: ".4em 0 0", color: noteColor, fontSize: ".84rem" }} role="status">
          {note}
        </p>
      ) : null}
    </form>
  );
}
