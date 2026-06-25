# CLAUDE.md — Frontend Website Rules

## Always Do First
- **Invoke the `frontend-design` skill** before writing any frontend code, every session, no exceptions.

## Reference Images
- If a reference image is provided: match layout, spacing, typography, and color exactly.
  Swap in placeholder content (images via `https://placehold.co/`, generic copy).
  Do not improve or add to the design. Do not apply aesthetic guardrails.
- If no reference image: design from scratch with high craft (see Anti-Generic Guardrails below).
  All aesthetic guardrails apply in this mode only.

## Screenshot Workflow

### First Generation Only — Full Audit Loop
On the initial build from a reference image, run a strict comparison cycle:
- Take a screenshot, compare against the reference image in detail
- Produce an explicit written audit in this format:
    Fixed this round: [list what changed]
    Remaining differences: [every discrepancy still present, with specific measurements]
    Decision: Continue or stop, and explicit justification
- Do not self-approve. If you cannot confirm a value matches with a measurement, treat it as unresolved.
- Only stop when Remaining Differences is genuinely empty, or the user explicitly signs off.
- Minimum 2 rounds. No maximum — continue until the audit is clean.
- If a section is substantially reworked mid-session, restart the full audit loop for that section.

### Subsequent Iterations — Lightweight
After the first generation is approved, or when making changes at the user's direction:
- Screenshot after each change
- Call out any obvious regressions only
- No formal audit required

### Local Server & Screenshots
- **Always serve on localhost** — never screenshot a `file:///` URL.
- Start the dev server: `node serve.mjs` (serves the project root at `http://localhost:3000`)
- `serve.mjs` lives in the project root. Start it in the background before taking any screenshots.
- If the server is already running, do not start a second instance.
- Puppeteer is installed at `C:/Users/Ja5on/AppData/Local/Temp/puppeteer-test/`. Chrome cache is at `C:/Users/Ja5on/.cache/puppeteer/`.
- **Always screenshot from localhost:** `node screenshot.mjs http://localhost:3000`
- Screenshots are saved automatically to `./temporary screenshots/screenshot-N.png` (auto-incremented, never overwritten).
- Optional label suffix: `node screenshot.mjs http://localhost:3000 label` → saves as `screenshot-N-label.png`
- `screenshot.mjs` lives in the project root. Use it as-is.
- After screenshotting, read the PNG from `temporary screenshots/` with the Read tool — Claude can see and analyze the image directly.
- When comparing, be specific: "heading is 32px but reference shows ~24px", "card gap is 16px but should be 24px"
- Check: spacing/padding, font size/weight/line-height, colors (exact hex), alignment, border-radius, shadows, image sizing

## Output Defaults
- This project uses **compiled Tailwind** — see Tailwind vs CSS section for build rules.
- For values Tailwind cannot express natively, use arbitrary value syntax: `mt-[28px]`, `shadow-[0_2px_12px_rgba(0,0,0,0.08)]`, etc.
- Placeholder images: `https://placehold.co/WIDTHxHEIGHT`
- Mobile-first responsive

## Brand Assets
- Always check the `brand_assets/` folder before designing. It may contain logos, color guides, style guides, or images.
- If assets exist there, use them. Do not use placeholders where real assets are available.
- If a logo is present, use it. If a color palette is defined, use those exact values — do not invent brand colors.

## Tailwind vs CSS
- **Use Tailwind classes** for everything expressible as a utility: font, size, color, spacing, layout, borders, opacity, transforms, etc.
- **Write custom CSS only** for things Tailwind cannot do:
  - Complex animations and `@keyframes`
  - Pseudo-elements (`::before`, `::after`)
  - Compound/descendant selectors (`.parent:hover .child`, `.class1.class2`)
  - JS-toggled states (classes added/removed at runtime)
  - Properties with no Tailwind equivalent (e.g. `border-image`, `@media (hover: hover)`)
- Never mix `style=""` attributes with Tailwind classes on the same element.
- After adding new arbitrary-value classes, run `npm run build` to recompile `output.css`.

## Git Commits

Format: `<type>(<scope>): <description>`

Types: `feat` (feature), `fix` (bug), `docs`, `refactor`, `test`, `chore` (maintenance), `style` (formatting), `perf` (performance)

Rules:
- Lowercase, imperative mood ("add" not "added")
- Scope = affected module/area
- Description under 72 chars

## Anti-Generic Guardrails
> Only applies when no reference image is provided.

- **Colors:** Never use default Tailwind palette (indigo-500, blue-600, etc.). Pick a custom brand color and derive from it.
- **Shadows:** Never use flat `shadow-md`. Use layered, color-tinted shadows with low opacity.
- **Typography:** Never use the same font for headings and body. Pair a display/serif with a clean sans. Apply tight tracking (`-0.03em`) on large headings, generous line-height (`1.7`) on body.
- **Gradients:** Layer multiple radial gradients. Add grain/texture via SVG noise filter for depth.
- **Animations:** Only animate `transform` and `opacity`. Never `transition-all`. Use spring-style easing.
- **Interactive states:** Every clickable element needs hover, focus-visible, and active states. No exceptions.
- **Images:** Add a gradient overlay (`bg-gradient-to-t from-black/60`) and a color treatment layer with `mix-blend-multiply`.
- **Spacing:** Use intentional, consistent spacing tokens — not random Tailwind steps.
- **Depth:** Surfaces should have a layering system (base → elevated → floating), not all sit at the same z-plane.
