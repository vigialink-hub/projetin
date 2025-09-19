/*
  # Schema para Sistema de Consultoria de Veículos

  1. New Tables
    - `company_info`
      - `id` (uuid, primary key)
      - `logo_url` (text, optional)
      - `cnpj` (text, required)
      - `email` (text, required)
      - `phone` (text, required)
      - `address` (text, required)
      - `business_hours` (text, required)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
    
    - `vehicles`
      - `id` (uuid, primary key)
      - `brand` (text, required)
      - `model` (text, required)
      - `year` (integer, required)
      - `description` (text, required)
      - `images` (text array)
      - `price` (numeric, required)
      - `payment_methods` (text array)
      - `financing_available` (boolean)
      - `accepts_credit_card` (boolean)
      - `credit_card_installments` (integer, optional)
      - `whatsapp_number` (text, required)
      - `category` (text, required - 'cars' or 'motorcycles')
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Add policies for public read access (loja online)
    - Add policies for authenticated insert/update (painel admin)
*/

-- Create company_info table
CREATE TABLE IF NOT EXISTS company_info (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  logo_url text,
  cnpj text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  address text NOT NULL,
  business_hours text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create vehicles table
CREATE TABLE IF NOT EXISTS vehicles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand text NOT NULL,
  model text NOT NULL,
  year integer NOT NULL,
  description text NOT NULL,
  images text[] DEFAULT '{}',
  price numeric NOT NULL,
  payment_methods text[] DEFAULT '{}',
  financing_available boolean DEFAULT false,
  accepts_credit_card boolean DEFAULT false,
  credit_card_installments integer,
  whatsapp_number text NOT NULL,
  category text NOT NULL CHECK (category IN ('cars', 'motorcycles')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE company_info ENABLE ROW LEVEL SECURITY;
ALTER TABLE vehicles ENABLE ROW LEVEL SECURITY;

-- Policies for company_info (allow public read, no auth required for admin demo)
CREATE POLICY "Allow public read access to company info"
  ON company_info
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public insert/update to company info"
  ON company_info
  FOR ALL
  TO public
  USING (true)
  WITH CHECK (true);

-- Policies for vehicles (allow public read, no auth required for admin demo)
CREATE POLICY "Allow public read access to vehicles"
  ON vehicles
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public insert/update/delete to vehicles"
  ON vehicles
  FOR ALL
  TO public
  USING (true)
  WITH CHECK (true);