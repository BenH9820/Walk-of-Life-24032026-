import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { AdminNavigation } from "@/components/AdminNavigation";
import { MailMergeHistory } from "@/components/admin/MailMergeHistory";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { 
  Mail, 
  Send, 
  Eye, 
  Users, 
  FileText,
  CheckCircle2,
  XCircle,
  Loader2,
  Info
} from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

type RecipientSource = 'international_donors' | 'master_contacts';

interface Recipient {
  id: string;
  organization_name: string;
  email: string;
  country?: string;
  type?: string;
  first_name?: string;
  full_name?: string;
}

const placeholders = [
  { key: '{{first_name}}', label: 'שם פרטי' },
  { key: '{{full_name}}', label: 'שם מלא' },
  { key: '{{organization_name}}', label: 'שם הארגון' },
  { key: '{{country}}', label: 'מדינה' },
  { key: '{{type}}', label: 'סוג' },
];

const donorTemplate = `Dear {{first_name}},

We are reaching out from Walk of Life Foundation (משעול החיים), a leading Israeli non-profit dedicated to providing holistic palliative care and support for terminally ill adults and their families.

Walk of Life Foundation is the only Israeli organization that stand beside terminally ill adult patients by assisting them and their families not only their medical situation, but also their emotional, spiritual, and practical needs—fulfilling last wishes and creating moments of light in the most challenging times.

A U.S. 501(c)(3) tax-exempt charitable organization; donations are tax-deductible under U.S. for every donation in the USA through JGIVE, ISRAEL GIVES AND P.E.F ISRAEL.

We are pleased to share that Walk of Life has received Section 46 approval under the Israel Income Tax Ordinance, granting tax benefits for every donation in Israel.

For tax-deductible donations: https://wol.org.il/donate
For more information about Walk of Life: https://wol.org.il/
To explore volunteering with us: office@wol.org.il

With heartfelt thanks to all who walk this path of action, bringing humanity, compassion, and meaning when they are needed most, and to all who choose to give and experience the impact in a real and personal way.

We would be honored to explore partnership opportunities with your organization to expand our reach and deepen our shared impact.

Please let us know if you would be open to a conversation.

With our deepest respect and gratitude,
Ben Harel, Chairman
Walk of Life Foundation (R.A. 58-0767721)
benh@wol.org.il`;

