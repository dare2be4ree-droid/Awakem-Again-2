# AwakenAgain Repository Consolidation Plan

## Public-account findings

The public GitHub account currently shows 13 repositories. The likely AwakenAgain sources are:

- ambers-alchemy-apothecary
- Ambers-Appthecary
- Awaken-Newest
- Awaken-Again-2
- Amber-s-Alchemy-Apothecary-
- Website-build
- Owner-new
- owner-repo

The following should not be merged automatically:

- the-bredesen-protocol-by-dr-thomas — separate clinic project
- labsfunctionalneurologyslc — separate clinic project
- build — fork of Netlify Build, not site source
- wpt — forked web-platform test suite
- attest-build-provenance — GitHub Action fork

The referenced commit `0c2f563...` is a merge commit that changed `data.js`, `index.html`, `soap-gallery.js`, `styles.css`, and `sw.js`. It is evidence of an earlier merge, not proof that the repository contains the best version of every feature.

## Safe merge sequence

1. Enable branch protection on `main`.
2. Create `migration/stage-0-audit`.
3. Create Git bundles of every repository.
4. Fetch all candidate remotes.
5. Generate file hashes and a feature matrix.
6. Import each legacy history into `legacy-sources/<repo>/` with `git subtree`.
7. Select feature winners individually:
   - theme
   - audio
   - quiz
   - product data
   - images
   - cart
   - checkout
   - soap builder
   - Grimoire
   - admin
8. Promote selected implementations into the canonical app.
9. Add CI and deploy-preview gates.
10. Merge through a reviewed pull request.
11. Archive old repositories only after production verification.

## AI implementation choice

**Primary operator: GitHub Copilot cloud agent.** It is the cleanest fit for repository-native issues, branches, diffs, pull requests, and GitHub review controls.

**Deep migration and codebase analysis: Claude Code.** Use it locally or through GitHub Actions for repository exploration, complex refactors, migration scripts, and a second review.

**Independent verification: OpenAI Codex.** Use a separate Codex task to review the final migration PR, test setup, security boundaries, and PayPal implementation.

Do not let one agent both implement and approve its own high-risk production changes.

## Payment correction

The current approved architecture is:

- PayPal: integrated checkout, verified server-side
- Cash App: `$AmberPatten92`, manual approval
- Venmo: disabled until exact handle and payment link are verified

Remove Stripe, Shopify, Square, Gumroad, Klarna, Afterpay, and `$AmberAlchemy`.

## ASF correction

Apache Software Foundation PMC, Foundation Member, and committer are earned ASF governance statuses. They should not be used as admin-role labels for AwakenAgain.

Use original enterprise roles such as Foundation Owner, Platform Maintainer, Release Approver, Commerce Administrator, Product Curator, and Auditor. This provides the governance structure without implying ASF affiliation.
