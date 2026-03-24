import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { ArrowRight, Send, Loader2, Heart } from 'lucide-react';
import { toast } from 'sonner';
import logoMain from '@/assets/logo-main.png';

const WISH_TYPES = [
  { value: 'family_gathering', label: 'מפגש משפחתי' },
  { value: 'trip', label: 'טיול / ביקור במקום מיוחד' },
  { value: 'meeting_person', label: 'פגישה עם אדם מיוחד' },
  { value: 'experience', label: 'חוויה מיוחדת' },
  { value: 'gift', label: 'מתנה / מזכרת' },
  { value: 'event', label: 'אירוע משפחתי' },
  { value: 'other', label: 'אחר' },
];

const PRIORITY_OPTIONS = [
  { value: 'urgent', label: 'דחוף - מצב רפואי קריטי' },
  { value: 'high', label: 'גבוה - תוך שבועות' },
  { value: 'normal', label: 'רגיל - גמיש בזמן' },
];

const MOBILITY_OPTIONS = [
  { value: 'independent', label: 'עצמאי' },
  { value: 'wheelchair', label: 'כיסא גלגלים' },
  { value: 'bedridden', label: 'מרותק למיטה' },
  { value: 'limited', label: 'מוגבלות חלקית' },
];

const MEDICAL_EQUIPMENT = [
  { value: 'oxygen', label: 'חמצן' },
  { value: 'wheelchair', label: 'כיסא גלגלים' },
  { value: 'stretcher', label: 'אלונקה' },
  { value: 'iv', label: 'עירוי' },
  { value: 'monitor', label: 'מוניטור' },
  { value: 'suction', label: 'יניקה' },
];

