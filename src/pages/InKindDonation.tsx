import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Heart, CheckCircle2 } from "lucide-react";
import SignatureCanvas from "react-signature-canvas";
import logoMain from "@/assets/logo-main.png";
import { useRecaptcha } from "@/hooks/useRecaptcha";

const DONATION_TYPES = [
  "ליווי רגשי/חברתי",
  "טיפול פארא-רפואי",
  "פסיכולוגיה/תרפיות רגשיות",
  "ליווי רוחני/דתי",
  "יופי ורווחה",
  "מוזיקה",
  "ייעוץ משפטי",
  "ייעוץ כלכלי/מיצוי זכויות",
  "גישור משפחתי",
  "הנדימן/עבודות קטנות",
  "הסעות",
  "צילום/וידאו",
  "ציוד מתכלה",
  "ציוד מושאל",
  "אירוח/מקום לאירוע",
  "אחר"
];

const AREAS = ["צפון", "חיפה", "שרון", "מרכז", "ירושלים", "שפלה", "דרום", "ארצי"];
const LANGUAGES = ["עברית", "ערבית", "רוסית", "אמהרית", "אנגלית", "אחרת"];
const UNIT_TYPES = ["שעה", "מפגש", "יום", "פרויקט", "פריט", "ערכה", "שימוש בציוד", "מקום/אולם", "הסעה", "אחר"];
const FREQUENCIES = ["חד-פעמי", "שבועי", "חודשי", "לפי קריאה"];
const DAYS = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];
const COORDINATION_METHODS = ["טלפון", "ווטסאפ", "מייל"];
const RECOGNITION_PREFERENCES = ["פוסט תודה", "אזכור באתר", "תעודת הוקרה דיגיטלית", "אנונימי"];

