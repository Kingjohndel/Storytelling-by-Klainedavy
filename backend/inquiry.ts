import {
  passesSpamChecks,
  validateInquiry,
} from "../frontend/lib/inquiry";

const MAX_BODY_BYTES = 16_384;
const RATE_WINDOW_MS = 15 * 60 * 1000;
// A modest, bounded per-isolate brake. Use a durable limiter for larger deployments.
const attempts = new Map<string, { count: number; expires: number }>();

function json(body: unknown, status = 200) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" },
  });
}

async function readBody(request: Request): Promise<unknown> {
  const length = Number(request.headers.get("content-length") || "0");
  if (length > MAX_BODY_BYTES) throw new RangeError("body_too_large");
  const reader = request.body?.getReader();
  if (!reader) throw new SyntaxError("body_missing");
  const chunks: Uint8Array[] = [];
  let bytes = 0;
  try {
    for (;;) {
      const chunk = await reader.read();
      if (chunk.done) break;
      bytes += chunk.value.byteLength;
      if (bytes > MAX_BODY_BYTES) {
        await reader.cancel();
        throw new RangeError("body_too_large");
      }
      chunks.push(chunk.value);
    }
  } finally {
    reader.releaseLock();
  }
  const data = new Uint8Array(bytes);
  let offset = 0;
  for (const chunk of chunks) {
    data.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return JSON.parse(new TextDecoder().decode(data));
}

async function rateLimited(request: Request): Promise<boolean> {
  const now = Date.now();
  for (const [key, entry] of attempts) {
    if (entry.expires <= now) attempts.delete(key);
  }
  // CF-Connecting-IP is supplied by Cloudflare. Do not trust arbitrary forwarded IPs.
  const address = request.headers.get("cf-connecting-ip") || "local-preview";
  const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(address));
  const key = Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, "0")).join("");
  const entry = attempts.get(key);
  if (entry && entry.count >= 5) return true;
  if (entry) entry.count += 1;
  else {
    if (attempts.size >= 1000) return true;
    attempts.set(key, { count: 1, expires: now + RATE_WINDOW_MS });
  }
  return false;
}

export async function GET() {
  return json({ available: true });
}

export async function POST(request: Request) {
  // Browsers send Origin for JSON POSTs. No CORS endpoint is exposed.
  const origin = request.headers.get("origin");
  const requestUrl = new URL(request.url);
  // Next.js can use an internal hostname behind a hosting proxy.
  const publicOrigin = request.headers.get("host")
    ? `${requestUrl.protocol}//${request.headers.get("host")}`
    : requestUrl.origin;
  if ((origin !== requestUrl.origin && origin !== publicOrigin) || request.headers.get("sec-fetch-site") === "cross-site") {
    return json({ error: "Please send your inquiry from this website." }, 403);
  }
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return json({ error: "This form accepts JSON only. Please refresh the page and try again." }, 415);
  }

  let payload: unknown;
  try {
    payload = await readBody(request);
  } catch (error) {
    return json({ error: error instanceof RangeError
      ? "Your message is too large. Please shorten it and try again."
      : "The form could not be read. Please refresh the page and try again." }, error instanceof RangeError ? 413 : 400);
  }

  const result = validateInquiry(payload);
  if (!result.ok) {
    return json({ error: "Please check the highlighted fields.", errors: result.errors }, 422);
  }
  if (!passesSpamChecks(payload)) {
    return json({ error: "Please take a moment to complete the form. If this page has been open for a day, refresh it and try again." }, 400);
  }
  if (await rateLimited(request)) {
    return json({ error: "There have been several attempts recently. Please try again in 15 minutes, or get in touch on Facebook." }, 429);
  }

  const values = result.values;
  // The browser sends to FormSubmit so the service receives its real page origin.
  return json({ submission: {
    name: values.name,
    email: values.email,
    "Session or event": values.type,
    "Preferred date": values.preferredDate || "Not supplied",
    Location: values.location || "Not supplied",
    message: values.message,
    _replyto: values.email,
    _subject: "A new photography inquiry - Storytelling By KlaineDavy",
    _template: "table",
    _captcha: "false",
  } });
}
