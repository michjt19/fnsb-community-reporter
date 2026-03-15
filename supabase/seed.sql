-- Seed departments table with all routing entries
-- Transportation
INSERT INTO departments (name, email, category, subcategory, jurisdiction) VALUES
  ('FNSB Public Works', 'publicworks@fnsboroughak.us', 'Transportation', 'Pothole / Road Damage', 'borough'),
  ('Alaska DOT', 'dot.nrregion@alaska.gov', 'Transportation', 'Pothole / Road Damage (State Highway)', 'state'),
  ('FNSB Public Works', 'publicworks@fnsboroughak.us', 'Transportation', 'Streetlight Out', 'borough'),
  ('FNSB Public Works', 'publicworks@fnsboroughak.us', 'Transportation', 'Road Signage', 'borough'),
  ('FNSB Public Works', 'publicworks@fnsboroughak.us', 'Transportation', 'Snow / Ice Removal', 'borough'),
  ('FNSB Public Works', 'publicworks@fnsboroughak.us', 'Transportation', 'Sidewalk Damage', 'borough'),
-- Utilities
  ('FNSB Utilities', 'utilities@fnsboroughak.us', 'Utilities', 'Water Main Issue', 'borough'),
  ('FNSB Utilities', 'utilities@fnsboroughak.us', 'Utilities', 'Sewer / Drainage Problem', 'borough'),
  ('Golden Valley Electric (GVEA)', 'outages@gvea.com', 'Utilities', 'Power Outage', 'other'),
-- Public Spaces
  ('FNSB Parks & Recreation', 'parks@fnsboroughak.us', 'Public Spaces', 'Park Maintenance', 'borough'),
  ('FNSB Code Enforcement', 'codeenforcement@fnsboroughak.us', 'Public Spaces', 'Graffiti / Vandalism', 'borough'),
  ('FNSB Code Enforcement', 'codeenforcement@fnsboroughak.us', 'Public Spaces', 'Illegal Dumping', 'borough'),
  ('FNSB Parks & Recreation', 'parks@fnsboroughak.us', 'Public Spaces', 'Playground Equipment', 'borough'),
-- Safety
  ('FNSB Code Enforcement', 'codeenforcement@fnsboroughak.us', 'Safety', 'Abandoned Vehicle', 'borough'),
  ('FNSB Code Enforcement', 'codeenforcement@fnsboroughak.us', 'Safety', 'Unsafe Structure', 'borough'),
  ('Fairbanks North Star Borough Animal Care', 'animalcare@fnsboroughak.us', 'Safety', 'Animal Control', 'borough'),
-- Environment
  ('Alaska DEC / FNSB Air Quality', 'airquality@fnsboroughak.us', 'Environment', 'Air Quality', 'state'),
  ('FNSB Code Enforcement', 'codeenforcement@fnsboroughak.us', 'Environment', 'Noise Complaint', 'borough');
