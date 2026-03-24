export interface IntroLetter {
  id: string;
  title: string;
  audience: string;
  language: "EN" | "HE";
  badge: string;
  badgeColor: string;
  subject: string;
  body: string;
  sector?: string;
}

const signature = `Ben Harel
Founder and Chair
Walk of Life Foundation (R.A. 580‑767‑721)
Phone/WhatsApp: +972‑51‑558‑5368
Email: office@wol.org.il`;

const signatureShort = `Ben Harel
Founder and Chair, Walk of Life Foundation`;

export const letters: IntroLetter[] = [
  // ─── 1. GENERAL – ALL SECTORS ──────────────────────────────────
  {
    id: "wol-intro-eng-general-v1",
    title: "WOL_Intro_ENG_General_v1",
    audience: "All sectors – general outreach",
    language: "EN",
    badge: "General",
    badgeColor: "bg-blue-500 text-white",
    sector: "General",
    subject: "Partnering with {{ company.name }} to support terminally ill patients and families in Israel",
    body: `Dear {{ first.name }},

My name is Ben Harel, Founder and Chair of the Walk of Life Foundation (NPO 580‑767‑721) – an Israeli non‑profit that provides free non‑medical support for terminally ill adults (18+) and their families across Israel, in close coordination with hospitals and community professionals. I established the Foundation in May 2023 after years of serving on the Board of Directors of Clalit Health Services, Israel's largest HMO, and witnessing first‑hand the dire needs of many thousands of terminally ill patients and their families.

We work alongside hospitals, HMOs, hospices and local communities so that, in the final months of life, no one is left alone with bureaucracy, fear or daily tasks they can no longer manage.

Our teams and trained volunteers help with:

Practical at‑home assistance (meals, rides, errands, basic household support, respite for family caregivers).

Basic legal and financial planning guidance, in coordination with qualified professionals.

Emotional and spiritual support for patients and family members.

Guidance in navigating the healthcare and social services systems.

And, when possible, fulfillment of small but meaningful last wishes – always within Israeli law and our ethical code.

YOUR PARTNERSHIP MATTERS
{{ company.name }}'s commitment to {{ focus_area }} aligns closely with our mission. Your support would directly enable us to:

Expand wish‑fulfillment and non‑medical support programs for terminally ill patients and their families.

Increase the number of families we can accompany each year across all regions of Israel.

I would be happy to send you a short 1–2 page overview and schedule a brief Zoom call to explore if and how Walk of Life could fit within your community investment / CSR priorities.

With thanks and warm regards,
${signature}`
  },

  // ─── 2. BANKS / FINANCIAL INSTITUTIONS ─────────────────────────
  {
    id: "wol-intro-eng-banks-v1",
    title: "WOL_Intro_ENG_Banks_v1",
    audience: "Banks & financial institutions",
    language: "EN",
    badge: "Banks",
    badgeColor: "bg-emerald-600 text-white",
    sector: "Banks",
    subject: "A focused CSR partnership opportunity for {{ company.name }} in Israel",
    body: `Dear {{ first.name }},

My name is Ben Harel, Founder and Chair of the Walk of Life Foundation (NPO 580‑767‑721) – an Israeli non‑profit that provides free non‑medical support for terminally ill adults (18+) and their families across Israel, in close coordination with hospitals and community professionals. I established the Foundation in May 2023 after years of serving on the Board of Directors of Clalit Health Services, Israel's largest HMO, and seeing first‑hand how many patients and families reach the end of life without the practical and emotional support they need.

We work alongside hospitals, HMOs, hospices and local communities so that, in the final months of life, no one is left alone with bureaucracy, fear or daily tasks they can no longer manage.

Our teams and trained volunteers help with:

Practical at‑home assistance (meals, rides, errands, basic household support, respite for family caregivers).

Basic legal and financial planning guidance, in coordination with qualified professionals.

Emotional and spiritual support for patients and family members.

Guidance in navigating the healthcare and social services systems.

And, when possible, fulfillment of small but meaningful last wishes – always within Israeli law and our ethical code.

WHY A BANKING PARTNERSHIP MATTERS
As a leading financial institution, {{ company.name }} plays a central role in Israel's economy and invests significantly in communities, education and social resilience. Partnering with Walk of Life offers a focused, measurable CSR project: supporting terminally ill patients and their families in the last months of life, through practical assistance, emotional support and navigation of complex systems.

Together we could:

"Adopt" a specific region or community and ensure that no family there goes through end‑of‑life alone.

Combine community investment with employee volunteering in non‑clinical roles (logistics, administrative help, phone support and more).

Translate relatively modest funding into very concrete impact for families at their hardest moments.

I would be happy to share a brief 1–2 page overview and schedule a short Zoom call to explore a potential CSR / ESG partnership with {{ company.name }}.

With sincere thanks,
${signatureShort}`
  },

  // ─── 3. RETAIL GROUPS ──────────────────────────────────────────
  {
    id: "wol-intro-eng-retail-v1",
    title: "WOL_Intro_ENG_Retail_v1",
    audience: "Retail groups & chains",
    language: "EN",
    badge: "Retail",
    badgeColor: "bg-orange-500 text-white",
    sector: "Retail",
    subject: "Bringing {{ company.name }}'s community commitment into Israel's hardest moments",
    body: `Dear {{ first.name }},

My name is Ben Harel, Founder and Chair of the Walk of Life Foundation (NPO 580‑767‑721) – an Israeli non‑profit providing free non‑medical support for terminally ill adults (18+) and their families across Israel, in close coordination with hospitals and community professionals. I launched the Foundation in May 2023 after years on the Board of Clalit Health Services, seeing how many families face the end of life overwhelmed and alone.

We work alongside hospitals, HMOs, hospices and local communities so that, in the final months of life, no one is left alone with bureaucracy, fear or daily tasks they can no longer manage.

Our teams and trained volunteers help with:

Practical at‑home assistance (meals, rides, errands, basic household support, respite for family caregivers).

Basic legal and financial planning guidance, in coordination with qualified professionals.

Emotional and spiritual support for patients and family members.

Guidance in navigating the healthcare and social services systems.

Fulfillment of small but meaningful last wishes, always within Israeli law and our ethical code.

WHY YOUR RETAIL FOOTPRINT MATTERS
Retail groups like {{ company.name }} are present in the everyday lives of millions of Israelis. A partnership with Walk of Life allows you to extend that presence into the most difficult days in a family's life – when a parent or adult loved one is nearing the end of life and daily tasks become overwhelming.

Together we could:

Provide food, basic goods and practical help to families under extreme stress.

Connect your nationwide branches and employees to a high‑impact, humane community initiative.

Turn your brand's physical presence into visible solidarity with vulnerable families.

I would be happy to send a short overview and discuss how Walk of Life could align with {{ company.name }}'s community investment and retail‑based CSR programs.

Warm regards,
${signatureShort}`
  },

  // ─── 4. FOOD & BEVERAGE ────────────────────────────────────────
  {
    id: "wol-intro-eng-food-beverage-v1",
    title: "WOL_Intro_ENG_FoodBeverage_v1",
    audience: "Food & beverage companies",
    language: "EN",
    badge: "Food & Beverage",
    badgeColor: "bg-amber-600 text-white",
    sector: "Food & Beverage",
    subject: "Partnering with {{ company.name }} to support families facing end‑of‑life",
    body: `Dear {{ first.name }},

My name is Ben Harel, Founder and Chair of the Walk of Life Foundation (NPO 580‑767‑721), an Israeli non‑profit that provides free non‑medical support for terminally ill adults (18+) and their families throughout Israel. I founded Walk of Life in May 2023 after serving for years on the Board of Clalit Health Services and witnessing how many families reach the end of life exhausted, anxious and alone.

We work alongside hospitals, HMOs, hospices and local communities so that, in the final months of life, no one is left alone with bureaucracy, fear or daily tasks they can no longer manage.

Our teams and volunteers provide:

Practical at‑home support – meals, rides, errands, basic household help and respite for caregivers.

Basic legal and financial planning guidance with qualified professionals.

Emotional and spiritual support for patients and families.

Help in navigating the healthcare and social services systems.

Fulfillment of small but meaningful last wishes, always within the law and our ethical code.

WHY A FOOD COMPANY PARTNERSHIP MATTERS
Food companies like {{ company.name }} are naturally associated with nourishing families and contributing to community life. Through Walk of Life, your commitment to nourishment can reach homes where an adult family member is nearing the end of life – precisely when shopping, cooking and daily logistics become too much to handle.

Your support could:

Fund meals and basic supplies for families caring for a terminally ill loved one.

Mobilize employees for volunteering related to food, distribution and practical help.

Demonstrate, in a very concrete way, that {{ company.name }} stands with families at their most vulnerable moments.

I would be glad to send a short overview and schedule a brief Zoom call to explore a potential partnership.

With appreciation,
${signatureShort}`
  },

  // ─── 5. MANUFACTURING / INDUSTRY ───────────────────────────────
  {
    id: "wol-intro-eng-manufacturing-v1",
    title: "WOL_Intro_ENG_Manufacturing_v1",
    audience: "Manufacturing & industrial companies",
    language: "EN",
    badge: "Manufacturing",
    badgeColor: "bg-slate-600 text-white",
    sector: "Manufacturing",
    subject: "Turning {{ company.name }}'s corporate responsibility into visible human impact",
    body: `Dear {{ first.name }},

My name is Ben Harel, Founder and Chair of the Walk of Life Foundation (NPO 580‑767‑721), an Israeli non‑profit providing free non‑medical support to terminally ill adults (18+) and their families across Israel, in close coordination with hospitals and community professionals. I established the Foundation in May 2023 after years on the Board of Clalit Health Services and seeing many families struggle alone at the end of life.

We work alongside hospitals, HMOs, hospices and local communities so that, in the final months of life, no one is left alone with bureaucracy, fear or daily tasks they can no longer manage.

Our teams and trained volunteers provide:

Practical at‑home help: meals, rides, errands, basic household support, respite for caregivers.

Basic legal and financial planning guidance, with qualified professionals.

Emotional and spiritual support for patients and families.

Navigation of healthcare and social services systems.

Fulfillment of small but meaningful last wishes, within Israeli law and our ethical code.

WHY INDUSTRIAL LEADERSHIP MATTERS
Industrial companies like {{ company.name }} express responsibility through employment, safety and long‑term community engagement. Walk of Life translates those values into a deeply human project: ensuring that, even at the end of life, families are not left alone with paperwork, daily burdens and emotional distress.

A partnership could include:

"Adopting" a specific region or population to guarantee end‑of‑life support for families there.

Creating non‑clinical volunteer tracks for your employees (logistics, administration, home support).

Demonstrating that {{ company.name }}'s commitment to responsibility extends to the most vulnerable moments in people's lives.

I would be pleased to share a short overview and discuss how this could fit within your ESG / CSR strategy.

Best regards,
${signatureShort}`
  },

  // ─── 6. DEFENSE / SECURITY ─────────────────────────────────────
  {
    id: "wol-intro-eng-defense-v1",
    title: "WOL_Intro_ENG_Defense_v1",
    audience: "Defense & security industry",
    language: "EN",
    badge: "Defense",
    badgeColor: "bg-zinc-700 text-white",
    sector: "Defense",
    subject: "Completing {{ company.name }}'s security mission with a humane end‑of‑life initiative",
    body: `Dear {{ first.name }},

My name is Ben Harel, Founder and Chair of the Walk of Life Foundation (NPO 580‑767‑721), a non‑profit in Israel that provides free non‑medical support to terminally ill adults (18+) and their families nationwide. I created Walk of Life in May 2023 after years on the Board of Clalit Health Services, seeing how many families – including those of soldiers and terror victims – face end‑of‑life challenges without enough support.

We work alongside hospitals, HMOs, hospices and local communities so that, in the final months of life, no one is left alone with bureaucracy, fear or daily tasks they can no longer manage.

Our support includes:

Practical at‑home assistance (meals, rides, errands, household support, respite).

Basic legal and financial planning guidance with qualified professionals.

Emotional and spiritual support for patients and families.

Guidance in navigating healthcare and social services.

Fulfillment of small, meaningful last wishes, always within Israeli law and our ethical code.

WHY A DEFENSE SECTOR PARTNERSHIP MATTERS
Defense companies like {{ company.name }} carry a unique responsibility for Israel's national resilience. We meet citizens and families at their most vulnerable, including relatives of soldiers, terror victims and residents of frontline communities. Partnering with Walk of Life allows you to complete your security mission with a humanitarian dimension: ensuring that, at the end of life, patients and families receive guidance, dignity and full community support.

I would welcome the opportunity to send a concise overview and explore a possible partnership as part of your social responsibility and resilience initiatives.

With appreciation,
${signatureShort}`
  },

  // ─── 7. INSURANCE & PENSION ────────────────────────────────────
  {
    id: "wol-intro-eng-insurance-v1",
    title: "WOL_Intro_ENG_Insurance_v1",
    audience: "Insurance & pension groups",
    language: "EN",
    badge: "Insurance",
    badgeColor: "bg-indigo-600 text-white",
    sector: "Insurance & Pension",
    subject: "A high‑impact social investment for {{ company.name }} in Israel's most difficult moments",
    body: `Dear {{ first.name }},

My name is Ben Harel, Founder and Chair of the Walk of Life Foundation (NPO 580‑767‑721), an Israeli non‑profit that provides free non‑medical support for terminally ill adults (18+) and their families throughout Israel. I started Walk of Life in May 2023 after serving on the Board of Clalit Health Services and witnessing the intense financial and emotional pressure many families face in the final months of life.

We work alongside hospitals, HMOs, hospices and local communities so that, in the final months of life, no one is left alone with bureaucracy, fear or daily tasks they can no longer manage.

Our teams and volunteers offer:

Practical at‑home help (meals, rides, errands, household support, respite for caregivers).

Basic legal and financial planning guidance with qualified professionals.

Emotional and spiritual support for patients and families.

Assistance in navigating healthcare and social services systems.

Fulfillment of small, meaningful last wishes, within the law and our ethical code.

WHY INSURANCE & PENSION LEADERSHIP MATTERS
Insurance and pension groups like {{ company.name }} work every day to provide financial security and reduce social gaps. Walk of Life complements this mission at the most sensitive point: the final stage of life, when emotional stress and financial strain peak for families.

Your partnership could:

Fund structured end‑of‑life support for vulnerable policyholders and communities.

Demonstrate, in a very tangible way, {{ company.name }}'s commitment to protection and dignity "all the way to the end".

Offer meaningful volunteering and engagement opportunities for employees and agents.

I would be happy to share a short overview and schedule a brief Zoom call to explore a possible collaboration.

Best regards,
${signatureShort}`
  },

  // ─── 8. HIGH‑TECH / TECHNOLOGY ─────────────────────────────────
  {
    id: "wol-intro-eng-tech-v1",
    title: "WOL_Intro_ENG_Tech_v1",
    audience: "High‑tech & technology companies",
    language: "EN",
    badge: "Tech",
    badgeColor: "bg-violet-600 text-white",
    sector: "Tech",
    subject: "A deeply human impact opportunity for {{ company.name }}'s CSR and employees",
    body: `Dear {{ first.name }},

My name is Ben Harel, Founder and Chair of the Walk of Life Foundation (NPO 580‑767‑721), an Israeli non‑profit providing free non‑medical support for terminally ill adults (18+) and their families across Israel. I founded Walk of Life in May 2023 after years on the Board of Clalit Health Services, where I saw that even in a world of cutting‑edge medicine and technology, many families still face end‑of‑life alone and overwhelmed.

We work alongside hospitals, HMOs, hospices and local communities so that, in the final months of life, no one is left alone with bureaucracy, fear or daily tasks they can no longer manage.

Our services include:

Practical at‑home help: meals, rides, errands, household support and respite.

Basic legal and financial planning guidance with qualified professionals.

Emotional and spiritual support for patients and families.

Help navigating healthcare and social services.

Fulfillment of small but meaningful last wishes, always within Israeli law and our ethical code.

WHY THIS MATTERS FOR TECH COMPANIES
Leading technology companies, including {{ company.name }}, invest heavily in education, skills and inclusion as part of their CSR and ESG agendas. Walk of Life offers a complementary, profoundly human initiative: giving dignity and support to families in Israel at the end of life.

For your employees and alumni, this can also be a powerful learning and values‑based experience through non‑clinical volunteering tracks – logistics, technology support, translation, administration and more.

I would be glad to send a concise overview and discuss how Walk of Life could fit within {{ company.name }}'s impact and employee‑engagement programs.

Sincerely,
${signatureShort}`
  },

  // ─── 9. HMOs / HEALTH PROVIDERS ────────────────────────────────
  {
    id: "wol-intro-eng-hmo-v1",
    title: "WOL_Intro_ENG_HMO_v1",
    audience: "HMOs & health providers",
    language: "EN",
    badge: "HMO",
    badgeColor: "bg-teal-600 text-white",
    sector: "HMOs",
    subject: "Beyond medical care: partnering with {{ company.name }} to support patients and families at end‑of‑life",
    body: `Dear {{ first.name }},

My name is Ben Harel, Founder and Chair of the Walk of Life Foundation (NPO 580‑767‑721), an Israeli non‑profit that provides free non‑medical support for terminally ill adults (18+) and their families, in coordination with hospitals and community professionals. I initiated Walk of Life in May 2023 after years of serving on the Board of Clalit Health Services and seeing the gap between excellent clinical care and the daily realities families face at the end of life.

We work alongside hospitals, HMOs, hospices and local communities so that, in the final months of life, no one is left alone with bureaucracy, fear or daily tasks they can no longer manage.

Our teams and volunteers provide:

Practical at‑home assistance (meals, rides, errands, household support, respite).

Basic legal and financial planning guidance with qualified professionals.

Emotional and spiritual support for patients and families.

Guidance in navigating healthcare and social services systems.

Fulfillment of small, meaningful last wishes, always within the law and our ethical code.

WHY THIS PARTNERSHIP MATTERS FOR HMOs
As a leading HMO, {{ company.name }} is responsible for medical care and continuity of treatment for millions of insured members. Walk of Life focuses precisely where the medical system's mandate ends: helping families handle life, bureaucracy and emotional distress in the final months of life.

Our teams can:

Support your social workers and community staff with structured home‑ and community‑based accompaniment.

Provide non‑medical services that complement, rather than burden, clinical staff.

Help ensure that patients and families experience dignity and coordinated support beyond the hospital or clinic.

I would appreciate the opportunity to send a short overview and explore possible collaboration models.

With respect,
${signatureShort}`
  },

  // ─── 10. FAMILY OFFICES / WEALTH MANAGERS ──────────────────────
  {
    id: "wol-intro-eng-family-office-v1",
    title: "WOL_Intro_ENG_FamilyOffice_v1",
    audience: "Family offices & wealth managers",
    language: "EN",
    badge: "Family Office",
    badgeColor: "bg-rose-600 text-white",
    sector: "Family Office",
    subject: "A focused, high‑impact philanthropic opportunity in Israel for your families",
    body: `Dear {{ first.name }},

My name is Ben Harel, Founder and Chair of the Walk of Life Foundation (NPO 580‑767‑721), an Israeli non‑profit that provides free non‑medical support for terminally ill adults (18+) and their families across Israel. I founded Walk of Life in May 2023 after years on the Board of Clalit Health Services, witnessing how many families – including otherwise stable, middle‑class households – are pushed to the limit during the last months of life.

We work alongside hospitals, HMOs, hospices and local communities so that, in the final months of life, no one is left alone with bureaucracy, fear or daily tasks they can no longer manage.

Our teams and trained volunteers help with:

Practical at‑home assistance (meals, rides, errands, basic household support, respite).

Basic legal and financial planning guidance, in coordination with qualified professionals.

Emotional and spiritual support for patients and family members.

Guidance in navigating the healthcare and social services systems.

Fulfillment of small but meaningful last wishes, always within Israeli law and our ethical code.

WHY THIS MATTERS FOR YOUR FAMILIES
Many of the families you advise seek philanthropic opportunities in Israel that are both emotionally meaningful and strategically impactful. Walk of Life offers exactly that: a clear, high‑impact way to ensure that no family in Israel has to go through the final months of a loved one's life alone with bureaucracy, fear and unmet basic needs.

We provide:

Practical aid at home and around treatments.

Emotional and spiritual accompaniment.

Transparent reporting on the number of families served and stories of impact – a useful tool for you in conversations with client families.

I would be delighted to schedule a 20‑minute Zoom call to present Walk of Life as a potential philanthropic partner you can offer to families who care about Israel and end‑of‑life dignity.

Warm regards,
${signatureShort}`
  },

  // ─── 11. CHURCH / PRIVATE DONOR ────────────────────────────────
  {
    id: "wol-intro-eng-church-donor-v1",
    title: "WOL_Intro_ENG_Church_Donor_v1",
    audience: "Private donors & churches",
    language: "EN",
    badge: "Church / Donor",
    badgeColor: "bg-sky-600 text-white",
    sector: "Church / Donor",
    subject: "Helping terminally ill patients and families in Israel through Walk of Life",
    body: `Dear {{ first.name }},

My name is Ben Harel, Founder and Chair of the Walk of Life Foundation (NPO 580‑767‑721), an Israeli non‑profit providing free non‑medical support for terminally ill adults (18+) and their families across Israel, in close coordination with hospitals and community professionals.

I founded Walk of Life in May 2023 after serving for years on the Board of Clalit Health Services, Israel's largest HMO, and seeing how many families reach the final months of life exhausted, afraid, and without the practical and emotional support they need. Our mission is simple: to make sure that no one in Israel spends their last months alone with bureaucracy, fear, and daily tasks they can no longer manage.

Our teams and trained volunteers help with very practical, human needs:

At‑home assistance such as meals, rides, errands, and basic household support, giving tired family caregivers a short break.

Basic legal and financial planning guidance, in partnership with qualified professionals.

Emotional and spiritual support for patients and family members, in a way that respects each person's beliefs and background.

Guidance in navigating Israel's healthcare and social services systems, so that families can receive the rights and services they are entitled to.

And, when possible, fulfillment of small but meaningful last wishes – a visit to the sea, a family gathering, a simple experience that brings light into very dark days.

A GIFT WITH VERY TANGIBLE IMPACT
Because we focus on non‑medical support, even modest donations can make a real, visible difference for families. For example, your gift can help us:

Provide several weeks of practical help in the home for a family caring for a dying parent.

Arrange transportation so that a patient can safely reach essential treatments and visits.

Cover the costs of a small "last wish" that brings comfort and dignity to a patient at the end of life.

If you or your community have a heart for Israel and for vulnerable families, I would be honored to share a short 1–2 page overview and, if you wish, schedule a brief Zoom call to tell you more stories from the families we accompany and the impact your support can have.

With gratitude and warm regards,
${signature}`
  },

  // ─── 12. HNWI – INDIVIDUAL DONOR ───────────────────────────────
  {
    id: "wol-intro-eng-hnwi-v1",
    title: "WOL_Intro_ENG_HNWI_v1",
    audience: "High‑net‑worth individual donors",
    language: "EN",
    badge: "HNWI",
    badgeColor: "bg-yellow-600 text-white",
    sector: "Individual Donors",
    subject: "Partnering with you to support terminally ill patients and families in Israel",
    body: `Dear {{ first.name }},

My name is Ben Harel, Founder and Chair of the Walk of Life Foundation (NPO 580‑767‑721), an Israeli non‑profit providing free non‑medical support for terminally ill adults (18+) and their families across Israel. I founded Walk of Life after serving on the Board of Clalit Health Services, Israel's largest HMO, and seeing how many families reach the final months of life overwhelmed by fear, bureaucracy and daily tasks they can no longer manage.

Our teams and trained volunteers step in with practical and emotional help at home – meals, rides, errands, basic household support, guidance on rights and benefits, and when possible, fulfillment of small but meaningful last wishes. Because we focus on non‑medical needs, even one significant gift can underwrite full support for many families over a year.

If you have a heart for Israel and for people at their most vulnerable, I would be honored to share a brief 1–2 page overview and, if you wish, schedule a short Zoom conversation to explore how your philanthropy could ensure that no family in Israel has to face the end of life alone.

Warm regards,
${signatureShort}`
  },

  // ─── 13. CHURCH / CHRISTIAN COMMUNITY (SHORT) ──────────────────
  {
    id: "wol-intro-eng-church-v2",
    title: "WOL_Intro_ENG_Church_v2",
    audience: "Churches & Christian communities",
    language: "EN",
    badge: "Church",
    badgeColor: "bg-sky-600 text-white",
    sector: "Individual Donors",
    subject: "Helping terminally ill patients and families in Israel through your church",
    body: `Dear {{ first.name }},

My name is Ben Harel, Founder and Chair of the Walk of Life Foundation (NPO 580‑767‑721), an Israeli non‑profit that offers free non‑medical support to terminally ill adults (18+) and their families across Israel. We work alongside hospitals and hospices so that, in the final months of life, no one is left alone with fear, bureaucracy and daily burdens.

Our volunteers provide very practical help in the home, emotional and spiritual support that respects each person's beliefs, and, when possible, small last wishes that bring light into very dark days. A partnership with your church can quite literally mean that a family in Israel is not alone during the hardest weeks of their lives.

If this resonates with your heart for Israel, I would be grateful for the chance to send a short overview and, if helpful, speak briefly by Zoom with you or your missions / outreach team.

With gratitude,
${signatureShort}`
  },

  // ─── 13b. CATHOLIC CHURCH VARIANT (FULL) ────────────────────────
  {
    id: "wol-intro-eng-church-catholic-v1",
    title: "WOL_Intro_ENG_Church_Catholic_v1",
    audience: "Catholic parishes & dioceses",
    language: "EN",
    badge: "Catholic",
    badgeColor: "bg-amber-700 text-white",
    sector: "Individual Donors",
    subject: "Supporting vulnerable patients and families at the end of life in Israel",
    body: `Dear {{ first.name }},

My name is Ben Harel, Founder and Chair of the Walk of Life Foundation (NPO 580‑767‑721), an Israeli non‑profit providing free non‑medical support for terminally ill adults (18+) and their families across Israel, in close coordination with hospitals and community professionals.

I founded Walk of Life in May 2023 after many years of working within Israel's healthcare system and seeing how vulnerable families can be in the final months of life. In the spirit of Catholic teaching on human dignity and compassionate care at the end of life, our mission is to ensure that patients and families in Israel are accompanied with mercy, respect and practical support – not left alone with fear, bureaucracy and daily burdens.

Our teams and trained volunteers help with very practical, human needs:
-  At‑home assistance such as meals, rides, errands and basic household support, giving exhausted family caregivers a short respite.
-  Basic guidance around legal and financial planning, together with qualified professionals.
-  Emotional and spiritual support for patients and family members, offered with deep sensitivity to each person's faith and background.
-  Help navigating Israel's healthcare and social services systems so that families can receive the rights and services they are entitled to.
-  And, when possible, small but meaningful last wishes that bring light and consolation into very difficult days.

A modest gift from your parish or community can translate directly into weeks of accompaniment for families at the bedside of a dying loved one. If this aligns with your commitment to uphold human dignity and care for the most vulnerable, I would be grateful for the opportunity to send a brief 1–2 page overview and, if you wish, to speak for a few minutes over Zoom.

With gratitude and respect,
${signature}`
  },

  // ─── 13c. EVANGELICAL / PRO-ISRAEL VARIANT (FULL) ──────────────
  {
    id: "wol-intro-eng-church-evangelical-v1",
    title: "WOL_Intro_ENG_Church_Evangelical_v1",
    audience: "Evangelical & pro-Israel churches",
    language: "EN",
    badge: "Evangelical",
    badgeColor: "bg-green-700 text-white",
    sector: "Individual Donors",
    subject: "A practical way for your church to bless Israel's most vulnerable families",
    body: `Dear {{ first.name }},

My name is Ben Harel, Founder and Chair of the Walk of Life Foundation (NPO 580‑767‑721), an Israeli non‑profit providing free non‑medical support for terminally ill adults (18+) and their families across Israel, in close partnership with hospitals and community professionals.

I founded Walk of Life in May 2023 after serving on the Board of Israel's largest HMO and witnessing how many families face the end of life alone and overwhelmed. For Christians who love Israel and her people, Walk of Life offers a very practical way to "bless Israel" – by standing with terminally ill patients and their families in their most difficult moments, with compassion, dignity and hands‑on support.

Our teams and trained volunteers step into the gap with:
-  Practical help at home – meals, rides, errands and basic household support, giving family caregivers a much‑needed break.
-  Basic guidance around legal and financial issues, together with qualified professionals.
-  Emotional and spiritual support for patients and family members, offered with sensitivity and respect.
-  Help navigating Israel's healthcare and social service systems.
-  And, whenever possible, small but meaningful last wishes that bring light and hope into very dark days.

Your church's support can directly underwrite care for specific families in Israel – ensuring they are not left alone in the final months of life. I would be honored to send you a short 1–2 page overview and, if helpful, join a brief Zoom call with you and your missions / Israel team to share more stories and practical options for partnership.

With gratitude and warm regards,
${signature}`
  },

  // ─── 14. SYNAGOGUE / JEWISH COMMUNITY ──────────────────────────
  {
    id: "wol-intro-eng-synagogue-v1",
    title: "WOL_Intro_ENG_Synagogue_v1",
    audience: "Jewish synagogues & communities",
    language: "EN",
    badge: "Synagogue",
    badgeColor: "bg-blue-700 text-white",
    sector: "Individual Donors",
    subject: "A meaningful way for your community to support Israel's most vulnerable families",
    body: `Dear {{ first.name }},

My name is Ben Harel, Founder and Chair of the Walk of Life Foundation (NPO 580‑767‑721), an Israeli non‑profit dedicated to free non‑medical support for terminally ill adults (18+) and their families throughout Israel. We work hand‑in‑hand with hospitals, HMOs and hospices so that, at the end of life, families receive kavod, chesed and very practical help – not only medical care.

Our volunteers assist with meals, rides, errands, household support, help with rights and benefits, emotional and spiritual accompaniment, and small but deeply meaningful last wishes. For a diaspora community that cares about Am Yisrael, this is a direct way to stand with some of Israel's most vulnerable families in their hardest moments.

I would be honored to send a short 1–2 page overview that you can share with your rabbi or tzedakah committee, and to join a brief Zoom call if you would like to hear specific stories and impact from the field.

B'vracha,
${signatureShort}`
  },

  // ─── 15. FAMILY FOUNDATION / FAMILY OFFICE (SHORT) ─────────────
  {
    id: "wol-intro-eng-family-foundation-v1",
    title: "WOL_Intro_ENG_FamilyFoundation_v1",
    audience: "Family foundations & family offices",
    language: "EN",
    badge: "Family Foundation",
    badgeColor: "bg-rose-600 text-white",
    sector: "Individual Donors",
    subject: "A focused, high‑impact giving opportunity in Israel for your family",
    body: `Dear {{ first.name }},

My name is Ben Harel, Founder and Chair of the Walk of Life Foundation (NPO 580‑767‑721), an Israeli non‑profit that provides free non‑medical support for terminally ill adults (18+) and their families across Israel. I launched Walk of Life after years on the Board of Clalit Health Services, seeing how even otherwise stable families are pushed to the limit during the final months of life.

We focus on practical aid at home, navigation of systems and emotional–spiritual support, as well as small last wishes that restore dignity and connection. This makes our model highly leverageable: a defined annual commitment from a family foundation can be directly tied to the number of families fully accompanied, with transparent reporting and stories you can share with the next generation.

If your family is seeking a clear, values‑aligned way to support vulnerable people in Israel, I would be delighted to send a concise overview and discuss possible partnership structures (such as "adopting" a region or funding a set number of families per year).

With warm regards,
${signatureShort}`
  },
];

// Group letters by sector for organized display
export const letterSectors = Array.from(new Set(letters.map(l => l.sector || "General")));
