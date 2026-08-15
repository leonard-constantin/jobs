# Dynamic MYP Maths Curriculum Mapper

A local, single-page prototype for framing mathematically rigorous MYP units with dynamic real-world contexts.

## What this demo includes

- Left panel input workflow for:
  - Maths domain
  - MYP key concept
  - Related concepts (multi-select)
  - Global context
  - Year level
  - Current real-world topic/global event
- Right panel generated output with:
  - Unit title
  - Statement of inquiry
  - Factual, conceptual, and debatable inquiry questions
  - 3 sample lesson/task ideas
  - A rigour-preservation explanation paragraph
- Comparison section showing one domain reframed through 3 topics
- 6 seeded examples spanning multiple maths domains
- "Reset to example" button

## Tech stack

- React
- Vite
- Plain CSS (no UI framework)

## Run locally

1. Open a terminal in this folder:
   ```bash
   cd dynamic-myp-maths-curriculum-mapper
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the local dev server:
   ```bash
   npm run dev
   ```
4. Open the URL shown in terminal (typically `http://localhost:5173`).

## Build for local handoff

```bash
npm run build
npm run preview
```

This creates a production build in `dist/` and serves it locally for quick demo validation.
