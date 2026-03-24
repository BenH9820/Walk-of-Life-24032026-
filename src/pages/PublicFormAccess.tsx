import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, FileText, ExternalLink } from 'lucide-react';

interface FormLinkData {
  id: string;
  form_type: string;
  patient_name: string;
  patient_id: string | null;
  status: string;
  expires_at: string;
}

const PublicFormAccess = () => {
  const { formType, token } = useParams<{ formType: string; token: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [linkData, setLinkData] = useState<FormLinkData | null>(null);

  useEffect(() => {
    if (!formType || !token) {
      toast.error('קישור לא תקין');
      navigate('/');
      return;
    }

    loadFormLink();
  }, [formType, token]);

  const loadFormLink = async () => {
    try {
      const { data, error } = await supabase
        .from('form_links')
        .select('*')
        .eq('access_token', token)
        .eq('form_type', formType)
        .single();

      if (error || !data) {
        toast.error('קישור לא תקף או שפג תוקפו');
        navigate('/');
        return;
      }

      // Check if expired
      if (new Date(data.expires_at) < new Date()) {
        toast.error('קישור זה פג תוקפו');
        navigate('/');
        return;
      }

      // Check if already completed
      if (data.status === 'completed') {
        toast.info('טופס זה כבר הושלם');
        navigate('/');
        return;
      }

      setLinkData(data);
    } catch (error: any) {
      console.error('Error loading form link:', error);
      toast.error('שגיאה בטעינת הטופס');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const handleFormComplete = async () => {
    if (!linkData) return;

    try {
      await supabase
        .from('form_links')
        .update({
          status: 'completed',
          used_at: new Date().toISOString(),
        })
        .eq('id', linkData.id);

      toast.success('הטופס נשלח בהצלחה!');
      setTimeout(() => navigate('/'), 2000);
    } catch (error: any) {
      console.error('Error updating form link:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
          <p>טוען טופס...</p>
        </div>
      </div>
    );
  }

  if (!linkData) {
    return null;
  }

  // Redirect to existing form pages for specific types
  if (formType === 'doctor_approval') {
    // For doctor approval, redirect to existing page with token
    navigate(`/doctor-approval/${token}`);
    return null;
  }

  if (formType === 'family_feedback') {
    // For family feedback, redirect to existing page with token query param
    navigate(`/family-feedback?token=${token}`);
    return null;
  }

  // Render patient consent form - redirect to submit forms with pre-filled info
  if (formType === 'patient_consent') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5 py-8 px-4" dir="rtl">
        <div className="container max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-6 w-6 text-primary" />
                טופס הסכמת מטופל
              </CardTitle>
              <CardDescription>
                {linkData.patient_name && (
                  <>
                    עבור: <strong>{linkData.patient_name}</strong>
                    {linkData.patient_id && <> | ת.ז.: {linkData.patient_id}</>}
                  </>
                )}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground">
                ברוך הבא לתהליך הגשת הסכמת המטופל עבור שירותי עמותת משעול החיים.
                לחץ על הכפתור להמשיך למילוי הטופס המלא.
              </p>
              <Button 
                onClick={() => {
                  handleFormComplete();
                  navigate('/submit-forms');
                }}
                className="w-full"
              >
                <ExternalLink className="h-4 w-4 ml-2" />
                המשך למילוי הטופס
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Render wish application form
  if (formType === 'wish_application') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5 py-8 px-4" dir="rtl">
        <div className="container max-w-4xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>שאלון משאלת מטופל</CardTitle>
              <CardDescription>
                {linkData.patient_name && `עבור: ${linkData.patient_name}`}
                <br />
                אנא מלאו את השאלון על מנת שנוכל ללוות אתכם בצורה הטובה ביותר.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-center py-8">
                שאלון המשאלה יוטמע כאן. לחץ על הכפתור למטה להפניה לדף המלא.
              </p>
              <div className="flex justify-center">
                <a 
                  href="/submit-forms" 
                  className="bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:bg-primary/90"
                  onClick={handleFormComplete}
                >
                  עבור לשאלון המלא
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center" dir="rtl">
      <Card>
        <CardContent className="pt-6">
          <p>סוג טופס לא מוכר: {formType}</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default PublicFormAccess;