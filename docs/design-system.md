# IvoGo Design System

## Brand Colors

- Black: `#0B0B0F`
- Orange: `#FF7A00`
- Green: `#16A34A`
- White: `#FFFFFF`
- Light background: `#F8FAFC`
- Muted text: `#64748B`

## Layout

- Design mobile-first with a maximum app width around `430px`.
- Center the mobile shell on desktop so it feels like a phone preview.
- Use full-height screens with `min-h-dvh`.
- Prefer simple vertical stacks and clear spacing over dense desktop layouts.
- Keep bottom navigation fixed or sticky at the bottom of authenticated app screens.

## Spacing

- Screen padding: `20px` (`px-5`) on mobile.
- Card padding: `16px` (`p-4`) for form and dashboard cards.
- Section gaps: `24px` to `32px` between major blocks.
- Element gaps: `8px` to `12px` inside compact controls and cards.

## Buttons

- Primary buttons use orange background, black text, `12px` height rhythm, and rounded `8px` corners.
- Secondary buttons use subtle borders or white overlays on dark backgrounds.
- Keep button labels short, direct, and action-oriented.
- Full-width buttons are preferred for primary mobile flows.

## Components

- Use Shadcn UI primitives for form controls and basic UI.
- Use Lucide icons for navigation, actions, and benefit cards.
- Keep repeated mobile structures in `src/components/layout`.
- Keep reusable product components in `src/components/shared`.

## Motion

- Use Framer Motion for subtle entrance animations only.
- Prefer short fades with a small vertical offset.
- Avoid motion that slows down form and booking flows.
