import { useState } from "react";
import { AdminNavigation } from "@/components/AdminNavigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileText, Copy, Check, Users, Building2, Heart } from "lucide-react";
import { toast } from "sonner";

const signatureHe = `בן הראל
יו"ר ומייסד
עמותת משעול החיים (ע.ר. 580-767-721)
טלפון/וואטסאפ: 051-558-5368
דוא"ל: office@wol.org.il`;

interface DonorTemplate {
  id: string;
  title: string;
  category: "individual" | "community" | "business";
  badge: string;
  badgeColor: string;
  audience: string;
  subject: string;
  body: string;
}

const categories = [
  { id: "individual" as const, label: "יחידים", icon: Users, description: "תבניות פנייה לתורמים פרטיים" },
  { id: "community" as const, label: "קהילות", icon: Heart, description: "בתי כנסת, קהילות, ארגוני חברה" },
  { id: "business" as const, label: "עסקים", icon: Building2, description: "חברות, תאגידים, CSR" },
];

const templates: DonorTemplate[] = [
  // ─── יחידים ───
  {
    id: "he-individual-general-v1",
    title: "פנייה כללית – תורם יחיד",
    category: "individual",
    badge: "כללי",
    badgeColor: "bg-blue-500 text-white",
    audience: "תורמים פרטיים – פנייה ראשונית",
    subject: "הזדמנות לתרום ישירות למשפחות חולים סופניים בישראל",
    body: `{{ first.name }} שלום,

שמי בן הראל, יו"ר ומייסד עמותת "משעול החיים" (ע.ר. 580-767-721) – עמותה ישראלית המעניקה ליווי וסיוע לא-רפואי, ללא תשלום, לחולים סופניים בוגרים (18+) ולמשפחותיהם ברחבי ישראל, בשיתוף בתי חולים ואנשי מקצוע קהילתיים.

הקמתי את העמותה במאי 2023, לאחר שנים של שירות בדירקטוריון שירותי בריאות כללית – קופת החולים הגדולה בישראל – ולאחר שראיתי במו עיניי כמה משפחות מגיעות לסוף החיים בודדות, מוצפות ומותשות.

אנחנו עובדים לצד בתי חולים, קופות חולים, הוספיסים וקהילות מקומיות כדי שבחודשי החיים האחרונים אף אחד לא יישאר לבד מול בירוקרטיה, פחד ומטלות יומיומיות שכבר אין כוח להתמודד איתן.

הצוותים והמתנדבים המאומנים שלנו מסייעים ב:
• סיוע מעשי בבית – ארוחות, הסעות, סידורים, ותמיכה בסיסית במשק הבית, כדי לתת למטפלים המשפחתיים רגע של מנוחה.
• ליווי בסיסי בתכנון משפטי וכלכלי, בתיאום עם אנשי מקצוע מוסמכים.
• תמיכה רגשית ורוחנית לחולים ולבני משפחותיהם.
• סיוע בניווט מערכות הבריאות והרווחה כדי שהמשפחות יקבלו את הזכויות והשירותים שמגיעים להם.
• ובכל הזדמנות אפשרית – הגשמת משאלות אחרונות קטנות אך משמעותיות, שמכניסות אור לימים קשים.

תרומה שלך, בכל סכום, מתורגמת ישירות לליווי של משפחה – שבועות של נוכחות לצד מיטת חולה של אדם אהוב.

אשמח לשלוח סקירה קצרה של 1-2 עמודים, ואם תרצה/י – לשוחח בקצרה בטלפון או בזום.

בתודה ובהוקרה,
${signatureHe}`
  },
  {
    id: "he-individual-hnwi-v1",
    title: "תורם מוביל / HNWI",
    category: "individual",
    badge: "תורם מוביל",
    badgeColor: "bg-purple-600 text-white",
    audience: "תורמים בעלי יכולת גבוהה",
    subject: "שותפות אישית עם משעול החיים – ליווי משפחות בסוף החיים",
    body: `{{ first.name }} שלום רב,

שמי בן הראל, יו"ר ומייסד עמותת "משעול החיים" (ע.ר. 580-767-721). אני פונה אליך באופן אישי מתוך הערכה עמוקה למחויבות שלך לחברה הישראלית.

הקמתי את העמותה במאי 2023 לאחר שנים בדירקטוריון כללית, שבהן חוויתי מקרוב את הפער העצום שקיים בישראל בתחום הליווי הלא-רפואי של חולים סופניים ומשפחותיהם. אלפי משפחות בכל שנה מתמודדות לבד עם סוף החיים – ללא תמיכה מעשית, ללא ידע על זכויותיהן, וללא מי שילווה אותן.

משעול החיים סוגרת את הפער הזה: צוותים ומתנדבים מאומנים מלווים משפחות בסיוע מעשי יומיומי (ארוחות, הסעות, סידורים), תכנון משפטי וכלכלי, תמיכה רגשית ורוחנית, ניווט מערכות הבריאות והרווחה, והגשמת משאלות אחרונות.

שותפות שלך תאפשר לנו:
• להרחיב את מעגל המשפחות שאנחנו מלווים בכל שנה.
• לפתח תוכניות ייעודיות לאוכלוסיות שאינן מגיעות לשירותים (מגזר ערבי, פריפריה, עולים חדשים).
• לבסס מודל שניתן לשכפל ולהרחיב לכלל ישראל.

אשמח לשלוח סקירה קצרה ולקבוע שיחת היכרות קצרה בזום או בטלפון – בזמן שנוח לך.

בהוקרה עמוקה,
${signatureHe}`
  },
  // ─── קהילות ───
  {
    id: "he-community-synagogue-v1",
    title: "בית כנסת / קהילה דתית",
    category: "community",
    badge: "בית כנסת",
    badgeColor: "bg-amber-600 text-white",
    audience: "בתי כנסת וקהילות דתיות בישראל",
    subject: "שיתוף פעולה עם קהילת {{ community.name }} – ליווי חולים ומשפחות",
    body: `{{ first.name }} שלום רב,

שמי בן הראל, יו"ר ומייסד עמותת "משעול החיים" (ע.ר. 580-767-721) – עמותה ישראלית שמלווה חולים סופניים בוגרים ומשפחותיהם ברחבי ישראל, בסיוע לא-רפואי, ללא תשלום.

אני פונה אליך כי אני מאמין שקהילת {{ community.name }} חולקת את הערכים של חסד, כבוד האדם וערבות הדדית – ערכים שעומדים בבסיס הפעילות שלנו.

הקמתי את העמותה במאי 2023, לאחר שנים בדירקטוריון כללית, שבהן ראיתי כמה משפחות נותרות לבד בחודשים האחרונים לחיים. אנחנו עובדים לצד בתי חולים, הוספיסים וקהילות מקומיות כדי לוודא שאף אדם לא יעבור את הדרך הזו לבדו.

המתנדבים שלנו מסייעים ב:
• סיוע מעשי – ארוחות, הסעות, סידורים, מנוחה למטפלים המשפחתיים.
• ליווי בנושאים משפטיים וכלכליים בסיסיים.
• תמיכה רגשית ורוחנית – ברגישות לרקע האמוני של כל משפחה.
• ניווט זכויות ושירותים במערכות הבריאות והרווחה.
• הגשמת משאלות אחרונות שמכניסות אור לימים קשים.

שותפות קהילתית יכולה להתבטא בגיוס כספים, מיזם התנדבותי משותף, או הפניית משפחות שזקוקות לעזרה.

אשמח לשלוח חומר רקע ולשוחח בקצרה – בזמן שנוח לך.

בברכה ובתודה,
${signatureHe}`
  },
  {
    id: "he-community-civic-v1",
    title: "ארגון קהילתי / חברתי",
    category: "community",
    badge: "ארגון קהילתי",
    badgeColor: "bg-teal-600 text-white",
    audience: "ארגונים חברתיים, מועצות, פורומים",
    subject: "שיתוף פעולה עם {{ community.name }} לטובת חולים סופניים ומשפחותיהם",
    body: `{{ first.name }} שלום,

שמי בן הראל, יו"ר ומייסד עמותת "משעול החיים" (ע.ר. 580-767-721). אנחנו עמותה ישראלית המעניקה ליווי וסיוע לא-רפואי, ללא תשלום, לחולים סופניים בוגרים (18+) ולמשפחותיהם ברחבי ישראל.

פניתי אליכם כי {{ community.name }} ידוע/ה במחויבות לחיזוק הקהילה ולתמיכה באנשים במצבי משבר – ערכים שעומדים גם בליבת הפעילות שלנו.

אנחנו עובדים לצד בתי חולים, קופות חולים והוספיסים כדי שבחודשי החיים האחרונים אף אחד לא יישאר לבד. הצוותים והמתנדבים שלנו מלווים משפחות בסיוע מעשי (ארוחות, הסעות, סידורים), ליווי משפטי וכלכלי בסיסי, תמיכה רגשית ורוחנית, ניווט מערכות הבריאות, והגשמת משאלות אחרונות.

שיתוף פעולה יכול לכלול:
• הפניית משפחות מהקהילה שזקוקות לסיוע.
• ארגון מיזם התנדבותי או אירוע גיוס משותף.
• הפצת מידע על שירותי העמותה בקרב חברי הקהילה.

אשמח לשלוח סקירה קצרה ולתאם שיחת היכרות.

בתודה,
${signatureHe}`
  },
  // ─── עסקים ───
  {
    id: "he-business-general-v1",
    title: "פנייה לעסק – כללי",
    category: "business",
    badge: "עסקי – כללי",
    badgeColor: "bg-slate-700 text-white",
    audience: "חברות ועסקים – CSR / אחריות חברתית",
    subject: "שותפות חברתית עם {{ company.name }} – ליווי משפחות חולים סופניים בישראל",
    body: `{{ first.name }} שלום,

שמי בן הראל, יו"ר ומייסד עמותת "משעול החיים" (ע.ר. 580-767-721) – עמותה ישראלית שמלווה חולים סופניים בוגרים ומשפחותיהם ברחבי הארץ, בסיוע לא-רפואי, ללא תשלום, בשיתוף בתי חולים וגורמי מקצוע.

הקמתי את העמותה במאי 2023 לאחר שנים של שירות בדירקטוריון כללית, שבהן ראיתי מקרוב את המצוקה של אלפי משפחות שמגיעות לסוף החיים ללא תמיכה מעשית.

פעילות העמותה כוללת:
• סיוע מעשי בבית – ארוחות, הסעות, סידורים, ומנוחה למטפלים המשפחתיים.
• ליווי בתכנון משפטי וכלכלי בסיסי.
• תמיכה רגשית ורוחנית לחולים ולמשפחותיהם.
• ניווט זכויות ושירותים במערכות הבריאות והרווחה.
• הגשמת משאלות אחרונות – רגעים קטנים שעושים הבדל עצום.

שותפות עם {{ company.name }} יכולה להתבטא ב:
• תרומה כספית ישירה (עם אישור סעיף 46 לצורכי מס).
• מיזם התנדבותי לעובדי החברה – "יום חסד" עם המשפחות שאנחנו מלווים.
• חסות לאירוע או לפרויקט ספציפי (כגון הגשמת משאלות, קו חירום למשפחות).

אשמח לשלוח מצגת קצרה של 1-2 עמודים ולתאם שיחת היכרות קצרה בזום.

בתודה והוקרה,
${signatureHe}`
  },
  {
    id: "he-business-tech-v1",
    title: "חברת טכנולוגיה / הייטק",
    category: "business",
    badge: "טכנולוגיה",
    badgeColor: "bg-indigo-600 text-white",
    audience: "חברות הייטק, סטארטאפים",
    subject: "{{ company.name }} ומשעול החיים – שותפות שמשנה חיים של משפחות בישראל",
    body: `{{ first.name }} שלום,

שמי בן הראל, יו"ר ומייסד עמותת "משעול החיים" (ע.ר. 580-767-721). אני פונה אליך כי {{ company.name }} ידועה כחברה שמאמינה באחריות חברתית ובהשפעה חיובית – ואני חושב שיש כאן הזדמנות לשותפות משמעותית.

משעול החיים מלווה חולים סופניים בוגרים ומשפחותיהם ברחבי ישראל – בסיוע לא-רפואי, ללא תשלום. הקמתי את העמותה במאי 2023 לאחר שנים בדירקטוריון כללית, שבהן ראיתי כמה המערכת לא מספקת מענה למשפחות בחודשים הקשים ביותר.

אנחנו סוגרים את הפער הזה: סיוע מעשי יומיומי, ליווי משפטי וכלכלי, תמיכה רגשית, ניווט זכויות, והגשמת משאלות אחרונות.

לחברות טכנולוגיה יש הזדמנות ייחודית לעשות הבדל:
• "יום Impact" – יום התנדבות משותף של צוות {{ company.name }} עם המשפחות שאנחנו מלווים.
• Matching Gift – החברה מכפילה כל תרומה של עובד.
• חסות טכנולוגית – פיתוח כלים דיגיטליים לניהול הליווי, אפליקציה למתנדבים, או דשבורד לצוות.
• תרומה כספית ישירה עם אישור סעיף 46.

אשמח לשלוח מצגת קצרה ולקבוע שיחת זום של 15 דקות.

בהוקרה,
${signatureHe}`
  },
];

