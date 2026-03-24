import { useState } from "react";
import { AdminNavigation } from "@/components/AdminNavigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Palette, Copy, Check, Globe, Share2, Presentation } from "lucide-react";
import { toast } from "sonner";

interface MarketingMaterial {
  id: string;
  title: string;
  category: "website" | "social" | "presentations";
  badge: string;
  badgeColor: string;
  description: string;
  content: string;
}

const categories = [
  { id: "website" as const, label: "אתר וטקסטים", icon: Globe, description: "תוכן לאתר, ביוגרפיות, תיאורי שירותים" },
  { id: "social" as const, label: "רשתות חברתיות", icon: Share2, description: "פוסטים, סטוריז, ביוגרפיות לרשתות" },
  { id: "presentations" as const, label: "מצגות ופיצ׳ים", icon: Presentation, description: "טקסטים למצגות, פיצ׳ים ואירועים" },
];

const materials: MarketingMaterial[] = [
  // ─── אתר ───
  {
    id: "mkt-web-about-short-v1",
    title: "אודות – גרסה קצרה",
    category: "website",
    badge: "אודות",
    badgeColor: "bg-blue-600 text-white",
    description: "תיאור קצר של העמותה לשימוש באתר",
    content: `עמותת "משעול החיים" (ע.ר. 580-767-721) מלווה חולים סופניים בוגרים ומשפחותיהם ברחבי ישראל – בסיוע לא-רפואי, ללא תשלום.

הוקמה במאי 2023 על ידי בן הראל, לשעבר חבר דירקטוריון כללית, מתוך ההבנה שאלפי משפחות מתמודדות לבד עם סוף החיים.

אנחנו עובדים לצד בתי חולים, קופות חולים והוספיסים ומספקים: סיוע מעשי יומיומי, ליווי משפטי וכלכלי בסיסי, תמיכה רגשית ורוחנית, ניווט זכויות ושירותים, והגשמת משאלות אחרונות.`
  },
  {
    id: "mkt-web-about-long-v1",
    title: "אודות – גרסה מלאה",
    category: "website",
    badge: "אודות מורחב",
    badgeColor: "bg-indigo-600 text-white",
    description: "תיאור מלא של העמותה, החזון והפעילות",
    content: `עמותת "משעול החיים" – Walk of Life Foundation

עמותת "משעול החיים" (ע.ר. 580-767-721) היא עמותה ישראלית שהוקמה במאי 2023 על ידי בן הראל, לשעבר חבר דירקטוריון שירותי בריאות כללית – קופת החולים הגדולה בישראל.

החזון שלנו:
שבחודשי החיים האחרונים, אף אדם בישראל לא יישאר לבד. לא מול בירוקרטיה, לא מול פחד, ולא מול מטלות יומיומיות שכבר אין כוח להתמודד איתן.

מה אנחנו עושים:
אנחנו מספקים ליווי וסיוע לא-רפואי, ללא תשלום, לחולים סופניים בוגרים (18+) ולמשפחותיהם ברחבי ישראל. אנחנו פועלים בשיתוף פעולה עם בתי חולים, קופות חולים, הוספיסים וגורמי מקצוע קהילתיים.

השירותים שלנו:
• סיוע מעשי בבית – ארוחות, הסעות, סידורים, מנוחה למטפלים המשפחתיים.
• ליווי בתכנון משפטי וכלכלי בסיסי – בתיאום עם אנשי מקצוע מוסמכים.
• תמיכה רגשית ורוחנית – לחולים ולבני משפחותיהם, ברגישות לרקע התרבותי והאמוני.
• ניווט מערכות הבריאות והרווחה – כדי שהמשפחות יקבלו את הזכויות והשירותים שמגיעים להם.
• הגשמת משאלות אחרונות – רגעים קטנים אך משמעותיים שמכניסים אור לימים קשים.

למה זה חשוב:
בישראל, עשרות אלפי חולים סופניים ומשפחותיהם מתמודדים בכל שנה עם סוף החיים. הרבה מהם עושים את זה לבד – ללא ידע על זכויותיהם, ללא תמיכה מעשית, וללא מי שילווה אותם. משעול החיים סוגרת את הפער הזה.

הצטרפו אלינו:
• תרומה: wol.org.il/donate
• התנדבות: wol.org.il/volunteers
• יצירת קשר: office@wol.org.il | 051-558-5368`
  },
  {
    id: "mkt-web-services-v1",
    title: "תיאור שירותים",
    category: "website",
    badge: "שירותים",
    badgeColor: "bg-teal-600 text-white",
    description: "רשימת שירותי העמותה לדף שירותים באתר",
    content: `השירותים שלנו – משעול החיים

כל השירותים ניתנים ללא תשלום, לחולים סופניים בוגרים (18+) ולמשפחותיהם.

🏠 סיוע מעשי בבית
ארוחות חמות, הסעות לטיפולים, עזרה בסידורים, ותמיכה בסיסית במשק הבית. המטרה: לתת למטפלים המשפחתיים רגע של מנוחה.

⚖️ ליווי משפטי וכלכלי
הכוונה ראשונית בנושאי ייפוי כוח, ירושות, ביטוח ומיצוי זכויות – בתיאום עם עורכי דין ורואי חשבון מתנדבים.

💜 תמיכה רגשית ורוחנית
נוכחות, הקשבה ושיח – ברגישות לרקע התרבותי, הדתי והאישי של כל משפחה.

🧭 ניווט מערכות בריאות ורווחה
עזרה בהבנת הזכויות, מילוי טפסים, תיאום מול קופות חולים, ביטוח לאומי ורשויות.

⭐ הגשמת משאלות אחרונות
רגעים קטנים שעושים הבדל עצום – מפגש משפחתי, חוויה מיוחדת, או פשוט זמן איכות עם האנשים החשובים ביותר.

🚑 שירות אמבולנס ייעודי
בשיתוף עם "יוסי אמבולנס" – הסעות רפואיות מותאמות לחולים סופניים.`
  },
  // ─── רשתות חברתיות ───
  {
    id: "mkt-social-bio-v1",
    title: "ביו לרשתות חברתיות",
    category: "social",
    badge: "ביו",
    badgeColor: "bg-pink-600 text-white",
    description: "ביוגרפיה קצרה לפרופילים ברשתות",
    content: `משעול החיים 💜 Walk of Life
ליווי חולים סופניים ומשפחותיהם בישראל
סיוע לא-רפואי • ללא תשלום • בכל הארץ
🌐 wol.org.il
📞 051-558-5368
💌 office@wol.org.il
#משעול_החיים #WalkOfLife #פליאטיב`
  },
  {
    id: "mkt-social-donation-post-v1",
    title: "פוסט קריאה לתרומה",
    category: "social",
    badge: "תרומה",
    badgeColor: "bg-red-600 text-white",
    description: "פוסט לגיוס תרומות ברשתות חברתיות",
    content: `💜 אף אחד לא צריך לעבור את סוף החיים לבד.

בישראל, אלפי משפחות מתמודדות כל שנה עם מחלה סופנית – לבד, ללא ידע על זכויותיהן, וללא מי שיעזור עם הדברים הפשוטים: ארוחה חמה, הסעה לטיפול, מישהו שיקשיב.

עמותת "משעול החיים" עושה בדיוק את זה.
אנחנו מלווים חולים סופניים ומשפחותיהם – בסיוע מעשי, ללא תשלום.

תרומה שלך יכולה להיות ההבדל בין בדידות לנוכחות.
בין ייאוש לתקווה.
בין "לבד" ל"ביחד".

🔗 לתרומה: wol.org.il/donate
כל שקל הולך ישירות למשפחות. ❤️

#משעול_החיים #WalkOfLife #תרומה #חסד #ישראל`
  },
  {
    id: "mkt-social-volunteer-post-v1",
    title: "פוסט גיוס מתנדבים",
    category: "social",
    badge: "מתנדבים",
    badgeColor: "bg-green-600 text-white",
    description: "פוסט לגיוס מתנדבים ברשתות",
    content: `🤝 רוצה לעשות הבדל אמיתי?

עמותת "משעול החיים" מחפשת מתנדבים ומתנדבות לליווי חולים סופניים ומשפחותיהם ברחבי הארץ.

מה תעשה/י?
✓ תלווה משפחות בסיוע מעשי – ארוחות, הסעות, סידורים.
✓ תהיה נוכח/ת ברגעים שבהם הנוכחות היא הכל.
✓ תעזור למשפחות לנווט את המערכת ולקבל את מה שמגיע להן.

אין צורך בניסיון – רק ברצון לתת.
📋 הכשרה מקצועית מלאה.
⏰ גמישות מלאה – אתה בוחר מתי ואיפה.

🔗 להרשמה: wol.org.il/volunteers

#התנדבות #משעול_החיים #WalkOfLife #חסד #לעשות_טוב`
  },
  // ─── מצגות ───
  {
    id: "mkt-pres-elevator-pitch-v1",
    title: "אלבייטור פיץ׳ (60 שניות)",
    category: "presentations",
    badge: "פיץ׳",
    badgeColor: "bg-amber-600 text-white",
    description: "תסריט קצר להצגת העמותה ב-60 שניות",
    content: `שמי בן הראל, ואני מייסד עמותת "משעול החיים".

בישראל, עשרות אלפי חולים סופניים ומשפחותיהם מתמודדים כל שנה עם סוף החיים – לבד. ללא עזרה מעשית, ללא ידע על זכויותיהם, וללא מי שילווה אותם.

אנחנו סוגרים את הפער הזה.

משעול החיים מלווה חולים סופניים בוגרים ומשפחותיהם ברחבי הארץ – בסיוע מעשי יומיומי, ליווי משפטי, תמיכה רגשית, ניווט מערכות, והגשמת משאלות אחרונות. הכל בחינם, הכל בשיתוף בתי חולים וגורמי מקצוע.

מאז מאי 2023, אנחנו כבר מלווים עשרות משפחות בכל שנה – וכל שותפות חדשה מאפשרת לנו להגיע לעוד משפחה שמחכה לעזרה.

איך אפשר להצטרף? תרומה, התנדבות, או פשוט לספר על מה שאנחנו עושים.

תודה.`
  },
  {
    id: "mkt-pres-slide-texts-v1",
    title: "טקסטים למצגת (5 שקפים)",
    category: "presentations",
    badge: "מצגת",
    badgeColor: "bg-purple-600 text-white",
    description: "טקסטים מוכנים ל-5 שקפים בסיסיים של מצגת",
    content: `── שקף 1: כותרת ──
משעול החיים – Walk of Life
ליווי חולים סופניים ומשפחותיהם בישראל
ע.ר. 580-767-721 | wol.org.il

── שקף 2: הבעיה ──
הבעיה:
• עשרות אלפי חולים סופניים בישראל כל שנה.
• רובם ומשפחותיהם מתמודדים לבד.
• פער עצום בין הצורך הלא-רפואי לבין המענה הקיים.
• בירוקרטיה, חוסר ידע על זכויות, ובדידות.

── שקף 3: הפתרון ──
הפתרון שלנו:
ליווי מקצועי, חם ואנושי – בחינם.
✓ סיוע מעשי בבית (ארוחות, הסעות, סידורים)
✓ ליווי משפטי וכלכלי בסיסי
✓ תמיכה רגשית ורוחנית
✓ ניווט זכויות ומערכות
✓ הגשמת משאלות אחרונות

── שקף 4: ההשפעה ──
ההשפעה שלנו:
• [X] משפחות מלוות בשנה
• [X] מתנדבים מאומנים
• [X] משאלות שהוגשמו
• שיתוף פעולה עם בתי חולים, קופות חולים והוספיסים
"לראשונה הרגשנו שמישהו באמת רואה אותנו." – בת משפחה

── שקף 5: קריאה לפעולה ──
איך להצטרף?
💰 תרומה: wol.org.il/donate (סעיף 46)
🤝 התנדבות: wol.org.il/volunteers
📞 יצירת קשר: 051-558-5368 | office@wol.org.il

ביחד, אף אחד לא לבד.`
  },
];

export default function AdminMarketingMaterials() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<"website" | "social" | "presentations">("website");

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
              <Palette className="h-6 w-6" />
              חומרי שיווק ותקשורת
            </CardTitle>
            <CardDescription>
              טקסטים מוכנים לאתר, רשתות חברתיות ומצגות. בחרו קטגוריה ולאחר מכן תבנית.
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