const StaffWishSubmission = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [user, setUser] = useState<any>(null);
  
  const [formData, setFormData] = useState({
    // Patient Details
    patientName: '',
    patientIdNumber: '',
    patientPhone: '',
    patientEmail: '',
    patientAge: '',
    patientGender: '',
    patientAddress: '',
    patientCity: '',
    
    // Medical Info
    medicalCondition: '',
    prognosis: '',
    treatingPhysician: '',
    treatingInstitution: '',
    mobilityStatus: '',
    medicalEquipment: [] as string[],
    
    // Emergency Contact
    emergencyContactName: '',
    emergencyContactPhone: '',
    emergencyContactRelation: '',
    
    // Wish Details
    wishType: '',
    wishDescription: '',
    wishPriority: 'normal',
    specialRequirements: '',
    preferredDates: '',
    
    // Staff Info
    submitterRole: '',
    staffNotes: '',
  });

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      navigate('/staff/login');
      return;
    }
    setUser(session.user);
    setLoading(false);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleEquipmentChange = (equipment: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      medicalEquipment: checked
        ? [...prev.medicalEquipment, equipment]
        : prev.medicalEquipment.filter(e => e !== equipment)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    const requiredFields = ['patientName', 'patientIdNumber', 'wishDescription', 'wishType'];
    const missingFields = requiredFields.filter(field => !formData[field as keyof typeof formData]?.toString().trim());
    
    if (missingFields.length > 0) {
      toast.error('נא למלא את כל השדות הנדרשים: שם מטופל, ת.ז., סוג משאלה ותיאור המשאלה');
      return;
    }

    setSubmitting(true);

    try {
      const { error } = await supabase.from('wish_applications').insert({
        patient_name: formData.patientName.trim(),
        patient_id_number: formData.patientIdNumber.trim(),
        patient_phone: formData.patientPhone.trim() || null,
        patient_email: formData.patientEmail.trim() || null,
        patient_age: formData.patientAge ? parseInt(formData.patientAge) : null,
        patient_gender: formData.patientGender || null,
        patient_address: formData.patientAddress.trim() || null,
        patient_city: formData.patientCity.trim() || null,
        medical_condition: formData.medicalCondition.trim() || null,
        prognosis: formData.prognosis.trim() || null,
        treating_physician: formData.treatingPhysician.trim() || null,
        treating_institution: formData.treatingInstitution.trim() || null,
        mobility_status: formData.mobilityStatus || null,
        medical_equipment_needed: formData.medicalEquipment.length > 0 ? formData.medicalEquipment : null,
        emergency_contact_name: formData.emergencyContactName.trim() || null,
        emergency_contact_phone: formData.emergencyContactPhone.trim() || null,
        emergency_contact_relation: formData.emergencyContactRelation.trim() || null,
        wish_type: formData.wishType,
        wish_description: formData.wishDescription.trim(),
        wish_priority: formData.wishPriority,
        special_requirements: formData.specialRequirements.trim() || null,
        preferred_dates: formData.preferredDates.trim() || null,
        submitter_type: 'staff',
        submitter_id: user?.id,
        submitter_name: user?.email,
        submitter_role: formData.submitterRole.trim() || null,
        staff_notes: formData.staffNotes.trim() || null,
        status: 'submitted',
        submitted_at: new Date().toISOString(),
      });

      if (error) throw error;

      toast.success('המשאלה הוגשה בהצלחה!');
      navigate('/staff/portal');
    } catch (error: any) {
      console.error('Error submitting wish:', error);
      toast.error('שגיאה בהגשת המשאלה: ' + error.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-purple-50 py-8" dir="rtl">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <Button variant="ghost" asChild className="mb-4">
            <Link to="/staff/portal">
              <ArrowRight className="h-4 w-4 ml-2" />
              חזרה לפורטל
            </Link>
          </Button>
          
          <div className="flex items-center gap-4">
            <img src={logoMain} alt="משעול החיים" className="h-16" />
            <div>
              <h1 className="text-2xl font-bold text-foreground">הגשת משאלה חדשה</h1>
              <p className="text-muted-foreground">טופס להגשת משאלה עבור מטופל על ידי הצוות המטפל</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Patient Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="bg-blue-500 text-white p-2 rounded-lg">
                  <Heart className="h-5 w-5" />
                </div>
                פרטי המטופל
              </CardTitle>
              <CardDescription>מידע בסיסי על המטופל</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="patientName">שם מלא *</Label>
                <Input
                  id="patientName"
                  value={formData.patientName}
                  onChange={(e) => handleInputChange('patientName', e.target.value)}
                  placeholder="שם פרטי ומשפחה"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="patientIdNumber">תעודת זהות *</Label>
                <Input
                  id="patientIdNumber"
                  value={formData.patientIdNumber}
                  onChange={(e) => handleInputChange('patientIdNumber', e.target.value)}
                  placeholder="מספר ת.ז."
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="patientPhone">טלפון</Label>
                <Input
                  id="patientPhone"
                  type="tel"
                  value={formData.patientPhone}
                  onChange={(e) => handleInputChange('patientPhone', e.target.value)}
                  placeholder="מספר טלפון"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="patientEmail">דוא"ל</Label>
                <Input
                  id="patientEmail"
                  type="email"
                  value={formData.patientEmail}
                  onChange={(e) => handleInputChange('patientEmail', e.target.value)}
                  placeholder="כתובת דוא״ל"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="patientAge">גיל</Label>
                <Input
                  id="patientAge"
                  type="number"
                  value={formData.patientAge}
                  onChange={(e) => handleInputChange('patientAge', e.target.value)}
                  placeholder="גיל המטופל"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="patientGender">מין</Label>
                <Select value={formData.patientGender} onValueChange={(v) => handleInputChange('patientGender', v)}>
                  <SelectTrigger>
                    <SelectValue placeholder="בחר מין" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">זכר</SelectItem>
                    <SelectItem value="female">נקבה</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="patientCity">עיר</Label>
                <Input
                  id="patientCity"
                  value={formData.patientCity}
                  onChange={(e) => handleInputChange('patientCity', e.target.value)}
                  placeholder="עיר מגורים"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="patientAddress">כתובת</Label>
                <Input
                  id="patientAddress"
                  value={formData.patientAddress}
                  onChange={(e) => handleInputChange('patientAddress', e.target.value)}
                  placeholder="כתובת מלאה"
                />
              </div>
            </CardContent>
          </Card>

          {/* Medical Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="bg-green-500 text-white p-2 rounded-lg">
                  <Heart className="h-5 w-5" />
                </div>
                מידע רפואי
              </CardTitle>
              <CardDescription>פרטים על המצב הרפואי של המטופל</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="medicalCondition">מצב רפואי / אבחנה</Label>
                <Textarea
                  id="medicalCondition"
                  value={formData.medicalCondition}
                  onChange={(e) => handleInputChange('medicalCondition', e.target.value)}
                  placeholder="תיאור המצב הרפואי"
                  rows={3}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="prognosis">פרוגנוזה</Label>
                <Input
                  id="prognosis"
                  value={formData.prognosis}
                  onChange={(e) => handleInputChange('prognosis', e.target.value)}
                  placeholder="הערכת מצב"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="mobilityStatus">מצב ניידות</Label>
                <Select value={formData.mobilityStatus} onValueChange={(v) => handleInputChange('mobilityStatus', v)}>
                  <SelectTrigger>
                    <SelectValue placeholder="בחר מצב ניידות" />
                  </SelectTrigger>
                  <SelectContent>
                    {MOBILITY_OPTIONS.map(opt => (
                      <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="treatingPhysician">רופא מטפל</Label>
                <Input
                  id="treatingPhysician"
                  value={formData.treatingPhysician}
                  onChange={(e) => handleInputChange('treatingPhysician', e.target.value)}
                  placeholder="שם הרופא המטפל"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="treatingInstitution">מוסד מטפל</Label>
                <Input
                  id="treatingInstitution"
                  value={formData.treatingInstitution}
                  onChange={(e) => handleInputChange('treatingInstitution', e.target.value)}
                  placeholder="בית חולים / קופת חולים"
                />
              </div>
              
              <div className="space-y-2 md:col-span-2">
                <Label>ציוד רפואי נדרש</Label>
                <div className="flex flex-wrap gap-4">
                  {MEDICAL_EQUIPMENT.map(eq => (
                    <div key={eq.value} className="flex items-center space-x-2 space-x-reverse">
                      <Checkbox
                        id={eq.value}
                        checked={formData.medicalEquipment.includes(eq.value)}
                        onCheckedChange={(checked) => handleEquipmentChange(eq.value, !!checked)}
                      />
                      <Label htmlFor={eq.value} className="cursor-pointer">{eq.label}</Label>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Emergency Contact */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="bg-orange-500 text-white p-2 rounded-lg">
                  <Heart className="h-5 w-5" />
                </div>
                איש קשר לחירום
              </CardTitle>
              <CardDescription>פרטי בן משפחה או מטפל עיקרי</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="emergencyContactName">שם</Label>
                <Input
                  id="emergencyContactName"
                  value={formData.emergencyContactName}
                  onChange={(e) => handleInputChange('emergencyContactName', e.target.value)}
                  placeholder="שם איש הקשר"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="emergencyContactPhone">טלפון</Label>
                <Input
                  id="emergencyContactPhone"
                  type="tel"
                  value={formData.emergencyContactPhone}
                  onChange={(e) => handleInputChange('emergencyContactPhone', e.target.value)}
                  placeholder="מספר טלפון"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="emergencyContactRelation">קרבה</Label>
                <Input
                  id="emergencyContactRelation"
                  value={formData.emergencyContactRelation}
                  onChange={(e) => handleInputChange('emergencyContactRelation', e.target.value)}
                  placeholder="קרבה למטופל (בן/בת, בן זוג...)"
                />
              </div>
            </CardContent>
          </Card>

          {/* Wish Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="bg-purple-500 text-white p-2 rounded-lg">
                  <Heart className="h-5 w-5" />
                </div>
                פרטי המשאלה
              </CardTitle>
              <CardDescription>תיאור המשאלה שהמטופל רוצה להגשים</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="wishType">סוג משאלה *</Label>
                  <Select value={formData.wishType} onValueChange={(v) => handleInputChange('wishType', v)}>
                    <SelectTrigger>
                      <SelectValue placeholder="בחר סוג משאלה" />
                    </SelectTrigger>
                    <SelectContent>
                      {WISH_TYPES.map(type => (
                        <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="wishPriority">דחיפות</Label>
                  <Select value={formData.wishPriority} onValueChange={(v) => handleInputChange('wishPriority', v)}>
                    <SelectTrigger>
                      <SelectValue placeholder="בחר רמת דחיפות" />
                    </SelectTrigger>
                    <SelectContent>
                      {PRIORITY_OPTIONS.map(opt => (
                        <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="wishDescription">תיאור המשאלה *</Label>
                <Textarea
                  id="wishDescription"
                  value={formData.wishDescription}
                  onChange={(e) => handleInputChange('wishDescription', e.target.value)}
                  placeholder="תאר את המשאלה בפירוט - מה המטופל רוצה להגשים, למה זה חשוב לו, פרטים רלוונטיים..."
                  rows={4}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="specialRequirements">דרישות מיוחדות</Label>
                <Textarea
                  id="specialRequirements"
                  value={formData.specialRequirements}
                  onChange={(e) => handleInputChange('specialRequirements', e.target.value)}
                  placeholder="התאמות נגישות, דרישות רפואיות מיוחדות, העדפות..."
                  rows={2}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="preferredDates">תאריכים מועדפים</Label>
                <Input
                  id="preferredDates"
                  value={formData.preferredDates}
                  onChange={(e) => handleInputChange('preferredDates', e.target.value)}
                  placeholder="תאריכים או טווח זמנים מועדף"
                />
              </div>
            </CardContent>
          </Card>

          {/* Staff Notes */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="bg-teal-500 text-white p-2 rounded-lg">
                  <Heart className="h-5 w-5" />
                </div>
                פרטי המגיש
              </CardTitle>
              <CardDescription>מידע על איש הצוות המגיש את הבקשה</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="space-y-2">
                <Label htmlFor="submitterRole">תפקיד המגיש</Label>
                <Input
                  id="submitterRole"
                  value={formData.submitterRole}
                  onChange={(e) => handleInputChange('submitterRole', e.target.value)}
                  placeholder="אחות, עובדת סוציאלית, רופא..."
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="staffNotes">הערות צוות</Label>
                <Textarea
                  id="staffNotes"
                  value={formData.staffNotes}
                  onChange={(e) => handleInputChange('staffNotes', e.target.value)}
                  placeholder="הערות נוספות לצוות העמותה..."
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          {/* Submit Button */}
          <div className="flex justify-center">
            <Button 
              type="submit" 
              size="lg" 
              disabled={submitting}
              className="gap-2 px-8"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  שולח...
                </>
              ) : (
                <>
                  <Send className="h-5 w-5" />
                  הגש משאלה
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StaffWishSubmission;
