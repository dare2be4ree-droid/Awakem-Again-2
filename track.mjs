// POST /.netlify/functions/track  { "event": "pageview", "path": "/", "ref": "pinterest" }
// First-party, cookieless analytics. Frontend snippet (add site-wide):
//
// <script>
// (function(){
//   var ref = document.referrer ? new URL(document.referrer).hostname : "";
//   navigator.sendBeacon("/.netlify/functions/track", JSON.stringify({
//     event: "pageview", path: location.pathname, ref: ref
//   }));
// })();
// </script>
import { sql } from "./_lib.mjs";

const ALLOWED = ["pageview", "add_to_cart", "quiz_complete", "checkout_start", "subscribe_click"];

export default async (req) => {
  if (req.method !== "POST") return new Response("ok"); // beacons sometimes preflight
  try {
    const { event, path, ref } = await req.json();
    if (!ALLOWED.includes(event)) return new Response("ignored");
    await sql`INSERT INTO site_events (event, path, ref)
              VALUES (${event}, ${String(path || "").slice(0, 200)}, ${String(ref || "").slice(0, 120)})`;
  } catch { /* never block the page */ }
  return new Response("ok");
};
