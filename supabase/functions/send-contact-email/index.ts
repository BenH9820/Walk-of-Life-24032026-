import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface ContactEmailRequest {
  name: string;
  email: string;
  phone?: string;
  message: string;
}

const validateInput = (data: any): { valid: boolean; error?: string } => {
  if (!data.name || data.name.trim().length < 2 || data.name.length > 100) {
    return { valid: false, error: "Invalid name" };
  }
  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) || data.email.length > 255) {
    return { valid: false, error: "Invalid email format" };
  }
  if (!data.message || data.message.trim().length < 2 || data.message.length > 2000) {
    return { valid: false, error: "Message must be between 2 and 2000 characters" };
  }
  if (data.phone && !/^05\d{8}$/.test(data.phone.replace(/[-\s]/g, ''))) {
    return { valid: false, error: "Invalid phone number format" };
  }
  return { valid: true };
};

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { name, email, phone, message }: ContactEmailRequest = await req.json();
    
    // Validate input
    const validation = validateInput({ name, email, phone, message });
    if (!validation.valid) {
      return new Response(
        JSON.stringify({ error: validation.error }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    // Initialize Supabase client
    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    // Check rate limit (3 messages per hour)
    const { data: rateLimitCheck, error: rateLimitError } = await supabase
      .rpc('check_rate_limit', {
        _user_identifier: email,
        _form_type: 'contact_form',
        _max_submissions: 3,
        _time_window_hours: 1
      });

    if (rateLimitError) {
      console.error("Rate limit check error:", rateLimitError);
    } else if (!rateLimitCheck) {
      return new Response(
        JSON.stringify({ error: "Too many messages sent. Please try again later." }),
        { status: 429, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    // Log submission
    await supabase.rpc('log_form_submission', {
      _user_identifier: email,
      _form_type: 'contact_form'
    });

    console.log("Sending email with data:", { name, email, phone: phone || 'N/A' });

    // Send notification email to office
    const officeEmailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "עמותת משעול החיים <office@wol.org.il>",
        to: ["office@wol.org.il"],
        subject: `הודעה חדשה מטופס יצירת קשר - ${name}`,
        html: `
          <div dir="rtl" style="font-family: Arial, sans-serif; padding: 20px;">
            <h2 style="color: #6B46C1;">הודעה חדשה מטופס יצירת קשר</h2>
            <div style="background: #f5f5f5; padding: 15px; border-radius: 8px; margin: 20px 0;">
              <p><strong>שם:</strong> ${name}</p>
              <p><strong>דוא"ל:</strong> ${email}</p>
              ${phone ? `<p><strong>טלפון:</strong> ${phone}</p>` : ''}
              <p><strong>הודעה:</strong></p>
              <p style="white-space: pre-wrap;">${message}</p>
            </div>
            <hr style="margin: 20px 0; border: none; border-top: 1px solid #ddd;">
            <p style="color: #666; font-size: 12px;">הודעה זו נשלחה מטופס יצירת הקשר באתר רגעי אור</p>
          </div>
        `,
      }),
    });

    if (!officeEmailResponse.ok) {
      const errorText = await officeEmailResponse.text();
      console.error("Resend API error (office):", errorText);
      throw new Error(`Failed to send email to office: ${errorText}`);
    }

    const officeResult = await officeEmailResponse.json();
    console.log("Office notification sent:", officeResult);

    // Send thank you email to sender
    const thankYouResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "עמותת משעול החיים <office@wol.org.il>",
        to: [email],
        subject: "תודה על פנייתך - עמותת משעול החיים",
        html: `
          <div dir="rtl" style="font-family: Arial, sans-serif; padding: 20px;">
            <h2 style="color: #6B46C1;">שלום ${name},</h2>
            <p style="font-size: 16px; line-height: 1.6;">תודה רבה שפנית אלינו!</p>
            <p style="font-size: 16px; line-height: 1.6;">קיבלנו את הודעתך ונחזור אליך בהקדם האפשרי.</p>
            
            <div style="background: #f5f5f5; padding: 15px; border-radius: 8px; margin: 20px 0;">
              <p style="margin: 0; font-size: 14px; color: #666;">
                <strong>פרטי הפנייה שלך:</strong><br>
                ${phone ? `<strong>טלפון:</strong> ${phone}<br>` : ''}
                <strong>הודעה:</strong><br>
                ${message}
              </p>
            </div>

            <p style="font-size: 14px; line-height: 1.6;">
              אנחנו זמינים עבורך 24/7:<br>
              📞 <strong>קו חם:</strong> 051-558-5368<br>
              ✉️ <strong>דוא"ל:</strong> office@wol.org.il
            </p>

            <hr style="margin: 20px 0; border: none; border-top: 1px solid #ddd;">
            <p style="color: #666; font-size: 12px;">
              עמותת רגעי אור - לצד מטופלי סרטן ומשפחותיהם<br>
              🌐 <a href="https://wol.org.il" style="color: #6B46C1;">wol.org.il</a>
            </p>
          </div>
        `,
      }),
    });

    if (!thankYouResponse.ok) {
      const errorText = await thankYouResponse.text();
      console.error("Resend API error (thank you):", errorText);
      // Don't throw - office email was sent successfully
    } else {
      const thankYouResult = await thankYouResponse.json();
      console.log("Thank you email sent:", thankYouResult);
    }

    return new Response(
      JSON.stringify({ success: true }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          ...corsHeaders,
        },
      }
    );
  } catch (error: any) {
    console.error("Error in send-contact-email function:", error);
    return new Response(
      JSON.stringify({ success: false, error: error.message || "Unknown error" }),
      {
        status: 200, // Return 200 even on error so Supabase client doesn't treat it as network error
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
