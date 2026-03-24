import { useState } from "react";
import { AdminNavigation } from "@/components/AdminNavigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Users, Copy, Check, FileText, BookOpen, Megaphone } from "lucide-react";
import { toast } from "sonner";

interface VolunteerMaterial {
  id: string;
  title: string;
  category: "recruitment" | "training" | "communication";
  badge: string;
  badgeColor: string;
  description: string;
  content: string;
}

const categories = [
  { id: "recruitment" as const, label: "גיוס מתנדבים", icon: Megaphone, description: "מכתבי פנייה וגיוס מתנדבים חדשים" },
  { id: "training" as const, label: "הכשרה ומדריכים", icon: BookOpen, description: "חומרי הכשרה, פרוטוקולים ומדריכים למתנדבים" },
  { id: "communication" as const, label: "תקשורת שוטפת", icon: FileText, description: "הודעות, עדכונים ותבניות תקשורת למתנדבים" },
];

const materials: VolunteerMaterial[] = [
  // ─── גיוס ───
  {
    id: "vol-recruit-general-v1",
    title: "מכתב גיוס כללי",
    category: "recruitment",
    badge: "גיוס",
    badgeColor: "bg-green-600 text-white",
    description: "מכתב פנייה לגיוס מתנדבים חדשים – כללי",
    content: `שלום רב,

עמותת "משעול החיים" (ע.ר. 580-767-721) מזמינה אותך להצטרף לצוות המתנדבים שלנו ולעשות הבדל אמיתי בחיים של משפחות בישראל.

אנחנו עמותה ישראלית שמלווה חולים סופניים בוגרים (18+) ומשפחותיהם – בסיוע לא-רפואי, ללא תשלום, בשיתוף בתי חולים, הוספיסים וגורמי מקצוע.

מה עושים מתנדבים אצלנו?
• סיוע מעשי למשפחות – ארוחות, הסעות, סידורים, מנוחה למטפלים.
• ליווי רגשי – נוכחות, הקשבה, שיחה.
• סיוע בניווט זכויות ושירותים.
• הגשמת משאלות אחרונות.
• תמיכה טלפונית ומרחוק.

למה להתנדב אצלנו?
✓ הכשרה מקצועית מלאה.
✓ גמישות מלאה – אתה בוחר מתי, איפה וכמה.
✓ ליווי מקצועי לאורך כל הדרך.
✓ ההזדמנות לתת משמעות אמיתית – גם בכמה שעות בשבוע.

אין צורך בניסיון קודם – רק ברצון לעזור.

להרשמה: https://www.wol.org.il/volunteers
לשאלות: office@wol.org.il | 051-558-5368

בתודה,
בן הראל
יו"ר ומייסד, משעול החיים`
  },
  {
    id: "vol-recruit-professional-v1",
    title: "גיוס מתנדבים מקצועיים",
    category: "recruitment",
    badge: "מקצועי",
    badgeColor: "bg-blue-600 text-white",
    description: "פנייה לבעלי מקצוע (עו\"ד, רו\"ח, פסיכולוגים)",
    content: `{{ first.name }} שלום,

עמותת "משעול החיים" מחפשת מתנדבים בעלי מקצוע שמוכנים לתת מזמנם ומהמומחיות שלהם לטובת חולים סופניים ומשפחותיהם.

כ{{ profession }}, יש לך כישורים ייחודיים שיכולים לעשות הבדל אמיתי:
• ייעוץ ראשוני בנושאים משפטיים / כלכליים / רגשיים.
• ליווי מקצועי של משפחות בתקופה הקשה ביותר.
• הנגשת מידע מורכב בשפה פשוטה ומובנת.

ההתנדבות גמישה לחלוטין – אפשר לתרום גם שעה-שעתיים בשבוע, גם מרחוק.

נשמח לשלוח פרטים נוספים או לתאם שיחת היכרות קצרה.

בהוקרה,
בן הראל
יו"ר ומייסד, משעול החיים
office@wol.org.il | 051-558-5368`
  },
  // ─── הכשרה ───
  {
    id: "vol-training-overview-v1",
    title: "סילבוס הכשרת מתנדבים",
    category: "training",
    badge: "הכשרה",
    badgeColor: "bg-orange-600 text-white",
    description: "מתווה הכשרת מתנדבים – סקירה כללית",
    content: `תוכנית הכשרת מתנדבים – משעול החיים

מטרה: הכנת מתנדבים לליווי איכותי ורגיש של חולים סופניים ומשפחותיהם.

מבנה ההכשרה:

מפגש 1 – היכרות עם העמותה
• החזון, המשימה והערכים של משעול החיים.
• מבנה הארגון ותפקידי הצוות.
• סוגי ההתנדבות וציפיות.

מפגש 2 – הבנת עולם הפליאטיב
• מהו טיפול פליאטיבי? מודל ה-7 ממדים.
• מערכת הבריאות בישראל – זכויות וגופים רלוונטיים.
• גבולות התפקיד – מה כן ומה לא.

מפגש 3 – כלים מעשיים
• תקשורת עם חולים ומשפחות.
• הקשבה פעילה ונוכחות.
• התמודדות עם מצבים רגשיים.
• דיווח ותיעוד.

מפגש 4 – אתיקה ופרוטוקולים
• חיסיון ופרטיות.
• גבולות אישיים ומקצועיים.
• מה עושים במקרה חירום?
• שמירה על עצמך – Burnout prevention.

מפגש 5 – סימולציות ותרגול
• תרגול מצבים מציאותיים.
• משוב ושיפור.
• חתימה על טופס סודיות.

כל מתנדב מקבל ליווי אישי של רכז אזורי לאורך כל תקופת ההתנדבות.`
  },
  {
    id: "vol-training-dos-donts-v1",
    title: "כללי עשה ואל תעשה",
    category: "training",
    badge: "פרוטוקול",
    badgeColor: "bg-red-600 text-white",
    description: "כללים בסיסיים למתנדבים בשטח",
    content: `כללי עשה ואל תעשה – מתנדבי משעול החיים

✅ עשה:
• הקשב בריכוז ובסבלנות. לפעמים הנוכחות חשובה יותר מכל מילה.
• שמור על גבולות ברורים – אתה מתנדב, לא איש מקצוע רפואי.
• דווח לרכז/ת האזורי/ת על כל שינוי במצב המשפחה.
• שמור על חיסיון מוחלט – כל מידע שאתה שומע נשאר בתוך המערכת.
• הגע בזמן או הודע מראש על שינוי/ביטול.
• שמור על מראה נקי ומכובד.
• הקפד על שפה מכבדת ולא שיפוטית.
• טפל בעצמך – אם אתה מרגיש שחיקה, דבר עם הרכז/ת.

❌ אל תעשה:
• אל תיתן ייעוץ רפואי – בשום מצב.
• אל תבטיח דברים שאתה לא יכול לקיים.
• אל תשתף מידע על משפחות ברשתות חברתיות או מחוץ למערכת.
• אל תצלם חולים או בני משפחה ללא הסכמה מפורשת.
• אל תקבל/י כסף או מתנות מהמשפחות.
• אל תגיע לביקור אם אתה חולה.
• אל תכפה את דעותיך האישיות, הדתיות או הפוליטיות.
• אל תיצור קשר ישיר עם המשפחה מחוץ למסגרת ההתנדבות ללא אישור.

במקרה של ספק – תמיד פנה לרכז/ת האזורי/ת שלך.
טלפון חירום צוות: 051-558-5368`
  },
  // ─── תקשורת ───
  {
    id: "vol-comm-welcome-v1",
    title: "הודעת קבלה למתנדב חדש",
    category: "communication",
    badge: "קבלה",
    badgeColor: "bg-emerald-600 text-white",
    description: "הודעת ברוכים הבאים למתנדב שהתקבל",
    content: `{{ first.name }} שלום וברוכ/ה הבא/ה!

שמחים לבשר שהתקבלת כמתנדב/ת בעמותת "משעול החיים"! 🎉

בימים הקרובים תקבל/י:
📋 הזמנה להכשרה – מפגש ראשון בתאריך [תאריך].
📱 הוספה לקבוצת הוואטסאפ של המתנדבים באזור שלך.
📄 טופס סודיות לחתימה דיגיטלית.

מה חשוב לדעת?
• הרכז/ת האזורי/ת שלך הוא/היא: [שם] – [טלפון].
• ההתנדבות מתחילה רשמית רק לאחר סיום ההכשרה וחתימה על טופס סודיות.
• לכל שאלה: office@wol.org.il | 051-558-5368.

תודה שבחרת להיות חלק מהמשפחה שלנו. ביחד אנחנו עושים הבדל אמיתי. 💜

בברכה,
צוות משעול החיים`
  },
  {
    id: "vol-comm-monthly-update-v1",
    title: "עדכון חודשי למתנדבים",
    category: "communication",
    badge: "עדכון",
    badgeColor: "bg-violet-600 text-white",
    description: "תבנית עדכון חודשי שוטף לצוות המתנדבים",
    content: `מתנדבות ומתנדבים יקרים, שלום!

הנה הסיכום החודשי של משעול החיים – [חודש/שנה]:

📊 מספרים:
• משפחות שליווינו החודש: [X]
• משאלות שהגשמנו: [X]
• מתנדבים חדשים שהצטרפו: [X]
• שעות התנדבות: [X]

💜 סיפור מהשטח:
[תיאור קצר של מקרה מרגש – ללא פרטים מזהים]

📅 מה בקרוב?
• [אירוע/הכשרה/מפגש] – [תאריך]
• [עדכון ארגוני חשוב]

🙏 תודה מיוחדת ל:
[שמות מתנדבים שהתבלטו החודש]

נתראה במפגש הבא!
צוות משעול החיים`
  },
];

