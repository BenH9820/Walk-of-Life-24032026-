
-- Update existing Tech/Defense CSR contacts with enriched intelligence

UPDATE master_contacts SET
  notes = 'PRIORITY: HIGH | Cybersecurity | 5 Shlomo Kaplan St, Tel Aviv 6789159 | CSR Focus: Health, welfare, education, culture, environment; cyber education; UN SDGs 4,8,9,12,16 | Budget: Est. 4M ILS Israel donations | Health: Donations to hospitals (Children''s Hospital Colorado, St. Jude); COVID-19 support | How to Apply: Submit to DonationsIL@checkpoint.com; reviewed quarterly by employee Donations Committee | Matching: Donation matching program',
  tags = ARRAY['insurance_csr', 'HIGH_PRIORITY', 'tech_defense', 'cybersecurity', 'grants_available']
WHERE id = '7fecf396-29ce-4467-921e-ca41f5bccf2a';

UPDATE master_contacts SET
  notes = 'PRIORITY: HIGH | Tech/IT Services | 4 Dolev St, Ra''anana 4366206 | CSR Lead: Rotem Gorali-Levy (Israel), Idit Duvdevany (Global) | CSR Focus: Digital inclusion (70%), community support (30%); youth, minorities, disabilities | Budget: $1.46M global FY2023; Unistream $250K/3yrs | Health: Mental health/hospitals $323K (war response); 7K volunteer hours | How to Apply: Contact idit.duvdevany@amdocs.com | Volunteering: 5 hrs/month paid',
  tags = ARRAY['insurance_csr', 'HIGH_PRIORITY', 'tech_defense']
WHERE id = '978b3e31-76c3-41d8-950d-3bc1dcb5927b';

UPDATE master_contacts SET
  notes = 'PRIORITY: HIGH | Defense Tech | Advanced Technology Center, Haifa 3100401 | CSR: Liron Shapira | CSR Focus: STEM education, wounded veterans, community rehab | Budget: US$3M (2024) | Health: Sheba MC hackathon (wounded rehab tech), Restart (Makers for Heroes), Paralympic Committee | How to Apply: Contact amit.lotan@elbitsystems.com, maya.borkow2@elbitsystems.com | Volunteering: 38,000 hours (2024)',
  tags = ARRAY['insurance_csr', 'HIGH_PRIORITY', 'tech_defense', 'defense']
WHERE id = '57953438-61da-42d0-88bf-ce908985dbba';

UPDATE master_contacts SET
  notes = 'PRIORITY: HIGH | Tech/Software | 3 Alan Turing St, Herzliya 4672415 | CSR: Shira Abramovich | CSR Focus: STEM for girls/periphery/Arab, post-Oct 7 aid, sustainability | Health: Healthcare Agent Service pilots with Israeli health funds | How to Apply: Software via TechSoup Israel; partnerships via CSR team | Matching: Donation matching; technical support for nonprofits',
  tags = ARRAY['insurance_csr', 'HIGH_PRIORITY', 'tech_defense']
WHERE id = 'e04663c8-a986-42a7-a3e7-4145a43cf5a1';

UPDATE master_contacts SET
  notes = 'PRIORITY: HIGH | Specialty Minerals/Chemicals | Millennium Tower, 23 Aranha St, Tel Aviv | CSR Focus: Education (STEM), community empowerment (Negev), food security | Budget: Target 1% earnings (~$8-14M globally; 2023: $8.1M) | Health: Simcha Layeled (chronically ill children), Soroka MC, Sheba MC (respiratory) | How to Apply: Contact contactus@icl-group.com | Matching: $5/hr for 50+ volunteer hrs',
  tags = ARRAY['insurance_csr', 'HIGH_PRIORITY', 'tech_defense', 'health_partner']
WHERE id = '02fabb90-cc5b-4a46-bc7a-ea08cdcface5';

UPDATE master_contacts SET
  notes = 'PRIORITY: MEDIUM | Semiconductors | Matam Industrial Park, Haifa; Kiryat Gat | CSR: Roni Weinberg Rosenfeld | Budget: NIS 24.5M social investment (2024); NIS 8.4M donations (2023) | Health: General support via matching grants to NGOs | How to Apply: Via Intel Foundation employee matching grants | Matching: Matches donations/volunteer hours | Volunteering: 95K hours Israel (2024)',
  tags = ARRAY['insurance_csr', 'MEDIUM_PRIORITY', 'tech_defense', 'semiconductors']
WHERE id = 'c286514a-283e-4d15-8502-4192b56b7e4b';

UPDATE master_contacts SET
  notes = 'PRIORITY: MEDIUM | Aerospace/Defense | Ben Gurion Airport, Lod 70100 | CSR: Yael Laham (ylaham2@iai.co.il) | Budget: Gov-owned, NO cash donations; CSR via volunteering/projects | Health: Michal Sela Forum (domestic violence) | How to Apply: Contact ylaham2@iai.co.il; strategic shared-value partnerships only | Volunteering: 26,623 hrs (2024)',
  tags = ARRAY['insurance_csr', 'MEDIUM_PRIORITY', 'tech_defense', 'defense']
WHERE id = '222b23fe-5a52-4fe3-a84b-ec5e41fbc7df';

