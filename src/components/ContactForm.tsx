"use client";

import { useCallback, useRef, useState } from "react";
import Script from "next/script";
import { Button } from "@heroui/react";

const FIELD = "mt-1 w-full rounded-lg border border-border bg-card px-3 py-2 text-base";

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, options: { sitekey: string }) => string;
      reset: (id?: string) => void;
    };
  }
}

export default function ContactForm({ siteKey }: { siteKey: string }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [error, setError] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const widget = useRef<string | undefined>(undefined);

  // onReady also runs after client-side navigation, unlike Turnstile's auto-render
  const renderWidget = useCallback(() => {
    if (box.current && window.turnstile) {
      box.current.innerHTML = "";
      widget.current = window.turnstile.render(box.current, { sitekey: siteKey });
    }
  }, [siteKey]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setState("sending");
    const res = await fetch("/api/contact", { method: "POST", body: new FormData(form) }).catch(() => null);

    if (res?.ok) {
      form.reset();
      setState("sent");
    } else {
      const body = await res?.json().catch(() => null);
      setError(body?.error ?? "The message could not be sent.");
      setState("failed");
    }
    window.turnstile?.reset(widget.current);
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" onReady={renderWidget} />
      <label className="block">Name<input name="name" required maxLength={100} autoComplete="name" className={FIELD} /></label>
      <label className="block">Email<input name="email" type="email" required maxLength={200} autoComplete="email" className={FIELD} /></label>
      <label className="block">
        Topic
        <select name="topic" className={FIELD}>
          <option value="general">General</option>
          <option value="membership">Membership</option>
          <option value="swarm">Swarm</option>
        </select>
      </label>
      <label className="block">Message<textarea name="message" required maxLength={3000} rows={6} className={FIELD} /></label>
      {/* Honeypot: people never see or fill this */}
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div ref={box} />
      <Button type="submit" isDisabled={state === "sending"} className="bg-accent text-accent-foreground">
        {state === "sending" ? "Sending…" : "Send message"}
      </Button>
      <p role="status">
        {state === "sent" && "Thank you. Your message was sent."}
        {state === "failed" && error}
      </p>
    </form>
  );
}
