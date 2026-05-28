/*
  # Add focus_keyword column to posts

  Adds an optional focus_keyword text column to the posts table used by the
  SEO assistant panel in the post editor.
*/

ALTER TABLE posts ADD COLUMN IF NOT EXISTS focus_keyword text NOT NULL DEFAULT '';
