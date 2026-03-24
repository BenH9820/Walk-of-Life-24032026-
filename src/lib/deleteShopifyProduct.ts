import { supabase } from "@/integrations/supabase/client";

export async function deleteShopifyProduct(productId: number): Promise<void> {
  const { data: { session } } = await supabase.auth.getSession();
  
  if (!session) {
    throw new Error("User not authenticated");
  }

  const { data, error } = await supabase.functions.invoke('delete-shopify-product', {
    body: { productId },
  });

  if (error) {
    throw error;
  }

  if (!data?.success) {
    throw new Error(data?.error || 'Failed to delete product');
  }

  return data;
}
