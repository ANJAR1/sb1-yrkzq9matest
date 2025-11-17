/*
  # Crypto Presale Schema

  1. New Tables
    - `presale_contributions`
      - `id` (uuid, primary key)
      - `wallet_address` (text)
      - `amount_usd` (numeric)
      - `token_amount` (numeric)
      - `transaction_hash` (text)
      - `created_at` (timestamptz)
    
    - `presale_stats`
      - `id` (uuid, primary key)
      - `total_raised` (numeric)
      - `total_contributors` (integer)
      - `current_stage` (text)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS on both tables
    - Add policies for public read access
    - Add policies for authenticated insert operations
*/

CREATE TABLE IF NOT EXISTS presale_contributions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  wallet_address text NOT NULL,
  amount_usd numeric NOT NULL DEFAULT 0,
  token_amount numeric NOT NULL DEFAULT 0,
  transaction_hash text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS presale_stats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  total_raised numeric NOT NULL DEFAULT 0,
  total_contributors integer NOT NULL DEFAULT 0,
  current_stage text DEFAULT 'Stage 1',
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE presale_contributions ENABLE ROW LEVEL SECURITY;
ALTER TABLE presale_stats ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view contributions"
  ON presale_contributions
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anyone can view presale stats"
  ON presale_stats
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Authenticated users can add contributions"
  ON presale_contributions
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update stats"
  ON presale_stats
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

INSERT INTO presale_stats (total_raised, total_contributors, current_stage)
VALUES (0, 0, 'Stage 1')
ON CONFLICT (id) DO NOTHING;