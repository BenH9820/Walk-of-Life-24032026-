import { useLanguage } from "@/contexts/LanguageContext";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const StoreFAQ = () => {
  const { language } = useLanguage();
  const isRTL = language === 'he' || language === 'ru';

  const faqItems = language === 'he' ? [
    {
      question: "איך אני יכול לבצע הזמנה?",
      answer: "לביצוע הזמנה, בחר את המוצר הרצוי, הוסף אותו לעגלה, לחץ על אייקון העגלה, ולחץ על 'מעבר לתשלום'. מלא את פרטי המשלוח והתשלום, ואשר את ההזמנה. תקבל אישור הזמנה במייל."
    },
    {
      question: "מה אמצעי התשלום שאתם מקבלים?",
      answer: "אנו מקבלים תשלום בכרטיסי אשראי מובילים (ויזה, מאסטרקארד, אמריקן אקספרס), PayPal, Bit, ואמצעי תשלום מאובטחים נוספים. כל התשלומים מעובדים באמצעות מערכת הצפנה מאובטחת."
    },
    {
      question: "כמה זמן לוקח המשלוח?",
      answer: "המשלוח לוקח 3-7 ימי עסקים ממועד אישור ההזמנה. לאזור המרכז המשלוח מהיר יותר (3-5 ימים), ולאזורים מרוחקים עד 10 ימי עסקים. ניתן גם לבחור במשלוח אקספרס של 1-2 ימים בעלות נוספת."
    },
    {
      question: "האם המשלוח חינם?",
      answer: "כן! משלוח חינם לכל רחבי הארץ בהזמנות מעל ₪200. בהזמנות מתחת לסכום זה, עלות המשלוח היא ₪30."
    },
    {
      question: "איך אני יכול לעקוב אחר ההזמנה שלי?",
      answer: "לאחר שליחת ההזמנה, תקבל מייל עם מספר מעקב. באמצעות מספר זה תוכל לעקוב אחר מיקום החבילה בזמן אמת באתר חברת השליחויות."
    },
    {
      question: "מה מדיניות ההחזרות שלכם?",
      answer: "ניתן להחזיר מוצרים עד 14 ימים מיום הקבלה, בתנאי שהמוצר לא נפתח ונמצא במצבו המקורי עם האריזה השלמה. מוצרים מותאמים אישית אינם ניתנים להחזרה."
    },
    {
      question: "איך אני מחזיר מוצר?",
      answer: "צור קשר עם שירות הלקוחות שלנו בדוא\"ל orders@walkoflife.org.il או בטלפון 03-1234567. תקבל אישור להחזרה ומספר החזרה ייחודי. ארוז את המוצר באריזה המקורית ושלח לכתובת שתימסר לך."
    },
    {
      question: "מתי אקבל החזר כספי?",
      answer: "לאחר קבלת המוצר המוחזר ובדיקתו, נזכה את חשבונך תוך 7-14 ימי עסקים. ההחזר יבוצע לאמצעי התשלום המקורי."
    },
    {
      question: "האם אפשר להחליף מוצר?",
      answer: "כן! במקרה של מוצר פגום או שגוי, נחליף לך את המוצר ללא עלות נוספת תוך 7 ימי עסקים. עלות המשלוח של המוצר המוחלף תהיה על חשבוננו."
    },
    {
      question: "איך עובדת ההתאמה האישית למוצרי הנצחה?",
      answer: "במוצרי הנצחה, תוכל להעלות קובץ תמונה/לוגו ולהוסיף כיתוב מותאם אישית בעמוד המוצר. לאחר ההזמנה, הצוות שלנו יתאם איתך את הפרטים הסופיים לפני הייצור. שים לב שמוצרים מותאמים אישית לוקחים זמן ייצור נוסף של 5-7 ימי עסקים."
    },
    {
      question: "האם יש מינימום הזמנה?",
      answer: "אין מינימום הזמנה. אך כדי ליהנות ממשלוח חינם, מומלץ להזמין מעל ₪200."
    },
    {
      question: "האם המחירים כוללים מע\"מ?",
      answer: "כן, כל המחירים באתר כוללים מע\"מ."
    },
    {
      question: "איך אני יוצר קשר עם שירות הלקוחות?",
      answer: "ניתן ליצור קשר עם שירות הלקוחות שלנו בדוא\"ל orders@walkoflife.org.il, בטלפון 03-1234567, או דרך עמוד יצירת הקשר באתר. שעות הפעילות: ראשון-חמישי 9:00-17:00."
    },
    {
      question: "האם האתר מאובטח?",
      answer: "כן! האתר מאובטח באמצעות תעודת SSL ומערכת הצפנה מתקדמת. כל פרטי התשלום שלך מוגנים ולא נשמרים בשרתים שלנו."
    },
    {
      question: "מה קורה אם המוצר שהזמנתי אזל מהמלאי?",
      answer: "במקרה שמוצר אזל מהמלאי לאחר ההזמנה, ניצור איתך קשר בהקדם האפשרי ונציע לך אלטרנטיבות או החזר כספי מלא."
    }
  ] : [
    {
      question: "How do I place an order?",
      answer: "To place an order, select the desired product, add it to cart, click on the cart icon, and click 'Checkout'. Fill in your shipping and payment details, and confirm the order. You will receive an order confirmation by email."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept payment by major credit cards (Visa, MasterCard, American Express), PayPal, Bit, and other secure payment methods. All payments are processed through a secure encryption system."
    },
    {
      question: "How long does shipping take?",
      answer: "Shipping takes 3-7 business days from order confirmation. The central area has faster shipping (3-5 days), and remote areas up to 10 business days. Express shipping of 1-2 days is also available for an additional cost."
    },
    {
      question: "Is shipping free?",
      answer: "Yes! Free shipping nationwide on orders over ₪200. On orders below this amount, shipping costs ₪30."
    },
    {
      question: "How can I track my order?",
      answer: "After your order is shipped, you will receive an email with a tracking number. With this number you can track your package in real-time on the courier company's website."
    },
    {
      question: "What is your returns policy?",
      answer: "Products can be returned up to 14 days from receipt, provided the product has not been opened and is in its original condition with complete packaging. Customized products cannot be returned."
    },
    {
      question: "How do I return a product?",
      answer: "Contact our customer service at orders@walkoflife.org.il or call 03-1234567. You will receive return authorization and a unique return number. Pack the product in the original packaging and send to the address provided."
    },
    {
      question: "When will I receive a refund?",
      answer: "After receiving and inspecting the returned product, we will credit your account within 7-14 business days. The refund will be made to the original payment method."
    },
    {
      question: "Can I exchange a product?",
      answer: "Yes! In case of a defective or incorrect product, we will replace it at no additional cost within 7 business days. Shipping costs for the exchanged product will be on us."
    },
    {
      question: "How does customization work for memorial products?",
      answer: "For memorial products, you can upload an image/logo file and add custom text on the product page. After ordering, our team will coordinate the final details with you before production. Note that customized products take an additional 5-7 business days production time."
    },
    {
      question: "Is there a minimum order?",
      answer: "There is no minimum order. However, to enjoy free shipping, we recommend ordering over ₪200."
    },
    {
      question: "Do prices include VAT?",
      answer: "Yes, all prices on the website include VAT."
    },
    {
      question: "How do I contact customer service?",
      answer: "You can contact our customer service at orders@walkoflife.org.il, call 03-1234567, or through the contact page on the website. Hours: Sunday-Thursday 9:00-17:00."
    },
    {
      question: "Is the website secure?",
      answer: "Yes! The website is secured with an SSL certificate and advanced encryption system. All your payment details are protected and not stored on our servers."
    },
    {
      question: "What happens if the product I ordered is out of stock?",
      answer: "If a product is out of stock after ordering, we will contact you as soon as possible and offer alternatives or a full refund."
    }
  ];

  return (
    <div className={`min-h-screen bg-gradient-to-b from-background to-secondary/20 ${isRTL ? 'rtl' : 'ltr'}`}>
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <h1 className="text-4xl font-bold mb-4 text-primary">
          {language === 'he' ? 'שאלות נפוצות' : language === 'ru' ? 'Часто задаваемые вопросы' : 'Frequently Asked Questions'}
        </h1>
        <p className="text-xl text-muted-foreground mb-12">
          {language === 'he' 
            ? 'מצא תשובות לשאלות הנפוצות ביותר על החנות, המשלוחים וההזמנות'
            : 'Find answers to the most common questions about the store, shipping, and orders'}
        </p>
        
        <div className="bg-card rounded-lg shadow-lg p-8">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b border-border pb-4">
                <AccordionTrigger className="text-lg font-semibold hover:text-primary text-right">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pt-4">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="mt-12 bg-primary/10 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-semibold mb-4 text-primary">
            {language === 'he' ? 'לא מצאת תשובה?' : 'Didn\'t find an answer?'}
          </h3>
          <p className="text-muted-foreground mb-6">
            {language === 'he' 
              ? 'צוות שירות הלקוחות שלנו כאן לעזור לך'
              : 'Our customer service team is here to help you'}
          </p>
          <div className="space-y-2 text-muted-foreground">
            <p>{language === 'he' ? 'דוא"ל:' : 'Email:'} orders@walkoflife.org.il</p>
            <p>{language === 'he' ? 'טלפון:' : 'Phone:'} 03-1234567</p>
            <p>{language === 'he' ? 'שעות פעילות: ראשון-חמישי 9:00-17:00' : 'Hours: Sunday-Thursday 9:00-17:00'}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StoreFAQ;
