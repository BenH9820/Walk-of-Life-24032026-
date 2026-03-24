import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { ShoppingCart } from "lucide-react";
import { type ShopifyProduct, getLocalizedDescription, getLocalizedTitle } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";
import { useLanguage } from "@/contexts/LanguageContext";

interface ProductCardProps {
  product: ShopifyProduct;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const { language } = useLanguage();
  const addItem = useCartStore(state => state.addItem);
  const { node } = product;
  
  const firstVariant = node.variants.edges[0]?.node;
  const image = node.images.edges[0]?.node;
  const price = parseFloat(node.priceRange.minVariantPrice.amount);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    
    if (!firstVariant) {
      toast.error(language === 'he' ? 'המוצר אינו זמין' : 'Product unavailable');
      return;
    }

    const cartItem = {
      product,
      variantId: firstVariant.id,
      variantTitle: firstVariant.title,
      price: firstVariant.price,
      quantity: 1,
      selectedOptions: firstVariant.selectedOptions || []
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

  const isRTL = language === 'he';
  const localizedTitle = getLocalizedTitle(product, language);
  const localizedDescription = getLocalizedDescription(product, language);

  return (
    <Link to={`/store/product/${node.handle}`}>
      <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
        <CardContent className="p-0">
          <div className="aspect-square overflow-hidden rounded-t-lg bg-white dark:bg-gray-900 relative">
            {image ? (
              <div className="w-full h-full p-6 flex items-center justify-center">
                <img
                  src={image.url}
                  alt={image.altText || node.title}
                  className="max-w-full max-h-full object-contain hover:scale-105 transition-transform duration-300"
                />
              </div>
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-secondary/20">
                <ShoppingCart className="h-12 w-12 text-muted-foreground" />
              </div>
            )}
          </div>
          <div className="p-4 space-y-2" dir={isRTL ? 'rtl' : 'ltr'}>
            <h3 className="font-semibold text-lg line-clamp-2">{localizedTitle}</h3>
            {localizedDescription && (
              <p className="text-sm text-muted-foreground line-clamp-2">
                {localizedDescription}
              </p>
            )}
            <p className="text-xl font-bold text-primary" dir={language === 'he' ? 'ltr' : 'ltr'}>
              {language === 'he' ? (
                <>
                  <span className="text-base">₪</span> {price.toFixed(2)}
                </>
              ) : (
                `${node.priceRange.minVariantPrice.currencyCode} ${price.toFixed(2)}`
              )}
            </p>
          </div>
        </CardContent>
        <CardFooter className="p-4 pt-0">
          <Button 
            onClick={handleAddToCart}
            className="w-full"
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            {language === 'he' ? 'הוסף לעגלה' : 'Add to Cart'}
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
};
