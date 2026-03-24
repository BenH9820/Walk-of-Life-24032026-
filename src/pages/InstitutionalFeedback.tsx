import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "sonner";
import { Star, Globe, ChevronRight, ChevronLeft, CheckCircle, Heart } from "lucide-react";
import logoMain from "@/assets/logo-main.png";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type FeedbackLanguage = 'he' | 'en';
type InstitutionType = 'hospital' | 'hospice' | 'community' | 'social' | 'other' | '';

const translations = {
  he: {
    dir: 'rtl' as const,
    selectLanguage: 'בחר שפה',
    title: 'משוב מוסדי',
    subtitle: 'עמותת משעול החיים ע.ר. 58-0767721',
    intro: 'תודה שאתם מקדישים זמן לשתף את נקודת המבט המקצועית שלכם. המשוב שלכם מסייע לנו לשפר את שיתוף הפעולה ולחזק את התמיכה שאנו מעניקים למטופלים, למשפחות ולמוסדות השותפים.',
    institutionName: 'שם המוסד',
    institutionNamePlaceholder: 'הזינו את שם המוסד',
    respondentName: 'שם הממלא',
    respondentNamePlaceholder: 'הזינו את שמכם',
    respondentPhone: 'טלפון נייד ליצירת קשר',
    respondentPhonePlaceholder: 'מספר טלפון',
    respondentEmail: 'כתובת אימייל',
    respondentEmailPlaceholder: 'הזינו כתובת אימייל',
    institutionQuestion: 'מאיזה סוג מוסד אתם משיבים?',
    hospital: 'בית חולים / מרכז רפואי',
    hospice: 'הוספיס / יחידה פליאטיבית',
    community: 'שירותי בריאות קהילתיים',
    social: 'שירותים חברתיים / עמותה',
    other: 'אחר',
    section1Title: 'שיתוף פעולה עם המוסד',
    section1Desc: 'דרגו את ההיבטים הבאים של שיתוף הפעולה עם עמותת משעול החיים:',
    rating1: 'בהירות תפקידים וגבולות',
    rating2: 'היענות וזמינות',
    rating3: 'התנהלות מקצועית של המתנדבים',
    rating4: 'תרומה לרציפות הטיפול',
    section2Title: 'תרומה למטופל ולמשפחה',
    section2Question: 'מנקודת מבטכם, כיצד תרמה עמותת משעול החיים למטופל ו/או למשפחה במהלך הטיפול?',
    section2Placeholder: 'שתפו את התצפיות שלכם...',
    section3Title: 'שילוב המתנדבים',
    section3Question: 'כיצד השתלבו מתנדבי העמותה בעבודת הצוות שלכם?',
    section3Placeholder: 'תארו את חוויית השילוב...',
    section4Title: 'ערך מוסדי',
    section4Question: 'באילו דרכים, אם בכלל, תמכה עמותת משעול החיים או הקלה על עבודת המוסד שלכם?',
    section4Placeholder: 'שתפו דוגמאות או תובנות...',
    section5Title: 'שיפור ומיטוב',
    section5Question: 'האם יש דבר אחד שנוכל לשפר כדי לחזק את שיתוף הפעולה עם המוסד שלכם?',
    section5Placeholder: 'הצעות לשיפור...',
    section6Title: 'הערות נוספות',
    section6Question: 'הערות, תובנות או המלצות נוספות',
    section6Placeholder: 'כל דבר נוסף שתרצו לשתף...',
    consentTitle: 'שימוש במשוב',
    consentInternal: 'המשוב ישמש ללמידה פנימית בלבד',
    consentQuote: 'ניתן להשתמש בציטוטים אנונימיים לדוחות או מצגות מקצועיות',
    consentPrivate: 'אנא אל תשתמשו מעבר לסקירה פנימית',
    optional: 'אופציונלי',
    required: 'חובה',
    submit: 'שלח משוב',
    submitting: 'שולח...',
    selectInstitution: 'אנא בחרו את סוג המוסד',
    thankYouTitle: 'תודה על שיתוף הפעולה',
    thankYouMessage: 'אנו מעריכים את הזמן ואת השותפות שלכם. התובנות שלכם מעצבות ישירות את אופן שיתוף הפעולה שלנו עם מוסדות ברחבי ישראל.',
    donationCta: 'רוצים לתמוך בפעילות העמותה?',
    donationButton: 'לתרומה לעמותה',
    backToSite: 'חזרה לאתר',
    footerText: 'עמותת משעול החיים – נותנים כבוד לחיים',
  },
  en: {
    dir: 'ltr' as const,
    selectLanguage: 'Select Language',
    title: 'Institutional Feedback',
    subtitle: 'Walk of Life Foundation (Reg. 58-0767721)',
    intro: 'Thank you for taking the time to share your professional perspective. Your feedback helps us improve collaboration and strengthen the support we provide to patients, families, and partner institutions.',
    institutionName: 'Institution Name',
    institutionNamePlaceholder: 'Enter institution name',
    respondentName: 'Your Name',
    respondentNamePlaceholder: 'Enter your name',
    respondentPhone: 'Mobile Phone',
    respondentPhonePlaceholder: 'Phone number',
    respondentEmail: 'Email Address',
    respondentEmailPlaceholder: 'Enter email address',
    institutionQuestion: 'What type of institution are you responding from?',
    hospital: 'Hospital / Medical Center',
    hospice: 'Hospice / Palliative Unit',
    community: 'Community Health Service',
    social: 'Social Services / NGO',
    other: 'Other',
    section1Title: 'Collaboration with the Institution',
    section1Desc: 'Please rate the following aspects of your collaboration with Walk of Life:',
    rating1: 'Clarity of roles and boundaries',
    rating2: 'Responsiveness and availability',
    rating3: 'Professional conduct of volunteers',
    rating4: 'Contribution to continuity of care',
    section2Title: 'Contribution to Patient & Family',
    section2Question: 'From your perspective, how did Walk of Life contribute to the patient and/or family during care?',
    section2Placeholder: 'Share your observations...',
    section3Title: 'Volunteer Integration',
    section3Question: "How did the foundation's volunteers integrate with your team's work?",
    section3Placeholder: 'Describe the integration experience...',
    section4Title: 'Institutional Value',
    section4Question: 'In what ways, if any, did Walk of Life support or ease the work of your institution?',
    section4Placeholder: 'Share examples or insights...',
    section5Title: 'Improvement & Optimization',
    section5Question: 'Is there one thing we could improve to strengthen collaboration with your institution?',
    section5Placeholder: 'Suggestions for improvement...',
    section6Title: 'Additional Notes',
    section6Question: 'Any additional comments, insights, or recommendations',
    section6Placeholder: 'Anything else you would like to share...',
    consentTitle: 'Consent for Use',
    consentInternal: 'Feedback may be used for internal learning only',
    consentQuote: 'Anonymous quotes may be used for professional reports or presentations',
    consentPrivate: 'Please do not use beyond internal review',
    optional: 'Optional',
    required: 'Required',
    submit: 'Submit Feedback',
    submitting: 'Submitting...',
    selectInstitution: 'Please select your institution type',
    thankYouTitle: 'Thank You for Your Partnership',
    thankYouMessage: 'We appreciate your time and partnership. Your insights directly shape how we collaborate with institutions across Israel.',
    donationCta: 'Want to support the foundation\'s work?',
    donationButton: 'Donate to the Foundation',
    backToSite: 'Back to Site',
    footerText: 'Walk of Life Foundation – Giving Dignity to Life',
  },
};

