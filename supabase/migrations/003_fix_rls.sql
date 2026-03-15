-- Fix: Remove overly permissive anonymous insert policy on issues table
-- Service role bypasses RLS; anonymous direct inserts should not be allowed
DROP POLICY IF EXISTS "Service role can insert issues" ON issues;