export default function InKindDonation() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [signatureRef, setSignatureRef] = useState<SignatureCanvas | null>(null);
  const { executeRecaptcha } = useRecaptcha();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    companyName: "",
    role: "",
    phone: "",
    email: "",
    address: "",
    serviceAreas: [] as string[],
    languages: [] as string[],
    donationTypes: [] as string[],
    donationDescription: "",
    unitType: "",
    quantity: 1,
    frequency: "",
    dateRangeStart: "",
    dateRangeEnd: "",
    serviceLocation: "",
    geographicCoverage: [] as string[],
    limitations: "",
    estimatedValue: "",
    preferredDays: [] as string[],
    preferredHours: "",
    shortNotice: false,
    coordinationMethod: "",
    allowPublicRecognition: false,
    recognitionPreference: "",
    newsletterConsent: false,
    agreedToTerms: false,
  });

  const toggleArrayItem = (array: string[], item: string) => {
    return array.includes(item) 
      ? array.filter(i => i !== item)
      : [...array, item];
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.firstName || !formData.lastName || !formData.phone || !formData.email) {
      toast.error("נא למלא את כל שדות החובה");
      return;
    }

    if (formData.serviceAreas.length === 0) {
      toast.error("נא לבחור לפחות אזור פעילות אחד");
      return;
    }

    if (formData.languages.length === 0) {
      toast.error("נא לבחור לפחות שפת שירות אחת");
      return;
    }

    if (formData.donationTypes.length === 0) {
      toast.error("נא לבחור לפחות סוג תרומה אחד");
      return;
    }

    if (!formData.donationDescription || !formData.unitType || !formData.frequency) {
      toast.error("נא למלא את כל פרטי התרומה");
      return;
    }

    if (formData.geographicCoverage.length === 0) {
      toast.error("נא לבחור לפחות אזור כיסוי גאוגרפי אחד");
      return;
    }

    if (formData.preferredDays.length === 0) {
      toast.error("נא לבחור לפחות יום אחד מועדף");
      return;
    }

    if (!formData.coordinationMethod) {
      toast.error("נא לבחור אמצעי תיאום מועדף");
      return;
    }

    if (!formData.agreedToTerms) {
      toast.error("נא לאשר את תנאי השימוש");
      return;
    }

    if (!signatureRef || signatureRef.isEmpty()) {
      toast.error("נא לחתום על הטופס");
      return;
    }

    setIsSubmitting(true);

    try {
      // Execute reCAPTCHA
      const recaptchaToken = await executeRecaptcha('inkind_donation');
      if (!recaptchaToken) {
        throw new Error('reCAPTCHA verification failed');
      }

      // Verify reCAPTCHA token
      const verifyResponse = await supabase.functions.invoke('verify-recaptcha', {
        body: { 
          token: recaptchaToken,
          formType: 'in_kind_donation',
          userIdentifier: formData.email 
        },
      });

      if (verifyResponse.error || !verifyResponse.data?.success) {
        throw new Error('Security verification failed');
      }

      const signatureData = signatureRef.toDataURL();

      // Insert to database
      const { data: donation, error: dbError } = await supabase
        .from("in_kind_donations")
        .insert({
          first_name: formData.firstName,
          last_name: formData.lastName,
          company_name: formData.companyName || null,
          role: formData.role || null,
          phone: formData.phone,
          email: formData.email,
          address: formData.address || null,
          service_areas: formData.serviceAreas,
          languages: formData.languages,
          donation_types: formData.donationTypes,
          donation_description: formData.donationDescription,
          unit_type: formData.unitType,
          quantity: formData.quantity,
          frequency: formData.frequency,
          date_range_start: formData.dateRangeStart || null,
          date_range_end: formData.dateRangeEnd || null,
          service_location: formData.serviceLocation || null,
          geographic_coverage: formData.geographicCoverage,
          limitations: formData.limitations || null,
          estimated_value: formData.estimatedValue ? parseFloat(formData.estimatedValue) : null,
          preferred_days: formData.preferredDays,
          preferred_hours: formData.preferredHours || null,
          short_notice: formData.shortNotice,
          coordination_method: formData.coordinationMethod,
          allow_public_recognition: formData.allowPublicRecognition,
          recognition_preference: formData.recognitionPreference || null,
          newsletter_consent: formData.newsletterConsent,
          signature_data: signatureData,
          signature_date: new Date().toISOString().split('T')[0],
        })
        .select()
        .single();

      if (dbError) throw dbError;

      // Send emails
      const { error: emailError } = await supabase.functions.invoke("send-inkind-donation", {
        body: {
          firstName: formData.firstName,
          lastName: formData.lastName,
          companyName: formData.companyName,
          role: formData.role,
          phone: formData.phone,
          email: formData.email,
          address: formData.address,
          serviceAreas: formData.serviceAreas,
          languages: formData.languages,
          donationTypes: formData.donationTypes,
          donationDescription: formData.donationDescription,
          unitType: formData.unitType,
          quantity: formData.quantity,
          frequency: formData.frequency,
          dateRangeStart: formData.dateRangeStart,
          dateRangeEnd: formData.dateRangeEnd,
          serviceLocation: formData.serviceLocation,
          geographicCoverage: formData.geographicCoverage,
          limitations: formData.limitations,
          estimatedValue: formData.estimatedValue ? parseFloat(formData.estimatedValue) : null,
          preferredDays: formData.preferredDays,
          preferredHours: formData.preferredHours,
          shortNotice: formData.shortNotice,
          coordinationMethod: formData.coordinationMethod,
          allowPublicRecognition: formData.allowPublicRecognition,
          recognitionPreference: formData.recognitionPreference,
          newsletterConsent: formData.newsletterConsent,
        },
      });

      if (emailError) {
        console.error("Email error:", emailError);
        // Continue anyway - data is saved
      }

      setIsSubmitted(true);
      toast.success("תודה! הצעת התרומה נשלחה בהצלחה");
    } catch (error: any) {
      console.error("Error submitting donation:", error);
      if (error.message === 'Security verification failed') {
        toast.error("אימות האבטחה נכשל. אנא נסה שוב.");
      } else {
        toast.error("אירעה שגיאה בשליחת הטופס");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20 flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="pt-6 text-center space-y-4">
            <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto" />
            <h2 className="text-2xl font-bold">תודה מקרב לב!</h2>
            <p className="text-muted-foreground">
              הצעת התרומה בעין שלך התקבלה בהצלחה. נציג של משעול החיים יצור איתך קשר בימים הקרובים.
            </p>
            <p className="text-sm text-muted-foreground">
              שלחנו לך אישור למייל שהזנת.
            </p>
            <Button onClick={() => navigate("/")} className="mt-4">
              חזרה לעמוד הבית
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20 p-4" dir="rtl">
      <div className="container max-w-4xl mx-auto py-8">
        <Card>
          <CardHeader className="text-center space-y-4">
            <img src={logoMain} alt="משעול החיים" className="h-20 mx-auto" />
            <CardTitle className="text-3xl">טופס הצעת תרומה בעין</CardTitle>
            <CardDescription className="text-base">
              עמותת משעול החיים (ע״ר 580767721) מזמינה אותך לתרום מזמנך, מכישוריך או מהציוד שלך
              למען מטופלים בוגרים הנוטים למות ובני משפחותיהם
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Personal Details */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b-2 border-primary">
                  <Heart className="h-5 w-5 text-primary" />
                  <h3 className="text-xl font-semibold">פרטי נותן התרומה</h3>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">שם פרטי *</Label>
                    <Input
                      id="firstName"
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">שם משפחה *</Label>
                    <Input
                      id="lastName"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="companyName">שם חברה/ארגון (אופציונלי)</Label>
                    <Input
                      id="companyName"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="role">תפקיד/מקצוע</Label>
                    <Input
                      id="role"
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">טלפון נייד *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">דוא״ל *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">כתובת מלאה</Label>
                  <Input
                    id="address"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label>אזורי פעילות עיקריים * (בחירה מרובה)</Label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {AREAS.map((area) => (
                      <div key={area} className="flex items-center space-x-2 space-x-reverse">
                        <Checkbox
                          id={`area-${area}`}
                          checked={formData.serviceAreas.includes(area)}
                          onCheckedChange={() => 
                            setFormData({ 
                              ...formData, 
                              serviceAreas: toggleArrayItem(formData.serviceAreas, area) 
                            })
                          }
                        />
                        <Label htmlFor={`area-${area}`} className="font-normal cursor-pointer">
                          {area}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>שפות שירות * (בחירה מרובה)</Label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {LANGUAGES.map((lang) => (
                      <div key={lang} className="flex items-center space-x-2 space-x-reverse">
                        <Checkbox
                          id={`lang-${lang}`}
                          checked={formData.languages.includes(lang)}
                          onCheckedChange={() => 
                            setFormData({ 
                              ...formData, 
                              languages: toggleArrayItem(formData.languages, lang) 
                            })
                          }
                        />
                        <Label htmlFor={`lang-${lang}`} className="font-normal cursor-pointer">
                          {lang}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Donation Types */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b-2 border-primary">
                  <Heart className="h-5 w-5 text-primary" />
                  <h3 className="text-xl font-semibold">סוגי התרומה בעין</h3>
                </div>

                <div className="space-y-2">
                  <Label>בחר/י סוגי תרומה * (בחירה מרובה)</Label>
                  <div className="grid md:grid-cols-2 gap-2">
                    {DONATION_TYPES.map((type) => (
                      <div key={type} className="flex items-center space-x-2 space-x-reverse">
                        <Checkbox
                          id={`donation-${type}`}
                          checked={formData.donationTypes.includes(type)}
                          onCheckedChange={() => 
                            setFormData({ 
                              ...formData, 
                              donationTypes: toggleArrayItem(formData.donationTypes, type) 
                            })
                          }
                        />
                        <Label htmlFor={`donation-${type}`} className="font-normal cursor-pointer">
                          {type}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Donation Details */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b-2 border-primary">
                  <Heart className="h-5 w-5 text-primary" />
                  <h3 className="text-xl font-semibold">פרטי התרומה</h3>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">תיאור קצר של התרומה * (20-300 תווים)</Label>
                  <Textarea
                    id="description"
                    value={formData.donationDescription}
                    onChange={(e) => setFormData({ ...formData, donationDescription: e.target.value })}
                    minLength={20}
                    maxLength={300}
                    rows={3}
                    required
                  />
                  <p className="text-xs text-muted-foreground">
                    {formData.donationDescription.length}/300 תווים
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="unitType">סוג יחידה *</Label>
                    <Select value={formData.unitType} onValueChange={(value) => setFormData({ ...formData, unitType: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="בחר/י" />
                      </SelectTrigger>
                      <SelectContent>
                        {UNIT_TYPES.map((type) => (
                          <SelectItem key={type} value={type}>{type}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="quantity">כמות/היקף *</Label>
                    <Input
                      id="quantity"
                      type="number"
                      min="1"
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) || 1 })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="frequency">תדירות/זמינות *</Label>
                    <Select value={formData.frequency} onValueChange={(value) => setFormData({ ...formData, frequency: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="בחר/י" />
                      </SelectTrigger>
                      <SelectContent>
                        {FREQUENCIES.map((freq) => (
                          <SelectItem key={freq} value={freq}>{freq}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {(formData.frequency === "חד-פעמי" || formData.frequency === "חודשי") && (
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="dateStart">תאריך התחלה</Label>
                      <Input
                        id="dateStart"
                        type="date"
                        value={formData.dateRangeStart}
                        onChange={(e) => setFormData({ ...formData, dateRangeStart: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="dateEnd">תאריך סיום</Label>
                      <Input
                        id="dateEnd"
                        type="date"
                        value={formData.dateRangeEnd}
                        onChange={(e) => setFormData({ ...formData, dateRangeEnd: e.target.value })}
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="serviceLocation">מיקום מתן שירות/אספקה</Label>
                  <Input
                    id="serviceLocation"
                    value={formData.serviceLocation}
                    onChange={(e) => setFormData({ ...formData, serviceLocation: e.target.value })}
                    placeholder="כתובת או 'אונליין' או 'במקום המטופל'"
                  />
                </div>

                <div className="space-y-2">
                  <Label>כיסוי גאוגרפי * (בחירה מרובה)</Label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {AREAS.map((area) => (
                      <div key={area} className="flex items-center space-x-2 space-x-reverse">
                        <Checkbox
                          id={`coverage-${area}`}
                          checked={formData.geographicCoverage.includes(area)}
                          onCheckedChange={() => 
                            setFormData({ 
                              ...formData, 
                              geographicCoverage: toggleArrayItem(formData.geographicCoverage, area) 
                            })
                          }
                        />
                        <Label htmlFor={`coverage-${area}`} className="font-normal cursor-pointer">
                          {area}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="limitations">מגבלות/התניות (אופציונלי)</Label>
                  <Textarea
                    id="limitations"
                    value={formData.limitations}
                    onChange={(e) => setFormData({ ...formData, limitations: e.target.value })}
                    placeholder='לדוגמה: "ללא הרמת משאות", "נשים בלבד", וכו׳'
                    rows={2}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="estimatedValue">הערכת שווי התרומה (₪) - לצרכי בקרה פנימית</Label>
                  <Input
                    id="estimatedValue"
                    type="number"
                    min="0"
                    value={formData.estimatedValue}
                    onChange={(e) => setFormData({ ...formData, estimatedValue: e.target.value })}
                    placeholder="0"
                  />
                  <p className="text-xs text-muted-foreground">
                    * אין התחייבות להוצאת קבלה לצורכי מס על תרומה בעין
                  </p>
                </div>
              </div>

              {/* Availability */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b-2 border-primary">
                  <Heart className="h-5 w-5 text-primary" />
                  <h3 className="text-xl font-semibold">זמינות ותיאום</h3>
                </div>

                <div className="space-y-2">
                  <Label>ימים מועדפים * (בחירה מרובה)</Label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {DAYS.map((day) => (
                      <div key={day} className="flex items-center space-x-2 space-x-reverse">
                        <Checkbox
                          id={`day-${day}`}
                          checked={formData.preferredDays.includes(day)}
                          onCheckedChange={() => 
                            setFormData({ 
                              ...formData, 
                              preferredDays: toggleArrayItem(formData.preferredDays, day) 
                            })
                          }
                        />
                        <Label htmlFor={`day-${day}`} className="font-normal cursor-pointer">
                          {day}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="preferredHours">שעות מועדפות (אופציונלי)</Label>
                  <Input
                    id="preferredHours"
                    value={formData.preferredHours}
                    onChange={(e) => setFormData({ ...formData, preferredHours: e.target.value })}
                    placeholder='לדוגמה: "09:00-12:00" או "אחר הצהריים"'
                  />
                </div>

                <div className="flex items-center space-x-2 space-x-reverse">
                  <Checkbox
                    id="shortNotice"
                    checked={formData.shortNotice}
                    onCheckedChange={(checked) => 
                      setFormData({ ...formData, shortNotice: checked as boolean })
                    }
                  />
                  <Label htmlFor="shortNotice" className="font-normal cursor-pointer">
                    זמינ/ה בהתראה קצרה (עד 24 שעות)
                  </Label>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="coordinationMethod">אמצעי תיאום מועדף *</Label>
                  <Select value={formData.coordinationMethod} onValueChange={(value) => setFormData({ ...formData, coordinationMethod: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="בחר/י" />
                    </SelectTrigger>
                    <SelectContent>
                      {COORDINATION_METHODS.map((method) => (
                        <SelectItem key={method} value={method}>{method}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Recognition */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b-2 border-primary">
                  <Heart className="h-5 w-5 text-primary" />
                  <h3 className="text-xl font-semibold">הוקרה ותקשורת</h3>
                </div>

                <div className="flex items-center space-x-2 space-x-reverse">
                  <Checkbox
                    id="publicRecognition"
                    checked={formData.allowPublicRecognition}
                    onCheckedChange={(checked) => 
                      setFormData({ ...formData, allowPublicRecognition: checked as boolean })
                    }
                  />
                  <Label htmlFor="publicRecognition" className="font-normal cursor-pointer">
                    אני מסכימ/ה לפרסום שמי/שם החברה כ"שותף/ת בתרומה בעין"
                  </Label>
                </div>

                {formData.allowPublicRecognition && (
                  <div className="space-y-2">
                    <Label htmlFor="recognitionPreference">העדפת הוקרה</Label>
                    <Select value={formData.recognitionPreference} onValueChange={(value) => setFormData({ ...formData, recognitionPreference: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="בחר/י" />
                      </SelectTrigger>
                      <SelectContent>
                        {RECOGNITION_PREFERENCES.map((pref) => (
                          <SelectItem key={pref} value={pref}>{pref}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                <div className="flex items-center space-x-2 space-x-reverse">
                  <Checkbox
                    id="newsletter"
                    checked={formData.newsletterConsent}
                    onCheckedChange={(checked) => 
                      setFormData({ ...formData, newsletterConsent: checked as boolean })
                    }
                  />
                  <Label htmlFor="newsletter" className="font-normal cursor-pointer">
                    אני מעוניינ/ת לקבל ניוזלטר ועדכונים מהעמותה
                  </Label>
                </div>
              </div>

              {/* Signature */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b-2 border-primary">
                  <Heart className="h-5 w-5 text-primary" />
                  <h3 className="text-xl font-semibold">הצהרות וחתימה</h3>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start space-x-2 space-x-reverse">
                    <Checkbox
                      id="terms"
                      checked={formData.agreedToTerms}
                      onCheckedChange={(checked) => 
                        setFormData({ ...formData, agreedToTerms: checked as boolean })
                      }
                    />
                    <Label htmlFor="terms" className="font-normal cursor-pointer text-sm leading-relaxed">
                      אני מאשר/ת שכל המידע נכון ומדויק, ומבין/ה כי תרומה בעין כפופה להתאמה לצרכי המטופלים ושיקול דעת העמותה.
                      אם התרומה כוללת ציוד או שירות מקצועי, אני מתחייב/ת לעמידה בתקנים ובחוק.
                      קראתי את <a href="/privacy" className="text-primary underline" target="_blank">מדיניות הפרטיות</a> ואני מסכימ/ה לשמירת המידע לצורכי תיאום התרומה.
                    </Label>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>חתימה דיגיטלית *</Label>
                  <div className="border-2 border-dashed border-muted-foreground rounded-lg p-2">
                    <SignatureCanvas
                      ref={(ref) => setSignatureRef(ref)}
                      canvasProps={{
                        className: "w-full h-32 bg-white rounded",
                      }}
                    />
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => signatureRef?.clear()}
                  >
                    נקה חתימה
                  </Button>
                </div>
              </div>

              {/* Submit */}
              <div className="flex justify-center pt-4">
                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  className="min-w-[200px]"
                >
                  {isSubmitting ? "שולח..." : "שלח הצעת תרומה"}
                </Button>
              </div>

              {/* Footer Notes */}
              <div className="text-xs text-muted-foreground space-y-1 pt-4 border-t">
                <p>* תרומה בעין אינה מהווה בהכרח קבלה לצורכי מס; העמותה תנפיק תעודת הוקרה</p>
                <p>* קבלת תרומות בעין כפופה לשיקול דעת מקצועי, בטיחות, והתאמה למצב המטופל</p>
                <p>* שירותים מקצועיים יינתנו רק על-ידי בעלי רישוי/ביטוח בתוקף לפי דין</p>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
