# Supabase Authentication and Contact Storage

## Intent

Add complete email/password account flows and durable contact-message storage to the portfolio. Visitors may submit the contact form without an account; signed-in users have their Supabase Auth identity associated with submissions.

## Scope

- Sign up, sign in, sign out, email confirmation support, password reset, and password update after recovery.
- Save validated contact submissions in Supabase Postgres.
- Expose only Supabase URL and publishable anon key from server configuration. Never use a service-role key in browser code.
- Enable row-level security: allow public inserts with bounded fields, deny public reads, and prevent authenticated users from spoofing another user ID.

## Approaches

- Add Supabase Auth and Postgres to this plain JavaScript app using its existing Node server and Supabase browser SDK. Chosen because the app already has a server and no build tooling.
- Add a bundler and package-managed frontend SDK. This adds build/deployment work to an otherwise static app.
- Reimplement Supabase auth with raw HTTP requests. This duplicates SDK behavior and is harder to maintain.

## Constraints and decisions

- Contact form remains public; sign-in is optional.
- User passwords and auth records remain exclusively managed by Supabase Auth.
- Database setup is delivered as reproducible SQL; a Supabase project and credentials must be supplied/configured by the owner.
- Contact messages are write-only from the public app. Reading submissions requires the Supabase dashboard or a separately secured admin feature.
- No service-role key is needed for these browser operations.

## Builder choices

- Keep the existing page and add a small account dialog and account status in the navigation.
- Validate form lengths both in the browser and in SQL constraints.
- Report missing Supabase configuration clearly without breaking the portfolio or chatbot.
