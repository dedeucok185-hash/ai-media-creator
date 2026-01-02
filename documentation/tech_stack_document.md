# Tech Stack Document for ai-media-creator

This document explains in simple terms why each technology was chosen for the ai-media-creator starter template. You don’t need a technical background to understand how each piece fits together.

## Frontend Technologies

We chose these tools to build the part of the app users see and interact with:

- **Next.js (App Router)**
  • A React-based framework that handles page navigation and server-side rendering out of the box.  
  • Makes pages load faster and improves search engine visibility.  
- **React & TypeScript**
  • React is the library for building interactive user interfaces.  
  • TypeScript adds simple type checks so developers catch mistakes early, leading to more stable code.
- **shadcn/ui**
  • A collection of ready-made UI components (buttons, inputs, toggles) that share a consistent look-and-feel.  
  • Speeds up design work and ensures a polished, uniform appearance.
- **Tailwind CSS v4**
  • A utility-first CSS framework: instead of writing custom styles, developers apply small utility classes directly in markup.  
  • Keeps styling organized, consistent, and easy to adjust on the fly.
- **next-themes**
  • Manages light and dark modes automatically.  
  • Gives users a choice of themes and keeps styling variables in one place for easy maintenance.

How it improves user experience:

- Fast page loads and smooth navigation (Next.js).
- Visually consistent and accessible design (shadcn/ui + Tailwind).
- Easy theme switching between light and dark modes (next-themes).

## Backend Technologies

These components power the server-side logic and data storage:

- **Next.js API Routes**
  • Lets us write server-side code (for example, authentication logic) alongside frontend files.  
  • Simplifies the project structure by keeping API endpoints in the same codebase.
- **better-auth**
  • A library that handles email/password sign-up, sign-in, sessions, and secure password storage.  
  • Centralizes authentication logic so developers don’t have to build it from scratch.
- **PostgreSQL**
  • A reliable, production-ready relational database for storing users, sessions, and other structured data.  
  • Works well for applications that need to enforce data relationships and transactions.
- **Drizzle ORM**
  • A type-safe layer between your code and the database.  
  • Prevents many database errors by catching inconsistencies at build time.

How these parts work together:

1. A user signs in via a Next.js API route.  
2. The route calls `better-auth` to validate credentials.  
3. If valid, a session is created and stored in PostgreSQL via Drizzle ORM.  
4. The user gains access to protected pages.

## Infrastructure and Deployment

This section covers where and how the app runs:

- **Docker**
  • Wraps the app in a container so it behaves the same way on any machine.  
  • Eases setup for development teams and continuous integration workflows.
- **Vercel**
  • A hosting platform optimized for Next.js apps with zero-configuration deployments.  
  • Automatically builds and deploys the app whenever code is pushed.
- **Git & GitHub**
  • Version control system to track code changes and collaborate.  
  • GitHub Actions can be used to run automated tests and deployments when new code is merged.

Benefits:

- **Consistency**: Docker ensures identical environments for all developers.  
- **Speed**: Vercel handles builds and global content delivery.  
- **Automation**: GitHub Actions (CI/CD) can catch issues early and deploy safely.

## Third-Party Integrations

We rely on a few key services and libraries:

- **better-auth** (Library)
  • Manages sign-up, sign-in, sessions, and password hashing.  
- **shadcn/ui** (Library)
  • Provides pre-built UI elements to speed up design.  
- **Tailwind CSS & next-themes** (Libraries)
  • Handle styling and theme support without custom CSS.  

Although not external services (like payment processors), these libraries are maintained by expert teams and reduce the amount of custom code we need to write.

## Security and Performance Considerations

We’ve built in safeguards and optimizations to keep the app fast and secure:

- **Secure Authentication**
  • All credential checks happen on the server via `better-auth`.  
  • Passwords are never stored in plain text—only secure hashes.
- **Environment Variables**
  • Secrets (database URL, auth keys) live in `.env` files, not in source code.  
  • Prevents accidental leaks of sensitive information.
- **Type Safety**
  • TypeScript and Drizzle ORM catch many mistakes before code runs, reducing runtime errors.
- **Performance Optimizations**
  • Next.js automatically splits code so users only download what they need.  
  • Tailwind’s utility classes keep CSS bundles small and efficient.

## Conclusion and Overall Tech Stack Summary

This starter template brings together proven, modern tools to minimize setup time and maximize developer productivity:

- **Frontend**: Next.js, React, TypeScript, shadcn/ui, Tailwind CSS, next-themes
- **Backend**: Next.js API Routes, better-auth, PostgreSQL, Drizzle ORM
- **Infrastructure**: Docker, Vercel, GitHub (+ Actions)
- **Security & Performance**: Server-side auth, hashed passwords, type safety, automatic code splitting

Why these choices?

- They provide a full-stack solution in one codebase.  
- They prioritize speed—both for users (fast page loads) and developers (quick setup).  
- They follow best practices for security and maintainability.  

Together, these technologies give you a solid, ready-to-go foundation for building any secure, data-driven web application.