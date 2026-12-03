import nodemailer from "nodemailer";

export const runtime = "nodejs";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

async function sendViaMailApi(subject: string, text: string) {
  const { MAIL_API_TOKEN, MAIL_MAILBOX_ID, CONTACT_TO } = process.env;
  const res = await fetch(
    `https://api.mail.hostinger.com/api/v1/mailboxes/${MAIL_MAILBOX_ID}/send`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${MAIL_API_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        to: [CONTACT_TO || "teo@rizoulis.com"],
        displayName: "rizoulis.com contact form",
        subject,
        text,
      }),
    }
  );
  if (!res.ok) {
    throw new Error(`Mail API ${res.status}: ${(await res.text()).slice(0, 300)}`);
  }
}

async function sendViaSmtp(subject: string, text: string, name: string, email: string) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;
  const port = Number(SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  await transporter.sendMail({
    from: `"rizoulis.com" <${SMTP_USER}>`,
    to: CONTACT_TO || SMTP_USER,
    replyTo: `"${name.replace(/"/g, "")}" <${email}>`,
    subject,
    text,
  });
}

export async function POST(req: Request) {
  const env = process.env;
  const useMailApi = Boolean(env.MAIL_API_TOKEN && env.MAIL_MAILBOX_ID);
  const useSmtp = Boolean(env.SMTP_HOST && env.SMTP_USER && env.SMTP_PASS);
  if (!useMailApi && !useSmtp) {
    return Response.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) {
    return Response.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (clean(body.company, 200)) {
    return Response.json({ ok: true });
  }

  const name = clean(body.name, 200);
  const email = clean(body.email, 200);
  const subject = clean(body.subject, 200);
  const message = clean(body.message, 5000);

  if (!name || !subject || !message || !/^\S+@\S+\.\S+$/.test(email)) {
    return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const mailSubject = `[rizoulis.com] ${subject}`;
  const mailText = `New message from the rizoulis.com contact form.

Name: ${name}
Email: ${email}
Subject: ${subject}

${message}

(Reply to ${email})`;

  try {
    if (useMailApi) {
      await sendViaMailApi(mailSubject, mailText);
    } else {
      await sendViaSmtp(mailSubject, mailText, name, email);
    }
  } catch (err) {
    console.error("contact form send failed", err);
    return Response.json({ ok: false, error: "send_failed" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
