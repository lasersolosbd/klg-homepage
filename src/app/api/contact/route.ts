import {
  EMAIL_RE,
  honeypotFilled,
  isBotRequest,
  isOptionalBoolean,
  isOptionalString,
  json,
  readJsonObject,
  relayToN8n,
} from "@/lib/formRelay";

// Same-origin endpoint for ContactForm (homepage + /contact). Checks Vercel BotID, the hidden
// fax_number honeypot and the payload's shape, then forwards the unchanged JSON body to the
// "KLG Homepage Contact Form" n8n webhook from the server, so the webhook URL never reaches the
// browser. Listed in src/instrumentation-client.ts; the two must stay in step.
const N8N_CONTACT_FORM_URL =
  process.env.N8N_CONTACT_FORM_URL ??
  process.env.NEXT_PUBLIC_CONTACT_FORM_URL ??
  "https://solobusinessdude.app.n8n.cloud/webhook/klg-contact-form";

export const maxDuration = 60;

// Every key ContactForm sends, plus the honeypot. Anything else is refused.
const ALLOWED_KEYS = new Set([
  "name",
  "email",
  "organization",
  "phone",
  "message",
  "sms_service",
  "sms_marketing",
  "fax_number",
]);

function shapeOk(b: Record<string, unknown>): boolean {
  if (Object.keys(b).some((k) => !ALLOWED_KEYS.has(k))) return false;
  if (typeof b.email !== "string" || b.email.length > 254 || !EMAIL_RE.test(b.email.trim())) return false;
  return (
    isOptionalString(b.name, 200) &&
    isOptionalString(b.organization, 200) &&
    isOptionalString(b.phone, 40) &&
    isOptionalString(b.message, 5000) &&
    isOptionalBoolean(b.sms_service) &&
    isOptionalBoolean(b.sms_marketing)
  );
}

export async function POST(req: Request) {
  if (await isBotRequest()) return json({ error: "Access denied" }, 403);

  const parsed = await readJsonObject(req);
  if ("error" in parsed) return parsed.error;

  // Honeypot filled: answer like a success and send nothing (bots learn nothing).
  if (honeypotFilled(parsed.body)) return json({ status: "ok" });

  if (!shapeOk(parsed.body)) return json({ error: "Invalid form data" }, 400);

  return relayToN8n(req, N8N_CONTACT_FORM_URL, parsed.raw);
}
