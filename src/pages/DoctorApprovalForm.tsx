import { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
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
import { FileText, AlertCircle, CheckCircle2, Loader2, Shield } from 'lucide-react';
import { z } from 'zod';
import logoForm from '@/assets/logo-form.png';
import jsPDF from 'jspdf';
import { useRecaptcha } from '@/hooks/useRecaptcha';

// Validation schema
const doctorApprovalSchema = z.object({
  doctor_name: z.string().trim().min(2, 'שם הרופא חייב להכיל לפחות 2 תווים'),
  doctor_license_number: z.string().trim().min(4, 'מספר רישיון לא תקין').max(10, 'מספר רישיון ארוך מדי'),
  doctor_specialty: z.string().trim().optional(),
  doctor_institution: z.string().trim().optional(),
  diagnosis: z.string().trim().min(10, 'האבחנה חייבת להכיל לפחות 10 תווים'),
  prognosis: z.enum(['1-3_months', '3-6_months', '6-12_months', 'over_year']),
  limitations_notes: z.string().trim().optional(),
  recommendations: z.string().trim().optional(),
});

const DoctorApprovalForm = () => {
  const { token } = useParams<{ token: string }>();
  const navigate = useNavigate();
  const signatureRef = useRef<SignatureCanvas>(null);
  const { executeRecaptcha } = useRecaptcha();
  
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [tokenData, setTokenData] = useState<{
    patient_name: string;
    patient_id: string;
    status: string;
  } | null>(null);
  
  const [formData, setFormData] = useState({
    doctor_name: '',
    doctor_license_number: '',
    doctor_specialty: '',
    doctor_institution: '',
    diagnosis: '',
    prognosis: '' as '1-3_months' | '3-6_months' | '6-12_months' | 'over_year' | '',
    medical_limitations: [] as string[],
    limitations_notes: '',
    recommendations: '',
  });

  const limitationOptions = [
    { value: 'limited_mobility', label: 'ניידות מוגבלת' },
    { value: 'oxygen_required', label: 'חמצן קבוע' },
    { value: 'temperature_limitation', label: 'הגבלת טמפרטורה / אקלים' },
    { value: 'dietary_restriction', label: 'הגבלת תזונה' },
    { value: 'medical_supervision', label: 'נדרשת השגחה רפואית' },
    { value: 'no_limitations', label: 'אין מגבלות מיוחדות' },
  ];

  const prognosisOptions = [
    { value: '1-3_months', label: '1-3 חודשים' },
    { value: '3-6_months', label: '3-6 חודשים' },
    { value: '6-12_months', label: '6-12 חודשים' },
    { value: 'over_year', label: 'מעל שנה (לא מתאים לטיפול פליאטיבי מלא)' },
  ];

  useEffect(() => {
    if (!token) {
      toast.error('טוקן לא תקין');
      navigate('/');
      return;
    }

    loadTokenData();
  }, [token]);

  const loadTokenData = async () => {
    try {
      const { data, error } = await supabase
        .from('doctor_approvals')
        .select('patient_name, patient_id, status, expires_at')
        .eq('token', token)
        .single();

      if (error) throw error;

      if (!data) {
        toast.error('קישור לא תקף');
        setLoading(false);
        return;
      }

      if (data.status === 'completed') {
        toast.error('טופס זה כבר הושלם');
        setTokenData(data);
        setLoading(false);
        return;
      }

      if (new Date(data.expires_at) < new Date()) {
        toast.error('הקישור פג תוקף');
        await supabase
          .from('doctor_approvals')
          .update({ status: 'expired' })
          .eq('token', token);
        setLoading(false);
        return;
      }

      setTokenData(data);
      setLoading(false);
    } catch (error) {
      console.error('Error loading token:', error);
      toast.error('שגיאה בטעינת הנתונים');
      setLoading(false);
    }
  };

  const clearSignature = () => {
    signatureRef.current?.clear();
  };

  const handleLimitationChange = (value: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      medical_limitations: checked
        ? [...prev.medical_limitations, value]
        : prev.medical_limitations.filter(l => l !== value)
    }));
  };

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

    // Title
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(20);
    pdf.setR2L(true);
    pdf.text('אישור רופא מטפל', pageWidth / 2, 45, { align: 'center' });
    pdf.setFontSize(12);
    pdf.text('עמותת משעול החיים (ע״ר 580767721)', pageWidth / 2, 52, { align: 'center' });

    // Content
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(12);
    let yPosition = 65;

    // Patient info
    pdf.setFont('helvetica', 'bold');
    pdf.text('פרטי המטופל:', pageWidth - 20, yPosition);
    yPosition += 8;
    pdf.setFont('helvetica', 'normal');
    pdf.text(`שם: ${tokenData?.patient_name}`, pageWidth - 20, yPosition);
    yPosition += 6;
    pdf.text(`ת.ז: ${tokenData?.patient_id}`, pageWidth - 20, yPosition);
    yPosition += 12;

    // Doctor info
    pdf.setFont('helvetica', 'bold');
    pdf.text('פרטי הרופא:', pageWidth - 20, yPosition);
    yPosition += 8;
    pdf.setFont('helvetica', 'normal');
    pdf.text(`שם: ${formData.doctor_name}`, pageWidth - 20, yPosition);
    yPosition += 6;
    pdf.text(`מספר רישיון: ${formData.doctor_license_number}`, pageWidth - 20, yPosition);
    yPosition += 6;
    if (formData.doctor_specialty) {
      pdf.text(`התמחות: ${formData.doctor_specialty}`, pageWidth - 20, yPosition);
      yPosition += 6;
    }
    if (formData.doctor_institution) {
      pdf.text(`מוסד רפואי: ${formData.doctor_institution}`, pageWidth - 20, yPosition);
      yPosition += 6;
    }
    yPosition += 8;

    // Diagnosis
    pdf.setFont('helvetica', 'bold');
    pdf.text('אבחנה רפואית:', pageWidth - 20, yPosition);
    yPosition += 8;
    pdf.setFont('helvetica', 'normal');
    const diagnosisSplit = pdf.splitTextToSize(formData.diagnosis, pageWidth - 40);
    pdf.text(diagnosisSplit, pageWidth - 20, yPosition, { align: 'right' });
    yPosition += diagnosisSplit.length * 6 + 8;

    // Prognosis
    pdf.setFont('helvetica', 'bold');
    pdf.text('פרוגנוזה:', pageWidth - 20, yPosition);
    yPosition += 8;
    pdf.setFont('helvetica', 'normal');
    const prognosisLabel = prognosisOptions.find(p => p.value === formData.prognosis)?.label || '';
    pdf.text(prognosisLabel, pageWidth - 20, yPosition);
    yPosition += 12;

    // Limitations
    if (formData.medical_limitations.length > 0) {
      pdf.setFont('helvetica', 'bold');
      pdf.text('מגבלות רפואיות:', pageWidth - 20, yPosition);
      yPosition += 8;
      pdf.setFont('helvetica', 'normal');
      formData.medical_limitations.forEach(lim => {
        const option = limitationOptions.find(o => o.value === lim);
        if (option) {
          pdf.text(`• ${option.label}`, pageWidth - 20, yPosition);
          yPosition += 6;
        }
      });
      yPosition += 6;
    }

    if (formData.limitations_notes) {
      pdf.setFont('helvetica', 'bold');
      pdf.text('הערות נוספות:', pageWidth - 20, yPosition);
      yPosition += 8;
      pdf.setFont('helvetica', 'normal');
      const notesSplit = pdf.splitTextToSize(formData.limitations_notes, pageWidth - 40);
      pdf.text(notesSplit, pageWidth - 20, yPosition, { align: 'right' });
      yPosition += notesSplit.length * 6 + 8;
    }

    // Recommendations
    if (formData.recommendations) {
      if (yPosition > 230) {
        pdf.addPage();
        yPosition = 20;
      }
      pdf.setFont('helvetica', 'bold');
      pdf.text('המלצות:', pageWidth - 20, yPosition);
      yPosition += 8;
      pdf.setFont('helvetica', 'normal');
      const recSplit = pdf.splitTextToSize(formData.recommendations, pageWidth - 40);
      pdf.text(recSplit, pageWidth - 20, yPosition, { align: 'right' });
      yPosition += recSplit.length * 6 + 10;
    }

    // Signature
    if (yPosition > 240) {
      pdf.addPage();
      yPosition = 20;
    }

    pdf.setFont('helvetica', 'bold');
    pdf.text('חתימת הרופא:', pageWidth - 20, yPosition);
    yPosition += 10;

    if (signatureRef.current && !signatureRef.current.isEmpty()) {
      const sig = signatureRef.current.toDataURL();
      pdf.addImage(sig, 'PNG', pageWidth - 80, yPosition, 60, 20);
      pdf.setFont('helvetica', 'normal');
      pdf.text(new Date().toLocaleDateString('he-IL'), pageWidth - 50, yPosition + 25, { align: 'center' });
    }

    // Footer
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'normal');
    const footerY = pdf.internal.pageSize.getHeight() - 20;
    pdf.text('עמותת משעול החיים (ע״ר 580767721) – נותנים כבוד לחיים', pageWidth / 2, footerY, { align: 'center' });
    pdf.text('office@wol.org.il | טלפון: 051-558-5368 | www.wol.org.il', pageWidth / 2, footerY + 5, { align: 'center' });

    return pdf;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate
    const validationResult = doctorApprovalSchema.safeParse(formData);
    if (!validationResult.success) {
      const errors = validationResult.error.errors.map(e => e.message).join('\n');
      toast.error(errors);
      return;
    }

    if (signatureRef.current?.isEmpty()) {
      toast.error('יש למלא חתימה');
      return;
    }

    if (!tokenData) {
      toast.error('טוקן לא תקף');
      return;
    }

    setSubmitting(true);

    try {
      // Execute reCAPTCHA
      const recaptchaToken = await executeRecaptcha('doctor_approval');
      if (!recaptchaToken) {
        throw new Error('reCAPTCHA verification failed');
      }

      // Verify reCAPTCHA token
      const verifyResponse = await supabase.functions.invoke('verify-recaptcha', {
        body: { 
          token: recaptchaToken,
          formType: 'doctor_approval',
          userIdentifier: tokenData.patient_id 
        },
      });

      if (verifyResponse.error || !verifyResponse.data?.success) {
        throw new Error('Security verification failed');
      }

      const signature = signatureRef.current?.toDataURL() || '';

      // Generate PDF
      const pdf = await generatePDF();
      const pdfBlob = pdf.output('blob');
      const fileName = `doctor_approval_${tokenData.patient_id}_${Date.now()}.pdf`;

      // Upload PDF
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('wish-documents')
        .upload(fileName, pdfBlob);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('wish-documents')
        .getPublicUrl(fileName);

      // Update database
      const { error: dbError } = await supabase
        .from('doctor_approvals')
        .update({
          doctor_name: formData.doctor_name,
          doctor_license_number: formData.doctor_license_number,
          doctor_specialty: formData.doctor_specialty || null,
          doctor_institution: formData.doctor_institution || null,
          diagnosis: formData.diagnosis,
          prognosis: formData.prognosis,
          medical_limitations: formData.medical_limitations,
          limitations_notes: formData.limitations_notes || null,
          recommendations: formData.recommendations || null,
          signature_data: signature,
          pdf_url: publicUrl,
          status: 'completed',
        })
        .eq('token', token);

      if (dbError) throw dbError;

      // Send confirmation email
      try {
        await supabase.functions.invoke('send-doctor-approval-confirmation', {
          body: {
            doctor_name: formData.doctor_name,
            patient_name: tokenData.patient_name,
            pdf_url: publicUrl,
          }
        });
      } catch (emailError) {
        console.error('Error sending email:', emailError);
      }

      toast.success('הטופס נשלח בהצלחה!', {
        description: 'תודה רבה על שיתוף הפעולה'
      });

      // Show success message
      setTimeout(() => {
        setTokenData({ ...tokenData, status: 'completed' });
      }, 1500);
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

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6 flex flex-col items-center gap-4">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="text-muted-foreground">טוען נתונים...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!tokenData || tokenData.status !== 'pending') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center p-4">
        <Card className="w-full max-w-md border-2 border-destructive">
          <CardContent className="pt-6 flex flex-col items-center gap-4">
            {tokenData?.status === 'completed' ? (
              <>
                <CheckCircle2 className="h-12 w-12 text-green-600" />
                <h2 className="text-2xl font-bold text-green-700">הטופס כבר הושלם</h2>
                <p className="text-center text-muted-foreground">
                  תודה רבה ד"ר {formData.doctor_name || 'הרופא'} על שיתוף הפעולה
                </p>
              </>
            ) : (
              <>
                <AlertCircle className="h-12 w-12 text-destructive" />
                <h2 className="text-2xl font-bold">הקישור אינו תקף</h2>
                <p className="text-center text-muted-foreground">
                  הקישור פג תוקף או אינו קיים
                </p>
              </>
            )}
            <Button onClick={() => navigate('/')}>חזרה לדף הבית</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 py-8 px-4 sm:px-6 lg:px-8" dir="rtl">
      <div className="max-w-4xl mx-auto">
        <Card className="border-2 border-primary/20 shadow-2xl">
          <CardHeader className="text-center space-y-4 pb-8 bg-gradient-to-b from-primary/5 to-transparent">
            <img src={logoForm} alt="עמותת משעול החיים" className="h-16 mx-auto" />
            <CardTitle className="text-3xl font-bold text-primary">אישור רופא מטפל</CardTitle>
            <p className="text-muted-foreground">
              טופס אישור רפואי למימוש משאלה במסגרת עמותת משעול החיים
            </p>
          </CardHeader>

          <CardContent className="space-y-8 pt-6">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Patient Info - Read Only */}
              <Card className="border-primary/20 bg-muted/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <FileText className="h-5 w-5 text-primary" />
                    פרטי המטופל
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>שם המטופל</Label>
                    <Input value={tokenData.patient_name} disabled />
                  </div>
                  <div>
                    <Label>תעודת זהות</Label>
                    <Input value={tokenData.patient_id} disabled />
                  </div>
                </CardContent>
              </Card>

              {/* Doctor Info */}
              <Card className="border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <FileText className="h-5 w-5 text-primary" />
                    מידע רופא
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="doctor_name">שם מלא *</Label>
                    <Input
                      id="doctor_name"
                      value={formData.doctor_name}
                      onChange={e => setFormData({ ...formData, doctor_name: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="doctor_license_number">מספר רישיון רופא *</Label>
                    <Input
                      id="doctor_license_number"
                      value={formData.doctor_license_number}
                      onChange={e => setFormData({ ...formData, doctor_license_number: e.target.value })}
                      maxLength={10}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="doctor_specialty">התמחות</Label>
                    <Input
                      id="doctor_specialty"
                      value={formData.doctor_specialty}
                      onChange={e => setFormData({ ...formData, doctor_specialty: e.target.value })}
                      placeholder="למשל: אונקולוגיה, רפואה פליאטיבית"
                    />
                  </div>
                  <div>
                    <Label htmlFor="doctor_institution">בית חולים / קופת חולים</Label>
                    <Input
                      id="doctor_institution"
                      value={formData.doctor_institution}
                      onChange={e => setFormData({ ...formData, doctor_institution: e.target.value })}
                      placeholder="למשל: שיבא, איכילוב, מכבי"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Medical Info */}
              <Card className="border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <FileText className="h-5 w-5 text-primary" />
                    אבחנה ופרוגנוזה
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="diagnosis">אבחנה רפואית *</Label>
                    <Textarea
                      id="diagnosis"
                      value={formData.diagnosis}
                      onChange={e => setFormData({ ...formData, diagnosis: e.target.value })}
                      placeholder="למשל: סרטן ריאה גרורתי – טיפול פליאטיבי פעיל"
                      rows={4}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="prognosis">פרוגנוזה משוערת *</Label>
                    <Select value={formData.prognosis} onValueChange={v => setFormData({ ...formData, prognosis: v as any })}>
                      <SelectTrigger>
                        <SelectValue placeholder="בחר פרוגנוזה" />
                      </SelectTrigger>
                      <SelectContent>
                        {prognosisOptions.map(option => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              {/* Medical Limitations */}
              <Card className="border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <FileText className="h-5 w-5 text-primary" />
                    מגבלות רפואיות למשאלה
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    {limitationOptions.map(option => (
                      <div key={option.value} className="flex items-center space-x-2 space-x-reverse">
                        <Checkbox
                          id={option.value}
                          checked={formData.medical_limitations.includes(option.value)}
                          onCheckedChange={checked => handleLimitationChange(option.value, !!checked)}
                        />
                        <Label htmlFor={option.value} className="cursor-pointer">
                          {option.label}
                        </Label>
                      </div>
                    ))}
                  </div>
                  <div>
                    <Label htmlFor="limitations_notes">הערות נוספות לגבי מגבלות רפואיות</Label>
                    <Textarea
                      id="limitations_notes"
                      value={formData.limitations_notes}
                      onChange={e => setFormData({ ...formData, limitations_notes: e.target.value })}
                      placeholder="פרט על מגבלות ספציפיות או שיקולים רפואיים נוספים"
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Recommendations */}
              <Card className="border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <FileText className="h-5 w-5 text-primary" />
                    המלצות
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div>
                    <Label htmlFor="recommendations">המלצות רפואיות למימוש המשאלה בתנאים בטוחים</Label>
                    <Textarea
                      id="recommendations"
                      value={formData.recommendations}
                      onChange={e => setFormData({ ...formData, recommendations: e.target.value })}
                      placeholder="המלצות למימוש המשאלה, שיקולים מיוחדים, וכו׳"
                      rows={4}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Legal Declaration */}
              <Card className="border-amber-500/50 bg-amber-50/50 dark:bg-amber-950/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl text-amber-800 dark:text-amber-400">
                    <Shield className="h-5 w-5" />
                    הצהרה משפטית
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed">
                    אני החתום מטה מאשר כי המידע הרפואי שמסרתי נמסר בתום לב, לפי שיקול דעתי המקצועי בלבד.
                    האישור ניתן לצורך בחינת התאמת המטופל למימוש משאלה במסגרת עמותת משעול החיים (ע״ר 580767721),
                    ואינו מהווה מסמך רפואי מחייב, התחייבות טיפולית או אישור מטעם המוסד הרפואי בו אני עובד.
                    השימוש במידע זה על ידי העמותה ייעשה בהתאם לחוק הגנת הפרטיות ולמטרותיה בלבד.
                  </p>
                </CardContent>
              </Card>

              {/* Signature */}
              <Card className="border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <FileText className="h-5 w-5 text-primary" />
                    חתימה דיגיטלית
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>חתימת הרופא *</Label>
                    <div className="border-2 border-primary/30 rounded-lg bg-white mt-2">
                      <SignatureCanvas
                        ref={signatureRef}
                        canvasProps={{
                          className: 'w-full h-32',
                        }}
                      />
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={clearSignature}
                      className="mt-2"
                    >
                      נקה חתימה
                    </Button>
                  </div>
                  <div>
                    <Label>תאריך</Label>
                    <Input value={new Date().toLocaleDateString('he-IL')} disabled />
                  </div>
                </CardContent>
              </Card>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={submitting}
                className="w-full text-lg py-6"
              >
                {submitting ? (
                  <>
                    <Loader2 className="ml-2 h-4 w-4 animate-spin" />
                    שולח טופס...
                  </>
                ) : (
                  'שלח אישור רופא'
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-muted-foreground space-y-1">
          <p className="font-semibold">עמותת משעול החיים (ע״ר 580767721) – נותנים כבוד לחיים</p>
          <p>office@wol.org.il | טלפון: 051-558-5368 | www.wol.org.il</p>
        </div>
      </div>
    </div>
  );
};

export default DoctorApprovalForm;