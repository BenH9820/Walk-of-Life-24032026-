import { Heart, Phone, Mail, ExternalLink, FileText, MapPin, Users, Info } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import yossiAmbulanceLogo from '@/assets/yossi-ambulance-logo.png';
import shahakimLogo from '@/assets/shahakim-logo.png';
import { useState } from 'react';
import PatientSupportAgreementForm from '@/components/PatientSupportAgreementForm';
import { useLanguage } from '@/contexts/LanguageContext';

export default function FamilyInfo() {
  const [showAgreementForm, setShowAgreementForm] = useState(false);
  const { t, language } = useLanguage();
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <section className="container py-16">
        <div className="text-center mb-12" dir={language === 'he' || language === 'ar' ? 'rtl' : 'ltr'}>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gradient whitespace-pre-line">
            {t.familyInfo.title}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t.familyInfo.subtitle}
          </p>
          
          <div className="mt-8">
            <Button 
              size="lg" 
              className="animate-pulse shadow-lg hover:shadow-xl transition-all duration-300 bg-primary hover:bg-primary/90"
              onClick={() => setShowAgreementForm(true)}
            >
              <FileText className={`h-5 w-5 ${language === 'he' || language === 'ar' ? 'ml-2' : 'mr-2'}`} />
              {t.familyInfo.agreementButton}
            </Button>
          </div>
        </div>

        {/* יוסי אמבולנס - פרסום */}
        <div className="max-w-6xl mx-auto mb-12">
          <Card className="card-elevated bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 border-2 border-blue-200 dark:border-blue-800 relative">
            <CardHeader className="text-center">
              <p className="absolute top-4 right-4 text-xs md:text-sm font-semibold text-blue-800 dark:text-blue-200 max-w-xs text-right" dir={language === 'he' || language === 'ar' ? 'rtl' : 'ltr'}>
                {language === 'en' 
                  ? 'Yossi Ambulance donates transportation services to Walk of Life Foundation for end-of-life wish fulfillment for patients'
                  : 'חברת יוסי אמבולנס תורמת לעמותת משעול החיים את שירותי ההסעה למימוש משאלות סוף-חיים עבור מטופלים'}
              </p>
              <div className="flex items-center justify-center gap-4 mb-6">
                <img 
                  src={yossiAmbulanceLogo} 
                  alt="יוסי אמבולנס" 
                  className="h-32 w-auto object-contain"
                />
              </div>
              <CardTitle className="text-3xl md:text-4xl text-blue-900 dark:text-blue-100 font-bold mb-2" dir={language === 'he' || language === 'ar' ? 'rtl' : 'ltr'}>
                {language === 'en' ? t.familyInfo.yossiAmbulance.title : 'יוסי אמבולנס'}
              </CardTitle>
              <p className="text-lg text-blue-700 dark:text-blue-300 mb-4" dir={language === 'he' || language === 'ar' ? 'rtl' : 'ltr'}>
                {t.familyInfo.yossiAmbulance.subtitle}
              </p>
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 my-4" dir="ltr">
                {language === 'en' ? t.familyInfo.yossiAmbulance.dialNumber : '*2356'}
              </div>
              <CardDescription className="text-lg font-semibold text-blue-700 dark:text-blue-300" dir={language === 'he' || language === 'ar' ? 'rtl' : 'ltr'}>
                {language === 'en' ? t.familyInfo.yossiAmbulance.controlCenter : 'מוקד בקרה: 073-2494420 | 04-8419510'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6" dir={language === 'he' || language === 'ar' ? 'rtl' : 'ltr'}>
                {/* משרד חיפה והצפון / Haifa & Northern District */}
                <Card className="bg-white dark:bg-gray-800 shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-blue-600" />
                      {language === 'en' ? t.familyInfo.yossiAmbulance.haifaNorth : 'מחוז חיפה והצפון'}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground mt-1 flex-shrink-0" />
                      <span className="text-sm">{language === 'en' ? t.familyInfo.yossiAmbulance.haifaAddress : 'שד\' ההסתדרות 218, חיפה'}</span>
                    </div>
                    <div className="space-y-2">
                      <Button variant="outline" size="sm" asChild className="w-full">
                        <a href="tel:073-2494420">
                          <Phone className="h-4 w-4 ml-2" />
                          073-2494420
                        </a>
                      </Button>
                      <Button variant="outline" size="sm" asChild className="w-full">
                        <a href="tel:04-8419510">
                          <Phone className="h-4 w-4 ml-2" />
                          04-8419510
                        </a>
                      </Button>
                      <Button variant="outline" size="sm" asChild className="w-full">
                        <a href="mailto:Info@ambulance.co.il">
                          <Mail className="h-4 w-4 ml-2" />
                          Info@ambulance.co.il
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* משרד תל אביב והמרכז / Tel Aviv & Central District */}
                <Card className="bg-white dark:bg-gray-800 shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-blue-600" />
                      {language === 'en' ? t.familyInfo.yossiAmbulance.telAvivCenter : 'מחוז ת"א והמרכז'}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground mt-1 flex-shrink-0" />
                      <span className="text-sm">{language === 'en' ? t.familyInfo.yossiAmbulance.telAvivAddress : 'שד\' יד לבנים 13, תל אביב'}</span>
                    </div>
                    <div className="space-y-2">
                      <Button variant="outline" size="sm" asChild className="w-full">
                        <a href="tel:073-2494420">
                          <Phone className="h-4 w-4 ml-2" />
                          073-2494420
                        </a>
                      </Button>
                      <Button variant="outline" size="sm" asChild className="w-full">
                        <a href="tel:04-8419510">
                          <Phone className="h-4 w-4 ml-2" />
                          04-8419510
                        </a>
                      </Button>
                      <Button variant="outline" size="sm" asChild className="w-full">
                        <a href="mailto:Info@ambulance.co.il">
                          <Mail className="h-4 w-4 ml-2" />
                          Info@ambulance.co.il
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* משרד באר שבע והדרום / Be'er Sheva & Southern District */}
                <Card className="bg-white dark:bg-gray-800 shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-blue-600" />
                      {language === 'en' ? t.familyInfo.yossiAmbulance.beerShevaSouth : 'מחוז באר שבע והדרום'}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground mt-1 flex-shrink-0" />
                      <span className="text-sm">{language === 'en' ? t.familyInfo.yossiAmbulance.beerShevaAddress : 'מגדל M-TOWER, באר שבע'}</span>
                    </div>
                    <div className="space-y-2">
                      <Button variant="outline" size="sm" asChild className="w-full">
                        <a href="tel:073-2494420">
                          <Phone className="h-4 w-4 ml-2" />
                          073-2494420
                        </a>
                      </Button>
                      <Button variant="outline" size="sm" asChild className="w-full">
                        <a href="tel:04-8419510">
                          <Phone className="h-4 w-4 ml-2" />
                          04-8419510
                        </a>
                      </Button>
                      <Button variant="outline" size="sm" asChild className="w-full">
                        <a href="mailto:Info@ambulance.co.il">
                          <Mail className="h-4 w-4 ml-2" />
                          Info@ambulance.co.il
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* רכיבים חשובים למדריך */}
        <div className="max-w-4xl mx-auto mb-12" dir={language === 'he' || language === 'ar' ? 'rtl' : 'ltr'}>
          <Card className="border-2 border-primary/20">
            <CardContent className="pt-6">
              <p className="text-sm mb-4 leading-relaxed">
                {language === 'en' 
                  ? 'There are several important components worth considering for a complete, sensitive, and practical end-of-life planning guide. Here are suggestions that can significantly enhance it:'
                  : 'יש כמה רכיבים חשובים שכדאי לשקול להוסיף למדריך תכנון סוף חיים כדי שיהיה שלם, רגיש ומעשי. הנה הצעות שיכולות לשדרג אותו משמעותית:'}
              </p>
              
              <div className="space-y-4 text-sm">
                <div>
                  <h4 className="font-bold mb-2 flex items-center gap-2">
                    <Heart className="h-4 w-4 text-primary" />
                    {language === 'en' ? 'Medical Aspects' : 'היבטים רפואיים'}
                  </h4>
                  <ul className="space-y-1 mr-4">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span><strong>{language === 'en' ? 'Advance Medical Directives' : 'הנחיות מקדימות לטיפול רפואי'}</strong> – {language === 'en' ? 'Detailed patient wishes regarding life-saving treatments, ventilation, artificial feeding, etc.' : 'פירוט משאלות המטופל לגבי טיפולים מצילי חיים, הנשמה, הזנה מלאכותית וכדומה.'}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span><strong>{language === 'en' ? 'Continuing Medical Power of Attorney' : 'ייפוי כוח רפואי מתמשך'}</strong> – {language === 'en' ? 'Appointing a trusted person to make medical decisions on behalf of the patient if they lose capacity.' : 'מינוי אדם מהימן שיקבל החלטות רפואיות בשם המטופל אם יאבד את יכולתו.'}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span><strong>{language === 'en' ? 'Accompanying Medical Documentation' : 'תיעוד רפואי נלווה'}</strong> – {language === 'en' ? 'Regular medications, treating physicians, preferences regarding place of care (home/institution).' : 'תרופות קבועות, רופאים מטפלים, העדפות לגבי מקום הטיפול (בית / מוסד).'}</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold mb-2 flex items-center gap-2">
                    <Heart className="h-4 w-4 text-primary" />
                    {language === 'en' ? 'Emotional and Spiritual Aspects' : 'היבטים רגשיים ורוחניים'}
                  </h4>
                  <ul className="space-y-1 mr-4">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span><strong>{language === 'en' ? 'Life Summary and Farewell Conversations' : 'שיחות סיכום חיים ופרידה'}</strong> – {language === 'en' ? 'Writing or recording letters, messages, stories.' : 'כתיבה או הקלטה של מכתבים, מסרים, סיפורים.'}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span><strong>{language === 'en' ? 'Spiritual Support' : 'תמיכה רוחנית'}</strong> – {language === 'en' ? 'Connection to a religious figure or spiritual companion according to the patient\'s beliefs.' : 'חיבור לאיש דת או מלווה רוחני לפי אמונת המטופל.'}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span><strong>{language === 'en' ? 'Family Preparation' : 'הכנה משפחתית'}</strong> – {language === 'en' ? 'Guidelines for conversations with family members and children.' : 'הנחיות לשיחה עם בני משפחה וילדים.'}</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold mb-2 flex items-center gap-2">
                    <Heart className="h-4 w-4 text-primary" />
                    {language === 'en' ? 'Legal and Financial Aspects' : 'היבטים משפטיים וכלכליים'}
                  </h4>
                  <ul className="space-y-1 mr-4">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span><strong>{language === 'en' ? 'Will / Digital Will' : 'צוואה / צוואה דיגיטלית'}</strong> – {language === 'en' ? 'Including assets, digital rights, insurance, pensions.' : 'כולל נכסים, זכויות דיגיטליות, ביטוחים, פנסיות.'}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span><strong>{language === 'en' ? 'General Continuing Power of Attorney' : 'ייפוי כוח מתמשך כללי'}</strong> – {language === 'en' ? 'Management of financial and personal affairs.' : 'ניהול עניינים כלכליים ואישיים.'}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span><strong>{language === 'en' ? 'Critical Contact List' : 'רשימת אנשי קשר קריטיים'}</strong> – {language === 'en' ? 'Attorney, accountant, physician, accompanying volunteer.' : 'עורך דין, רואה חשבון, רופא, מתנדב מלווה.'}</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold mb-2 flex items-center gap-2">
                    <Heart className="h-4 w-4 text-primary" />
                    {language === 'en' ? 'Practical Aspects' : 'היבטים מעשיים'}
                  </h4>
                  <ul className="space-y-1 mr-4">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span><strong>{language === 'en' ? 'List of Final Wishes' : 'רשימת רצונות אחרונים'}</strong> – {language === 'en' ? 'Personal wishes, burial location, ceremony, music, attire, organ donation, etc.' : 'משאלות אישיות, מקום קבורה, טקס, מוסיקה, לבוש, תורמים וכד\'.'}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span><strong>{language === 'en' ? 'Family Resources' : 'מענים משפחתיים'}</strong> – {language === 'en' ? 'Organization details, mental health support, rights with National Insurance and health funds.' : 'פרטי עמותות, תמיכה נפשית, זכויות מול הביטוח הלאומי וקופות החולים.'}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span><strong>{language === 'en' ? 'Personal Memorial Plan' : 'תכנית הנצחה אישית'}</strong> – {language === 'en' ? 'Option to preserve life stories, letters, videos, or a digital "circle of life".' : 'אפשרות לשמר סיפורי חיים, מכתבים, סרטונים או "מעגל חיים" דיגיטלי.'}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* שלבי התהליך */}
        <div className="max-w-4xl mx-auto mb-12">
          <Card className="card-elevated">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-3" dir={language === 'he' || language === 'ar' ? 'rtl' : 'ltr'}>
                <Heart className="h-8 w-8 text-primary" />
                {t.familyInfo.processStages.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4" dir={language === 'he' || language === 'ar' ? 'rtl' : 'ltr'}>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1 text-xl">•</span>
                  <span className="text-lg">{t.familyInfo.processStages.stage1}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1 text-xl">•</span>
                  <span className="text-lg">{t.familyInfo.processStages.stage2}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1 text-xl">•</span>
                  <span className="text-lg">{t.familyInfo.processStages.stage3}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1 text-xl">•</span>
                  <span className="text-lg">{t.familyInfo.processStages.stage4}</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* חברות קבורה אלטרנטיביות */}
        <div className="max-w-6xl mx-auto mb-12">
          <h2 className="text-3xl font-bold mb-6 text-center" dir={language === 'he' || language === 'ar' ? 'rtl' : 'ltr'}>
            {language === 'en' ? 'Alternative and Civil Burial Companies' : 'חברות קבורה אלטרנטיביות ואזרחיות'}
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle className="text-xl" dir={language === 'he' || language === 'ar' ? 'rtl' : 'ltr'}>
                  {language === 'en' ? 'Aley Shalechet' : 'עלי שלכת'}
                </CardTitle>
                <CardDescription dir={language === 'he' || language === 'ar' ? 'rtl' : 'ltr'}>
                  {language === 'en' ? 'The oldest civil/alternative burial in Israel' : 'הקבורה האזרחית/אלטרנטיבית הוותיקה בישראל'}
                </CardDescription>
              </CardHeader>
              <CardContent dir={language === 'he' || language === 'ar' ? 'rtl' : 'ltr'}>
                <p className="mb-4">{language === 'en' ? 'Personal ceremonies, sea burial, cremation services' : 'טקסים אישיים, קבורה בלב ים, גם שירותי קרמציה'}</p>
                <div className="space-y-2">
                  <Button variant="outline" size="sm" asChild className="w-full">
                    <a href="https://aleyshalechet.co.il" target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 ml-2" />
                      {language === 'en' ? 'Website' : 'אתר'}
                    </a>
                  </Button>
                  <Button variant="outline" size="sm" asChild className="w-full">
                    <a href="tel:1-700-708-705">
                      <Phone className="h-4 w-4 ml-2" />
                      1-700-708-705
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="card-elevated">
              <CardHeader>
                <CardTitle className="text-xl" dir={language === 'he' || language === 'ar' ? 'rtl' : 'ltr'}>
                  {language === 'en' ? 'Bedrachach' : 'בדרכך'}
                </CardTitle>
                <CardDescription dir={language === 'he' || language === 'ar' ? 'rtl' : 'ltr'}>
                  {language === 'en' ? 'Civil funeral coordination, secular ceremony' : 'תיאום לוויה אזרחית, טקס חילוני'}
                </CardDescription>
              </CardHeader>
              <CardContent dir={language === 'he' || language === 'ar' ? 'rtl' : 'ltr'}>
                <p className="mb-4">{language === 'en' ? 'Secular ceremony at various cemeteries' : 'טקס חילוני במגוון בתי עלמין'}</p>
                <div className="space-y-2">
                  <Button variant="outline" size="sm" asChild className="w-full">
                    <a href="https://derechacheret.com" target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 ml-2" />
                      {language === 'en' ? 'Website' : 'אתר'}
                    </a>
                  </Button>
                  <Button variant="outline" size="sm" asChild className="w-full">
                    <a href="tel:050-4335040">
                      <Phone className="h-4 w-4 ml-2" />
                      050-4335040
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="card-elevated">
              <CardHeader>
                <CardTitle className="text-xl" dir={language === 'he' || language === 'ar' ? 'rtl' : 'ltr'}>
                  {language === 'en' ? 'Sofia – Civil Burial' : 'סופיה – קבורה אזרחית'}
                </CardTitle>
                <CardDescription dir={language === 'he' || language === 'ar' ? 'rtl' : 'ltr'}>
                  {language === 'en' ? 'Public civil burial' : 'קבורה אזרחית ציבורית'}
                </CardDescription>
              </CardHeader>
              <CardContent dir={language === 'he' || language === 'ar' ? 'rtl' : 'ltr'}>
                <p className="mb-4">{language === 'en' ? 'Public civil burial in Netanya and central Israel' : 'קבורה אזרחית ציבורית בנתניה ובמרכז'}</p>
                <div className="space-y-2">
                  <Button variant="outline" size="sm" asChild className="w-full">
                    <a href="https://sofya.co.il" target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 ml-2" />
                      {language === 'en' ? 'Website' : 'אתר'}
                    </a>
                  </Button>
                  <Button variant="outline" size="sm" asChild className="w-full">
                    <a href="tel:072-3923323">
                      <Phone className="h-4 w-4 ml-2" />
                      072-3923323
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="card-elevated">
              <CardHeader>
                <CardTitle className="text-xl" dir={language === 'he' || language === 'ar' ? 'rtl' : 'ltr'}>
                  {language === 'en' ? 'For Proper Rest' : 'בשביל מנוחה נכונה'}
                </CardTitle>
                <CardDescription dir={language === 'he' || language === 'ar' ? 'rtl' : 'ltr'}>
                  {language === 'en' ? 'Civil cemetery in Rishon LeZion' : 'בית העלמין האזרחי בראשון לציון'}
                </CardDescription>
              </CardHeader>
              <CardContent dir={language === 'he' || language === 'ar' ? 'rtl' : 'ltr'}>
                <p className="mb-4">{language === 'en' ? 'Civil cemetery in Rishon LeZion' : 'בית העלמין האזרחי בראשון לציון'}</p>
                <div className="space-y-2">
                  <Button variant="outline" size="sm" asChild className="w-full">
                    <a href="https://bmnrishon.co.il" target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 ml-2" />
                      {language === 'en' ? 'Website' : 'אתר'}
                    </a>
                  </Button>
                  <Button variant="outline" size="sm" asChild className="w-full">
                    <a href="tel:050-9580331">
                      <Phone className="h-4 w-4 ml-2" />
                      050-9580331
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="card-elevated">
              <CardHeader>
                <CardTitle className="text-xl" dir={language === 'he' || language === 'ar' ? 'rtl' : 'ltr'}>
                  {language === 'en' ? 'Proper Rest for All' : 'מנוחה נכונה לכולם'}
                </CardTitle>
                <CardDescription dir={language === 'he' || language === 'ar' ? 'rtl' : 'ltr'}>
                  {language === 'en' ? 'Leading organization for civil burials' : 'עמותה מובילה בקבורות אזרחיות'}
                </CardDescription>
              </CardHeader>
              <CardContent dir={language === 'he' || language === 'ar' ? 'rtl' : 'ltr'}>
                <p className="mb-4">{language === 'en' ? 'Active in Kfar Saba, Tivon, Be\'er Sheva' : 'פעילה בכפר סבא, טבעון, באר שבע'}</p>
                <div className="space-y-2">
                  <Button variant="outline" size="sm" asChild className="w-full">
                    <a href="https://mn-lekulam.org" target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 ml-2" />
                      {language === 'en' ? 'Website' : 'אתר'}
                    </a>
                  </Button>
                  <Button variant="outline" size="sm" asChild className="w-full">
                    <a href="tel:09-9735555">
                      <Phone className="h-4 w-4 ml-2" />
                      09-9735555
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="card-elevated">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <img 
                    src={shahakimLogo} 
                    alt="לוגו שחקים" 
                    className="h-12 w-auto"
                  />
                  <div>
                    <CardTitle className="text-xl" dir="rtl">שחקים</CardTitle>
                    <CardDescription dir="rtl">צוות מיומן ומקצועי</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent dir="rtl">
                <p className="mb-4">צוות מיומן ומקצועי, בעל יכולות ביצוע גבוהות למתן כל השירותים הקשורים לביצוע ותכנון דרכו האחרונה של האדם</p>
                <div className="space-y-2">
                  <Button variant="outline" size="sm" asChild className="w-full">
                    <a href="https://schakim.landpage.co.il" target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 ml-2" />
                      אתר
                    </a>
                  </Button>
                  <Button variant="outline" size="sm" asChild className="w-full">
                    <a href="tel:072-331-6365">
                      <Phone className="h-4 w-4 ml-2" />
                      072-331-6365
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* בתי עלמין אזרחיים ובתי קברות אלטרנטיביים */}
        <div className="max-w-6xl mx-auto mb-12">
          <h2 className="text-3xl font-bold mb-6 text-center" dir="rtl">בתי עלמין אזרחיים ובתי קברות אלטרנטיביים בישראל</h2>
          
          {/* קבורה במימון המדינה */}
          <div className="bg-card/50 rounded-lg p-6 mb-8">
            <h3 className="font-bold text-xl mb-4" dir="rtl">קבורה אזרחית לכלל תושבי הארץ במימון המדינה:</h3>
            <ul className="space-y-2 text-right" dir="rtl">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span><strong>באר שבע – מנוחה נכונה:</strong> קבורה אזרחית לכלל תושבי הארץ במימון המדינה</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span><strong>גבעת ברנר – מנוחה מכובדת:</strong> קבורה אזרחית לכלל תושבי הארץ במימון המדינה</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span><strong>עמק חפר (המסילה):</strong> קבורה אזרחית לכלל תושבי הארץ במימון המדינה</span>
              </li>
            </ul>
          </div>

          {/* חלוקה אזורית מפורטת */}
          <div className="space-y-8 mb-8">
            {/* צפון */}
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-3" dir="rtl">
                  <MapPin className="h-6 w-6 text-primary" />
                  צפון ועמק יזרעאל
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3" dir="rtl">
                  <li className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <span>מנוחה נכונה קריית טבעון</span>
                    <Button variant="outline" size="sm" asChild>
                      <a href="tel:052-6906307">
                        <Phone className="h-4 w-4 ml-2" />
                        052-6906307
                      </a>
                    </Button>
                  </li>
                  <li className="p-3 bg-muted/50 rounded-lg">בית העלמין האזרחי נהלל (עמק יזרעאל)</li>
                  <li className="p-3 bg-muted/50 rounded-lg">בית העלמין אמירים (גליל עליון)</li>
                  <li className="p-3 bg-muted/50 rounded-lg">מנוחה נכונה לכולם כפר סבא (זמינות גם לשרון-צפון)</li>
                  <li className="p-3 bg-muted/50 rounded-lg"><strong>טבריה:</strong> מועצה דתית - טבריה, צפת, ראש פינה, מעלות</li>
                  <li className="p-3 bg-muted/50 rounded-lg"><strong>חיפה - דרכי שלום:</strong> חיפה, טירת כרמל, יקנעם, נצרת, קרית אתא, קרית ים, עשרות יישובים בצפון</li>
                  <li className="p-3 bg-muted/50 rounded-lg"><strong>נהריה:</strong> מועצה דתית - לתושבי המקום בלבד</li>
                  <li className="p-3 bg-muted/50 rounded-lg"><strong>כרמיאל:</strong> מועצה דתית - לתושבי המקום בלבד</li>
                  <li className="p-3 bg-muted/50 rounded-lg"><strong>קרית שמונה:</strong> מועצה דתית - קרית שמונה, מטולה, יסוד המעלה, מועצות גליל וגולן</li>
                  <li className="p-3 bg-muted/50 rounded-lg"><strong>קצרין:</strong> מועצה דתית - לתושבי המקום בלבד</li>
                  <li className="p-3 bg-muted/50 rounded-lg"><strong>עפולה:</strong> מועצה דתית - עפולה, בית שאן</li>
                </ul>
              </CardContent>
            </Card>

            {/* מרכז */}
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-3" dir="rtl">
                  <MapPin className="h-6 w-6 text-primary" />
                  המרכז
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3" dir="rtl">
                  <li className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <span>בשביל מנוחה נכונה ראשון לציון</span>
                    <Button variant="outline" size="sm" asChild>
                      <a href="tel:03-9674884">
                        <Phone className="h-4 w-4 ml-2" />
                        03-9674884
                      </a>
                    </Button>
                  </li>
                  <li className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <span>מנוחה נכונה פתח תקווה</span>
                    <Button variant="outline" size="sm" asChild>
                      <a href="tel:03-9347848">
                        <Phone className="h-4 w-4 ml-2" />
                        03-9347848
                      </a>
                    </Button>
                  </li>
                  <li className="p-3 bg-muted/50 rounded-lg">בית העלמין רעננה (כפר נחמן) – חלקה אזרחית</li>
                  <li className="p-3 bg-muted/50 rounded-lg">רמת השרון – חלקה אזרחית</li>
                  <li className="p-3 bg-muted/50 rounded-lg">תל אביב (ירקון, קריית שאול) – חלקה אזרחית</li>
                  <li className="p-3 bg-muted/50 rounded-lg">בית העלמין מנוחה נכונה הוד השרון</li>
                  <li className="p-3 bg-muted/50 rounded-lg"><strong>כפר סבא - מנוחה נכונה:</strong> לתושבי המקום בלבד</li>
                  <li className="p-3 bg-muted/50 rounded-lg"><strong>הרצליה:</strong> בית העלמין הרצליה - לתושבי הרצליה וכפר שמריהו</li>
                  <li className="p-3 bg-muted/50 rounded-lg"><strong>נתניה - מנוחת עולם:</strong> נתניה, כפר יונה, אבן יהודה, הוד השרון, חדרה, כרכור ועוד</li>
                  <li className="p-3 bg-muted/50 rounded-lg"><strong>פרדס חנה:</strong> חברת קדישא - לתושבי המקום בלבד</li>
                  <li className="p-3 bg-muted/50 rounded-lg"><strong>רעננה:</strong> חברת קדישא - לתושבי המקום בלבד</li>
                  <li className="p-3 bg-muted/50 rounded-lg"><strong>תל אביב - חברת קדישא:</strong> לתושבי תל אביב וערים במטרופולין (לרבות רמת גן, גבעתיים, חולון, בת ים, פתח תקווה ועוד) – בשנים האחרונות נוספו חלקות אזרחיות במתחם ירקון</li>
                </ul>
              </CardContent>
            </Card>

            {/* ירושלים */}
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-3" dir="rtl">
                  <MapPin className="h-6 w-6 text-primary" />
                  הרי ירושלים וסביבה
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3" dir="rtl">
                  <li className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <span>קריית ענבים ("ד' אמות")</span>
                    <Button variant="outline" size="sm" asChild>
                      <a href="tel:050-4291791">
                        <Phone className="h-4 w-4 ml-2" />
                        050-4291791
                      </a>
                    </Button>
                  </li>
                  <li className="p-3 bg-muted/50 rounded-lg">קיבוצים וישובים קהילתיים באזור ההר – קבורה אזרחית/קבוצתית</li>
                  <li className="p-3 bg-muted/50 rounded-lg">מנוחה נכונה ירושלים (בשלבי הקמה)</li>
                  <li className="p-3 bg-muted/50 rounded-lg"><strong>מעלה אדומים:</strong> החברה לתכנון ופיתוח - מעלה אדומים וישובים נוספים</li>
                </ul>
              </CardContent>
            </Card>

            {/* דרום */}
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-3" dir="rtl">
                  <MapPin className="h-6 w-6 text-primary" />
                  דרום הארץ
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3" dir="rtl">
                  <li className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <span>מנוחה נכונה באר שבע</span>
                    <Button variant="outline" size="sm" asChild>
                      <a href="tel:08-6104596">
                        <Phone className="h-4 w-4 ml-2" />
                        08-6104596
                      </a>
                    </Button>
                  </li>
                  <li className="p-3 bg-muted/50 rounded-lg">אופקים – חלקה אזרחית</li>
                  <li className="p-3 bg-muted/50 rounded-lg">בית העלמין אילת – חלקה אזרחית</li>
                  <li className="p-3 bg-muted/50 rounded-lg">נתיבות, אשכול – קבורה אזרחית</li>
                  <li className="p-3 bg-muted/50 rounded-lg"><strong>אופקים:</strong> מועצה דתית - לתושבי המקום בלבד</li>
                  <li className="p-3 bg-muted/50 rounded-lg"><strong>אילת:</strong> מועצה דתית - תושבי אילת וחבל אילות</li>
                  <li className="p-3 bg-muted/50 rounded-lg"><strong>אשקלון:</strong> מועצה דתית - תושבי אשקלון, חוף אשקלון</li>
                  <li className="p-3 bg-muted/50 rounded-lg"><strong>ערד:</strong> מועצה דתית - לתושבי המקום בלבד</li>
                  <li className="p-3 bg-muted/50 rounded-lg"><strong>מצפה רמון:</strong> מועצה מקומית - לתושבי המקום בלבד</li>
                </ul>
              </CardContent>
            </Card>

            {/* אזור השומרון */}
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-3" dir="rtl">
                  <MapPin className="h-6 w-6 text-primary" />
                  אזור השומרון והשפלה
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3" dir="rtl">
                  <li className="p-3 bg-muted/50 rounded-lg"><strong>אריאל:</strong> מועצה דתית - תושבי אריאל, אלקנה, אורנית, קרני שומרון, עמנואל, אלפי מנשה, קדומים, ראש העין ועוד</li>
                  <li className="p-3 bg-muted/50 rounded-lg"><strong>מעלות:</strong> מועצה דתית - לתושבי המקום בלבד</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* הערות חשובות */}
          <div className="mt-6 bg-amber-50 dark:bg-amber-950/20 rounded-lg p-4" dir="rtl">
            <h4 className="font-bold mb-2 flex items-center gap-2">
              <Info className="h-5 w-5" />
              הערות חשובות
            </h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>קיימות חלקות ייעודיות לקבורה אזרחית ברבות מהערים, אך פתיחותן וזכאות ההיקבר נקבעת לפי מגורי הנפטר ופרטי ההסדר התקציבי.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>רשימה זו אינה כוללת את כל חלקות הקבורה החילוניות בקיבוצים (שבדרך כלל סגורות לחברים ולמשפחותיהם בלבד).</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>מספר המקומות בכל אזור לעיתים מוגבל מאוד ולפני קבורה אזרחית מומלץ לבדוק זמינות, תנאים ותהליך בירוקרטי.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>לרשימת מוסדות ולבירור זכאות מדויק, ניתן לבדוק תמיד באתרי משרד הדתות, רשת "מנוחה נכונה", או באתרי המידע הציבורי בנושאי קבורה אזרחית.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* חברות קדישא */}
        <div className="max-w-6xl mx-auto mb-12">
          <h2 className="text-3xl font-bold mb-6 text-center" dir="rtl">קבורה דתית (יהודית) – חברות קדישא</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Card className="card-elevated">
              <CardContent className="pt-6" dir="rtl">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">ירושלים</span>
                  <Button variant="outline" size="sm" asChild>
                    <a href="tel:02-6252281">
                      <Phone className="h-4 w-4 ml-2" />
                      02-6252281
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="card-elevated">
              <CardContent className="pt-6" dir="rtl">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">תל אביב-יפו</span>
                  <Button variant="outline" size="sm" asChild>
                    <a href="tel:03-6883762">
                      <Phone className="h-4 w-4 ml-2" />
                      03-6883762
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="card-elevated">
              <CardContent className="pt-6" dir="rtl">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">חיפה</span>
                  <Button variant="outline" size="sm" asChild>
                    <a href="tel:04-8688000">
                      <Phone className="h-4 w-4 ml-2" />
                      04-8688000
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="card-elevated">
              <CardContent className="pt-6" dir="rtl">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">נתניה</span>
                  <Button variant="outline" size="sm" asChild>
                    <a href="tel:09-8324944">
                      <Phone className="h-4 w-4 ml-2" />
                      09-8324944
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="card-elevated">
              <CardContent className="pt-6" dir="rtl">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">בני ברק</span>
                  <Button variant="outline" size="sm" asChild>
                    <a href="tel:03-6181205">
                      <Phone className="h-4 w-4 ml-2" />
                      03-6181205
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="card-elevated">
              <CardContent className="pt-6" dir="rtl">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">רחובות</span>
                  <Button variant="outline" size="sm" asChild>
                    <a href="tel:08-9460584">
                      <Phone className="h-4 w-4 ml-2" />
                      08-9460584
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* קבורה דתית נוצרית */}
        <div className="max-w-7xl mx-auto mb-12">
          <h2 className="text-3xl font-bold mb-6 text-center" dir="rtl">קבורה דתית (נוצרית)</h2>
          <p className="text-center mb-8 text-muted-foreground" dir="rtl">
            מדריך תלת-לשוני למוסדות וארגונים לקבורה נוצרית בישראל
          </p>
          
          <div className="space-y-6">
            {/* קתולי לטיני */}
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle className="text-lg">
                  <div dir="rtl" className="mb-2">קתולי (לטיני)</div>
                  <div dir="ltr" className="text-base font-normal mb-2">Catholic (Latin)</div>
                  <div dir="ltr" className="text-base font-normal">Католическая (латинская)</div>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div dir="rtl" className="font-semibold mb-1">הפטריארכיה הלטינית בירושלים</div>
                  <div dir="ltr" className="text-sm mb-1">Latin Patriarchate of Jerusalem</div>
                  <div dir="ltr" className="text-sm mb-2">Латинский Патриархат Иерусалима</div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="text-sm text-muted-foreground" dir="rtl">ירושלים והארץ</span>
                    <span className="text-sm text-muted-foreground">•</span>
                    <span className="text-sm text-muted-foreground">Jerusalem & nationwide</span>
                    <span className="text-sm text-muted-foreground">•</span>
                    <span className="text-sm text-muted-foreground">Иерусалим и по всей стране</span>
                  </div>
                </div>
                <div className="pt-2 border-t">
                  <div dir="rtl" className="text-sm mb-1">תיאום קבורה/טקס, כמרים, חלקות בבתי עלמין קתוליים</div>
                  <div dir="ltr" className="text-sm mb-1">Burial/funeral coordination, priests, Catholic cemetery plots</div>
                  <div dir="ltr" className="text-sm">Координация похорон, священники, места на католических кладбищах</div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" asChild>
                    <a href="https://www.lpj.org" target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Website
                    </a>
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <a href="mailto:info@lpj.org">
                      <Mail className="h-4 w-4 mr-2" />
                      Email
                    </a>
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground" dir="rtl">נקודת מוצא לקתולים בארץ; פנייה לפי דיוקסיה מקומית</p>
              </CardContent>
            </Card>

            {/* פרוטסטנטי */}
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle className="text-lg">
                  <div dir="rtl" className="mb-2">פרוטסטנטי/אוונגלי</div>
                  <div dir="ltr" className="text-base font-normal mb-2">Protestant/Evangelical</div>
                  <div dir="ltr" className="text-base font-normal">Протестантская/Евангельская</div>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div dir="rtl" className="font-semibold mb-1">בית הקברות הפרוטסטנטי, הר ציון</div>
                  <div dir="ltr" className="text-sm mb-1">Protestant Cemetery, Mount Zion</div>
                  <div dir="ltr" className="text-sm mb-2">Протестантское кладбище на горе Сион</div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="text-sm text-muted-foreground" dir="rtl">ירושלים</span>
                    <span className="text-sm text-muted-foreground">•</span>
                    <span className="text-sm text-muted-foreground">Jerusalem</span>
                    <span className="text-sm text-muted-foreground">•</span>
                    <span className="text-sm text-muted-foreground">Иерусалим</span>
                  </div>
                </div>
                <div className="pt-2 border-t">
                  <div dir="rtl" className="text-sm mb-1">קבורה פרוטסטנטית, תיאום עם הכנסיות המקומיות</div>
                  <div dir="ltr" className="text-sm mb-1">Protestant burials, liaison with local churches</div>
                  <div dir="ltr" className="text-sm">Протестантские похороны, координация с местными церквями</div>
                </div>
                <p className="text-xs text-muted-foreground" dir="rtl">היסטורי; יצירת קשר דרך הוועד/כנסיות דוברות גרמנית</p>
              </CardContent>
            </Card>

            {/* ארמני */}
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle className="text-lg">
                  <div dir="rtl" className="mb-2">ארמני-אפוסטולי</div>
                  <div dir="ltr" className="text-base font-normal mb-2">Armenian Apostolic</div>
                  <div dir="ltr" className="text-base font-normal">Армянская Апостольская</div>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div dir="rtl" className="font-semibold mb-1">הקהילה הארמנית בירושלים – בית העלמין 'סורפ פרגיץ׳'</div>
                  <div dir="ltr" className="text-sm mb-1">Armenian Community – Surp P'rgich Cemetery</div>
                  <div dir="ltr" className="text-sm mb-2">Армянская община Иерусалима — кладбище «Сурп П'ргич»</div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="text-sm text-muted-foreground" dir="rtl">ירושלים</span>
                    <span className="text-sm text-muted-foreground">•</span>
                    <span className="text-sm text-muted-foreground">Jerusalem</span>
                    <span className="text-sm text-muted-foreground">•</span>
                    <span className="text-sm text-muted-foreground">Иерусалим</span>
                  </div>
                </div>
                <div className="pt-2 border-t">
                  <div dir="rtl" className="text-sm mb-1">קבורה ארמנית, טקסים</div>
                  <div dir="ltr" className="text-sm mb-1">Armenian burials, rites</div>
                  <div dir="ltr" className="text-sm">Армянские похороны, обряды</div>
                </div>
                <p className="text-xs text-muted-foreground" dir="rtl">פנייה דרך הפטריארכיה/הקהילה הארמנית בעיר העתיקה</p>
              </CardContent>
            </Card>

            {/* יווני אורתודוקסי */}
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle className="text-lg">
                  <div dir="rtl" className="mb-2">יווני-אורתודוקסי</div>
                  <div dir="ltr" className="text-base font-normal mb-2">Greek Orthodox</div>
                  <div dir="ltr" className="text-base font-normal">Греческая православная</div>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div dir="rtl" className="font-semibold mb-1">בית העלמין הנוצרי-אורתודוקסי ביפו</div>
                  <div dir="ltr" className="text-sm mb-1">Greek Orthodox Christian Cemetery, Jaffa</div>
                  <div dir="ltr" className="text-sm mb-2">Греко-православное кладбище, Яффо</div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="text-sm text-muted-foreground" dir="rtl">ת"א-יפו</span>
                    <span className="text-sm text-muted-foreground">•</span>
                    <span className="text-sm text-muted-foreground">Tel Aviv–Jaffa</span>
                    <span className="text-sm text-muted-foreground">•</span>
                    <span className="text-sm text-muted-foreground">Тель-Авив—Яффо</span>
                  </div>
                </div>
                <div className="pt-2 border-t">
                  <div dir="rtl" className="text-sm mb-1">קבורה אורתודוקסית, תיאום עם הפרוכיה המקומית</div>
                  <div dir="ltr" className="text-sm mb-1">Orthodox burials, coordination with local parish</div>
                  <div dir="ltr" className="text-sm">Православные похороны, координация с приходом</div>
                </div>
                <p className="text-xs text-muted-foreground" dir="rtl">ניהול קהילתי; זיהוי כומר אחראי לפי אזור</p>
              </CardContent>
            </Card>

            {/* יווני קתולי */}
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle className="text-lg">
                  <div dir="rtl" className="mb-2">יווני-קתולי (מלכיתי)</div>
                  <div dir="ltr" className="text-base font-normal mb-2">Greek Catholic (Melkite)</div>
                  <div dir="ltr" className="text-base font-normal">Грекокатолическая (мелькитская)</div>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div dir="rtl" className="font-semibold mb-1">קהילה מלכיתית – חיפה (דוגמה מקומית)</div>
                  <div dir="ltr" className="text-sm mb-1">Melkite Greek Catholic Community – Haifa (example)</div>
                  <div dir="ltr" className="text-sm mb-2">Мелькитская грекокатолическая община — Хайфа (пример)</div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="text-sm text-muted-foreground" dir="rtl">חיפה והאזור</span>
                    <span className="text-sm text-muted-foreground">•</span>
                    <span className="text-sm text-muted-foreground">Haifa area</span>
                    <span className="text-sm text-muted-foreground">•</span>
                    <span className="text-sm text-muted-foreground">Хайфа и округ</span>
                  </div>
                </div>
                <div className="pt-2 border-t">
                  <div dir="rtl" className="text-sm mb-1">קבורה מלכיתית, טקסים</div>
                  <div dir="ltr" className="text-sm mb-1">Melkite burials, rites</div>
                  <div dir="ltr" className="text-sm">Мелькитские похороны, обряды</div>
                </div>
                <p className="text-xs text-muted-foreground" dir="rtl">פנייה דרך הכנסייה המקומית</p>
              </CardContent>
            </Card>

            {/* רפטריאציה - מנוחה לעד */}
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle className="text-lg">
                  <div dir="rtl" className="mb-2">רפטריאציה/שירותים פרטיים</div>
                  <div dir="ltr" className="text-base font-normal mb-2">Repatriation/Private Services</div>
                  <div dir="ltr" className="text-base font-normal">Репатриация/частные услуги</div>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div dir="rtl" className="font-semibold mb-1">מנוחה לעד – רפטריאציה</div>
                  <div dir="ltr" className="text-sm mb-1">Menuha La'ad – Repatriation</div>
                  <div dir="ltr" className="text-sm mb-2">Menuha La'ad — репатриация</div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="text-sm text-muted-foreground" dir="rtl">כל הארץ / בינלאומי</span>
                    <span className="text-sm text-muted-foreground">•</span>
                    <span className="text-sm text-muted-foreground">Nationwide / International</span>
                    <span className="text-sm text-muted-foreground">•</span>
                    <span className="text-sm text-muted-foreground">По всей стране / Международно</span>
                  </div>
                </div>
                <div className="pt-2 border-t">
                  <div dir="rtl" className="text-sm mb-1">הטסת נפטרים, תיעוד, תיאום קבורה לפי זרם נוצרי</div>
                  <div dir="ltr" className="text-sm mb-1">International body repatriation, paperwork, Christian-rite coordination</div>
                  <div dir="ltr" className="text-sm">Междунар. перевозка, документы, координация христианского обряда</div>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <a href="https://www.menuhalaadrepatriation.com" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Website
                  </a>
                </Button>
                <p className="text-xs text-muted-foreground" dir="rtl">מתאימים לכל זרמים; חיבור לכנסיות מקומיות</p>
              </CardContent>
            </Card>

            {/* Homeland International */}
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle className="text-lg">
                  <div dir="rtl" className="mb-2">רפטריאציה/שירותים פרטיים</div>
                  <div dir="ltr" className="text-base font-normal mb-2">Repatriation/Private Services</div>
                  <div dir="ltr" className="text-base font-normal">Репатриация/частные услуги</div>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div dir="rtl" className="font-semibold mb-1">Homeland International – Repatriation</div>
                  <div dir="ltr" className="text-sm mb-1">Homeland International – Repatriation</div>
                  <div dir="ltr" className="text-sm mb-2">Homeland International — репатриация</div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="text-sm text-muted-foreground" dir="rtl">בינלאומי</span>
                    <span className="text-sm text-muted-foreground">•</span>
                    <span className="text-sm text-muted-foreground">International</span>
                    <span className="text-sm text-muted-foreground">•</span>
                    <span className="text-sm text-muted-foreground">Международно</span>
                  </div>
                </div>
                <div className="pt-2 border-t">
                  <div dir="rtl" className="text-sm mb-1">רפטריאציה לארץ/לחו"ל, תיעוד מלא</div>
                  <div dir="ltr" className="text-sm mb-1">Outbound/inbound repatriation to/from Israel, full paperwork</div>
                  <div dir="ltr" className="text-sm">Репатриация в/из Израиля, полный пакет документов</div>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <a href="https://www.homeland-international.com" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Website
                  </a>
                </Button>
                <p className="text-xs text-muted-foreground" dir="rtl">נקודת כניסה כשנקודת המוצא בחו"ל</p>
              </CardContent>
            </Card>

            {/* עלי שלכת */}
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle className="text-lg">
                  <div dir="rtl" className="mb-2">קבורה אזרחית/אלטרנטיבית</div>
                  <div dir="ltr" className="text-base font-normal mb-2">Civil/Alternative Burial</div>
                  <div dir="ltr" className="text-base font-normal">Гражданское/альтернативное погребение</div>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div dir="rtl" className="font-semibold mb-1">עלי שלכת</div>
                  <div dir="ltr" className="text-sm mb-1">Aley Shalechet</div>
                  <div dir="ltr" className="text-sm mb-2">Aley Shalechet</div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="text-sm text-muted-foreground" dir="rtl">מספר אתרים בארץ</span>
                    <span className="text-sm text-muted-foreground">•</span>
                    <span className="text-sm text-muted-foreground">Multiple sites in Israel</span>
                    <span className="text-sm text-muted-foreground">•</span>
                    <span className="text-sm text-muted-foreground">Несколько площадок по Израилю</span>
                  </div>
                </div>
                <div className="pt-2 border-t">
                  <div dir="rtl" className="text-sm mb-1">קבורה אזרחית, קרמציה, טקס מותאם</div>
                  <div dir="ltr" className="text-sm mb-1">Civil burial, cremation, personalized ceremonies</div>
                  <div dir="ltr" className="text-sm">Гражданские похороны, кремация, индивидуальные церемонии</div>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <a href="https://www.aleyshalechet.co.il" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Website
                  </a>
                </Button>
                <p className="text-xs text-muted-foreground" dir="rtl">פתוח לכל דתות/עדות; מתאים גם לנוצרים אזרחיים</p>
              </CardContent>
            </Card>
          </div>

          {/* שלבי התהליך */}
          <div className="mt-8 p-6 bg-muted/50 rounded-lg">
            <h3 className="text-xl font-semibold mb-4 text-center" dir="rtl">שלבי התהליך לקבורה נוצרית</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="font-semibold" dir="rtl">אימות זרם וקשר כנסייתי</div>
                <div className="text-sm">Identify denomination & church liaison</div>
                <div className="text-sm">Определить конфессию и контакт в церкви</div>
              </div>
              <div className="space-y-2">
                <div className="font-semibold" dir="rtl">מסמכים רפואיים/משפטיים</div>
                <div className="text-sm">Medical/legal documents</div>
                <div className="text-sm">Медицинские/юридические документы</div>
              </div>
              <div className="space-y-2">
                <div className="font-semibold" dir="rtl">בחירת בית עלמין/מיקום</div>
                <div className="text-sm">Choose cemetery/location</div>
                <div className="text-sm">Выбор кладбища/места</div>
              </div>
              <div className="space-y-2">
                <div className="font-semibold" dir="rtl">טקס וכומר/חזנות</div>
                <div className="text-sm">Ceremony & clergy</div>
                <div className="text-sm">Церемония и духовенство</div>
              </div>
              <div className="space-y-2">
                <div className="font-semibold" dir="rtl">לוגיסטיקה והובלה</div>
                <div className="text-sm">Logistics & transport</div>
                <div className="text-sm">Логистика и транспорт</div>
              </div>
              <div className="space-y-2">
                <div className="font-semibold" dir="rtl">רפטריאציה (אם רלוונטי)</div>
                <div className="text-sm">Repatriation (if relevant)</div>
                <div className="text-sm">Репатриация (если необходимо)</div>
              </div>
            </div>
          </div>
        </div>

        {/* עמותות ליווי */}
        <div className="max-w-4xl mx-auto mb-12">
          <h2 className="text-3xl font-bold mb-6 text-center" dir="rtl">עמותות תכנון סוף-חיים וליווי משפחות</h2>
          <div className="space-y-4">
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle className="text-xl" dir="rtl">עמותת עתים</CardTitle>
              </CardHeader>
              <CardContent dir="rtl">
                <p className="mb-4">הכוונה לקבורה אזרחית, סיוע בצוואות ובחירת בית עלמין</p>
                <Button variant="outline" size="sm" asChild className="w-full">
                  <a href="https://itim.org.il" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4 ml-2" />
                    אתר עמותת עתים
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="card-elevated">
              <CardHeader>
                <CardTitle className="text-xl" dir="rtl">מנוחה נכונה לכולם</CardTitle>
              </CardHeader>
              <CardContent dir="rtl">
                <p className="mb-4">נגישות לחלופות קבורה שוויוניות, ליווי אישי וחבילה של שירותים עד קבורה בפועל</p>
                <Button variant="outline" size="sm" asChild className="w-full">
                  <a href="https://mn-lekulam.org" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4 ml-2" />
                    אתר העמותה
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="card-elevated">
              <CardHeader>
                <CardTitle className="text-xl" dir="rtl">ישראל חופשית</CardTitle>
              </CardHeader>
              <CardContent dir="rtl">
                <p>מלווה משפחות בתכנון קבורה חילונית בכל הארץ</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* ליווי אלטרנטיבי */}
        <div className="max-w-4xl mx-auto mb-12">
          <Card className="card-elevated">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-3" dir="rtl">
                <Users className="h-8 w-8 text-primary" />
                ליווי אלטרנטיבי ומשלים בתהליך
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4" dir="rtl">
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1 text-xl">•</span>
                  <span className="text-lg">אפשרות לליווי רגשי, רוחני וקהילתי – מתנדבים, אנשי מקצוע, חיבור למשפחות דומות</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1 text-xl">•</span>
                  <span className="text-lg">סיוע בהוצאת טפסים (רישיון פטירה, רישום קבורה, תעודת זהות/אישור תשלום)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1 text-xl">•</span>
                  <span className="text-lg">מענה לשאלות על מימון דמי קבורה מול ביטוח לאומי</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1 text-xl">•</span>
                  <span className="text-lg">סיוע בתיעוד/אפיון רצון הנפטר בטקס (הספדים, קריאה חופשית, בחירת עיצוב)</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* דגשים חשובים */}
        <div className="max-w-4xl mx-auto mb-12">
          <Card className="card-elevated bg-primary/5">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-3" dir="rtl">
                <FileText className="h-8 w-8 text-primary" />
                דגשים חשובים לקבורה אזרחית
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4" dir="rtl">
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1 text-xl">•</span>
                  <span className="text-lg">קבורה אזרחית/אלטרנטיבית מאפשרת טקס חילוני, אישי, מוזיקלי, ברוח יהדות מתקדמת או דתות אחרות – לפי רצון מלא של הנפטר/המשפחה</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1 text-xl">•</span>
                  <span className="text-lg">התהליך ממומן ברובו ע"י המדינה (עבור תושבי ישראל) ובכל מקרה חובה להתעדכן בזכאות מול הגוף המטפל</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1 text-xl">•</span>
                  <span className="text-lg">מומלץ להסדיר מראש – לרבות הסכם כתוב, עדכון צוואה, רכישת חלקה/שמירת מקום, ותיאום מול בני המשפחה</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1 text-xl">•</span>
                  <span className="text-lg">הקבורה חייבת להיות בבית עלמין ציבורי ומורשה (לא פרטי!) – בשקיפות ובפיקוח המדינה</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* קישור למשרד הדתות */}
        <div className="max-w-4xl mx-auto mb-12">
          <Card className="card-elevated bg-accent/10">
            <CardHeader>
              <CardTitle className="text-xl" dir="rtl">מידע נוסף ממשרד הדתות</CardTitle>
            </CardHeader>
            <CardContent dir="rtl">
              <p className="mb-4">חוברת מידע למשפחת הנפטר מאת המשרד לשירותי דת</p>
              <Button variant="default" size="lg" asChild className="w-full">
                <a 
                  href="https://www.gov.il/BlobFolder/reports/an_information_booklet_for_the_family_of_the_deceased/he/an_information_booklet_for_the_family_of_the_deceased.pdf" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <FileText className="h-5 w-5 ml-2" />
                  חוברת מידע למשפחת הנפטר
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* פנייה לעמותה */}
        <div className="max-w-4xl mx-auto">
          <Card className="card-elevated bg-gradient-to-br from-primary/10 to-accent/10">
            <CardContent className="pt-6 text-center" dir="rtl">
              <Heart className="h-12 w-12 text-primary mx-auto mb-4" />
              <p className="text-xl font-semibold mb-2">לכל שאלה, ייעוץ או הכוונה</p>
              <p className="text-lg text-muted-foreground">פנו לעמותת משעול החיים, או לגופים, לעמותות ולחברות הרשומות לעיל</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Patient Support Agreement Form Modal */}
      {showAgreementForm && (
        <PatientSupportAgreementForm onClose={() => setShowAgreementForm(false)} />
      )}
    </div>
  );
}
