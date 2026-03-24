import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export async function fixGiftCard() {
  try {
    toast.info('מעדכן Gift Card...', { duration: 2000 });
    
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) {
      // Call without auth for public access
      const { data, error } = await supabase.functions.invoke('update-gift-card-variants');
      
      if (error) throw error;
      if (!data?.success) throw new Error('Failed to update');
      
      toast.success('Gift Card עודכן! רענן את הדף');
      return data;
    } else {
      const { data, error } = await supabase.functions.invoke('update-gift-card-variants');
      
      if (error) throw error;
      if (!data?.success) throw new Error('Failed to update');
      
      toast.success('Gift Card עודכן! רענן את הדף');
      return data;
    }
  } catch (error) {
    console.error('Error:', error);
    toast.error('שגיאה: ' + (error instanceof Error ? error.message : 'Unknown'));
    throw error;
  }
}

// Auto-run on import if needed
if (typeof window !== 'undefined' && window.location.search.includes('fix-gift-card')) {
  fixGiftCard();
}
