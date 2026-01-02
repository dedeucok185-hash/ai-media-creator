# ai-media-creator Security Guidelines

## Table of Contents
1. [Overview](#overview)
2. [Core Security Principles](#core-security-principles)
3. [Authentication & Access Control](#authentication--access-control)
4. [Input Handling & Processing](#input-handling--processing)
5. [Data Protection & Privacy](#data-protection--privacy)
6. [API & Service Security](#api--service-security)
7. [Web Application Security Hygiene](#web-application-security-hygiene)
8. [Infrastructure & Configuration Management](#infrastructure--configuration-management)
9. [Dependency Management](#dependency-management)
10. [Recommendations & Next Steps](#recommendations--next-steps)

---

## 1. Overview
The **ai-media-creator** repository is a TypeScript Next.js starter template offering:
- Email/password authentication (via `better-auth`).
- PostgreSQL integration using Drizzle ORM.
- Modern UI with `shadcn/ui`, Tailwind CSS, and theme support.
- API routes under `/app/api/auth/[...all]/route.ts` for auth flows.
- Containerization via Docker for consistent environments.

This document embeds security best practices at every layer, ensuring a secure-by-design, defense-in-depth approach.

---

## 2. Core Security Principles
- **Security by Design**: Integrate threat modeling and risk assessment from day one.
- **Least Privilege**: Grant minimal permissions (DB, file I/O, environment) to services and users.
- **Defense in Depth**: Layer controls—network, application, data, and runtime.
- **Input Validation & Output Encoding**: Treat all input as untrusted; sanitize, validate, and encode.
- **Fail Securely**: Default to denial of access on errors; avoid leaking stack traces or sensitive data.
- **Keep Security Simple**: Favor clarity over complexity for maintainability.
- **Secure Defaults**: Ship with conservative configurations; require explicit opt-in for relaxed settings.

---

## 3. Authentication & Access Control

### 3.1 Robust Authentication
- Use **Argon2** or **bcrypt** (with unique salts) for password hashing. Ensure `better-auth` is configured accordingly.
- Enforce strong password policies: minimum 12 characters, complexity rules, password rotation prompts.
- Protect the catch-all API route (`/api/auth/[...all]`) behind rate limiting to mitigate brute-force attacks.

### 3.2 Session Management
- Generate unpredictable session IDs; store them in **Secure**, **HttpOnly**, **SameSite=Strict** cookies.
- Implement both idle (15–30 minutes) and absolute (8–24 hours) timeouts in server- and client-side logic.
- Invalidate sessions on logout, password change, and after excessive failed login attempts.
- Protect against session fixation by rotating session identifiers upon privilege changes.

### 3.3 Multi-Factor Authentication (MFA)
- Offer TOTP (Time-Based One-Time Password) or SMS/Email OTP for sensitive flows (e.g., password reset).
- Enforce MFA for administrative accounts and high-risk operations.

### 3.4 Role-Based Access Control (RBAC)
- Define roles (e.g., `user`, `admin`) and assign minimal permissions for each.
- Perform server-side authorization checks on every protected resource (e.g., `/app/dashboard`).
- Avoid client-side role checks; always verify access on the API or server-rendering layer.

---

## 4. Input Handling & Processing

### 4.1 Prevent Injection Attacks
- Use Drizzle ORM’s parameterized queries to avoid SQL injection.
- Sanitize all user inputs (forms, query parameters) with a library like `zod` or `Joi`.
- Escape or strip dangerous characters in free-form text before rendering.

### 4.2 Mitigate XSS
- Apply context-aware encoding in React (`dangerouslySetInnerHTML` should be avoided).
- Enforce a strict Content Security Policy (CSP) via `next.config.js` headers:
  ```js
  headers: async () => [{
    source: '/(.*)',
    headers: [
      { key: 'Content-Security-Policy', value: "default-src 'self'; script-src 'self'; object-src 'none';" }
    ]
  }]
  ```

### 4.3 Secure File Uploads (If Applicable)
- Validate file MIME types and extensions.
- Scan for malware and store uploads outside of `public/` with restrictive permissions.
- Prevent path traversal by normalizing and sanitizing file names.

### 4.4 Server-Side Validation
- Never trust client-side checks alone. Duplicate all critical validations on the server in API routes.

---

## 5. Data Protection & Privacy

### 5.1 Encryption at Rest & in Transit
- Enforce **TLS 1.2+** for all traffic. Redirect HTTP to HTTPS with HSTS headers:
  ```http
  Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
  ```
- Encrypt database disks or use managed DB encryption (e.g., AWS RDS at rest).

### 5.2 Secrets Management
- Do **not** commit `.env` or hardcode credentials. Use secure stores (Vault, AWS Secrets Manager).
- Load secrets at runtime; restrict environment variable access to necessary processes only.

### 5.3 Data Minimization & Retention
- Only collect PII that is strictly required. Document retention periods aligned with GDPR/CCPA.
- Implement deletion workflows for user data on account closure.

### 5.4 Prevent Information Leakage
- Customize Next.js error pages; avoid printing stack traces or SQL errors.
- Mask sensitive fields (passwords, tokens) in logs. Use structured logging frameworks.

---

## 6. API & Service Security

### 6.1 HTTPS Enforcement
- Configure Next.js and Vercel (or reverse proxy) to **only** serve via HTTPS.

### 6.2 Rate Limiting & Throttling
- Apply route-level rate limits on auth endpoints (e.g., 5 requests/minute/IP).
- Consider a library like `express-rate-limit` or serverless equivalent.

### 6.3 CORS Configuration
- Restrict CORS to known origins in `next.config.js`:
  ```js
  async headers() {
    return [{
      source: '/api/(.*)',
      headers: [ { key: 'Access-Control-Allow-Origin', value: 'https://your-domain.com' } ]
    }];
  }
  ```

### 6.4 Versioning & Least Exposure
- Prefix APIs with `/v1/`. Avoid breaking changes; keep legacy versions for a deprecation period.
- Return only necessary fields in JSON responses. Avoid leaking internal identifiers.

---

## 7. Web Application Security Hygiene

### 7.1 CSRF Protection
- Enable CSRF tokens for all state-changing requests. Use `next-csrf` or built-in Next.js features.
- Store tokens in HttpOnly cookies and verify on the server.

### 7.2 Secure Cookies
- All cookies set by Next.js should include:
  - `HttpOnly: true`
  - `Secure: true`
  - `SameSite: Strict`

### 7.3 Security Headers
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY` (or CSP `frame-ancestors 'none'`)
- `Referrer-Policy: no-referrer`

### 7.4 Subresource Integrity (SRI)
- When loading external scripts/styles, include SRI hashes to detect tampering.

---

## 8. Infrastructure & Configuration Management

### 8.1 Server Hardening
- Disable unused OS services in Docker images; use minimal base images (e.g., `node:slim`).
- Remove package managers from production images.

### 8.2 Default Credentials
- Change all defaults (DB `postgres`, Docker root access). Enforce unique credentials per environment.

### 8.3 Port & Service Exposure
- Only expose ports required by Next.js (default 3000). Use firewalls or VPC security groups.

### 8.4 Patching & Updates
- Adopt a dependency upgrade policy (e.g., Dependabot) for OS, Node.js, and NPM packages.

### 8.5 Disable Debug in Production
- Ensure `NODE_ENV=production` and Next.js is built with `next build`. Remove source maps if unneeded.

---

## 9. Dependency Management

- Use **lockfiles** (`package-lock.json`) to freeze transitive versions.
- Vet all libraries for active maintenance and vulnerability history.
- Integrate an SCA tool (e.g., Snyk, OWASP Dependency-Check) in CI to catch CVEs.
- Minimize dependencies: install only required `better-auth`, `drizzle-orm`, `shadcn/ui`, `tailwindcss`, and Next.js modules.

---

## 10. Recommendations & Next Steps

- **Automated Testing**: Unit tests (Jest/Vitest), integration tests (API + DB), and E2E tests (Cypress/Playwright).
- **Centralized Logging & Monitoring**: Integrate Sentry or DataDog for real-time error tracking.
- **Threat Modeling**: Periodically review threat scenarios and update controls.
- **Penetration Testing**: Schedule regular pentests, especially before major releases.
- **Secure Coding Training**: Ensure all contributors understand OWASP Top 10 and this guideline.

---

By following these guidelines, **ai-media-creator** will embody a secure-by-design philosophy, mitigating common web application risks and providing a trusted foundation for future development.
