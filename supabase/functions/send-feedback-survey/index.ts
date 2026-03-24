import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface RequestBody {
  surveyId: string;
  recipientPhone: string;
  recipientName: string;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    const { surveyId, recipientPhone, recipientName }: RequestBody = await req.json();

    console.log("Sending feedback survey:", { surveyId, recipientPhone, recipientName });

    // Get survey details
    const { data: survey, error: surveyError } = await supabase
      .from("family_feedback_surveys")
      .select("access_token")
      .eq("id", surveyId)
      .single();

    if (surveyError) throw surveyError;

    // Generate survey link
    const surveyLink = `${Deno.env.get("SUPABASE_URL")?.replace("psadeapcstjlyrmdshxw.supabase.co", "lovable.app")}/family-feedback?token=${survey.access_token}`;

    // Send WhatsApp message
    const message = `שלום ${recipientName},

אנו מעוניינים לשמוע את המשוב שלך על השירות שקיבלת מאיתנו.
אנא הקדש מספר דקות למילוי שאלון קצר:

${surveyLink}

תודה רבה,
צוות "אולי היום"`;

    const whatsappUrl = `https://wa.me/972${recipientPhone.replace(/^0/, "")}?text=${encodeURIComponent(message)}`;

    // Update survey status
    const { error: updateError } = await supabase
      .from("family_feedback_surveys")
      .update({
        status: "sent",
        sent_at: new Date().toISOString(),
      })
      .eq("id", surveyId);

    if (updateError) throw updateError;

    console.log("Feedback survey sent successfully");

    return new Response(
      JSON.stringify({
        success: true,
        whatsappUrl,
        message: "Survey link generated successfully",
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      }
    );
  } catch (error: any) {
    console.error("Error in send-feedback-survey function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 500,
      }
    );
  }
});
