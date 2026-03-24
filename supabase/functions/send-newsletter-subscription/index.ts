import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.75.1";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface SubscriptionRequest {
  email: string;
  language?: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { email, language = 'he' }: SubscriptionRequest = await req.json();

    console.log("Newsletter subscription request:", { email, language });

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return new Response(
        JSON.stringify({ error: "כתובת מייל לא תקינה" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Initialize Supabase client
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Check rate limiting
    const canSubmit = await supabase.rpc('check_rate_limit', {
      _user_identifier: email,
      _form_type: 'newsletter_subscription',
      _max_submissions: 3,
      _time_window_hours: 24
    });

    if (canSubmit.error) {
      console.error("Rate limit check error:", canSubmit.error);
    } else if (!canSubmit.data) {
      return new Response(
        JSON.stringify({ error: "הגעת למגבלת ההרשמות. נסה שוב מאוחר יותר." }),
        {
          status: 429,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Log the submission
    await supabase.rpc('log_form_submission', {
      _user_identifier: email,
      _form_type: 'newsletter_subscription'
    });

    // Save to database
    const { error: dbError } = await supabase
      .from('newsletter_subscriptions')
      .insert({ email });

    if (dbError) {
      // Check if email already exists
      if (dbError.code === '23505') {
        return new Response(
          JSON.stringify({ error: "כתובת המייל כבר רשומה לקבלת עדכונים" }),
          {
            status: 400,
            headers: { "Content-Type": "application/json", ...corsHeaders },
          }
        );
      }
      throw dbError;
    }

    // Send notification email to office using Resend API
    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "רגעי אור <onboarding@resend.dev>",
        to: ["office@wol.org.il"],
        subject: "הרשמה חדשה לניוזלטר",
        html: `
          <div style="direction: rtl; text-align: right; font-family: Arial, sans-serif; padding: 20px;">
            <h2 style="color: #6B46C1;">הרשמה חדשה לניוזלטר</h2>
            <div style="background: #f5f5f5; padding: 15px; border-radius: 8px; margin: 20px 0;">
              <p><strong>כתובת מייל:</strong> ${email}</p>
              <p><strong>תאריך הרשמה:</strong> ${new Date().toLocaleString('he-IL')}</p>
              <p><strong>שפה:</strong> ${language === 'he' ? 'עברית' : 'English'}</p>
            </div>
            <hr style="margin: 20px 0; border: none; border-top: 1px solid #ddd;">
            <p style="color: #666; font-size: 12px;">הודעה זו נשלחה אוטומטית ממערכת רגעי אור</p>
          </div>
        `,
      }),
    });

    if (!emailResponse.ok) {
      const errorText = await emailResponse.text();
      console.error("Resend API error:", errorText);
      throw new Error(`Failed to send email: ${errorText}`);
    }

    const emailResult = await emailResponse.json();
    console.log("Email sent successfully:", emailResult);

    return new Response(
      JSON.stringify({ 
        success: true,
        message: "נרשמת בהצלחה לקבלת עדכונים!" 
      }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          ...corsHeaders,
        },
      }
    );
  } catch (error: any) {
    console.error("Error in newsletter subscription:", error);
    return new Response(
      JSON.stringify({ 
        error: "אירעה שגיאה בהרשמה. אנא נסה שוב מאוחר יותר." 
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
