import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Users, Plus, Shield, CheckCircle2, Building2, FileText, Lock, ExternalLink, ChevronDown } from "lucide-react";
import logoMain from "@/assets/logo-main.png";
import logoMainHe from "@/assets/logo-main-he.png";
import israelGivesLogo from "@/assets/israel-gives-logo.png";
import visaLogo from "@/assets/visa-logo.png";
import mastercardLogo from "@/assets/mastercard-logo.png";
import dinersLogo from "@/assets/diners-logo.png";
import amexLogo from "@/assets/amex-logo.png";
import applePayLogo from "@/assets/apple-pay-logo.png";
import bitLogo from "@/assets/bit-logo.jpg";
import paypalLogo from "@/assets/paypal-logo.png";
import touristCardLogo from "@/assets/tourist-card-logo.png";
import jgiveLogo from "@/assets/jgive-logo.png";
import jgiveLogoNew from "@/assets/jgive-logo-new.png";
import leumiLogo from "@/assets/leumi-logo.png";
import isracardLogo from "@/assets/isracard-logo.png";

const TURQUOISE = "hsl(175, 100%, 32%)";
const GOLD = "hsl(40, 90%, 55%)";
const GOLD_LIGHT = "hsl(40, 80%, 95%)";
const GOLD_BORDER = "hsl(40, 70%, 70%)";

