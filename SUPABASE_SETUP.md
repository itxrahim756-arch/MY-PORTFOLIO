# Supabase setup

1. Create a Supabase project and open **Project Settings → API**. Copy the project URL and the publishable key (or legacy anon key) into the ignored local `.env` file as `SUPABASE_URL` and `SUPABASE_ANON_KEY`. Never use a `service_role` key here.
2. In the Supabase SQL Editor, run [`supabase/schema.sql`](supabase/schema.sql). It creates the contact table and grants only insert access to the browser roles. Messages are not readable through the public app.
3. In **Authentication → URL Configuration**, allow the local site URL (for this server, `http://localhost:3000`) and the deployed site URL. The app redirects email confirmation and password recovery back to the current page.
4. Configure email delivery and confirmation settings in Supabase Auth. Sign-up may require the visitor to confirm their address before signing in.
5. For Vercel, set `SUPABASE_URL` and `SUPABASE_ANON_KEY` under **Project Settings → Environment Variables** for Production and Preview, then redeploy. Also set `OPENROUTER_API_KEY` there if the AI chatbot should work in production. Local `.env` values are not uploaded to Vercel.
6. For local development, restart the Node server after changing `.env`. The navigation's **Sign in** button offers account creation, sign-in, and password reset. Contact messages can be submitted with or without an account.

The frontend SDK is loaded as a pinned ES module from jsDelivr, so users need network access to that module and to their Supabase project. Supabase credentials were not available in this workspace; hosted sign-in and inserts must be confirmed after the project settings are added.
