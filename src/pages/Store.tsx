import { useEffect, useState } from "react";
import { CategoryGrid } from "@/components/store/CategoryGrid";
import { ProductCard } from "@/components/store/ProductCard";
import { CartDrawer } from "@/components/store/CartDrawer";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { getProducts, type ShopifyProduct } from "@/lib/shopify";
import { Loader2, Package, Truck, Shield, HeadphonesIcon } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Info } from "lucide-react";
import storeLogo from "@/assets/store-logo.png";

export default function Store() {
  const { language } = useLanguage();
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const isRTL = language === 'he';

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts(50);
        setProducts(data);
      } catch (error) {
        console.error('Failed to fetch products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">

        {/* Hero Section */}
        <section className="bg-gradient-to-b from-primary/5 to-background py-8 sm:py-12 md:py-20">
          <div className="container mx-auto px-3 sm:px-4 md:px-6" dir={isRTL ? 'rtl' : 'ltr'}>
            {/* Breadcrumb and Cart */}
            <div className="mb-4 sm:mb-6 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
              <div className="hidden sm:flex flex-1"></div>
              <div className="relative inline-block">
                <div className="text-lg sm:text-2xl md:text-3xl font-bold text-purple-600 dark:text-purple-400 px-4 sm:px-6 md:px-8 py-2 sm:py-3 border-2 sm:border-4 border-purple-600 dark:border-purple-400 rounded-lg animate-pulse">
                  {language === 'he' ? 'חנות וירטואלית' : 'Virtual Store'}
                </div>
                <div className="absolute inset-0 border-2 sm:border-4 border-purple-400 dark:border-purple-500 rounded-lg animate-ping opacity-75 pointer-events-none"></div>
              </div>
              <div className="flex-1 flex justify-center sm:justify-end">
                <CartDrawer />
              </div>
            </div>
            
            <div className="max-w-4xl mx-auto text-center space-y-6">
              
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4">
                {language === 'he' ? (
                  <div className="flex items-center justify-center gap-2 sm:gap-3 md:gap-4 flex-wrap">
                    <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-purple-600 animate-pulse">
                      משעול הלב
                    </span>
                    <img 
                      src={storeLogo}
                      alt="לוגו משעול הלב"
                      className="h-10 sm:h-14 md:h-16 lg:h-20 animate-pulse"
                    />
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-2 sm:gap-3 md:gap-4 flex-wrap">
                    <img 
                      src={storeLogo}
                      alt="Heart of the Path Logo"
                      className="h-10 sm:h-14 md:h-16 lg:h-20 animate-pulse"
                    />
                    <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-purple-600 animate-pulse">
                      Heart of the Path
                    </span>
                  </div>
                )}
                <span className="text-lg sm:text-xl md:text-2xl lg:text-3xl block mt-2">
                  {language === 'he' ? 'חנות לתמיכת המטופלים והנצחתם' : 'Support & Memorial Store'}
                </span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                {language === 'he' 
                  ? 'מוצרים ושירותים להנגשת איכות חיים ודרכי הנצחה משמעותיות' 
                  : 'Products and services for quality of life and meaningful memorials'
                }
              </p>
              <p className="text-xs text-black dark:text-white max-w-3xl mx-auto text-center mt-4 px-4 leading-relaxed font-bold">
                {language === 'he'
                  ? 'חנות העמותה ומוצריה ניתנים כשירות לקידום מטרות העמותה. כל תקבול הנובע מרכישת מוצר או שירות מהווה תרומה ישירה לפעילות העמותה ולהמשך סיוע למטופלים ולמשפחותיהם'
                  : 'The foundation\'s store and its products are provided as a service to promote the foundation\'s goals. All proceeds from purchasing a product or service constitute a direct donation to the foundation\'s activities and continued assistance to patients and their families'}
              </p>
              <p className="text-lg">
                {language === 'he'
                  ? 'הקניה מתבצעת ישירות מהספקים - העמותה משמשת כמתאמת בין הלקוחות לספקים איכותיים התורמים לעמותה, ומאפשרת לה להמשיך ולתת שירותים ללא הבדל דת, מגדר ומגזר ללא עלות'
                  : 'Purchase directly from suppliers - the organization serves as a coordinator between customers and quality suppliers donating to the organization, enabling it to continue providing services regardless of religion, gender, or sector, free of charge'
                }
              </p>
              
              <div className="bg-primary/10 border-2 border-primary/30 rounded-lg p-6 max-w-3xl mx-auto mt-6">
                <p className="text-lg font-medium leading-relaxed">
                  {language === 'he'
                    ? 'החנות מחברת בין לקוחות לספקים איכותיים התורמים לעמותה. הקניה והמשלוח מתבצעים ישירות דרך הספק, וחלק מההכנסות תומך בפעילות העמותה למען חולים ובני משפחותיהם.'
                    : 'The store connects customers with quality suppliers donating to the organization. Purchase and delivery are made directly through the supplier, and part of the proceeds support the organization\'s activities for patients and their families.'
                  }
                </p>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-6 sm:mt-8">
                <div className="flex flex-col items-center gap-2">
                  <Truck className="h-8 w-8 text-primary" />
                  <span className="text-sm font-medium">
                    {language === 'he' ? 'משלוח מהיר' : 'Fast Shipping'}
                  </span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Shield className="h-8 w-8 text-primary" />
                  <span className="text-sm font-medium">
                    {language === 'he' ? 'תשלום מאובטח' : 'Secure Payment'}
                  </span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <HeadphonesIcon className="h-8 w-8 text-primary" />
                  <span className="text-sm font-medium">
                    {language === 'he' ? 'ייעוץ מקצועי' : 'Expert Advice'}
                  </span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Package className="h-8 w-8 text-primary" />
                  <span className="text-sm font-medium">
                    {language === 'he' ? 'איכות מובטחת' : 'Quality Assured'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Donation Banner */}
        <section className="bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-950/20 dark:to-purple-900/20 border-y border-purple-200 dark:border-purple-800">
          <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 max-w-5xl mx-auto" dir={isRTL ? 'rtl' : 'ltr'}>
              <div className="text-center md:text-right flex-1">
                <h3 className="text-2xl md:text-3xl font-bold text-purple-900 dark:text-purple-100 mb-2">
                  {language === 'he' ? 'רוצים לתרום ישירות?' : 
                   language === 'en' ? 'Want to Donate Directly?' :
                   language === 'ru' ? 'Хотите пожертвовать напрямую?' :
                   language === 'fr' ? 'Voulez-vous faire un don directement?' :
                   language === 'ar' ? 'هل تريد التبرع مباشرة؟' :
                   'በቀጥታ ማበርከት ይፈልጋሉ?'}
                </h3>
                <p className="text-lg text-purple-800 dark:text-purple-200">
                  {language === 'he' 
                    ? 'תרמו דרך ישראל תורמת ותמכו ישירות במשפחות נוספות' 
                    : language === 'en'
                    ? 'Donate through Israel Gives and support more families directly'
                    : language === 'ru'
                    ? 'Пожертвуйте через Israel Gives и поддержите больше семей напрямую'
                    : language === 'fr'
                    ? 'Faites un don via Israel Gives et soutenez plus de familles directement'
                    : language === 'ar'
                    ? 'تبرع من خلال Israel Gives وادعم المزيد من العائلات مباشرة'
                    : 'በ Israel Gives በኩል ለገሱ እና ተጨማሪ ቤተሰቦችን በቀጥታ ይደግፉ'
                  }
                </p>
              </div>
              <div className="flex-shrink-0">
                <Button 
                  size="lg" 
                  className="bg-purple-600 hover:bg-purple-700 text-white shadow-lg hover:shadow-xl transition-all text-lg px-8 py-6"
                  onClick={() => window.location.href = '/donate'}
                >
                  {language === 'he' ? 'לתרומה דרך ישראל תורמת ←' : 
                   language === 'en' ? 'Donate via Israel Gives →' :
                   language === 'ru' ? 'Пожертвовать через Israel Gives →' :
                   language === 'fr' ? 'Faire un don via Israel Gives →' :
                   language === 'ar' ? 'تبرع عبر Israel Gives ←' :
                   'በ Israel Gives በኩል ለገሱ →'}
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Drop Shipping Notice */}
        <section className="container mx-auto px-4 py-8">
          <Alert className="border-orange-200 bg-orange-50 dark:bg-orange-950/20" dir={isRTL ? 'rtl' : 'ltr'}>
            <Info className="h-5 w-5 text-orange-600" />
            <AlertDescription className="text-sm leading-relaxed">
              <strong className="block mb-2">
                {language === 'he' ? '⚠️ הבהרה חשובה - אחריות ורכישה:' : '⚠️ Important Clarification - Liability and Purchase:'}
              </strong>
              {language === 'he' ? (
                <>
                  <p className="mb-2 font-semibold">
                    משעול הלב משמשת כמתאמת בלבד ומסירה מעצמה כל אחריות על הקניה, המוצרים, המשלוח והשירות.
                  </p>
                  <p className="mb-2">
                    <strong>רכישה ישירה מהספק:</strong> כל מוצר נרכש ונשלח ישירות מהספק התורם. העמותה אינה מוכרת, אינה אורזת ואינה שולחת את המוצרים בעצמה.
                  </p>
                  <p className="mb-2">
                    <strong>תשלום:</strong> התשלום מתבצע ישירות לספק דרך מערכת Shopify המאובטחת.
                  </p>
                  <p className="mb-2">
                    <strong>אחריות:</strong> כל שאלה, תלונה או בעיה הקשורה למוצר, למשלוח, לאיכות או לשירות - יש לפנות ישירות לספק המוכר.
                  </p>
                  <p className="mb-2">
                    <strong>זמן אספקה צפוי:</strong> 7-21 ימי עסקים (תלוי בספק)
                  </p>
                  <p>
                    חלק מההכנסות מהרכישות תומך בפעילות העמותה למען חולים ומשפחותיהם.
                  </p>
                </>
              ) : (
                <>
                  <p className="mb-2 font-semibold">
                    Heart of the Path serves as a coordinator only and disclaims all liability for purchases, products, delivery, and service.
                  </p>
                  <p className="mb-2">
                    <strong>Direct Purchase from Supplier:</strong> Each product is purchased and shipped directly from the donating supplier. The organization does not sell, pack, or ship products itself.
                  </p>
                  <p className="mb-2">
                    <strong>Payment:</strong> Payment is made directly to the supplier through Shopify's secure system.
                  </p>
                  <p className="mb-2">
                    <strong>Liability:</strong> Any question, complaint, or issue related to the product, delivery, quality, or service - please contact the selling supplier directly.
                  </p>
                  <p className="mb-2">
                    <strong>Expected delivery time:</strong> 7-21 business days (depending on supplier)
                  </p>
                  <p>
                    Part of the purchase proceeds supports the organization's activities for patients and their families.
                  </p>
                </>
              )}
            </AlertDescription>
          </Alert>
        </section>

        {/* Categories Section */}
        <section className="container mx-auto px-4 py-12">
          <div className="text-center mb-12" dir={isRTL ? 'rtl' : 'ltr'}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {language === 'he' ? 'קטגוריות מוצרים' : 'Product Categories'}
            </h2>
            <p className="text-lg text-muted-foreground">
              {language === 'he' 
                ? 'בעלות על ידי ספקים תורמים לעמותה - מגוון רחב של מוצרים ושירותים לכל צורך - יופעל בקרוב' 
                : 'Provided by suppliers donating to the organization - Wide range of products and services for every need - Coming soon'
              }
            </p>
          </div>
          <CategoryGrid 
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </section>

        {/* Products Section */}
        <section className="container mx-auto px-4 py-12">
          <div className="text-center mb-12" dir={isRTL ? 'rtl' : 'ltr'}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {language === 'he' ? 'המוצרים שלנו' : 'Our Products'}
            </h2>
            <p className="text-base font-semibold text-primary animate-pulse max-w-3xl mx-auto">
              {language === 'he' 
                ? 'כל רכישה היא תרומה שמעניקה חיים — ההכנסות מהחנות מוקדשות לליווי ותמיכה במטופלים ובמשפחותיהם בכל רחבי הארץ' 
                : 'Every purchase is a life-giving donation — proceeds from the store are dedicated to supporting and accompanying patients and their families nationwide'
              }
            </p>
            <p className="text-sm text-muted-foreground mt-2 max-w-3xl mx-auto">
              {language === 'he' 
                ? 'בעלות על ידי ספקים תורמים לעמותה - מגוון רחב של מוצרים ושירותים לכל צורך - יופעל בקרוב' 
                : 'Owned by donors supporting the organization - A wide range of products and services for every need - Coming soon'
              }
            </p>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20" dir={isRTL ? 'rtl' : 'ltr'}>
              <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-2xl font-semibold mb-2">
                {language === 'he' ? 'אין מוצרים זמינים כרגע' : 'No products available yet'}
              </h3>
              <p className="text-muted-foreground">
                {language === 'he' 
                  ? 'אנא חזרו בקרוב או צרו קשר לפרטים נוספים' 
                  : 'Please check back soon or contact us for more details'
                }
              </p>
            </div>
          ) : (() => {
            const filteredProducts = selectedCategory 
              ? products.filter(product => {
                  const tags = (product.node.tags || []).join(' ').toLowerCase();
                  const productType = (product.node.productType || '').toLowerCase();
                  const title = product.node.title?.toLowerCase() || '';
                  const description = product.node.description?.toLowerCase() || '';
                  
                  switch(selectedCategory) {
                    case 'memorial':
                      return tags.includes('memorial') || tags.includes('legacy') || 
                             productType.includes('memorial') || title.includes('הנצחה') || 
                             title.includes('זיכרון') || title.includes('memorial');
                    case 'comfort':
                      return tags.includes('comfort') || productType.includes('comfort') ||
                             title.includes('נוחות') || title.includes('שלווה') || 
                             title.includes('comfort') || title.includes('peace');
                    case 'technology':
                      return tags.includes('digital') || tags.includes('technology') ||
                             productType.includes('digital') || title.includes('דיגיטלי') ||
                             title.includes('digital');
                    case 'services':
                      return tags.includes('service') || productType.includes('service') ||
                             description.includes('שירות') || description.includes('service');
                    case 'medical':
                      return tags.includes('medical') || productType.includes('medical') ||
                             title.includes('רפואי') || title.includes('medical');
                    case 'family':
                      return tags.includes('family') || title.includes('משפחה') ||
                             title.includes('family');
                    case 'workshops':
                      return tags.includes('workshop') || tags.includes('course') ||
                             title.includes('סדנה') || title.includes('קורס');
                    case 'packages':
                      return tags.includes('package') || title.includes('חבילה') ||
                             title.includes('package') || title.includes('ערכה');
                    default:
                      return true;
                  }
                })
              : products;

            return filteredProducts.length === 0 ? (
              <div className="text-center py-20" dir={isRTL ? 'rtl' : 'ltr'}>
                <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-2xl font-semibold mb-2">
                  {language === 'he' ? 'אין מוצרים בקטגוריה זו' : 'No products in this category'}
                </h3>
                <Button onClick={() => setSelectedCategory(null)} variant="outline">
                  {language === 'he' ? 'הצג את כל המוצרים' : 'Show all products'}
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.node.id} product={product} />
                ))}
              </div>
            );
          })()}
        </section>

        {/* Impact Section */}
        <section className="bg-primary/5 py-12">
          <div className="container mx-auto px-4">
            <div className="text-center mb-8" dir={isRTL ? 'rtl' : 'ltr'}>
              <h2 className="text-3xl font-bold mb-4">
                {language === 'he' ? 'ההשפעה שלנו' : 'Our Impact'}
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto" dir={isRTL ? 'rtl' : 'ltr'}>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">100</div>
                <p className="text-muted-foreground">
                  {language === 'he' ? 'חולים ומשפחות נתמכות ב-2026' : 'Patients & Families Supported in 2026'}
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">100%</div>
                <p className="text-muted-foreground">
                  {language === 'he' ? 'שירותי תמיכה חינמיים' : 'Free Support Services'}
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">24/7</div>
                <p className="text-muted-foreground">
                  {language === 'he' ? 'תמיכה זמינה' : 'Support Available'}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