const DonateHe = () => {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(360);

  const scrollToDonate = () => {
    const el = document.getElementById("donation-options");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div dir="rtl" className="min-h-screen bg-white font-sans">

      {/* ─── Section 1 – Hero ─── */}
      <section className="w-full px-4 sm:px-8 py-16 md:py-28 text-center">
        <div className="max-w-3xl mx-auto space-y-8">
          <img src={logoMain} alt="משעול החיים" className="h-24 sm:h-32 mx-auto" />

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight" style={{ color: "hsl(0, 0%, 20%)" }}>
            תנו כבוד לכל מטופל הנוטה למות
            <br />ולמשפחתו
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto">
            עמותת משעול החיים מלווה חולים הנוטים למות ומשפחותיהם
            <br />בחמלה, בנוכחות ובכבוד
          </p>
        </div>
      </section>

      {/* ─── Section 2 – CTA Bubble ─── */}
      <section className="w-full px-4 pb-10">
        <div className="max-w-md mx-auto text-center">
          <div className="bg-white rounded-3xl shadow-lg border border-border/30 px-8 py-8 space-y-3">
            <h2 className="text-2xl sm:text-3xl font-bold" style={{ color: "hsl(0, 0%, 20%)" }}>
              תרמו עכשיו
            </h2>
            <p className="text-sm text-muted-foreground">כל תרומה מגיעה ישירות למשפחות</p>
          </div>

          <button
            onClick={scrollToDonate}
            className="mt-6 text-muted-foreground text-sm flex items-center gap-1 mx-auto hover:opacity-70 transition"
          >
            גללו למטה לבחירת דרך תרומה
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* ─── Step indicator ─── */}
      <section className="w-full px-4 py-8">
        <div className="max-w-lg mx-auto">
          <img src={logoMain} alt="משעול החיים" className="h-20 mx-auto mb-6" />
          <div className="flex items-center justify-center gap-4 text-sm">
            <span className="font-bold" style={{ color: TURQUOISE }}>1 בחרו דרך תרומה</span>
            <span className="text-muted-foreground">→</span>
            <span className="text-muted-foreground">2 תרמו</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-center mt-6" style={{ color: "hsl(0, 0%, 20%)" }}>
            תוכלו לתרום לעמותת משעול החיים
            <br />באופציות אלו:
          </h2>
        </div>
      </section>

      {/* ─── Section 3 – Donation Options 2x2 Grid ─── */}
      <section id="donation-options" className="w-full px-4 sm:px-8 md:px-16 lg:px-32 py-8">
        <p className="text-center text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          ניתן לתרום בקלות מהטלפון או מהמחשב, בכל דרך שנוחה לכם. כל דרכי התרומה מאובטחות ושקופות. תרומות של תורמים ישראלים מזכות בהטבת מס לפי סעיף 46א לפקודת מס הכנסה.
        </p>

        <div className="max-w-5xl mx-auto space-y-6">
          {/* IsraelGives + JGive side by side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Israel Gives */}
            <Card className="border border-border/40 shadow-sm rounded-2xl overflow-hidden">
              <CardContent className="p-6 space-y-4">
                <div className="flex flex-col items-center text-center space-y-3">
                  <img src={israelGivesLogo} alt="IsraelGives" className="h-10 object-contain" />
                  <div>
                    <h3 className="text-xl font-bold" style={{ color: "hsl(0, 0%, 20%)" }}>ישראל תורמת</h3>
                    <p className="text-sm text-muted-foreground mt-1">תרומה באמצעות פלטפורמת התרומות הבינלאומית ישראל תורמת</p>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <img src={visaLogo} alt="Visa" className="h-7 object-contain" />
                    <img src={mastercardLogo} alt="Mastercard" className="h-7 object-contain" />
                    <img src={dinersLogo} alt="Diners" className="h-7 object-contain" />
                    <img src={amexLogo} alt="American Express" className="h-7 object-contain" />
                    <img src={applePayLogo} alt="Apple Pay" className="h-7 object-contain" />
                    <img src={bitLogo} alt="Bit" className="h-7 object-contain rounded" />
                    <img src={paypalLogo} alt="PayPal" className="h-7 object-contain" />
                    <img src={touristCardLogo} alt="כרטיסי תייר" className="h-7 object-contain" />
                  </div>
                </div>

                <div className="text-xs text-muted-foreground space-y-2">
                  <p className="font-semibold" style={{ color: "hsl(0, 0%, 30%)" }}>אפשרי לקבל זיכוי מס דרך ישראל תורמת:</p>
                  <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px]">
                    <span>🇮🇱 ישראל (46א׳)</span>
                    <span>🇺🇸 ארה״ב (501)</span>
                    <span>🇨🇦 קנדה</span>
                    <span>🇬🇧 הממלכה המאוחדת</span>
                    <span>🇦🇺 אוסטרליה</span>
                    <span>🇨🇭 שוויץ</span>
                    <span>🇪🇺 השוק המשותף</span>
                    <span>🇸🇬 סינגפור</span>
                    <span>🇭🇰 הונג קונג</span>
                    <span>🇳🇱 הולנד</span>
                    <span>🇫🇷 צרפת</span>
                    <span>🇩🇪 גרמניה</span>
                  </div>
                </div>

                <a href="https://secured.israeltoremet.org/pay/makedonation?MakeDonation=1&AmutaGovId=580767721&currency=1&freq=1&step=2&Sum=360" target="_blank" rel="noopener noreferrer">
                  <Button className="w-full text-white rounded-xl" style={{ backgroundColor: TURQUOISE }}>
                    לתרומה דרך ישראל תורמת
                  </Button>
                </a>
              </CardContent>
            </Card>

            {/* JGive */}
            <Card className="border border-border/40 shadow-sm rounded-2xl overflow-hidden">
              <CardContent className="p-6 space-y-4">
                <div className="flex flex-col items-center text-center space-y-3">
                  <img src={jgiveLogo} alt="JGive" className="h-10 object-contain" />
                  <p className="text-sm text-muted-foreground mt-1">תרומה באמצעות פלטפורמת התרומות JGive</p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <img src={visaLogo} alt="Visa" className="h-7 object-contain" />
                    <img src={mastercardLogo} alt="Mastercard" className="h-7 object-contain" />
                    <img src={amexLogo} alt="American Express" className="h-7 object-contain" />
                    <img src={paypalLogo} alt="PayPal" className="h-7 object-contain" />
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {["Visa", "Mastercard", "AMEX", "Bit", "DAF", "Give Card"].map(m => (
                    <span key={m} className="text-[10px] px-2 py-1 rounded bg-muted text-muted-foreground font-medium">{m}</span>
                  ))}
                </div>

                <div className="text-xs text-muted-foreground space-y-1">
                  <p className="font-semibold" style={{ color: "hsl(0, 0%, 30%)" }}>תרומות דרך JGive מאפשרות זיכוי מס:</p>
                  <p>🇮🇱 <strong>ישראל</strong> — זיכוי מס 46א׳</p>
                  <p>🇺🇸 <strong>ארה״ב</strong> — דרך קרן ASOR, אישור 501(c)(3)</p>
                  <p>🇨🇦 <strong>קנדה</strong> — דרך קרן ASOR, זיכוי מס קנדי</p>
                  <p>🇬🇧 <strong>אנגליה</strong> — דרך SMARTGIVING, אישור Gift Aid</p>
                </div>

                <a href="https://www.jgive.com/new/he/ils/donation-targets/159487" target="_blank" rel="noopener noreferrer">
                  <Button className="w-full text-white rounded-xl" style={{ backgroundColor: TURQUOISE }}>
                    לתרומה דרך JGive
                  </Button>
                </a>
              </CardContent>
            </Card>
          </div>

          {/* Bank Transfer – full width below */}
          <Card className="border border-border/40 shadow-sm rounded-2xl overflow-hidden">
            <CardContent className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-6">
                {/* Right side – Bank Leumi */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <img src={leumiLogo} alt="Bank Leumi" className="h-14 object-contain" />
                    <div>
                      <p className="text-sm font-medium" style={{ color: "hsl(0, 0%, 30%)" }}>BANK LEUMI LEISRAEL</p>
                      <h3 className="text-xl font-bold" style={{ color: "hsl(0, 0%, 20%)" }}>העברה בנקאית</h3>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">תרומה ישירה לחשבון העמותה בבנק לאומי</p>
                  <div className="rounded-lg p-4 space-y-1 text-sm bg-muted/50 border border-border/30">
                    <p><strong>בנק:</strong> לאומי</p>
                    <p><strong>סניף:</strong> 865</p>
                    <p><strong>חשבון:</strong> 01471431</p>
                    <p><strong>IBAN:</strong> IL910108650000001471431</p>
                    <p><strong>SWIFT:</strong> LUMIILIT865</p>
                  </div>
                </div>

                {/* Left side – JGive secure credit card */}
                <div className="flex flex-col items-center justify-center space-y-3 border-r border-border/30 pr-6">
                  <div className="flex items-center gap-4">
                    <img src={visaLogo} alt="Visa" className="h-14 object-contain" />
                    <img src={mastercardLogo} alt="Mastercard" className="h-14 object-contain" />
                    <img src={isracardLogo} alt="Isracard" className="h-14 object-contain" />
                    <img src={amexLogo} alt="American Express" className="h-14 object-contain" />
                  </div>
                  <h3 className="text-xl font-bold text-center" style={{ color: "hsl(0, 0%, 20%)" }}>תרומה ישירה בכרטיס אשראי מאובטח</h3>
                  <a href="https://www.jgive.com/new/he/ils/donation-targets/159487" target="_blank" rel="noopener noreferrer">
                    <img src={jgiveLogoNew} alt="JGive - תרומה מאובטחת" className="h-14 object-contain hover:opacity-80 transition-opacity cursor-pointer" />
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Credit Card Label */}
          <div className="flex items-center justify-center gap-2 py-3">
            <Lock className="h-4 w-4" style={{ color: TURQUOISE }} />
            <span className="text-sm font-semibold" style={{ color: "hsl(0, 0%, 30%)" }}>העברה בטוחה בכרטיס אשראי</span>
          </div>
        </div>
      </section>

      {/* ─── Section 4 – Suggested Amounts ─── */}
      <section className="w-full px-4 sm:px-8 md:px-16 lg:px-32 py-16 md:py-20">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center">
            <img src={logoMainHe} alt="משעול החיים - נותנים כבוד לחיים" className="h-48 sm:h-56 mx-auto mb-8" />
            <h2 className="text-2xl sm:text-3xl font-bold" style={{ color: "hsl(0, 0%, 20%)" }}>
              כל סכום עושה הבדל — בחרו את הסכום המתאים לכם
            </h2>
            <p className="mt-3 text-sm font-medium" style={{ color: GOLD }}>או בחרו סכום מוצע</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { amount: 180, label: "₪ 180", desc: "מאפשר ליווי אנושי למשפחה ברגעים קשים", tag: "הנפוצה ביותר" },
              { amount: 360, label: "₪ 360", desc: "מסייע בביקור וליווי משפחתי" },
              { amount: 1000, label: "₪ 1,000", desc: "מסייע בהגשמת משאלה לחולה הנוטה למות" },
              { amount: 0, label: "סכום אחר", desc: "בחרו את הסכום המתאים לכם" },
            ].map((item) => (
              <button
                key={item.amount}
                onClick={() => setSelectedAmount(item.amount)}
                className={`relative rounded-2xl border-2 p-5 text-center transition-all hover:shadow-md ${
                  selectedAmount === item.amount
                    ? "shadow-md"
                    : "border-border/40 bg-white"
                }`}
                style={selectedAmount === item.amount ? {
                  borderColor: GOLD_BORDER,
                  backgroundColor: GOLD_LIGHT,
                } : undefined}
              >
                {item.tag && (
                  <span
                    className="absolute -top-3 right-1/2 translate-x-1/2 text-[10px] px-3 py-0.5 rounded-full font-semibold"
                    style={{ backgroundColor: GOLD_LIGHT, color: GOLD, border: `1px solid ${GOLD_BORDER}` }}
                  >
                    {item.tag}
                  </span>
                )}
                <p className="text-xl font-bold mt-1" style={{ color: "hsl(0, 0%, 20%)" }}>{item.label}</p>
                <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{item.desc}</p>
              </button>
            ))}
          </div>

          <div className="text-center">
            <a href="https://secured.israelgives.org/pay/makedonation?MakeDonation=1&AmutaGovId=580767721&currency=1&freq=1" target="_blank" rel="noopener noreferrer">
              <Button
                className="px-12 py-6 text-lg rounded-xl text-white shadow-lg hover:shadow-xl transition-all"
                style={{ backgroundColor: GOLD, borderColor: GOLD }}
              >
                לתרומה
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* ─── Section 5 – Impact: Behind every donation ─── */}
      <section className="w-full px-4 sm:px-8 md:px-16 lg:px-32 py-16 md:py-20" style={{ backgroundColor: "hsl(0, 0%, 97%)" }}>
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="text-center">
            <img src={logoMain} alt="משעול החיים" className="h-14 mx-auto mb-4" />
            <div className="inline-block rounded-xl px-6 py-3 border" style={{ borderColor: GOLD_BORDER, backgroundColor: GOLD_LIGHT }}>
              <p className="text-base font-bold" style={{ color: "hsl(0, 0%, 20%)" }}>
                מאחורי כל תרומה יש אדם, משפחה וסיפור חיים
              </p>
            </div>
          </div>

          {/* 3 Icon cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: <Heart className="h-8 w-8" />, title: "חמלה", color: "hsl(30, 90%, 60%)", bg: "hsl(30, 80%, 95%)" },
              { icon: <Users className="h-8 w-8" />, title: "נוכחות", color: TURQUOISE, bg: "hsl(175, 40%, 93%)" },
              { icon: <Plus className="h-8 w-8" />, title: "עזרה אמיתית", color: TURQUOISE, bg: "hsl(175, 40%, 93%)" },
            ].map((card, i) => (
              <Card key={i} className="border-0 shadow-sm rounded-2xl">
                <CardContent className="p-8 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto" style={{ backgroundColor: card.bg, color: card.color }}>
                    {card.icon}
                  </div>
                  <h3 className="text-lg font-bold" style={{ color: "hsl(0, 0%, 20%)" }}>{card.title}</h3>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* 3 Text description cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              "ליווי אנושי לחולים הנוטים למות ולבני משפחותיהם. כי מאחורי כל מיטה יש אדם שלם, עם סיפור, עם משפחה, עם חיים.",
              "תמיכה רגשית ומעשית למשפחות ברגעים הקשים ביותר. להיות שם, באמת, כשהמשפחה צריכה יד חמה ואוזן קשבת.",
              "סיוע למשפחות בהתמודדות עם התקופה המורכבת. כי כל תרומה הופכת לפעולה אמיתית שמשנה חיים של אנשים אמיתיים.",
            ].map((text, i) => (
              <Card key={i} className="border border-border/30 shadow-sm rounded-2xl">
                <CardContent className="p-6">
                  <p className="text-sm leading-relaxed text-muted-foreground text-center">{text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Section 6 – Moments of compassion ─── */}
      <section className="w-full px-4 sm:px-8 md:px-16 lg:px-32 py-16 md:py-20 bg-white">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <img src={logoMain} alt="משעול החיים" className="h-14 mx-auto" />
          <h2 className="text-2xl sm:text-3xl font-bold" style={{ color: "hsl(0, 0%, 20%)" }}>
            רגעים של חמלה ונוכחות
          </h2>
          <p className="text-base text-muted-foreground">בזכותכם אף משפחה לא נשארת לבד</p>
        </div>
      </section>

      {/* ─── Section 7 – Video for donors ─── */}
      <section className="w-full px-4 sm:px-8 md:px-16 lg:px-32 py-8 md:py-12 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="aspect-video rounded-3xl border border-border/30 shadow-sm bg-muted/30 flex items-center justify-center overflow-hidden">
            <p className="text-muted-foreground text-sm">סרטון עבור התורמים יתווסף כאן בקרוב</p>
          </div>
        </div>
      </section>

      {/* ─── Section 8 – Trust badges ─── */}
      <section className="w-full px-4 sm:px-8 md:px-16 lg:px-32 py-16 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: <Building2 className="h-7 w-7" />, title: "עמותה רשומה" },
              { icon: <CheckCircle2 className="h-7 w-7" />, title: "ניהול תקין" },
              { icon: <FileText className="h-7 w-7" />, title: "סעיף 46א׳" },
              { icon: <Lock className="h-7 w-7" />, title: "תרומה מאובטחת" },
            ].map((badge, i) => (
              <div key={i} className="text-center space-y-3 p-4">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto" style={{ backgroundColor: GOLD_LIGHT, color: GOLD, border: `1px solid ${GOLD_BORDER}` }}>
                  {badge.icon}
                </div>
                <p className="text-sm font-semibold" style={{ color: "hsl(0, 0%, 20%)" }}>{badge.title}</p>
              </div>
            ))}
          </div>

          <Card className="border border-border/30 rounded-2xl">
            <CardContent className="p-6 text-center space-y-3">
              <p className="text-sm leading-relaxed text-muted-foreground">
                עמותת משעול החיים היא עמותה רשומה, בעלת אישור ניהול תקין ואישור זיכוי מס לפי סעיף 46א׳
              </p>
              <p className="text-sm text-muted-foreground">
                התרומה שלכם מועברת בצורה מאובטחת ומוכרת לצרכי מס בהתאם לדין
              </p>
            </CardContent>
          </Card>

          <div className="text-center">
            <img src={logoMain} alt="משעול החיים" className="h-28 mx-auto" />
          </div>
        </div>
      </section>

      {/* ─── Section 9 – Footer info ─── */}
      <section className="w-full px-4 sm:px-8 md:px-16 lg:px-32 py-12 border-t border-border/20" style={{ backgroundColor: "hsl(0, 0%, 98%)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm text-muted-foreground">
            {/* Column 1 - About */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <img src={logoMain} alt="משעול החיים" className="h-10" />
                <div>
                  <p className="font-bold text-sm" style={{ color: "hsl(0, 0%, 20%)" }}>עמותת משעול החיים</p>
                  <p className="text-xs">Walk of Life Foundation</p>
                </div>
              </div>
              <p className="text-xs leading-relaxed">נותנים כבוד לחיים</p>
              <p className="text-xs leading-relaxed">
                עמותת משעול החיים מלווה חולים הנוטים למות ואת בני משפחותיהם בדרך של חמלה, נוכחות ותקווה
              </p>
            </div>

            {/* Column 2 - Contact */}
            <div className="space-y-2">
              <p className="font-bold text-sm" style={{ color: "hsl(0, 0%, 20%)" }}>צרו קשר</p>
              <p>051-558-5368</p>
              <p>office@wol.org.il</p>
              <p>donations@wol.org.il</p>
              <p>דרך הבשמים 5, גני תקווה</p>
              <a href="https://wol.org.il" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1" style={{ color: TURQUOISE }}>
                wol.org.il <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            {/* Column 3 - Trust */}
            <div className="space-y-2">
              <p className="font-bold text-sm" style={{ color: "hsl(0, 0%, 20%)" }}>אמינות ושקיפות</p>
              <p className="flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" style={{ color: TURQUOISE }} /> עמותה רשומה ע.ר. 580767721</p>
              <p className="flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" style={{ color: TURQUOISE }} /> אישור ניהול תקין</p>
              <p className="flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" style={{ color: TURQUOISE }} /> אישור זיכוי מס לפי סעיף 46א׳</p>
              <p className="flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" style={{ color: TURQUOISE }} /> תרומות מאובטחות ומוכרות לצרכי מס</p>
              <a href="https://www.guidestar.org.il/organization/580767721" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs" style={{ color: TURQUOISE }}>
                <ExternalLink className="h-3 w-3" /> צפו בנו ב-Guidestar
              </a>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-border/20 flex flex-wrap justify-between text-xs text-muted-foreground">
            <p>כל הזכויות שמורות לעמותת משעול החיים © 2026</p>
            <p>ע.ר. 580767721</p>
            <p>מאחורי כל תרומה יש אדם, משפחה וסיפור חיים</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DonateHe;
