# Project memory

## Product intent & audience

- MinchiHQ is the customer's digital business headquarters, positioned as an Outcome-as-a-Service (OaaS) company — not a plain SaaS dashboard or document manager.
- Complex work (people, technology, AI, IoT, expertise, APIs) happens behind the scenes; visitors see only four simple actions: Upload Documents, Check Accounts, Explore Insights, Ask Minchi ("Upload. Check. Explore. Ask.").
- Target audience: international business owners and investors; hero must feel premium and modern.
- Homepage hero was redesigned to carry this positioning; scope is hero-only changes — existing site structure, navigation, header, footer, and other homepage sections must not be rebuilt or modified.

## Brand personality & voice

- Confident, outcome-focused, simple: visitor should instantly grasp (1) MinchiHQ is their business headquarters, (2) four simple actions, (3) Minchi handles the complexity and delivers outcomes.
- Avoid overwhelming visitors with ecosystem explanations in the hero.
- "Do not invent URLs" — reuse existing CTA destinations only.

## Visual design & UX direction

- Brand colors: white ~95% of visual area; navy #15162A; orange #FF5C1A; yellow #FFCB01; orange-to-yellow gradient used sparingly.
- Minimal, clean, flat design with generous whitespace; premium subtle shadows, no excessive floating cards or decorative effects.
- Hero layout: left = headline, supporting text, four actions with icons, CTA pair ("Get Started" primary, "Explore MinchiHQ" secondary); right = device composition with the actual supplied mobile mockup as primary foreground device and tablet mockup slightly behind — never substitute generic/placeholder screenshots, never distort, stretch, or crop screens.
- Responsive: tablet adapts composition without crowding text; mobile prioritizes the mobile mockup (tablet below or omitted on narrowest viewports for clarity).
- Maintain accessibility; optimize mockup images for performance without quality loss.

## Decisions, constraints & rationale

- Hero implemented with exact uploaded tablet and mobile dashboard assets; both devices fully visible with realistic proportions.
- Page builds and type-checks successfully.
- A pre-existing unused icon import in the navigation file blocks the project-wide style check; intentionally left untouched to preserve the hero-only scope.

## Open questions & assumptions

- Assume both mockup assets (mobile + tablet) were supplied and located in the project; if tablet is ever missing, layout should remain ready for it to be added.
- Existing unused icon import in navigation needs eventual cleanup (out of current scope).
- Reused CTA destinations assumed correct; not verified against live site routing.