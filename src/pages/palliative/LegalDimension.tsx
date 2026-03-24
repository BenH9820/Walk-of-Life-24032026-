import { Scale, ArrowRight, ArrowLeft, FileText, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import NewsTicker from '@/components/palliative/NewsTicker';

export default function LegalDimension() {
  const { language } = useLanguage();
  const isRtl = language === 'he' || language === 'ar';
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;

  return (
    <div className="min-h-screen bg-gradient-to-b from-muted/30 to-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 py-10 sm:py-14 md:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/gradient-bg.jpg')] opacity-5 bg-cover bg-center" />
        
        <div className="container relative">
          <Link to="/palliative-care" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-6 transition-colors">
            <BackArrow className="h-4 w-4" />
            {language === 'en' ? 'Back to Palliative Care Center' : 'חזרה למרכז הטיפול הפליאטיבי'}
          </Link>
          
          <div className="max-w-4xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 bg-purple-600 text-white rounded-2xl">
                <Scale className="h-12 w-12" />
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gradient font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                ⚖️ {language === 'en' ? 'Legal & Rights Dimension' : 'הממד המשפטי והזכויות'}
              </h1>
            </div>
            <p className="text-xl text-muted-foreground font-assistant leading-relaxed" dir={isRtl ? 'rtl' : 'ltr'}>
              {language === 'en' 
                ? 'Law by Your Side – Rights, documents, and legal matters'
                : 'חוק לצד האדם – זכויות, מסמכים ומשפט'}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container py-16">
        <div className="max-w-4xl mx-auto space-y-12">
          
          {/* Introduction Card */}
          <Card className="border-2 border-purple-500 shadow-lg">
            <CardHeader className="bg-muted/30">
              <CardTitle className="text-2xl text-foreground font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                {language === 'en' ? 'Purpose of the Legal Dimension' : 'מטרת הממד המשפטי'}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4 font-assistant text-lg leading-relaxed" dir={isRtl ? 'rtl' : 'ltr'}>
              <p>
                {language === 'en'
                  ? 'The legal and rights dimension in palliative care deals with protecting patient rights, preparing important legal documents, and helping navigate the bureaucratic system. The goal is to ensure the patient maintains their dignity, their right to make decisions, and their legal rights.'
                  : 'הממד המשפטי והזכויות בטיפול הפליאטיבי עוסק בהגנה על זכויות המטופל, בהכנת מסמכים משפטיים חשובים, ובסיוע בניווט במערכת הבירוקרטית. המטרה היא להבטיח שהמטופל ישמור על כבודו, על זכותו לקבלת החלטות, ועל זכויותיו החוקיות.'}
              </p>
              <p className="font-semibold text-primary">
                {language === 'en'
                  ? 'Support includes assistance in preparing wills, powers of attorney, advance directives, and national insurance rights.'
                  : 'הליווי כולל סיוע בעריכת צוואות, יפויי כוח, הנחיות מקדימות, וזכויות ביטוח לאומי.'}
              </p>
            </CardContent>
          </Card>

          {/* Main Documents Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-purple-200 hover:shadow-xl transition-shadow">
              <CardHeader className="bg-purple-50">
                <div className="flex items-center gap-3">
                  <FileText className="h-8 w-8 text-purple-600" />
                  <CardTitle className="text-xl font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                    {language === 'en' ? 'Essential Legal Documents' : 'מסמכים משפטיים חיוניים'}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6 font-assistant space-y-4" dir={isRtl ? 'rtl' : 'ltr'}>
                <div className="space-y-3">
                  <div className="p-3 bg-purple-50 rounded-lg">
                    <h4 className="font-bold text-purple-800 mb-1">📄 {language === 'en' ? 'Will' : 'צוואה'}</h4>
                    <p className="text-sm">{language === 'en' ? 'Property distribution, inheritance, responsibility for minor children' : 'חלוקת רכוש, ירושה, אחריות על ילדים קטינים'}</p>
                  </div>
                  
                  <div className="p-3 bg-purple-50 rounded-lg">
                    <h4 className="font-bold text-purple-800 mb-1">📋 {language === 'en' ? 'Continuing Power of Attorney' : 'יפוי כוח מתמשך'}</h4>
                    <p className="text-sm">{language === 'en' ? 'Appointing a representative to make decisions in case of incapacity' : 'מינוי נציג לקבלת החלטות במקרה של חוסר יכולת'}</p>
                  </div>
                  
                  <div className="p-3 bg-purple-50 rounded-lg">
                    <h4 className="font-bold text-purple-800 mb-1">🏥 {language === 'en' ? 'Medical Power of Attorney' : 'יפוי כוח רפואי'}</h4>
                    <p className="text-sm">{language === 'en' ? 'Instructions regarding medical treatment and medical decisions' : 'הנחיות לגבי טיפול רפואי והחלטות רפואיות'}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-purple-200 hover:shadow-xl transition-shadow">
              <CardHeader className="bg-purple-50">
                <div className="flex items-center gap-3">
                  <Shield className="h-8 w-8 text-purple-600" />
                  <CardTitle className="text-xl font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                    {language === 'en' ? 'Legal Rights' : 'זכויות חוקיות'}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6 font-assistant space-y-3" dir={isRtl ? 'rtl' : 'ltr'}>
                <ul className="space-y-2 mr-4">
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Right to receive proper medical care' : 'זכות לקבל טיפול רפואי הולם'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Right to make decisions about treatment' : 'זכות לקבל החלטות על הטיפול'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Right to refuse treatment' : 'זכות לסרב לטיפול'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Right to privacy and medical confidentiality' : 'זכות לפרטיות ולסודיות רפואית'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 mt-1">•</span>
                    <span>{language === 'en' ? 'National insurance rights and benefits' : 'זכויות ביטוח לאומי ותמיכות'}</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Legal Topics Card */}
          <Card className="border-purple-200 shadow-lg">
            <CardHeader className="bg-purple-50">
              <CardTitle className="text-2xl text-foreground font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                {language === 'en' ? 'Key Legal Topics' : 'נושאים משפטיים מרכזיים'}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 font-assistant" dir={isRtl ? 'rtl' : 'ltr'}>
              <div className="space-y-6">
                <div className="p-5 bg-white rounded-lg border border-purple-200">
                  <h3 className="font-bold text-purple-800 text-lg mb-2 flex items-center gap-2">
                    <span className="text-2xl">📜</span>
                    {language === 'en' ? 'Dying Patient Law (2005)' : 'חוק החולה הנוטה למות (2005)'}
                  </h3>
                  <p className="mb-2">{language === 'en' ? 'Law regulating patient rights at end of life, including advance directives and right to refuse treatment' : 'חוק המסדיר את זכויות המטופל בסוף החיים, כולל הנחיות מקדימות וזכות לסרב לטיפול'}</p>
                  <ul className="text-sm space-y-1 mr-4 mt-2">
                    <li className="flex items-start gap-2">
                      <span>•</span>
                      <span>{language === 'en' ? 'Definition of "dying patient"' : 'הגדרת "חולה נוטה למות"'}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span>•</span>
                      <span>{language === 'en' ? 'Advance directives for medical treatment' : 'הנחיות מקדימות לטיפול רפואי'}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span>•</span>
                      <span>{language === 'en' ? 'Right to refuse life-prolonging treatment' : 'זכות לסרב לטיפול מאריך חיים'}</span>
                    </li>
                  </ul>
                </div>
                
                <div className="p-5 bg-white rounded-lg border border-purple-200">
                  <h3 className="font-bold text-purple-800 text-lg mb-2 flex items-center gap-2">
                    <span className="text-2xl">💰</span>
                    {language === 'en' ? 'Financial Rights and National Insurance' : 'זכויות כלכליות וביטוח לאומי'}
                  </h3>
                  <p className="mb-2">{language === 'en' ? 'Financial support, benefits, and special conditions for patients with serious illnesses' : 'תמיכות כספיות, גמלאות ותנאים מיוחדים למטופלים במחלות קשות'}</p>
                  <ul className="text-sm space-y-1 mr-4 mt-2">
                    <li className="flex items-start gap-2">
                      <span>•</span>
                      <span>{language === 'en' ? 'Nursing allowance' : 'גמלת סיעוד'}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span>•</span>
                      <span>{language === 'en' ? 'Disability allowance' : 'גמלת נכות'}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span>•</span>
                      <span>{language === 'en' ? 'Unemployment benefits for caregiving parent' : 'דמי אבטלה במקרה של הורה מטפל'}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span>•</span>
                      <span>{language === 'en' ? 'Medication basket and medical equipment subsidies' : 'סל תרופות וסבסוד ציוד רפואי'}</span>
                    </li>
                  </ul>
                </div>
                
                <div className="p-5 bg-white rounded-lg border border-purple-200">
                  <h3 className="font-bold text-purple-800 text-lg mb-2 flex items-center gap-2">
                    <span className="text-2xl">🏛️</span>
                    {language === 'en' ? 'Guardianship and Legal Representation' : 'אפוטרופסות וייצוג משפטי'}
                  </h3>
                  <p className="mb-2">{language === 'en' ? 'Appointing a guardian or representative in cases of incapacity' : 'מינוי אפוטרופוס או בא כוח במקרים של חוסר כושר'}</p>
                  <ul className="text-sm space-y-1 mr-4 mt-2">
                    <li className="flex items-start gap-2">
                      <span>•</span>
                      <span>{language === 'en' ? 'General / Limited guardian' : 'אפוטרופוס כללי / מוגבל'}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span>•</span>
                      <span>{language === 'en' ? 'Medical / Property / General power of attorney' : 'יפוי כוח רפואי / רכושי / כללי'}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span>•</span>
                      <span>{language === 'en' ? 'Court guardian appointment process' : 'הליך מינוי אפוטרופוס בבית משפט'}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Important Note Card */}
          <Card className="border-purple-200 bg-purple-50 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl text-foreground font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                ⚠️ {language === 'en' ? 'Important to Know' : 'חשוב לדעת'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 font-assistant text-lg" dir={isRtl ? 'rtl' : 'ltr'}>
              <p className="font-semibold">
                {language === 'en' ? 'Preparing legal documents is a personal and complex process. It is recommended to consult:' : 'הכנת מסמכים משפטיים היא תהליך אישי ומורכב. מומלץ להיעזר ב:'}
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3 p-4 bg-white rounded-lg">
                  <span className="text-2xl">⚖️</span>
                  <div>
                    <strong className="text-purple-800">{language === 'en' ? 'Specialized Lawyer' : 'עורך דין מתמחה'}</strong>
                    <p className="text-sm mt-1">{language === 'en' ? 'In family law, inheritance, and patient rights' : 'בדיני משפחה, ירושה וזכויות מטופלים'}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-4 bg-white rounded-lg">
                  <span className="text-2xl">👔</span>
                  <div>
                    <strong className="text-purple-800">{language === 'en' ? 'Social Worker' : 'עובד/ת סוציאלי/ת'}</strong>
                    <p className="text-sm mt-1">{language === 'en' ? 'Support with national insurance and government offices' : 'ליווי בתהליכים מול ביטוח לאומי ומשרדי ממשלה'}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-4 rounded-lg border border-purple-200 mt-4">
                <p className="text-base">
                  💡 <strong>{language === 'en' ? 'Tip:' : 'טיפ:'}</strong> {language === 'en' ? 'It is recommended to handle legal documents as early as possible, while the patient is still able to make independent and clear decisions.' : 'מומלץ לטפל במסמכים המשפטיים בשלב מוקדם ככל האפשר, כאשר המטופל עדיין מסוגל לקבל החלטות באופן עצמאי ובהיר.'}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Call to Action */}
          <div className="text-center pt-8">
            <Link to="/palliative-care">
              <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white font-assistant text-lg px-8">
                {language === 'en' ? 'Back to All Dimensions' : 'חזרה לכל הממדים'}
                <BackArrow className={`${isRtl ? 'mr-2' : 'ml-2'} h-5 w-5`} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* News Ticker */}
      <NewsTicker />
    </div>
  );
}
