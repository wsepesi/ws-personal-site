-- Close public access to contact-form and newsletter submissions.
--
-- Found in the security audit of 2026-12-18: public.submissions had row level
-- security off and Supabase's default grants gave the `anon` role full
-- SELECT/INSERT/UPDATE/DELETE/TRUNCATE. Anyone holding this project's public
-- anon key could read every submitted email address and message through the
-- REST API, and edit or delete them.
--
-- The site never uses that API. app/actions/contact.ts and subscribe.ts insert
-- through lib/db.ts, a direct Postgres connection (POSTGRES_URL from the
-- Vercel Supabase integration) as the table's owner, `postgres`. The owner is
-- not subject to RLS and keeps its rights, so the forms keep working.
--
-- Apply manually (do not run automatically):
--   psql "$POSTGRES_URL_NON_POOLING" -f supabase/migrations/20261218000000_lock_down_submissions.sql

BEGIN;

ALTER TABLE public.submissions ENABLE ROW LEVEL SECURITY;
-- No policies on purpose: nothing but the owner and service_role reads or
-- writes this table.

REVOKE ALL ON public.submissions FROM PUBLIC, anon, authenticated;
REVOKE ALL ON SEQUENCE public.submissions_id_seq FROM PUBLIC, anon, authenticated;

-- New tables and sequences in public stop being granted to the public API
-- automatically; grant one explicitly if a future feature needs it.
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public REVOKE ALL ON TABLES FROM anon, authenticated;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public REVOKE ALL ON SEQUENCES FROM anon, authenticated;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public REVOKE ALL ON FUNCTIONS FROM anon, authenticated;

COMMIT;
