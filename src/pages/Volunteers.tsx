import { Heart, UserPlus, Calendar, Award, FileText, Globe } from 'lucide-react';
import AmbassadorSection from '@/components/AmbassadorSection';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { useLanguage } from '@/contexts/LanguageContext';
import volunteersImage from '@/assets/volunteers.jpg';
import logoForm from '@/assets/logo-form.png';
import { useState, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { z } from 'zod';
import ConfidentialityForm from '@/components/ConfidentialityForm';
import SignatureCanvas from 'react-signature-canvas';


const volunteerSchema = z.object({
  firstName: z.string().min(2, 'שם פרטי חייב להכיל לפחות 2 תווים'),
  lastName: z.string().min(2, 'שם משפחה חייב להכיל לפחות 2 תווים'),
  idNumber: z.string().min(9, 'תעודת זהות חייבת להכיל לפחות 9 ספרות'),
  birthDate: z.string().min(1, 'יש להזין תאריך לידה'),
  address: z.string().min(5, 'כתובת חייבת להכיל לפחות 5 תווים'),
  phone: z.string().min(9, 'מספר טלפון לא תקין'),
  email: z.string().email('כתובת אימייל לא תקינה'),
  region: z.string().min(2, 'יש לבחור אזור מגורים'),
  volunteerTypes: z.array(z.string()).min(1, 'יש לבחור לפחות תחום אחד'),
});

export default function Volunteers() {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const signatureRef = useRef<SignatureCanvas>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfidentialityForm, setShowConfidentialityForm] = useState(false);
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    idNumber: '',
    birthDate: '',
    address: '',
    phone: '',
    email: '',
    region: '',
    volunteerTypes: [] as string[],
  });

  const volunteerTypesKeys = [
    'music', 'handyman', 'patientRights', 'legalConsultation', 'financialConsultation',
    'spiritualGuidance', 'wishGranting', 'mediators', 'alternativeMedicine', 'beautyTherapists',
    'patientCompanions', 'hairStylists', 'occupationalTherapists', 'massageTherapists', 'drivers',
    'palliativeNursing', 'stylists', 'socialWork', 'memoryAlbums', 'physiotherapists',
    'psychologists', 'socialMedia', 'photographers', 'palliativePhysicians', 'other'
  ];

  const regions = ['צפון', 'מרכז', 'דרום', 'ירושלים והסביבה'];

  const handleCheckboxChange = (type: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      volunteerTypes: checked
        ? [...prev.volunteerTypes, type]
        : prev.volunteerTypes.filter((t) => t !== type),
    }));
  };

  const clearSignature = () => {
    signatureRef.current?.clear();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!signatureRef.current || signatureRef.current.isEmpty()) {
      toast({
        title: 'שגיאה',
        description: 'יש לחתום על הטופס',
        variant: 'destructive',
      });
      return;
    }

    try {
      const validatedData = volunteerSchema.parse(formData);
      setIsSubmitting(true);
      console.log('Form data validated:', validatedData);

      const signatureData = signatureRef.current.toDataURL();
      console.log('Sending registration...');

      const response = await supabase.functions.invoke('send-volunteer-registration', {
        body: {
          ...validatedData,
          signature_data: signatureData,
        },
      });
      console.log('Registration response:', response);

      // Check for network/invoke errors first
      if (response.error) {
        console.error('Registration error:', response.error);
        throw new Error(response.error.message);
      }

      // Parse response data
      const result = response.data;
      console.log('Registration result:', result);
      
      // Check if the edge function returned success
      if (result && typeof result === 'object' && result.success === true) {
        toast({
          title: 'תודה שנרשמת להתנדבות בעמותת משעול החיים',
          description: 'קיבלנו את הפרטים שלך בהצלחה. בימים הקרובים ניצור איתך קשר לתיאום שיחת היכרות קצרה והתאמה לפי הזמן הפנוי והיכולות שלך. אצלנו אפשר גם להתנדב לפי משימות נקודתיות ולא חייבים התחייבות קבועה.\nלשאלות דחופות ניתן לפנות אלינו במייל office@wol.org.il או בטלפון 051-558-5368',
        });

        // Reset form
        setFormData({
          firstName: '',
          lastName: '',
          idNumber: '',
          birthDate: '',
          address: '',
          phone: '',
          email: '',
          region: '',
          volunteerTypes: [],
        });
        signatureRef.current?.clear();
      } else {
        // Edge function returned an error
        console.error('Registration failed with result:', result);
        throw new Error(result?.error || 'Failed to submit registration');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      if (error instanceof z.ZodError) {
        toast({
          title: 'שגיאה בטופס',
          description: error.errors[0].message,
          variant: 'destructive',
        });
      } else {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        console.error('Form submission error:', errorMessage);
        toast({
          title: 'שגיאה',
          description: `אירעה שגיאה בשליחת הטופס: ${errorMessage}`,
          variant: 'destructive',
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const content = {
    he: {
      title: 'הצטרף למשפחת עמותת משעול החיים',
      subtitle: 'עשה את ההבדל בחיי אנשים',
      intro1:
        'עמותת משעול החיים פועלת לקידום ותמיכה באיכות חייהם וזכויותיהם של חולים בגירים הנוטים למות ובני משפחותיהם, ללא הבדלי דת, גזע ומגדר.',
      intro2:
        'כמו כן, העמותה מקדמת בציבור בישראל את מודעות התמיכה הפליאטיבית הפועלת בהקלה על הסבל הפיזי והרגשי ובשיפור איכות החיים של המטופל.',
      thanksText:
        'אנחנו מודים לך על נכונותך להתנדב ולסייע לעמותת משעול החיים ובכך להקל, ולו במעט, על חיי חולים בסוף דרכם ובני משפחתם, בתקופה קשה ומאתגרת בחייהם.',
      formTitle: 'טופס רישום למתנדב',
      confidentialityFormButton: 'טופס שמירת סודיות ופרטיות',
      confidentialityNotice: 'לפני תחילת ההתנדבות, יש למלא את טופס שמירת הסודיות והפרטיות',
      firstName: 'שם פרטי',
      lastName: 'שם משפחה',
      idNumber: 'תעודת זהות',
      birthDate: 'תאריך לידה',
      address: 'כתובת',
      phone: 'סלולרי',
      email: 'אימייל',
      region: 'אזור מגורים',
      selectRegion: 'בחר אזור',
      volunteerAreas: 'אשמח להתנדב בנושאים או בתפקידים הבאים:',
      volunteerAreasDesc: 'נא לסמן ✓ ליד הנושא או המקצוע בהם את/ה מעוניינים',
      signature: 'חתימה דיגיטלית',
      signatureNotice: 'חתימה זו תחשב כחתימה ידנית לכל דבר ועניין',
      signatureLegal: 'אני מצהיר/ה כי החתימה האלקטרונית המצורפת להלן תחשב כחתימה ידנית לכל דבר ועניין, ויש לה תוקף משפטי מלא בהתאם לחוק החתימה האלקטרונית, התשס"א-2001.',
      clearSignature: 'נקה חתימה',
      submit: 'שלח טופס',
      submitting: 'שולח...',
    },
    en: {
      title: 'Join Our Volunteer Family',
      subtitle: 'Make a difference in people\'s lives',
      intro1:
        'Walk of Life Foundation promotes and supports the quality of life and rights of terminally ill adult patients and their families, regardless of religion, race, or gender.',
      intro2:
        'The organization also promotes public awareness of palliative support that works to alleviate physical and emotional suffering and improve patient quality of life.',
      thanksText:
        'We thank you for your willingness to volunteer and help Walk of Life Foundation, thereby easing the lives of terminally ill patients and their families during a difficult and challenging time.',
      formTitle: 'Volunteer Registration Form',
      confidentialityFormButton: 'Confidentiality and Privacy Form',
      confidentialityNotice: 'Before starting volunteering, please fill out the confidentiality and privacy form',
      firstName: 'First Name',
      lastName: 'Last Name',
      idNumber: 'ID Number',
      birthDate: 'Date of Birth',
      address: 'Address',
      phone: 'Phone',
      email: 'Email',
      region: 'Region',
      selectRegion: 'Select Region',
      volunteerAreas: 'I would like to volunteer in the following areas:',
      volunteerAreasDesc: 'Please check ✓ the areas you are interested in',
      signature: 'Digital Signature',
      signatureNotice: 'This signature will be considered as a handwritten signature for all purposes',
      signatureLegal: 'I declare that the electronic signature below will be considered as a handwritten signature for all purposes, and has full legal validity in accordance with the Electronic Signature Law, 2001.',
      clearSignature: 'Clear Signature',
      submit: 'Submit Form',
      submitting: 'Submitting...',
    },
  };

  const text = content[language as 'he' | 'en'] || content.en;

  const isHebrew = language === 'he';

  return (
    <div className="container py-12" dir={isHebrew ? 'rtl' : 'ltr'}>
      {/* Non-Hebrew: Section navigation */}
      {!isHebrew && (
        <div className="flex justify-center gap-4 mb-8 animate-fade-in">
          <a href="#volunteer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors">
            <UserPlus className="h-5 w-5" />
            {language === 'fr' ? 'Bénévole en Israël' : language === 'ru' ? 'Волонтёр в Израиле' : language === 'ar' ? 'متطوّع في إسرائيل' : 'Volunteer in Israel'}
          </a>
          <a href="#ambassador" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-primary text-primary font-semibold hover:bg-primary/10 transition-colors">
            <Globe className="h-5 w-5" />
            {language === 'fr' ? 'Ambassadeur à l\'étranger' : language === 'ru' ? 'Амбассадор за рубежом' : language === 'ar' ? 'سفير في الخارج' : 'Ambassador Abroad'}
          </a>
        </div>
      )}

      <div id="volunteer" className="scroll-mt-24">
      <div className="text-center mb-12 animate-fade-in">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{text.title}</h1>
        <p className="text-xl text-muted-foreground">{text.subtitle}</p>
      </div>

      <div className="mb-12">
        <Card className="overflow-hidden animate-scale-in">
          <div className="md:flex">
            <div className="md:w-1/2 flex items-center justify-center bg-muted/30 p-4">
              <img
                src={volunteersImage}
                alt="Volunteers"
                className="w-full h-auto object-contain max-h-[400px]"
              />
            </div>
            <div className="md:w-1/2 p-8">
              <div className="space-y-4 text-muted-foreground">
                <p>{text.intro1}</p>
                <p>{text.intro2}</p>
                <p className="font-semibold" style={{ color: '#581c87' }}>
                  {text.thanksText}
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Confidentiality Notice */}
      <Card className="max-w-4xl mx-auto mb-6 animate-fade-in bg-primary/5 border-primary/20">
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <FileText className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
            <div className="flex-1">
              <p className="text-sm font-semibold mb-2" style={{ color: '#581c87' }}>
                {text.confidentialityNotice}
              </p>
              <Button
                variant="outline"
                onClick={() => setShowConfidentialityForm(true)}
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                <FileText className="h-4 w-4 mr-2" />
                {text.confidentialityFormButton}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Registration Form */}
      <Card className="max-w-4xl mx-auto animate-fade-in">
        <CardHeader>
          <div className="flex items-center justify-center gap-4">
            <img src={logoForm} alt="לוגו העמותה" className="h-16 w-auto" />
            <CardTitle className="text-3xl text-center" style={{ color: '#581c87' }}>
              {text.formTitle}
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="firstName">{text.firstName}</Label>
                <Input
                  id="firstName"
                  value={formData.firstName}
                  onChange={(e) =>
                    setFormData({ ...formData, firstName: e.target.value })
                  }
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">{text.lastName}</Label>
                <Input
                  id="lastName"
                  value={formData.lastName}
                  onChange={(e) =>
                    setFormData({ ...formData, lastName: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="idNumber">{text.idNumber}</Label>
                <Input
                  id="idNumber"
                  value={formData.idNumber}
                  onChange={(e) =>
                    setFormData({ ...formData, idNumber: e.target.value })
                  }
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="birthDate">{text.birthDate}</Label>
                <Input
                  id="birthDate"
                  type="date"
                  value={formData.birthDate}
                  onChange={(e) =>
                    setFormData({ ...formData, birthDate: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">{text.address}</Label>
              <Input
                id="address"
                value={formData.address}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
                required
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="phone">{text.phone}</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">{text.email}</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="region">{text.region}</Label>
              <select
                id="region"
                value={formData.region}
                onChange={(e) =>
                  setFormData({ ...formData, region: e.target.value })
                }
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                required
              >
                <option value="">{text.selectRegion}</option>
                {regions.map((region) => (
                  <option key={region} value={region}>
                    {region}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-4">
              <Label className="text-lg font-semibold">{text.volunteerAreas}</Label>
              <p className="text-sm text-muted-foreground">
                {text.volunteerAreasDesc}
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {volunteerTypesKeys.map((typeKey) => (
                  <div key={typeKey} className="flex items-center space-x-2 space-x-reverse">
                    <Checkbox
                      id={typeKey}
                      checked={formData.volunteerTypes.includes(typeKey)}
                      onCheckedChange={(checked) =>
                        handleCheckboxChange(typeKey, checked as boolean)
                      }
                    />
                    <label
                      htmlFor={typeKey}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                    >
                      {t.volunteerTypes[typeKey as keyof typeof t.volunteerTypes]}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Digital Signature Declaration */}
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <p className="text-sm font-semibold text-amber-900 mb-2">
                {language === 'he' || language === 'ar' ? '⚠️ הצהרה חשובה' : '⚠️ Important Declaration'}
              </p>
              <p className="text-sm text-amber-800">
                {text.signatureLegal}
              </p>
            </div>

            {/* Signature */}
            <div className="space-y-2">
              <Label className="text-lg font-semibold">
                {text.signature} <span className="text-destructive">*</span>
              </Label>
              <p className="text-xs text-muted-foreground mb-2">
                {text.signatureNotice}
              </p>
              <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-2 bg-white">
                <SignatureCanvas
                  ref={signatureRef}
                  canvasProps={{
                    className: 'w-full h-40 rounded',
                  }}
                />
              </div>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={clearSignature}
              >
                {text.clearSignature}
              </Button>
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full text-xl font-bold"
              style={{ backgroundColor: '#581c87', color: 'white' }}
              disabled={isSubmitting}
            >
              {isSubmitting ? text.submitting : text.submit}
            </Button>
          </form>
        </CardContent>
      </Card>

      {showConfidentialityForm && (
        <ConfidentialityForm onClose={() => setShowConfidentialityForm(false)} />
      )}
      </div>{/* end #volunteer */}

      {/* Ambassador Section - non-Hebrew */}
      {!isHebrew && (
        <div className="mt-16">
          <AmbassadorSection language={language} />
        </div>
      )}
    </div>
  );
}
