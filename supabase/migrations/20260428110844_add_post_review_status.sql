/*
  # Add "review" status to posts

  ## Changes
  - Adds "review" as a valid value in the posts.status CHECK constraint
  - Allows posts to be in draft, review, or published state

  ## Notes
  - Safe migration: drops the old constraint and adds a new one
  - Existing data is unaffected (all values remain valid)
*/

ALTER TABLE posts DROP CONSTRAINT IF EXISTS posts_status_check;
ALTER TABLE posts ADD CONSTRAINT posts_status_check CHECK (status IN ('draft', 'review', 'published'));