UPDATE master_contacts SET
  notes = 'PRIORITY: MEDIUM | Defense | POB 2250, Haifa 3102102 | CSR: Riki Maman (rikim@rafael.co.il) | CSR Focus: STEM, at-risk populations, special needs | Budget: NIS 187K scholarships (2023); NIS 325K IDF donations | Health: Makers for Heroes (IDF injured), Atidot Home (special needs), Beit Kessler (disabled) | How to Apply: Contact rikim@rafael.co.il | Volunteering: 2,500 volunteers in 59 projects',
  tags = ARRAY['insurance_csr', 'MEDIUM_PRIORITY', 'tech_defense', 'defense', 'health_partner']
WHERE id = 'c9f95bd7-aa4f-4706-b8e5-7cdd623bf326';

UPDATE master_contacts SET
  notes = 'PRIORITY: MEDIUM | Enterprise Software | 14 Eli Hurvitz St, Ra''anana | CSR: Adi Heinoch-Gingis | Budget: EUR 250K one-time (2023 war); global in-kind EUR 7.2M (2024) | Health: Magen David Adom (EUR 250K), ALS app, IssieBoard for disabilities | How to Apply: Contact CSR via LinkedIn; no formal process | Matching: 1:1 up to $750, $20/hr volunteer grants',
  tags = ARRAY['insurance_csr', 'MEDIUM_PRIORITY', 'tech_defense', 'health_partner']
WHERE id = '3595627f-1e15-4043-bf7c-e03e57c5e49f';

UPDATE master_contacts SET
  notes = 'PRIORITY: HIGH | Insurance Software | Azrieli Center, 26 Harokmim St, Holon | CSR: Yael Bar (Yael.Bar@sapiens.com) | CSR Focus: Community (Leket Israel, Pitchon Lev), youth STEM, DEI, climate | Health: Mental health programs; Leket Israel, Pitchon Lev, Alon & Ella Foundation | How to Apply: Contact Yael.Bar@sapiens.com',
  tags = ARRAY['insurance_csr', 'HIGH_PRIORITY', 'tech_defense']
WHERE id = 'c1c4ba75-0cae-43af-ac16-66f83e81e4eb';

UPDATE master_contacts SET
  notes = 'PRIORITY: MEDIUM | Renewable Energy | 1 HaMada St, Herzliya 4673335 | CSR: Gili Swary | Budget: ~$354K (2022); committed GE 0.1% annually | Health: Birkat Reut (special needs), No2Violence (women''s shelter) | How to Apply: Contact via general channels | Volunteering: 2,300+ hrs (2023); 1 paid volunteer day/year',
  tags = ARRAY['insurance_csr', 'MEDIUM_PRIORITY', 'tech_defense', 'renewable_energy']
WHERE id = '47d9974c-c985-4c42-8012-b74f7b1bd10d';

UPDATE master_contacts SET
  notes = 'PRIORITY: HIGH | Semiconductors | Ramat Gavriel Industrial Park, Migdal Haemek 2310502 | CSR: Noit Levy (noitle@towersemi.com) | CSR Focus: STEM education (GAIA, Lego League), environment, diversity, minority integration | Health: Health activities with community; tech for medical markets | How to Apply: Contact noitle@towersemi.com',
  tags = ARRAY['insurance_csr', 'HIGH_PRIORITY', 'tech_defense', 'semiconductors']
WHERE id = '0766c0a9-4f61-4d8b-8460-e789adf76cc0';

UPDATE master_contacts SET
  notes = 'PRIORITY: MEDIUM | Cybersecurity | 5 Arie Shenkar St, Herzliya 4672505 | CSR: Hannah Schemoul Kaizer | Budget: Refugee support est. $30K+/day (2023-24) | Health: Mental health sessions for refugees | How to Apply: Email donations@varonis.com or giving@varonis.com | Matching: 1:1 up to $100/employee/year | Volunteering: VTO after 6 months; student mentoring',
  tags = ARRAY['insurance_csr', 'MEDIUM_PRIORITY', 'tech_defense', 'cybersecurity']
WHERE id = 'b07ae668-c338-4090-b5ac-0f466e780dda';

UPDATE master_contacts SET
  notes = 'PRIORITY: MEDIUM | Online Marketplace | 8 Eliezer Kaplan St, Tel Aviv 6473409 | CSR: Shay Goldenberg (Colors Foundation) | Budget: $1.1M+ via Colors Foundation (2024) | Health: No specific health partnerships | How to Apply: Contact CSR via LinkedIn or support@fiverr.com | Volunteering: Up to 4 paid hrs/month',
  tags = ARRAY['insurance_csr', 'MEDIUM_PRIORITY', 'tech_defense']
WHERE id = '6d2f3432-3f28-4606-b940-d5db59528f8c';

UPDATE master_contacts SET
  notes = 'PRIORITY: LOW | AI/CX Software | 10 Zarhin St, Ra''anana 4310602 | CSR: Meital Shemer | Budget: ~$900K+ donations (2024 Community Month); 40K+ volunteer hours | Health: None identified | How to Apply: Contact via LinkedIn | Volunteering: Global Community Month (May) annually',
  tags = ARRAY['insurance_csr', 'LOW_PRIORITY', 'tech_defense', 'software']
WHERE id = '80f30f37-783d-4f80-aef6-965be6b5660c';
