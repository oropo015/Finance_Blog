/*
  # Lead Magnets System

  1. New Tables
    - `lead_magnets`
      - `id` (uuid, primary key)
      - `title` (text) — display name of the resource
      - `description` (text) — short description shown on download page
      - `file_path` (text) — path within Supabase Storage bucket "lead-magnets"
      - `file_name` (text) — original file name for download prompt
      - `category` (text) — e.g. "budget-template", "checklist", "savings-tracker"
      - `is_active` (boolean) — can be toggled without deleting
      - `download_count` (integer) — tracked on each gate submission
      - `created_at` (timestamptz)

    - `lead_magnet_requests`
      - `id` (uuid, primary key)
      - `lead_magnet_id` (uuid, FK to lead_magnets)
      - `email` (text) — gate-required email before download
      - `created_at` (timestamptz)

  2. Security
    - RLS enabled on both tables
    - Public can read active lead magnets (needed for download page)
    - Public can insert lead_magnet_requests (email gate)
    - Admin role (service role) can manage all rows
    - download_count incremented via a SECURITY DEFINER function

  3. Storage
    - Bucket "lead-magnets" should be created in Supabase Storage
    - Files are private; signed URLs generated server-side after email gate
*/

CREATE TABLE IF NOT EXISTS lead_magnets (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title          text NOT NULL,
  description    text NOT NULL DEFAULT '',
  file_path      text NOT NULL DEFAULT '',
  file_name      text NOT NULL DEFAULT '',
  category       text NOT NULL DEFAULT 'general',
  is_active      boolean NOT NULL DEFAULT true,
  download_count integer NOT NULL DEFAULT 0,
  created_at     timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE lead_magnets ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active lead magnets"
  ON lead_magnets FOR SELECT
  USING (is_active = true);

-- -------------------------

CREATE TABLE IF NOT EXISTS lead_magnet_requests (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_magnet_id  uuid NOT NULL REFERENCES lead_magnets(id) ON DELETE CASCADE,
  email           text NOT NULL,
  created_at      timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE lead_magnet_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can request a lead magnet"
  ON lead_magnet_requests FOR INSERT
  WITH CHECK (true);

-- Increment download count safely
CREATE OR REPLACE FUNCTION increment_lead_magnet_downloads(magnet_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  UPDATE lead_magnets SET download_count = download_count + 1 WHERE id = magnet_id;
END;
$$;

-- Index for fast lookup by lead_magnet_id
CREATE INDEX IF NOT EXISTS idx_lead_magnet_requests_magnet_id
  ON lead_magnet_requests(lead_magnet_id);

-- Index for dedup check on email per magnet
CREATE UNIQUE INDEX IF NOT EXISTS idx_lead_magnet_requests_email_magnet
  ON lead_magnet_requests(lead_magnet_id, email);
