# Project memory

## Product intent & audience

- Minchi is a business management platform product site (marketing/explainer site) built with Vite + React.
- Target audience: multi-business owners and their teams (e.g., accountants, collaborators); site sells the idea of consolidating scattered business info (sales, documents, dashboards, accountant/AI chat, external systems).
- The site tells the story of three owners — Peter (Europe), Hannah (USA), Saman (Sri Lanka) — who run a shared portfolio of 12 businesses and adopt Minchi to solve shared pain points (paper chaos, delayed info, gut-feel decisions, chasing people).

## Brand personality & voice

- Storytelling-oriented: content framed as a narrative with characters, chapters, pull-quotes, and an epilogue inviting visitors to "make it their own story."
- Warm but cinematic; ends with a clear contact call-to-action.

## Visual design & UX direction

- Shared design system: design tokens, shared components (`Reveal`, `PageHero`, `useInView`) and CSS utility classes — new pages should reuse these conventions.
- Standard page style is light: white backgrounds with subtle grid pattern and soft orange glow; dark-on-white text. Hero sections should match this light background — the home hero was converted from a dark starry theme to white, consistent with other page heroes.
- Preferred patterns: scroll-driven storytelling with numbered chapter nodes on a central alternating timeline; animated SVG scenes per chapter (pulsing nodes, flowing light comets, floating receipts, breathing chart bars); "meet the cast" cards with flags, local times, and one-line motivations.
- Animated world map scene in the hero: light owner cards, navy labels/dots, orange-yellow pulses flowing into a Minchi HQ hub.
- Animated graphics are valued; all motion must respect `prefers-reduced-motion`.
- Avoid generic step-grid/list page layouts — user explicitly dislikes pages that look like other pages; prefer distinctive, story-style layouts.

## Decisions, constraints & rationale

- How It Works page redesigned as a scroll-driven story; removed old step-grid and collaboration-loop sections.
- Animated SVG story scenes live in a dedicated separate file for maintainability.
- Pain points shown in a "Before Minchi" scene with four pain-point cards before the solution chapters.
- Seven story chapters each map to a product capability: owners meeting, sales flowing in, documents organized, live dashboard, accountant, AI chat, external system integrations.
- Hero background unified to white across pages (user request); world scene recolored accordingly.
- Build verification after changes is part of the workflow.

## Open questions & assumptions

- Whether other pages should also adopt the storytelling style or remain conventional.
- Exact canonical product terminology and whether the seven capabilities match the real feature set (inferred from the redesign).
- Whether the three characters (Peter, Hannah, Saman) and "12 businesses" are fixed brand canon or illustrative placeholders.