import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { contacts } = await req.json();
    
    if (!contacts || !Array.isArray(contacts) || contacts.length === 0) {
      return new Response(JSON.stringify({ error: "No contacts provided" }), {
        status: 400,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Get existing emails
    const emails = [...new Set(contacts.map((c: any) => c.email_primary).filter(Boolean))];
    const existingEmails = new Set<string>();
    
    for (let i = 0; i < emails.length; i += 500) {
      const chunk = emails.slice(i, i + 500);
      const { data } = await supabase
        .from('master_contacts')
        .select('email_primary')
        .in('email_primary', chunk);
      if (data) data.forEach((r: any) => existingEmails.add(r.email_primary));
    }

    // Deduplicate
    const seenEmails = new Set<string>();
    const newContacts = contacts.filter((c: any) => {
      if (!c.email_primary || existingEmails.has(c.email_primary) || seenEmails.has(c.email_primary)) return false;
      seenEmails.add(c.email_primary);
      return true;
    });

    let imported = 0;
    const errors: string[] = [];

    // Insert in batches of 100
    for (let i = 0; i < newContacts.length; i += 100) {
      const batch = newContacts.slice(i, i + 100);
      const { error } = await supabase.from('master_contacts').insert(batch);
      if (error) {
        errors.push(`Batch ${Math.floor(i/100)}: ${error.message}`);
      } else {
        imported += batch.length;
      }
    }

    return new Response(JSON.stringify({ 
      imported, 
      skipped: contacts.length - newContacts.length,
      total: contacts.length,
      errors 
    }), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  }
});
