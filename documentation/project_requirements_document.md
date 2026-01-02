# Project Requirements Document (PRD)

## 1. Project Overview

**ai-media-creator** is a full-stack TypeScript starter template for building modern web applications. It provides pre-configured, production-ready features such as email/password authentication, database integration, a consistent and themeable UI, and containerization. By offering these building blocks out of the box, it significantly reduces the time and effort spent on boilerplate setup, letting development teams focus on unique business logic and user experiences.

The primary goal of this codebase is to accelerate the initial phases of web app development while enforcing best practices in security, type safety, and responsive design. Key success criteria include: 1) Getting a brand-new Next.js project up and running (with auth, database, UI) in under 30 minutes, 2) Ensuring 100% TypeScript coverage to catch errors early, and 3) Providing a seamless developer experience with clear conventions for components, API routes, and theming.

## 2. In-Scope vs. Out-of-Scope

**In-Scope (Version 1.0)**
- Email/password authentication (sign-up, sign-in, sign-out) via the `better-auth` library.
- Protected dashboard accessible only after successful login.
- PostgreSQL integration using Drizzle ORM with predefined schema for users, sessions, accounts, and verification tokens.
- Responsive, themeable UI built with `shadcn/ui` components, Tailwind CSS, and `next-themes` for light/dark mode.
- All authentication logic handled in a catch-all Next.js API route under `/api/auth`.
- Dockerfile and Docker Compose configuration for consistent local and CI/CD environments.
- Environment variable management via `.env` files (`DATABASE_URL`, `AUTH_SECRET`, etc.).
- Project structure following Next.js App Router conventions.

**Out-of-Scope (Future Phases)**
- Social login providers (OAuth with Google, GitHub, etc.).
- Password reset and email verification flows.
- Automated testing (unit, integration, end-to-end).
- Advanced state management libraries (e.g., Zustand, Redux).
- Centralized error logging (e.g., Sentry) and monitoring.
- Dynamic dashboard content (current version uses static placeholders).
- Mobile-specific UI or a separate native app.

## 3. User Flow

A new visitor lands on the home page and sees options to **Sign In** or **Sign Up**. If they choose to sign up, they enter their email and password, and submit the form. The frontend calls the `signUp` method from the client-side `better-auth` instance, which sends the credentials to the Next.js API route at `/api/auth/[...all]`. On success, the backend creates a new user record in PostgreSQL, starts a secure session, and redirects the user to the dashboard.

An authenticated user lands on the `/dashboard` route, where the protected layout checks for a valid session cookie. If the session is missing or expired, the user is sent back to the sign-in page. Inside the dashboard, the user sees a sidebar navigation component, a main content area with placeholder widgets, and a theme toggle switch (light/dark mode). The user can sign out via a button in the header, which calls the `signOut` method and returns them to the login screen.

## 4. Core Features

- **Authentication Module**: Email/password sign-up, sign-in, sign-out using `better-auth`. Secure session cookies and server-side checks.
- **Protected Dashboard**: Layout-level guard ensures only authenticated users can access `/dashboard`.
- **Database Schema & Client**: Drizzle ORM setup for PostgreSQL with tables for `users`, `sessions`, `accounts`, and `verificationTokens`.
- **Reusable UI Components**: Buttons, inputs, cards, and layout primitives from `shadcn/ui`, fully styled with Tailwind CSS.
- **Theme Management**: Light/dark mode switch powered by `next-themes` and CSS variables.
- **API Route Structure**: Consolidated catch-all route for auth under `/app/api/auth/[...all]/route.ts`.
- **Containerization**: Dockerfile (and optional `docker-compose.yml`) to spin up the app and Postgres locally.
- **Environment Configuration**: `.env` template with clear descriptions for required variables.

## 5. Tech Stack & Tools

- Frontend & Backend Framework: **Next.js** (App Router)
- Language: **TypeScript** (static typing)
- Authentication: **better-auth** library
- Database: **PostgreSQL** with **Drizzle ORM** (type-safe queries)
- UI Components: **shadcn/ui** (pre-built React components)
- Styling: **Tailwind CSS v4**, **next-themes**
- Containerization: **Docker**
- Deployment: optimized for **Vercel** (or Docker-based hosts)
- IDE/Plugins: VSCode with ESLint, Prettier, Tailwind CSS IntelliSense

## 6. Non-Functional Requirements

- **Performance**: First-contentful paint < 2s on 3G; API responses < 200ms under typical load.
- **Scalability**: Ability to handle 1,000+ concurrent users; database connection pooling.
- **Security**: OWASP Top Ten compliance; secure HTTP-only cookies; environment variables for secrets; helmet headers via Next.js config.
- **Usability & Accessibility**: WCAG 2.1 AA contrast ratios; keyboard navigation; ARIA labels on custom components.
- **Reliability**: 99.9% uptime with minimal downtime during deploys; zero-data loss on restarts (stateful data in Postgres).

## 7. Constraints & Assumptions

- Requires Node.js >= 16 and Docker installed for local dev and CI.
- PostgreSQL must be reachable via the `DATABASE_URL` environment variable.
- The `better-auth` library and Drizzle ORM must support the target Node environment.
- Assumes modern evergreen browsers for client compatibility.
- Secret keys (`AUTH_SECRET`) are securely managed and not checked into source control.

## 8. Known Issues & Potential Pitfalls

- **Catch-All API Route Complexity**: Overloading `/api/auth/[...all]` can become hard to extend; consider splitting when adding more routes.
- **Lack of Automated Tests**: No testing suite means regressions may slip through; plan to introduce Jest/Vitest and Playwright later.
- **Schema Drift**: Without a migrations tool, manual updates to the Drizzle schema could fall out of sync with the database.
- **Dark Mode Flash**: Initial load may briefly show the wrong theme; mitigate with inline script for theme preference.
- **Bundle Size**: Heavy use of UI libraries can increase JS payload; monitor with Next.js bundle analyzer.
- **Session Expiry Handling**: Edge cases around stale cookies may redirect users unexpectedly; ensure clear messaging.

---
This PRD is the single source of truth for the **ai-media-creator** starter kit. Subsequent documents (Tech Stack Details, Frontend Guidelines, Backend Architecture, App Flow Diagrams, etc.) should reference these sections to maintain consistency and avoid ambiguity.