
-- Enrich existing CSR contacts with detailed strategic intelligence
-- AIG Israel
UPDATE public.master_contacts SET notes = 'PRIORITY: HIGH | 25 HaSivim St, Kiryat Matalon, Petah Tikva 49100 | CSR Focus: National/social resilience, war victims rehabilitation, women''s status promotion | 2025: Lone soldiers, Nova, Eden assoc., 1100+ volunteer hrs Q1; Friends of Sheba, NATAL, Kanfei Dror | Health: Friends of Sheba (hospital visits), NATAL (trauma); no palliative specific | How to Apply: Contact via service@aig.co.il or 03-9272300', tags = ARRAY['HIGH_PRIORITY', 'insurance_csr', 'banking_finance'] WHERE id = '2832b1cc-bf1d-4786-a914-3077534141f4';

-- Altshuler Shaham
UPDATE public.master_contacts SET notes = 'PRIORITY: HIGH | 19A Habarzel St., Ramat Hachayal, Tel Aviv 6971026 | CSR Focus: Children/teens, education, sports, environmental responsibility; AS Factor volunteering program | Budget: NIS 5.4M (2020); annual steering committee approval | Health: NATAL (emotional support for trauma/PTSD, 2020); no palliative care | How to Apply: Submit donation request via Hebrew form on Social Responsibility page at as-invest.co.il', tags = ARRAY['HIGH_PRIORITY', 'insurance_csr', 'banking_finance'] WHERE id = 'eeb16129-5efb-4911-a835-6cb0c07b5d32';

-- Bank Hapoalim
UPDATE public.master_contacts SET notes = 'PRIORITY: HIGH | 50 Rothschild Blvd, Tel Aviv 6688314. Alt: gilad.bloch@poalim.co.il | CSR Focus: ESG - green financing NIS 37B by 2030, financial education, accessibility, periphery employment | Budget: NIS 51.4M (2024 bank); NIS 127.4M (group) | Health: Therapeutic centers for 10K children (Hibuki), resilience centers, NIS 10M injured soldiers rehab; no palliative specific | How to Apply: Submit form + docs (tax exempt, registrar approval, budgets, Midot rating) to Poalim Community Foundation, HaNegev 11, Tel Aviv', tags = ARRAY['HIGH_PRIORITY', 'insurance_csr', 'banking_finance'] WHERE id = '707a1da7-843b-40d0-a6cf-a8872235cabd';

-- Bank Leumi
UPDATE public.master_contacts SET notes = 'PRIORITY: HIGH | 34 Yehuda Halevi Street, Tel Aviv 6513606. Alt: Kfir.Mizrachi@BankLeumi.co.il | CSR Focus: Community support (education, vulnerable populations, war-affected groups), employee volunteering, social procurement | Budget: NIS 80M (2024 community investment); NIS 52M+ (2023) | Health: General hospital/rescue org donations during wars; no palliative specific | How to Apply: Decisions by internal bank committee; contact CSR team (Hadar Manor or Kfir Mizrachi); Leumi Social Foundation for education/youth', tags = ARRAY['HIGH_PRIORITY', 'insurance_csr', 'banking_finance'] WHERE id = '417563b5-a267-42a6-a460-ce1363c76475';

-- Bank Massad
UPDATE public.master_contacts SET notes = 'PRIORITY: LOW | 12 Abba Hillel St, Ramat Gan | CSR Focus: Teacher empowerment/tech tools, special education, at-risk children, financial education, ADHD awareness | Budget: N/A | Health: Education-focused only | How to Apply: No formal process; contact *2448 or pniyot@bankmassad.co.il', tags = ARRAY['LOW_PRIORITY', 'insurance_csr', 'banking_finance'] WHERE email_primary = 'pniyot@bankmassad.co.il' AND category = 'insurance_csr';

-- Bank of Jerusalem
UPDATE public.master_contacts SET notes = 'PRIORITY: MEDIUM | 2 Herbert Samuel St, P.O. Box 2255, Jerusalem 91022 | CSR Focus: ESG - financial inclusion (Arab/Haredi sectors), volunteering +150%, donations to children/youth/weak populations/Holocaust survivors, war support | Budget: ~ILS 1.1M (2023, +50% vs 2022); est. ILS 1.96M (2024) | Health: N/A | How to Apply: Email Mazkirut_bank2@bankjerusalem.co.il', tags = ARRAY['MEDIUM_PRIORITY', 'insurance_csr', 'banking_finance'] WHERE id = '51c80e83-aff0-44ad-88f6-c155229b2282';

