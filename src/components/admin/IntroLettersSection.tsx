import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileText, Copy, Check, Globe } from "lucide-react";
import { toast } from "sonner";
import { letters, letterSectors, type IntroLetter } from "@/data/introLettersData";

function LetterCard({ letter, copiedId, onCopy }: {
  letter: IntroLetter;
  copiedId: string | null;
  onCopy: (text: string, id: string, field: "subject" | "body") => void;
}) {
  return (
    <div className="space-y-4" dir={letter.language === "HE" ? "rtl" : "ltr"}>
      <div className="flex flex-wrap items-center gap-2">
        <Badge className={letter.badgeColor}>{letter.badge}</Badge>
        <Badge variant="outline">{letter.language}</Badge>
        <span className="text-sm text-muted-foreground">
          {letter.language === "HE" ? "קהל יעד: " : "Audience: "}{letter.audience}
        </span>
      </div>

      <div className="bg-muted/50 rounded-lg p-3 flex items-center justify-between gap-2">
        <div>
          <span className="text-xs font-medium text-muted-foreground block">
            {letter.language === "HE" ? "נושא:" : "Subject:"}
          </span>
          <span className="text-sm font-medium">{letter.subject}</span>
        </div>
        <Button variant="ghost" size="sm" onClick={() => onCopy(letter.subject, letter.id, "subject")}>
          {copiedId === `${letter.id}-subject` ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
        </Button>
      </div>

      <div className="relative">
        <pre className="bg-muted/30 border rounded-lg p-4 text-sm whitespace-pre-wrap font-sans leading-relaxed max-h-[500px] overflow-y-auto">
          {letter.body}
        </pre>
        <Button
          variant="secondary"
          size="sm"
          className={`absolute top-2 ${letter.language === "HE" ? "right-2" : "left-2"}`}
          onClick={() => onCopy(letter.body, letter.id, "body")}
        >
          {copiedId === `${letter.id}-body` ? (
            <><Check className="h-4 w-4 text-green-600 mx-1" />{letter.language === "HE" ? "הועתק!" : "Copied!"}</>
          ) : (
            <><Copy className="h-4 w-4 mx-1" />{letter.language === "HE" ? "העתק מכתב" : "Copy Letter"}</>
          )}
        </Button>
      </div>

      <p className="text-xs text-muted-foreground">
        💡 Replace{" "}
        <code className="bg-muted px-1 rounded">{`{{ company.name }}`}</code>
        {letter.body.includes("{{ first.name }}") && <>, <code className="bg-muted px-1 rounded">{`{{ first.name }}`}</code></>}
        {letter.body.includes("{{ focus_area }}") && <>, <code className="bg-muted px-1 rounded">{`{{ focus_area }}`}</code></>}
        {" "}with actual values before sending.
      </p>
    </div>
  );
}

export function IntroLettersSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeSector, setActiveSector] = useState(letterSectors[0]);

  const handleCopy = (text: string, id: string, field: "subject" | "body") => {
    navigator.clipboard.writeText(text);
    setCopiedId(`${id}-${field}`);
    toast.success(field === "subject" ? "נושא הועתק" : "מכתב הועתק ללוח");
    setTimeout(() => setCopiedId(null), 2000);
  };

  const sectorLetters = letters.filter(l => (l.sector || "General") === activeSector);

  return (
    <Card className="mt-8">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5" />
          מכתבי היכרות לתורמים — Intro Letters to Donors
        </CardTitle>
        <CardDescription>
          תבניות מכתבים מוכנות לפנייה ראשונית לסוגי תורמים שונים. בחרו מגזר, ולאחר מכן תבנית באנגלית או עברית.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {/* Sector selector */}
        <div className="flex flex-wrap gap-2 mb-6">
          {letterSectors.map((sector) => (
            <Button
              key={sector}
              variant={activeSector === sector ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveSector(sector)}
            >
              <Globe className="h-3 w-3 mr-1" />
              {sector}
            </Button>
          ))}
        </div>

        {/* Letters within selected sector */}
        <Tabs defaultValue={sectorLetters[0]?.id} key={activeSector} dir="ltr">
          <TabsList className="flex flex-wrap h-auto gap-1 mb-4">
            {sectorLetters.map((letter) => (
              <TabsTrigger key={letter.id} value={letter.id} className="text-xs">
                {letter.language === "HE" ? "🇮🇱 " : "🇬🇧 "}
                {letter.title.split("(")[0].trim()}
              </TabsTrigger>
            ))}
          </TabsList>

          {sectorLetters.map((letter) => (
            <TabsContent key={letter.id} value={letter.id}>
              <LetterCard letter={letter} copiedId={copiedId} onCopy={handleCopy} />
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  );
}
