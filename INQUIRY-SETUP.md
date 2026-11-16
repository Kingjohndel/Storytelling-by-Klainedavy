# Contact form delivery with FormSubmit

Uses the same FormSubmit AJAX service as Rite Consult, delivering to kingjohndel@gmail.com. FormSubmit sends the email; Gmail receives it. Visitor email is Reply-To.

1. Open the website contact form and submit a clearly marked test inquiry.
2. Check kingjohndel@gmail.com Inbox and Spam for a FormSubmit activation email.
3. Click its activation/confirmation link if requested.
4. Submit a second test and confirm all fields arrive. Click Reply to confirm it targets the visitor email.

No Google Cloud project, Gmail password, OAuth credentials or Resend key is needed. Existing Gmail OAuth secrets are unused and may be removed from hosting settings.

Service acceptance is not proof of inbox delivery or activation. No automatic retries are made. Validation, honeypot, minimum fill time, same-origin checks and bounded per-instance rate limiting remain. The service receives all submitted fields; the application does not log or store inquiries. CAPTCHA is disabled for the AJAX flow; use stronger abuse protection if needed under public traffic.

Local changes must be deployed before the hosted website uses this service.
Official documentation: https://formsubmit.co/

The website API validates and rate-limits preparation only. The browser sends the validated details directly to FormSubmit, matching Rite Consult and supplying the actual page origin. Success is shown only after FormSubmit confirms acceptance. Service outages can still prevent sending.
