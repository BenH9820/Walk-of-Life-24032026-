import { Heart, Target, Eye, Users, Award, FileText, BarChart, Sparkles, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import { useEffect, useState } from 'react';
import logoHebrew from '@/assets/logo-main.png';
import logoEnglish from '@/assets/logo-english.png';
import logoIcon from '@/assets/logo-icon.png';
import benHarelPhoto from '@/assets/ben-harel.jpg';
import hadarRonPhoto from '@/assets/hadar-ron.png';
import leahGorenPhoto from '@/assets/leah-goren-color.png';
import shaharRachimPhoto from '@/assets/shahar-rachim.png';
import galGoldhaberPhoto from '@/assets/gal-goldhaber.png';

import aviMaronPhoto from '@/assets/avi-maron.jpg';

import davidHausnerPhoto from '@/assets/david-hausner.webp';

import ofirMorgPhoto from '@/assets/ofir-morg.png';
import talHarelPhoto from '@/assets/tal-harel-new.jpg';
import carlosGruzmanPhoto from '@/assets/carlos-gruzman.png';
import sharonaArielPhoto from '@/assets/sharona-ariel.png';
import roniTzabarPhoto from '@/assets/roni-tzabar.png';
import daphnaGrossmanPhoto from '@/assets/daphna-grossman.png';
import jackyReznikPhoto from '@/assets/jacky-reznik.png';
import michalGindiPhoto from '@/assets/michal-gindi.png';
import samTianoPhoto from '@/assets/sam-tiano.png';
import yaakovBachnerPhoto from '@/assets/yaakov-bachner.png';
import aviNissim from '@/assets/avi-nissim.jpg';
import veredIsraelovitz from '@/assets/vered-israelovitz.jpg';
import carmitHarel from '@/assets/carmit-harel.png';
import richardFriedlandPhoto from '@/assets/richard-friedland.png';
import erezKohnPhoto from '@/assets/erez-kohn.png';
import michalChomskyPhoto from '@/assets/michal-chomsky.png';

interface TransparencyDocument {
  id: string;
  name: string;
  description: string;
  file_url: string | null;
  display_order: number;
}

export default function About() {
  const { t, language } = useLanguage();
  const [documents, setDocuments] = useState<TransparencyDocument[]>([]);

  useEffect(() => {
    const fetchDocuments = async () => {
      const { data } = await supabase
        .from('transparency_documents')
        .select('*')
        .order('display_order', { ascending: true });
      
      if (data) {
        setDocuments(data);
      }
    };
    
    fetchDocuments();
  }, []);

  const content = {
    en: {
      title: 'About Walk of Life Foundation',
      subtitle: 'Supporting Palliative Care in Israel',
      tabs: {
        overview: 'Overview',
        management: 'Management',
        advisory: 'Advisory Committee',
        activities: 'Activities',
        uniqueness: 'Our Uniqueness',
        transparency: 'Transparency',
        evaluation: 'Measurement & Evaluation',
      },
      mission: 'Our Mission',
      missionText:
        'Supporting terminally ill adults and their families through their difficult journey - with compassion, dignity, and love, regardless of religion, sector, or gender.',
      vision: 'Our Vision',
      visionText: [
        'To address the social, emotional, and practical needs of terminally ill adults and their families affected by illness or loss - regardless of religion, gender, or sector, at no cost',
        'To promote awareness of end-of-life patient needs and especially the possibility of palliative care',
        'To fulfill a patient\'s and family\'s last dream',
      ],
      goals: 'Our Goals',
      goalsText: [
        'To provide support and accompaniment to terminally ill adults and their families (practical, emotional, spiritual, and legal)',
        'To raise awareness of palliative care among the general public',
        'To provide patients and families with advice and guidance on all aspects of palliative care',
        'To provide practical assistance to patients and families in regular daily tasks',
        'To assist terminally ill patients in end-of-life planning',
        'To fulfill a patient\'s last dream',
        'To improve the daily lives of bedridden patients using innovative activities and advanced technology',
      ],
      values: 'Our Values',
      valuesList: [
        { title: 'Equality and Acceptance', text: 'Treating every person equally and respecting their uniqueness' },
        { title: 'Compassion, Sensitivity, and Understanding', text: 'Responding with compassion and sensitivity to patient and family needs' },
        { title: 'Dignity and Love', text: 'Maintaining human dignity and treating with love at every stage' },
        { title: 'Openness and Tolerance', text: 'Open to diversity and tolerant of all lifestyles' },
        { title: 'Cooperation and Reciprocity', text: 'Acting in cooperation and reciprocity with all parties' },
        { title: 'Transparency and Professionalism', text: 'Operating with full transparency and high professional standards' },
      ],
      management: {
        title: 'Foundation Management',
        description: 'Our dedicated management team leads the organization with professionalism and commitment',
        members: [
          { name: 'Benjamin (Ben) Harel', role: 'Founder, Chairman & CEO', bio: 'Founder of Walk of Life Foundation and Circle of Life™. Extensive experience as founding partner and managing director of Delta Ventures venture capital fund with notable exits. Founded Interlogic (1981), acquired by Konami, and served as President and CEO of Konami USA. Board member at leading organizations including Avgol, General Health Services, and Global Technology Holdings. Holds MBA, MA in Political Science and Cyber from Reichman University, and certificate in Palliative Care. | benh@wol.org.il' },
          { name: 'Dr. Hadar Reznikov Ron', role: 'Board Member', bio: 'MD, LLB. Specialist in medicine and law, founding partner and CEO of ISRAEL HEALTHCARE VENTURES (IHCV), a leading life sciences investment fund. Extensive experience in management, investments, M&A, and business development. Active chairman and director roles in global private and public companies. Implementation of technological innovation including IT, cybersecurity, and AI | office@wol.org.il' },
          { name: 'Leah Karmel Goren, PhD', role: 'Board Member', bio: 'Doctorate in Genomics and Breeding from Hebrew University and director training certificate from IDC Herzliya. Founder and owner of investment banking and business development consulting firm. Former managing partner at Headquarter The. Founding partner and Deputy CEO at Aquat Energy and director at Energine Technologies. Extensive experience as external director and member of audit, financial statements, and compensation committees | office@wol.org.il' },
          { name: 'Shahar Rachim, CPA', role: 'Board Member', bio: 'Global CEO with 25+ years experience leading public and multinational companies. Managed businesses with $1.5+ billion annual revenue, led M&A and large-scale investment programs. Specializes in aligning business strategy with organizational culture and building excellent teams. Expert in corporate governance, regulation, and public markets. Completing MA in Philosophy | office@wol.org.il' },
          { name: 'Dr. Gal Goldhaber', role: 'Board Member', bio: 'Specialist physician in geriatrics and palliative medicine. Tel Aviv University medical graduate with geriatrics specialization at Meir Medical Center. Comprehensive training in palliative care from Ministry of Health. Experience treating home patients with life-threatening illnesses, advanced dementia, heart failure, and oncological diseases. Instructor in medical education at Tel Aviv University in patient communication and medical ethics. Palliative medicine specialist at Sheba Medical Center | office@wol.org.il' },
          { name: 'Alit Man-Biton, CPA', role: 'Board Member', bio: 'Senior executive with extensive experience in pharma and diagnostics. Holds LLM, BA in Economics and Business Administration, and CPA. Managed Teva Israel Finance Department. Served as OTC unit manager and strategic business development at Teva Israel. Former CEO of Novamed | office@wol.org.il' },
          { name: 'Avi Maron', role: 'Board Member', bio: 'Project manager and certified Salesforce implementer with 30+ years experience in management, design, and technological innovation. Led international projects at Giorgio Armani and Il Prisma during 20 years in Milan, Italy. Develops smart management systems and Salesforce solutions that streamline processes and strengthen organizational connections | office@wol.org.il' },
          { name: 'Elizabeth (Eli) Aloni', role: 'Board Member', bio: 'Served as head of English Department at Ruppin Academic Center, established and chaired the Economy and Employment Division at National Na\'amat, member of official Israeli delegation to UN Commission on Status of Women, headed Management Training Department of global telecommunications company Amdocs abroad, managed all Jewish education in small city in Minnesota, social and political activist (on Knesset list) for many years. Member of dozens of boards and managements. Established the Dror Amari Aloni Health Information Research Center at Ruppin Academic Center. Born in USA, member of Moshav Beit Herut | office@wol.org.il' },
          { name: 'Erez Kohn', role: 'Board Member', bio: 'Senior executive with extensive global, cross-industry experience in strategy, marketing and business development, with a strong track record of leading teams to outstanding results. CEO and Co-Founder of GIT Therapeutics, former Managing Director of Teva Medical Ltd., board member at Anzu.io, and has served as consultant and fellow at Tel Aviv University\'s Eli Horvitz Institute for Strategic Management | office@wol.org.il' },
        ],
      },
      advisory: {
        title: 'Advisory Committee',
        description: 'Team of experts with extensive experience in medicine and palliative care',
        members: [
          { name: 'Social Worker Sharona Ariel', role: 'Volunteer Unit Manager and Urban Health Promoter', bio: 'Volunteer unit manager and urban health promoter at Gani Tikva Municipality Welfare Department' },
          { name: 'Michal Chomsky', role: 'Advisory Board Member', bio: 'Served as Director of Corporate Relations Israel at Teva Pharmaceutical, leading government relations, social investment and philanthropic activities, and partnerships. Previously served as Chief of Staff and Senior Advisor to the Ministers of Welfare and Social Security, Tourism, and Construction and Housing. Michal served as a parliamentary advisor in the Knesset, and began her career in law. She brings extensive management experience at the intersection of the business, public, and social sectors.' },
          { name: 'Dr. Carlos Gruzman', role: 'Hospital Director (Retired)', bio: 'Former director of Kaplan, Herzfeld, and Sharon hospitals' },
          { name: 'Dr. David Hausner', role: 'Supportive Care Unit Director', bio: 'Director of Supportive Care Unit at Sheba Medical Center. Specialized in palliative medicine from Canada and medical oncology. MBA in health systems management. Board member of Israeli Palliative Medicine Association' },
          { name: 'Dr. Tal Harel', role: 'Specialist in Adult and Pediatric Pain Medicine', bio: 'Specialist in pediatrics and pain medicine. Director of pediatric pain clinic and chronic pain rehabilitation clinic at Sheba Medical Center. Senior specialist in pain management department. Fellowship in intensive pediatric pain management at Boston Children\'s Hospital and Harvard University. Academic director in pain medicine. Volunteer at Lemaan and Walk of Life. Member of IASP, ISPP, Israeli Pain Association, and INS' },
          { name: 'Dr. Ofir Morg', role: 'Specialist in Oncology and Pain Medicine', bio: 'Specialist in oncology and pain medicine. Physician at oncology department, symptom management and supportive care clinic, and pain clinic at Sheba Hospital. Private practice at Ofek Medical Kiryat Ono. Member of Israeli Pain Association, IASP, Israeli Clinical Oncology Association, and MASCC' },
          { name: 'Dr. Roni Tzabar', role: 'Founder and Medical Director of Tzabar Medicine', bio: 'Founded Tzabar Medicine – Israel\'s largest home hospitalization network in 2005. Studied medicine at Ben-Gurion University, specialized in family medicine and palliative medicine, and earned MBA from INSEAD. Former director of MA program in health systems management at Tel Aviv University. Provides consultation and guidance in palliative medicine to Ministry of Economy, medical centers, and national programs. Published book "Between Recovery and Healing – Journey in Palliative Care" (2022), lectures at international conferences, and gave TedMed talk on patients\' right to die with dignity' },
          { name: 'Dr. Daphna Grossman', role: 'Palliative Care Physician', bio: 'Palliative care physician at North York General Hospital and palliative care consultant at Baycrest Medical Center, Toronto, Canada. Senior lecturer in Department of Family and Community Medicine, Department of Palliative Care at University of Toronto. Engaged in both teaching and research' },
          { name: 'Dr. Jacky Reznik', role: 'Professor of Neurological Physiotherapy', bio: 'Specialist in neurological physiotherapy and extracorporeal shock wave treatment. Researcher with 13 publications, supervises doctoral students, and conducted over 150 workshops worldwide' },
          { name: 'Dr. Michal Gindi', role: 'Specialist in Diagnostic Radiology', bio: 'Specialist in diagnostic radiology in breast imaging, and recently served as head of Assuta Medical Centers imaging department and head of innovation division at Assuta' },
          { name: 'Sofia Rosenberg', role: 'Clinical Palliative Medical Psychologist', bio: 'Clinical palliative medical psychologist' },
          { name: 'Prof. Yaakov Bachner', role: 'Head of MA Program in Gerontology', bio: 'Head of MA program in Gerontology at Department of Public Health, Ben-Gurion University. Researches formal and informal care in chronic and terminal illnesses among elderly' },
          { name: 'Prof. Sam Tiano', role: 'Psychiatrist', bio: 'Psychiatrist with experience in multi-age treatment. Former president of Israeli Psychiatric Association and 2022 Lifetime Achievement Award winner' },
          { name: 'Dr. Richard Friedland', role: 'Healthcare Leadership Expert', bio: 'Dr. Friedland has served for nearly three decades at Netcare in South Africa, including 18 years as Group Chief Executive Officer of South Africa\'s largest private healthcare group, overseeing a network of close to 50 hospitals, dozens of primary care centres, mental health facilities and renal centres, and more than 18,000 staff members. Under his leadership, Netcare undertook a comprehensive digital transformation and embedded "person-centred health and care that is digitally enabled and data-driven" as its core philosophy, with a consistent emphasis on dignity, respect, and the sanctity of life as non-negotiable values in every clinical interaction' },
        ],
      },
      activities: {
        title: 'Foundation Activities',
        intro: 'Walk of Life Foundation provides support and accompaniment to terminally ill adults and their families, with deep commitment to compassion, mutual responsibility, and human dignity. The foundation operates in cooperation with healthcare institutions, palliative teams, and communities across Israel, aiming to ensure every person can end their life with dignity, peace, and love.',
        volunteersText: '',
        supportText: '',
        items: [
          { 
            title: 'Personal Consultation and Accompaniment', 
            description: 'The foundation provides emotional, social, and spiritual consultation and accompaniment to patients and families, aiming to provide support, relief, and dignity at every stage. Services provided by professionals and volunteers: social workers, emotional therapists, psychologists, wellness therapists, aesthetics and patient wellbeing therapists at bedside, alongside clergy and spiritual companions — all working from holistic view of body, mind, and spirit needs of person and family.' 
          },
          { 
            title: 'Educational Activities and Palliative Care Advancement', 
            description: 'The foundation promotes public understanding of palliative care importance in Israel through lectures, workshops, conferences, and professional publications. Its goal is to strengthen public and medical system awareness of patient rights and family support.' 
          },
          { 
            title: 'Multidisciplinary Assistance and Wish Fulfillment', 
            description: 'Foundation team provides practical, emotional, spiritual, and legal assistance to improve end-of-life quality, alongside fulfilling patients\' last wishes — all according to foundation\'s ethical code and Israeli law. The foundation believes every person deserves to end their journey with dignity, love, and sense of inner wholeness.' 
          },
        ],
      },
      uniqueness: {
        title: 'Our Uniqueness',
        subtitle: 'What makes Walk of Life Foundation unique?',
        items: [
          'Many frameworks address young terminally ill patients, few address patients 18+ at end of life. Walk of Life Foundation aims to develop additional options for personal and comprehensive care for adult patients and families.',
          'The foundation enjoys broad support from organizations and professionals whose work aligns with foundation goals, developing collaborations for patient and family benefit.',
          'Walk of Life Foundation emphasizes individual and continuous care including finding the most suitable framework, support, and services for each terminally ill patient and family.',
          'The foundation works to increase public awareness and break stigma around death and dying, hoping to create supportive environment for all people at end of life.',
          'The foundation promotes environment respecting autonomy, backgrounds, beliefs, and cultural values of all dying people, and acts accordingly.',
          'Walk of Life Foundation intends to help bedridden patients by creating innovative technologies to connect them to outside world.',
        ],
      },
      transparency: {
        title: 'Transparency - Foundation Documents',
        description: 'The Walk of Life Foundation (RA) is a legally registered non-profit organization — Registration No. 580767721 — operating with the approval of the Registrar of Nonprofits and in full transparency to serve adult terminally ill patients and their families.',
      },
      evaluation: {
        title: 'Measurement and Evaluation - 2026',
        subtitle: 'Our Impact and Metrics',
        description: 'We continuously measure and evaluate service quality and impact on patients and families',
        categories: [
          {
            title: '💙 Activity Metrics',
            icon: 'activity',
            metrics: [
              { name: 'Patients and families in personal accompaniment', value: '50+' },
              { name: 'Wishes fulfilled', value: '40+' },
              { name: 'Home and medical facility visits', value: '85+' },
              { name: 'Institutional partnerships', value: '8' },
            ],
          },
          {
            title: '🌿 Impact Metrics',
            icon: 'impact',
            metrics: [
              { name: 'Family satisfaction', value: '95%' },
              { name: 'Wishes fully fulfilled', value: '100%' },
              { name: 'Support hours provided', value: '250+' },
            ],
          },
          {
            title: '🤝 Volunteers and Human Resources',
            icon: 'volunteers',
            metrics: [
              { name: 'Active volunteers', value: '25+' },
              { name: 'Cumulative volunteer hours', value: '180+' },
              { name: 'Training workshops conducted', value: '10+' },
            ],
          },
          {
            title: '📊 Financial Metrics',
            icon: 'financial',
            metrics: [
              { name: 'Total budget for 2026', value: '₪500,000' },
              { name: 'Average cost per patient', value: '₪5,000' },
              { name: 'Fundraising efficiency', value: '90%' },
            ],
          },
          {
            title: '🌟 Awareness and Communication',
            icon: 'awareness',
            metrics: [
              { name: 'Website visitors', value: '3,500+' },
              { name: 'Social media followers', value: '800+' },
              { name: 'Information sessions conducted', value: '6' },
              { name: 'Media exposures', value: '12' },
            ],
          },
        ],
      },
      supportUs: 'Support Us',
      supportDescription: 'Join us in this important mission. Every donation, every volunteering hour makes a difference.',
      donateButton: 'Donate Now',
      volunteerButton: 'Join as Volunteer',
      viewDocument: 'View',
    },
    he: {
      title: 'אודות עמותת משעול החיים',
      subtitle: 'מלווים את הטיפול הפליאטיבי בישראל',
      tabs: {
        overview: 'סקירה כללית',
        management: 'הנהלת העמותה',
        advisory: 'הועדה המקצועית',
        activities: 'פעילות העמותה',
        uniqueness: 'יחודיות העמותה',
        transparency: 'שקיפות',
        evaluation: 'מדידה והערכה',
      },
      mission: 'המשימה שלנו',
      missionText:
        'מלווים חולים בגירים הנוטים למות ומשפחותיהם במסע הקשה - בחמלה, בכבוד ובאהבה, ללא הבדל דת, מגזר או מגדר.',
      vision: 'החזון שלנו',
      visionText: [
        'לתת מענה לצרכים החברתיים, הרגשיים והמעשיים של חולים בגירים המוגדרים על-פי-חוק כחולים הנוטים למות ובני משפחתם, המושפעים ממחלה או אובדן - ללא הבדלי דת, מגדר ומגזר וללא עלות',
        'לקדם את המודעות לצרכי החולים בסוף חייהם ובעיקר לאפשרות של טיפול פליאטיבי',
        'להגשים חלום אחרון לחולה ולמשפחתו',
      ],
      goals: 'המטרות שלנו',
      goalsText: [
        'להעניק ליווי ותמיכה לחולים סופניים בוגרים ובני משפחותיהם (מעשי, רגשי, רוחני ומשפטי)',
        'להעלות את המודעות לטיפול פליאטיבי בציבור הרחב',
        'להעניק לחולים ולמשפחותיהם ייעוץ והכוונה בכל הנושא הטיפול הפליאטיבי',
        'להעניק סיוע מעשי למטופל ומשפחתו במשימות יומיומיות רגילות',
        'לסייע לחולה הסופני בתכנון סוף החיים',
        'להגשים חלום אחרון של המטופל',
        'לשפר את חיי היום יום של מטופלים רתוקי מיטה על ידי שימוש בפעילות חדשנית ואמצעים טכנולוגיים מתקדמים',
      ],
      values: 'הערכים שלנו',
      valuesList: [
        { title: 'שוויון וקבלת האחר', text: 'מתייחסים לכל אדם בשוויון ומכבדים את ייחודו' },
        { title: 'חמלה, רגישות והבנה', text: 'מגיבים בחמלה ורגישות לצרכי החולים ומשפחותיהם' },
        { title: 'כבוד ואהבה', text: 'שומרים על כבוד האדם ומתייחסים באהבה בכל שלב' },
        { title: 'פתיחות וסובלנות', text: 'פתוחים לשונות וסובלניים לכל דרך חיים' },
        { title: 'שיתוף פעולה והדדיות', text: 'פועלים בשיתוף פעולה ובהדדיות עם כל הגורמים' },
        { title: 'שקיפות ומקצועיות', text: 'פועלים בשקיפות מלאה וברמה מקצועית גבוהה' },
      ],
      management: {
        title: 'הנהלת העמותה',
        description: 'צוות ההנהלה המסור שלנו מוביל את העמותה במקצועיות ובמסירות',
        members: [
          { name: 'בנימין (בן) הראל', role: 'מייסד, יו"ר ומנכ"ל', bio: 'מייסד עמותת משעול החיים ו-Circle of Life™. בעל ניסיון עשיר כמייסד-שותף ומנהל של קרן הון הסיכון Delta Ventures עם אקזיטים בולטים. ייסד את Interlogic (1981) שנרכשה על ידי Konami, ושימש כנשיא ומנכ"ל פעילות Konami בארה"ב. חבר דירקטוריון בארגונים מובילים כולל אבגול, שירותי בריאות כללית, ו-Global Technology Holdings. בעל תואר שני במנהל עסקים, תואר שני במדעי המדינה וסייבר מאוניברסיטת רייכמן, ותעודה בטיפול פליאטיבי. | benh@wol.org.il' },
          { name: 'ד"ר הדר רזניקוב רון', role: 'חברת הנהלה', bio: 'MD, LLB. ממומחית ברפואה ובמשפט, שותפה מייסדת ומנכ"לית של ISRAEL HEALTHCARE VENTURES (IHCV), קרן השקעות מובילה בתחום מדעי החיים. ניסיון רב בתחומי ניהול, השקעות, מיזוגים ורכישות ופיתוח עסקי. תפקידי יו"ר ודירקטורים פעילים בחברות גלובליות פרטיות וציבוריות. יישום חדשנות טכנולוגית כולל מערכות מידע (IT), אבטחת מידע (CYBER) ובינה מלאכותית (AI) | office@wol.org.il' },
          { name: 'לאה כרמל גורן, PhD', role: 'חברת הנהלה', bio: 'דוקטורט בגנומיקה והשבחה מהאוניברסיטה העברית ותעודה בהכשרת דירקטורים מהמרכז הבינתחומי בהרצליה. מייסדת ובעלים של חברת ייעוץ לבנקאות השקעות ופיתוח עסקי. שימשה כמנהלת שותפה ב-Headquarter The. שותפה מייסדת ומשנה למנכ"ל באקוואט אנרגיה ודירקטורית באנרג\'ין טכנולוגיות. ניסיון עשיר כדירקטורית חיצונית וחברה בוועדות ביקורת, דוחות כספיים ותגמול | office@wol.org.il' },
          { name: 'שחר רחים, רו"ח', role: 'חבר הנהלה', bio: 'CEO גלובלי עם 25+ שנות ניסיון בהובלת חברות ציבוריות ורב-לאומיות. ניהל עסקים עם הכנסות של +1.5 מיליארד דולר שנתי, הוביל מיזוגים ורכישות ותוכניות השקעה רחבות היקף. מתמחה ביישור אסטרטגיה עסקית עם תרבות ארגונית ובניית צוותים מצטיינים. בעל מומחיות בממשל תאגידי, רגולציה ושווקים ציבוריים. משלים תואר שני בפילוסופיה | office@wol.org.il' },
          { name: 'ד"ר גל גולדהבר', role: 'חברת הנהלה', bio: 'רופאה מומחית בגריאטריה ורפואה פליאטיבית. בוגרת רפואה מאוניברסיטת תל אביב והתמחות בגריאטריה במרכז הרפואי מאיר. עברה הכשרה מקיפה בטיפול פליאטיבי ממשרד הבריאות. ניסיון בטיפול ביתי במטופלים עם מחלות מאיימות חיים, דמנציה מתקדמת, אי ספיקת לב ומחלות אונקולוגיות. מנחה בחוג לחינוך רפואי באוניברסיטת תל אביב בתחומי תקשורת עם מטופלים ואתיקה רפואית. מתמחה ברפואה פליאטיבית במרכז הרפואי שיבא | office@wol.org.il' },
          
          { name: 'אבי מרון', role: 'חבר הנהלה', bio: 'מנהל פרויקטים ומיישם מוסמך של מערכת Salesforce, בעל ניסיון של למעלה מ־30 שנה בניהול, עיצוב וחדשנות טכנולוגית. הוביל פרויקטים בינלאומיים בחברות Giorgio Armani ו־Il Prisma במילאנו במשך כ־20 שנה. מפתח מערכות ניהול חכמות ופתרונות Salesforce המייעלים תהליכים ומחזקים קשרים ארגוניים | office@wol.org.il' },
          { name: 'ארז כהן', role: 'חבר הנהלה', bio: 'מנהל בכיר בעל ניסיון גלובלי נרחב בין-תעשייתי באסטרטגיה, שיווק ופיתוח עסקי, עם רקורד מוכח של הובלת צוותים לתוצאות יוצאות דופן. מנכ"ל ומייסד-שותף של GIT Therapeutics, לשעבר מנכ"ל טבע מדיקל בע"מ, חבר דירקטוריון ב-Anzu.io, ושימש כיועץ ועמית במכון אלי הורוביץ לניהול אסטרטגי באוניברסיטת תל אביב | office@wol.org.il' },
        ],
      },
      advisory: {
        title: 'הועדה המייעצת',
        description: 'צוות מומחים בעלי ניסיון עשיר בתחום הרפואה והטיפול הפליאטיבי',
        members: [
          { name: 'עו"ס שרונה אריאל', role: 'מנהלת יחידת ההתנדבות ומקדמת בריאות עירונית', bio: 'מנהלת יחידת ההתנדבות ומקדמת בריאות עירונית במחלקת הרווחה של עריית גני תקווה' },
          { name: 'מיכל חומסקי', role: 'חברת ועדה מייעצת', bio: 'כיהנה כמנהלת קשרי תאגיד ישראל בחברת טבע, ועסקה בתחומי יחסי ממשל, הובלת פעילות ההשקעות החברתיות והפילנתרופיות של החברה בישראל ושותפויות. קודם לכן שימשה כראש מטה ויועצת בכירה לשרי הרווחה והביטחון החברתי, התיירות והבינוי והשיכון. מיכל שימשה כיועצת פרלמנטרית בכנסת, ובתחילת דרכה עסקה בעריכת דין. מביאה עמה ניסיון ניהולי עשיר בצומת שבין המגזר העסקי, הציבורי והעשייה החברתית.' },
          { name: 'ד"ר קרלוס גרוזמן', role: 'מנהל ביה"ח בדימוס', bio: 'מנהל ביה"ח קפלן, הרצפלד והשרון - בדימוס' },
          { name: 'ד"ר דוד האוזנר', role: 'מנהל היחידה לטיפול תומך', bio: 'מנהל היחידה לטיפול תומך במרכז הרפואי שיבא. בעל התמחות ברפואה פליאטיבית מקנדה ואונקולוגיה רפואית. MBA בניהול מערכות בריאות. חבר הוועד המנהל של האיגוד לרפואה פליאטיבית בישראל' },
          { name: 'ד"ר טל הראל', role: 'מומחה ברפואת כאב מבוגרים וילדים ומנהל מרפאת כאב ילדים', bio: 'מומחה ברפואת ילדים וברפואה לשיכוך כאב. מנהל מרפאת כאב בילדים ומרפאת שיקום כאב כרוני בילדים במרכז הרפואי שיבא. רופא מומחה בכיר במערך שיכוך כאב. השתלמות בטיפול אינטנסיבי בכאב בילדים בבית החולים לילדים של בוסטון ואוניברסיטת הרווארד. מנהל אקדמיה ברפואת כאב. מתנדב ב"למענם" וב"משעול החיים". חבר ב-IASP, ISPP, האגודה הישראלית לכאב ו-INS' },
          { name: 'ד"ר אופיר מורג', role: 'מומחית לאונקולוגיה ורפואה לשיכוך כאב', bio: 'מומחית לאונקולוגיה ורפואה לשיכוך כאב. רופאה במערך האונקולוגי, המרפאה לניהול סימפטומים וטיפול תומך ומרפאת כאב בבית החולים שיבא. בעלת מרפאה באופק מדיקל קרית אונו. חברה באגודה הישראלית לכאב, IASP, האגודה הישראלית לאונקולוגיה קלינית, ו-MASCC' },
          { name: 'ד"ר רוני צבר', role: 'מייסד ומנהל רפואי צבר רפואה', bio: 'הקים את חברת צבר רפואה – מערך האשפוז הביתי הגדול בישראל בשנת 2005. למד רפואה באוניברסיטת בן-גוריון, התמחה ברפואת משפחה ורפואה פליאטיבית, ורכש MBA ב-INSEAD. מנהל לשעבר של התוכנית לתואר שני בניהול מערכות בריאות באוניברסיטת תל אביב. מעניק ייעוץ והדרכה ברפואה פליאטיבית למשרד הכלכלה, מרכזים רפואיים ותוכניות לאומיות. פרסם את הספר "בין החלמה לריפוי – מסע בטיפול הפליאטיבי" (2022), מרצה בכנסים בינלאומיים, והעניק הרצאת TedMed על זכות המטופלים למות בכבוד' },
          { name: 'ד"ר דפנה גרוסמן', role: 'רופאת טיפול פליאטיבי', bio: 'רופאת טיפול פליאטיבי בבית החולים נורת׳ יורק ג׳נרל ויועצת טיפול פליאטיבי במרכז הרפואי בייקרסט, טורונטו, קנדה. מרצה בכירה במחלקה לרפואת משפחה וקהילה, במחלקת הטיפול הפליאטיבי באוניברסיטת טורונטו. עוסקת הן בהוראה והן במחקר' },
          { name: 'ד"ר ג\'קי רזניק', role: 'פרופ\' לפיזיותרפיה נוירולוגית', bio: 'מומחית לפיזיותרפיה נוירולוגית וטיפול בגלי הלם חוץ-גופיים. חוקרת עם 13 פרסומים, מפקחת על דוקטורנטים, והעבירה למעלה מ-150 סדנאות ברחבי העולם' },
          { name: 'ד"ר מיכל גינדי', role: 'מומחית ברדיולוגיה אבחנתית', bio: 'מומחית ברדיולוגיה אבחנתית בתחום דימות השד, ושימשה עד לאחרונה כראש מערך הדימות של אסותא מרכזים רפואי וראש אגף החדשנות באסותא' },
          { name: 'סופיה רוזמברג', role: 'פסיכולוגית רפואית קלינית פליאטיבית', bio: 'פסיכולוגית רפואית קלינית פליאטיבית' },
          { name: 'פרופ\' יעקב בכנר', role: 'ראש תכנית M.A בגרונטולוגיה', bio: 'ראש תכנית M.A בגרונטולוגיה במחלקה לבריאות הציבור באוניברסיטת בן-גוריון. עוסק במחקר נוגע לטיפול פורמלי ובלתי פורמלי במחלות כרוניות וסופניות בקרב קשישים' },
          { name: 'פרופ\' סם טיאנו', role: 'פסיכיאטר', bio: 'פסיכיאטר עם נסיון בטיפול רב גילי. היה נשיא אגודת הפסיכיאטרים בישראל וזוכה בפרס חיים לשנת 2022' },
          { name: 'ד"ר נעמה אשר ברגר', role: 'מומחית לרפואת משפחה', bio: 'מומחית לרפואת משפחה, פנימית וכללית ומנהלת הפליאטיבית בכללית, מחוז דן פ"ת' },
          { name: 'ד"ר ריצ\'רד פרידלנד', role: 'מומחה למנהיגות במערכות בריאות', bio: 'ד"ר פרידלנד שירת במשך קרוב לשלושה עשורים בחברת Netcare בדרום אפריקה, כולל 18 שנים כמנכ"ל קבוצת הבריאות הפרטית הגדולה ביותר בדרום אפריקה, שניהלה רשת של כמעט 50 בתי חולים, עשרות מרכזי טיפול ראשוני, מתקני בריאות הנפש ומרכזי דיאליזה, ויותר מ-18,000 עובדים. תחת הנהגתו, Netcare עברה טרנספורמציה דיגיטלית מקיפה ואימצה את הפילוסופיה של "בריאות וטיפול ממוקדי אדם, מבוססי נתונים ומונעי דיגיטל", עם דגש עקבי על כבוד, הערכה וקדושת החיים כערכים שאינם ניתנים למשא ומתן בכל אינטראקציה קלינית' },
        ],
      },
      activities: {
        title: 'תיאור פעילות העמותה',
        intro: 'עמותת משעול החיים מעניקה ליווי ותמיכה לאנשים בגירים הנוטים למות ולבני משפחותיהם, מתוך מחויבות עמוקה לחמלה, ערבות הדדית וכבוד האדם. העמותה פועלת בשיתוף פעולה עם מוסדות בריאות, צוותים פליאטיביים וקהילות ברחבי הארץ, במטרה להבטיח שלכל אדם תינתן האפשרות לסיים את חייו בכבוד, בשלווה ובאהבה.',
        volunteersText: '',
        supportText: '',
        items: [
          { 
            title: 'ייעוץ וליווי אישי', 
            description: 'העמותה מעניקה ייעוץ וליווי רגשי, חברתי ורוחני למטופלים ולבני משפחותיהם, במטרה להעניק תחושת תמיכה, הקלה וכבוד בכל שלב. השירותים ניתנים על ידי אנשי מקצוע ומתנדבים: עובדים סוציאליים, מטפלים רגשיים, פסיכולוגים, מטפלי Wellness ומטפלים בתחומי אסתטיקה ורווחת המטופל במיטתו, לצד אנשי דת ומלווים רוחניים — כולם פועלים מתוך ראייה כוללת של צורכי האדם והמשפחה, בגוף, בנפש וברוח.' 
          },
          { 
            title: 'פעילות הסברתית והנחלת הטיפול הפליאטיבי', 
            description: 'העמותה פועלת לקידום ההבנה הציבורית של חשיבות הטיפול הפליאטיבי בישראל באמצעות הרצאות, סדנאות, ימי עיון ופרסומים מקצועיים. מטרתה לחזק את מודעות הציבור והמערכת הרפואית לזכויות החולה ולתמיכה במשפחתו.' 
          },
          { 
            title: 'סיוע רב-תחומי והגשמת משאלות', 
            description: 'צוות העמותה מעניק סיוע מעשי, רגשי, רוחני ומשפטי לשיפור איכות החיים בשלב האחרון, לצד מימוש משאלות אחרונות של המטופלים — הכל בהתאם לקוד האתי של העמותה ולחוקי מדינת ישראל. העמותה מאמינה שלכל אדם מגיע לסיים את דרכו בכבוד, באהבה ועם תחושת שלמות פנימית.' 
          },
        ],
      },
      uniqueness: {
        title: 'יחודיות העמותה',
        subtitle: 'מה מייחד את עמותת משעול החיים?',
        items: [
          'קיימות מסגרות רבות המתייחסות לחולה צעיר הנוטה למות, מעטות המסגרות המתייחסות לחולים בגילאי +18 בסוף חייהם. עמותת משעול החיים שואפת לפתח אפשרויות נוספות לטיפול אישי ומקיף לחולה הבגיר ומשפחתו.',
          'העמותה נהנית מתמיכה רחבה של עמותות, ארגונים ובעלי מקצוע שעבודתם נושקת למטרות העמותה ומפתחת איתם שיתופי פעולה לטובת המטופל ובני משפחתו.',
          'עמותת משעול החיים שמה את הדגש על טיפול אינדיבידואלי ורציף הכולל מציאת מסגרת, תמיכה ושירותים המתאימה ביותר לכל חולה הנוטה למות ולבני משפחתו.',
          'העמותה מתכוונת לפעול למען הגברת המודעות הציבורית ושבירת הסטיגמה סביב מוות וגסיסה, מתוך תקווה ליצירת סביבה תומכת לכל האנשים הנמצאים בסוף החיים.',
          'העמותה מקדמת סביבה המכבדת את האוטונומיה, הרקעים, האמונות והערכים התרבותיים של כל האנשים הגוססים, ופועלת בהתאם.',
          'עמותת משעול החיים מתכוונת לסייע לחולים המרותקים למיטה על ידי יצירת טכנולוגיות חדשניות כדי לחבר אותם לעולם החיצון.',
        ],
      },
      transparency: {
        title: 'שקיפות - מסמכי העמותה',
        description: 'עמותת משעול החיים (ע"ר) היא ארגון ללא כוונת רווח רשום כחוק — מספר רישום 580767721 — הפועל באישור רשם העמותות ובשקיפות מלאה לשרת מטופלים בוגרים חולים סופניים ומשפחותיהם.',
      },
      evaluation: {
        title: 'מדידה והערכה - 2026',
        subtitle: 'השפעתנו ומדדים',
        description: 'אנו מודדים ומעריכים באופן שוטף את איכות השירותים והשפעתם על המטופלים והמשפחות',
        categories: [
          {
            title: '💙 מדדי פעילות',
            icon: 'activity',
            metrics: [
              { name: 'מטופלים ומשפחות בליווי אישי', value: '50+' },
              { name: 'משאלות שהוגשמו', value: '40+' },
              { name: 'ביקורי בית ומוסדות רפואיים', value: '85+' },
              { name: 'שיתופי פעולה עם מוסדות', value: '8' },
            ],
          },
          {
            title: '🌿 מדדי השפעה',
            icon: 'impact',
            metrics: [
              { name: 'שביעות רצון משפחות', value: '95%' },
              { name: 'משאלות הוגשמו במלואן', value: '100%' },
              { name: 'שעות תמיכה שניתנו', value: '250+' },
            ],
          },
          {
            title: '🤝 מתנדבים ומשאבי אנוש',
            icon: 'volunteers',
            metrics: [
              { name: 'מתנדבים פעילים', value: '25+' },
              { name: 'שעות התנדבות מצטברות', value: '180+' },
              { name: 'שביעות רצון מתנדבים', value: '90%' },
            ],
          },
          {
            title: '⚖️ שקיפות כספית',
            icon: 'transparency',
            metrics: [
              { name: 'יחס פעילות ישירה', value: '85%' },
              { name: 'יחס הוצאות תפעול', value: '15%' },
            ],
          },
          {
            title: '🕊️ הסברה וקידום מודעות',
            icon: 'awareness',
            metrics: [
              { name: 'הרצאות וימי עיון', value: '15+' },
              { name: 'שיתופי פעולה אקדמיים', value: '3' },
            ],
          },
        ],
      },
      supportUs: 'תמכו בעבודתנו',
      supportDescription: 'עזרו לנו להמשיך לספק ליווי ותמיכה מקיפה לחולים ולמשפחותיהם',
      donateButton: 'תרמו עכשיו',
      volunteerButton: 'הצטרפו כמתנדבים',
    },
  };

  const text = content[language as 'he' | 'en'] || content.en;

  return (
    <div className="container py-12">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-2">
            <div className="flex flex-col items-center">
              <img 
                src={language === 'en' ? logoEnglish : logoHebrew} 
                alt={language === 'en' ? 'Walk of Life Foundation' : 'משעול החיים'} 
                className="h-16 md:h-20 w-auto" 
              />
              <p className="text-xs text-muted-foreground font-bold -mt-1">עמותה רשומה 580767721</p>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold">{text.title}</h1>
            <a 
              href={language === 'en' ? 'https://www.canva.com/design/DAHCKYi3W7s/ArWdpUEzaJtnEDrEClfudA/view?utm_content=DAHCKYi3W7s&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=hbe651fd5d6' : 'https://www.canva.com/design/DAHCH1SFIIo/EMAmHvGBZX2qjbfWwUt54Q/view?utm_content=DAHCH1SFIIo&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=hc4865f1869'}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-xs text-primary hover:text-primary/80 font-bold transition-colors"
            >
              <ExternalLink className="h-3 w-3" />
              {language === 'en' ? 'Our Presentation' : language === 'ru' ? 'Презентация фонда' : language === 'ar' ? 'عرض المؤسسة' : language === 'fr' ? 'Présentation de la fondation' : 'מצגת העמותה'}
            </a>
          </div>
          <p className="text-xl text-muted-foreground font-bold mt-1">{text.subtitle}</p>
        </div>

        <Tabs defaultValue="overview" className="w-full" dir={language === 'he' ? 'rtl' : 'ltr'}>
          <TabsList className="grid w-full grid-cols-3 lg:grid-cols-7 mb-8">
            <TabsTrigger value="overview">{text.tabs.overview}</TabsTrigger>
            <TabsTrigger value="management">{text.tabs.management}</TabsTrigger>
            <TabsTrigger value="advisory">{text.tabs.advisory}</TabsTrigger>
            <TabsTrigger value="activities">{text.tabs.activities}</TabsTrigger>
            <TabsTrigger value="uniqueness">{text.tabs.uniqueness}</TabsTrigger>
            <TabsTrigger value="transparency">{text.tabs.transparency}</TabsTrigger>
            <TabsTrigger value="evaluation">{text.tabs.evaluation}</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
            <Card className="hover-lift animate-scale-in">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Heart className="h-10 w-10 text-primary fill-primary" />
                  {text.mission}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-xl font-handwriting font-bold leading-relaxed">{text.missionText}</p>
              </CardContent>
            </Card>

              <Card className="hover-lift animate-scale-in" style={{ animationDelay: '0.1s' }}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Eye className="h-6 w-6 text-primary" />
                    {text.vision}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {text.visionText.map((item, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <img src={logoIcon} alt="" className="w-8 h-8 shrink-0 mt-1" />
                        <p className="text-sm text-muted-foreground">{item}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="animate-scale-in" style={{ animationDelay: '0.2s' }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-6 w-6 text-primary" />
                  {text.goals}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {text.goalsText.map((goal, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <img src={logoIcon} alt="" className="w-6 h-6 shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">{goal}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="animate-scale-in" style={{ animationDelay: '0.3s' }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="h-6 w-6 text-primary" />
                  {text.values}
                </CardTitle>
              </CardHeader>
              <CardContent className="grid md:grid-cols-2 gap-4">
                {text.valuesList.map((value, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 border rounded-lg">
                    <img src={logoIcon} alt="" className="w-6 h-6 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-primary mb-1">{value.title}</h3>
                      <p className="text-sm text-muted-foreground">{value.text}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Management Tab */}
          <TabsContent value="management">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-6 w-6 text-primary" />
                  {text.management.title}
                </CardTitle>
                <p className="text-muted-foreground">{text.management.description}</p>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  {text.management.members.map((member, index) => {
                    const bioSplit = member.bio.split('|').map(part => part.trim());
                    const bioText = bioSplit[0];
                    const email = bioSplit[1];
                    
                    return (
                      <div key={index} className="flex gap-4 p-4 border rounded-lg hover:shadow-md transition-shadow">
                        <div className="w-24 h-24 bg-muted rounded-lg flex items-center justify-center shrink-0 overflow-hidden">
                          {index === 0 ? (
                            <img src={benHarelPhoto} alt={member.name} className="w-full h-full object-cover" />
                          ) : index === 1 ? (
                            <img src={hadarRonPhoto} alt={member.name} className="w-full h-full object-cover" />
                          ) : index === 2 ? (
                            <img src={leahGorenPhoto} alt={member.name} className="w-full h-full object-cover" />
                          ) : index === 3 ? (
                            <img src={shaharRachimPhoto} alt={member.name} className="w-full h-full object-cover" />
                          ) : index === 4 ? (
                            <img src={galGoldhaberPhoto} alt={member.name} className="w-full h-full object-cover object-top" />
                          ) : index === 5 ? (
                            <img src={aviMaronPhoto} alt={member.name} className="w-full h-full object-cover" />
                          ) : index === 6 ? (
                            <img src={erezKohnPhoto} alt={member.name} className="w-full h-full object-cover" />
                          ) : (
                            <Users className="h-12 w-12 text-muted-foreground" />
                          )}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg mb-1">{member.name}</h3>
                          <p className="text-sm text-primary mb-2">{member.role}</p>
                          <p className="text-sm text-muted-foreground">
                            {bioText}
                            {email && (
                              <>
                                {' | '}
                                <a 
                                  href={`mailto:${email}`} 
                                  className="text-blue-900 underline hover:text-blue-700"
                                >
                                  {email}
                                </a>
                              </>
                            )}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Advisory Committee Tab */}
          <TabsContent value="advisory">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-6 w-6 text-primary" />
                  {text.advisory.title}
                </CardTitle>
                <p className="text-muted-foreground">{text.advisory.description}</p>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  {text.advisory.members.map((member, index) => (
                    <div key={index} className="flex gap-4 p-4 border rounded-lg hover:shadow-md transition-shadow">
                      <div className="w-24 h-24 bg-muted rounded-lg flex items-center justify-center shrink-0 overflow-hidden">
                        {index === 0 ? (
                          <img src={sharonaArielPhoto} alt={member.name} className="w-full h-full object-cover" />
                        ) : index === 1 ? (
                          <img src={michalChomskyPhoto} alt={member.name} className="w-full h-full object-cover" />
                        ) : index === 2 ? (
                          <img src={carlosGruzmanPhoto} alt={member.name} className="w-full h-full object-cover" />
                        ) : index === 3 ? (
                          <img src={davidHausnerPhoto} alt={member.name} className="w-full h-full object-cover" />
                        ) : index === 4 ? (
                          <img src={talHarelPhoto} alt={member.name} className="w-full h-full object-cover" />
                        ) : index === 5 ? (
                          <img src={ofirMorgPhoto} alt={member.name} className="w-full h-full object-cover object-top" />
                        ) : index === 6 ? (
                          <img src={roniTzabarPhoto} alt={member.name} className="w-full h-full object-cover" />
                        ) : index === 7 ? (
                          <img src={daphnaGrossmanPhoto} alt={member.name} className="w-full h-full object-cover" />
                        ) : index === 8 ? (
                          <img src={jackyReznikPhoto} alt={member.name} className="w-full h-full object-cover" />
                        ) : index === 9 ? (
                          <img src={michalGindiPhoto} alt={member.name} className="w-full h-full object-cover" />
                        ) : index === 11 ? (
                          <img src={yaakovBachnerPhoto} alt={member.name} className="w-full h-full object-cover" />
                        ) : index === 12 ? (
                          <img src={samTianoPhoto} alt={member.name} className="w-full h-full object-cover" />
                        ) : index === 14 ? (
                          <img src={richardFriedlandPhoto} alt={member.name} className="w-full h-full object-cover" />
                        ) : (
                          <Award className="h-12 w-12 text-muted-foreground" />
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-1">{member.name}</h3>
                        <p className="text-sm text-primary mb-2">{member.role}</p>
                        <p className="text-sm text-muted-foreground">{member.bio}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Activities Tab */}
          <TabsContent value="activities">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-6 w-6 text-primary" />
                  {text.activities.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="prose prose-sm max-w-none">
                  <p className="text-muted-foreground leading-relaxed">{text.activities.intro}</p>
                  <p className="text-muted-foreground leading-relaxed mt-4">{text.activities.volunteersText}</p>
                  <p className="text-muted-foreground leading-relaxed mt-4">{text.activities.supportText}</p>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4 mt-6">
                  {text.activities.items.map((item, index) => (
                    <div key={index} className="flex items-start gap-3 p-4 border rounded-lg hover:shadow-md transition-shadow">
                      <img src={logoIcon} alt="" className="w-6 h-6 shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-semibold text-primary mb-1">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Uniqueness Tab */}
          <TabsContent value="uniqueness">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-6 w-6 text-primary" />
                  {text.uniqueness.title}
                </CardTitle>
                <p className="text-lg font-semibold text-primary mt-2">{text.uniqueness.subtitle}</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {text.uniqueness.items.map((item, index) => (
                    <li key={index} className="flex items-start gap-3 p-4 border rounded-lg hover:shadow-md transition-shadow">
                      <img src={logoIcon} alt="" className="w-6 h-6 shrink-0 mt-1" />
                      <span className="text-sm text-muted-foreground leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Transparency Tab */}
          <TabsContent value="transparency">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-6 w-6 text-primary" />
                  {text.transparency.title}
                </CardTitle>
                <p className="text-muted-foreground">{text.transparency.description}</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {documents.length === 0 ? (
                    <p className="text-center text-muted-foreground py-8">
                      {language === 'he' ? 'אין מסמכים להצגה' : 'No documents to display'}
                    </p>
                  ) : (
                    documents.map((doc) => (
                      <div
                        key={doc.id}
                        className="flex items-start gap-4 p-5 border rounded-lg hover:bg-muted transition-colors group"
                      >
                        <FileText className="h-6 w-6 text-primary shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">{doc.name}</h3>
                          <p className="text-sm text-muted-foreground leading-relaxed mb-2">{doc.description}</p>
                          {doc.file_url && (
                            <button
                              onClick={async () => {
                                try {
                                  const fileName = doc.file_url!.split('/').pop();
                                  if (!fileName) return;
                                  
                                  const { data, error } = await supabase.storage
                                    .from('transparency-documents')
                                    .download(fileName);
                                  
                                  if (error) throw error;
                                  
                                  const url = URL.createObjectURL(data);
                                  const a = document.createElement('a');
                                  a.href = url;
                                  a.download = doc.name;
                                  document.body.appendChild(a);
                                  a.click();
                                  document.body.removeChild(a);
                                  URL.revokeObjectURL(url);
                                } catch (error) {
                                  console.error('Error downloading file:', error);
                                }
                              }}
                              className="text-sm text-primary hover:underline font-medium cursor-pointer"
                            >
                              {language === 'he' ? 'הורד מסמך' : 'Download Document'} →
                            </button>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
                
                {/* Professional Team Section */}
                <div className="mt-8 pt-8 border-t">
                  <h3 className="font-semibold text-xl mb-6 flex items-center gap-2">
                    <Users className="h-5 w-5 text-primary" />
                    {language === 'he' ? 'הצוות המקצועי' : 'Professional Team'}
                  </h3>
                  <div className="space-y-4">
                    {/* Accountant */}
                    <div className="flex items-start gap-4 p-5 border rounded-lg hover:bg-muted transition-colors">
                      <div className="w-16 h-16 rounded-full overflow-hidden shrink-0">
                        <img 
                          src={aviNissim} 
                          alt="אבי ניסים וישנבצקי" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-lg mb-1">
                          {language === 'he' ? 'רו"ח העמותה' : 'Foundation Accountant'}
                        </h4>
                        <p className="text-muted-foreground mb-2">
                          {language === 'he' ? 'אבי ניסים וישנבצקי רו"ח' : 'Avi Nissim Vishnevetzky, CPA'}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {language === 'he' 
                            ? 'רואה החשבון אחראי לביקורת הדוחות הכספיים, להבטחת שקיפות ופיקוח תקין על ניהול כספי העמותה. הוא מכין דוחות כספיים מבוקרים, מוודא עמידה בדרישות החוק והרגולציה, ומלווה את הנהלת העמותה בכל הנושאים החשבונאיים והפיננסיים.' 
                            : 'The accountant is responsible for auditing financial statements, ensuring transparency and proper supervision of the foundation\'s financial management. He prepares audited financial reports, ensures compliance with legal and regulatory requirements, and accompanies the foundation\'s management on all accounting and financial matters.'}
                        </p>
                      </div>
                    </div>
                    
                    {/* Internal Auditor */}
                    <div className="flex items-start gap-4 p-5 border rounded-lg hover:bg-muted transition-colors">
                      <div className="w-16 h-16 rounded-full overflow-hidden shrink-0">
                        <img 
                          src={veredIsraelovitz} 
                          alt="ורד ישראלוביץ" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-lg mb-1">
                          {language === 'he' ? 'מבקרת הפנים של העמותה' : 'Internal Auditor'}
                        </h4>
                        <p className="text-muted-foreground mb-2">
                          {language === 'he' ? 'ורד ישראלוביץ רו"ח' : 'Vered Israelovitz, CPA'}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {language === 'he' 
                            ? 'ניסיון של למעלה מ-20 שנים במתן שירותי יעוץ, ביקורת פנימית, ניהול סיכונים, ייעול תהליכי עבודה והתייעלות להנהלות חברות בישראל ובמדינות רבות ברחבי העולם. ורד ממונה כמבקרת פנימית במגוון מגזרי משק שונים, בדגש על חברות ציבוריות הנסחרות בארץ ובעולם, ומעניקה שירותי ייעוץ וייעול תהליכים עסקיים מבוססי ניתוח נתונים. כמו כן, ורד מומחית בבחינה והערכה של תהליכים ובקרות בארגון, ובעלת היכרות מעמיקה עם תקנות ני"ע, תכניות ציות ואכיפה, ממשל תאגידי ואפקטיביות הבקרות הפנימיות על הדוחות הכספיים.' 
                            : 'Over 20 years of experience providing consulting, internal audit, risk management, workflow optimization, and efficiency services to company management in Israel and worldwide. Vered serves as internal auditor across various economic sectors, focusing on public companies traded locally and globally, providing consulting and data-driven business process optimization services. Vered is an expert in examining and evaluating organizational processes and controls, with deep familiarity with securities regulations, compliance and enforcement programs, corporate governance, and the effectiveness of internal controls over financial statements.'}
                        </p>
                      </div>
                    </div>
                    
                    {/* Legal Advisor */}
                    <div className="flex items-start gap-4 p-5 border rounded-lg hover:bg-muted transition-colors">
                      <img 
                        src={carmitHarel} 
                        alt="Adv. Karmit Harel"
                        className="w-16 h-16 rounded-full object-cover shrink-0"
                      />
                      <div className="flex-1">
                        <h4 className="font-semibold text-lg mb-1">
                          {language === 'he' ? 'היועצת המשפטית של העמותה' : 'Legal Advisor'}
                        </h4>
                        <p className="text-muted-foreground mb-2">
                          {language === 'he' ? 'עו"ד כרמית הראל' : 'Adv. Karmit Harel'}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {language === 'he' 
                            ? 'מביאה איתה ניסיון של 18 שנות מומחיות משפטית בתחום העמותות, זכויות אנשים עם מוגבלות וקידום מדיניות ציבורית. שימשה כיועצת המשפטית של עמותת איל"ן במשך שנים ארוכות, וליוותה אלפי משפחות, גורמי ממשל וארגוני חברה אזרחית. בעמותת משעול החיים היא אחראית על הייעוץ המשפטי, עמידה ברגולציה, פיתוח מדיניות ציבורית והגנה על זכויות מטופלים ובני משפחותיהם — מתוך מחויבות עמוקה לצדק, כבוד האדם ושקיפות.' 
                            : 'Brings 18 years of legal expertise in non-profits, disability rights, and public policy. Served as legal advisor for ILAN association for many years, supporting thousands of families, government bodies, and civil society organizations. At Walk of Life Foundation, she is responsible for legal counseling, regulatory compliance, public policy development, and protecting the rights of patients and their families — driven by a deep commitment to justice, human dignity, and transparency.'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Evaluation Tab */}
          <TabsContent value="evaluation">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart className="h-6 w-6 text-primary" />
                  {text.evaluation.title}
                </CardTitle>
                {text.evaluation.subtitle && (
                  <p className="text-lg font-semibold text-primary">{text.evaluation.subtitle}</p>
                )}
                <p className="text-muted-foreground">{text.evaluation.description}</p>
              </CardHeader>
              <CardContent className="space-y-8">
                {text.evaluation.categories.map((category: any, catIndex: number) => (
                  <div key={catIndex} className="space-y-4">
                    <h3 className="text-xl font-semibold text-foreground border-b pb-2">
                      {category.title}
                    </h3>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {category.metrics.map((metric: any, metricIndex: number) => (
                        <div
                          key={metricIndex}
                          className="p-5 border rounded-lg text-center hover:shadow-lg transition-all hover:scale-105 bg-gradient-to-br from-background to-muted/20"
                        >
                          <div className="text-3xl font-bold text-primary mb-2">{metric.value}</div>
                          <div className="text-sm text-muted-foreground font-medium">{metric.name}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
      {/* CTA Section - Support Us */}
      <section className="py-16 bg-gradient-to-r from-primary/10 to-secondary/10">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4" dir={language === 'en' ? 'ltr' : 'rtl'}>{text.supportUs}</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto" dir={language === 'en' ? 'ltr' : 'rtl'}>
            {text.supportDescription}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" asChild className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white font-bold shadow-lg hover:shadow-xl transition-all animate-pulse hover:animate-none">
              <Link to="/donate">
                <Heart className={`h-5 w-5 fill-red-500 text-red-500 ${language === 'he' ? 'ms-2' : 'mr-2'}`} />
                {text.donateButton}
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="font-bold border-2 hover:bg-primary/10">
              <Link to="/volunteers">{text.volunteerButton}</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
