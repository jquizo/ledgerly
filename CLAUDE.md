# CLAUDE.md — Frontend Website Rules

## Always Do First
- **Invoke the `frontend-design` skill** before writing any frontend code, every session, no exceptions.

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
