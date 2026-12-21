import nodemailer from 'nodemailer';

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function createTransporter() {
  const port = Number(process.env.SMTP_PORT || 587);
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
}

export async function sendWelcomeEmail({ to, name }) {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return { skipped: true };
  }
  const safeName = escapeHtml(name);
  const transporter = createTransporter();
  return transporter.sendMail({
    from: `"THE DAILY" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
    to,
    subject: 'Welcome to THE DAILY',
    text: `Hi ${name}, welcome to THE DAILY. Read news, watch Shorts, and join debates.`,
    html: `<div style="font-family:sans-serif;max-width:520px;margin:auto;padding:24px;border:1px solid #111110;border-radius:12px;">
      <p style="font-size:11px;letter-spacing:0.2em;color:#55544E;margin:0 0 4px;">VYRO</p>
      <h1 style="margin:0 0 12px;color:#111110;">THE DAILY</h1>
      <p>Hi <strong>${safeName}</strong>, thanks for joining!</p>
      <p>Customize your Worldwide or local news feed anytime from your Profile.</p>
    </div>`
  });
}