-- Clal Insurance
UPDATE public.master_contacts SET notes = 'PRIORITY: HIGH | 36 Raul Wallenberg St, Tel Aviv. ESG Manager email | CSR Focus: ESG, community resilience (Clal Resilience Center), employee volunteering, special needs children/youth/health | Budget: Est. ILS 4-5M annual (ILS 9M for 2023-2024); ILS 10M war relief fund | Health: Israel Cancer Association, Ezer Mizion (bone marrow), Michal Sela Forum, Haverim L''Refuah, Matnat Chaim (organ donation); no palliative specific | How to Apply: Contact yaelyeh@clal-ins.co.il; donations committee meets twice/quarter', tags = ARRAY['HIGH_PRIORITY', 'insurance_csr', 'banking_finance'] WHERE id = '71a5a34e-9a56-48c8-8717-dac9298a6ec3';

-- FIBI
UPDATE public.master_contacts SET notes = 'PRIORITY: HIGH | 42 Rothschild Blvd, Tel Aviv-Jaffa 6688310. Alt: support@fibi.co.il, mazkir@fibimail.co.il | CSR Focus: ESG integration, community involvement/volunteerism, financial education, support for defense/peripheral communities | Budget: 2024 war donations NIS 9.2M; past NIS 0.78M social/medical (2019) | Health: Past hospital/medical center donations; no ongoing palliative partnerships | How to Apply: Email ESG@fibi.co.il for CSR/ESG inquiries & partnership/donation requests', tags = ARRAY['HIGH_PRIORITY', 'insurance_csr', 'banking_finance'] WHERE id = '30662a4c-a098-4bf5-92d6-d7392a37c548';

-- Harel Insurance
UPDATE public.master_contacts SET notes = 'PRIORITY: HIGH | 3 Abba Hillel Street, Ramat Gan 5252202 | CSR Focus: Community involvement, environmental sustainability, ethical governance, social organizations | Budget: ~14M ILS (2024, ~1.2% of profits); 15.5M (2023); Maala Platinum+ | Health: Group health insurance; no palliative specific | How to Apply: Contact via CSR page or general channels', tags = ARRAY['HIGH_PRIORITY', 'insurance_csr', 'banking_finance'] WHERE id = 'd808b285-42b1-46b7-b807-45e983d7d550';

-- IBI Investment House
UPDATE public.master_contacts SET notes = 'PRIORITY: HIGH | 9 Ahad Haam Street, Shalom Tower, Tel Aviv 6129109. Alt: info@ibi.co.il | CSR Focus: Education, social services/welfare (37.7%), women empowerment ("Invest in Yourself" 30k+ women), at-risk children/youth, disabilities, health | Budget: ₪1.823M (2024, ~0.61% profit); trend up from ₪1M (2022), ₪1.5M (2023) | Health: Minor focus within social services/welfare; no palliative specific | How to Apply: Submit online form via CSR page; reviewed quarterly by Donations Committee', tags = ARRAY['HIGH_PRIORITY', 'insurance_csr', 'banking_finance'] WHERE id = '2a668153-2251-4258-90ad-8975b258695c';

-- Isracard
UPDATE public.master_contacts SET notes = 'PRIORITY: LOW | Isracard House, 12 Bar Kokhba St, Bnei Brak. Alt: IBINL@isracard.co.il | CSR Focus: Community investment/volunteering ("Family of Good Deeds"), youth/education, women''s empowerment, Holocaust survivors, accessibility | Health: Long-running partnership with "Gadolim MehaChaim" (children with cancer); fundraiser day + volunteering | How to Apply: No formal public process; contact SVP HR (mshalgi@isracard.co.il) or general channels', tags = ARRAY['LOW_PRIORITY', 'insurance_csr', 'banking_finance'] WHERE id = 'bf2622aa-69bb-4091-9979-f8f9ce69d3e5';

