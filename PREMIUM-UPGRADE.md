# StudioSpace 2.0
Frontend-only redesign. Existing backend archive remains unchanged.

- Violet / warm ivory visual system, dark theme palette, consistent typography.
- Three-slide cinematic hero with manual navigation and opt-in autoplay; reduced-motion support.
- Working home search and five category links pass query parameters to existing Explore filters.
- Creator support section, auth entrance animation and refreshed shared page colors.
- Removed unverified homepage marketing statistics.
- Existing API endpoints, auth handlers and booking logic retained.

## Run locally
Use existing server setup from its README. In this client directory, create `.env.local` using the original README's variables, then run `npm ci`, `npm run dev`, `npm run lint`, and `npm run build`. Use the existing API URL and Google OAuth client ID. No credentials are included.

## Verification and limitations
TypeScript/TSX parser check performed; full dependency install, lint, build, browser rendering and end-to-end tests not verified in this environment. Hero photography uses existing remote Unsplash image references; availability not verified. No deployment or Git commits made. Existing assignment compliance gaps are outside this redesign scope (for example featured studios currently use client-side slice rather than MongoDB limit). Verify light/dark contrast, mobile layout, OAuth, private route reload, CRUD and booking against the running server before submission. Support copy does not claim unverified insurance or 24/7 service.
