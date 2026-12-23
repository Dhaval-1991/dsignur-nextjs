/*
# Create client_enquiries table for project enquiry form

## Summary
Creates a secure table to store all client project enquiries submitted through
the contact form on the DSIGNUR website. Each enquiry gets a unique reference
number for tracking. Public visitors can INSERT only (submit enquiries) but
cannot read, update, or delete any enquiry records — protecting client privacy.

## New Tables
- `client_enquiries`
  - `id` (uuid, primary key)
  - `reference_number` (text, unique) — e.g. DSG-2026-0001
  - `full_name` (text, required)
  - `company_name` (text, nullable)
  - `email` (text, required)
  - `phone` (text, required)
  - `city_country` (text, nullable)
  - `preferred_contact_method` (text) — email | whatsapp | phone
  - `services` (jsonb) — array of selected service types
  - `custom_service` (text, nullable)
  - `project_title` (text)
  - `project_description` (text, required)
  - `business_goal` (text, nullable)
  - `target_audience` (text, nullable)
  - `deliverables` (text, nullable)
  - `visual_style` (text, nullable)
  - `reference_links` (text, nullable)
  - `existing_website` (text, nullable)
  - `social_url` (text, nullable)
  - `expected_start_date` (date, nullable)
  - `deadline` (date, nullable)
  - `deadline_flexible` (boolean, default false)
  - `budget_range` (text)
  - `discovery_source` (text, nullable)
  - `additional_notes` (text, nullable)
  - `consent` (boolean, required)
  - `whatsapp_permission` (boolean, default false)
  - `attachments` (jsonb, nullable) — array of {name, path, size, type}
  - `status` (text, default 'new')
  - `internal_notes` (text, nullable)
  - `created_at` (timestamptz, default now())
  - `updated_at` (timestamptz, default now())

## Security
- RLS enabled on client_enquiries
- INSERT policy for anon+authenticated (public can submit)
- SELECT/UPDATE/DELETE for authenticated only (admin dashboard)
- Public visitors cannot read, update, or delete enquiries

## Notes
1. Public visitors can only INSERT — they cannot read back any enquiry.
2. Reference numbers auto-generated via trigger.
3. The status column supports: new|contacted|qualified|proposal_sent|won|lost|archived
4. Attachments metadata stored as JSONB; files live in a private storage bucket.

IMPORTANT: This migration must be applied via the Supabase MCP tool
(mcp__supabase__apply_migration). The Supabase MCP tools are currently
blocked for this project, so this SQL is provided for manual application
through the Supabase dashboard SQL editor.
*/

CREATE TABLE IF NOT EXISTS client_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_number text UNIQUE,
  full_name text NOT NULL,
  company_name text,
  email text NOT NULL,
  phone text NOT NULL,
  city_country text,
  preferred_contact_method text DEFAULT 'email',
  services jsonb DEFAULT '[]'::jsonb,
  custom_service text,
  project_title text,
  project_description text NOT NULL,
  business_goal text,
  target_audience text,
  deliverables text,
  visual_style text,
  reference_links text,
  existing_website text,
  social_url text,
  expected_start_date date,
  deadline date,
  deadline_flexible boolean DEFAULT false,
  budget_range text,
  discovery_source text,
  additional_notes text,
  consent boolean NOT NULL DEFAULT false,
  whatsapp_permission boolean DEFAULT false,
  attachments jsonb DEFAULT '[]'::jsonb,
  status text NOT NULL DEFAULT 'new',
  internal_notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE client_enquiries ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_enquiries" ON client_enquiries;
CREATE POLICY "anon_insert_enquiries"
ON client_enquiries FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "auth_select_enquiries" ON client_enquiries;
CREATE POLICY "auth_select_enquiries"
ON client_enquiries FOR SELECT
TO authenticated
USING (true);

DROP POLICY IF EXISTS "auth_update_enquiries" ON client_enquiries;
CREATE POLICY "auth_update_enquiries"
ON client_enquiries FOR UPDATE
TO authenticated
USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_enquiries" ON client_enquiries;
CREATE POLICY "auth_delete_enquiries"
ON client_enquiries FOR DELETE
TO authenticated
USING (true);

CREATE OR REPLACE FUNCTION generate_enquiry_reference()
RETURNS TRIGGER AS $$
DECLARE
  next_num int;
  year_str text;
BEGIN
  year_str := to_char(now(), 'YYYY');
  SELECT COALESCE(MAX(num), 0) + 1 INTO next_num
  FROM (
    SELECT CAST(
      CASE
        WHEN reference_number ~ '^DSG-[0-9]{4}-[0-9]+$'
          THEN SUBSTRING(reference_number FROM '[0-9]+$')::int
        ELSE 0
      END AS int
    ) AS num
    FROM client_enquiries
    WHERE reference_number LIKE 'DSG-' || year_str || '-%'
  ) sub;

  NEW.reference_number := 'DSG-' || year_str || '-' || lpad(next_num::text, 4, '0');
  NEW.updated_at := now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS trg_enquiry_reference ON client_enquiries;
CREATE TRIGGER trg_enquiry_reference
BEFORE INSERT ON client_enquiries
FOR EACH ROW
EXECUTE FUNCTION generate_enquiry_reference();

CREATE INDEX IF NOT EXISTS idx_enquiries_status ON client_enquiries(status);
CREATE INDEX IF NOT EXISTS idx_enquiries_created_at ON client_enquiries(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_enquiries_reference ON client_enquiries(reference_number);

INSERT INTO storage.buckets (id, name, public)
VALUES ('enquiry-attachments', 'enquiry-attachments', false)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "anon_upload_attachments" ON storage.objects;
CREATE POLICY "anon_upload_attachments"
ON storage.objects FOR INSERT
TO anon, authenticated
WITH CHECK (bucket_id = 'enquiry-attachments');

DROP POLICY IF EXISTS "auth_read_attachments" ON storage.objects;
CREATE POLICY "auth_read_attachments"
ON storage.objects FOR SELECT
TO authenticated
USING (bucket_id = 'enquiry-attachments');
