# Component Specification — Proposed

Status: proposed, not owner-approved. Existing implementation is in `prototype/style.css` and `prototype/index.html`.

| Component | Intended use | States / behavior | Current implementation |
|---|---|---|---|
| Application header | Brand, surface and state selectors | Responsive wrap; neutral mobile pre-auth identity | Basic header, selectors |
| Surface navigation | Groups and page links | Active page; collapsible group | Details/summary and buttons |
| Metric card | Summary metric | Value and label | Static demo values |
| Data table | Module records | Search, horizontal scroll, empty state | Shared generic table |
| Action toolbar | Search and primary actions | Wraps on narrow screens | Basic buttons and input |
| Form dialog | Simulated create/review | Required field, cancel/save | Shared dialog form |
| Status notice | Loading/empty/error/success/offline/denied | Copy and visibility varies by selector | State selector simulation |
| POS receipt | Thermal receipt preview | 58/80mm selector text, print action | Static receipt preview |

Accessibility acceptance still needs keyboard, focus, contrast, touch-target, screen-reader, and real-browser checks. Do not interpret this proposal as a component library or completed design system.
