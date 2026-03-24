import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import SignatureCanvas from 'react-signature-canvas';
import { X, FileText, Shield, CheckCircle2 } from 'lucide-react';
import { z } from 'zod';
import logoForm from '@/assets/logo-form.png';
import jsPDF from 'jspdf';
import { useRecaptcha } from '@/hooks/useRecaptcha';
import { updateFormStatus } from '@/lib/applicationFormsService';

// Validation schema
const powerOfAttorneySchema = z.object({
  patient_name: z.string().trim().min(2, 'שם המטופל חייב להכיל לפחות 2 תווים'),
  patient_id: z.string().trim().length(9, 'תעודת זהות חייבת להכיל 9 ספרות').regex(/^\d+$/, 'תעודת זהות חייבת להכיל ספרות בלבד'),
  attorney_name: z.string().trim().min(2, 'שם מיופה הכוח חייב להכיל לפחות 2 תווים'),
  attorney_id: z.string().trim().length(9, 'תעודת זהות חייבת להכיל 9 ספרות').regex(/^\d+$/, 'תעודת זהות חייבת להכיל ספרות בלבד'),
  phone: z.string().trim().regex(/^05\d{8}$/, 'מספר טלפון לא תקין'),
  email: z.string().trim().email('כתובת מייל לא תקינה'),
});

interface PowerOfAttorneyFormProps {
  applicationId?: string;
  onClose?: () => void;
}

