import { Resend } from 'resend';

let client = null;

function getClient() {
  if (!process.env.RESEND_API_KEY) return null;
  if (!client) client = new Resend(process.env.RESEND_API_KEY);
  return client;
}

// Sends an email notification when the contact form is submitted.
// Silently no-ops (returns { skipped: true }) if RESEND_API_KEY or
// CONTACT_EMAIL_TO isn't configured, so the contact form still works —
// messages are always saved to MongoDB regardless of email delivery.
export async function sendContactNotification({ name, email, subject, message }) {
  const resend = getClient();
  const to = process.env.CONTACT_EMAIL_TO;

  if (!resend || !to) {
    return { skipped: true, reason: 'RESEND_API_KEY or CONTACT_EMAIL_TO not set' };
  }

  return resend.emails.send({
    // resend.dev's sandbox sender works with zero setup for testing.
    // Once you verify your own domain in Resend, switch this to
    // something like "Portfolio <contact@yourdomain.com>".
    from: process.env.RESEND_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>',
    to,
    replyTo: email,
    subject: `New portfolio message: ${subject}`,
    text: `From: ${name} <${email}>\n\n${message}`,
    html: `
      <div style="font-family: sans-serif; line-height: 1.6;">
        <p><strong>From:</strong> ${escapeHtml(name)} (${escapeHtml(email)})</p>
        <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <hr />
        <p>${escapeHtml(message).replace(/\n/g, '<br />')}</p>
      </div>
    `,
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
