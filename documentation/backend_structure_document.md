# ai-media-creator Backend Structure Document

This document describes the backend architecture, hosting solutions, and infrastructure components for the **ai-media-creator** starter template. It is written in everyday language so anyone can understand how the backend is set up and why certain choices were made.

## 1. Backend Architecture

Overall, the backend is built using Next.js with its App Router, leveraging serverless API routes for all server-side logic. Key design patterns and frameworks include:

- Next.js App Router: Organizes routes by file system, unifying the backend and frontend in one codebase.
- TypeScript: Provides type safety across API routes, utilities, and data models.
- Drizzle ORM: Offers a type-safe way to define and interact with the PostgreSQL database.
- better-auth: A library that handles email/password authentication flows, session management, and token handling.

How this architecture supports our goals:

- Scalability: Serverless functions (API routes) scale automatically under load. Drizzle’s connection pooling and Postgres can handle growth.
- Maintainability: Clear separation of concerns with distinct folders for `app`, `db`, `components`, and `lib`. TypeScript catches errors early.
- Performance: Server-side rendering and static optimizations by Next.js reduce client work. Caching at the CDN edge speeds up responses.

## 2. Database Management

We use a relational database (SQL) to store user and session data. Details:

- Database Technology:
  - Type: SQL (Relational)
  - System: PostgreSQL
- ORM: Drizzle ORM connects Next.js to the database with type-safe queries and migrations.
- Data Structure:
  - Users and authentication data live in dedicated tables (users, sessions, accounts, verification_tokens).
  - Drizzle handles migrations, so schema changes are tracked and applied consistently.
- Access Patterns:
  - CRUD operations for authentication are performed via Drizzle queries inside API routes.
  - All sensitive data (password hashes, tokens) are stored securely in encrypted form by the authentication library.

## 3. Database Schema

Below is a human-readable description of the main tables, followed by the PostgreSQL SQL statements to create them.

Tables:

- **users**: Holds user profiles and credentials.
  - id: Unique identifier (UUID or text).
  - email: User’s email (unique).
  - password: Hashed password.
  - name: Display name.
  - email_verified: Timestamp when email was verified.
  - image: URL to user’s avatar.

- **sessions**: Tracks active user sessions.
  - session_token: Unique token for each session.
  - user_id: References the `users` table.
  - expires: Expiration timestamp.

- **accounts**: Links users to external providers (optional).
  - id: Auto-incrementing key.
  - user_id: References the `users` table.
  - provider: Name of the OAuth provider.
  - provider_account_id: Account ID from the provider.
  - refresh_token, access_token, expires_at, token_type, scope, id_token, session_state: Fields to manage OAuth tokens.

- **verification_tokens**: One-time tokens for email verification or password reset.
  - identifier: Usually the user’s email.
  - token: Unique token string.
  - expires: Expiration timestamp.

PostgreSQL schema (example):

```sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT NOT NULL UNIQUE,
  password TEXT NOT NULL,
  name TEXT,
  email_verified TIMESTAMPTZ,
  image TEXT
);

CREATE TABLE sessions (
  session_token TEXT PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires TIMESTAMPTZ NOT NULL
);

CREATE TABLE accounts (
  id SERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  provider TEXT NOT NULL,
  provider_account_id TEXT NOT NULL,
  refresh_token TEXT,
  access_token TEXT,
  expires_at INTEGER,
  token_type TEXT,
  scope TEXT,
  id_token TEXT,
  session_state TEXT
);

CREATE TABLE verification_tokens (
  identifier TEXT NOT NULL,
  token TEXT PRIMARY KEY,
  expires TIMESTAMPTZ NOT NULL
);
```

## 4. API Design and Endpoints

The backend uses RESTful API routes via Next.js serverless functions.

- Catch-all Authentication Route:
  - Path: `/api/auth/[...all]`
  - File: `app/api/auth/[...all]/route.ts`
  - Purpose: Handles sign-up, sign-in, sign-out, session checks, and token exchanges in one place.
  - Methods and Actions:
    - `POST /api/auth/signup`: Create a new user with email and password.
    - `POST /api/auth/signin`: Verify credentials and create a session.
    - `POST /api/auth/signout`: Invalidate the session token.
    - `GET /api/auth/session`: Retrieve current session info.

