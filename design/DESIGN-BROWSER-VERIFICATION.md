# Browser Verification Evidence

Browser used: Safari 27.2 (`safaridriver`, macOS). Prototype served locally from the design directory at `http://127.0.0.1:8765/prototype/index.html`. No external network asset requests are used by the prototype.

- Individual inventory views loaded: **287/287**; route title mismatches: **0**.
- Page screenshots: **287** at 1366 × 768, `screenshots/pages/`.
- Responsive screenshots: **42** (six layout groups × seven required viewport sizes), `screenshots/responsive/`.
- Measured horizontal overflow: **0** captures.
- Broken local images: **0**.
- Captured `window.error`, unhandled promise rejection, and `console.error`: **0**. Console warnings and browser-internal diagnostics were not collected.
- Interactions: **13/13 passed** in `browser-interactions.json`.

Visual review found the pre-auth mobile screen was initially mixed with generic metric cards. That route was separated into neutral login, cooperative selection and role selection; screenshot and interaction evidence was regenerated from cache-busted JavaScript.

The Qwen distribution was separately opened at 1440 × 900. KMSIT Koperasi branding and the supplied original logo rendered; local CSS, JS, original-logo favicon, and original logo loaded with zero runtime errors and no external visual asset reference. Evidence is in `qwen-baseline-verification.json` and `screenshots/responsive/qwen-baseline-1440x900.png`. The page and responsive screenshots demonstrate layout and navigation coverage only. They show that many pages share a generic template and are not evidence of business-specific mockup completeness.
