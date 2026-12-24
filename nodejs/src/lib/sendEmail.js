// sendEmail.js

import { transporter } from "./mailer";


// Lead emails go to LEAD_NOTIFY_EMAIL (comma-separated for several people),
// or to EMAIL_USER when it is not set.
export async function sendEmail({ subject, html, to }) {
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: to || process.env.LEAD_NOTIFY_EMAIL || process.env.EMAIL_USER,
    subject,
    html,
  });
}
export async function sendConfirmationEmail({ subject, html, to }) {
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: to || process.env.EMAIL_USER,
    subject,
    html,
  });
}