-- Israel Discount Bank
UPDATE public.master_contacts SET notes = 'PRIORITY: MEDIUM | 27 Yehuda HaLevi Street, Tel Aviv 6513607. Also: Haggai Kohener (CSR), Michal Arlosoroff (ESG Board). Alt: welcome@dbank.co.il | CSR Focus: Social mobility in periphery via education/employment; at-risk youth; LeMa''an volunteering; green future; Israeli art | Budget: ~NIS 51.2M (group community investment, 2024 incl. NIS 10M education); Keren Or NIS 50M for war-affected youth | Health: N/A | How to Apply: Contact customer service (03-9439008) or general inquiries', tags = ARRAY['MEDIUM_PRIORITY', 'insurance_csr', 'banking_finance'] WHERE id = '3a9d108c-dfef-467f-9f6f-dd1430fdae18';

-- Max IT Finance
UPDATE public.master_contacts SET notes = 'PRIORITY: HIGH | 9 Ben Gurion Blvd, Bnei Brak | CSR Focus: Economic independence, diversity/inclusion, community partnerships (City in Change, Children at Risk), employee volunteering, Round Up for Good | Health: Donated to NATAL, ERAN during war; no palliative specific | How to Apply: Email kehillamax@max.co.il with donation request for economic independence projects; reviewed by Donations Committee', tags = ARRAY['HIGH_PRIORITY', 'insurance_csr', 'banking_finance'] WHERE id = '09964032-295e-4eb7-bcaf-45f354280608';

-- Meitav Investment House
UPDATE public.master_contacts SET notes = 'PRIORITY: HIGH | Champion Tower, 30 Derech Sheshet HaYamim, Bnei Brak 5120261. Also: Liat.Asraf@meitav.co.il | CSR Focus: Ethics, responsible investments, human capital, diversity/inclusion, environmental activities, financial literacy (UN SDGs 4,8,9,10,13) | Budget: ₪3M (2023, up 50%); ₪3.4B ESG/social investments | Health: 4% of donations to health orgs (2023); no palliative specific | How to Apply: Contact ESG leads or donations committee; annual review process', tags = ARRAY['HIGH_PRIORITY', 'insurance_csr', 'banking_finance'] WHERE id = '7c948042-8eb0-407b-82cf-2c4cd94475cd';

-- Menora Mivtachim (Bar Zanescu record)
UPDATE public.master_contacts SET notes = 'PRIORITY: MEDIUM | 23 Jabotinsky St, Ramat Gan. WhatsApp: 054-7108187 | CSR Focus: ESG in investments, DEI, employee welfare, governance | Budget: N/A | Health: Health insurance products; no palliative specific | How to Apply: Contact CSR manager or service center *2000*2000', tags = ARRAY['MEDIUM_PRIORITY', 'insurance_csr', 'banking_finance'] WHERE id = '8de0aa8d-0ad8-4041-b63b-6e2d013d5f9b';

-- Migdal Insurance
UPDATE public.master_contacts SET notes = 'PRIORITY: HIGH | 4 Efal St., Petah Tikva 4951104. Alt: mokedbi@migdal.co.il | CSR Focus: Elderly wellbeing (physical health/nutrition, psychological companionship, financial rights/employment); NPO infrastructure; Petah Tikva/Jerusalem/Haifa communities | Budget: NIS 8M (annual since 2015); Maala Platinum+ 2024 | Health: Elderly-focused: Assoc. for Oral Health, Friends for Health (medication), Milbat (fall prevention), JDC-ESHEL (exercise); no palliative specific | How to Apply: Email community@migdal.co.il or call 076-8865457; reviewed quarterly by Donation Committee', tags = ARRAY['HIGH_PRIORITY', 'insurance_csr', 'banking_finance'] WHERE id = 'a28534a2-d16b-48ec-b562-86e65f876261';

