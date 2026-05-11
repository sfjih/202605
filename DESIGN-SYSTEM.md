# Personal portfolio — design system (web-design-engineer Step 3)

## Decisions

- **Color palette**
  - **Background (paper)**: `oklch(98% 0.015 95)` warm off-white
  - **Surface / cards**: `oklch(100% 0 0)` with thin `oklch(92% 0.02 95)` border
  - **Ink (primary text)**: `oklch(22% 0.03 264)` blue-black
  - **Muted text**: `oklch(48% 0.02 264)`
  - **Accent (gold)**: `oklch(72% 0.11 85)` — aligns with existing poster work, not neon
  - **Accent deep (blue)**: `oklch(38% 0.12 264)` for links and focus rings
  - **Hero wash**: radial mix of `oklch(26% 0.06 264)` → `oklch(18% 0.04 264)` (no purple-pink gradient cliché)
- **Typography**
  - **Display / headings**: Newsreader (6–72 opsz), high contrast scale
  - **UI / body**: Plus Jakarta Sans (skill-allowed stack)
- **Spacing**
  - Base unit **4px**; section vertical rhythm **clamp(4rem, 8vw, 7rem)**
- **Radius**
  - Cards **14px**; pills **999px**; buttons **10px**
- **Shadow**
  - Single soft elevation: `0 24px 80px oklch(0% 0 0 / 0.08)` on hero/media only; cards use border-first
- **Motion**
  - Duration **240–320ms**, easing `cubic-bezier(0.22, 1, 0.36, 1)`
  - Respect `prefers-reduced-motion: reduce` (Tweaks panel can force reduce for demo)

## Anti-patterns avoided (per skill)

- No Inter / Roboto / system-ui as primary
- No purple–pink hero gradient
- No emoji decorations
- No fabricated metrics or client logo wall