const PowerOfAttorneyForm = ({ applicationId, onClose }: PowerOfAttorneyFormProps) => {
  const patientSignatureRef = useRef<SignatureCanvas>(null);
  const attorneySignatureRef = useRef<SignatureCanvas>(null);
  const [submitting, setSubmitting] = useState(false);
  const [legalDisclaimerAck, setLegalDisclaimerAck] = useState(false);
  const { executeRecaptcha } = useRecaptcha();
  const [declarations, setDeclarations] = useState({
    declaration1: false,
    declaration2: false,
    declaration3: false,
    declaration4: false,
  });
  
  const [formData, setFormData] = useState({
    patient_name: '',
    patient_id: '',
    attorney_name: '',
    attorney_id: '',
    relation: '',
    phone: '',
    email: '',
    authorizations: [] as string[],
    valid_from: new Date().toISOString().split('T')[0],
    valid_until: '',
    initials_patient: '',
  });

  const authorizationOptions = [
    { value: 'medical_representation', label: 'ייצוג מול רשויות רפואיות' },
    { value: 'medical_decisions', label: 'קבלת החלטות רפואיות' },
    { value: 'budget_management', label: 'ניהול תקציב משאלה' },
    { value: 'coordination', label: 'תיאום מול העמותה' },
  ];

  const clearPatientSignature = () => {
    patientSignatureRef.current?.clear();
  };

  const clearAttorneySignature = () => {
    attorneySignatureRef.current?.clear();
  };

  const handleAuthorizationChange = (value: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      authorizations: checked 
        ? [...prev.authorizations, value]
        : prev.authorizations.filter(a => a !== value)
    }));
  };

  const allDeclarationsChecked = Object.values(declarations).every(v => v);

  const generatePDF = async () => {
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pageWidth = pdf.internal.pageSize.getWidth();
    
    // Add logo
    try {
      const img = new Image();
      img.src = logoForm;
      await new Promise((resolve) => {
        img.onload = resolve;
      });
      pdf.addImage(img, 'PNG', pageWidth / 2 - 25, 10, 50, 20);
    } catch (e) {
      console.error('Error loading logo:', e);
    }

    // Add title
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(20);
    pdf.setR2L(true);
    pdf.text('ייפוי כוח ממשפחה', pageWidth / 2, 45, { align: 'center' });

    // Add content
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(12);
    let yPosition = 60;

    // Patient details
    pdf.setFont('helvetica', 'bold');
    pdf.text('פרטי המטופל:', pageWidth - 20, yPosition);
    yPosition += 8;
    pdf.setFont('helvetica', 'normal');
    pdf.text(`שם מלא: ${formData.patient_name}`, pageWidth - 20, yPosition);
    yPosition += 6;
    pdf.text(`תעודת זהות: ${formData.patient_id}`, pageWidth - 20, yPosition);
    yPosition += 6;
    pdf.text(`תאריך מילוי: ${new Date().toLocaleDateString('he-IL')}`, pageWidth - 20, yPosition);
    yPosition += 12;

    // Attorney details
    pdf.setFont('helvetica', 'bold');
    pdf.text('פרטי מיופה הכוח:', pageWidth - 20, yPosition);
    yPosition += 8;
    pdf.setFont('helvetica', 'normal');
    pdf.text(`שם מלא: ${formData.attorney_name}`, pageWidth - 20, yPosition);
    yPosition += 6;
    pdf.text(`תעודת זהות: ${formData.attorney_id}`, pageWidth - 20, yPosition);
    yPosition += 6;
    pdf.text(`קרבה משפחתית: ${formData.relation}`, pageWidth - 20, yPosition);
    yPosition += 6;
    pdf.text(`טלפון: ${formData.phone}`, pageWidth - 20, yPosition);
    yPosition += 6;
    pdf.text(`דוא״ל: ${formData.email}`, pageWidth - 20, yPosition);
    yPosition += 12;

    // Authorizations
    pdf.setFont('helvetica', 'bold');
    pdf.text('תחום הסמכויות:', pageWidth - 20, yPosition);
    yPosition += 8;
    pdf.setFont('helvetica', 'normal');
    formData.authorizations.forEach(auth => {
      const option = authorizationOptions.find(o => o.value === auth);
      if (option) {
        pdf.text(`• ${option.label}`, pageWidth - 20, yPosition);
        yPosition += 6;
      }
    });
    yPosition += 8;

    // Legal text
    pdf.setFont('helvetica', 'bold');
    pdf.text('נוסח משפטי:', pageWidth - 20, yPosition);
    yPosition += 8;
    pdf.setFont('helvetica', 'normal');
    const legalText = `אני החתום מטה ${formData.patient_name}, מאשר/ת בזאת למיופה הכוח ${formData.attorney_name} לפעול בשמי בכל הנוגע למימוש משאלתי דרך עמותת משעול החיים (ע"ר 580767721), לרבות קבלת החלטות, תיאום מול צוות העמותה והרשויות הרפואיות, בהתאם לרצוני והנחיותיי. ייפוי כוח זה ניתן מרצון חופשי, לתקופה הנדרשת למימוש המשאלה בלבד.`;
    const splitText = pdf.splitTextToSize(legalText, pageWidth - 40);
    pdf.text(splitText, pageWidth - 20, yPosition, { align: 'right' });
    yPosition += splitText.length * 6 + 10;

    // Signatures
    if (yPosition > 240) {
      pdf.addPage();
      yPosition = 20;
    }

    pdf.setFont('helvetica', 'bold');
    pdf.text('חתימות:', pageWidth - 20, yPosition);
    yPosition += 10;

    if (patientSignatureRef.current && !patientSignatureRef.current.isEmpty()) {
      const patientSig = patientSignatureRef.current.toDataURL();
      pdf.addImage(patientSig, 'PNG', pageWidth - 80, yPosition, 60, 20);
      pdf.setFont('helvetica', 'normal');
      pdf.text('חתימת המטופל/ת', pageWidth - 50, yPosition + 25, { align: 'center' });
    }

    yPosition += 35;

    if (attorneySignatureRef.current && !attorneySignatureRef.current.isEmpty()) {
      const attorneySig = attorneySignatureRef.current.toDataURL();
      pdf.addImage(attorneySig, 'PNG', pageWidth - 80, yPosition, 60, 20);
      pdf.setFont('helvetica', 'normal');
      pdf.text('חתימת מיופה הכוח', pageWidth - 50, yPosition + 25, { align: 'center' });
    }

    // Footer
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'normal');
    const footerY = pdf.internal.pageSize.getHeight() - 20;
    pdf.text('עמותת משעול החיים (ע״ר 580767721) – נותנים כבוד לחיים', pageWidth / 2, footerY, { align: 'center' });
    pdf.text('טלפון: 051-558-5368 | דוא״ל: office@wol.org.il | www.wol.org.il', pageWidth / 2, footerY + 5, { align: 'center' });

    return pdf;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate
    const validationResult = powerOfAttorneySchema.safeParse(formData);
    if (!validationResult.success) {
      const errors = validationResult.error.errors.map(e => e.message).join('\n');
      toast.error(errors);
      return;
    }

    if (formData.authorizations.length === 0) {
      toast.error('יש לבחור לפחות סמכות אחת');
      return;
    }

    if (!legalDisclaimerAck) {
      toast.error('יש לאשר את ההבהרה המשפטית');
      return;
    }

    if (!allDeclarationsChecked) {
      toast.error('יש לאשר את כל ההצהרות');
      return;
    }

    if (patientSignatureRef.current?.isEmpty() || attorneySignatureRef.current?.isEmpty()) {
      toast.error('יש למלא את שתי החתימות');
      return;
    }

    setSubmitting(true);

    try {
      // Execute reCAPTCHA
      const recaptchaToken = await executeRecaptcha('power_of_attorney');
      if (!recaptchaToken) {
        throw new Error('reCAPTCHA verification failed');
      }

      // Verify reCAPTCHA token
      const verifyResponse = await supabase.functions.invoke('verify-recaptcha', {
        body: { 
          token: recaptchaToken,
          formType: 'power_of_attorney',
          userIdentifier: formData.patient_id 
        },
      });

      if (verifyResponse.error || !verifyResponse.data?.success) {
        throw new Error('Security verification failed');
      }

      const patientSignature = patientSignatureRef.current?.toDataURL() || '';
      const attorneySignature = attorneySignatureRef.current?.toDataURL() || '';

      // Generate PDF
      const pdf = await generatePDF();
      const pdfBlob = pdf.output('blob');
      const fileName = `power_of_attorney_${formData.patient_id}_${Date.now()}.pdf`;

      // Upload PDF
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('wish-documents')
        .upload(fileName, pdfBlob);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('wish-documents')
        .getPublicUrl(fileName);

      // Save to database
      const { error: dbError } = await supabase
        .from('power_of_attorney_forms')
        .insert({
          patient_name: formData.patient_name,
          patient_id: formData.patient_id,
          attorney_name: formData.attorney_name,
          attorney_id: formData.attorney_id,
          relation: formData.relation,
          phone: formData.phone,
          email: formData.email,
          authorizations: formData.authorizations,
          valid_from: formData.valid_from,
          valid_until: formData.valid_until || null,
          legal_disclaimer_ack: legalDisclaimerAck,
          initials_patient: formData.initials_patient,
          patient_signature: patientSignature,
          attorney_signature: attorneySignature,
          signed_pdf_url: publicUrl,
        });

      if (dbError) throw dbError;

      // Update application form status if applicationId provided using secure service
      if (applicationId) {
        try {
          await updateFormStatus(applicationId, 'power_of_attorney', 'completed', publicUrl);
        } catch (updateError) {
          console.error('Error updating application form:', updateError);
        }
      }

      // Send email
      try {
        await supabase.functions.invoke('send-power-of-attorney', {
          body: {
            patient_name: formData.patient_name,
            attorney_name: formData.attorney_name,
            patient_email: formData.email,
            pdf_url: publicUrl,
          }
        });
      } catch (emailError) {
        console.error('Error sending email:', emailError);
      }

      toast.success('הטופס נשלח בהצלחה!');
      if (onClose) {
        setTimeout(() => onClose(), 1500);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      if (error instanceof Error && error.message === 'Security verification failed') {
        toast.error('אימות האבטחה נכשל. אנא נסה שנית.');
      } else {
        toast.error('שגיאה בשליחת הטופס');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 py-8 px-4 sm:px-6 lg:px-8" dir="rtl">
      <div className="max-w-4xl mx-auto">
        {onClose && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="mb-4"
          >
            <X className="h-4 w-4" />
          </Button>
        )}

        <Card className="border-2 border-primary/20 shadow-2xl">
          <CardHeader className="text-center space-y-4 pb-8 bg-gradient-to-b from-primary/5 to-transparent">
            <img src={logoForm} alt="עמותת משעול החיים" className="h-16 mx-auto" />
            <CardTitle className="text-3xl font-bold text-primary">ייפוי כוח ממשפחה</CardTitle>
            <p className="text-muted-foreground">
              טופס זה נועד להסמיך בן משפחה לפעול בשם המטופל/ת מול עמותת משעול החיים
              <br />
              בכל הנוגע למימוש משאלה או תיאום שירותי תמיכה
            </p>
          </CardHeader>

          <CardContent className="space-y-8 pt-6">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* חלק א': פרטי המטופל */}
              <Card className="border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <FileText className="h-5 w-5 text-primary" />
                    חלק א': פרטי המטופל
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="patient_name">שם מלא *</Label>
                    <Input
                      id="patient_name"
                      value={formData.patient_name}
                      onChange={e => setFormData({...formData, patient_name: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="patient_id">תעודת זהות *</Label>
                    <Input
                      id="patient_id"
                      value={formData.patient_id}
                      onChange={e => setFormData({...formData, patient_id: e.target.value})}
                      maxLength={9}
                      required
                    />
                  </div>
                  <div>
                    <Label>תאריך מילוי הטופס</Label>
                    <Input value={new Date().toLocaleDateString('he-IL')} disabled />
                  </div>
                </CardContent>
              </Card>

              {/* חלק ב': פרטי מיופה הכוח */}
              <Card className="border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <FileText className="h-5 w-5 text-primary" />
                    חלק ב': פרטי מיופה הכוח
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="attorney_name">שם מלא *</Label>
                    <Input
                      id="attorney_name"
                      value={formData.attorney_name}
                      onChange={e => setFormData({...formData, attorney_name: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="attorney_id">תעודת זהות *</Label>
                    <Input
                      id="attorney_id"
                      value={formData.attorney_id}
                      onChange={e => setFormData({...formData, attorney_id: e.target.value})}
                      maxLength={9}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="relation">קרבה משפחתית *</Label>
                    <Select value={formData.relation} onValueChange={v => setFormData({...formData, relation: v})}>
                      <SelectTrigger>
                        <SelectValue placeholder="בחר קרבה משפחתית" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="spouse">בן/בת זוג</SelectItem>
                        <SelectItem value="parent">הורה</SelectItem>
                        <SelectItem value="child">בן/בת</SelectItem>
                        <SelectItem value="sibling">אח/אחות</SelectItem>
                        <SelectItem value="other">אחר</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="phone">טלפון נייד *</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                      placeholder="0501234567"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">דוא״ל *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                      required
                    />
                  </div>
                </CardContent>
              </Card>

              {/* חלק ג': תחום הסמכויות */}
              <Card className="border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <Shield className="h-5 w-5 text-primary" />
                    חלק ג': תחום הסמכויות
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {authorizationOptions.map(option => (
                    <div key={option.value} className="flex items-center space-x-2 space-x-reverse">
                      <Checkbox
                        id={option.value}
                        checked={formData.authorizations.includes(option.value)}
                        onCheckedChange={checked => handleAuthorizationChange(option.value, checked as boolean)}
                      />
                      <Label htmlFor={option.value} className="cursor-pointer">
                        {option.label}
                      </Label>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* חלק ד': נוסח משפטי */}
              <Card className="border-primary/20 bg-muted/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <FileText className="h-5 w-5 text-primary" />
                    חלק ד': נוסח משפטי
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed">
                    אני החתום מטה <span className="font-semibold">{formData.patient_name || '[שם המטופל]'}</span>, 
                    מאשר/ת בזאת למיופה הכוח <span className="font-semibold">{formData.attorney_name || '[שם מיופה הכוח]'}</span> לפעול 
                    בשמי בכל הנוגע למימוש משאלתי דרך עמותת משעול החיים (ע"ר 580767721), לרבות קבלת 
                    החלטות, תיאום מול צוות העמותה והרשויות הרפואיות, בהתאם לרצוני והנחיותיי.
                    <br /><br />
                    ייפוי כוח זה ניתן מרצון חופשי, לתקופה הנדרשת למימוש המשאלה בלבד.
                  </p>
                </CardContent>
              </Card>

              {/* חלק ה': הבהרה משפטית */}
              <Card className="border-amber-500/50 bg-amber-50/50 dark:bg-amber-950/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl text-amber-800 dark:text-amber-400">
                    <Shield className="h-5 w-5" />
                    הבהרה משפטית ותחולת ייפוי הכוח
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <p>
                    מסמך זה מהווה ייפוי כוח ייעודי ומוגבל לצורך תיאום, טיפול, וקידום מימוש משאלה במסגרת 
                    פעילות עמותת משעול החיים (ע״ר 580767721) בלבד. המסמך אינו מהווה ייפוי כוח כללי לפי 
                    חוק, ואינו מקנה למיופה הכוח סמכויות שאינן מצוינות במפורש בטופס זה.
                  </p>
                  <p>
                    <strong>סמכויות רפואיות</strong> – כל החלטה רפואית תתקבל בהתאם לדין, להנחיות המטופל, 
                    ולמדיניות המוסד הרפואי. המסמך אינו מחליף הנחיות רפואיות מקדימות או ייפוי כוח מתמשך לפי החוק.
                  </p>
                  <p>
                    <strong>סמכויות כספיות</strong> – ניהול תקציב המשאלה מתייחס אך ורק לכספים/משאבים שהוקצו 
                    ע"י העמותה, ואינו מקנה גישה לחשבונות פרטיים או התחייבות כספית מטעם העמותה.
                  </p>
                  <p>
                    <strong>תוקף</strong> – ייפוי הכוח תקף עד להשלמת המשאלה או עד למועד שיצוין בטופס 
                    (המוקדם מביניהם), וניתן לביטול בכל עת ע"י המטופל/ת בהודעה בכתב לעמותה.
                  </p>
                  <p>
                    <strong>זיהוי</strong> – מימוש ייפוי הכוח כפוף להצגת תעודת זהות ואימות זהות הצדדים.
                  </p>
                  <p>
                    <strong>אחריות</strong> – העמותה אינה אחראית לשימוש החורג מהסמכויות המוגדרות במסמך זה 
                    או לשימוש שאינו תואם את הדין.
                  </p>
                  <div className="flex items-start space-x-2 space-x-reverse pt-4">
                    <Checkbox
                      id="legal_disclaimer"
                      checked={legalDisclaimerAck}
                      onCheckedChange={v => setLegalDisclaimerAck(!!v)}
                    />
                    <Label htmlFor="legal_disclaimer" className="cursor-pointer font-semibold">
                      אני מאשר/ת שקראתי והבנתי את ההבהרה המשפטית ותחולת ייפוי הכוח *
                    </Label>
                  </div>
                </CardContent>
              </Card>

              {/* חלק ו': תוקף ייפוי הכוח */}
              <Card className="border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <FileText className="h-5 w-5 text-primary" />
                    חלק ו': תוקף ייפוי הכוח
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="valid_from">תאריך תחילה</Label>
                    <Input
                      id="valid_from"
                      type="date"
                      value={formData.valid_from}
                      onChange={e => setFormData({...formData, valid_from: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="valid_until">תאריך סיום (אופציונלי)</Label>
                    <Input
                      id="valid_until"
                      type="date"
                      value={formData.valid_until}
                      onChange={e => setFormData({...formData, valid_until: e.target.value})}
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      אם לא מצוין – "עד להשלמת המשאלה"
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* חלק ז': הצהרות */}
              <Card className="border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    חלק ז': הצהרות לפני חתימה
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-start space-x-2 space-x-reverse">
                    <Checkbox
                      id="declaration1"
                      checked={declarations.declaration1}
                      onCheckedChange={v => setDeclarations({...declarations, declaration1: !!v})}
                    />
                    <Label htmlFor="declaration1" className="cursor-pointer">
                      אני מאשר/ת שקראתי והבנתי את ההבהרה המשפטית ותחולת ייפוי הכוח
                    </Label>
                  </div>
                  <div className="flex items-start space-x-2 space-x-reverse">
                    <Checkbox
                      id="declaration2"
                      checked={declarations.declaration2}
                      onCheckedChange={v => setDeclarations({...declarations, declaration2: !!v})}
                    />
                    <Label htmlFor="declaration2" className="cursor-pointer">
                      אני מבין/ה כי ייפוי הכוח הוא ייעודי ומוגבל לפעילות העמותה בלבד
                    </Label>
                  </div>
                  <div className="flex items-start space-x-2 space-x-reverse">
                    <Checkbox
                      id="declaration3"
                      checked={declarations.declaration3}
                      onCheckedChange={v => setDeclarations({...declarations, declaration3: !!v})}
                    />
                    <Label htmlFor="declaration3" className="cursor-pointer">
                      אני מאשר/ת כי סמכויות רפואיות/כספיות, אם נבחרו, יופעלו בהתאם לדין ולמדיניות המוסדות המטפלים
                    </Label>
                  </div>
                  <div className="flex items-start space-x-2 space-x-reverse">
                    <Checkbox
                      id="declaration4"
                      checked={declarations.declaration4}
                      onCheckedChange={v => setDeclarations({...declarations, declaration4: !!v})}
                    />
                    <Label htmlFor="declaration4" className="cursor-pointer">
                      ידוע לי כי אני רשאי/ת לבטל את ייפוי הכוח בכתב בכל עת
                    </Label>
                  </div>
                  <div className="pt-2">
                    <Label htmlFor="initials">ראשי תיבות (אופציונלי)</Label>
                    <Input
                      id="initials"
                      value={formData.initials_patient}
                      onChange={e => setFormData({...formData, initials_patient: e.target.value})}
                      maxLength={4}
                      placeholder="א.ב"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* חלק ח': חתימות */}
              <Card className="border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <FileText className="h-5 w-5 text-primary" />
                    חלק ח': חתימות
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <Label>חתימת המטופל/ת *</Label>
                    <div className="border-2 border-primary/30 rounded-lg bg-white mt-2">
                      <SignatureCanvas
                        ref={patientSignatureRef}
                        canvasProps={{
                          className: 'w-full h-32',
                        }}
                      />
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={clearPatientSignature}
                      className="mt-2"
                    >
                      נקה חתימה
                    </Button>
                  </div>
                  <div>
                    <Label>חתימת מיופה הכוח *</Label>
                    <div className="border-2 border-primary/30 rounded-lg bg-white mt-2">
                      <SignatureCanvas
                        ref={attorneySignatureRef}
                        canvasProps={{
                          className: 'w-full h-32',
                        }}
                      />
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={clearAttorneySignature}
                      className="mt-2"
                    >
                      נקה חתימה
                    </Button>
                  </div>
                  <div>
                    <Label>תאריך חתימה</Label>
                    <Input value={new Date().toLocaleDateString('he-IL')} disabled />
                  </div>
                </CardContent>
              </Card>

              {/* Submit Button */}
              <div className="flex gap-4">
                {onClose && (
                  <Button type="button" variant="outline" onClick={onClose} className="flex-1">
                    ביטול
                  </Button>
                )}
                <Button
                  type="submit"
                  disabled={submitting || !legalDisclaimerAck || !allDeclarationsChecked}
                  className="flex-1"
                >
                  {submitting ? 'שולח...' : 'שלח טופס'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-muted-foreground space-y-1">
          <p className="font-semibold">עמותת משעול החיים (ע״ר 580767721) – נותנים כבוד לחיים</p>
          <p>טלפון: 051-558-5368 | דוא״ל: office@wol.org.il | www.wol.org.il</p>
        </div>
      </div>
    </div>
  );
};

export default PowerOfAttorneyForm;