const volunteerTemplate = `שלום {{first_name}},

עמותת משעול החיים מלווה ותומכת חולים בגירים הנוטים למות ובבני משפחתם בכל רחבי הארץ, ומעניקה להם מעטפת תמיכה לא רפואית, רגשית, מעשית, משפטית ורוחנית, כדי שלא יישארו לבד ברגעים המורכבים והכואבים ביותר של החיים.

מצגת העמותה: https://www.canva.com/design/DAHCH1SFIIo/kmH1e-AJEjFM5wSrhhDzDQ/edit?utm_content=DAHCH1SFIIo&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton

העמותה פועלת בשיתוף עם מוסדות בריאות ומערכים תומכים מובילים בארץ, בהם שיבא תל השומר, הוספיס פרידמן, המערך התומך האונקולוגי בשיבא, המערך הפליאטיבי דורות נתניה, הוספיס גליל עליון, שירותי בריאות כללית במערך התומך במחוז דן פתח תקווה ובמחוז תל אביב, צבר רפואה עד הבית, שרן רפואה והמערך הפליאטיבי בהדסה עין כרם.

אני מבקש לברך אותך ולהודות לך מעומק הלב על הנכונות להיות חלק מעמותת משעול החיים.

לקח לנו זמן רב להתארגן ולהתקדם בבניית העמותה, בין היתר משום שהתקופה שעברה על מדינת ישראל הייתה קשה ומטלטלת מאוד, עם מלחמת חרבות ברזל ועם כלביא, ועם מציאות לא פשוטה שכולנו עדיין חיים בתוכה גם היום. בתוך התקופה המאתגרת הזו המשכנו לבנות את העמותה באמונה, באחריות וברצון אמיתי לתת מענה לחולים הנוטים למות ולבני משפחותיהם ברגעים המורכבים ביותר של חייהם.

אני שמח מאוד לשתף אותך בבשורה חשובה ומשמחת. קיבלנו אישור מס הכנסה לפי סעיף 46, ואנו מתחילים לבנות מערך תרומות מסודר לעמותה כדי לחזק את פעילותנו, להרחיב את היכולת שלנו לסייע, ולבנות מערך מתנדבים ארצי שיגיע לכל מקום שבו צריך אותנו.

אחד היעדים המרכזיים שלנו הוא להקים מאגר גדול ואיכותי של מתנדבים בכל רחבי הארץ, שיוכלו להעניק מזמנם לפי קריאה, במקרה נקודתי או לצורך עזרה ספציפית. המטרה שלנו היא לא לבקש התנדבות ארוכת שעות או מחויבות קבועה, אלא לאפשר מודל גמיש, אנושי ומכבד, שבו כל אחד ואחת יוכלו לסייע לפי היכולת, הזמן הפנוי והאזור בארץ.

חשוב לנו במיוחד לבנות מאגר מתנדבים גדול בדרום ובצפון, משום שבאזורים אלו פעמים רבות אין שירות רציף ואין מספיק מענה למשפחות המתמודדות עם מצבים קשים ומורכבים. אנו מאמינים שביחד נוכל להרחיב את מעגל העזרה ולהביא תמיכה אמיתית גם למקומות שבהם החסר מורגש במיוחד.

בנוסף, אנו פועלים להקים אפליקציה ומערכת ארצית חכמה להפעלת מתנדבים, בסגנון המודל המוכר של עמותת ידידים, אך מותאמת במיוחד לעולם הרגיש והייחודי של עמותת משעול החיים. מערכת זו תאפשר לנהל קריאות לעזרה בזמן אמת מכל רחבי הארץ, להתאים בין צורך לבין מתנדב לפי אזור, זמינות ותחום סיוע, ולאפשר לכל מתנדב לבחור אם ומתי לסייע לפי הזמן הפנוי שלו. כך נוכל לבנות רשת סיוע ארצית חכמה, נגישה ואנושית, שבה גם עזרה קצרה וממוקדת יכולה לעשות הבדל עצום עבור משפחה ברגע קשה.

אני מזמין אותך גם להיכנס לאתר החדש של העמותה בכתובת:
https://wol.org.il

האתר הפך לפלטפורמה מלאה עבור המטופל ובני משפחתו, עם הסברים חשובים על מיצוי זכויות, טפסים שימושיים, וגם תמונות זיכרון מרגשות של מטופלים ומשפחותיהם, אשר באישורם בחרנו לשתף כדי להעניק מעט אור, אהבה וזיכרון לכולם.

כמו כן, נשמח מאוד אם תוכל לסייע לנו להרחיב את מעגל המתנדבים. כל מתנדב חדש יכול להיכנס ישירות לאתר ולמלא שאלון הצטרפות באופן פשוט ונוח בכתובת:
https://wol.org.il/volunteers

אנו מחפשים מתנדבים ומתנדבות ממגוון רחב של תחומים, ובהם ליווי אנושי למטופלים ולבני משפחותיהם, הגשמת חלומות, נהגים, עזרה מעשית בבית, הנדימן לעבודות קטנות, מוזיקאים ואומנים, מטפלי יופי וטיפוח, מעצבי שיער, מניקוריסטיות, מסז׳יסטים, סטייליסטים, מטפלי רפואה משלימה, מרפאים בעיסוק, פיזיותרפיסטים, עובדים סוציאליים, פסיכולוגים למבוגרים ולילדים, אנשי סיעוד פליאטיבי, רופאים פליאטיביים, ייעוץ רוחני, ייעוץ משפטי, ייעוץ פיננסי, סיוע במיצוי זכויות, גישור, עריכת אלבומי זיכרון, צילום ועריכת סטילס ווידאו, פעילות ברשתות החברתיות, וכל אדם נוסף עם לב רחב ורצון אמיתי לעזור.

תודה רבה לך על הלב, על הנכונות, ועל הרצון להיות חלק ממשהו גדול וחשוב כל כך. בעזרת אנשים טובים כמוך נוכל להגיע לעוד משפחות, בעוד מקומות, ולתת להן תחושה שהן לא לבד.

בברכה ובהערכה רבה,

בן הראל
יו"ר ומייסד
עמותת משעול החיים ע.ר. 58-0767721
office@wol.org.il
https://wol.org.il   <span dir="ltr">+972-51-558-5368</span>

---
אם אינך מעוניין/ת לקבל מאיתנו מיילים נוספים, אנא השב/י למכתב זה ונסיר אותך מרשימת התפוצה.`;