export default function AdminVolunteerMaterials() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<"recruitment" | "training" | "communication">("recruitment");

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    toast.success("הועתק ללוח");
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filtered = materials.filter(m => m.category === activeCategory);

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      <div className="container mx-auto px-4 py-6 max-w-6xl">
        <AdminNavigation />
        
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Users className="h-6 w-6" />
              חומרים למתנדבים
            </CardTitle>
            <CardDescription>
              מכתבי גיוס, חומרי הכשרה ותבניות תקשורת למתנדבי העמותה. בחרו קטגוריה ולאחר מכן תבנית.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3 mb-6">
              {categories.map((cat) => (
                <Button
                  key={cat.id}
                  variant={activeCategory === cat.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveCategory(cat.id)}
                  className="gap-2"
                >
                  <cat.icon className="h-4 w-4" />
                  {cat.label}
                </Button>
              ))}
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              {categories.find(c => c.id === activeCategory)?.description}
            </p>

            <Tabs defaultValue={filtered[0]?.id} key={activeCategory}>
              <TabsList className="flex flex-wrap h-auto gap-1 mb-4">
                {filtered.map((m) => (
                  <TabsTrigger key={m.id} value={m.id} className="text-xs">
                    {m.title}
                  </TabsTrigger>
                ))}
              </TabsList>

              {filtered.map((m) => (
                <TabsContent key={m.id} value={m.id}>
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge className={m.badgeColor}>{m.badge}</Badge>
                      <span className="text-sm text-muted-foreground">{m.description}</span>
                    </div>

                    <div className="relative">
                      <pre className="bg-muted/30 border rounded-lg p-4 text-sm whitespace-pre-wrap font-sans leading-relaxed max-h-[500px] overflow-y-auto">
                        {m.content}
                      </pre>
                      <Button
                        variant="secondary"
                        size="sm"
                        className="absolute top-2 right-2"
                        onClick={() => handleCopy(m.content, m.id)}
                      >
                        {copiedId === m.id ? (
                          <><Check className="h-4 w-4 text-green-600 mx-1" />הועתק!</>
                        ) : (
                          <><Copy className="h-4 w-4 mx-1" />העתק</>
                        )}
                      </Button>
                    </div>
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
