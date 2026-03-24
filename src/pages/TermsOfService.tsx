import { useLanguage } from "@/contexts/LanguageContext";

const TermsOfService = () => {
  const { language } = useLanguage();
  const isRTL = language === 'he' || language === 'ru';

  return (
    <div className={`min-h-screen bg-gradient-to-b from-background to-secondary/20 ${isRTL ? 'rtl' : 'ltr'}`}>
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8 text-primary">
          {language === 'he' ? 'תנאי שימוש' : language === 'ru' ? 'Условия использования' : 'Terms of Service'}
        </h1>
        
        <div className="bg-card rounded-lg shadow-lg p-8 space-y-6">
          {language === 'he' ? (
            <>
              <section>
                <h2 className="text-2xl font-semibold mb-4 text-primary">1. קבלת התנאים</h2>
                <p className="text-muted-foreground leading-relaxed">
                  בעצם הגישה לאתר זה ורכישת מוצרים, אתה מאשר שקראת והבנת את תנאי השימוש הבאים ומסכים להיות מחויב להם. אם אינך מסכים לתנאים אלה, אנא אל תשתמש באתר.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-primary">2. שימוש באתר</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  עמותת משעול החיים מספקת אתר זה כשירות למטרות צדקה וקהילתיות. אתה מסכים להשתמש באתר רק למטרות חוקיות ובדרך שאינה פוגעת בזכויות של צדדים שלישיים.
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground mr-6">
                  <li>אין לפרסם או להעביר תוכן פוגעני, מעליב או בלתי חוקי</li>
                  <li>אין להפריע לפעולה התקינה של האתר</li>
                  <li>אין להתחזות לאדם או ארגון אחר</li>
                  <li>אין לאסוף מידע על משתמשים אחרים ללא רשות</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-primary">3. מוצרים ומחירים</h2>
                <p className="text-muted-foreground leading-relaxed">
                  כל המחירים באתר כוללים מע"מ. אנו שומרים את הזכות לשנות מחירים ללא הודעה מוקדמת. במקרה של שגיאה במחיר, נודיע לך ונאפשר לך לבטל את ההזמנה או להמשיך במחיר המעודכן.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-primary">4. תשלום</h2>
                <p className="text-muted-foreground leading-relaxed">
                  אנו מקבלים תשלום בכרטיסי אשראי מובילים ובאמצעי תשלום מאובטחים אחרים. כל התשלומים מעובדים באמצעות מערכת הצפנה מאובטחת (SSL). אתה מתחייב שיש לך סמכות לשימוש באמצעי התשלום שבחרת.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-primary">5. משלוח והחזרות</h2>
                <p className="text-muted-foreground leading-relaxed">
                  פרטי מדיניות המשלוח וההחזרות מפורטים במלואם בעמוד מדיניות המשלוחים וההחזרות. אנא קרא דף זה בעיון לפני ביצוע רכישה.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-primary">6. קניין רוחני</h2>
                <p className="text-muted-foreground leading-relaxed">
                  כל התכנים באתר זה, כולל טקסטים, תמונות, סמלים ועיצוב, הם רכושה של עמותת משעול החיים ומוגנים בזכויות יוצרים. אין להעתיק, להפיץ או להשתמש בתכנים אלה ללא אישור בכתב.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-primary">7. הגבלת אחריות</h2>
                <p className="text-muted-foreground leading-relaxed">
                  עמותת משעול החיים לא תישא באחריות לכל נזק ישיר, עקיף, מקרי או תוצאתי הנובע משימוש באתר או מרכישת מוצרים. אנו עושים כל מאמץ לספק מידע מדויק ועדכני, אך לא מתחייבים שהמידע יהיה תמיד שלם ונכון.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-primary">8. שינויים בתנאי השימוש</h2>
                <p className="text-muted-foreground leading-relaxed">
                  אנו שומרים את הזכות לעדכן תנאי שימוש אלה בכל עת. שינויים יכנסו לתוקף מיד עם פרסומם באתר. המשך השימוש באתר לאחר שינויים מהווה הסכמה לתנאים המעודכנים.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-primary">9. צור קשר</h2>
                <p className="text-muted-foreground leading-relaxed">
                  לכל שאלה בנוגע לתנאי השימוש, ניתן ליצור קשר עם העמותה:
                </p>
                <div className="mt-4 space-y-2 text-muted-foreground">
                  <p>עמותת משעול החיים</p>
                  <p>דוא"ל: info@walkoflife.org.il</p>
                  <p>טלפון: 03-1234567</p>
                </div>
              </section>

              <section className="mt-8 pt-6 border-t border-border">
                <p className="text-sm text-muted-foreground">
                  תנאי שימוש אלה עודכנו לאחרונה בתאריך: {new Date().toLocaleDateString('he-IL')}
                </p>
              </section>
            </>
          ) : (
            <>
              <section>
                <h2 className="text-2xl font-semibold mb-4 text-primary">1. Acceptance of Terms</h2>
                <p className="text-muted-foreground leading-relaxed">
                  By accessing this website and purchasing products, you confirm that you have read, understood, and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the website.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-primary">2. Use of Website</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Walk of Life Foundation provides this website as a service for charitable and community purposes. You agree to use the website only for lawful purposes and in a manner that does not infringe the rights of third parties.
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-6">
                  <li>Do not post or transmit offensive, abusive, or illegal content</li>
                  <li>Do not interfere with the proper functioning of the website</li>
                  <li>Do not impersonate another person or organization</li>
                  <li>Do not collect information about other users without permission</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-primary">3. Products and Pricing</h2>
                <p className="text-muted-foreground leading-relaxed">
                  All prices on the website include VAT. We reserve the right to change prices without prior notice. In case of a pricing error, we will notify you and allow you to cancel the order or proceed with the updated price.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-primary">4. Payment</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We accept payment by major credit cards and other secure payment methods. All payments are processed through a secure encryption system (SSL). You warrant that you have the authority to use the payment method you have chosen.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-primary">5. Shipping and Returns</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Details of our shipping and returns policy are fully outlined on the Shipping and Returns Policy page. Please read this page carefully before making a purchase.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-primary">6. Intellectual Property</h2>
                <p className="text-muted-foreground leading-relaxed">
                  All content on this website, including text, images, logos, and design, is the property of Walk of Life Foundation and protected by copyright. Do not copy, distribute, or use this content without written permission.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-primary">7. Limitation of Liability</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Walk of Life Foundation shall not be liable for any direct, indirect, incidental, or consequential damages arising from use of the website or purchase of products. We make every effort to provide accurate and up-to-date information, but do not warrant that the information will always be complete and accurate.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-primary">8. Changes to Terms of Service</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We reserve the right to update these Terms of Service at any time. Changes will take effect immediately upon posting on the website. Continued use of the website after changes constitutes acceptance of the updated terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-primary">9. Contact</h2>
                <p className="text-muted-foreground leading-relaxed">
                  For any questions regarding these Terms of Service, please contact the foundation:
                </p>
                <div className="mt-4 space-y-2 text-muted-foreground">
                  <p>Walk of Life Foundation</p>
                  <p>Email: info@walkoflife.org.il</p>
                  <p>Phone: 03-1234567</p>
                </div>
              </section>

              <section className="mt-8 pt-6 border-t border-border">
                <p className="text-sm text-muted-foreground">
                  These Terms of Service were last updated on: {new Date().toLocaleDateString('en-US')}
                </p>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
