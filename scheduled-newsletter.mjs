// Runs Sundays at 10am MT (16:00 UTC). Claude writes a seasonal, light-magic
// newsletter; it goes to all active subscribers in batches.
import { sql, sendEmail, brandShell, goldBtn } from "./_lib.mjs";

export const config = { schedule: "0 16 * * 0" };

export default async () => {
  const prompt = `Write this week's short newsletter for Amber's Alchemy Apothecary
(AwakenAgain.com) — mystical but credible herbal wellness, dark purple & antique gold,
light magic ONLY (never curses/hexes/harm), no medical claims.

Include: (1) a warm seasonal opening tied to the current time of year (today is ${new Date().toDateString()}),
(2) one herbal folklore tidbit, (3) a featured product moment, (4) a soft invitation to the
Grimoire of Wellness Subscription — $7.77/month for the full 88-page Living Grimoire,
10% off storewide, early access, and members-only monthly content, cancel anytime,
(5) discount code SECOND10 and free shipping at $75+.

Return ONLY JSON, no fences: {"subject":"...","preheader":"...","html_body":"..."}.
html_body is inner HTML only (p/h3/em tags, no full document), colors inherit.`;

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": process.env.ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-6",
      max_tokens: 1800,
      messages: [{ role: "user", content: prompt }],
    }),
  });
  if (!res.ok) throw new Error(`Anthropic ${res.status}: ${await res.text()}`);
  const data = await res.json();
  const text = data.content.map(b => b.text || "").join("").replace(/```json|```/g, "").trim();
  const { subject, preheader, html_body } = JSON.parse(text);

  const html = brandShell({
    title: subject,
    preheader,
    bodyHtml: html_body + goldBtn(process.env.SITE_URL, "Visit the Apothecary ✦"),
  });

  const subs = await sql`SELECT email FROM subscribers WHERE status = 'active'`;
  let sent = 0;
  for (let i = 0; i < subs.length; i += 40) {
    const batch = subs.slice(i, i + 40);
    await Promise.all(batch.map(s =>
      sendEmail({ to: s.email, subject, html })
        .then(() => sql`INSERT INTO email_log (kind, recipient, subject)
                        VALUES ('campaign', ${s.email}, ${subject})`)
        .then(() => sent++)
        .catch(e => console.error("send fail", s.email, e.message))
    ));
  }

  return new Response(`newsletter sent to ${sent}/${subs.length}`);
};
