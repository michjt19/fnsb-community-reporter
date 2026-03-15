-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE issues ENABLE ROW LEVEL SECURITY;
ALTER TABLE departments ENABLE ROW LEVEL SECURITY;

-- profiles: users can read/update their own profile
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- Admins can view all profiles
CREATE POLICY "Admins can view all profiles"
  ON profiles FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.id = auth.uid() AND p.is_admin = TRUE
    )
  );

-- issues: public can read all (no PII shown in app — enforced in queries)
CREATE POLICY "Anyone can read issues"
  ON issues FOR SELECT
  USING (TRUE);

-- Note: All inserts go through Server Actions using the service role key.
-- The service role bypasses RLS entirely, so no INSERT policy is needed.
-- Anonymous/public inserts via the anon key are intentionally NOT allowed.

-- issues: admins can update status + admin_notes
CREATE POLICY "Admins can update issues"
  ON issues FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.id = auth.uid() AND p.is_admin = TRUE
    )
  );

-- departments: public read (needed for routing lookup)
CREATE POLICY "Anyone can read departments"
  ON departments FOR SELECT
  USING (TRUE);

-- departments: only admins can insert/update/delete
CREATE POLICY "Admins can manage departments"
  ON departments FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.id = auth.uid() AND p.is_admin = TRUE
    )
  );
