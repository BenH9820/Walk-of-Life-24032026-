import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const SHOPIFY_STORE_DOMAIN = 'compassionate-compass-hub-t8hdl.myshopify.com';
const SHOPIFY_API_VERSION = '2025-07';

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const accessToken = Deno.env.get('SHOPIFY_ACCESS_TOKEN');
    console.log('Token loaded, length:', accessToken?.length, 'prefix:', accessToken?.substring(0, 6));
    if (!accessToken) {
      throw new Error('SHOPIFY_ACCESS_TOKEN not configured');
    }

    const { action, productData, productId } = await req.json();
    console.log('Shopify products action:', action);

    if (action === 'create') {
      // Create product
      const product: any = {
        product: {
          title: productData.title,
          body_html: productData.description || '',
          vendor: productData.vendor || 'משעול הלב',
          product_type: productData.product_type || 'מוצרי הנצחה',
        }
      };

      // Add options if provided
      if (productData.options && productData.options.length > 0) {
        product.product.options = productData.options;
      }

      // Add variants if provided, otherwise create single variant
      if (productData.variants && productData.variants.length > 0) {
        product.product.variants = productData.variants.map((v: any) => ({
          option1: v.option1,
          option2: v.option2,
          option3: v.option3,
          price: v.price,
          sku: v.sku || `SKU-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          inventory_management: 'shopify',
          inventory_quantity: v.inventory_quantity ?? 100,
          image_id: v.image ? null : undefined // Will be set after images are created
        }));
      } else {
        // Single variant product
        product.product.variants = [{
          price: productData.price,
          sku: `SKU-${Date.now()}`,
          inventory_management: 'shopify',
          inventory_quantity: 100
        }];
      }

      // Add images if provided (including variant images)
      if (productData.images && productData.images.length > 0) {
        product.product.images = productData.images.map((img: any) => ({
          src: img.url,
          alt: img.alt || productData.title
        }));
      }

      // Add variant images
      if (productData.variants && productData.variants.length > 0) {
        const variantImages = productData.variants
          .filter((v: any) => v.image)
          .map((v: any) => ({
            src: v.image,
            alt: `${productData.title} - ${v.option1}${v.option2 ? ' ' + v.option2 : ''}${v.option3 ? ' ' + v.option3 : ''}`
          }));
        
        if (variantImages.length > 0) {
          product.product.images = [...(product.product.images || []), ...variantImages];
        }
      }

      const response = await fetch(
        `https://${SHOPIFY_STORE_DOMAIN}/admin/api/${SHOPIFY_API_VERSION}/products.json`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Shopify-Access-Token': accessToken,
          },
          body: JSON.stringify(product),
        }
      );

      if (!response.ok) {
        const error = await response.text();
        console.error('Shopify API error:', error);
        throw new Error(`Failed to create product: ${error}`);
      }

      const result = await response.json();
      console.log('Product created:', result.product.id);

      // Link variant images to variants if provided
      if (productData.variants && result.product.images) {
        const updatePromises = result.product.variants.map(async (variant: any, idx: number) => {
          const variantData = productData.variants[idx];
          if (variantData?.image) {
            // Find the matching image
            const matchingImage = result.product.images.find((img: any) => 
              img.src === variantData.image
            );
            
            if (matchingImage) {
              // Update variant with image_id
              await fetch(
                `https://${SHOPIFY_STORE_DOMAIN}/admin/api/${SHOPIFY_API_VERSION}/variants/${variant.id}.json`,
                {
                  method: 'PUT',
                  headers: {
                    'Content-Type': 'application/json',
                    'X-Shopify-Access-Token': accessToken,
                  },
                  body: JSON.stringify({
                    variant: {
                      id: variant.id,
                      image_id: matchingImage.id
                    }
                  }),
                }
              );
            }
          }
        });
        
        await Promise.all(updatePromises);
      }

      return new Response(JSON.stringify({ success: true, product: result.product }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (action === 'update') {
      // Update product
      const product: any = {
        product: {
          id: productId,
          title: productData.title,
          body_html: productData.description || '',
        }
      };

      // Add options if provided
      if (productData.options && productData.options.length > 0) {
        product.product.options = productData.options;
      }

      // Add variants if provided
      if (productData.variants && productData.variants.length > 0) {
        product.product.variants = productData.variants.map((v: any) => ({
          option1: v.option1,
          option2: v.option2,
          option3: v.option3,
          price: v.price,
          sku: v.sku || `SKU-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          inventory_quantity: v.inventory_quantity ?? 100,
          image_id: v.image ? null : undefined
        }));
      }

      // Add images if provided (including variant images)
      if (productData.images && productData.images.length > 0) {
        product.product.images = productData.images.map((img: any) => ({
          src: img.url,
          alt: img.alt || productData.title
        }));
      }

      // Add variant images
      if (productData.variants && productData.variants.length > 0) {
        const variantImages = productData.variants
          .filter((v: any) => v.image)
          .map((v: any) => ({
            src: v.image,
            alt: `${productData.title} - ${v.option1}${v.option2 ? ' ' + v.option2 : ''}${v.option3 ? ' ' + v.option3 : ''}`
          }));
        
        if (variantImages.length > 0) {
          product.product.images = [...(product.product.images || []), ...variantImages];
        }
      }

      const response = await fetch(
        `https://${SHOPIFY_STORE_DOMAIN}/admin/api/${SHOPIFY_API_VERSION}/products/${productId}.json`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'X-Shopify-Access-Token': accessToken,
          },
          body: JSON.stringify(product),
        }
      );

      if (!response.ok) {
        const error = await response.text();
        console.error('Shopify API error:', error);
        throw new Error(`Failed to update product: ${error}`);
      }

      const result = await response.json();
      console.log('Product updated:', result.product.id);

      // Link variant images to variants if provided
      if (productData.variants && result.product.images) {
        const updatePromises = result.product.variants.map(async (variant: any, idx: number) => {
          const variantData = productData.variants[idx];
          if (variantData?.image) {
            // Find the matching image
            const matchingImage = result.product.images.find((img: any) => 
              img.src === variantData.image
            );
            
            if (matchingImage) {
              // Update variant with image_id
              await fetch(
                `https://${SHOPIFY_STORE_DOMAIN}/admin/api/${SHOPIFY_API_VERSION}/variants/${variant.id}.json`,
                {
                  method: 'PUT',
                  headers: {
                    'Content-Type': 'application/json',
                    'X-Shopify-Access-Token': accessToken,
                  },
                  body: JSON.stringify({
                    variant: {
                      id: variant.id,
                      image_id: matchingImage.id
                    }
                  }),
                }
              );
            }
          }
        });
        
        await Promise.all(updatePromises);
      }

      return new Response(JSON.stringify({ success: true, product: result.product }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    throw new Error('Invalid action');

  } catch (error) {
    console.error('Error in shopify-products function:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
