import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import SignatureCanvas from 'react-signature-canvas';
import { X, FileText, Lock, Shield, CheckCircle2, Mail } from 'lucide-react';
import { z } from 'zod';
import logoForm from '@/assets/logo-form.png';
import { useRecaptcha } from '@/hooks/useRecaptcha';

// Validation schema
const patientFormSchema = z.object({
  patient_name: z.string().trim().min(2, 'שם המטופל חייב להכיל לפחות 2 תווים').max(100, 'שם ארוך מדי'),
  patient_id: z.string().trim().length(9, 'תעודת זהות חייבת להכיל 9 ספרות').regex(/^\d+$/, 'תעודת זהות חייבת להכיל ספרות בלבד'),
  patient_phone: z.string().trim().regex(/^05\d{8}$/, 'מספר טלפון לא תקין'),
  patient_email: z.string().trim().email('כתובת מייל לא תקינה').max(255, 'מייל ארוך מדי').optional().or(z.literal('')),
  patient_address: z.string().trim().max(200, 'כתובת ארוכה מדי').optional().or(z.literal('')),
  family_representative_name: z.string().trim().min(2, 'שם נציג המשפחה חייב להכיל לפחות 2 תווים').max(100, 'שם ארוך מדי'),
  family_representative_id: z.string().trim().length(9, 'תעודת זהות חייבת להכיל 9 ספרות').regex(/^\d+$/, 'תעודת זהות חייבת להכיל ספרות בלבד'),
  family_representative_phone: z.string().trim().regex(/^05\d{8}$/, 'מספר טלפון לא תקין'),
  family_representative_email: z.string().trim().email('כתובת מייל לא תקינה').max(255, 'מייל ארוך מדי').optional().or(z.literal('')),
});

interface PatientSupportAgreementFormProps {
  onClose: () => void;
}

