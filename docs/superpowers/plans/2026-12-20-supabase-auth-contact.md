# Supabase Authentication and Contact Storage Implementation Plan

> **For agentic workers:** Use the documented tasks as the implementation sequence.

**Goal:** Add optional Supabase email/password authentication and save contact messages in Supabase with restrictive row-level security.

**Architecture:** Keep the existing static frontend and Node server. The server reads Supabase URL and publishable anon key from `.env` and returns only those public values through `/api/config`; the browser uses Supabase Auth and inserts contact rows under RLS.

**Tech Stack:** Existing Node.js server, browser JavaScript modules, Supabase Auth, Supabase Postgres.

**Spec:** `docs/superpowers/specs/2026-12-20-supabase-auth-contact-design.md`

## Global Constraints

- Never expose a service-role key or any other secret to the browser.
- Keep public contact submission available without an account.
- Do not allow public reads of contact messages.
- Do not add a frontend build system.

## Review Focus

- Missing/malformed Supabase settings leave the portfolio usable and show a clear account/contact status.
- Email confirmation and password recovery links return to the portfolio and complete the expected flow.
- Anonymous and signed-in submissions both work while user IDs cannot be forged.
- Invalid or overlong contact values are rejected client-side and by database constraints.
- Session state updates after sign-in, sign-out, and token refresh.

### Task 1: Server Supabase configuration and database policy

**Files:** `server.js`, `.env.example`, `supabase/schema.sql`, root setup documentation.

- [ ] Add GET `/api/config` returning only `SUPABASE_URL` and `SUPABASE_ANON_KEY`, with safe JSON headers and empty values when unset.
- [ ] Add placeholder settings to `.env.example` and describe Supabase URL-allowlist and SQL setup.
- [ ] Create `contact_messages` schema with UUID key, nullable auth user reference, bounded name/email/message, timestamp, RLS, explicit grants, insert-only policies for anon/authenticated, and owner-ID check.

### Task 2: Supabase client and account UI

**Files:** `src/components/supabase.js`, `index.html`, `src/styles/main.css`, `src/main.js`.

- [ ] Load browser SDK and config, then expose initialization state and client through a small module.
- [ ] Add accessible account dialog for sign-up, sign-in, sign-out, password reset, and password update after recovery.
- [ ] Reflect session changes in the navigation; provide useful loading, success, error, and unconfigured states.

### Task 3: Persist contact form and project context

**Files:** `src/main.js`, `CONTEXT.md`.

- [ ] Replace the `mailto:` submit behavior with validated Supabase insertion; include current user ID when signed in and `null` otherwise.
- [ ] Keep form interaction clear during saving and recoverable after errors.
- [ ] Update dated project context with changed files, setup requirements, and unverified hosted-project steps.

## Verification

- [ ] Inspect syntax and diff; run a server smoke check for `/api/config` without printing `.env` values.
- [ ] Confirm secret names/values are absent from client files and service-role strings are absent from the browser bundle.
- [ ] Do not claim live Supabase authentication or database writes were verified without configured project credentials.
