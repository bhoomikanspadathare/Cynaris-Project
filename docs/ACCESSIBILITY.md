# Accessibility Reference

CYNARIS targets WCAG 2.2 AA.

## Focus management

- Every overlay (`Modal`, `Drawer`, `CommandPalette`, `MobileSidebarDrawer`)
  uses `useFocusTrap`. Tab and Shift+Tab cycle within the dialog; Escape
  closes; focus returns to the element that opened it.
- The first focusable element on every page is the **Skip to main content**
  link.
- Never apply `outline: none` without an alternative focus indicator. The
  global rule is `*:focus-visible { outline: 2px solid var(--cyn-border-focus) }`.

## Landmarks

Every page uses:

```html
<header>…</header>
<nav aria-label="Primary">…</nav>
<main id="cyn-main-content">…</main>
<aside aria-label="Sidebar">…</aside>