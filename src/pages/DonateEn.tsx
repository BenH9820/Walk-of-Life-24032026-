import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Home, BookOpen, Shield, ExternalLink, ChevronDown, CreditCard, Building2, Globe, FileText, Phone, Mail, HelpCircle, CheckCircle2, ArrowRight, Receipt, RefreshCw, HandHeart, MessageCircle } from "lucide-react";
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
import pefLogo from "@/assets/pef-logo.png";
import benevityLogo from "@/assets/benevity-logo.png";
import leumiLogo from "@/assets/leumi-logo.png";

const TURQUOISE = "hsl(175, 100%, 32%)";

const DonateEn = () => {
  const scrollToDonate = () => {
    const el = document.getElementById("donate-israel-en");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div dir="ltr" className="min-h-screen bg-white font-sans">
      {/* Section 1 – Hero */}
      <section className="w-full px-4 sm:px-8 md:px-16 lg:px-32 py-16 md:py-24 text-center">
        <div className="max-w-3xl mx-auto space-y-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight" style={{ color: "hsl(0, 0%, 20%)" }}>
            Together, we hold families when life is at its most fragile
          </h1>

          <p className="text-lg sm:text-xl leading-relaxed text-muted-foreground">
            Walk of Life Foundation provides non-medical support and companionship to terminally ill patients
            and their families in Israel — emotionally, practically and digitally — so that no one walks this path alone.
          </p>

          <p className="text-base leading-relaxed text-muted-foreground/80">
            Part of our heart is also dedicated to the families of Israel's security forces, who carry the weight
            and worry together. Your donation helps us be there for them — quietly, consistently, without headlines.
          </p>

          <p className="text-lg font-medium" style={{ color: TURQUOISE }}>
            You're not just giving money. You're giving time, breath, and a moment of grace to an entire family.
          </p>

          <Button
            onClick={scrollToDonate}
            className="text-lg px-10 py-6 rounded-xl text-white shadow-lg hover:shadow-xl transition-all"
            style={{ backgroundColor: TURQUOISE }}
          >
            I want to donate
            <ChevronDown className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Section 2 – How your donation helps */}
      <section className="w-full px-4 sm:px-8 md:px-16 lg:px-32 py-16 md:py-20" style={{ backgroundColor: "hsl(0, 0%, 97%)" }}>
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="text-center space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold" style={{ color: "hsl(0, 0%, 20%)" }}>
              What your donation makes possible
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground max-w-2xl mx-auto">
              Every donation becomes real support for real people in their hardest moments.
              Behind every amount there is goodwill — and a family that feels less alone:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <Heart className="h-8 w-8" style={{ color: TURQUOISE }} />,
                title: "Emotional & spiritual support",
                text: "Listening, conversation, guidance and presence for patients and families facing end of life — with full respect for their pace and beliefs.",
              },
              {
                icon: <Home className="h-8 w-8" style={{ color: TURQUOISE }} />,
                title: "Practical help at home",
                text: "Coordinating volunteers, navigating bureaucracy, and assisting with daily matters large and small — so families can spend more time together and less time on paperwork.",
              },
              {
                icon: <BookOpen className="h-8 w-8" style={{ color: TURQUOISE }} />,
                title: "Legacy, memory & final shared moments",
                text: "Helping capture life stories, messages and content that endure for generations, and creating moments of grace — a meeting, a small trip, a last dream — so families remember light within the hardship.",
              },
              {
                icon: <Shield className="h-8 w-8" style={{ color: TURQUOISE }} />,
                title: "Supporting security forces' families",
                text: "Additional accompaniment for families facing both illness and Israel's security reality — with deep gratitude for their service and the price they bear.",
              },
            ].map((card, i) => (
              <Card key={i} className="border-0 shadow-sm bg-white">
                <CardContent className="p-6 space-y-4">
                  <div className="flex justify-center">{card.icon}</div>
                  <h3 className="text-lg font-semibold text-center" style={{ color: "hsl(0, 0%, 20%)" }}>
                    {card.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground text-center">{card.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3 – Donate from Israel */}
      <section id="donate-israel-en" className="w-full px-4 sm:px-8 md:px-16 lg:px-32 py-16 md:py-20 bg-white">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="text-center space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold" style={{ color: "hsl(0, 0%, 20%)" }}>
              Donate from Israel
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground max-w-2xl mx-auto">
              You can donate easily from your phone or computer, whichever is most convenient for you. All donation methods are secure and transparent. Donations made by Israeli donors are tax-deductible under Section 46A of the Israeli Income Tax Ordinance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <Card className="border border-border/50 shadow-sm">
              <CardContent className="p-6 space-y-4">
                <div className="flex flex-col items-center text-center space-y-3">
                  <img src={leumiLogo} alt="Bank Leumi" className="h-16 object-contain" />
                  <p className="text-sm font-medium" style={{ color: "hsl(0, 0%, 30%)" }}>BANK LEUMI LEISRAEL</p>
                  <h3 className="text-lg font-semibold" style={{ color: "hsl(0, 0%, 20%)" }}>
                    Bank Transfer — Israel
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  If you prefer to transfer directly to the foundation's bank account:
                </p>
                <div className="rounded-lg p-4 space-y-1 text-sm" style={{ backgroundColor: "hsl(0, 0%, 97%)", border: "1px solid hsl(0, 0%, 90%)" }}>
                  <p><strong>Bank:</strong> Bank Leumi LeIsrael B.M.</p>
                  <p><strong>Branch:</strong> 865</p>
                  <p><strong>Account:</strong> 1471731</p>
                  <p><strong>IBAN:</strong> IL910108650000001471431</p>
                  <p><strong>SWIFT:</strong> LUMIILIT865</p>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Please email your transfer confirmation to{" "}
                  <a href="mailto:office@wol.org.il" className="underline" style={{ color: TURQUOISE }}>office@wol.org.il</a>
                  {" "}so we can confirm receipt and issue a tax certificate.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-border/40 shadow-sm rounded-2xl overflow-hidden">
              <CardContent className="p-6 space-y-4">
                <div className="flex flex-col items-center text-center space-y-3">
                  <img src={israelGivesLogo} alt="IsraelGives" className="h-10 object-contain" />
                  <div>
                    <h3 className="text-xl font-bold" style={{ color: "hsl(0, 0%, 20%)" }}>IsraelGives</h3>
                    <p className="text-sm text-muted-foreground mt-1">Donate via the international donation platform IsraelGives</p>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <img src={visaLogo} alt="Visa" className="h-7 object-contain" />
                    <img src={mastercardLogo} alt="Mastercard" className="h-7 object-contain" />
                    <img src={dinersLogo} alt="Diners" className="h-7 object-contain" />
                    <img src={amexLogo} alt="American Express" className="h-7 object-contain" />
                    <img src={applePayLogo} alt="Apple Pay" className="h-7 object-contain" />
                    <img src={bitLogo} alt="Bit" className="h-7 object-contain rounded" />
                    <img src={paypalLogo} alt="PayPal" className="h-7 object-contain" />
                    <img src={touristCardLogo} alt="Tourist Cards" className="h-7 object-contain" />
                  </div>
                </div>

                <div className="text-xs text-muted-foreground space-y-2">
                  <p className="font-semibold" style={{ color: "hsl(0, 0%, 30%)" }}>Tax-deductible receipts available via IsraelGives:</p>
                  <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px]">
                    <span>🇮🇱 Israel (46a)</span>
                    <span>🇺🇸 USA (501)</span>
                    <span>🇨🇦 Canada</span>
                    <span>🇬🇧 United Kingdom</span>
                    <span>🇦🇺 Australia</span>
                    <span>🇨🇭 Switzerland</span>
                    <span>🇪🇺 European Union</span>
                    <span>🇸🇬 Singapore</span>
                    <span>🇭🇰 Hong Kong</span>
                    <span>🇳🇱 Netherlands</span>
                    <span>🇫🇷 France</span>
                    <span>🇩🇪 Germany</span>
                  </div>
                </div>

                <a href="https://secured.israelgives.org/pay/makedonation?MakeDonation=1&AmutaGovId=580767721&currency=1&freq=1" target="_blank" rel="noopener noreferrer">
                  <Button className="w-full text-white rounded-xl" style={{ backgroundColor: TURQUOISE }}>
                    Donate via IsraelGives
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </a>
              </CardContent>
            </Card>

            <Card className="border border-border/40 shadow-sm rounded-2xl overflow-hidden">
              <CardContent className="p-6 space-y-4">
                <div className="flex flex-col items-center text-center space-y-3">
                  <img src={jgiveLogo} alt="JGive" className="h-10 object-contain" />
                  <h3 className="text-lg font-semibold" style={{ color: "hsl(0, 0%, 20%)" }}>
                    Donate via JGive in Israel
                  </h3>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <img src={visaLogo} alt="Visa" className="h-7 object-contain" />
                    <img src={mastercardLogo} alt="Mastercard" className="h-7 object-contain" />
                    <img src={amexLogo} alt="American Express" className="h-7 object-contain" />
                    <img src={paypalLogo} alt="PayPal" className="h-7 object-contain" />
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  For donors in Israel who prefer JGive — with full tracking and management of your donations in one place.
                </p>
                <div className="text-xs text-muted-foreground space-y-1">
                  <p className="font-semibold" style={{ color: "hsl(0, 0%, 30%)" }}>Tax-deductible receipts available in:</p>
                  <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px]">
                    <span>🇮🇱 Tax Deductible 46א' in Israel</span>
                    <span>🇺🇸 501(c) in the US</span>
                  </div>
                </div>
                <a href="https://www.jgive.com/new/en/ils/donation-targets/159487" target="_blank" rel="noopener noreferrer" className="block w-full">
                  <Button className="w-full text-white rounded-xl py-5 text-base" style={{ backgroundColor: "hsl(175, 100%, 32%)" }}>
                    Donate via JGive (Israel)
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Section 4 – Donate from abroad */}
      <section className="w-full px-4 sm:px-8 md:px-16 lg:px-32 py-16 md:py-20 bg-white">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="text-center space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold" style={{ color: "hsl(0, 0%, 20%)" }}>
              Donate from abroad
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground max-w-2xl mx-auto">
              If you live outside Israel, you can donate conveniently and tax-efficiently through our partners.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border border-border/40 shadow-sm rounded-2xl overflow-hidden">
              <CardContent className="p-6 space-y-4">
                <div className="flex flex-col items-center text-center space-y-3">
                  <img src={israelGivesLogo} alt="IsraelGives" className="h-10 object-contain" />
                  <div>
                    <h3 className="text-xl font-bold" style={{ color: "hsl(0, 0%, 20%)" }}>IsraelGives — International</h3>
                    <p className="text-sm text-muted-foreground mt-1">Secure credit card donation from outside Israel, in multiple currencies</p>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <img src={visaLogo} alt="Visa" className="h-7 object-contain" />
                    <img src={mastercardLogo} alt="Mastercard" className="h-7 object-contain" />
                    <img src={dinersLogo} alt="Diners" className="h-7 object-contain" />
                    <img src={amexLogo} alt="American Express" className="h-7 object-contain" />
                    <img src={applePayLogo} alt="Apple Pay" className="h-7 object-contain" />
                    <img src={paypalLogo} alt="PayPal" className="h-7 object-contain" />
                  </div>
                </div>

                <div className="text-xs text-muted-foreground space-y-2">
                  <p className="font-semibold" style={{ color: "hsl(0, 0%, 30%)" }}>Tax-deductible receipts available in:</p>
                  <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px]">
                    <span>🇮🇱 Israel (46a)</span>
                    <span>🇺🇸 USA (501(c)(3))</span>
                    <span>🇨🇦 Canada</span>
                    <span>🇬🇧 United Kingdom</span>
                    <span>🇦🇺 Australia</span>
                    <span>🇨🇭 Switzerland</span>
                    <span>🇪🇺 European Union</span>
                    <span>🇸🇬 Singapore</span>
                    <span>🇭🇰 Hong Kong</span>
                    <span>🇳🇱 Netherlands</span>
                    <span>🇫🇷 France</span>
                    <span>🇩🇪 Germany</span>
                  </div>
                </div>

                <a href="https://secured.israelgives.org/pay/makedonation?MakeDonation=1&AmutaGovId=580767721&currency=1&freq=1" target="_blank" rel="noopener noreferrer">
                  <Button className="w-full text-white rounded-xl" style={{ backgroundColor: TURQUOISE }}>
                    Donate from abroad via IsraelGives
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </a>
              </CardContent>
            </Card>

            <Card className="border border-border/40 shadow-sm rounded-2xl overflow-hidden">
              <CardContent className="p-6 space-y-4">
                <div className="flex flex-col items-center text-center space-y-3">
                  <img src={jgiveLogo} alt="JGive" className="h-10 object-contain" />
                  <h3 className="text-lg font-semibold" style={{ color: "hsl(0, 0%, 20%)" }}>
                    Donate via JGive
                  </h3>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <img src={visaLogo} alt="Visa" className="h-7 object-contain" />
                    <img src={mastercardLogo} alt="Mastercard" className="h-7 object-contain" />
                    <img src={amexLogo} alt="American Express" className="h-7 object-contain" />
                    <img src={paypalLogo} alt="PayPal" className="h-7 object-contain" />
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  For those who prefer the international JGive platform. Donations are tax-deductible in Israel (Section 46א') and in the U.S. through JGive Friends of Asor Fund USA Inc., a 501(c)(3) public charity. Donations may also be made by wire transfer according to the instructions for the relevant campaign or fund.
                </p>
                <div className="text-xs text-muted-foreground space-y-1">
                  <p className="font-semibold" style={{ color: "hsl(0, 0%, 30%)" }}>Tax-deductible receipts available in:</p>
                  <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px]">
                    <span>🇮🇱 Tax Deductible 46א' in Israel</span>
                    <span>🇺🇸 501(c)(3) in the US</span>
                  </div>
                </div>
                <a href="https://www.jgive.com/new/en/usd/donation-targets/159487" target="_blank" rel="noopener noreferrer">
                  <Button className="w-full text-white rounded-xl" style={{ backgroundColor: TURQUOISE }}>
                    Donate via JGive
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </a>
              </CardContent>
            </Card>

            <Card className="border border-border/50 shadow-sm">
              <CardContent className="p-6 space-y-4">
                <div className="flex flex-col items-center text-center space-y-3">
                  <img src={pefLogo} alt="PEF Israel Endowment Funds" className="h-24 object-contain" />
                  <h3 className="text-lg font-semibold" style={{ color: "hsl(0, 0%, 20%)" }}>
                    US donors — PEF Israel Endowment Funds
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  For US donors who prefer to give through PEF Israel Endowment Funds, Inc. (a US 501(c)(3) organization):
                </p>
                <ol className="text-sm leading-relaxed text-muted-foreground list-decimal list-inside space-y-1">
                  <li>Make a donation to PEF Israel Endowment Funds, Inc.</li>
                  <li>Include a letter: "For the benefit of Walk of Life Foundation (Amuta no. 580767721)".</li>
                  <li>
                    For full mailing and transfer details —{" "}
                    <a href="https://www.pfrg.org" target="_blank" rel="noopener noreferrer" className="underline" style={{ color: TURQUOISE }}>
                      click here
                    </a>.
                  </li>
                </ol>
                <a
                  href="https://www.pfrg.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium underline"
                  style={{ color: TURQUOISE }}
                >
                  PEF instructions for US donors
                  <ExternalLink className="h-4 w-4" />
                </a>
              </CardContent>
            </Card>

            <Card className="border border-border/50 shadow-sm">
              <CardContent className="p-6 space-y-4">
                <div className="flex flex-col items-center text-center space-y-3">
                  <img src={benevityLogo} alt="Benevity" className="h-20 object-contain" />
                  <h3 className="text-lg font-semibold" style={{ color: "hsl(0, 0%, 20%)" }}>
                    Donor-Advised Funds & Workplace Giving
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  If you have a Donor-Advised Fund (e.g. at Jewish Communal Fund, federation funds, or Fidelity, Schwab, Vanguard, Goldman Sachs and others), you can recommend a grant to Walk of Life Foundation (Amuta no. 580767721, Israel) through PEF, IsraelGives or JGive.
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  If your workplace uses platforms like Benevity, YourCause or others, search for "Walk of Life Foundation" or registration number 580767721 and select us as your charity. If you can't find us — contact your HR/CSR team or reach out to us and we'll make the connection.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Section 5 – Tax, transparency & trust */}
      <section className="w-full px-4 sm:px-8 md:px-16 lg:px-32 py-16 md:py-20" style={{ backgroundColor: "hsl(0, 0%, 97%)" }}>
        <div className="max-w-3xl mx-auto space-y-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold" style={{ color: "hsl(0, 0%, 20%)" }}>
            Transparency, trust & tax deductibility
          </h2>

          <div className="text-sm sm:text-base leading-relaxed text-muted-foreground space-y-4 text-left">
            <p>
              Walk of Life Foundation (R.A. 580767721) is a registered non-profit organization.
              The foundation holds a valid tax-deduction certificate from the Israel Tax Authority under Section 46a
              of the Income Tax Ordinance, as well as a "Proper Management" certificate from the Registrar of Non-Profits.
            </p>
            <p>
              Every donation from an Israeli donor — through any of the channels listed on this page — entitles the donor,
              subject to applicable law, to a tax credit under Section 46a. Both certificates are available for review
              on the foundation's transparency page.
            </p>
            <p>
              Donations from abroad via IsraelGives, JGive and PEF may be tax-deductible in the US and in countries
              such as Canada, the UK, Australia and others — subject to local law and each platform's policy.
              We recommend consulting a tax advisor in your country of residence.
            </p>
          </div>

          <Button
            variant="outline"
            className="mt-4 border-border"
            style={{ color: TURQUOISE }}
            onClick={() => window.open("/about", "_self")}
          >
            Transparency documents & certificates
            <ExternalLink className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </section>

      {/* Section – Donor Information — Visual */}
      <section className="w-full px-4 sm:px-8 md:px-16 lg:px-32 py-16 md:py-20" style={{ backgroundColor: "hsl(175, 40%, 97%)" }}>
        <div className="max-w-5xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-3">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-2" style={{ backgroundColor: TURQUOISE }}>
              <FileText className="h-7 w-7 text-white" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold" style={{ color: "hsl(0, 0%, 20%)" }}>
              Information for Donors
            </h2>
            <p className="text-base text-muted-foreground max-w-xl mx-auto">
              Everything you need to know — at a glance
            </p>
          </div>

          {/* Donation methods — visual cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: <Globe className="h-6 w-6" />,
                title: "IsraelGives",
                tags: ["🌍 Worldwide", "✓ Tax-deductible in 30+ countries"],
                desc: "International donations with tax receipts for US, Canada, UK & more",
                cta: "Donate via IsraelGives",
                link: "https://secured.israelgives.org/pay/makedonation?MakeDonation=1&AmutaGovId=580767721&currency=1&freq=1",
                logo: israelGivesLogo,
              },
              {
                icon: <Heart className="h-6 w-6" />,
                title: "JGive",
                tags: ["🌍 Worldwide", "✓ 501(c)(3)"],
                desc: "International donation through a US 501(c)(3) organization",
                cta: "Donate via JGive",
                link: "https://www.jgive.com/new/en/ils/donation-targets/159487",
                logo: jgiveLogo,
              },
              {
                icon: <Building2 className="h-6 w-6" />,
                title: "Bank Transfer",
                tags: ["🇮🇱 + 🌍", "✓ Section 46a"],
                desc: "Bank Leumi, Branch 865, Account 01471431",
                cta: "Full account details",
                link: "#bank-details-en",
                logo: leumiLogo,
              },
              {
                icon: <Shield className="h-6 w-6" />,
                title: "PEF",
                tags: ["🇺🇸 US only", "✓ 501(c)(3)"],
                desc: "Fully tax-exempt donations for US donors",
                cta: "Donate via PEF",
                link: "https://www.pfrimer-law.com/single-post/pefisrael",
                logo: pefLogo,
              },
              {
                icon: <Phone className="h-6 w-6" />,
                title: "Donate by Phone",
                tags: ["🇮🇱 Israel"],
                desc: "Call and donate easily: +972-51-558-5368",
                cta: "Call now",
                link: "tel:+972515585368",
                logo: null as string | null,
              },
            ].map((method, i) => (
              <Card key={i} className="border-0 shadow-md hover:shadow-lg transition-shadow bg-white rounded-2xl overflow-hidden group">
                <CardContent className="p-0">
                  <div className="p-5 space-y-4">
                    {method.logo ? (
                      <div className="flex items-center gap-3">
                        <img src={method.logo} alt={method.title} className="h-10 object-contain" />
                        <h3 className="font-bold text-base" style={{ color: "hsl(0, 0%, 20%)" }}>{method.title}</h3>
                      </div>
                    ) : (
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white flex-shrink-0" style={{ backgroundColor: TURQUOISE }}>
                          {method.icon}
                        </div>
                        <h3 className="font-bold text-base" style={{ color: "hsl(0, 0%, 20%)" }}>{method.title}</h3>
                      </div>
                    )}
                    <div className="flex flex-wrap gap-2">
                      {method.tags.map((tag, j) => (
                        <span key={j} className="text-xs px-2.5 py-1 rounded-full font-medium" style={{ backgroundColor: "hsl(175, 40%, 93%)", color: "hsl(175, 80%, 25%)" }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{method.desc}</p>
                  </div>
                  <a href={method.link} target={method.link.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="block">
                    <div className="px-5 py-3.5 flex items-center justify-center gap-2 font-semibold text-sm text-white transition-opacity group-hover:opacity-90" style={{ backgroundColor: TURQUOISE }}>
                      {method.cta}
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Quick info strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: <Receipt className="h-6 w-6" />, title: "Automatic receipt", desc: "Digital donations send a receipt straight to your email" },
              { icon: <RefreshCw className="h-6 w-6" />, title: "Recurring giving", desc: "Set up a monthly donation through any digital channel" },
              { icon: <HandHeart className="h-6 w-6" />, title: "In memory / honor", desc: "Note it in the form or contact us for a respectful dedication" },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "hsl(175, 40%, 93%)", color: TURQUOISE }}>
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-semibold text-sm" style={{ color: "hsl(0, 0%, 20%)" }}>{item.title}</h4>
                  <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* FAQ — Accordion-style with icons */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-center" style={{ color: "hsl(0, 0%, 20%)" }}>
              <HelpCircle className="inline h-5 w-5 mr-2" style={{ color: TURQUOISE }} />
              Frequently Asked Questions
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                { icon: <CheckCircle2 className="h-5 w-5 flex-shrink-0" />, q: "Is my donation tax-deductible?", a: "Yes — valid Section 46a certificate. International donors get tax receipts via IsraelGives / JGive / PEF." },
                { icon: <Receipt className="h-5 w-5 flex-shrink-0" />, q: "How do I get a receipt?", a: "Digital donations — automatically. Bank transfer — send confirmation to office@wol.org.il." },
                { icon: <RefreshCw className="h-5 w-5 flex-shrink-0" />, q: "Can I set up monthly giving?", a: "Yes — through IsraelGives and JGive you can easily set up recurring donations." },
                { icon: <Heart className="h-5 w-5 flex-shrink-0" />, q: "How is my donation used?", a: "Directly for patient & family support — emotional, practical, wish fulfillment, and community care." },
                { icon: <HandHeart className="h-5 w-5 flex-shrink-0" />, q: "Can I donate in someone's memory?", a: "Absolutely. Note it in the form or email office@wol.org.il." },
                { icon: <MessageCircle className="h-5 w-5 flex-shrink-0" />, q: "How can I contact you?", a: "Email: office@wol.org.il | Phone: +972-72-336-0028" },
              ].map((faq, i) => (
                <div key={i} className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm">
                  <div className="mt-0.5" style={{ color: TURQUOISE }}>{faq.icon}</div>
                  <div>
                    <h4 className="font-semibold text-sm" style={{ color: "hsl(0, 0%, 20%)" }}>{faq.q}</h4>
                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center pt-2">
            <a href="mailto:office@wol.org.il">
              <Button variant="outline" className="rounded-full px-8 py-5 text-base border-2 gap-2" style={{ borderColor: TURQUOISE, color: TURQUOISE }}>
                <Mail className="h-5 w-5" />
                Questions? Write to us
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Section 6 – Thank you */}
      <section className="w-full px-4 sm:px-8 md:px-16 lg:px-32 py-16 md:py-20 bg-white">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <div className="w-24 h-px mx-auto" style={{ backgroundColor: "hsl(0, 0%, 85%)" }} />
          <h2 className="text-2xl sm:text-3xl font-bold" style={{ color: "hsl(0, 0%, 20%)" }}>
            Thank you for walking this path with us
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
            Behind every donation there is a person, a family and a life story.
            <br />
            Thanks to you, we can stand beside families in Israel when life is at its most fragile — with presence, compassion and practical action.
            <br />
            Thank you for choosing to be part of Walk of Life.
          </p>
        </div>
      </section>
    </div>
  );
};

const DonationCard = ({
  title,
  text,
  buttonText,
  buttonLink,
  logoSrc,
  logoAlt,
}: {
  title: string;
  text: string;
  buttonText: string;
  buttonLink: string;
  logoSrc?: string;
  logoAlt?: string;
}) => (
  <Card className="border border-border/50 shadow-sm">
    <CardContent className="p-6 space-y-4 flex flex-col h-full">
      {logoSrc && (
        <div className="flex justify-center">
          <img src={logoSrc} alt={logoAlt || title} className="h-10 object-contain" />
        </div>
      )}
      <h3 className="text-lg font-semibold" style={{ color: "hsl(0, 0%, 20%)" }}>
        {title}
      </h3>
      <p className="text-sm leading-relaxed text-muted-foreground flex-1">{text}</p>
      <a href={buttonLink} target="_blank" rel="noopener noreferrer" className="block w-full">
        <Button
          className="w-full text-white rounded-xl py-5 text-base"
          style={{ backgroundColor: "hsl(175, 100%, 32%)" }}
        >
          {buttonText}
          <ExternalLink className="ml-2 h-4 w-4" />
        </Button>
      </a>
    </CardContent>
  </Card>
);

export default DonateEn;
