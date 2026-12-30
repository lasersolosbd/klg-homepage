"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "submitting" | "success" | "error";

const inputCls =
  "mt-1.5 w-full rounded-[3px] border border-navy/25 bg-white px-3.5 py-2.5 text-[15px] text-ink placeholder:text-slate/60 outline-none transition-colors focus:border-navy";
const labelCls = "text-[13px] font-semibold text-navy";

// The main-page and /contact contact form. Two independent A2P-compliant SMS consent checkboxes
// (service vs. marketing), phone optional unless a box is checked, disclaimers linking to the
// real /privacy and /terms pages. Submits to /api/contact, which checks for bots and forwards the
// same JSON to the "KLG Homepage Contact Form" n8n workflow, which upserts the contact in GHL and
// tags it by which box (if any) was checked.
export function ContactForm({ className = "" }: { className?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [smsService, setSmsService] = useState(false);
  const [smsMarketing, setSmsMarketing] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const form = e.currentTarget;
    const data = new FormData(form);
    const phone = String(data.get("phone") ?? "").trim();
    if (String(data.get("fax_number") ?? "").trim()) {
      // Spam trap filled: show success, send nothing.
      setStatus("success");
      form.reset();
      return;
    }

    if ((smsService || smsMarketing) && !phone) {
      setError("Add a phone number to receive text messages, or leave both boxes unchecked.");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(data.get("name") ?? "").trim(),
          email: String(data.get("email") ?? "").trim(),
          organization: String(data.get("organization") ?? "").trim(),
          phone,
          message: String(data.get("message") ?? "").trim(),
          sms_service: smsService,
          sms_marketing: smsMarketing,
        }),
      });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      setStatus("success");
      form.reset();
      setSmsService(false);
      setSmsMarketing(false);
    } catch {
      setStatus("error");
      setError("Something went wrong sending that. Please try again, or email us directly.");
    }
  }

  if (status === "success") {
    return (
      <div className={`rounded-[3px] border border-navy/15 bg-white p-8 text-center ${className}`}>
        <p className="font-display text-xl font-semibold text-navy">Got it — thank you.</p>
        <p className="mt-2 text-[15px] leading-7 text-slate">
          We read every message ourselves. Expect a reply within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`relative ${className}`} noValidate>
      {/* Spam trap: hidden from people and screen readers. Bots that fill every field get a
          quiet success and nothing is sent. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Fax number
          <input type="text" name="fax_number" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className={labelCls}>Name</span>
          <input type="text" name="name" required autoComplete="name" className={inputCls} />
        </label>
        <label className="block">
          <span className={labelCls}>Work email</span>
          <input type="email" name="email" required autoComplete="email" className={inputCls} />
        </label>
        <label className="block">
          <span className={labelCls}>Organization</span>
          <input type="text" name="organization" autoComplete="organization" className={inputCls} />
        </label>
        <label className="block">
          <span className={labelCls}>
            Phone <span className="font-normal text-slate">(optional unless texting)</span>
          </span>
          <input type="tel" name="phone" autoComplete="tel" className={inputCls} />
        </label>
      </div>

      <label className="mt-5 block">
        <span className={labelCls}>What&rsquo;s on your mind?</span>
        <textarea name="message" rows={4} className={`${inputCls} resize-y`} />
      </label>

      <fieldset className="mt-6 space-y-3 border-t border-navy/15 pt-5">
        <legend className="sr-only">Optional text message consent</legend>
        <p className="text-[13px] font-semibold text-navy">
          Text messages are optional. You can reach us without them.
        </p>
        <label className="flex cursor-pointer items-start gap-3 text-[13px] leading-relaxed text-slate">
          <input
            type="checkbox"
            checked={smsService}
            onChange={(e) => setSmsService(e.target.checked)}
            className="mt-0.5 h-4.5 w-4.5 shrink-0 accent-navy"
          />
          <span>
            By checking this box, you authorize Kind Logic Group LLC to text/call the number above
            for informational/transactional messages, such as scheduling and reminders for a call,
            report status updates, and replies to your questions, possibly using automated means.
            Msg/data rates apply, msg frequency varies. Consent is not a condition of purchase.{" "}
            See{" "}
            <a href="/terms" target="_blank" rel="noopener" className="font-semibold text-navy underline decoration-gold underline-offset-4">
              terms
            </a>{" "}
            and{" "}
            <a href="/privacy" target="_blank" rel="noopener" className="font-semibold text-navy underline decoration-gold underline-offset-4">
              privacy policy
            </a>
            . Text HELP for help and STOP to unsubscribe.
          </span>
        </label>
        <label className="flex cursor-pointer items-start gap-3 text-[13px] leading-relaxed text-slate">
          <input
            type="checkbox"
            checked={smsMarketing}
            onChange={(e) => setSmsMarketing(e.target.checked)}
            className="mt-0.5 h-4.5 w-4.5 shrink-0 accent-navy"
          />
          <span>
            By checking this box, you authorize Kind Logic Group LLC to text/call the number above
            for promotional messages, such as occasional offers and news about our services for
            nonprofits, possibly using automated means. Msg/data rates apply, msg frequency varies.
            Consent is not a condition of purchase.{" "}
            See{" "}
            <a href="/terms" target="_blank" rel="noopener" className="font-semibold text-navy underline decoration-gold underline-offset-4">
              terms
            </a>{" "}
            and{" "}
            <a href="/privacy" target="_blank" rel="noopener" className="font-semibold text-navy underline decoration-gold underline-offset-4">
              privacy policy
            </a>
            . Text HELP for help and STOP to unsubscribe.
          </span>
        </label>
        <p className="text-[12px] leading-relaxed text-slate">
          Consent is not a condition of purchase or of working with us. No mobile information will
          be shared, sold or conveyed to third parties or affiliates for marketing or promotional
          purposes.
        </p>
      </fieldset>

      {error && <p className="mt-4 text-[13px] font-semibold text-coral-text">{error}</p>}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-6 inline-flex h-12 items-center justify-center rounded-[3px] bg-gold px-7 text-[14px] font-bold tracking-[0.02em] text-navy transition-colors hover:bg-gold-deep disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
