# Frontend Guidelines for `ai-media-creator`

This document outlines the frontend architecture, design principles, and technologies used in the **ai-media-creator** starter template. It provides clear guidance on how the front end is organized, styled, and tested so that any developer—regardless of background—can quickly understand and contribute.

## 1. Frontend Architecture

### Frameworks and Libraries
- **Next.js (App Router)**: Handles server-side rendering (SSR), client-side transitions, and file-based routing. Offers a unified place for pages, layouts, and API routes.
- **React**: Component-based UI library powering interactive views.
- **TypeScript**: Provides type safety across components, pages, and utilities.
- **Tailwind CSS v4**: Utility-first CSS framework for rapid styling.
- **shadcn/ui**: A set of pre-built, themeable React components (buttons, inputs, modals, etc.).
- **next-themes**: Manages light/dark mode switching via CSS variables.

### Scalability, Maintainability, Performance
- **Scalability**: File-based routing and modular directories (`app/`, `components/`, `lib/`) let you add features without clutter.
- **Maintainability**: TypeScript and strict folder conventions reduce bugs and make onboarding new developers straightforward.
- **Performance**: SSR and automatic code splitting in Next.js ensure pages load quickly. Tailwind’s PurgeCSS removes unused styles.

---

## 2. Design Principles

### Usability
- Clear, consistent components (via shadcn/ui) with intuitive labels and feedback states (hover, focus, error).
- Responsive layouts that adapt to mobile, tablet, and desktop viewports.

### Accessibility
- Built-in a11y best practices in shadcn/ui components (focus rings, ARIA attributes).
- ESLint plugin `jsx-a11y` enforces accessibility rules in development.

### Responsiveness
- Mobile-first breakpoints using Tailwind’s `sm`, `md`, `lg`, `xl` utilities.
- Fluid layouts leveraging flexbox and grid utilities.

### Application of Principles
- Forms provide clear validation messages and keyboard navigation support.
- Color contrast meets WCAG AA standards (see Color Palette below).
- Interactive elements (buttons, links) are at least 44×44px for touch targets.

---

## 3. Styling and Theming

### Styling Approach
- **Utility-First CSS**: Tailwind CSS classes applied via `className`. Shared logic for merging classes handled by a `cn` helper function.
- **No Additional Preprocessors**: All styles live in Tailwind’s config and `globals.css`.

### CSS Methodology
- **Atomic/Utility Styles**: Single-purpose classes (e.g., `p-4`, `text-center`).
- **Component Tokens**: Custom CSS variables for colors and spacing defined in `globals.css`.

### Theming
- **Light/Dark Mode** with `next-themes`: Toggles CSS variables (`--background`, `--foreground`, etc.) in `<html>`.
- Theme toggle stored in local storage for persistence.

### Visual Style
- **Modern Flat Design**: Clean edges, minimal shadows, clear typography.
- Occasional **subtle glassmorphism** on modal/backdrop overlays for depth.

### Color Palette
| Role               | Light Mode      | Dark Mode       | Usage                   |
|--------------------|-----------------|-----------------|-------------------------|
| Primary            | #4F46E5 (indigo)| #6366F1 (indigo) | Buttons, links          |
| Secondary          | #10B981 (emerald)| #34D399 (emerald)| Highlights, accents     |
| Background         | #FFFFFF         | #1F2937         | Page background         |
| Surface            | #F9FAFB         | #374151         | Cards, modals           |
| Text Main          | #111827         | #F3F4F6         | Body text               |
| Text Secondary     | #6B7280         | #9CA3AF         | Labels, captions        |
| Error              | #EF4444         | #F87171         | Form errors, alerts     |

### Typography
- **Font Family**: Inter (system-fallback: `-apple-system, BlinkMacSystemFont, sans-serif`).
- **Font Sizes**: Defined in Tailwind config (`text-sm`, `text-base`, `text-lg`, etc.).

---

## 4. Component Structure

