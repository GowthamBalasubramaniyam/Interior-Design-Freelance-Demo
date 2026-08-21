/*
# AG Interior website schema (single-tenant, no auth)

1. New Tables
- `projects`: portfolio projects shown on the site. Columns: id, name, type, location, description, image_url, gallery (text[]), featured (bool), sort_order (int), created_at.
- `leads`: consultation enquiries submitted via the multi-step form. Columns: id, property_type, spaces (text[]), property_size, budget, timeline, area, city, name, phone, email, requirements, image_urls (text[]), status (enum), created_at.
- `reviews`: client testimonials. Columns: id, author, location, rating (int), text, sort_order (int), created_at.
- `settings`: single-row business settings (phone, whatsapp, address, hours, google_review_link, social links).

2. Lead Status Enum
- `lead_status`: new -> contacted -> consultation_scheduled -> quote_sent -> won | lost.

3. Security
- RLS enabled on all tables.
- Public read on projects, reviews, settings (anon + authenticated).
- Public insert on leads (anon + authenticated) so the consultation form can submit without sign-in.
- No public update/delete on any table (admin operations would require authenticated owner in a future iteration).
*/

CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  type text NOT NULL,
  location text NOT NULL,
  description text,
  image_url text NOT NULL,
  gallery text[] DEFAULT '{}',
  featured boolean NOT NULL DEFAULT false,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  author text NOT NULL,
  location text,
  rating int NOT NULL DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  text text NOT NULL,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

DO $$ BEGIN
  CREATE TYPE lead_status AS ENUM ('new', 'contacted', 'consultation_scheduled', 'quote_sent', 'won', 'lost');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  property_type text,
  spaces text[] DEFAULT '{}',
  property_size text,
  budget text,
  timeline text,
  area text,
  city text,
  name text,
  phone text,
  email text,
  requirements text,
  image_urls text[] DEFAULT '{}',
  status lead_status NOT NULL DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS settings (
  id int PRIMARY KEY DEFAULT 1,
  phone text NOT NULL DEFAULT '+91 97898 20124',
  whatsapp text NOT NULL DEFAULT '919789820124',
  address text NOT NULL DEFAULT 'Plot No. 148, 4th Main Rd, Netaji Nagar New Colony, Secretariat Colony, Thoraipakkam, Greater Chennai, Tamil Nadu 600097',
  hours text NOT NULL DEFAULT 'Mon - Sat: 10:00 AM - 7:00 PM',
  google_review_link text NOT NULL DEFAULT 'https://www.google.com/maps/place/AG+Interior/@12.9380,80.2290,17z',
  instagram text,
  facebook text,
  CONSTRAINT singleton_settings CHECK (id = 1)
);

INSERT INTO settings (id) VALUES (1)
  ON CONFLICT (id) DO NOTHING;

ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_projects" ON projects;
CREATE POLICY "public_read_projects" ON projects FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_read_reviews" ON reviews;
CREATE POLICY "public_read_reviews" ON reviews FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_read_settings" ON settings;
CREATE POLICY "public_read_settings" ON settings FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_insert_leads" ON leads;
CREATE POLICY "public_insert_leads" ON leads FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "public_read_leads" ON leads;
CREATE POLICY "public_read_leads" ON leads FOR SELECT
  TO anon, authenticated USING (true);