const PatientSupportAgreementForm = ({ onClose }: PatientSupportAgreementFormProps) => {
  const patientSignatureRef = useRef<SignatureCanvas>(null);
  const familySignatureRef = useRef<SignatureCanvas>(null);
  const [submitting, setSubmitting] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const { executeRecaptcha } = useRecaptcha();
  
  const [formData, setFormData] = useState({
    // פרטי מטופל
    patient_name: '',
    patient_id: '',
    patient_birth_date: '',
    patient_phone: '',
    patient_email: '',
    patient_address: '',
    patient_health_fund: '',
    treating_doctor_email: '',
    
    // פרטים רפואיים
    medical_diagnosis: '',
    medical_equipment_needed: '',
    medical_treatment_needed: '',
    treating_doctor_name: '',
    treating_doctor_phone: '',
    functional_status: '',
    special_needs: '',
    para_medical_request: '',
    
    // פרטי נציג משפחה
    family_representative_name: '',
    family_representative_id: '',
    family_representative_phone: '',
    family_representative_email: '',
    family_representative_relation: '',
    family_representative_address: '',
    
    // בקשת משאלה (אופציונלי)
    wish_description: '',
    wish_reason: '',
    
    // הסכמות
    consent_photography: false,
    consent_use_material: false,
    consent_liability_waiver: false,
    consent_medical_confidentiality: false,
  });

  const clearPatientSignature = () => {
    patientSignatureRef.current?.clear();
  };

  const clearFamilySignature = () => {
    familySignatureRef.current?.clear();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate critical fields
    const validationResult = patientFormSchema.safeParse({
      patient_name: formData.patient_name,
      patient_id: formData.patient_id,
      patient_phone: formData.patient_phone,
      patient_email: formData.patient_email,
      patient_address: formData.patient_address,
      family_representative_name: formData.family_representative_name,
      family_representative_id: formData.family_representative_id,
      family_representative_phone: formData.family_representative_phone,
      family_representative_email: formData.family_representative_email,
    });

    if (!validationResult.success) {
      const firstError = validationResult.error.errors[0];
      toast.error(firstError.message);
      return;
    }
    
    if (!formData.patient_birth_date) {
      toast.error('חובה למלא את תאריך הלידה של המטופל');
      return;
    }
    
    if (!formData.patient_health_fund) {
      toast.error('חובה לבחור את קופת החולים של המטופל');
      return;
    }
    
    // Medical Details Validation
    if (!formData.medical_diagnosis.trim()) {
      toast.error('חובה למלא את התיאור הרפואי והמחלה');
      return;
    }
    
    if (!formData.treating_doctor_name.trim()) {
      toast.error('חובה למלא את שם הרופא המטפל');
      return;
    }
    
    if (!formData.functional_status) {
      toast.error('חובה לבחור את המצב התפקודי של המטופל');
      return;
    }
    
    // Family Representative Validation
    if (!formData.family_representative_name.trim()) {
      toast.error('חובה למלא את שם נציג המשפחה');
      return;
    }
    
    if (!formData.family_representative_id.trim()) {
      toast.error('חובה למלא את מספר תעודת הזהות של נציג המשפחה');
      return;
    }
    
    if (!formData.family_representative_phone.trim()) {
      toast.error('חובה למלא את מספר הטלפון של נציג המשפחה');
      return;
    }
    
    if (!formData.family_representative_relation.trim()) {
      toast.error('חובה למלא את הקרבה המשפחתית');
      return;
    }

    // Consents validation
    if (!formData.consent_liability_waiver) {
      toast.error('יש לאשר את שחרור העמותה מאחריות');
      return;
    }
    
    if (!formData.consent_medical_confidentiality) {
      toast.error('יש לאשר את ויתור הסודיות הרפואית');
      return;
    }

    // Agreement and Signatures validation
    if (!agreedToTerms) {
      toast.error('יש לאשר את תנאי ההסכם לפני המשך');
      return;
    }

    if (!patientSignatureRef.current || patientSignatureRef.current.isEmpty()) {
      toast.error('חובה לחתום על ההסכם - חתימת המטופל חסרה');
      return;
    }
    
    if (!familySignatureRef.current || familySignatureRef.current.isEmpty()) {
      toast.error('חובה לחתום על ההסכם - חתימת נציג המשפחה חסרה');
      return;
    }

    setSubmitting(true);

    try {
      // Execute reCAPTCHA
      const recaptchaToken = await executeRecaptcha('patient_support_agreement');
      if (!recaptchaToken) {
        throw new Error('reCAPTCHA verification failed');
      }

      // Verify reCAPTCHA token
      const verifyResponse = await supabase.functions.invoke('verify-recaptcha', {
        body: { 
          token: recaptchaToken,
          formType: 'patient_support_agreement',
          userIdentifier: formData.patient_id 
        },
      });

      if (verifyResponse.error || !verifyResponse.data?.success) {
        throw new Error('Security verification failed');
      }

      // Check rate limit (using patient phone as identifier)
      const userIdentifier = formData.patient_phone || formData.patient_email || formData.patient_id;
      const { data: canSubmit } = await supabase.rpc('check_rate_limit', {
        _user_identifier: userIdentifier,
        _form_type: 'patient_support_agreement',
        _max_submissions: 3,
        _time_window_hours: 1
      });

      if (!canSubmit) {
        toast.error('🚫 נחרגת ממגבלת השליחות\n\nניתן לשלוח עד 3 הסכמים בשעה.\nאנא נסה שוב מאוחר יותר או צור קשר עם הצוות בטלפון 051-558-5368', {
          duration: 8000
        });
        setSubmitting(false);
        return;
      }

      const patientSignatureData = patientSignatureRef.current.toDataURL();
      const familySignatureData = familySignatureRef.current.toDataURL();

      // Save to database
      const agreementData = {
        // Basic patient info (existing fields)
        patient_name: formData.patient_name,
        patient_id: formData.patient_id,
        patient_phone: formData.patient_phone,
        patient_address: formData.patient_address,
        
        // Family representative (existing fields)
        family_representative_name: formData.family_representative_name,
        family_representative_id: formData.family_representative_id,
        family_representative_phone: formData.family_representative_phone,
        family_representative_relation: formData.family_representative_relation,
        
        // Para-medical request (new field)
        para_medical_request: formData.para_medical_request || null,
        
        // Signatures (existing fields)
        patient_signature: patientSignatureData,
        family_signature: familySignatureData,
      };

      const { error: dbError } = await supabase
        .from('patient_support_agreements')
        .insert([agreementData]);

      if (dbError) {
        throw new Error('שגיאה בשמירת הנתונים במערכת');
      }

      // Log successful submission for rate limiting
      await supabase.rpc('log_form_submission', {
        _user_identifier: userIdentifier,
        _form_type: 'patient_support_agreement'
      });

      // Send comprehensive email notification
      try {
        const { error: emailError } = await supabase.functions.invoke('send-patient-agreement', {
          body: {
            ...formData,
            patient_signature: patientSignatureData,
            family_signature: familySignatureData,
          },
        });

        if (emailError) {
          // Do not log sensitive data
          toast.warning('ההסכם נשמר במערכת אך לא נשלח מייל. צרו קשר עם הצוות בטלפון 051-558-5368');
        } else {
          toast.success(
            '✅ ההסכם נחתם ונשלח בהצלחה\n🔐 כל המידע הרפואי והאישי הועבר בצורה מוצפנת ומאובטחת\n\nתודה רבה! נציג מטעם העמותה יצור איתכם קשר בהקדם.\nעמותת משעול החיים מתחייבת ללוות אתכם בכבוד ובמסירות.',
            { duration: 10000 }
          );
        }
      } catch (emailErr) {
        // Do not log sensitive data
        toast.warning('ההסכם נשמר במערכת. אנא צרו קשר בטלפון 051-558-5368 לאישור קבלת ההסכם.');
      }

      setTimeout(() => {
        onClose();
      }, 2000);
      
    } catch (error: any) {
      // Do not log sensitive form data
      if (error.message === 'Security verification failed') {
        toast.error('אימות האבטחה נכשל. אנא נסה שנית.');
      } else {
        toast.error(
          error.message || 'שגיאה בשליחת הטופס. אנא נסו שוב או צרו קשר עם הצוות בטלפון 051-558-5368',
          { duration: 6000 }
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 overflow-y-auto">
      <div className="min-h-screen flex items-start justify-center p-4 py-8">
        <Card className="w-full max-w-5xl my-auto" dir="rtl">
          <CardHeader className="bg-primary text-primary-foreground sticky top-0 z-10">
            <div className="flex justify-between items-start gap-4">
              <div className="flex items-start gap-4 flex-1">
                <img 
                  src={logoForm} 
                  alt="לוגו עמותת משעול החיים" 
                  className="h-16 w-auto flex-shrink-0"
                />
                <div>
                  <CardTitle className="text-2xl mb-1">
                    הסכם שירותי סיוע וליווי המטופל
                  </CardTitle>
                  <p className="text-sm opacity-90">
                    עמותת משעול החיים (ע"ר) – מספר ע"ר 580767721
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="text-primary-foreground hover:bg-primary/90 flex-shrink-0"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          </CardHeader>
        
          <CardContent className="pt-6">
            {/* Security Banner */}
            <div className="mb-6 bg-emerald-50 dark:bg-emerald-950/20 border-2 border-emerald-200 dark:border-emerald-800 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Shield className="h-6 w-6 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                <div className="space-y-2">
                  <h4 className="font-bold text-emerald-900 dark:text-emerald-100 flex items-center gap-2">
                    <Lock className="h-4 w-4" />
                    טופס מאובטח - המידע הרפואי והאישי שלך מוגן
                  </h4>
                  <div className="text-sm text-emerald-800 dark:text-emerald-200 space-y-1">
                    <p className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
                      <span>כל המידע הרפואי והאישי מוצפן ונשמר בהתאם לתקן בנקאי</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
                      <span>רק צוות מורשה מאומן יכול לגשת למידע</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
                      <span>שמירה על פרטיות מלאה בהתאם לחוק הגנת הפרטיות</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Agreement Content Summary */}
              <div className="bg-muted/50 p-6 rounded-lg space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <FileText className="h-6 w-6 text-primary" />
                  <h3 className="font-bold text-lg">תוכן ההסכם</h3>
                </div>
                <div className="space-y-3 text-sm">
                  <p className="font-semibold">
                    עמותת משעול החיים מתחייבת לספק למטופל ולמשפחתו:
                  </p>
                  <ul className="space-y-2 mr-4">
                    <li>• ליווי רגשי, רוחני וחברתי לאורך כל המסע</li>
                    <li>• סיוע בניהול ותיאום רפואי מול גורמי הבריאות</li>
                    <li>• הדרכה והסברה לגבי זכויות המטופל</li>
                    <li>• תמיכה בתכנון מראש והכנת מסמכים</li>
                    <li>• מתן מידע על שירותים זמינים והפניה למשאבים</li>
                    <li>• ליווי בשמירת כבוד האדם ואיכות החיים</li>
                  </ul>
                  <div className="mt-4">
                    <Button 
                      type="button"
                      variant="outline" 
                      size="sm" 
                      asChild
                    >
                      <a 
                        href="/documents/patient-support-agreement.pdf" 
                        download="הסכם-ליווי-ותמיכה-במטופל.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FileText className="h-4 w-4 ml-2" />
                        הורדת מסמך ההסכם המלא
                      </a>
                    </Button>
                  </div>
                </div>
              </div>

              {/* Patient Information */}
              <div className="space-y-4 border-t pt-6">
                <h3 className="font-bold text-xl text-primary">פרטי המטופל</h3>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="patient_name">שם מלא <span className="text-destructive">*</span></Label>
                    <Input
                      id="patient_name"
                      value={formData.patient_name}
                      onChange={(e) => setFormData({ ...formData, patient_name: e.target.value })}
                      required
                      placeholder="שם פרטי ושם משפחה"
                    />
                  </div>

                  <div>
                    <Label htmlFor="patient_id" className="flex items-center gap-2">
                      תעודת זהות <span className="text-destructive">*</span>
                      <Lock className="h-3 w-3 text-emerald-600" />
                    </Label>
                    <Input
                      id="patient_id"
                      value={formData.patient_id}
                      onChange={(e) => setFormData({ ...formData, patient_id: e.target.value })}
                      required
                      placeholder="מספר תעודת זהות"
                      maxLength={9}
                    />
                    <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1 flex items-center gap-1">
                      <Shield className="h-3 w-3" />
                      מוצפן ומאובטח
                    </p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="patient_birth_date">תאריך לידה <span className="text-destructive">*</span></Label>
                    <Input
                      id="patient_birth_date"
                      type="date"
                      value={formData.patient_birth_date}
                      onChange={(e) => setFormData({ ...formData, patient_birth_date: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="patient_phone">טלפון <span className="text-destructive">*</span></Label>
                    <Input
                      id="patient_phone"
                      type="tel"
                      value={formData.patient_phone}
                      onChange={(e) => setFormData({ ...formData, patient_phone: e.target.value.replace(/\D/g, '') })}
                      required
                      placeholder="05X-XXXXXXXX"
                      maxLength={10}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="patient_email">דוא"ל</Label>
                    <Input
                      id="patient_email"
                      type="email"
                      value={formData.patient_email}
                      onChange={(e) => setFormData({ ...formData, patient_email: e.target.value })}
                      placeholder="example@email.com"
                    />
                  </div>

                  <div>
                    <Label htmlFor="patient_health_fund">קופת חולים <span className="text-destructive">*</span></Label>
                    <Select 
                      value={formData.patient_health_fund} 
                      onValueChange={(value) => setFormData({ ...formData, patient_health_fund: value })}
                    >
                      <SelectTrigger id="patient_health_fund">
                        <SelectValue placeholder="בחרו קופת חולים" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="clalit">כללית</SelectItem>
                        <SelectItem value="maccabi">מכבי</SelectItem>
                        <SelectItem value="meuhedet">מאוחדת</SelectItem>
                        <SelectItem value="leumit">לאומית</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="patient_address">כתובת מגורים מלאה <span className="text-destructive">*</span></Label>
                  <Input
                    id="patient_address"
                    value={formData.patient_address}
                    onChange={(e) => setFormData({ ...formData, patient_address: e.target.value })}
                    required
                    placeholder="רחוב, מספר בית, עיר, מיקוד"
                  />
                </div>
              </div>

              {/* Medical Information */}
              <div className="space-y-4 border-t pt-6">
                <h3 className="font-bold text-xl text-primary">פרטים רפואיים</h3>
                
                <div>
                  <Label htmlFor="medical_diagnosis">תיאור רפואי והמחלה <span className="text-destructive">*</span></Label>
                  <Textarea
                    id="medical_diagnosis"
                    value={formData.medical_diagnosis}
                    onChange={(e) => setFormData({ ...formData, medical_diagnosis: e.target.value })}
                    required
                    placeholder="תאר/י את המצב הרפואי, האבחנה והמחלה"
                    rows={4}
                    className="resize-y"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="treating_doctor_name">שם הרופא המטפל <span className="text-destructive">*</span></Label>
                    <Input
                      id="treating_doctor_name"
                      value={formData.treating_doctor_name}
                      onChange={(e) => setFormData({ ...formData, treating_doctor_name: e.target.value })}
                      required
                      placeholder="ד״ר..."
                    />
                  </div>

                  <div>
                    <Label htmlFor="treating_doctor_phone">טלפון הרופא המטפל</Label>
                    <Input
                      id="treating_doctor_phone"
                      type="tel"
                      value={formData.treating_doctor_phone}
                      onChange={(e) => setFormData({ ...formData, treating_doctor_phone: e.target.value })}
                      placeholder="0X-XXXXXXX"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="functional_status">מצב תפקודי <span className="text-destructive">*</span></Label>
                  <Select 
                    value={formData.functional_status} 
                    onValueChange={(value) => setFormData({ ...formData, functional_status: value })}
                  >
                    <SelectTrigger id="functional_status">
                      <SelectValue placeholder="בחרו מצב תפקודי" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="independent">עצמאי/ת</SelectItem>
                      <SelectItem value="partial_assistance">עם סיוע חלקי</SelectItem>
                      <SelectItem value="wheelchair">כסא גלגלים</SelectItem>
                      <SelectItem value="bedridden">מרותק/ת למיטה</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="medical_equipment_needed">ציוד רפואי נדרש</Label>
                  <Textarea
                    id="medical_equipment_needed"
                    value={formData.medical_equipment_needed}
                    onChange={(e) => setFormData({ ...formData, medical_equipment_needed: e.target.value })}
                    placeholder="למשל: חמצן, משאבה, כסא גלגלים, וכו'"
                    rows={3}
                  />
                </div>

                <div>
                  <Label htmlFor="medical_treatment_needed">טיפול רפואי נדרש</Label>
                  <Textarea
                    id="medical_treatment_needed"
                    value={formData.medical_treatment_needed}
                    onChange={(e) => setFormData({ ...formData, medical_treatment_needed: e.target.value })}
                    placeholder="למשל: תרופות, פצעים, הזרקות, וכו'"
                    rows={3}
                  />
                </div>

                <div>
                  <Label htmlFor="special_needs">צרכים מיוחדים</Label>
                  <Textarea
                    id="special_needs"
                    value={formData.special_needs}
                    onChange={(e) => setFormData({ ...formData, special_needs: e.target.value })}
                    placeholder="למשל: דיאטה מיוחדת, רגישויות, נגישות, וכו'"
                    rows={3}
                  />
                </div>

                <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg border-2 border-blue-200 dark:border-blue-800">
                  <Label htmlFor="para_medical_request" className="text-lg font-semibold mb-2 block">
                    בקשה למטפל פארה-רפואי או שירות מיוחד (אופציונלי)
                  </Label>
                  <p className="text-sm text-muted-foreground mb-3">
                    ניתן לבקש הבאת מטפל מקצועי (פיזיותרפיסט, מטפל בעיסוי, מוזיקותרפיסט וכו') או כל שירות מיוחד אחר שיכול לתרום לאיכות חיי המטופל
                  </p>
                  <Textarea
                    id="para_medical_request"
                    value={formData.para_medical_request}
                    onChange={(e) => setFormData({ ...formData, para_medical_request: e.target.value })}
                    placeholder="לדוגמה: מבקש/ת הבאת פיזיותרפיסט לטיפולים בבית, או מטפל/ת במוזיקה, או כל בקשה מיוחדת אחרת..."
                    rows={4}
                    className="mt-2"
                  />
                </div>
              </div>

              {/* Family Representative Information */}
              <div className="space-y-4 border-t pt-6">
                <h3 className="font-bold text-xl text-primary">פרטי נציג המשפחה / מלווה</h3>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="family_representative_name">שם מלא <span className="text-destructive">*</span></Label>
                    <Input
                      id="family_representative_name"
                      value={formData.family_representative_name}
                      onChange={(e) => setFormData({ ...formData, family_representative_name: e.target.value })}
                      required
                      placeholder="שם פרטי ושם משפחה"
                    />
                  </div>

                  <div>
                    <Label htmlFor="family_representative_id">תעודת זהות <span className="text-destructive">*</span></Label>
                    <Input
                      id="family_representative_id"
                      value={formData.family_representative_id}
                      onChange={(e) => setFormData({ ...formData, family_representative_id: e.target.value })}
                      required
                      placeholder="מספר תעודת זהות"
                      maxLength={9}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="family_representative_phone">טלפון <span className="text-destructive">*</span></Label>
                    <Input
                      id="family_representative_phone"
                      type="tel"
                      value={formData.family_representative_phone}
                      onChange={(e) => setFormData({ ...formData, family_representative_phone: e.target.value.replace(/\D/g, '') })}
                      required
                      placeholder="05X-XXXXXXXX"
                      maxLength={10}
                    />
                  </div>

                  <div>
                    <Label htmlFor="family_representative_email">דוא"ל</Label>
                    <Input
                      id="family_representative_email"
                      type="email"
                      value={formData.family_representative_email}
                      onChange={(e) => setFormData({ ...formData, family_representative_email: e.target.value })}
                      placeholder="example@email.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="family_representative_relation">קרבה למטופל <span className="text-destructive">*</span></Label>
                    <Input
                      id="family_representative_relation"
                      value={formData.family_representative_relation}
                      onChange={(e) => setFormData({ ...formData, family_representative_relation: e.target.value })}
                      required
                      placeholder="בן/בת, בן זוג, הורה, אח/אחות וכו'"
                    />
                  </div>

                  <div>
                    <Label htmlFor="family_representative_address">כתובת מגורים</Label>
                    <Input
                      id="family_representative_address"
                      value={formData.family_representative_address}
                      onChange={(e) => setFormData({ ...formData, family_representative_address: e.target.value })}
                      placeholder="רחוב, מספר בית, עיר"
                    />
                  </div>
                </div>
              </div>

              {/* Wish Description (Optional) */}
              <div className="space-y-4 border-t pt-6">
                <h3 className="font-bold text-xl text-primary">בקשת משאלה (אופציונלי)</h3>
                <p className="text-sm text-muted-foreground">אם יש לכם משאלה מיוחדת, תוכלו לציין אותה כאן</p>
                
                <div>
                  <Label htmlFor="wish_description">מהי המשאלה?</Label>
                  <Textarea
                    id="wish_description"
                    value={formData.wish_description}
                    onChange={(e) => setFormData({ ...formData, wish_description: e.target.value })}
                    placeholder="תאר/י את המשאלה במילים שלך/ך"
                    rows={4}
                  />
                </div>

                <div>
                  <Label htmlFor="wish_reason">מדוע משאלה זו חשובה לך/לכם?</Label>
                  <Textarea
                    id="wish_reason"
                    value={formData.wish_reason}
                    onChange={(e) => setFormData({ ...formData, wish_reason: e.target.value })}
                    placeholder="ספר/י לנו על המשמעות של המשאלה"
                    rows={3}
                  />
                </div>
              </div>

              {/* Consents Section */}
              <div className="space-y-4 border-t pt-6">
                <h3 className="font-bold text-xl text-primary">הסכמות והצהרות</h3>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
                    <Checkbox
                      id="consent_photography"
                      checked={formData.consent_photography}
                      onCheckedChange={(checked) => setFormData({ ...formData, consent_photography: checked as boolean })}
                      className="mt-1"
                    />
                    <Label htmlFor="consent_photography" className="cursor-pointer text-sm leading-relaxed">
                      אני מסכים/ה לצילום במהלך מתן השירות/הגשמת המשאלה
                    </Label>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
                    <Checkbox
                      id="consent_use_material"
                      checked={formData.consent_use_material}
                      onCheckedChange={(checked) => setFormData({ ...formData, consent_use_material: checked as boolean })}
                      className="mt-1"
                    />
                    <Label htmlFor="consent_use_material" className="cursor-pointer text-sm leading-relaxed">
                      אני מסכים/ה לשימוש בחומר המצולם לצורכי תיעוד וקידום מודעות לפעילות העמותה
                    </Label>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                    <Checkbox
                      id="consent_liability_waiver"
                      checked={formData.consent_liability_waiver}
                      onCheckedChange={(checked) => setFormData({ ...formData, consent_liability_waiver: checked as boolean })}
                      className="mt-1"
                      required
                    />
                    <Label htmlFor="consent_liability_waiver" className="cursor-pointer text-sm leading-relaxed">
                      <span className="text-destructive">*</span> אני מסכים/ה לשחרר, לשפות ולהחזיק את העמותה, עובדיה, מתנדביה, נציגיה ושאר חבריה מאחריות לכל תביעות, דרישות וגורמי תביעה אשר עשויים לנבוע מהשירותים הניתנים על ידי העמותה
                    </Label>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                    <Checkbox
                      id="consent_medical_confidentiality"
                      checked={formData.consent_medical_confidentiality}
                      onCheckedChange={(checked) => setFormData({ ...formData, consent_medical_confidentiality: checked as boolean })}
                      className="mt-1"
                      required
                    />
                    <Label htmlFor="consent_medical_confidentiality" className="cursor-pointer text-sm leading-relaxed">
                      <span className="text-destructive">*</span> אני מאשר/ת ויתור על סודיות רפואית מול נציג העמותה, ומסכים/ה כי העמותה תשתף מידע רלוונטי עם צדדים שלישיים ככל שיידרש לצורך הגשת השירותים
                    </Label>
                  </div>
                </div>
              </div>

              {/* Main Agreement Checkbox */}
              <div className="flex items-start gap-3 p-4 bg-primary/5 rounded-lg border-2 border-primary/20">
                <Checkbox
                  id="terms"
                  checked={agreedToTerms}
                  onCheckedChange={(checked) => setAgreedToTerms(checked as boolean)}
                  className="mt-1"
                  required
                />
                <Label htmlFor="terms" className="cursor-pointer text-sm leading-relaxed font-semibold">
                  <span className="text-destructive">*</span> אני/אנו מאשר/ים כי קראנו והבנו את תנאי ההסכם המלא, ומסכימים לקבל את שירותי הסיוע והליווי מעמותת משעול החיים בהתאם לכל התנאים המפורטים
                </Label>
              </div>

              {/* Digital Signature Declaration */}
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <p className="text-sm font-semibold text-amber-900 mb-2">
                  ⚠️ הצהרה חשובה
                </p>
                <p className="text-sm text-amber-800">
                  החתימות האלקטרוניות המצורפות להלן יחשבו כחתימות ידניות לכל דבר ועניין, 
                  ויש להן תוקף משפטי מלא בהתאם לחוק החתימה האלקטרונית, התשס"א-2001.
                </p>
              </div>

              {/* Patient Signature */}
              <div>
                <Label className="mb-2 block text-lg font-semibold">חתימת המטופל <span className="text-destructive">*</span></Label>
                <p className="text-xs text-muted-foreground mb-2">
                  חתימה זו תחשב כחתימה ידנית לכל דבר ועניין
                </p>
                <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-2 bg-white">
                  <SignatureCanvas
                    ref={patientSignatureRef}
                    canvasProps={{
                      className: 'w-full h-32 rounded',
                    }}
                  />
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={clearPatientSignature}
                  className="mt-2"
                >
                  נקה חתימה
                </Button>
              </div>

              {/* Family Representative Signature */}
              <div>
                <Label className="mb-2 block text-lg font-semibold">חתימת נציג המשפחה / מלווה <span className="text-destructive">*</span></Label>
                <p className="text-xs text-muted-foreground mb-2">
                  חתימה זו תחשב כחתימה ידנית לכל דבר ועניין
                </p>
                <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-2 bg-white">
                  <SignatureCanvas
                    ref={familySignatureRef}
                    canvasProps={{
                      className: 'w-full h-32 rounded',
                    }}
                  />
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={clearFamilySignature}
                  className="mt-2"
                >
                  נקה חתימה
                </Button>
              </div>

              {/* Appendix A - Doctor Approval Section */}
              <div className="space-y-6 border-t-4 border-purple-300 pt-6">
                <div className="bg-purple-50 p-6 rounded-lg border-2 border-purple-200">
                  <h2 className="text-2xl font-bold text-primary mb-4">נספח א' - אישור מומחה עדכני מרופא מטפל (אופציונלי)</h2>
                  <p className="text-sm text-muted-foreground mb-6">
                    אם נדרש אישור רופא מטפל למשאלה או לטיפול מיוחד, ניתן להוריד את הטופס, לתת לרופא לחתום, ולשלוח במייל
                  </p>

                  <div className="space-y-4">
                    {/* Download Doctor Approval Form Button */}
                    <div className="bg-white p-6 rounded-lg border-2 border-primary shadow-sm">
                      <div className="flex items-start gap-4">
                        <FileText className="h-12 w-12 text-primary flex-shrink-0" />
                        <div className="flex-1">
                          <h3 className="font-bold text-lg mb-2">שליחת טופס דיגיטלי לרופא מטפל</h3>
                          <p className="text-sm text-muted-foreground mb-4">
                            שלח קישור מאובטח לרופא המטפל למילוי טופס אישור דיגיטלי
                          </p>
                          <div className="space-y-3">
                            <div>
                              <Label htmlFor="doctor_email">כתובת מייל הרופא</Label>
                              <Input
                                id="doctor_email"
                                type="email"
                                placeholder="doctor@example.com"
                                value={formData.treating_doctor_email || ''}
                                onChange={e => setFormData({...formData, treating_doctor_email: e.target.value})}
                              />
                            </div>
                            <Button 
                              type="button"
                              variant="default" 
                              size="lg"
                              className="w-full sm:w-auto"
                              onClick={async () => {
                                if (!formData.treating_doctor_email?.trim()) {
                                  toast.error('נא להזין כתובת מייל של הרופא');
                                  return;
                                }
                                if (!formData.patient_name || !formData.patient_id) {
                                  toast.error('נא למלא קודם את פרטי המטופל');
                                  return;
                                }
                                try {
                                  const { error } = await supabase.functions.invoke('send-doctor-approval-request', {
                                    body: {
                                      patient_name: formData.patient_name,
                                      patient_id: formData.patient_id,
                                      doctor_email: formData.treating_doctor_email,
                                      doctor_name: formData.treating_doctor_name || null,
                                    }
                                  });
                                  if (error) throw error;
                                  toast.success('הקישור נשלח בהצלחה לרופא!');
                                } catch (error) {
                                  console.error('Error sending doctor approval request:', error);
                                  toast.error('שגיאה בשליחת הקישור לרופא');
                                }
                              }}
                            >
                              <Mail className="h-5 w-5 ml-2" />
                              שלח קישור לרופא
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Download Doctor Approval Form Button - Alternative */}
                    <div className="bg-gray-50 p-6 rounded-lg border-2 border-gray-200">
                      <div className="flex items-start gap-4">
                        <FileText className="h-12 w-12 text-gray-600 flex-shrink-0" />
                        <div className="flex-1">
                          <h3 className="font-bold text-lg mb-2">או: הורדת טופס PDF להדפסה</h3>
                          <p className="text-sm text-muted-foreground mb-4">
                            הורידו את הטופס, תנו לרופא המטפל למלא ולחתום, ושלחו את הקובץ החתום במייל
                          </p>
                          <Button 
                            type="button"
                            variant="outline" 
                            size="lg"
                            className="w-full sm:w-auto"
                            asChild
                          >
                            <a 
                              href="/documents/doctor-approval-form.pdf" 
                              download="טופס-אישור-רופא-מטפל.pdf"
                            >
                              <FileText className="h-5 w-5 ml-2" />
                              הורדת טופס PDF
                            </a>
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Email Instructions */}
                  <div className="bg-blue-50 dark:bg-blue-950/20 p-6 rounded-lg border-2 border-blue-300 dark:border-blue-800">
                      <div className="flex items-start gap-3">
                        <div className="bg-blue-500 rounded-full p-2 flex-shrink-0">
                          <Mail className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h4 className="font-bold text-lg mb-2 text-blue-900 dark:text-blue-100">
                            לאחר שהרופא חתם על הטופס
                          </h4>
                          <p className="text-sm text-blue-800 dark:text-blue-200 mb-3">
                            אנא שלחו את הטופס החתום (קובץ PDF סרוק או תמונה ברורה) לכתובת המייל:
                          </p>
                          <div className="bg-white dark:bg-blue-900/30 p-4 rounded-lg border border-blue-200 dark:border-blue-700">
                            <a 
                              href="mailto:wish@wol.org.il" 
                              className="text-lg font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-2"
                            >
                              <Mail className="h-5 w-5" />
                              wish@wol.org.il
                            </a>
                          </div>
                          <p className="text-xs text-blue-700 dark:text-blue-300 mt-3">
                            💡 אנא ציינו בנושא המייל את שם המטופל כדי שנוכל לקשר את האישור להסכם
                          </p>
                        </div>
                      </div>
                    </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex gap-3 pt-4 sticky bottom-0 bg-background pb-4 border-t">
                <Button
                  type="submit"
                  disabled={submitting}
                  className="flex-1"
                  size="lg"
                >
                  {submitting ? 'שולח...' : 'חתום ושלח הסכם מלא'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={onClose}
                  disabled={submitting}
                >
                  ביטול
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PatientSupportAgreementForm;