const csrPartnershipTemplate = `שלום {{first_name}},

שמי בן הראל, יו"ר ומייסד עמותת משעול החיים — העמותה היחידה בישראל המלווה חולים בגירים הנוטים למות ואת בני משפחותיהם, במעטפת תמיכה כוללת: רגשית, מעשית, משפטית, רוחנית והגשמת משאלות לב.

למה פונה אליך?
כי {{organization_name}} יכולה להיות שותפה אמיתית לשינוי — ואני רוצה להראות לך איך.

מה אנחנו עושים בפועל — כמה דוגמאות:
• הגשמנו חלום של מטופל לטוס עם המשפחה לחופשה אחרונה ביחד
• ליווינו משפחה בסדר הפסח האחרון של אביהם — עם צוות מתנדבים, עיצוב שולחן חג, ומוזיקה חיה
• סייענו בהסדרת ייפוי כוח מתמשך וצוואה למטופלת בודדה שלא הייתה לה משפחה קרובה
• ארגנו הסעה רפואית ייעודית באמבולנס למטופל שביקש להגיע לבר המצווה של נכדו
• הכנו אלבומי זיכרון מצולמים למשפחות — מתנה שנשארת לדורות

העמותה פועלת בשיתוף עם מוסדות מובילים: שיבא תל השומר, הוספיס פרידמן, כללית, דורות נתניה, הדסה עין כרם ועוד.

מה אנחנו מציעים לכם?
אני מזמין אותך לפגישה קצרה (פיזית או זום) כדי לבחון יחד:
✅ שותפות אסטרטגית — מיתוג משותף לפעילות חברתית
✅ מימון פעילויות — הגשמת משאלות, ליווי משפחות, מתנדבים
✅ Value for Money — השפעה מדידה, שקיפות מלאה, דיווח ישיר

העמותה מוכרת לפי סעיף 46 לפקודת מס הכנסה — כל תרומה מוכרת לצרכי מס.

אשמח לתאם שיחה קצרה בזמן הנוח לך.
ניתן לתאם ישירות:
📞 <span dir="ltr">051-558-5368</span>
📧 benh@wol.org.il
🌐 https://wol.org.il

בברכה והערכה רבה,

בן הראל
יו"ר ומייסד
עמותת משעול החיים ע.ר. 58-0767721

---
אם אינך מעוניין/ת לקבל מאיתנו מיילים נוספים, אנא השב/י למכתב זה ונסיר אותך מרשימת התפוצה.`;

const templatePresets = [
  { key: 'donor', label: 'מכתב תורמים (EN)', template: donorTemplate },
  { key: 'volunteer', label: 'מכתב מתנדבים (HE)', template: volunteerTemplate },
  { key: 'csr-partnership', label: '🤝 פנייה לביטוח/תרופות (HE)', template: csrPartnershipTemplate },
];

const defaultTemplate = donorTemplate;