- Dashboard and Protected Data Routes:
  - Example Path: `/api/dashboard/data`
  - Purpose: Return user-specific or application-specific data after verifying the session.
  - Protection: Uses middleware from `better-auth` to ensure only authenticated requests succeed.

Frontend-to-backend flow:

1. The React form calls client-side `signIn` or `signUp` functions from `lib/auth-client.ts`.
2. These functions send HTTP requests to `/api/auth/[...all]` with JSON payloads.
3. The server route in `lib/auth.ts` (server-side) uses `better-auth` to process the request, interact with Drizzle, and manage sessions.
4. Responses include session cookies or error messages, guiding the frontend on navigation.

## 5. Hosting Solutions

We recommend a managed, serverless-friendly hosting platform:

- **Provider**: Vercel (best fit for Next.js) or any platform that supports Node.js and serverless functions.
- **Benefits**:
  - Reliability: Automatic health checks and rollbacks.
  - Scalability: Automatic scaling of serverless functions based on traffic.
  - Cost-effectiveness: Pay-for-what-you-use billing model.
  - Global CDN: Next.js static assets are cached and served from edge locations.

For containerized workflows, you can also deploy using Docker on providers like AWS ECS, Google Cloud Run, or DigitalOcean App Platform.

## 6. Infrastructure Components

Key infrastructure pieces that work together to deliver a fast and reliable backend:

- **Load Balancers**: Managed by the hosting provider to distribute incoming traffic across serverless instances.
- **CDN (Content Delivery Network)**: Vercel’s built-in CDN caches static files and serverless function responses at edge locations.
- **Caching Mechanisms**:
  - HTTP caching headers from Next.js for static assets.
  - In-memory or Redis (optional) for application-level caching.
- **Database Connection Pooling**: Drizzle ORM handles pooling settings to maintain efficient connections to PostgreSQL.

## 7. Security Measures

We employ multiple layers of security to protect user data and maintain compliance:

- **Authentication & Authorization**:
  - Passwords are hashed securely before storage.
  - Sessions are managed via HTTP-only cookies.
  - Protected routes check session validity on every request.
- **Data Encryption**:
  - All communication uses HTTPS/TLS.
  - Sensitive environment variables (DB credentials, auth secrets) are stored in `.env` files and injected securely by the hosting provider.
- **Input Validation & Sanitization**:
  - `better-auth` performs basic validation on authentication flows.
  - Additional server-side checks can be added in API route handlers.
- **Security Headers**:
  - Next.js configuration can set headers like Content Security Policy (CSP), X-Frame-Options, and X-XSS-Protection.
- **Least Privilege**:
  - Database user has only the necessary permissions (INSERT, SELECT, UPDATE, DELETE) on auth tables.

## 8. Monitoring and Maintenance

To keep the backend healthy and performant, we recommend:

- **Logging & Error Tracking**:
  - Integrate Sentry, LogRocket, or a similar tool for real-time error monitoring.
  - Use Vercel’s built-in logs for serverless function execution details.
- **Performance Monitoring**:
  - Vercel Analytics or Google Cloud Monitoring to track response times, error rates, and cold starts.
- **Database Health**:
  - Schedule regular backups of the PostgreSQL database.
  - Use automated migration scripts from Drizzle to apply schema updates safely.
- **Maintenance Strategy**:
  - Keep dependencies up to date and audit for security vulnerabilities.
  - Automate tests (unit, integration, E2E) to catch regressions early.
  - Use CI/CD pipelines (e.g., GitHub Actions) to run tests and deploy updates.

## 9. Conclusion and Overall Backend Summary

The **ai-media-creator** starter template provides a clear and modern backend structure:

- A unified Next.js App Router setup blends frontend and backend seamlessly.
- PostgreSQL and Drizzle ORM deliver reliable, type-safe data management.
- better-auth secures user authentication and session handling.
- Serverless API routes on Vercel guarantee scalability and global performance.
- Robust security practices and monitoring tools keep user data safe and the system healthy.

This architecture balances ease of use for developers with the reliability and performance needed in production. It serves as a solid foundation for building any secure, data-driven web application.