const languageNames: Record<FeedbackLanguage, string> = {
  he: 'עברית',
  en: 'English',
};

const InstitutionalFeedback = () => {
  const navigate = useNavigate();

  const [language, setLanguage] = useState<FeedbackLanguage>('he');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
  const [institutionType, setInstitutionType] = useState<InstitutionType>('');
  const [institutionName, setInstitutionName] = useState('');
  const [respondentName, setRespondentName] = useState('');
  const [phonePrefix, setPhonePrefix] = useState('050');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [respondentEmail, setRespondentEmail] = useState('');
  const [ratings, setRatings] = useState({ clarity: 0, responsiveness: 0, conduct: 0, continuity: 0 });
  const [patientContribution, setPatientContribution] = useState('');
  const [volunteerIntegration, setVolunteerIntegration] = useState('');
  const [institutionalValue, setInstitutionalValue] = useState('');
  const [improvement, setImprovement] = useState('');
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [consent, setConsent] = useState<'internal' | 'quote' | 'private'>('internal');

  const t = translations[language];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!institutionType) {
      toast.error(t.selectInstitution);
      return;
    }

    setSubmitting(true);

    try {
      const feedbackData = {
        institution_type: institutionType,
        institution_name: institutionName || null,
        respondent_name: respondentName || null,
        respondent_contact: phoneNumber ? `${phonePrefix}${phoneNumber}` : (respondentEmail || null),
        clarity_rating: ratings.clarity > 0 ? ratings.clarity : null,
        responsiveness_rating: ratings.responsiveness > 0 ? ratings.responsiveness : null,
        conduct_rating: ratings.conduct > 0 ? ratings.conduct : null,
        continuity_rating: ratings.continuity > 0 ? ratings.continuity : null,
        patient_contribution: patientContribution || null,
        volunteer_integration: volunteerIntegration || null,
        institutional_value: institutionalValue || null,
        improvement: improvement || null,
        additional_notes: additionalNotes || null,
        consent_type: consent,
        language: language,
        status: "completed",
      };

      const { error } = await supabase
        .from("institutional_feedback")
        .insert(feedbackData);

      if (error) throw error;

      // Send email notification
      try {
        await supabase.functions.invoke('send-institutional-feedback', {
          body: {
            institutionType,
            institutionName,
            respondentName,
            respondentContact: phoneNumber ? `${phonePrefix}${phoneNumber}` : respondentEmail,
            ratings,
            patientContribution,
            volunteerIntegration,
            institutionalValue,
            improvement,
            additionalNotes,
            consentType: consent,
            language,
          }
        });
      } catch (emailError) {
        console.error("Error sending email notification:", emailError);
        // Don't fail the submission if email fails
      }

      setSubmitted(true);
      toast.success(t.thankYouTitle);
    } catch (error: any) {
      console.error("Error submitting survey:", error);
      toast.error(language === 'he' ? 'שגיאה בשליחת המשוב' : 'Error submitting feedback');
    } finally {
      setSubmitting(false);
    }
  };

  const StarRating = ({ value, onChange }: { value: number; onChange: (v: number) => void }) => (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          className="transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-primary/50 rounded"
        >
          <Star
            className={`w-6 h-6 ${
              star <= value ? "fill-primary text-primary" : "text-muted-foreground/30"
            }`}
          />
        </button>
      ))}
    </div>
  );

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-primary/5 p-4" dir={t.dir}>
        <Card className="max-w-md w-full text-center shadow-lg border-0">
          <CardContent className="pt-8 pb-8">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-2xl font-semibold mb-4">{t.thankYouTitle}</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">{t.thankYouMessage}</p>
            
            {/* Donation CTA */}
            <div className="p-4 bg-primary/5 rounded-lg border border-primary/10 mb-4">
              <p className="text-sm text-muted-foreground mb-3">{t.donationCta}</p>
              <Button 
                onClick={() => window.open("https://wol.org.il/donate", "_blank")}
                className="bg-primary hover:bg-primary/90"
              >
                <Heart className="w-4 h-4 ml-2 fill-current" />
                {t.donationButton}
              </Button>
            </div>

            <Button 
              onClick={() => navigate("/")} 
              variant="outline"
            >
              {language === 'he' ? (
                <>
                  <ChevronRight className="w-4 h-4 ml-2" />
                  {t.backToSite}
                </>
              ) : (
                <>
                  {t.backToSite}
                  <ChevronLeft className="w-4 h-4 mr-2" />
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-background to-primary/5 py-6 px-4" dir={t.dir}>
      <div className="container max-w-2xl mx-auto">
        {/* Language Selector */}
        <div className="flex justify-center mb-6">
          <Select value={language} onValueChange={(v) => setLanguage(v as FeedbackLanguage)}>
            <SelectTrigger className="w-40 bg-background">
              <Globe className="w-4 h-4 opacity-50" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {(Object.keys(languageNames) as FeedbackLanguage[]).map((lang) => (
                <SelectItem key={lang} value={lang}>
                  {languageNames[lang]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Card className="shadow-lg border-0">
          <CardHeader className="text-center pb-4 border-b">
            <img 
              src={logoMain} 
              alt="עמותת משעול החיים" 
              className="h-24 w-auto mx-auto mb-4"
            />
            <CardTitle className="text-xl sm:text-2xl">{t.title}</CardTitle>
            <CardDescription className="text-sm text-muted-foreground">{t.subtitle}</CardDescription>
          </CardHeader>
          
          <CardContent className="pt-6">
            {/* Intro Text */}
            <p className="text-sm text-muted-foreground leading-relaxed mb-6 p-4 bg-muted/30 rounded-lg">
              {t.intro}
            </p>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Institution Details */}
              <div className="space-y-4 p-4 bg-muted/10 rounded-lg border border-border">
                <div className="space-y-2">
                  <Label htmlFor="institutionName" className="text-sm font-medium">
                    {t.institutionName}
                  </Label>
                  <Input
                    id="institutionName"
                    value={institutionName}
                    onChange={(e) => setInstitutionName(e.target.value)}
                    placeholder={t.institutionNamePlaceholder}
                    className="bg-background"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="respondentName" className="text-sm font-medium">
                    {t.respondentName}
                  </Label>
                  <Input
                    id="respondentName"
                    value={respondentName}
                    onChange={(e) => setRespondentName(e.target.value)}
                    placeholder={t.respondentNamePlaceholder}
                    className="bg-background"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-medium">
                    {t.respondentPhone}
                  </Label>
                  <div className="flex gap-2">
                    <Input
                      id="respondentPhone"
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder={t.respondentPhonePlaceholder}
                      className="bg-background flex-1"
                      dir="ltr"
                    />
                    <Select value={phonePrefix} onValueChange={setPhonePrefix}>
                      <SelectTrigger className="w-24 bg-background">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="050">050</SelectItem>
                        <SelectItem value="051">051</SelectItem>
                        <SelectItem value="052">052</SelectItem>
                        <SelectItem value="053">053</SelectItem>
                        <SelectItem value="054">054</SelectItem>
                        <SelectItem value="055">055</SelectItem>
                        <SelectItem value="058">058</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="respondentEmail" className="text-sm font-medium">
                    {t.respondentEmail}
                  </Label>
                  <Input
                    id="respondentEmail"
                    type="email"
                    value={respondentEmail}
                    onChange={(e) => setRespondentEmail(e.target.value)}
                    placeholder={t.respondentEmailPlaceholder}
                    className="bg-background"
                    dir="ltr"
                  />
                </div>
              </div>
              <div className="space-y-3">
                <Label className="text-base font-medium">
                  {t.institutionQuestion} <span className="text-destructive">*</span>
                </Label>
                <RadioGroup
                  value={institutionType}
                  onValueChange={(v) => setInstitutionType(v as InstitutionType)}
                  className="space-y-2"
                >
                  {[
                    { value: 'hospital', label: t.hospital },
                    { value: 'hospice', label: t.hospice },
                    { value: 'community', label: t.community },
                    { value: 'social', label: t.social },
                    { value: 'other', label: t.other },
                  ].map((option) => (
                    <div key={option.value} className="flex items-center space-x-3 space-x-reverse p-3 rounded-lg border border-border hover:bg-accent/50 transition-colors cursor-pointer">
                      <RadioGroupItem value={option.value} id={option.value} />
                      <Label htmlFor={option.value} className="cursor-pointer flex-1">{option.label}</Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              {/* Section 1 - Collaboration Ratings */}
              <div className="space-y-4">
                <div>
                  <h3 className="text-base font-medium mb-1">{t.section1Title}</h3>
                  <p className="text-sm text-muted-foreground">{t.section1Desc}</p>
                </div>
                
                <div className="space-y-4 p-4 bg-muted/20 rounded-lg">
                  {[
                    { key: 'clarity', label: t.rating1 },
                    { key: 'responsiveness', label: t.rating2 },
                    { key: 'conduct', label: t.rating3 },
                    { key: 'continuity', label: t.rating4 },
                  ].map((item) => (
                    <div key={item.key} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <span className="text-sm">{item.label}</span>
                      <StarRating 
                        value={ratings[item.key as keyof typeof ratings]} 
                        onChange={(v) => setRatings({ ...ratings, [item.key]: v })} 
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 2 - Patient Contribution */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <h3 className="text-base font-medium">{t.section2Title}</h3>
                  <span className="text-xs text-muted-foreground">{t.optional}</span>
                </div>
                <p className="text-sm text-muted-foreground mb-2">{t.section2Question}</p>
                <Textarea
                  value={patientContribution}
                  onChange={(e) => setPatientContribution(e.target.value)}
                  placeholder={t.section2Placeholder}
                  rows={3}
                  className="resize-none"
                />
              </div>

              {/* Section 3 - Volunteer Integration */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <h3 className="text-base font-medium">{t.section3Title}</h3>
                  <span className="text-xs text-muted-foreground">{t.optional}</span>
                </div>
                <p className="text-sm text-muted-foreground mb-2">{t.section3Question}</p>
                <Textarea
                  value={volunteerIntegration}
                  onChange={(e) => setVolunteerIntegration(e.target.value)}
                  placeholder={t.section3Placeholder}
                  rows={3}
                  className="resize-none"
                />
              </div>

              {/* Section 4 - Institutional Value */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <h3 className="text-base font-medium">{t.section4Title}</h3>
                  <span className="text-xs text-muted-foreground">{t.optional}</span>
                </div>
                <p className="text-sm text-muted-foreground mb-2">{t.section4Question}</p>
                <Textarea
                  value={institutionalValue}
                  onChange={(e) => setInstitutionalValue(e.target.value)}
                  placeholder={t.section4Placeholder}
                  rows={3}
                  className="resize-none"
                />
              </div>

              {/* Section 5 - Improvement */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <h3 className="text-base font-medium">{t.section5Title}</h3>
                  <span className="text-xs text-muted-foreground">{t.optional}</span>
                </div>
                <p className="text-sm text-muted-foreground mb-2">{t.section5Question}</p>
                <Textarea
                  value={improvement}
                  onChange={(e) => setImprovement(e.target.value)}
                  placeholder={t.section5Placeholder}
                  rows={2}
                  className="resize-none"
                />
              </div>

              {/* Section 6 - Additional Notes */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <h3 className="text-base font-medium">{t.section6Title}</h3>
                  <span className="text-xs text-muted-foreground">{t.optional}</span>
                </div>
                <p className="text-sm text-muted-foreground mb-2">{t.section6Question}</p>
                <Textarea
                  value={additionalNotes}
                  onChange={(e) => setAdditionalNotes(e.target.value)}
                  placeholder={t.section6Placeholder}
                  rows={2}
                  className="resize-none"
                />
              </div>

              {/* Section 7 - Consent */}
              <div className="space-y-3 p-4 bg-muted/20 rounded-lg border border-border">
                <Label className="text-base font-medium block">{t.consentTitle}</Label>
                <RadioGroup
                  value={consent}
                  onValueChange={(v) => setConsent(v as typeof consent)}
                  className="space-y-2"
                >
                  <div className="flex items-start space-x-3 space-x-reverse">
                    <RadioGroupItem value="internal" id="consent-internal" className="mt-1" />
                    <Label htmlFor="consent-internal" className="cursor-pointer text-sm leading-relaxed">{t.consentInternal}</Label>
                  </div>
                  <div className="flex items-start space-x-3 space-x-reverse">
                    <RadioGroupItem value="quote" id="consent-quote" className="mt-1" />
                    <Label htmlFor="consent-quote" className="cursor-pointer text-sm leading-relaxed">{t.consentQuote}</Label>
                  </div>
                  <div className="flex items-start space-x-3 space-x-reverse">
                    <RadioGroupItem value="private" id="consent-private" className="mt-1" />
                    <Label htmlFor="consent-private" className="cursor-pointer text-sm leading-relaxed">{t.consentPrivate}</Label>
                  </div>
                </RadioGroup>
              </div>

              <Button 
                type="submit" 
                className="w-full h-12 text-base" 
                disabled={submitting || !institutionType}
              >
                {submitting ? t.submitting : t.submit}
              </Button>
            </form>
          </CardContent>

          {/* Subtle Footer */}
          <div className="px-6 py-4 border-t bg-muted/10 text-center">
            <p className="text-xs text-muted-foreground">{t.footerText}</p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default InstitutionalFeedback;
