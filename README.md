# Tier 1 SSG Architecture

This project strictly adheres to the Tier 1 Digital Identity BLAST Protocol.

## Features
- **Next.js Static Site Generation (SSG)**: 100% Edge-cacheable HTML/CSS/JS via `next export`.
- **Zero-Backend Dependency**: No databases. Content driven entirely by `tier1-config.json`.
- **Serverless Ingestion**: Form telemetry dispatched via Formspree API hooks.
- **Core Web Vitals Supremacy**: Minified JavaScript, PostCSS cross-browser prefixing, and build-time Zero-DNS Typography via `next/font`.
- **Semantic Fluid Hierarchy**: Math-driven CSS tracking and WCAG compliant contrasts tailored via Tailwind CSS.

## Deployment Instructions (Vercel Edge Network)
1. Fork or push this repository to GitHub.
2. Connect the repository to Vercel.
3. Overwrite the Build Command to: `npm run build`
4. Set Output Directory to: `out`
5. Inject the `NEXT_PUBLIC_FORMSPREE_ENDPOINT` environment variable in Vercel.
