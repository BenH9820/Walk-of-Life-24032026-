import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.3';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    console.log('Updating Gift Card variants...');

    const shopifyAccessToken = Deno.env.get('SHOPIFY_ACCESS_TOKEN');
    const shopifyStoreDomain = Deno.env.get('SHOPIFY_STORE_PERMANENT_DOMAIN');

    if (!shopifyAccessToken || !shopifyStoreDomain) {
      return new Response(
        JSON.stringify({ error: 'Shopify configuration missing' }),
        {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const productId = 7768605425766;

    // Update product with all variants including 180₪
    const productData = {
      product: {
        id: productId,
        options: [
          {
            name: "סכום תרומה",
            values: ["100₪", "180₪", "250₪", "500₪", "1000₪"]
          }
        ],
        variants: [
          {
            option1: "100₪",
            price: "100",
            sku: "GIFT-CARD-100",
            inventory_management: null,
            inventory_policy: "continue"
          },
          {
            option1: "180₪",
            price: "180",
            sku: "GIFT-CARD-180",
            inventory_management: null,
            inventory_policy: "continue"
          },
          {
            option1: "250₪",
            price: "250",
            sku: "GIFT-CARD-250",
            inventory_management: null,
            inventory_policy: "continue"
          },
          {
            option1: "500₪",
            price: "500",
            sku: "GIFT-CARD-500",
            inventory_management: null,
            inventory_policy: "continue"
          },
          {
            option1: "1000₪",
            price: "1000",
            sku: "GIFT-CARD-1000",
            inventory_management: null,
            inventory_policy: "continue"
          }
        ]
      }
    };

    console.log('Updating product with variants:', JSON.stringify(productData));

    const updateResponse = await fetch(
      `https://${shopifyStoreDomain}/admin/api/2025-07/products/${productId}.json`,
      {
        method: 'PUT',
        headers: {
          'X-Shopify-Access-Token': shopifyAccessToken,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(productData),
      }
    );

    if (!updateResponse.ok) {
      const errorText = await updateResponse.text();
      console.error('Shopify update error:', errorText);
      return new Response(
        JSON.stringify({ error: 'Failed to update product', details: errorText }),
        {
          status: updateResponse.status,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const updatedProduct = await updateResponse.json();
    console.log('Product updated successfully:', JSON.stringify(updatedProduct));

    return new Response(
      JSON.stringify({ success: true, product: updatedProduct }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('Error in update-gift-card-variants function:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