-- Mizrahi Tefahot Bank
UPDATE public.master_contacts SET notes = 'PRIORITY: MEDIUM | 7 Jabotinsky St, Ramat Gan 5252007. Alt: pzibur@umtb.co.il | CSR Focus: Acceptance of other (disabilities), equal opportunities (periphery, education), mutual responsibility; financial inclusion | Budget: ₪52.3M (2024 community investment, up 28%); ₪9.96B social loans | Health: Partnership with "Haverim L''Refuah" (medication donations >₪8M value); war wounded support ("Chozrim LeChayim" 150+ aided) | How to Apply: Email kehila@umtb.co.il with details; requires §46 tax-exempt status, management cert, specific purpose; reviewed by Donations Committee', tags = ARRAY['MEDIUM_PRIORITY', 'insurance_csr', 'banking_finance'] WHERE id = 'f20c85a6-c727-46aa-a079-36392eceb7b7';

-- More Investment House
UPDATE public.master_contacts SET notes = 'PRIORITY: HIGH | David Ben Gurion 2, Ramat Gan 5257334 | CSR Focus: Handled by committee including managers and employees | Budget: N/A | How to Apply: Contact info@moreinvest.co.il or *4544', tags = ARRAY['HIGH_PRIORITY', 'insurance_csr', 'banking_finance'] WHERE id = '7d9dda0b-e8f9-42e0-8cdb-afd5df254589';

-- Psagot Investment House
UPDATE public.master_contacts SET notes = 'PRIORITY: LOW | 3 Rothschild Blvd., Tel Aviv 6688106. Alt: Trade@psagot.co.il | CSR Focus: ESG integration, environmental reporting, responsible investing, carbon footprint reduction, community involvement | Budget: N/A | Health: N/A | How to Apply: Contact Compliance officer (Yigal.avraham@psagot.co.il); no formal application process', tags = ARRAY['LOW_PRIORITY', 'insurance_csr', 'banking_finance'] WHERE id = '8832921e-9982-47ee-b007-0390be44018a';

-- Union Bank (merged Mizrahi-Tefahot)
UPDATE public.master_contacts SET notes = 'PRIORITY: HIGH | 7 Jabotinsky St, Ramat Gan. Merged into Mizrahi-Tefahot 2022 | CSR Focus: Environment (green financing), Social (community aid, education, diversity, war support), Governance | Budget: 52.3M ILS (2024 community investment, up 28%), 624M ILS war relief | Health: War-wounded rehab (Chozrim LeChayim), Breath of Life donations; no palliative specific | How to Apply: Email kehila@umtb.co.il; requires §46 tax-exempt, management cert; reviewed by Donations Committee', tags = ARRAY['HIGH_PRIORITY', 'insurance_csr', 'banking_finance'] WHERE id = 'c7bce1f7-6385-4abc-bca9-c7341f0c9b16';

-- Bank Yahav
UPDATE public.master_contacts SET notes = 'PRIORITY: HIGH | Beit Yahav, Yirmiyahu 80, Jerusalem 9134301 | CSR Focus: Community involvement (at-risk youth, disabled persons), employee welfare, environmental protection, customer welfare | Budget: 2.8M ILS (2024 donations, ~$750K) | Health: Health fund partnerships (Clalit, Meuhedet, Maccabi) for employee consultations; WELL-certified buildings; no palliative | How to Apply: Contact 02-5009911 or *2616, Yahav Talk service; no dedicated application form', tags = ARRAY['HIGH_PRIORITY', 'insurance_csr', 'banking_finance'] WHERE id = '2a331442-0ddb-483c-9cc9-7e98fe280fd3';

-- The Phoenix (Bar Zanescu duplicate - update CSR Contact record)
UPDATE public.master_contacts SET notes = 'PRIORITY: MEDIUM | HaPhoenix 2, P.O. Box 18, Rishon LeZion 7510001 | CSR Focus: Education in periphery, revival for Israel, art/culture. VC model for startup nonprofits with 3+ years support | Budget: Target 0.8%-1% of profit; 2024: ~11M ILS | Health: Included in 2024 health resilience donations; no specific orgs named | How to Apply: Email community@fnx.co.il with: registered nonprofit approval, §46 public institution, bank account proof, project description. Criteria: defined purpose, non-political, no prior Phoenix support that year', tags = ARRAY['MEDIUM_PRIORITY', 'insurance_csr', 'banking_finance'] WHERE id = '3f72b464-a2e3-4b03-91d8-31d41e041994';

-- Cal (check if exists)
-- Mercantile Discount Bank (check if exists)
