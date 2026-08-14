# Awaken Mobile — Full Project Build Prompt
### Awaken With Amber LLC | Developer-First, Privacy-First Mobile Network

---

## 1. Vision Statement (use this as your master prompt/brief)

> Build "Awaken Mobile," a branded eSIM/SIM mobile network operated by Awaken With Amber LLC, that resells wholesale connectivity from major US carriers (piggybacking on their towers the same way Cricket, Boost, and Mint Mobile do). The network must ship on devices running a de-Googled, open-source Android base with no forced system apps, full user control over every permission and background process, and zero ad-tech data collection. The audience is developers and privacy-conscious consumers. Awaken With Amber LLC owns the brand, billing relationship, and customer base; a partner MVNE (Mobile Virtual Network Enabler) owns the underlying wholesale carrier relationships and handles regulatory Carrier-of-Record duties.

---

## 2. MVNE Partner Outreach (Contacts Found)

| Provider | Best contact | Notes |
|---|---|---|
| **Gigs** (gigs.com) | Contact form at gigs.com/contact (sales-only channel) or support@gigs.com for general questions | Positions itself as "MVNO in a box" / "MVNE/A built in." Partners include AT&T and T-Mobile in the US. Offers Carrier-of-Record service, so you don't personally hold the FCC compliance burden. |
| **Telnyx** | sales@telnyx.com, +1 (312) 945-7420 | Developer-first API positioning; already markets itself toward exactly your audience ("developer-friendly platform," private global network). Good fit for the "built by developers, for developers" pitch. |
| **1GLOBAL** (formerly Truphone) | business.help@1global.com | Larger, more enterprise-oriented; MVNO in 12 countries, licensed telecom provider in 40+. Heavier compliance/security posture (useful if "secure from data collection" becomes a selling point to enterprise dev teams too). |
| **KORE Wireless** | sales@koretelematics.com, (866) 710-4028 / (877) 710-5673 | More IoT/M2M-focused historically, multi-carrier (GSM/CDMA/Satellite) — worth a call if you want a satellite-inclusive story from day one. |

**Recommended order to contact:** Telnyx first (best audience fit + fastest developer-centric sales process), then Gigs (most complete "MVNO in a box" turnkey platform), then 1GLOBAL and KORE as backups/comparisons. Get quotes from at least 2 before committing — pricing and minimums vary significantly.

Use the email drafts already prepared (direct partnership inquiry or the shorter info-request version) — swap in your legal name and send from a domain email (not a personal Gmail) to be taken seriously by enterprise sales teams.

---

## 3. What "Piggybacking on Every Network" Actually Looks Like

You cannot legally or technically connect to a competitor's towers without a contract — that contract *is* the product these MVNEs sell. Realistic multi-network coverage stack:

1. **Primary cellular (your MVNE agreement):** typically AT&T or T-Mobile wholesale access via your chosen MVNE — this is your "piggyback" layer, functionally identical to how Cricket rides AT&T's network.
2. **Wi-Fi calling / Wi-Fi data offload:** standard feature most MVNEs already support — falls back to any Wi-Fi network the phone connects to, reducing cellular dependency and cost.
3. **Satellite fallback (emerging, verify current availability with each MVNE):** T-Mobile's Starlink Direct-to-Cell and services like Skylo now offer satellite SMS/basic data fallback in dead zones — ask each MVNE directly whether/when this is available for wholesale resale, since availability is changing fast in 2026.
4. **NFC / device-level:** NFC (tap-to-pay, tap-to-pair) is a device hardware feature, not a network one — this lives in your device/OS spec, not your carrier agreement.

---

## 4. Device/OS Track — "Built By Developers, For Developers"

- **Base OS:** GrapheneOS (Pixel hardware, strongest security track record) or CalyxOS/LineageOS (broader device support) — both are open source, AOSP-derived, and already ship with **no Google apps, no forced system apps, and granular per-app permission and network/background-activity control.**
- **App ecosystem:** Ship with F-Droid (open-source app repository) as the default store instead of Google Play; allow sideloading and root access for developer users.
- **Positioning:** "Full access to every file, permission, app, background and foreground process" is a true, sellable claim for GrapheneOS/CalyxOS — don't build this from scratch; brand an existing hardened AOSP fork.
- **Transparency requirement:** publish your OS build's full source (it already is, under GPL/Apache licenses from upstream) so developers can audit exactly what's running — this is your strongest differentiator vs. Cricket/Boost/Mint, none of which offer this.

---

## 5. Licenses, Certifications & Legal Filings — What You'll Actually Need

**Important:** I can't file these on your behalf — most require a licensed telecom attorney or direct filing by your business, and several have real fees and processing times. Here's the accurate checklist so you know what to ask your MVNE partner and your lawyer:

| Requirement | What it is | Who typically handles it |
|---|---|---|
| **FCC Common Carrier / telecom reseller registration** | US telecom resellers generally register with the FCC (Form 499-A for a Telecommunications Reporting Worksheet) and pay into USF (Universal Service Fund) | Often absorbed by your MVNE if they act as Carrier of Record — confirm this explicitly in your contract |
| **State PUC/PSC registration** | Many states require a separate certificate of authority to resell telecom service in-state | Varies by state; ask your MVNE which states they cover as Carrier of Record |
| **CPNI compliance program** | FCC rules requiring you to protect Customer Proprietary Network Information (call records, location data) and file an annual compliance certification | Your business, even if MVNE handles infrastructure — you need an internal privacy/data-handling policy |
| **E911 compliance** | Federal requirement that your service supports emergency location routing | Handled at the network layer by your MVNE/host carrier — confirm in contract |
| **Business entity/DBA registration for "Awaken Mobile"** | If operating under a name different from "Awaken With Amber LLC," register a DBA (fictitious business name) in your state | State Secretary of State filing — inexpensive, ~$10-100 depending on state |
| **Trademark search + filing** | Before marketing "Awaken Mobile" nationally, run a USPTO trademark search and consider filing | USPTO.gov, or a trademark attorney |
| **Reseller/wholesale agreement (contract, not a license)** | The actual MVNE contract governing your access, pricing, and compliance split | Negotiated directly with Telnyx/Gigs/1GLOBAL/KORE |
| **GSMA eSIM (SGP.22) compliance** | Standard your eSIM provisioning must follow — your MVNE's platform handles this technically | Confirm your MVNE is GSMA-accredited (1GLOBAL explicitly is) |

**Bottom line:** if you pick an MVNE that offers Carrier-of-Record service (Gigs and 1GLOBAL both explicitly advertise this), the majority of the FCC/state/CPNI/E911 burden shifts to them contractually — that's the single most important question to ask on your first call with each provider.

---

## 6. Recommended Build Sequence

1. Send outreach emails to Telnyx and Gigs this week (drafts ready).
2. Get wholesale pricing + Carrier-of-Record terms from at least 2 providers before choosing.
3. In parallel, flash a test device with GrapheneOS or CalyxOS and start documenting the developer-facing permission/control UX for your pitch deck and marketing site.
4. File the DBA for "Awaken Mobile" (or your chosen brand name) once finalized.
5. Consult a telecom-specific attorney before signing any MVNE contract — the Carrier-of-Record clause is the one clause worth paying a lawyer to review carefully.
6. Build your customer-facing checkout/provisioning flow once an MVNE is chosen (most offer a hosted checkout, like Gigs Connect, to shortcut this).

---

*This document is a planning and outreach tool. It reflects publicly available information about MVNE providers as of July 2026 — verify current terms, coverage, and satellite-resale availability directly with each provider, since this space is moving quickly.*
