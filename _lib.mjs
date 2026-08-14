// Shared helpers for Amber's Alchemy Automation Engine
import { neon } from "@neondatabase/serverless";

export const sql = neon(process.env.DATABASE_URL);

export const ADMIN_EMAILS = ["awaken@consultant.com", "dare2be4ree@gmail.com"];
export const FROM = "Amber's Alchemy Apothecary <hello@awakenagain.com>";

export async function sendEmail({ to, subject, html, replyTo }) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: FROM,
      to: Array.isArray(to) ? to : [to],
      subject,
      html,
      reply_to: replyTo || "hello@awakenagain.com",
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
  return res.json();
}

// Brand email shell — dark purple + antique gold
export function brandShell({ title, bodyHtml, preheader = "" }) {
  return `<!DOCTYPE html><html><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#150b26;font-family:Georgia,'EB Garamond',serif;">
<span style="display:none;max-height:0;overflow:hidden;">${preheader}</span>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#150b26;">
<tr><td align="center" style="padding:32px 16px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#1f1336;border:1px solid #d4af37;border-radius:12px;">
<tr><td style="padding:28px 28px 8px;text-align:center;">
  <div style="font-size:24px;color:#d4af37;letter-spacing:2px;">✦ Amber's Alchemy Apothecary ✦</div>
  <div style="font-size:13px;color:#b9a9d9;margin-top:4px;font-style:italic;">Awaken Again</div>
</td></tr>
<tr><td style="padding:20px 28px;color:#efe6ff;font-size:16px;line-height:1.65;">
  <h2 style="color:#d4af37;font-weight:normal;font-size:20px;margin:0 0 12px;">${title}</h2>
  ${bodyHtml}
</td></tr>
<tr><td style="padding:16px 28px 26px;text-align:center;color:#8f7fb5;font-size:12px;border-top:1px solid #2c1d4d;">
  AwakenAgain.com · Light magic only ✧ blessings, not bindings<br>
  <a href="${process.env.SITE_URL}/unsubscribe" style="color:#8f7fb5;">Unsubscribe</a>
</td></tr>
</table></td></tr></table></body></html>`;
}

export const goldBtn = (href, label) =>
  `<a href="${href}" style="display:inline-block;background:#d4af37;color:#150b26;text-decoration:none;padding:12px 28px;border-radius:8px;font-weight:bold;margin:14px 0;">${label}</a>`;
