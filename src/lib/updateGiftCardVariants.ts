import { supabase } from "@/integrations/supabase/client";

export async function updateGiftCardVariants(): Promise<void> {
  const { data: { session } } = await supabase.auth.getSession();
  
  if (!session) {
    throw new Error("User not authenticated");
  }

  const { data, error } = await supabase.functions.invoke('update-gift-card-variants', {
    body: {},
  });

  if (error) {
    throw error;
  }

  if (!data?.success) {
    throw new Error(data?.error || 'Failed to update product variants');
  }

  return data;
}
