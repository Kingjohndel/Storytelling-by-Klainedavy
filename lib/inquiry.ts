/** Shared, dependency-free validation. Delivery secrets belong only in the API route. */
export const FACEBOOK_URL = "https://www.facebook.com/StorytellingByKlaineDavy";

export const INQUIRY_LIMITS = {
  name: 100,
  email: 254,
  type: 120,
  preferredDate: 10,
  location: 200,
  message: 5000,
} as const;

export type InquiryField = keyof typeof INQUIRY_LIMITS;
export type InquiryValues = Record<InquiryField, string>;
export type InquiryErrors = Partial<Record<InquiryField, string>>;

export const EMPTY_INQUIRY: InquiryValues = {
  name: "",
  email: "",
  type: "",
  preferredDate: "",
  location: "",
  message: "",
};

export const UNAVAILABLE_MESSAGE =
  "Online inquiries are not connected yet, so your message has not been sent. Please get in touch through the official Facebook page.";

const EMAIL_PATTERN = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
const CONTROL_CHARACTERS = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/;

export function isEmail(value: string): boolean {
  return value.length <= INQUIRY_LIMITS.email && EMAIL_PATTERN.test(value);
}

function isDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function validateInquiry(input: unknown):
  | { ok: true; values: InquiryValues }
  | { ok: false; errors: InquiryErrors } {
  const source = input && typeof input === "object" && !Array.isArray(input)
    ? input as Record<string, unknown>
    : {};
  const values = { ...EMPTY_INQUIRY };
  const errors: InquiryErrors = {};

  for (const field of Object.keys(INQUIRY_LIMITS) as InquiryField[]) {
    const raw = source[field];
    if (typeof raw !== "string") {
      if (raw !== undefined || (field !== "preferredDate" && field !== "location")) {
        errors[field] = "Please enter text in this field.";
      }
      continue;
    }
    values[field] = raw.trim().replace(/\r\n?/g, "\n");
    if (raw.length > INQUIRY_LIMITS[field]) {
      errors[field] = `Please keep this to ${INQUIRY_LIMITS[field].toLocaleString("en-US")} characters or fewer.`;
    } else if (CONTROL_CHARACTERS.test(raw)) {
      errors[field] = "Please remove unsupported characters from this field.";
    } else if (field !== "message" && /[\r\n]/.test(raw)) {
      errors[field] = "Please keep this field on one line.";
    }
  }

  if (!errors.name && values.name.length < 2) errors.name = "Please enter your name (at least 2 characters).";
  if (!errors.email && !isEmail(values.email)) errors.email = "Please enter a valid email address, like you@example.com.";
  if (!errors.type && values.type.length < 2) errors.type = "Tell me what you have in mind, or write ‘Let’s talk about it’.";
  if (!errors.preferredDate && values.preferredDate && !isDate(values.preferredDate)) {
    errors.preferredDate = "Please choose a valid date, or leave this blank.";
  }
  if (!errors.message && values.message.length < 20) {
    errors.message = "Share a little more about your story (at least 20 characters).";
  }

  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, values };
}

export function passesSpamChecks(input: unknown, now = Date.now()): boolean {
  if (!input || typeof input !== "object" || Array.isArray(input)) return false;
  const payload = input as Record<string, unknown>;
  return typeof payload.website === "string"
    && payload.website === ""
    && typeof payload.startedAt === "number"
    && Number.isFinite(payload.startedAt)
    && now - payload.startedAt >= 1800
    && now - payload.startedAt <= 24 * 60 * 60 * 1000;
}