export default function AdminDonorTemplatesHe() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<"individual" | "community" | "business">("individual");

  const handleCopy = (text: string, id: string, field: "subject" | "body") => {
    navigator.clipboard.writeText(text);
    setCopiedId(`${id}-${field}`);
    toast.success(field === "subject" ? "נושא הועתק" : "מכתב הועתק ללוח");
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filtered = templates.filter(t => t.category === activeCategory);

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      <div className="container mx-auto px-4 py-6 max-w-6xl">
        <AdminNavigation />
        
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <FileText className="h-6 w-6" />
              תבניות פנייה לתורמים בעברית
            </CardTitle>
            <CardDescription>
              נוסחי מכתבים מוכנים לפנייה ראשונית לתורמים ישראליים – יחידים, קהילות ועסקים. בחרו קטגוריה ולאחר מכן תבנית.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Category selector */}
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

            {/* Templates */}
            <Tabs defaultValue={filtered[0]?.id} key={activeCategory}>
              <TabsList className="flex flex-wrap h-auto gap-1 mb-4">
                {filtered.map((t) => (
                  <TabsTrigger key={t.id} value={t.id} className="text-xs">
                    🇮🇱 {t.title}
                  </TabsTrigger>
                ))}
              </TabsList>

              {filtered.map((t) => (
                <TabsContent key={t.id} value={t.id}>
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge className={t.badgeColor}>{t.badge}</Badge>
                      <span className="text-sm text-muted-foreground">קהל יעד: {t.audience}</span>
                    </div>

                    <div className="bg-muted/50 rounded-lg p-3 flex items-center justify-between gap-2">
                      <div>
                        <span className="text-xs font-medium text-muted-foreground block">נושא:</span>
                        <span className="text-sm font-medium">{t.subject}</span>
                      </div>
                      <Button variant="ghost" size="sm" onClick={() => handleCopy(t.subject, t.id, "subject")}>
                        {copiedId === `${t.id}-subject` ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
                      </Button>
                    </div>

                    <div className="relative">
                      <pre className="bg-muted/30 border rounded-lg p-4 text-sm whitespace-pre-wrap font-sans leading-relaxed max-h-[500px] overflow-y-auto">
                        {t.body}
                      </pre>
                      <Button
                        variant="secondary"
                        size="sm"
                        className="absolute top-2 right-2"
                        onClick={() => handleCopy(t.body, t.id, "body")}
                      >
                        {copiedId === `${t.id}-body` ? (
                          <><Check className="h-4 w-4 text-green-600 mx-1" />הועתק!</>
                        ) : (
                          <><Copy className="h-4 w-4 mx-1" />העתק מכתב</>
                        )}
                      </Button>
                    </div>

                    <p className="text-xs text-muted-foreground">
                      💡 יש להחליף את <code className="bg-muted px-1 rounded">{`{{ first.name }}`}</code>
                      {t.body.includes("{{ company.name }}") && <>, <code className="bg-muted px-1 rounded">{`{{ company.name }}`}</code></>}
                      {t.body.includes("{{ community.name }}") && <>, <code className="bg-muted px-1 rounded">{`{{ community.name }}`}</code></>}
                      {" "}בערכים אמיתיים לפני שליחה.
                    </p>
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