export default function AdminMailMerge() {
  const [recipientSource, setRecipientSource] = useState<RecipientSource>('international_donors');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [subject, setSubject] = useState('Partnership Opportunity - Walk of Life Foundation');
  const [template, setTemplate] = useState(defaultTemplate);
  const [fromName, setFromName] = useState('Walk of Life Foundation');
  const [fromEmail, setFromEmail] = useState('noreply@resend.dev');
  const [previewRecipient, setPreviewRecipient] = useState<Recipient | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [testEmail, setTestEmail] = useState('');
  const [showTestDialog, setShowTestDialog] = useState(false);
  const [sendResult, setSendResult] = useState<{ sent: number; failed: number; errors: string[] } | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const categoryFilters = [
    { value: 'all', label: 'כל אנשי הקשר' },
    { value: 'insurance_csr', label: '🏥 חברות ביטוח CSR' },
    { value: 'pharma_csr', label: '💊 חברות תרופות CSR' },
    { value: 'insurance_and_pharma', label: '🤝 ביטוח + תרופות' },
  ];

  // Fetch recipients
  const { data: recipients, isLoading } = useQuery({
    queryKey: ['mail-merge-recipients', recipientSource, categoryFilter],
    queryFn: async () => {
      if (recipientSource === 'international_donors') {
        const { data, error } = await supabase
          .from('international_donors')
          .select('id, organization_name, primary_email, country, type')
          .not('primary_email', 'is', null)
          .eq('email_opt_out', false)
          .order('organization_name');
        
        if (error) throw error;
        return (data || []).map(r => ({
          id: r.id,
          organization_name: r.organization_name,
          email: r.primary_email!,
          country: r.country,
          type: r.type,
        }));
      } else {
        // Build filter for category if needed
        const categoryFilterRpc = categoryFilter === 'insurance_csr' 
          ? `category.eq.insurance_csr`
          : categoryFilter === 'pharma_csr'
          ? `category.eq.pharma_csr`
          : categoryFilter === 'insurance_and_pharma'
          ? `category.in.(insurance_csr,pharma_csr)`
          : null;

        // Fetch all contacts in batches to bypass 1000 row limit
        let allData: any[] = [];
        const batchSize = 1000;
        let offset = 0;
        let hasMore = true;

        while (hasMore) {
          const baseQuery = supabase
            .from('master_contacts')
            .select('id, full_name, first_name, last_name, organization_name, email_primary, country')
            .not('email_primary', 'is', null)
            .eq('is_active', true)
            .eq('email_opt_out', false);

          const filteredQuery = categoryFilterRpc 
            ? baseQuery.or(categoryFilterRpc)
            : baseQuery;

          const { data, error } = await filteredQuery
            .order('full_name')
            .range(offset, offset + batchSize - 1);
          
          if (error) throw error;
          allData = allData.concat(data || []);
          hasMore = (data?.length || 0) === batchSize;
          offset += batchSize;
        }

        return allData.map(r => ({
          id: r.id,
          organization_name: r.organization_name || r.full_name,
          email: r.email_primary!,
          country: r.country || undefined,
          first_name: r.first_name || r.full_name?.split(' ')[0] || '',
          full_name: r.full_name,
        }));
      }
    },
  });

  // Send mutation
  const sendMutation = useMutation({
    mutationFn: async ({ testMode, testEmailAddr }: { testMode: boolean; testEmailAddr?: string }) => {
      const { data, error } = await supabase.functions.invoke('send-mail-merge', {
        body: {
          subject,
          template,
          fromName,
          fromEmail,
          recipientIds: Array.from(selectedIds),
          recipientSource,
          testMode,
          testEmail: testEmailAddr,
        },
      });

      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      setSendResult(data);
      if (data.sent > 0) {
        toast.success(`נשלחו ${data.sent} מיילים בהצלחה`);
      }
      if (data.failed > 0) {
        toast.error(`${data.failed} מיילים נכשלו`);
      }
    },
    onError: (error: any) => {
      toast.error(`שגיאה: ${error.message}`);
    },
  });

  const toggleSelectAll = () => {
    if (selectedIds.size === recipients?.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(recipients?.map(r => r.id) || []));
    }
  };

  const toggleSelect = (id: string) => {
    const newSet = new Set(selectedIds);
    if (newSet.has(id)) {
      newSet.delete(id);
    } else {
      newSet.add(id);
    }
    setSelectedIds(newSet);
  };

  const insertPlaceholder = (placeholder: string) => {
    setTemplate(prev => prev + placeholder);
  };

  const getMergedContent = (content: string, recipient: Recipient) => {
    return content
      .replace(/\{\{first_name\}\}/g, recipient.first_name || recipient.full_name?.split(' ')[0] || recipient.organization_name || '')
      .replace(/\{\{full_name\}\}/g, recipient.full_name || recipient.organization_name || '')
      .replace(/\{\{organization_name\}\}/g, recipient.organization_name || '')
      .replace(/\{\{country\}\}/g, recipient.country || '')
      .replace(/\{\{type\}\}/g, recipient.type || '');
  };

  const handleSendTest = () => {
    if (!testEmail) {
      toast.error('נא להזין אימייל לבדיקה');
      return;
    }
    if (selectedIds.size === 0) {
      toast.error('נא לבחור לפחות נמען אחד');
      return;
    }
    sendMutation.mutate({ testMode: true, testEmailAddr: testEmail });
    setShowTestDialog(false);
  };

  const handleSendAll = () => {
    if (selectedIds.size === 0) {
      toast.error('נא לבחור נמענים');
      return;
    }
    if (!window.confirm(`האם לשלוח ${selectedIds.size} מיילים?`)) {
      return;
    }
    sendMutation.mutate({ testMode: false });
  };

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      <AdminNavigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2 flex items-center gap-2">
            <Mail className="h-8 w-8" />
            מיזוג דואר
          </h1>
          <p className="text-muted-foreground">
            שלח מיילים מותאמים אישית לרשימת נמענים
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Template Editor */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  תבנית המייל
                </CardTitle>
                <CardDescription>
                  כתוב את תוכן המייל עם placeholders שיוחלפו בנתוני כל נמען
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>שם השולח</Label>
                    <Input
                      value={fromName}
                      onChange={(e) => setFromName(e.target.value)}
                      placeholder="Walk of Life Foundation"
                    />
                  </div>
                  <div>
                    <Label>אימייל השולח</Label>
                    <Input
                      value={fromEmail}
                      onChange={(e) => setFromEmail(e.target.value)}
                      placeholder="noreply@resend.dev"
                    />
                  </div>
                </div>

                <div>
                  <Label>נושא המייל</Label>
                  <Input
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="נושא המייל..."
                  />
                </div>

                <div>
                  <Label>Placeholders זמינים</Label>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {placeholders.map(p => (
                      <Badge
                        key={p.key}
                        variant="outline"
                        className="cursor-pointer hover:bg-primary/10"
                        onClick={() => insertPlaceholder(p.key)}
                      >
                        {p.label}: {p.key}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <Label>תבנית מוכנה</Label>
                  <div className="flex gap-2 mt-1 mb-3">
                    {templatePresets.map(preset => (
                      <Button
                        key={preset.key}
                        variant="outline"
                        size="sm"
                        onClick={() => setTemplate(preset.template)}
                      >
                        {preset.label}
                      </Button>
                    ))}
                  </div>
                </div>

                <div>
                  <Label>תוכן המייל</Label>
                  <Textarea
                    value={template}
                    onChange={(e) => setTemplate(e.target.value)}
                    rows={15}
                    className="font-mono text-sm"
                    dir="auto"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recipients Selection */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  נמענים ({selectedIds.size} נבחרו)
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <Label>מקור הנמענים</Label>
                    <Select 
                      value={recipientSource} 
                      onValueChange={(v) => {
                        setRecipientSource(v as RecipientSource);
                        setSelectedIds(new Set());
                        setCategoryFilter('all');
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="international_donors">תורמים בינלאומיים</SelectItem>
                        <SelectItem value="master_contacts">אנשי קשר</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {recipientSource === 'master_contacts' && (
                    <div>
                      <Label>סינון לפי קטגוריה</Label>
                      <Select value={categoryFilter} onValueChange={(v) => { setCategoryFilter(v); setSelectedIds(new Set()); }}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {categoryFilters.map(cf => (
                            <SelectItem key={cf.value} value={cf.value}>{cf.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={toggleSelectAll}>
                    {selectedIds.size === recipients?.length ? 'בטל הכל' : 'בחר הכל'}
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    disabled={selectedIds.size === 0}
                    onClick={() => {
                      const first = recipients?.find(r => selectedIds.has(r.id));
                      if (first) {
                        setPreviewRecipient(first);
                        setShowPreview(true);
                      }
                    }}
                  >
                    <Eye className="h-4 w-4 ml-1" />
                    תצוגה מקדימה
                  </Button>
                </div>

                {isLoading ? (
                  <div className="text-center py-8">טוען...</div>
                ) : (
                  <div className="max-h-[400px] overflow-y-auto border rounded-md">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-10"></TableHead>
                          <TableHead className="text-right">שם</TableHead>
                          <TableHead className="text-right">אימייל</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {recipients?.map((recipient) => (
                          <TableRow key={recipient.id}>
                            <TableCell>
                              <Checkbox
                                checked={selectedIds.has(recipient.id)}
                                onCheckedChange={() => toggleSelect(recipient.id)}
                              />
                            </TableCell>
                            <TableCell className="font-medium">
                              {recipient.organization_name}
                            </TableCell>
                            <TableCell className="text-sm text-muted-foreground">
                              {recipient.email}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Actions */}
            <Card>
              <CardContent className="p-4 space-y-4">
                {sendResult && (
                  <Alert>
                    <Info className="h-4 w-4" />
                    <AlertDescription>
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1 text-green-600">
                          <CheckCircle2 className="h-4 w-4" />
                          נשלחו: {sendResult.sent}
                        </span>
                        {sendResult.failed > 0 && (
                          <span className="flex items-center gap-1 text-red-600">
                            <XCircle className="h-4 w-4" />
                            נכשלו: {sendResult.failed}
                          </span>
                        )}
                      </div>
                      {sendResult.errors.length > 0 && (
                        <div className="mt-2 text-sm text-red-600">
                          {sendResult.errors.slice(0, 3).join(', ')}
                          {sendResult.errors.length > 3 && ` ועוד ${sendResult.errors.length - 3}...`}
                        </div>
                      )}
                    </AlertDescription>
                  </Alert>
                )}

                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => setShowTestDialog(true)}
                    disabled={selectedIds.size === 0 || sendMutation.isPending}
                  >
                    <Mail className="h-4 w-4 ml-2" />
                    שלח מייל בדיקה
                  </Button>
                  <Button 
                    className="flex-1"
                    onClick={handleSendAll}
                    disabled={selectedIds.size === 0 || sendMutation.isPending}
                  >
                    {sendMutation.isPending ? (
                      <Loader2 className="h-4 w-4 ml-2 animate-spin" />
                    ) : (
                      <Send className="h-4 w-4 ml-2" />
                    )}
                    שלח ל-{selectedIds.size} נמענים
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Mail Merge History */}
        <div className="mt-8">
          <MailMergeHistory />
        </div>
      </main>

      {/* Preview Dialog */}
      <Dialog open={showPreview} onOpenChange={setShowPreview}>
        <DialogContent className="max-w-2xl" dir="ltr">
          <DialogHeader>
            <DialogTitle>תצוגה מקדימה</DialogTitle>
          </DialogHeader>
          {previewRecipient && (
            <div className="space-y-4">
              <div className="p-2 bg-muted rounded">
                <strong>To:</strong> {previewRecipient.email}<br />
                <strong>Subject:</strong> {getMergedContent(subject, previewRecipient)}
              </div>
              <div className="p-4 border rounded whitespace-pre-wrap">
                {getMergedContent(template, previewRecipient)}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Test Email Dialog */}
      <Dialog open={showTestDialog} onOpenChange={setShowTestDialog}>
        <DialogContent dir="rtl">
          <DialogHeader>
            <DialogTitle>שלח מייל בדיקה</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              המייל יישלח לכתובת הבדיקה עם נתוני הנמען הראשון שנבחר
            </p>
            <div>
              <Label>אימייל לבדיקה</Label>
              <Input
                type="email"
                value={testEmail}
                onChange={(e) => setTestEmail(e.target.value)}
                placeholder="your@email.com"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowTestDialog(false)}>
              ביטול
            </Button>
            <Button onClick={handleSendTest} disabled={sendMutation.isPending}>
              {sendMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : 'שלח בדיקה'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
