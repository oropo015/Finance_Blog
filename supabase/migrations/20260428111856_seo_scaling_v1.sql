/*
  # SEO Scaling v1

  ## Summary
  Adds infrastructure for topic clusters, pillar pages, content freshness,
  page view tracking, and content staleness reminders.

  ## New Columns
  - categories.pillar_content (text): Long-form HTML content for the category pillar page
  - categories.pillar_faq (text): JSON array of FAQ items [{q, a}] for the pillar page
  - posts.view_count (integer): Page view counter (incremented via RPC)
  - posts.needs_update (boolean): CMS flag — editor can mark a post as needing a refresh

  ## New Functions
  - increment_view_count(post_id): Safely increments posts.view_count
*/

-- ── Categories: pillar page content ──
ALTER TABLE categories ADD COLUMN IF NOT EXISTS pillar_content text NOT NULL DEFAULT '';
ALTER TABLE categories ADD COLUMN IF NOT EXISTS pillar_faq text NOT NULL DEFAULT '[]';

-- ── Posts: analytics + freshness ──
ALTER TABLE posts ADD COLUMN IF NOT EXISTS view_count integer NOT NULL DEFAULT 0;
ALTER TABLE posts ADD COLUMN IF NOT EXISTS needs_update boolean NOT NULL DEFAULT false;

-- ── RPC: increment view count (bypasses RLS safely) ──
CREATE OR REPLACE FUNCTION increment_view_count(post_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  UPDATE posts SET view_count = view_count + 1 WHERE id = post_id AND status = 'published';
END;
$$;
