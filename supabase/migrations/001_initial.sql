-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Status enum for issues
CREATE TYPE issue_status AS ENUM ('submitted', 'in_progress', 'resolved');

-- Jurisdiction enum for departments
CREATE TYPE jurisdiction_type AS ENUM ('borough', 'state', 'other');

-- profiles table (extends Supabase auth.users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name VARCHAR,
  is_admin BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- departments table
CREATE TABLE departments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR NOT NULL,
  email VARCHAR NOT NULL,
  category VARCHAR NOT NULL,
  subcategory VARCHAR NOT NULL,
  jurisdiction jurisdiction_type NOT NULL DEFAULT 'borough'
);

-- issues table
CREATE TABLE issues (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  reference_number VARCHAR UNIQUE NOT NULL,
  category VARCHAR NOT NULL,
  subcategory VARCHAR NOT NULL,
  description TEXT NOT NULL,
  location_address VARCHAR NOT NULL,
  location_lat FLOAT,
  location_lng FLOAT,
  photo_urls TEXT[] DEFAULT '{}',
  submitter_name VARCHAR NOT NULL,
  submitter_email VARCHAR NOT NULL,
  submitter_phone VARCHAR,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  status issue_status NOT NULL DEFAULT 'submitted',
  admin_notes TEXT,
  routed_to VARCHAR NOT NULL,
  routed_email VARCHAR NOT NULL,
  is_state_road BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Auto-update updated_at on issues
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER issues_updated_at
  BEFORE UPDATE ON issues
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Reference number generation function
-- Creates a per-year sequence if it doesn't exist, returns next FNSB-YYYY-XXXXX
CREATE OR REPLACE FUNCTION generate_reference_number()
RETURNS varchar AS $$
DECLARE
  current_year int := EXTRACT(YEAR FROM NOW());
  seq_name text := 'fnsb_issue_seq_' || current_year;
  next_val bigint;
BEGIN
  EXECUTE format('CREATE SEQUENCE IF NOT EXISTS %I START 1', seq_name);
  EXECUTE format('SELECT nextval(%L)', seq_name) INTO next_val;
  RETURN 'FNSB-' || current_year || '-' || LPAD(next_val::text, 5, '0');
END;
$$ LANGUAGE plpgsql;

-- Create initial sequence for 2026
CREATE SEQUENCE IF NOT EXISTS fnsb_issue_seq_2026 START 1;

-- Auto-create profile on new user signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, full_name)
  VALUES (NEW.id, NEW.raw_user_meta_data->>'full_name');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();
