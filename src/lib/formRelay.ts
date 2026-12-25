// Server-only helpers for relaying a browser form to an n8n webhook. Imported only by route
// handlers under src/app/api, so nothing here (webhook URL, shared secret) reaches the browser.

import { checkBotId } from "botid/server";

// Basic is BotID's free check level on every Vercel plan. It is pinned here and in
// src/instrumentation-client.ts so a dashboard switch to Deep Analysis can't start billing; the
// two values must match or every request fails verification.
export const BOTID_CHECK_LEVEL = "basic" as const;

// Largest request body accepted from the browser, in bytes. The real forms send well under 10 KB.
export const MAX_BODY_BYTES = 20_000;

// Same pattern the AEO report site uses for email.
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function json(body: unknown, status = 200): Response {
  return Response.json(body, { status });
}

// True when Vercel BotID says the request came from a bot. In development (NODE_ENV not
// "production") checkBotId() always answers "human". If the check itself throws, the request is
// let through and the error logged: the honeypot and shape checks still run, and a BotID outage
// must not silently drop real enquiries.
export async function isBotRequest(): Promise<boolean> {
  try {
    const verification = await checkBotId({ advancedOptions: { checkLevel: BOTID_CHECK_LEVEL } });
    return verification.isBot;
  } catch (err) {
    console.error("BotID check failed; letting the request through", err);
    return false;
  }
}

// Reads the raw body (so it can be forwarded byte for byte) and parses it as a JSON object.
export async function readJsonObject(
  req: Request,
): Promise<{ raw: string; body: Record<string, unknown> } | { error: Response }> {
  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) return { error: json({ error: "Request too large" }, 413) };
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return { error: json({ error: "Invalid JSON body" }, 400) };
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { error: json({ error: "Invalid JSON body" }, 400) };
  }
  return { raw, body: body as Record<string, unknown> };
}

// The visitor's IP as Vercel reports it (first entry of x-forwarded-for, else x-real-ip).
function visitorIp(req: Request): string | null {
  const forwarded = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || req.headers.get("x-real-ip")?.trim() || null;
}

// Posts the unchanged body to n8n and hands n8n's status and response body straight back, so the
// form behaves exactly as it did when it called the webhook directly. X-Form-Secret is added only
// when N8N_FORM_SECRET is set; n8n ignores it until its webhook is told to check it.
export async function relayToN8n(req: Request, url: string, raw: string): Promise<Response> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  const secret = process.env.N8N_FORM_SECRET;
  if (secret) headers["X-Form-Secret"] = secret;
  const ip = visitorIp(req);
  if (ip) headers["X-Forwarded-For"] = ip;

  let upstream: Response;
  try {
    upstream = await fetch(url, {
      method: "POST",
      headers,
      body: raw,
      cache: "no-store",
      signal: AbortSignal.timeout(55_000),
    });
  } catch (err) {
    console.error("n8n webhook unreachable", err);
    return json({ error: "Upstream request failed" }, 502);
  }

  const status = upstream.status;
  const text = await upstream.text();
  if (status === 204 || status === 205 || status === 304) return new Response(null, { status });
  return new Response(text, {
    status,
    headers: { "Content-Type": upstream.headers.get("content-type") ?? "application/json" },
  });
}

// Shape helpers for the per-form validators.
export function isOptionalString(v: unknown, max: number): boolean {
  return v === undefined || (typeof v === "string" && v.length <= max);
}
export function isOptionalBoolean(v: unknown): boolean {
  return v === undefined || typeof v === "boolean";
}
export function honeypotFilled(body: Record<string, unknown>): boolean {
  const v = body.fax_number;
  return typeof v === "string" ? v.trim().length > 0 : v != null && v !== false;
}
