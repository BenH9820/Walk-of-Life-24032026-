import { useLanguage } from "@/contexts/LanguageContext";
import { Package, Truck, RefreshCw, Shield } from "lucide-react";

const ShippingPolicy = () => {
  const { language } = useLanguage();
  const isRTL = language === 'he' || language === 'ru';

  return (
    <div className={`min-h-screen bg-gradient-to-b from-background to-secondary/20 ${isRTL ? 'rtl' : 'ltr'}`}>
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8 text-primary">
          {language === 'he' ? 'מדיניות משלוחים והחזרות' : language === 'ru' ? 'Политика доставки и возврата' : 'Shipping & Returns Policy'}
        </h1>
        
        <div className="grid gap-6 mb-12">
          <div className="bg-card rounded-lg shadow-lg p-6 flex items-start gap-4">
            <Truck className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-lg mb-2">
                {language === 'he' ? 'משלוח חינם' : 'Free Shipping'}
              </h3>
              <p className="text-muted-foreground">
                {language === 'he' 
                  ? 'משלוח חינם לכל רחבי הארץ בהזמנות מעל ₪200'
                  : 'Free shipping nationwide on orders over ₪200'}
              </p>
            </div>
          </div>

          <div className="bg-card rounded-lg shadow-lg p-6 flex items-start gap-4">
            <Package className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-lg mb-2">
                {language === 'he' ? 'זמן אספקה' : 'Delivery Time'}
              </h3>
              <p className="text-muted-foreground">
                {language === 'he' 
                  ? '3-7 ימי עסקים ממועד אישור ההזמנה'
                  : '3-7 business days from order confirmation'}
              </p>
            </div>
          </div>

          <div className="bg-card rounded-lg shadow-lg p-6 flex items-start gap-4">
            <RefreshCw className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-lg mb-2">
                {language === 'he' ? 'החזרות והחלפות' : 'Returns & Exchanges'}
              </h3>
              <p className="text-muted-foreground">
                {language === 'he' 
                  ? '14 ימים להחזרה או החלפה במוצרים שלא נפתחו'
                  : '14 days for returns or exchanges on unopened items'}
              </p>
            </div>
          </div>

          <div className="bg-card rounded-lg shadow-lg p-6 flex items-start gap-4">
            <Shield className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-lg mb-2">
                {language === 'he' ? 'אריזה מאובטחת' : 'Secure Packaging'}
              </h3>
              <p className="text-muted-foreground">
                {language === 'he' 
                  ? 'כל המוצרים נארזים בקפידה להגנה מקסימלית'
                  : 'All products are carefully packaged for maximum protection'}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-lg shadow-lg p-8 space-y-6">
          {language === 'he' ? (
            <>
              <section>
                <h2 className="text-2xl font-semibold mb-4 text-primary">אזורי משלוח</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  אנו מספקים משלוחים לכל רחבי ישראל:
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground mr-6">
                  <li>אזור המרכז - 3-5 ימי עסקים</li>
                  <li>אזור הצפון והדרום - 4-7 ימי עסקים</li>
                  <li>יישובים מרוחקים - עד 10 ימי עסקים</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-primary">מחירי משלוח</h2>
                <div className="space-y-3 text-muted-foreground">
                  <div className="flex justify-between items-center p-3 bg-secondary/10 rounded">
                    <span>הזמנות מעל ₪200</span>
                    <span className="font-semibold text-primary">חינם</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-secondary/10 rounded">
                    <span>הזמנות עד ₪200</span>
                    <span className="font-semibold">₪30</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-secondary/10 rounded">
                    <span>משלוח אקספרס (1-2 ימים)</span>
                    <span className="font-semibold">₪50</span>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-primary">מעקב אחר משלוח</h2>
                <p className="text-muted-foreground leading-relaxed">
                  לאחר שליחת ההזמנה, תקבל מייל עם מספר מעקב שיאפשר לך לעקוב אחר מיקום החבילה בזמן אמת. המשלוח מתבצע באמצעות חברות שליחויות מובילות בישראל.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-primary">מדיניות החזרות</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  אנו מבינים שלפעמים מוצר לא מתאים. לכן, אנו מאפשרים החזרה עד 14 ימים מיום קבלת המוצר, בתנאים הבאים:
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground mr-6">
                  <li>המוצר לא נפתח ונמצא במצבו המקורי</li>
                  <li>האריזה המקורית שלמה וללא נזק</li>
                  <li>יש בידך את קבלת הרכישה</li>
                  <li>מוצרים מותאמים אישית אינם ניתנים להחזרה</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-primary">תהליך ההחזרה</h2>
                <ol className="list-decimal list-inside space-y-3 text-muted-foreground mr-6">
                  <li>צור קשר עם שירות הלקוחות שלנו בדוא"ל או בטלפון</li>
                  <li>קבל אישור להחזרה ומספר החזרה ייחודי</li>
                  <li>ארוז את המוצר בצורה מאובטחת עם האריזה המקורית</li>
                  <li>שלח את המוצר לכתובת שתימסר לך</li>
                  <li>לאחר קבלת המוצר ובדיקתו, נזכה את חשבונך תוך 7-14 ימי עסקים</li>
                </ol>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-primary">מדיניות החלפות</h2>
                <p className="text-muted-foreground leading-relaxed">
                  במקרה של מוצר פגום או שגוי, נחליף לך את המוצר ללא עלות נוספת. החלפות מתבצעות תוך 7 ימי עסקים מיום קבלת המוצר המוחזר. עלות המשלוח של המוצר המוחלף תהיה על חשבוננו.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-primary">החזר כספי</h2>
                <p className="text-muted-foreground leading-relaxed">
                  החזרי כסף יבוצעו לאמצעי התשלום המקורי תוך 7-14 ימי עסקים מיום אישור ההחזרה. עלות המשלוח המקורית לא תוחזר, אלא במקרה של מוצר פגום או שגוי משלוחנו.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-primary">צור קשר</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  לכל שאלה בנוגע למשלוחים או החזרות:
                </p>
                <div className="space-y-2 text-muted-foreground">
                  <p>דוא"ל: orders@walkoflife.org.il</p>
                  <p>טלפון: 03-1234567</p>
                  <p>שעות פעילות: ראשון-חמישי 9:00-17:00</p>
                </div>
              </section>
            </>
          ) : (
            <>
              <section>
                <h2 className="text-2xl font-semibold mb-4 text-primary">Shipping Zones</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We provide shipping throughout Israel:
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-6">
                  <li>Central area - 3-5 business days</li>
                  <li>North and South areas - 4-7 business days</li>
                  <li>Remote settlements - up to 10 business days</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-primary">Shipping Costs</h2>
                <div className="space-y-3 text-muted-foreground">
                  <div className="flex justify-between items-center p-3 bg-secondary/10 rounded">
                    <span>Orders over ₪200</span>
                    <span className="font-semibold text-primary">Free</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-secondary/10 rounded">
                    <span>Orders up to ₪200</span>
                    <span className="font-semibold">₪30</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-secondary/10 rounded">
                    <span>Express shipping (1-2 days)</span>
                    <span className="font-semibold">₪50</span>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-primary">Tracking Shipments</h2>
                <p className="text-muted-foreground leading-relaxed">
                  After your order is shipped, you will receive an email with a tracking number that allows you to track your package in real-time. Shipping is carried out by leading courier companies in Israel.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-primary">Returns Policy</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We understand that sometimes a product doesn't fit. Therefore, we allow returns up to 14 days from receipt of the product, under the following conditions:
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-6">
                  <li>The product has not been opened and is in its original condition</li>
                  <li>The original packaging is intact and undamaged</li>
                  <li>You have the purchase receipt</li>
                  <li>Customized products cannot be returned</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-primary">Return Process</h2>
                <ol className="list-decimal list-inside space-y-3 text-muted-foreground ml-6">
                  <li>Contact our customer service by email or phone</li>
                  <li>Receive return authorization and a unique return number</li>
                  <li>Pack the product securely with the original packaging</li>
                  <li>Send the product to the address provided</li>
                  <li>After receiving and inspecting the product, we will credit your account within 7-14 business days</li>
                </ol>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-primary">Exchange Policy</h2>
                <p className="text-muted-foreground leading-relaxed">
                  In case of a defective or incorrect product, we will replace it at no additional cost. Exchanges are processed within 7 business days from receipt of the returned product. Shipping costs for the exchanged product will be on us.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-primary">Refunds</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Refunds will be made to the original payment method within 7-14 business days from approval of the return. The original shipping cost will not be refunded, except in case of a defective or incorrect product from our shipment.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-primary">Contact</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  For any questions regarding shipping or returns:
                </p>
                <div className="space-y-2 text-muted-foreground">
                  <p>Email: orders@walkoflife.org.il</p>
                  <p>Phone: 03-1234567</p>
                  <p>Hours: Sunday-Thursday 9:00-17:00</p>
                </div>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShippingPolicy;
