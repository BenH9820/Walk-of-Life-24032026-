-- Create international donors table for potential donor organizations
CREATE TABLE public.international_donors (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  organization_name TEXT NOT NULL,
  country TEXT NOT NULL,
  type TEXT NOT NULL,
  primary_email TEXT,
  secondary_email TEXT,
  phone TEXT,
  website TEXT,
  focus_area TEXT,
  alignment_score INTEGER,
  tier TEXT,
  notes TEXT,
  contact_status TEXT DEFAULT 'not_contacted',
  last_contacted_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.international_donors ENABLE ROW LEVEL SECURITY;

-- Create policies for admin access
CREATE POLICY "Allow all operations for authenticated users"
ON public.international_donors
FOR ALL
USING (true)
WITH CHECK (true);

-- Create index for country filtering
CREATE INDEX idx_international_donors_country ON public.international_donors(country);
CREATE INDEX idx_international_donors_tier ON public.international_donors(tier);

-- Insert all donor data
INSERT INTO public.international_donors (organization_name, country, type, primary_email, secondary_email, phone, website, focus_area, alignment_score, tier, notes) VALUES
-- USA Organizations
('Jewish Funders Network (JFN)', 'USA', 'Network', 'jfn@jfunders.org', 'jfnisrael@jfunders.org', '+1-212-726-0177', 'jfunders.org', 'Healthcare, Social Services', 9, 'Network', 'Network for introductions to member foundations'),
('UJA-Federation of New York', 'USA', 'Federation', 'grants@ujafedny.org', NULL, '+1-212-836-1800', 'ujafedny.org', 'Healthcare, Elderly Care', 9, 'Tier 2', NULL),
('Jewish United Fund Chicago', 'USA', 'Federation', 'DonorServices@juf.org', 'Legacies@juf.org', '+1-312-346-6700', 'juf.org', 'Healthcare, Social Services', 8, 'Tier 2', NULL),
('Russell Berrie Foundation', 'USA', 'Private Foundation', 'trbf@rbfdtn.org', NULL, '+1-201-928-1880', 'russellberriefoundation.org', 'Humanistic Medical Care', 9, 'Tier 2', 'Focus on humanistic medical care in Israel'),
('Harry & Jeanette Weinberg Foundation', 'USA', 'Private Foundation', 'grantsintake@hjweinberg.org', NULL, '+1-410-654-8500', 'hjweinbergfoundation.org', 'Elderly Care (PRIMARY)', 10, 'Tier 1', 'Perfect fit for elderly care and vulnerable populations. Large grants available.'),
('Helmsley Charitable Trust', 'USA', 'Private Foundation', 'grants@helmsleytrust.org', NULL, '+1-212-679-3600', 'helmsleytrust.org', 'Healthcare Infrastructure', 8, 'Tier 2', 'Healthcare infrastructure, Israeli hospitals'),
('Ruderman Family Foundation', 'USA', 'Private Foundation', 'support@rudermanfoundation.org', NULL, '+1-617-559-9919', 'rudermanfoundation.org', 'Disability Inclusion, Advocacy', 8, 'Tier 2', NULL),
('Paul E. Singer Foundation', 'USA', 'Private Foundation', 'contact@thepesfoundation.org', NULL, '+1-212-896-7635', 'thepesfoundation.org', 'Innovation, Israel Support', 6, 'Tier 3', NULL),
('The Marcus Foundation', 'USA', 'Private Foundation', NULL, NULL, '+1-404-240-7700', 'marcusfoundation.org', 'Medical Infrastructure', 7, 'Tier 3', 'Call for inquiry'),
('Schusterman Family Philanthropies', 'USA', 'Private Foundation', 'contact@schusterman.org', NULL, NULL, 'schusterman.org', 'Social Services, Child Welfare', 7, 'Tier 3', NULL),
('Nathan Cummings Foundation', 'USA', 'Private Foundation', NULL, NULL, NULL, 'nathancummings.org', 'Social Justice, Jewish Welfare', 6, 'Tier 3', NULL),

-- Canada Organizations
('Azrieli Foundation', 'Canada', 'Private Foundation', 'info@azrielifoundation.org', 'memoirs@azrielifoundation.org', '+1-416-322-5928', 'azrielifoundation.org', 'Healthcare/Science (PRIMARY)', 10, 'Tier 1', 'One of Canada''s largest public foundations; major healthcare investments'),
('UJA Federation of Greater Toronto', 'Canada', 'Federation', 'info@jewishtoronto.com', NULL, '+1-416-635-2883', 'jewishtoronto.com', 'Healthcare, Israel Support', 8, 'Network', 'Network for Toronto Jewish community philanthropy'),
('Jewish Community Foundation Montreal', 'Canada', 'Foundation', 'contact@jcfmontreal.org', NULL, '+1-514-345-6414', 'jcfmontreal.org', 'Grants, Scholarships', 7, 'Tier 3', NULL),
('The Charles Bronfman Prize', 'Canada', 'Private Foundation', 'execdirectors@thecharlesbronfmanprize.org', NULL, '+1-212-939-6289', 'thecharlesbronfmanprize.org', 'Humanitarian Innovation', 8, 'Tier 2', NULL),
('Reitman Family Foundation', 'Canada', 'Private Foundation', NULL, NULL, '+1-416-792-6015', NULL, 'Elderly Care (PRIMARY)', 10, 'Tier 1', 'Direct precedent for elderly care philanthropy in Israel. Founded "Reitman Elderly Center" in Jerusalem.'),
('Israel Koschitzky Family Foundation', 'Canada', 'Private Foundation', NULL, NULL, '+1-416-781-5545', NULL, 'Social Welfare, Community', 6, 'Tier 3', 'Contact via phone'),
('Schulich Foundation', 'Canada', 'Private Foundation', NULL, NULL, NULL, NULL, 'Medical Education, Healthcare', 7, 'Tier 3', NULL),
('Tanenbaum Family Foundation', 'Canada', 'Private Foundation', NULL, NULL, NULL, NULL, 'Healthcare, Community', 7, 'Tier 3', NULL),
('Friedberg Charitable Foundation', 'Canada', 'Private Foundation', NULL, NULL, NULL, NULL, 'Jewish Scholarship, Health', 6, 'Tier 3', NULL),

-- Australia Organizations
('Australian Jewish Funders (AJF)', 'Australia', 'Network', 'info@ajf.org.au', 'concierge@jfunders.org', '+61-3-9069-7901', 'ajf.org.au', 'Network for Introductions', 9, 'Network', 'Network for Australian Jewish philanthropists'),
('Besen Family Foundation', 'Australia', 'Private Foundation', 'info@besenfoundation.org.au', NULL, '+61-3-9413-2129', 'besenfoundation.org.au', 'Palliative Care (PRIMARY)', 10, 'Tier 1', 'Explicit history of funding end-of-life care'),
('Gandel Foundation', 'Australia', 'Private Foundation', 'info@gandelfoundation.org.au', NULL, '+61-3-8564-1288', 'gandelfoundation.org.au', 'Medical Research', 8, 'Tier 2', 'Medical research, Australia-Israel collaboration'),
('Pratt Foundation', 'Australia', 'Private Foundation', 'pratt.foundation@visy.com.au', NULL, '+61-3-9921-7143', 'visy.com.au', 'Cancer Care (PRIMARY)', 9, 'Tier 2', 'Cancer care and medical research (PRIMARY)'),
('JCA (Jewish Communal Appeal)', 'Australia', 'Appeal', 'contact@jca.org.au', NULL, '+61-2-9360-2344', 'jca.org.au', 'Healthcare, Elderly Care', 8, 'Tier 2', NULL),
('AUSiMED', 'Australia', 'Collaboration', 'info@ausimed.org', NULL, '+61-434-455-736', 'ausimed.org', 'Australia-Israel Medical Research', 8, 'Tier 2', NULL),
('Victor Smorgon Charitable Fund', 'Australia', 'Private Foundation', NULL, NULL, NULL, NULL, 'Healthcare, Medical Research', 7, 'Tier 3', NULL),
('Lowy Foundation', 'Australia', 'Private Foundation', NULL, NULL, NULL, NULL, 'Medical Research, Health Policy', 7, 'Tier 3', NULL),
('Spotlight Foundation', 'Australia', 'Private Foundation', NULL, NULL, NULL, NULL, 'Youth, Community Programs', 5, 'Tier 3', NULL),

-- UK Organizations
('UJIA (United Jewish Israel Appeal)', 'UK', 'Network', 'info@ujia.org', 'si3@ujia.org', '+44-20-7424-6400', 'ujia.org', 'Israel Support, Galil', 8, 'Network', 'Primary channel for UK-Israel philanthropy'),
('Jewish Care', 'UK', 'Charity', 'donations@jcare.org', 'helpline@jcare.org', '+44-20-8922-2600', 'jewishcare.org', 'Healthcare, Elderly Care', 9, 'Partnership', 'Largest Jewish health/social care charity in UK. Study their model for elderly care delivery.'),
('Chai Cancer Care', 'UK', 'Charity', 'info@chaicancercare.org', NULL, '+44-20-8202-2211', 'chaicancercare.org', 'Cancer Support', 8, 'Partnership', 'Leading Jewish cancer support organization. Partner on patient support and legacy programs.'),
('Rothschild Foundation Hanadiv Europe', 'UK', 'Private Foundation', 'info@rothschildfoundation.eu', NULL, '+44-1296-658-778', 'rothschildfoundation.eu', 'Legacy Preservation (PRIMARY)', 10, 'Tier 1', 'Perfect alignment with legacy preservation and intergenerational storytelling mission'),
('Pears Foundation', 'UK', 'Private Foundation', 'contact@pearsfoundation.org.uk', NULL, '+44-20-7433-3333', 'pearsfoundation.org.uk', 'Global Health, Civil Society', 8, 'Tier 2', 'Global health, Israeli civil society'),
('Wolfson Family Charitable Trust', 'UK', 'Private Foundation', 'grants@wolfson.org.uk', NULL, '+44-20-7323-5730', 'wfct.org', 'Healthcare Infrastructure', 8, 'Tier 2', 'Medical infrastructure and capital projects'),
('Maurice Wohl Charitable Foundation', 'UK', 'Private Foundation', NULL, NULL, NULL, NULL, 'Medical Infrastructure, Elderly Care', 8, 'Tier 2', NULL),
('Gerald & Gail Ronson Family Foundation', 'UK', 'Private Foundation', NULL, NULL, NULL, NULL, 'Social Welfare', 6, 'Tier 3', NULL),
('Kirsh Foundation', 'UK', 'Private Foundation', NULL, NULL, NULL, NULL, 'Poverty Alleviation, Global Jewry', 6, 'Tier 3', NULL);