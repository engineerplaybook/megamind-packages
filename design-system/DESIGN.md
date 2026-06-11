# Engineer Playbook Design System

## Philosophy
Clean, modern, accessible. Built for developer education content — code demos, tutorials, performance visualizers, and team profiles.

## Design Tokens (CSS Custom Properties)

All tokens are defined in `src/tokens.css` and exported via `@engineerplaybook/design-system/dist/style.css`.

### Brand Colors

| Token | Value | Usage |
|-------|-------|-------|
| `--color-primary` | `#2b5b9a` | Primary actions, links, accent elements |
| `--color-primary-hover` | `#1e4373` | Primary hover state |
| `--color-primary-light` | `#f0fdf4` | Light accent background |
| `--color-green` | `#4cb050` | Success, positive states |
| `--color-gold` | `#fba919` | Warnings, gear icon |
| `--color-red` | `#ef4444` | Destructive actions, errors |

### Neutral Palette

| Token | Value | Usage |
|-------|-------|-------|
| `--color-bg` | `#f8fafc` | Page background |
| `--color-surface` | `#ffffff` | Card/panel surface |
| `--color-text-primary` | `#1a2b4b` | Headings, primary text |
| `--color-text-secondary` | `#475569` | Body text, muted content |
| `--color-border` | `#e2e8f0` | Borders, dividers |
| `--color-muted` | `#f1f5f9` | Muted backgrounds |

### Typography

| Token | Value | Usage |
|-------|-------|-------|
| `--font-heading` | `'Outfit', sans-serif` | All headings (h1-h6) |
| `--font-body` | `'Inter', sans-serif` | Body text, UI labels |
| `--font-mono` | `ui-monospace, SFMono-Regular, ...` | Code blocks, inline code |

### Shadows

| Token | Value |
|-------|-------|
| `--shadow-sm` | `0 1px 2px 0 rgb(0 0 0 / 0.05)` |
| `--shadow-md` | `0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)` |
| `--shadow-lg` | `0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)` |

### Border Radius

| Token | Value |
|-------|-------|
| `--radius-sm` | `0.5rem` |
| `--radius-md` | `0.75rem` |
| `--radius-lg` | `1rem` |
| `--radius-full` | `9999px` (pill) |

### Layout

| Token | Value |
|-------|-------|
| `--header-height` | `64px` |
| `--container-width` | `1200px` |
| `--transition` | `0.2s cubic-bezier(0.4, 0, 0.2, 1)` |

## Shared Components

All components are in `src/components/` and exported from `src/index.ts`.

### Button
Pill-shaped button with variants: `primary`, `secondary`, `outline`, `ghost`, `danger`.
Sizes: `sm`, `md`, `lg`.

```tsx
import { Button } from '@engineerplaybook/design-system';

<Button variant="primary" size="md" onClick={handleClick}>
  Get Started
</Button>
```

### Card
Content card with optional image, badge, title, description, and hover effects.

```tsx
import { Card } from '@engineerplaybook/design-system';

<Card
  title="Introduction to React"
  description="Learn the fundamentals of React..."
  badge="Beginner"
  badgeVariant="green"
  href="/tutorials/react-intro"
/>
```

### Badge
Small status indicator badge. Variants: `default`, `primary`, `green`, `red`, `gold`, `blue`.

```tsx
import { Badge } from '@engineerplaybook/design-system';

<Badge variant="green">Active</Badge>
```

### GradientText
Text with gradient color fill. Supports `h1`, `h2`, `h3`, `h4`, `span`, `p`.

```tsx
import { GradientText } from '@engineerplaybook/design-system';

<GradientText as="h1">Engineer Playbook</GradientText>
```

## Legacy Aliases

The design system provides backward-compatible CSS variable aliases for existing code:

| Legacy Name | Maps To |
|-------------|---------|
| `--accent-color` | `--color-primary` |
| `--bg-color` | `--color-bg` |
| `--surface-color` | `--color-surface` |
| `--text-primary` | `--color-text-primary` |
| `--text-secondary` | `--color-text-secondary` |
| `--border-color` | `--color-border` |
| `--accent-green/gold/red` | `--color-green/gold/red` |

## Consumption

Each app imports the design system CSS once in its root layout:

```tsx
import '@engineerplaybook/design-system/dist/style.css';
```

This makes all CSS variables available globally. Shared components can be imported individually.

## Development

```bash
# Build the package
npm run build

# Storybook (component browser)
npm run storybook
```

## Architecture

```
@engineerplaybook/design-system/
├── src/
│   ├── tokens.css          ← Design tokens (CSS custom properties)
│   ├── index.css           ← Package CSS entry
│   ├── index.ts            ← Component exports
│   ├── components/
│   │   ├── Button.tsx      ← Shared button component
│   │   ├── Card.tsx        ← Shared card component
│   │   ├── Badge.tsx       ← Status badge
│   │   ├── GradientText.tsx← Gradient text
│   │   ├── JankSimulator.tsx    ← Perf demo (existing)
│   │   ├── VirtualList.tsx      ← Perf demo (existing)
│   │   ├── RenderVisualizer.tsx ← Perf demo (existing)
│   │   └── MemoizationLab.tsx   ← Perf demo (existing)
│   └── stories/            ← Storybook stories
├── dist/                   ← Build output
└── DESIGN.md               ← This file
```
