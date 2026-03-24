import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CartDrawer } from "@/components/store/CartDrawer";
import { CustomizationUpload } from "@/components/store/CustomizationUpload";
import { useLanguage } from "@/contexts/LanguageContext";
import { getProductByHandle, getLocalizedDescription, getLocalizedTitle } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";
import { Loader2, ShoppingCart, ChevronRight, ChevronLeft, Truck, Shield, RefreshCw } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Info } from "lucide-react";

export default function StoreProduct() {
  const { handle } = useParams<{ handle: string }>();
  const { language } = useLanguage();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedVariant, setSelectedVariant] = useState<any>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [customization, setCustomization] = useState<{
    text?: string;
    imageUrl?: string;
    imagePath?: string;
  }>({});
  const addItem = useCartStore(state => state.addItem);
  const isRTL = language === 'he';

  useEffect(() => {
    const fetchProduct = async () => {
      if (!handle) return;
      
      try {
        const data = await getProductByHandle(handle);
        setProduct(data);
        if (data?.variants?.edges?.[0]) {
          setSelectedVariant(data.variants.edges[0].node);
        }
      } catch (error) {
        console.error('Failed to fetch product:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [handle]);

  const handleAddToCart = () => {
    if (!product || !selectedVariant) return;

    const cartItem = {
      product: { node: product },
      variantId: selectedVariant.id,
      variantTitle: selectedVariant.title,
      price: selectedVariant.price,
      quantity,
      selectedOptions: selectedVariant.selectedOptions || [],
      customization: Object.keys(customization).length > 0 ? customization : undefined
    };
    
    addItem(cartItem);
    toast.success(
      language === 'he' ? '✅ המוצר נוסף לעגלה! לחץ על אייקון העגלה למעלה להמשך' : '✅ Added to cart! Click the cart icon to continue',
      {
        position: language === 'he' ? 'top-center' : 'top-center',
        duration: 4000,
      }
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <div className="flex-1 flex items-center justify-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center" dir={isRTL ? 'rtl' : 'ltr'}>
            <h2 className="text-2xl font-bold mb-4">
              {language === 'he' ? 'המוצר לא נמצא' : 'Product not found'}
            </h2>
            <Link to="/store">
              <Button>
                {language === 'he' ? 'חזרה לחנות' : 'Back to Store'}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const images = product.images?.edges || [];
  const currentImage = images[selectedImage]?.node;
  const price = parseFloat(selectedVariant?.price?.amount || product.priceRange.minVariantPrice.amount);
  
  // Get localized content
  const localizedTitle = getLocalizedTitle({ node: product }, language);
  const localizedDescription = getLocalizedDescription({ node: product }, language);

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6" dir={isRTL ? 'rtl' : 'ltr'}>
          <Link to="/store" className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
            {isRTL ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
            {language === 'he' ? 'חזרה לחנות' : 'Back to Store'}
          </Link>
          <CartDrawer />
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-square bg-white dark:bg-gray-900 rounded-lg overflow-hidden">
              {currentImage ? (
                <div className="w-full h-full p-8 flex items-center justify-center">
                  <img
                    src={currentImage.url}
                    alt={currentImage.altText || product.title}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <ShoppingCart className="h-24 w-24 text-muted-foreground" />
                </div>
              )}
            </div>
            
            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {images.map((img: any, idx: number) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`aspect-square rounded-md overflow-hidden border-2 transition-colors ${
                      selectedImage === idx ? 'border-primary' : 'border-transparent'
                    }`}
                  >
                    <img
                      src={img.node.url}
                      alt={img.node.altText || `${product.title} ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6" dir={isRTL ? 'rtl' : 'ltr'}>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">{localizedTitle}</h1>
              
              <p className="text-3xl font-bold text-primary mb-4" dir={language === 'he' ? 'ltr' : 'ltr'}>
                {language === 'he' ? (
                  <>
                    <span className="text-2xl">₪</span> {price.toFixed(2)}
                  </>
                ) : (
                  `${selectedVariant?.price.currencyCode || '$'} ${price.toFixed(2)}`
                )}
              </p>
            </div>

            {/* Drop Shipping Notice */}
            <Alert className="border-orange-200 bg-orange-50 dark:bg-orange-950/20">
              <Info className="h-5 w-5 text-orange-600" />
              <AlertDescription className="text-sm">
                <strong className="block mb-1">
                  {language === 'he' ? 'זמן אספקה:' : 'Delivery time:'}
                </strong>
                {language === 'he' 
                  ? '7-21 ימי עסקים (המוצר מוזמן במיוחד עבורכם)' 
                  : '7-21 business days (product ordered especially for you)'
                }
              </AlertDescription>
            </Alert>

            {localizedDescription && (
              <div>
                <h2 className="text-xl font-semibold mb-2">
                  {language === 'he' ? 'תיאור' : 'Description'}
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {localizedDescription}
                </p>
              </div>
            )}

            {/* Quantity Selector */}
            <div>
              <label className="block text-sm font-medium mb-2">
                {language === 'he' ? 'כמות' : 'Quantity'}
              </label>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  -
                </Button>
                <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  +
                </Button>
              </div>
            </div>

            {/* Customization Upload */}
            <CustomizationUpload onCustomizationChange={setCustomization} />

            {/* Store Notice */}
            <Alert className="border-blue-500 bg-blue-50 dark:bg-blue-950/30">
              <Info className="h-5 w-5 text-blue-600" />
              <AlertDescription className="font-medium">
                {language === 'he' 
                  ? '💙 החנות פתוחה! אנחנו שמחים לקבל את ההזמנה שלך' 
                  : '💙 Store is open! We\'re happy to receive your order'
                }
              </AlertDescription>
            </Alert>

            {/* Add to Cart - Enabled */}
            <div className="space-y-3">
              <Button 
                onClick={handleAddToCart}
                className="w-full"
                size="lg"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                {language === 'he' ? 'הוסף לעגלה' : 'Add to Cart'}
              </Button>
            </div>

            {/* Trust Signals */}
            <div className="border-t pt-6 space-y-3">
              <div className="flex items-start gap-3">
                <Truck className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium">
                    {language === 'he' ? 'משלוח חינם מעל ₪300' : 'Free shipping over ₪300'}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {language === 'he' ? 'משלוח לכל הארץ' : 'Shipping nationwide'}
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Shield className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium">
                    {language === 'he' ? 'תשלום מאובטח' : 'Secure payment'}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {language === 'he' ? 'כל העסקאות מוגנות' : 'All transactions protected'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <RefreshCw className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium">
                    {language === 'he' ? 'החזרה בתוך 14 יום' : '14-day return policy'}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {language === 'he' ? 'החזרה קלה וללא טרחה' : 'Easy and hassle-free returns'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
