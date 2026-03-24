import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Clock, Circle, FileText, Upload, Send, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { FileUpload } from '@/components/FileUpload';
import PatientSupportAgreementForm from '@/components/PatientSupportAgreementForm';
import { useLanguage } from '@/contexts/LanguageContext';

interface FormStatus {
  patient_consent: 'not_started' | 'completed';
  doctor_approval: 'not_started' | 'completed';
  power_of_attorney: 'not_started' | 'completed';
}

interface ApplicationData {
  id?: string;
  patient_name: string;
  patient_id_number: string;
  patient_phone: string;
  patient_email: string;
}

export default function SubmitForms() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { language } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [applicationId, setApplicationId] = useState<string | null>(null);
  const [formStatus, setFormStatus] = useState<FormStatus>({
    patient_consent: 'not_started',
    doctor_approval: 'not_started',
    power_of_attorney: 'not_started',
  });
  const [applicationData, setApplicationData] = useState<ApplicationData>({
    patient_name: '',
    patient_id_number: '',
    patient_phone: '',
    patient_email: '',
  });
  const [showPatientForm, setShowPatientForm] = useState(false);
  const [showDoctorUpload, setShowDoctorUpload] = useState(false);
  const [completionDates, setCompletionDates] = useState<Record<string, string>>({});

  // Load from localStorage on mount
  useEffect(() => {
    const savedAppId = localStorage.getItem('wishApplicationId');
    if (savedAppId) {
      setApplicationId(savedAppId);
      loadApplicationData(savedAppId);
    }
  }, []);

  const loadApplicationData = async (appId: string) => {
    setLoading(true);
    try {
      // Load application
      const { data: app, error: appError } = await supabase
        .from('wish_applications')
        .select('*')
        .eq('id', appId)
        .single();

      if (appError) throw appError;

      if (app) {
        setApplicationData({
          patient_name: app.patient_name,
          patient_id_number: app.patient_id_number,
          patient_phone: app.patient_phone || '',
          patient_email: app.patient_email || '',
        });
      }

      // Load form statuses
      const { data: forms, error: formsError } = await supabase
        .from('application_forms')
        .select('*')
        .eq('application_id', appId);

      if (formsError) throw formsError;

      const newStatus: FormStatus = {
        patient_consent: 'not_started',
        doctor_approval: 'not_started',
        power_of_attorney: 'not_started',
      };

      const dates: Record<string, string> = {};

      forms?.forEach((form) => {
        if (form.status === 'completed') {
          newStatus[form.form_type as keyof FormStatus] = 'completed';
          if (form.completed_at) {
            dates[form.form_type] = new Date(form.completed_at).toLocaleDateString('he-IL');
          }
        }
      });

      setFormStatus(newStatus);
      setCompletionDates(dates);
    } catch (error) {
      console.error('Error loading application:', error);
    } finally {
      setLoading(false);
    }
  };

  const createApplication = async () => {
    if (!applicationData.patient_name || !applicationData.patient_id_number) {
      toast({
        title: 'שגיאה',
        description: 'נא למלא שם מלא ותעודת זהות',
        variant: 'destructive',
      });
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('wish_applications')
        .insert([{
          patient_name: applicationData.patient_name,
          patient_id_number: applicationData.patient_id_number,
          patient_phone: applicationData.patient_phone,
          patient_email: applicationData.patient_email,
          status: 'draft',
        }])
        .select()
        .single();

      if (error) throw error;

      if (data) {
        setApplicationId(data.id);
        localStorage.setItem('wishApplicationId', data.id);
        
        // Create initial form records
        const formRecords = ['patient_consent', 'doctor_approval', 'power_of_attorney'].map(type => ({
          application_id: data.id,
          form_type: type,
          status: 'not_started',
        }));

        await supabase.from('application_forms').insert(formRecords);

        toast({
          title: 'הצלחה',
          description: 'הבקשה נוצרה בהצלחה',
        });
      }
    } catch (error) {
      console.error('Error creating application:', error);
      toast({
        title: 'שגיאה',
        description: 'אירעה שגיאה ביצירת הבקשה',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const updateFormStatus = async (formType: keyof FormStatus, status: 'completed', fileUrl?: string) => {
    if (!applicationId) return;

    try {
      const { error } = await supabase
        .from('application_forms')
        .update({
          status,
          completed_at: new Date().toISOString(),
          file_url: fileUrl || null,
        })
        .eq('application_id', applicationId)
        .eq('form_type', formType);

      if (error) throw error;

      setFormStatus(prev => ({ ...prev, [formType]: status }));
      setCompletionDates(prev => ({ ...prev, [formType]: new Date().toLocaleDateString('he-IL') }));
    } catch (error) {
      console.error('Error updating form status:', error);
    }
  };

  const handleDoctorUpload = (fileUrl: string) => {
    updateFormStatus('doctor_approval', 'completed', fileUrl);
    setShowDoctorUpload(false);
  };

  const handleSubmitApplication = async () => {
    if (!applicationId) return;

    setLoading(true);
    try {
      const { error } = await supabase
        .from('wish_applications')
        .update({
          status: 'submitted',
          submitted_at: new Date().toISOString(),
        })
        .eq('id', applicationId);

      if (error) throw error;

      toast({
        title: '✅ הבקשה נשלחה בהצלחה',
        description: 'נציג מהעמותה ייצור אתכם בהקדם',
      });

      localStorage.removeItem('wishApplicationId');
      
      setTimeout(() => {
        navigate('/');
      }, 2000);
    } catch (error) {
      console.error('Error submitting application:', error);
      toast({
        title: 'שגיאה',
        description: 'אירעה שגיאה בשליחת הבקשה',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    if (status === 'completed') return <CheckCircle2 className="h-6 w-6 text-green-600" />;
    return <Circle className="h-6 w-6 text-muted-foreground" />;
  };

  const canSubmit = formStatus.patient_consent === 'completed' && formStatus.doctor_approval === 'completed';

  if (!applicationId) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 py-16">
        <div className="container max-w-2xl">
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl text-center">הגשת בקשה למשאלה</CardTitle>
              <CardDescription className="text-center">
                Submit a Wish Application
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="patient_name">שם מלא *</Label>
                  <Input
                    id="patient_name"
                    value={applicationData.patient_name}
                    onChange={(e) => setApplicationData(prev => ({ ...prev, patient_name: e.target.value }))}
                    placeholder="שם פרטי ושם משפחה"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="patient_id">תעודת זהות *</Label>
                  <Input
                    id="patient_id"
                    value={applicationData.patient_id_number}
                    onChange={(e) => setApplicationData(prev => ({ ...prev, patient_id_number: e.target.value.replace(/\D/g, '') }))}
                    placeholder="123456789"
                    maxLength={9}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="patient_phone">טלפון</Label>
                  <Input
                    id="patient_phone"
                    value={applicationData.patient_phone}
                    onChange={(e) => setApplicationData(prev => ({ ...prev, patient_phone: e.target.value.replace(/\D/g, '') }))}
                    placeholder="0501234567"
                  />
                </div>
                <div>
                  <Label htmlFor="patient_email">דוא"ל</Label>
                  <Input
                    id="patient_email"
                    type="email"
                    value={applicationData.patient_email}
                    onChange={(e) => setApplicationData(prev => ({ ...prev, patient_email: e.target.value }))}
                    placeholder="example@email.com"
                  />
                </div>
              </div>
              <Button
                size="lg"
                className="w-full"
                onClick={createApplication}
                disabled={loading}
              >
                {loading ? 'יוצר בקשה...' : 'התחל הגשת בקשה'}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 py-16" dir="rtl">
      <div className="container max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">הגשת בקשה למשאלה</h1>
          <p className="text-lg text-muted-foreground">Submit a Wish Application</p>
          <p className="text-sm text-muted-foreground mt-2">
            מטופל/ת: {applicationData.patient_name}
          </p>
        </div>

        <div className="space-y-6 mb-8">
          {/* Patient Consent Form */}
          <Card className={`${formStatus.patient_consent === 'completed' ? 'border-green-500 border-2' : 'border-yellow-500 border-2 animate-pulse'}`}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4 flex-1">
                  {getStatusIcon(formStatus.patient_consent)}
                  <div>
                    <CardTitle>הסכמת מטופל לתמיכה</CardTitle>
                    <CardDescription>Patient Support Agreement (חובה)</CardDescription>
                    {completionDates.patient_consent && (
                      <p className="text-sm text-muted-foreground mt-1">
                        הושלם בתאריך {completionDates.patient_consent}
                      </p>
                    )}
                  </div>
                </div>
                <Button
                  variant={formStatus.patient_consent === 'completed' ? 'outline' : 'default'}
                  onClick={() => setShowPatientForm(true)}
                >
                  <FileText className="h-4 w-4 ml-2" />
                  {formStatus.patient_consent === 'completed' ? 'צפה/ערוך' : 'מלא טופס'}
                </Button>
              </div>
            </CardHeader>
          </Card>

          {/* Doctor Approval */}
          <Card className={`${formStatus.doctor_approval === 'completed' ? 'border-green-500 border-2' : 'border-yellow-500 border-2 animate-pulse'}`}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4 flex-1">
                  {getStatusIcon(formStatus.doctor_approval)}
                  <div>
                    <CardTitle>אישור רופא מטפל</CardTitle>
                    <CardDescription>Doctor's Approval (חובה)</CardDescription>
                    {completionDates.doctor_approval && (
                      <p className="text-sm text-muted-foreground mt-1">
                        הועלה בתאריך {completionDates.doctor_approval}
                      </p>
                    )}
                  </div>
                </div>
                <Button
                  variant={formStatus.doctor_approval === 'completed' ? 'outline' : 'default'}
                  onClick={() => setShowDoctorUpload(true)}
                >
                  <Upload className="h-4 w-4 ml-2" />
                  {formStatus.doctor_approval === 'completed' ? 'החלף קובץ' : 'העלה PDF'}
                </Button>
              </div>
            </CardHeader>
          </Card>

          {/* Power of Attorney */}
          <Card className={`${formStatus.power_of_attorney === 'completed' ? 'border-green-500 border-2' : ''}`}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4 flex-1">
                  {getStatusIcon(formStatus.power_of_attorney)}
                  <div>
                    <CardTitle>טופס ייפוי כוח</CardTitle>
                    <CardDescription>Power of Attorney (אופציונלי)</CardDescription>
                    {completionDates.power_of_attorney && (
                      <p className="text-sm text-muted-foreground mt-1">
                        הושלם בתאריך {completionDates.power_of_attorney}
                      </p>
                    )}
                  </div>
                </div>
                <Button variant="outline" disabled>
                  <FileText className="h-4 w-4 ml-2" />
                  בקרוב
                </Button>
              </div>
            </CardHeader>
          </Card>
        </div>

        {/* Submit Button */}
        <Card className="bg-primary/5">
          <CardContent className="pt-6">
            {!canSubmit && (
              <div className="flex items-center gap-2 mb-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <AlertCircle className="h-5 w-5 text-yellow-600" />
                <p className="text-sm text-yellow-800">
                  יש להשלים את כל הטפסים החובה לפני שליחת הבקשה
                </p>
              </div>
            )}
            <Button
              size="lg"
              className="w-full"
              onClick={handleSubmitApplication}
              disabled={!canSubmit || loading}
            >
              <Send className="h-5 w-5 ml-2" />
              {loading ? 'שולח...' : 'שלח בקשה למשאלה'}
            </Button>
          </CardContent>
        </Card>

        {/* Patient Form Modal */}
        {showPatientForm && (
          <PatientSupportAgreementForm 
            onClose={() => {
              setShowPatientForm(false);
              // Mark as completed
              updateFormStatus('patient_consent', 'completed');
            }} 
          />
        )}

        {/* Doctor Upload Modal */}
        <Dialog open={showDoctorUpload} onOpenChange={setShowDoctorUpload}>
          <DialogContent className="max-w-2xl" dir="rtl">
            <DialogHeader>
              <DialogTitle>העלאת אישור רופא מטפל</DialogTitle>
              <DialogDescription>
                העלה קובץ PDF חתום מהרופא המטפל
              </DialogDescription>
            </DialogHeader>
            <FileUpload
              applicationId={applicationId}
              formType="doctor_approval"
              onUploadComplete={handleDoctorUpload}
            />
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}