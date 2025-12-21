/*
  # Form Builder Database Schema

  1. New Tables
    - `form_templates`
      - `id` (uuid, primary key) - Unique identifier for each form template
      - `title` (text) - Name of the form template
      - `description` (text, nullable) - Optional description
      - `fields` (jsonb) - Array of form fields with their configurations
      - `created_at` (timestamptz) - Timestamp of creation
      - `updated_at` (timestamptz) - Timestamp of last update
      - `user_id` (uuid, nullable) - Optional user association for future auth
    
    - `form_submissions`
      - `id` (uuid, primary key) - Unique identifier for each submission
      - `form_template_id` (uuid, foreign key) - Reference to the form template
      - `data` (jsonb) - Submitted form data
      - `created_at` (timestamptz) - Timestamp of submission
      - `user_id` (uuid, nullable) - Optional user association

  2. Security
    - Enable RLS on both tables
    - Public read access for form templates (anyone can view forms)
    - Public insert access for form submissions (anyone can submit)
    - Future-ready for user authentication

  3. Important Notes
    - Forms are stored as JSON for maximum flexibility
    - RLS policies allow public access for demo purposes
    - Can be restricted later when auth is added
*/

CREATE TABLE IF NOT EXISTS form_templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  fields jsonb NOT NULL DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  user_id uuid
);

CREATE TABLE IF NOT EXISTS form_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  form_template_id uuid REFERENCES form_templates(id) ON DELETE CASCADE,
  data jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now(),
  user_id uuid
);

ALTER TABLE form_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE form_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view form templates"
  ON form_templates FOR SELECT
  USING (true);

CREATE POLICY "Anyone can create form templates"
  ON form_templates FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update form templates"
  ON form_templates FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can delete form templates"
  ON form_templates FOR DELETE
  USING (true);

CREATE POLICY "Anyone can view submissions"
  ON form_submissions FOR SELECT
  USING (true);

CREATE POLICY "Anyone can create submissions"
  ON form_submissions FOR INSERT
  WITH CHECK (true);

CREATE INDEX IF NOT EXISTS idx_form_submissions_template_id ON form_submissions(form_template_id);
CREATE INDEX IF NOT EXISTS idx_form_templates_created_at ON form_templates(created_at DESC);