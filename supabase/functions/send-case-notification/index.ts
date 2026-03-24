import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { conversationId, assignedToEmail, assignedToName } = await req.json();
    
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const resendApiKey = Deno.env.get('RESEND_API_KEY');
    
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Get conversation details
    const { data: conversation, error: convError } = await supabase
      .from('conversations')
      .select('*, messages(*)')
      .eq('id', conversationId)
      .single();

    if (convError) {
      console.error('Error fetching conversation:', convError);
      throw convError;
    }

    if (resendApiKey) {
      const categoryLabels: Record<string, string> = {
        palliative_care: 'Palliative Care',
        moments_of_light: 'Moments of Light',
        memory_journey: 'Memory Journey',
        volunteers: 'Volunteers',
        donations: 'Donations',
        patient_info: 'Patient Information',
        family_info: 'Family Information',
        general: 'General Inquiry'
      };

      const emailResponse = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: "Walk of Life Foundation <onboarding@resend.dev>",
          to: [assignedToEmail],
          subject: `New Case Assigned: ${categoryLabels[conversation.category] || 'General'}`,
          html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #008080;">New Case Assigned to You</h2>
            <p>Hello ${assignedToName},</p>
            <p>A new case has been assigned to you:</p>
            
            <div style="background-color: #f5f5f5; padding: 15px; border-radius: 5px; margin: 20px 0;">
              <p><strong>Category:</strong> ${categoryLabels[conversation.category] || 'General'}</p>
              <p><strong>Sentiment:</strong> ${conversation.sentiment}</p>
              <p><strong>Language:</strong> ${conversation.language === 'he' ? 'Hebrew' : 'English'}</p>
              <p><strong>Summary:</strong> ${conversation.summary || 'No summary available'}</p>
            </div>

            <p>Please log in to the staff dashboard to review and respond to this case.</p>
            
            <p style="margin-top: 30px;">
              <a href="${supabaseUrl.replace('.supabase.co', '.lovable.app')}/staff/dashboard" 
                 style="background-color: #008080; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">
                View Case
              </a>
            </p>

            <p style="margin-top: 30px; color: #666; font-size: 12px;">
              Walk of Life Foundation - Internal Staff System
            </p>
          </div>
        `
        })
      });

      if (!emailResponse.ok) {
        console.error('Failed to send email:', await emailResponse.text());
      }
    }

    return new Response(
      JSON.stringify({ success: true }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('Error in send-case-notification:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});