### Organization
```
/components
  /ui           # shadcn/ui wrappers (Button, Input, Card)
  auth-buttons.tsx
  app-sidebar.tsx
  theme-toggle.tsx
  ...           # other reusable components
```

### Reusability
- UI primitives live in `components/ui`. All downstream components import and extend these.
- Shared layout elements (header, sidebar) live in `/components` and used in `app/layout.tsx`.

### Benefits of Component-Based Architecture
- **Single Responsibility**: Each component has a clear purpose and API.
- **Isolation**: Components encapsulate markup, styles, and behavior.
- **Testability**: Small, predictable units are easy to test.

---

## 5. State Management

### Client State
- Local React state (`useState`, `useReducer`) for ephemeral UI state (form inputs, toggles).
- Context API (via `next-themes`) for theme state.

### Authentication State
- **better-auth client** (from `/lib/auth-client.ts`) exposes hooks (`useSession`, `signIn`, `signOut`).
- Session persists in cookies; `useSession` hook fetches and shares auth status.

### Server State
- Data fetching via Next.js Server Components and API routes (no dedicated library). For dynamic data beyond auth, consider integrating **React Query** or **SWR**.

---

## 6. Routing and Navigation

### Page Routing
- **App Router**: Folders in `/app` map to routes. E.g., `/app/sign-in/page.tsx` → `/sign-in`.
- **Nested Layouts**: `/app/(auth)/layout.tsx` wraps auth pages; `/app/dashboard/layout.tsx` wraps dashboard.

### API Routes
- **Catch-All Auth Route**: `/app/api/auth/[...all]/route.ts` handles sign-in, sign-up, sign-out via `better-auth`.

### Navigation Structure
- **Sidebar** (`components/app-sidebar.tsx`): Links to Dashboard, Settings, etc.
- **Header/Profile Menu** (`components/auth-buttons.tsx`): Sign In/Up or user menu when logged in.
- **Next.js `Link`** component for client-side transitions.

---

## 7. Performance Optimization

### Built-In Strategies
- **Automatic Code Splitting**: Next.js splits code by page.
- **SSR and ISR**: Pre-renders critical pages for fast first load.
- **Image Optimization**: Use `<Image>` for responsive, lazy-loaded images.

### Manual Enhancements
- **Dynamic Imports**: `next/dynamic` for heavy components (charts, editors).
- **Lazy Loading**: Load non-critical components only when visible.
- **Asset Compression**: Gzip/Brotli via Vercel default settings.
- **Tailwind Purge**: Removes unused CSS classes during build.

---

## 8. Testing and Quality Assurance

### Linters and Formatters
- **ESLint** (including `eslint-plugin-jsx-a11y`) for code quality and accessibility.
- **Prettier** for consistent formatting.

### Unit Testing
- **Jest** or **Vitest** with **@testing-library/react** for components and hooks.
- Mock API calls (e.g., `better-auth`) to test authentication flows.

### Integration Testing
- **Supertest** for Next.js API routes and Drizzle ORM interactions (mock database).

### End-to-End (E2E) Testing
- **Cypress** or **Playwright**: Automate critical flows (sign-up, sign-in, dashboard access).

### Continuous Integration
- GitHub Actions or GitLab CI:
  • Run lint, type-check, unit tests on each pull request.
  • E2E tests on merge to main branch.

---

## 9. Conclusion and Overall Frontend Summary

This frontend setup balances modern best practices with simplicity:

- **Next.js + TypeScript** unifies frontend and backend logic in one codebase.
- **Utility-First Styling** (Tailwind) and **Modular UI** (shadcn/ui) speed up development without sacrificing consistency.
- **Dark/Light Theming**, WCAG-compliant design, and responsive layouts ensure broad accessibility.
- **Built-in Authentication** via better-auth and robust state management deliver secure, user-centric experiences.
- **Performance** is optimized out of the box, with room for targeted enhancements.
- **Testing Strategy** promotes reliability from unit tests through E2E suites.

Together, these guidelines provide a clear path for adding features, maintaining code quality, and delivering a seamless user experience. Welcome aboard—let’s build great things!