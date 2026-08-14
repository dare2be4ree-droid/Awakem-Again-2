// POST /.netlify/functions/subscribe  { "email": "...", "source": "site|quiz|checkout|qr" }
// Adds to subscribers + sends a branded welcome email with SECOND10.
import { sql, sendEmail, brandShell, goldBtn } from "./_lib.mjs";

export default async (req) => {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });

  let email, source;
  try {
    const body = await req.json();
    email = String(body.email || "").trim().toLowerCase();
    source = ["site", "quiz", "checkout", "qr"].includes(body.source) ? body.source : "site";
  } catch { return new Response("Bad request", { status: 400 }); }

  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))
    return new Response(JSON.stringify({ ok: false, error: "invalid email" }), { status: 400 });

  const inserted = await sql`
    INSERT INTO subscribers (email, source) VALUES (${email}, ${source})
    ON CONFLICT (email) DO UPDATE SET status = 'active'
    RETURNING (xmax = 0) AS is_new`;

  if (inserted[0]?.is_new) {
    await sendEmail({
      to: email,
      subject: "Welcome to the Apothecary ✦ here's 10% off",
      html: brandShell({
        title: "The candles are lit for you",
        preheader: "Your welcome gift: code SECOND10",
        bodyHtml: `
          <p>Welcome, kindred spirit. You're now part of the Awaken Again circle —
          seasonal herbal wisdom, folklore, and first word on new potions.</p>
          <p>Your welcome gift: <strong style="color:#d4af37;">10% off</strong> with code
          <strong style="color:#d4af37;">SECOND10</strong> (and shipping is free at $75+).</p>
          <p>Curious about the deeper path? The <em>Grimoire of Wellness Subscription</em>
          ($7.77/month) unlocks the full 88-page Living Grimoire, 10% off storewide,
          and members-only monthly rituals &amp; deep dives. Cancel anytime.</p>
          ${goldBtn(process.env.SITE_URL, "Enter the Apothecary ✦")}`,
      }),
    });
    await sql`INSERT INTO email_log (kind, recipient, subject)
              VALUES ('welcome', ${email}, 'Welcome + SECOND10')`;
  }

  return new Response(JSON.stringify({ ok: true }), {
    headers: { "Content-Type": "application/json" },
  });
};
