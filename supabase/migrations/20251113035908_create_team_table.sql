/*
  # Team Members Table

  1. New Tables
    - `team_members`
      - `id` (uuid, primary key)
      - `name` (text)
      - `position` (text)
      - `bio` (text)
      - `image_url` (text)
      - `twitter` (text, optional)
      - `linkedin` (text, optional)
      - `order` (integer, for sorting)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on team_members table
    - Add policy for public read access
*/

CREATE TABLE IF NOT EXISTS team_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  position text NOT NULL,
  bio text NOT NULL,
  image_url text,
  twitter text,
  linkedin text,
  "order" integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view team members"
  ON team_members
  FOR SELECT
  TO anon
  USING (true);

INSERT INTO team_members (name, position, bio, image_url, "order")
VALUES 
  ('Alex Chen', 'Founder & CEO', 'Visionary leader with 10+ years in blockchain. Founded two successful crypto projects before MoonDoge.', 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400', 0),
  ('Sarah Williams', 'CTO & Lead Developer', 'Full-stack blockchain engineer with expertise in smart contracts and DeFi protocols. Former tech lead at major exchange.', 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400', 1),
  ('Marcus Johnson', 'Head of Marketing', 'Growth strategist with proven track record of scaling crypto communities to millions. Passionate about education.', 'https://images.pexels.com/photos/1181383/pexels-photo-1181383.jpeg?auto=compress&cs=tinysrgb&w=400', 2),
  ('Emily Rodriguez', 'Community Manager', 'Building engaged communities since 2018. Expert in Discord, Telegram, and social media management for crypto projects.', 'https://images.pexels.com/photos/1181292/pexels-photo-1181292.jpeg?auto=compress&cs=tinysrgb&w=400', 3),
  ('David Park', 'Security Lead', 'Certified security auditor with 8+ years in blockchain security. Conducts comprehensive smart contract audits.', 'https://images.pexels.com/photos/1040881/pexels-photo-1040881.jpeg?auto=compress&cs=tinysrgb&w=400', 4),
  ('Jessica Chen', 'Business Development', 'Strategic partnerships specialist. Successfully secured partnerships with major exchanges and platforms for previous ventures.', 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400', 5)
ON CONFLICT DO NOTHING;