import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { Trash2, Plus, Save, Edit, ShoppingBag, ExternalLink, LogOut, Upload, X, Image as ImageIcon } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { ShareAppDialog } from '@/components/ShareAppDialog';
import { deleteShopifyProduct } from '@/lib/deleteShopifyProduct';

interface ShopifyProduct {
  node: {
    id: string;
    title: string;
    description: string;
    handle: string;
    priceRange: {
      minVariantPrice: {
        amount: string;
        currencyCode: string;
      };
    };
    images: {
      edges: Array<{
        node: {
          url: string;
        };
      }>;
    };
    options?: Array<{
      name: string;
      values: string[];
    }>;
    variants?: {
      edges: Array<{
        node: {
          id: string;
          title: string;
          price: {
            amount: string;
            currencyCode: string;
          };
          quantityAvailable?: number;
          selectedOptions: Array<{
            name: string;
            value: string;
          }>;
        };
      }>;
    };
  };
}

export default function AdminStore() {
  const navigate = useNavigate();
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ShopifyProduct | null>(null);
  const [uploading, setUploading] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    image_url: '',
  });
  
  const [options, setOptions] = useState<Array<{ name: string; values: string[] }>>([]);
  const [variants, setVariants] = useState<Array<{
    option1?: string;
    option2?: string;
    option3?: string;
    price: string;
    sku?: string;
    image?: string;
    inventory_quantity?: number;
  }>>([]);

  useEffect(() => {
    checkAuth();
    fetchProducts();
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      navigate('/admin/login');
      return;
    }
    
    const { data: roleData, error } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', user.id)
      .in('role', ['admin', 'staff'])
      .maybeSingle();
      
    if (error || !roleData) {
      toast.error('גישה נדחתה - נדרשות הרשאות אדמין');
      navigate('/');
    }
  };

  const fetchProducts = async () => {
    try {
      // Import shopify functions dynamically
      const { getProducts } = await import('@/lib/shopify');
      const data = await getProducts(50);
      setProducts(data);
    } catch (error) {
      console.error('Error fetching products:', error);
      toast.error('שגיאה בטעינת המוצרים');
    } finally {
      setLoading(false);
    }
  };

  const fixGiftCardVariants = async () => {
    try {
      toast.info('מעדכן את ה-Gift Card...', { duration: 3000 });
      const { updateGiftCardVariants } = await import('@/lib/updateGiftCardVariants');
      await updateGiftCardVariants();
      toast.success('ה-Gift Card עודכן בהצלחה! רענן את הדף לראות את השינויים');
      fetchProducts();
    } catch (error) {
      console.error('Error updating gift card variants:', error);
      toast.error('שגיאה בעדכון Gift Card: ' + (error instanceof Error ? error.message : 'Unknown error'));
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error('נא להעלות קובץ תמונה בלבד (JPG, PNG)');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error('גודל הקובץ חייב להיות פחות מ-5MB');
      return;
    }

    setImageFile(file);
    
    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview(null);
  };

  const uploadImage = async (): Promise<string | null> => {
    if (!imageFile) return null;

    try {
      setUploading(true);
      const fileExt = imageFile.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError, data } = await supabase.storage
        .from('product-images')
        .upload(filePath, imageFile, {
          cacheControl: '3600',
          upsert: false
        });

      if (uploadError) throw uploadError;

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('product-images')
        .getPublicUrl(filePath);

      return publicUrl;
    } catch (error: any) {
      console.error('Error uploading image:', error);
      toast.error('שגיאה בהעלאת התמונה: ' + error.message);
      return null;
    } finally {
      setUploading(false);
    }
  };

  const handleCreateProduct = async () => {
    if (!formData.title || (!formData.price && variants.length === 0)) {
      toast.error('נא למלא לפחות שם ומחיר');
      return;
    }

    try {
      toast.info('יוצר מוצר... זה עשוי לקחת כמה שניות');
      
      // Upload image first if exists
      let imageUrl = formData.image_url;
      if (imageFile) {
        const uploadedUrl = await uploadImage();
        if (uploadedUrl) {
          imageUrl = uploadedUrl;
        }
      }

      // Prepare product data
      const productData: any = {
        title: formData.title,
        description: formData.description,
        images: imageUrl ? [{ url: imageUrl, alt: formData.title }] : []
      };

      // Add options and variants if they exist
      if (options.length > 0 && variants.length > 0) {
        productData.options = options;
        productData.variants = variants;
      } else {
        // Single variant product with base price
        productData.price = formData.price;
      }

      // Create product via edge function
      const { data, error } = await supabase.functions.invoke('shopify-products', {
        body: {
          action: 'create',
          productData
        }
      });

      if (error) throw error;
      if (!data.success) throw new Error('Failed to create product');
      
      toast.success('המוצר נוצר בהצלחה!');
      setCreateDialogOpen(false);
      setFormData({ title: '', description: '', price: '', image_url: '' });
      setOptions([]);
      setVariants([]);
      setImageFile(null);
      setImagePreview(null);
      fetchProducts();
    } catch (error) {
      console.error('Error creating product:', error);
      toast.error('שגיאה ביצירת מוצר: ' + (error instanceof Error ? error.message : 'שגיאה לא ידועה'));
    }
  };

  const handleEditProduct = (product: ShopifyProduct) => {
    setEditingProduct(product);
    setFormData({
      title: product.node.title,
      description: product.node.description,
      price: parseFloat(product.node.priceRange.minVariantPrice.amount).toFixed(2),
      image_url: product.node.images.edges[0]?.node.url || '',
    });
    setImagePreview(product.node.images.edges[0]?.node.url || null);
    
    // Load existing options and variants
    if (product.node.options && product.node.options.length > 0) {
      setOptions(product.node.options.map(opt => ({
        name: opt.name,
        values: opt.values
      })));
    }
    
    if (product.node.variants && product.node.variants.edges.length > 0) {
      setVariants(product.node.variants.edges.map(v => ({
        option1: v.node.selectedOptions[0]?.value,
        option2: v.node.selectedOptions[1]?.value,
        option3: v.node.selectedOptions[2]?.value,
        price: v.node.price.amount,
        sku: v.node.title !== 'Default Title' ? v.node.title : undefined,
        inventory_quantity: v.node.quantityAvailable ?? 100
      })));
    }
    
    setEditDialogOpen(true);
  };

  const handleUpdateProduct = async () => {
    if (!formData.title || (!formData.price && variants.length === 0) || !editingProduct) {
      toast.error('נא למלא לפחות שם ומחיר');
      return;
    }

    try {
      toast.info('מעדכן מוצר... זה עשוי לקחת כמה שניות');
      
      // Upload new image if selected
      let imageUrl = formData.image_url;
      if (imageFile) {
        const uploadedUrl = await uploadImage();
        if (uploadedUrl) {
          imageUrl = uploadedUrl;
        }
      }

      // Extract numeric ID from GraphQL ID
      const numericId = editingProduct.node.id.split('/').pop();
      if (!numericId) {
        throw new Error('Invalid product ID');
      }

      // Prepare product data
      const productData: any = {
        title: formData.title,
        description: formData.description,
        images: imageUrl ? [{ url: imageUrl, alt: formData.title }] : []
      };

      // Add options and variants if they exist
      if (options.length > 0 && variants.length > 0) {
        productData.options = options;
        productData.variants = variants;
      }

      // Update product via edge function
      const { data, error } = await supabase.functions.invoke('shopify-products', {
        body: {
          action: 'update',
          productId: parseInt(numericId),
          productData
        }
      });

      if (error) throw error;
      if (!data.success) throw new Error('Failed to update product');
      
      toast.success('המוצר עודכן בהצלחה!');
      setEditDialogOpen(false);
      setEditingProduct(null);
      setFormData({ title: '', description: '', price: '', image_url: '' });
      setOptions([]);
      setVariants([]);
      setImageFile(null);
      setImagePreview(null);
      fetchProducts();
    } catch (error) {
      console.error('Error updating product:', error);
      toast.error('שגיאה בעדכון מוצר: ' + (error instanceof Error ? error.message : 'שגיאה לא ידועה'));
    }
  };

  const handleDeleteProduct = async (productId: string) => {
    if (!confirm('האם אתה בטוח שברצונך למחוק מוצר זה? פעולה זו אינה ניתנת לביטול.')) {
      return;
    }

    setLoading(true);
    try {
      // Extract numeric ID from GraphQL ID format
      const numericId = parseInt(productId.split('/').pop() || '0');
      
      await deleteShopifyProduct(numericId);
      
      toast.success('המוצר נמחק בהצלחה');
      fetchProducts(); // Refresh the list
    } catch (error: any) {
      console.error('Error deleting product:', error);
      toast.error('שגיאה במחיקת המוצר: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/admin/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      <div className="container mx-auto px-4 pt-24 pb-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">ניהול האתר</h1>
            <div className="flex gap-2 mt-2 flex-wrap">
              <Button variant="ghost" size="sm" asChild>
                <Link to="/admin/donors"><strong>עבור לתורמים</strong></Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/admin/volunteers"><strong>עבור למתנדבים</strong></Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/admin/memory"><strong>עבור למסע הזיכרון</strong></Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/admin/testimonials"><strong>עבור למכתבי תודה</strong></Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/admin/newsletters"><strong>עבור לידיעונים</strong></Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/admin/documents"><strong>עבור למסמכי שקיפות</strong></Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/admin/ambulance"><strong>עבור ליוסי אמבולנס</strong></Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/admin/in-kind-donations"><strong>עבור לתרומות בעין</strong></Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/admin/moments"><strong>עבור לרגעי אור</strong></Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/admin/pwa"><strong>עבור לניהול PWA</strong></Link>
              </Button>
              <ShareAppDialog />
            </div>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="ml-2 h-4 w-4" />
            התנתק
          </Button>
        </div>

        {/* Store Management Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div>
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <ShoppingBag className="h-6 w-6" />
                ניהול חנות
              </h2>
              <p className="text-muted-foreground">ניהול מוצרים, מחירים והנחות</p>
            </div>
          </div>
          <Button onClick={fixGiftCardVariants} variant="outline" size="sm">
            תקן Gift Card 180₪
          </Button>
        </div>

        {/* Create Product Dialog */}
        <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
            <DialogContent className="max-w-2xl max-h-[90vh] flex flex-col" dir="rtl">
              <DialogHeader className="flex-shrink-0">
                <DialogTitle>הוסף מוצר חדש</DialogTitle>
                <DialogDescription>
                  צור מוצר חדש בחנות Shopify
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4 overflow-y-auto max-h-[60vh] px-1">
                <div className="space-y-2">
                  <Label htmlFor="title">שם המוצר *</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="לדוגמה: אלבום זיכרון דיגיטלי"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">תיאור</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="תאר את המוצר..."
                    rows={4}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="price">מחיר (₪) *</Label>
                  <Input
                    id="price"
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    placeholder="299"
                  />
                </div>
                
                {/* Image Upload */}
                <div className="space-y-2">
                  <Label>תמונת מוצר (אופציונלי)</Label>
                  
                  {!imagePreview ? (
                    <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
                      <input
                        type="file"
                        id="image-upload"
                        className="hidden"
                        accept="image/png,image/jpeg,image/jpg"
                        onChange={handleImageChange}
                      />
                      <label htmlFor="image-upload" className="cursor-pointer">
                        <Upload className="h-10 w-10 mx-auto mb-2 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground mb-1">
                          לחץ להעלאת תמונה
                        </p>
                        <p className="text-xs text-muted-foreground">
                          PNG או JPG עד 5MB
                        </p>
                      </label>
                    </div>
                  ) : (
                    <div className="relative border rounded-lg overflow-hidden">
                      <img 
                        src={imagePreview} 
                        alt="Preview" 
                        className="w-full h-48 object-cover"
                      />
                      <Button
                        variant="destructive"
                        size="icon"
                        className="absolute top-2 right-2"
                        onClick={removeImage}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                  
                  <p className="text-xs text-muted-foreground">
                  או הזן קישור לתמונה מהאינטרנט:
                  </p>
                  <Input
                    id="image_url"
                    value={formData.image_url}
                    onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                    placeholder="https://..."
                    disabled={!!imageFile}
                  />
                </div>

                {/* Options Section */}
                <div className="space-y-3 border-t pt-4">
                  <div className="flex items-center justify-between">
                    <Label className="text-base font-semibold">אפשרויות מוצר (גדלים, צבעים)</Label>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setOptions([...options, { name: '', values: [] }])}
                      disabled={options.length >= 3}
                    >
                      <Plus className="h-4 w-4 ml-2" />
                      הוסף אפשרות
                    </Button>
                  </div>
                  
                  {options.map((option, index) => (
                    <Card key={index} className="p-3">
                      <div className="space-y-2">
                        <div className="flex gap-2">
                          <Input
                            placeholder="שם (לדוגמה: גודל, צבע)"
                            value={option.name}
                            onChange={(e) => {
                              const newOptions = [...options];
                              newOptions[index].name = e.target.value;
                              setOptions(newOptions);
                            }}
                          />
                          <Button
                            type="button"
                            variant="destructive"
                            size="icon"
                            onClick={() => setOptions(options.filter((_, i) => i !== index))}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                        <Input
                          placeholder="ערכים מופרדים בפסיק (לדוגמה: S, M, L, XL)"
                          value={option.values.join(', ')}
                          onChange={(e) => {
                            const newOptions = [...options];
                            newOptions[index].values = e.target.value.split(',').map(v => v.trim()).filter(v => v);
                            setOptions(newOptions);
                          }}
                        />
                      </div>
                    </Card>
                  ))}
                </div>

                {/* Variants Section */}
                {options.length > 0 && (
                  <div className="space-y-3 border-t pt-4">
                    <div className="flex items-center justify-between">
                      <Label className="text-base font-semibold">וריאנטים</Label>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          // Auto-generate variants from options
                          const generateVariants = () => {
                            if (options.length === 0) return [];
                            
                            const results: any[] = [];
                            const option1Values = options[0]?.values || [];
                            const option2Values = options[1]?.values || [];
                            const option3Values = options[2]?.values || [];
                            
                            if (option1Values.length > 0) {
                              option1Values.forEach(v1 => {
                                if (option2Values.length > 0) {
                                  option2Values.forEach(v2 => {
                                    if (option3Values.length > 0) {
                                      option3Values.forEach(v3 => {
                                        results.push({ option1: v1, option2: v2, option3: v3, price: formData.price || '0' });
                                      });
                                    } else {
                                      results.push({ option1: v1, option2: v2, price: formData.price || '0' });
                                    }
                                  });
                                } else {
                                  results.push({ option1: v1, price: formData.price || '0' });
                                }
                              });
                            }
                            
                            return results;
                          };
                          
                          setVariants(generateVariants());
                        }}
                      >
                        יצר וריאנטים אוטומטית
                      </Button>
                    </div>
                    
                    <div className="space-y-2 max-h-60 overflow-y-auto">
                      {variants.map((variant, index) => (
                        <Card key={index} className="p-3">
                          <div className="flex gap-2 items-start">
                            <div className="flex-1 space-y-2">
                              <div className="text-sm font-medium">
                                {[variant.option1, variant.option2, variant.option3].filter(Boolean).join(' / ')}
                              </div>
                              <div className="grid grid-cols-3 gap-2">
                                <div>
                                  <Label className="text-xs">מחיר</Label>
                                  <Input
                                    type="number"
                                    placeholder="מחיר"
                                    value={variant.price}
                                    onChange={(e) => {
                                      const newVariants = [...variants];
                                      newVariants[index].price = e.target.value;
                                      setVariants(newVariants);
                                    }}
                                    className="text-xs"
                                  />
                                </div>
                                <div>
                                  <Label className="text-xs">מלאי</Label>
                                  <Input
                                    type="number"
                                    placeholder="100"
                                    value={variant.inventory_quantity ?? 100}
                                    onChange={(e) => {
                                      const newVariants = [...variants];
                                      newVariants[index].inventory_quantity = parseInt(e.target.value) || 0;
                                      setVariants(newVariants);
                                    }}
                                    className="text-xs"
                                  />
                                </div>
                                <div>
                                  <Label className="text-xs">SKU</Label>
                                  <Input
                                    placeholder="SKU"
                                    value={variant.sku || ''}
                                    onChange={(e) => {
                                      const newVariants = [...variants];
                                      newVariants[index].sku = e.target.value;
                                      setVariants(newVariants);
                                    }}
                                    className="text-xs"
                                  />
                                </div>
                              </div>
                              <div className="space-y-1">
                                <Label className="text-xs">תמונה לוריאנט (אופציונלי)</Label>
                                <Input
                                  type="url"
                                  placeholder="https://..."
                                  value={variant.image || ''}
                                  onChange={(e) => {
                                    const newVariants = [...variants];
                                    newVariants[index].image = e.target.value;
                                    setVariants(newVariants);
                                  }}
                                  className="text-xs"
                                />
                                {variant.image && (
                                  <div className="mt-1 relative w-16 h-16">
                                    <img src={variant.image} alt="Variant" className="w-full h-full object-cover rounded" />
                                    <Button
                                      variant="destructive"
                                      size="icon"
                                      className="absolute -top-1 -right-1 h-5 w-5"
                                      onClick={() => {
                                        const newVariants = [...variants];
                                        delete newVariants[index].image;
                                        setVariants(newVariants);
                                      }}
                                    >
                                      <X className="h-3 w-3" />
                                    </Button>
                                  </div>
                                )}
                              </div>
                            </div>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              onClick={() => setVariants(variants.filter((_, i) => i !== index))}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <div className="flex gap-2 justify-end pt-4 border-t flex-shrink-0">
                <Button variant="outline" onClick={() => setCreateDialogOpen(false)}>
                  ביטול
                </Button>
                <Button onClick={handleCreateProduct} disabled={uploading}>
                  <Save className="h-4 w-4 ml-2" />
                  {uploading ? 'מעלה תמונה...' : 'צור מוצר'}
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          {/* Edit Product Dialog */}
          <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
            <DialogContent className="max-w-2xl max-h-[90vh] flex flex-col" dir="rtl">
              <DialogHeader className="flex-shrink-0">
                <DialogTitle>ערוך מוצר</DialogTitle>
                <DialogDescription>
                  עדכן את פרטי המוצר בחנות Shopify
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4 overflow-y-auto max-h-[60vh] px-1">
                <div className="space-y-2">
                  <Label htmlFor="edit-title">שם המוצר *</Label>
                  <Input
                    id="edit-title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="לדוגמה: אלבום זיכרון דיגיטלי"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-description">תיאור</Label>
                  <Textarea
                    id="edit-description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="תאר את המוצר..."
                    rows={4}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-price">מחיר (₪) *</Label>
                  <Input
                    id="edit-price"
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    placeholder="299"
                  />
                </div>
                
                {/* Image Upload */}
                <div className="space-y-2">
                  <Label>תמונת מוצר (אופציונלי)</Label>
                  
                  {!imagePreview ? (
                    <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
                      <input
                        type="file"
                        id="edit-image-upload"
                        className="hidden"
                        accept="image/png,image/jpeg,image/jpg"
                        onChange={handleImageChange}
                      />
                      <label htmlFor="edit-image-upload" className="cursor-pointer">
                        <Upload className="h-10 w-10 mx-auto mb-2 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground mb-1">
                          לחץ להעלאת תמונה חדשה
                        </p>
                        <p className="text-xs text-muted-foreground">
                          PNG או JPG עד 5MB
                        </p>
                      </label>
                    </div>
                  ) : (
                    <div className="relative border rounded-lg overflow-hidden">
                      <img 
                        src={imagePreview} 
                        alt="Preview" 
                        className="w-full h-48 object-cover"
                      />
                      <Button
                        variant="destructive"
                        size="icon"
                        className="absolute top-2 right-2"
                        onClick={removeImage}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                  
                  <p className="text-xs text-muted-foreground">
                  או הזן קישור לתמונה מהאינטרנט:
                  </p>
                  <Input
                    id="edit-image_url"
                    value={formData.image_url}
                    onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                    placeholder="https://..."
                    disabled={!!imageFile}
                  />
                </div>

                {/* Options Section - Edit Mode */}
                <div className="space-y-3 border-t pt-4">
                  <div className="flex items-center justify-between">
                    <Label className="text-base font-semibold">אפשרויות מוצר</Label>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setOptions([...options, { name: '', values: [] }])}
                      disabled={options.length >= 3}
                    >
                      <Plus className="h-4 w-4 ml-2" />
                      הוסף אפשרות
                    </Button>
                  </div>
                  
                  {options.map((option, index) => (
                    <Card key={index} className="p-3">
                      <div className="space-y-2">
                        <div className="flex gap-2">
                          <Input
                            placeholder="שם"
                            value={option.name}
                            onChange={(e) => {
                              const newOptions = [...options];
                              newOptions[index].name = e.target.value;
                              setOptions(newOptions);
                            }}
                          />
                          <Button
                            type="button"
                            variant="destructive"
                            size="icon"
                            onClick={() => setOptions(options.filter((_, i) => i !== index))}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                        <Input
                          placeholder="ערכים מופרדים בפסיק"
                          value={option.values.join(', ')}
                          onChange={(e) => {
                            const newOptions = [...options];
                            newOptions[index].values = e.target.value.split(',').map(v => v.trim()).filter(v => v);
                            setOptions(newOptions);
                          }}
                        />
                      </div>
                    </Card>
                  ))}
                </div>

                {/* Variants Section - Edit Mode */}
                {options.length > 0 && (
                  <div className="space-y-3 border-t pt-4">
                    <div className="flex items-center justify-between">
                      <Label className="text-base font-semibold">וריאנטים</Label>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          const generateVariants = () => {
                            if (options.length === 0) return [];
                            const results: any[] = [];
                            const option1Values = options[0]?.values || [];
                            const option2Values = options[1]?.values || [];
                            const option3Values = options[2]?.values || [];
                            
                            if (option1Values.length > 0) {
                              option1Values.forEach(v1 => {
                                if (option2Values.length > 0) {
                                  option2Values.forEach(v2 => {
                                    if (option3Values.length > 0) {
                                      option3Values.forEach(v3 => {
                                        results.push({ option1: v1, option2: v2, option3: v3, price: formData.price || '0' });
                                      });
                                    } else {
                                      results.push({ option1: v1, option2: v2, price: formData.price || '0' });
                                    }
                                  });
                                } else {
                                  results.push({ option1: v1, price: formData.price || '0' });
                                }
                              });
                            }
                            return results;
                          };
                          setVariants(generateVariants());
                        }}
                      >
                        יצר וריאנטים מחדש
                      </Button>
                    </div>
                    
                    <div className="space-y-2 max-h-60 overflow-y-auto">
                      {variants.map((variant, index) => (
                        <Card key={index} className="p-3">
                          <div className="flex gap-2 items-start">
                            <div className="flex-1 space-y-2">
                              <div className="text-sm font-medium">
                                {[variant.option1, variant.option2, variant.option3].filter(Boolean).join(' / ')}
                              </div>
                              <div className="grid grid-cols-3 gap-2">
                                <div>
                                  <Label className="text-xs">מחיר</Label>
                                  <Input
                                    type="number"
                                    placeholder="מחיר"
                                    value={variant.price}
                                    onChange={(e) => {
                                      const newVariants = [...variants];
                                      newVariants[index].price = e.target.value;
                                      setVariants(newVariants);
                                    }}
                                    className="text-xs"
                                  />
                                </div>
                                <div>
                                  <Label className="text-xs">מלאי</Label>
                                  <Input
                                    type="number"
                                    placeholder="100"
                                    value={variant.inventory_quantity ?? 100}
                                    onChange={(e) => {
                                      const newVariants = [...variants];
                                      newVariants[index].inventory_quantity = parseInt(e.target.value) || 0;
                                      setVariants(newVariants);
                                    }}
                                    className="text-xs"
                                  />
                                </div>
                                <div>
                                  <Label className="text-xs">SKU</Label>
                                  <Input
                                    placeholder="SKU"
                                    value={variant.sku || ''}
                                    onChange={(e) => {
                                      const newVariants = [...variants];
                                      newVariants[index].sku = e.target.value;
                                      setVariants(newVariants);
                                    }}
                                    className="text-xs"
                                  />
                                </div>
                              </div>
                              <div className="space-y-1">
                                <Label className="text-xs">תמונה לוריאנט (אופציונלי)</Label>
                                <Input
                                  type="url"
                                  placeholder="https://..."
                                  value={variant.image || ''}
                                  onChange={(e) => {
                                    const newVariants = [...variants];
                                    newVariants[index].image = e.target.value;
                                    setVariants(newVariants);
                                  }}
                                  className="text-xs"
                                />
                                {variant.image && (
                                  <div className="mt-1 relative w-16 h-16">
                                    <img src={variant.image} alt="Variant" className="w-full h-full object-cover rounded" />
                                    <Button
                                      variant="destructive"
                                      size="icon"
                                      className="absolute -top-1 -right-1 h-5 w-5"
                                      onClick={() => {
                                        const newVariants = [...variants];
                                        delete newVariants[index].image;
                                        setVariants(newVariants);
                                      }}
                                    >
                                      <X className="h-3 w-3" />
                                    </Button>
                                  </div>
                                )}
                              </div>
                            </div>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              onClick={() => setVariants(variants.filter((_, i) => i !== index))}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <div className="flex gap-2 justify-end pt-4 border-t flex-shrink-0">
                <Button variant="outline" onClick={() => setEditDialogOpen(false)}>
                  ביטול
                </Button>
                <Button onClick={handleUpdateProduct} disabled={uploading}>
                  <Save className="h-4 w-4 ml-2" />
                  {uploading ? 'מעלה תמונה...' : 'שמור שינויים'}
                </Button>
              </div>
            </DialogContent>
          </Dialog>

        <div className="grid gap-6">
          {/* Statistics */}
          <Card>
            <CardHeader>
              <CardTitle>סטטיסטיקות</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-primary/5 rounded-lg">
                  <div className="text-3xl font-bold text-primary">{products.length}</div>
                  <p className="text-sm text-muted-foreground">מוצרים בחנות</p>
                </div>
                <div className="text-center p-4 bg-secondary/5 rounded-lg">
                  <div className="text-3xl font-bold text-secondary">
                    <ShoppingBag className="h-8 w-8 mx-auto" />
                  </div>
                  <p className="text-sm text-muted-foreground">חנות פעילה</p>
                </div>
                <div className="text-center p-4 bg-accent/5 rounded-lg">
                  <Button variant="outline" size="sm" onClick={() => window.open('/store', '_blank')}>
                    <ExternalLink className="h-4 w-4 ml-2" />
                    צפה בחנות
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Products List */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <div className="space-y-1">
                <CardTitle>המוצרים שלך</CardTitle>
                <CardDescription>
                  {products.length === 0 
                    ? 'אין מוצרים עדיין. לחץ על "הוסף מוצר חדש" כדי להתחיל.'
                    : `${products.length} מוצרים בחנות`
                  }
                </CardDescription>
              </div>
              <Button onClick={() => setCreateDialogOpen(true)}>
                <Plus className="h-4 w-4 ml-2" />
                הוסף מוצר חדש
              </Button>
            </CardHeader>
            <CardContent>
              {products.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingBag className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground mb-4">
                    החנות שלך ריקה. התחל להוסיף מוצרים!
                  </p>
                  <Button onClick={() => setCreateDialogOpen(true)}>
                    <Plus className="h-4 w-4 ml-2" />
                    הוסף מוצר ראשון
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {products.map((product) => (
                    <Card key={product.node.id} className="overflow-hidden">
                      {product.node.images.edges[0] && (
                        <div className="h-48 bg-secondary/20">
                          <img
                            src={product.node.images.edges[0].node.url}
                            alt={product.node.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-lg mb-2">{product.node.title}</h3>
                        <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                          {product.node.description}
                        </p>
                        <div className="flex items-center justify-between mb-4">
                          <Badge variant="secondary" className="text-lg">
                            ₪{parseFloat(product.node.priceRange.minVariantPrice.amount).toFixed(2)}
                          </Badge>
                        </div>
                        <div className="flex gap-2">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="flex-1"
                            onClick={() => window.open(`/store/product/${product.node.handle}`, '_blank')}
                          >
                            <ExternalLink className="h-3 w-3 ml-2" />
                            צפה
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEditProduct(product)}
                          >
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleDeleteProduct(product.node.id)}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Instructions */}
          <Card>
            <CardHeader>
              <CardTitle>איך לנהל את החנות?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-3">
                <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                  1
                </div>
                <div>
                  <h4 className="font-semibold mb-1">צור מוצרים</h4>
                  <p className="text-sm text-muted-foreground">
                    לחץ על "הוסף מוצר חדש" ומלא את פרטי המוצר: שם, תיאור, מחיר ותמונה
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                  2
                </div>
                <div>
                  <h4 className="font-semibold mb-1">נהל מלאי</h4>
                  <p className="text-sm text-muted-foreground">
                    ערוך או מחק מוצרים קיימים בעזרת הכפתורים בכל כרטיס מוצר
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                  3
                </div>
                <div>
                  <h4 className="font-semibold mb-1">צפה בחנות</h4>
                  <p className="text-sm text-muted-foreground">
                    לחץ על "צפה בחנות" כדי לראות איך הלקוחות רואים את המוצרים שלך
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
