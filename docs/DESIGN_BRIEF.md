# Design Brief

## Product

SentinelAgent Retail is an operational dashboard for retail facility and guest operations teams. It must feel dense, stable, and decision-oriented rather than like a marketing page.

## Layout

- App shell with persistent navigation, compact top bar, KPI strip, mission selector, agent plan, signal rollup, evidence queue, and decision memory.
- Cards are used only for repeated operational items and contained panels.
- Mobile layout collapses into a single column with full-width actions and no horizontal overflow.

## Visual System

- Primary: `#2563eb`
- Secondary: `#0f766e`
- Accent: `#d97706`
- Background: `#f8fafc`
- Surface: `#ffffff`
- Text: `#111827`
- Muted: `#6b7280`
- Border: `#d1d5db`
- Danger: `#dc2626`

## Interaction

- Mission selector uses segmented controls.
- Agent run state uses a disabled button and skeleton loading.
- Focus states are visible for keyboard users.
- Repeated controls have stable dimensions so hover and loading states do not shift layout.

## QA Targets

- Check 1440px desktop, 768px tablet, and 390px mobile.
- Confirm no horizontal overflow, no clipped button text, no overlapping panel content, and no console errors.
