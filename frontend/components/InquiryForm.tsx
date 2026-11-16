"use client";

import { useEffect, useRef, useState, type FocusEvent, type FormEvent } from "react";
import {
  FACEBOOK_URL,
  INQUIRY_LIMITS,
  UNAVAILABLE_MESSAGE,
  validateInquiry,
  type InquiryErrors,
  type InquiryField,
} from "@/lib/inquiry";

type Status = { kind: "idle" | "submitting" | "success" | "error"; message: string };
type CopyStatus = { kind: "idle" | "copying" | "copied" | "manual" | "error"; message: string };

export default function InquiryForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const summaryRef = useRef<HTMLParagraphElement>(null);
  const copySummaryRef = useRef<HTMLParagraphElement>(null);
  const startedAt = useRef(0);
  const sending = useRef(false);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [availability, setAvailability] = useState<boolean | null>(null);
  const [availabilityCheckFailed, setAvailabilityCheckFailed] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "idle", message: "" });
  const [copyStatus, setCopyStatus] = useState<CopyStatus>({ kind: "idle", message: "" });
  const [manualCopyText, setManualCopyText] = useState("");

  useEffect(() => {
    startedAt.current = Date.now();
    const controller = new AbortController();
    fetch("/api/inquiry", { signal: AbortSignal.any([controller.signal, AbortSignal.timeout(10_000)]), cache: "no-store" })
      .then(response => response.ok ? response.json() : Promise.reject())
      .then(data => {
        if (data && typeof data === "object" && "available" in data && typeof data.available === "boolean") {
          setAvailability(data.available);
        } else {
          throw new Error("Availability could not be verified");
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setAvailabilityCheckFailed(true);
          setAvailability(false);
        }
      });
    return () => controller.abort();
  }, []);

  function focusFirstError(nextErrors: InquiryErrors) {
    const first = Object.keys(nextErrors)[0];
    if (first) formRef.current?.querySelector<HTMLInputElement | HTMLTextAreaElement>(`[name="${first}"]`)?.focus();
  }

  function handleFieldBlur(event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const form = event.currentTarget.form;
    const field = event.currentTarget.name as InquiryField;
    if (!form) return;
    const result = validateInquiry(Object.fromEntries(new FormData(form)));
    setErrors(previous => ({ ...previous, [field]: result.ok ? undefined : result.errors[field] }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const formData = Object.fromEntries(new FormData(form));
    const result = validateInquiry(formData);
    if (!result.ok) {
      setErrors(result.errors);
      setStatus({ kind: "error", message: "A few details need a second look. Please check the highlighted fields." });
      focusFirstError(result.errors);
      return;
    }

    setErrors({});
    if (availability !== true) {
      setStatus({ kind: "error", message: "Email sending is not connected yet. Your inquiry has not been sent. You can copy your details below and send them through Facebook." });
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    sending.current = true;
    setStatus({ kind: "submitting", message: "Sending your story…" });
    const slowSendNotice = window.setTimeout(() => {
      setStatus({ kind: "submitting", message: "The email service is taking longer than usual. Your details are safe on this page; please keep it open while we wait for confirmation." });
    }, 8_000);
    try {
      const prepared = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...result.values, website: formData.website, startedAt: startedAt.current }),
        signal: AbortSignal.timeout(10_000),
      });
      const data = await prepared.json().catch(() => null) as {
        submission?: Record<string, string>;
        error?: string;
        errors?: InquiryErrors;
      } | null;
      if (!prepared.ok || !data?.submission) {
        if (data?.errors) {
          setErrors(data.errors);
          focusFirstError(data.errors);
        }
        setStatus({ kind: "error", message: data?.error || "Please refresh the page and try again. Your inquiry has not been sent." });
      } else {
        const response = await fetch("https://formsubmit.co/ajax/kingjohndel@gmail.com", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data.submission),
          signal: AbortSignal.timeout(60_000),
        });
        const accepted = await response.json().catch(() => null) as { success?: unknown; message?: unknown } | null;
        if (response.ok && (accepted?.success === true || accepted?.success === "true")) {
          setStatus({ kind: "success", message: "Thank you. Your inquiry has been accepted by the email service. We look forward to hearing your story." });
          form.reset();
          startedAt.current = Date.now();
        } else if (typeof accepted?.message === "string" && /needs activation/i.test(accepted.message)) {
          setStatus({ kind: "error", message: "Email delivery is awaiting activation. Please contact us on Facebook while we finish connecting this form." });
        } else {
          setStatus({ kind: "error", message: "The email service could not accept your inquiry. Your details are still here; please try again later or get in touch on Facebook." });
        }
      }
    } catch {
      setStatus({ kind: "error", message: "Your inquiry could not be confirmed. Please check your inbox before trying again to avoid a duplicate, or get in touch on Facebook." });
    }
    finally {
      window.clearTimeout(slowSendNotice);
      sending.current = false;
    }
    // Announce the result and give keyboard users a stable place to continue.
    requestAnimationFrame(() => summaryRef.current?.focus());
  }

  async function handleCopyInquiry() {
    if (!formRef.current || copyStatus.kind === "copying") return;
    const result = validateInquiry(Object.fromEntries(new FormData(formRef.current)));
    if (!result.ok) {
      setErrors(result.errors);
      setCopyStatus({ kind: "error", message: "Please check the highlighted fields before copying your inquiry. Nothing has been sent." });
      setManualCopyText("");
      focusFirstError(result.errors);
      return;
    }

    setErrors({});
    setManualCopyText("");
    setCopyStatus({ kind: "copying", message: "Preparing your inquiry…" });
    const values = result.values;
    const message = [
      "Hello Storytelling By KlaineDavy,",
      "I would like to talk about photography.",
      "",
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Session or event: ${values.type}`,
      ...(values.preferredDate ? [`Preferred date: ${values.preferredDate}`] : []),
      ...(values.location ? [`Location: ${values.location}`] : []),
      "",
      "A little about my story:",
      values.message,
    ].join("\n");

    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard is unavailable");
      await navigator.clipboard.writeText(message);
      setCopyStatus({ kind: "copied", message: "Copied. Open Facebook and paste your inquiry there. Nothing has been sent by this website." });
    } catch {
      setManualCopyText(message);
      setCopyStatus({ kind: "manual", message: "Automatic copying isn’t available. Select and copy the text below, then open Facebook and paste it into a message. Nothing has been sent by this website." });
    }
    requestAnimationFrame(() => copySummaryRef.current?.focus());
  }

  function handleFormInput() {
    if (copyStatus.kind !== "idle") {
      setCopyStatus({ kind: "idle", message: "" });
      setManualCopyText("");
    }
  }

  function fieldProps(field: InquiryField) {
    return {
      id: `inquiry-${field}`,
      name: field,
      maxLength: INQUIRY_LIMITS[field],
      "aria-invalid": Boolean(errors[field]),
      "aria-describedby": errors[field] ? `inquiry-${field}-error` : undefined,
    };
  }

  function errorFor(field: InquiryField) {
    return errors[field] ? <span className="field-error" id={`inquiry-${field}-error`}>{errors[field]}</span> : null;
  }

  return (
    <form ref={formRef} className="inquiry-form" method="post" action="/api/inquiry" onSubmit={handleSubmit} onInput={handleFormInput} noValidate aria-label="Photography inquiry" aria-busy={status.kind === "submitting" || availability === null}>
      <p>Start wherever you are. An idea, a date, a feeling you want to keep. Fields marked * are required.</p>
      {availability === false && (
        <div className="form-status" role="note">
          <p>{availabilityCheckFailed
            ? "We couldn’t check online inquiry availability. No message has been sent. Please refresh this page to try again, or get in touch through the official Facebook page."
            : UNAVAILABLE_MESSAGE}</p>
          <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">Get in touch on Facebook ↗</a>
        </div>
      )}
      <div className="form-pair">
        <div className="form-field">
          <label htmlFor="inquiry-name">Your name *</label>
          <input {...fieldProps("name")} onBlur={handleFieldBlur} type="text" autoComplete="name" required placeholder="What should I call you?" />
          {errorFor("name")}
        </div>
        <div className="form-field">
          <label htmlFor="inquiry-email">Email address *</label>
          <input {...fieldProps("email")} onBlur={handleFieldBlur} type="email" autoComplete="email" inputMode="email" required placeholder="you@example.com" />
          {errorFor("email")}
        </div>
      </div>
      <div className="form-field">
        <label htmlFor="inquiry-type">Session or event type *</label>
        <input {...fieldProps("type")} onBlur={handleFieldBlur} type="text" required placeholder="What do you have in mind?" list="inquiry-type-ideas" />
        <datalist id="inquiry-type-ideas"><option value="Let’s talk about it" /><option value="Something else" /></datalist>
        {errorFor("type")}
      </div>
      <div className="form-pair">
        <div className="form-field">
          <label htmlFor="inquiry-preferredDate">Preferred date <span>(optional)</span></label>
          <input {...fieldProps("preferredDate")} onBlur={handleFieldBlur} type="date" />
          {errorFor("preferredDate")}
        </div>
        <div className="form-field">
          <label htmlFor="inquiry-location">Location <span>(optional)</span></label>
          <input {...fieldProps("location")} onBlur={handleFieldBlur} type="text" autoComplete="off" placeholder="Where will your story unfold?" />
          {errorFor("location")}
        </div>
      </div>
      <div className="form-field">
        <label htmlFor="inquiry-message">Tell me a little about your story. *</label>
        <textarea {...fieldProps("message")} onBlur={handleFieldBlur} rows={5} minLength={20} required placeholder="The people, the occasion, the little things that matter to you…" />
        {errorFor("message")}
      </div>
      <div aria-hidden="true" style={{ position: "absolute", width: 1, height: 1, padding: 0, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" }}>
        <label htmlFor="inquiry-website">Leave this field empty</label>
        <input id="inquiry-website" name="website" tabIndex={-1} autoComplete="off" maxLength={200} />
      </div>
      <p className="form-privacy">This form sends your details through FormSubmit to Storytelling By KlaineDavy to respond to your inquiry. Please avoid sharing sensitive information. This website does not store a copy of your message. <a href="/privacy">Read the privacy notice.</a></p>
      <button className="button" type="submit" disabled={status.kind === "submitting" || availability === null}>
        {status.kind === "submitting" ? "Sending your inquiry…" : availability === null ? "Checking availability…" : "Send Inquiry"}
        <span aria-hidden="true">↗</span>
      </button>
      <p ref={summaryRef} className={`form-status ${status.kind}`} role={status.kind === "error" ? "alert" : "status"} aria-live={status.kind === "error" ? "assertive" : "polite"} aria-atomic="true" tabIndex={-1}>{status.message}</p>
      {(availability === false || status.kind === "error") && (
        <section className="inquiry-fallback" aria-label="Prepare an inquiry for Facebook">
          <p>You can still prepare your inquiry here. Copy your details, then paste them into a private message on the official Facebook page.</p>
          <button className="button copy-inquiry" type="button" onClick={handleCopyInquiry} disabled={copyStatus.kind === "copying"}>
            {copyStatus.kind === "copying" ? "Preparing your inquiry…" : "Copy inquiry details"}
            <span aria-hidden="true">↗</span>
          </button>
          <p
            ref={copySummaryRef}
            id="inquiry-copy-status"
            className="form-status"
            data-state={copyStatus.kind}
            role={copyStatus.kind === "error" ? "alert" : "status"}
            aria-live={copyStatus.kind === "error" ? "assertive" : "polite"}
            aria-atomic="true"
            tabIndex={-1}
          >{copyStatus.message}</p>
          {manualCopyText && (
            <div className="form-field">
              <label htmlFor="inquiry-copy-text">Your prepared inquiry — select and copy this text</label>
              <textarea
                id="inquiry-copy-text"
                value={manualCopyText}
                readOnly
                rows={10}
                aria-describedby="inquiry-copy-status"
                onFocus={event => event.currentTarget.select()}
              />
            </div>
          )}
          <a className="text-link" href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">Open Facebook to send your inquiry <span aria-hidden="true">↗</span></a>
        </section>
      )}
      <noscript><p>This inquiry form needs JavaScript. Please get in touch through <a href={FACEBOOK_URL}>the official Facebook page</a>.</p></noscript>
    </form>
  );
}

