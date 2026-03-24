import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ShoppingCart, Minus, Plus, Trash2, ExternalLink, Loader2 } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";
import { createStorefrontCheckout } from "@/lib/shopify";
import { toast } from "sonner";
import { useLanguage } from "@/contexts/LanguageContext";

export const CartDrawer = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { language } = useLanguage();
  const { 
    items, 
    isLoading, 
    updateQuantity, 
    removeItem,
    setLoading,
    setCheckoutUrl
  } = useCartStore();
  
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + (parseFloat(item.price.amount) * item.quantity), 0);

  const handleCheckout = async () => {
    setLoading(true);
    try {
      const checkoutUrl = await createStorefrontCheckout(items);
      setCheckoutUrl(checkoutUrl);
      window.open(checkoutUrl, '_blank');
      setIsOpen(false);
      toast.success(
        language === 'he' ? 'מעבר לתשלום...' : 'Redirecting to checkout...'
      );
    } catch (error) {
      console.error('Checkout failed:', error);
      toast.error(
        language === 'he' ? 'שגיאה ביצירת הזמנה' : 'Failed to create checkout'
      );
    } finally {
      setLoading(false);
    }
  };

  const isRTL = language === 'he';

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button 
          variant={totalItems > 0 ? "default" : "outline"} 
          size="icon" 
          className={`relative ${totalItems > 0 ? 'animate-pulse' : ''}`}
        >
          <ShoppingCart className="h-5 w-5" />
          {totalItems > 0 && (
            <Badge className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0 flex items-center justify-center text-xs bg-red-500 text-white animate-bounce">
              {totalItems}
            </Badge>
          )}
        </Button>
      </SheetTrigger>
      
      <SheetContent 
        className="w-full sm:max-w-lg flex flex-col h-full"
        side={isRTL ? "left" : "right"}
      >
        <SheetHeader className="flex-shrink-0" dir={isRTL ? 'rtl' : 'ltr'}>
          <SheetTitle>
            {language === 'he' ? 'עגלת קניות' : 'Shopping Cart'}
          </SheetTitle>
          <SheetDescription>
            {totalItems === 0 
              ? (language === 'he' ? 'העגלה ריקה' : 'Your cart is empty')
              : language === 'he' 
                ? `${totalItems} פריטים בעגלה`
                : `${totalItems} item${totalItems !== 1 ? 's' : ''} in your cart`
            }
          </SheetDescription>
        </SheetHeader>
        
        <div className="flex flex-col flex-1 pt-6 min-h-0">
          {items.length === 0 ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <ShoppingCart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">
                  {language === 'he' ? 'העגלה ריקה' : 'Your cart is empty'}
                </p>
              </div>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto pr-2 min-h-0">
                <div className="space-y-4">
                  {items.map((item) => (
                    <div key={item.variantId} className="flex gap-4 p-2" dir={isRTL ? 'rtl' : 'ltr'}>
                      <div className="w-16 h-16 bg-secondary/20 rounded-md overflow-hidden flex-shrink-0">
                        {item.product.node.images?.edges?.[0]?.node && (
                          <img
                            src={item.product.node.images.edges[0].node.url}
                            alt={item.product.node.title}
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium truncate">{item.product.node.title}</h4>
                        <p className="text-sm text-muted-foreground">
                          {item.selectedOptions.map(option => option.value).join(' • ')}
                        </p>
                        {item.customization && (
                          <div className="mt-1 space-y-1">
                            {item.customization.text && (
                              <p className="text-xs text-primary">
                                {language === 'he' ? 'כיתוב: ' : 'Text: '}
                                {item.customization.text.substring(0, 30)}
                                {item.customization.text.length > 30 ? '...' : ''}
                              </p>
                            )}
                            {item.customization.imageUrl && (
                              <p className="text-xs text-primary">
                                {language === 'he' ? '📎 תמונה מצורפת' : '📎 Image attached'}
                              </p>
                            )}
                          </div>
                        )}
                        <p className="font-semibold" dir={language === 'he' ? 'ltr' : 'ltr'}>
                          {language === 'he' ? (
                            <>
                              <span className="text-sm">₪</span> {parseFloat(item.price.amount).toFixed(2)}
                            </>
                          ) : (
                            `${item.price.currencyCode} ${parseFloat(item.price.amount).toFixed(2)}`
                          )}
                        </p>
                      </div>
                      
                      <div className="flex flex-col items-end gap-2 flex-shrink-0">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6"
                          onClick={() => removeItem(item.variantId)}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                        
                        <div className="flex items-center gap-1">
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-8 text-center text-sm">{item.quantity}</span>
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="flex-shrink-0 space-y-4 pt-4 border-t bg-background" dir={isRTL ? 'rtl' : 'ltr'}>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold">
                    {language === 'he' ? 'סה"כ' : 'Total'}
                  </span>
                  <span className="text-xl font-bold" dir={language === 'he' ? 'ltr' : 'ltr'}>
                    {language === 'he' ? (
                      <>
                        <span className="text-base">₪</span> {totalPrice.toFixed(2)}
                      </>
                    ) : (
                      `${items[0]?.price.currencyCode || '$'} ${totalPrice.toFixed(2)}`
                    )}
                  </span>
                </div>
                
                <Button 
                  onClick={handleCheckout}
                  className="w-full" 
                  size="lg"
                  disabled={items.length === 0 || isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      {language === 'he' ? 'יוצר הזמנה...' : 'Creating Checkout...'}
                    </>
                  ) : (
                    <>
                      <ExternalLink className="w-4 h-4 mr-2" />
                      {language === 'he' ? 'מעבר לתשלום' : 'Checkout'}
                    </>
                  )}
                </Button>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};
