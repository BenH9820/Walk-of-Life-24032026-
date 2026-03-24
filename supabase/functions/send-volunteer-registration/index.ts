import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

interface VolunteerRegistrationRequest {
  firstName: string;
  lastName: string;
  idNumber: string;
  birthDate: string;
  address: string;
  phone: string;
  email: string;
  region: string;
  volunteerTypes: string[];
  signature_data: string;
}

const validateInput = (data: any): { valid: boolean; error?: string } => {
  // Basic validation
  if (!data.firstName || data.firstName.length < 2 || data.firstName.length > 100) {
    return { valid: false, error: "Invalid first name" };
  }
  if (!data.lastName || data.lastName.length < 2 || data.lastName.length > 100) {
    return { valid: false, error: "Invalid last name" };
  }
  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return { valid: false, error: "Invalid email format" };
  }
  if (!data.phone || !/^05\d{8}$/.test(data.phone.replace(/[-\s]/g, ''))) {
    return { valid: false, error: "Invalid phone number" };
  }
  if (!data.idNumber || data.idNumber.length < 5 || data.idNumber.length > 20) {
    return { valid: false, error: "Invalid ID number" };
  }
  if (!Array.isArray(data.volunteerTypes) || data.volunteerTypes.length === 0) {
    return { valid: false, error: "At least one volunteer type required" };
  }
  return { valid: true };
};

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const data: VolunteerRegistrationRequest = await req.json();
    
    // Validate input
    const validation = validateInput(data);
    if (!validation.valid) {
      return new Response(
        JSON.stringify({ success: false, error: validation.error }),
        { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    if (!RESEND_API_KEY) {
      console.error("Missing RESEND_API_KEY secret");
      return new Response(
        JSON.stringify({ success: false, error: "Email service is not configured" }),
        { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    // Initialize Supabase client
    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    // Check rate limit
    const { data: rateLimitCheck, error: rateLimitError } = await supabase
      .rpc('check_rate_limit', {
        _user_identifier: data.email,
        _form_type: 'volunteer_registration',
        _max_submissions: 2,
        _time_window_hours: 24
      });

    if (rateLimitError) {
      console.error("Rate limit check error:", rateLimitError);
    } else if (!rateLimitCheck) {
      return new Response(
        JSON.stringify({ success: false, error: "Too many submissions. Please try again later." }),
        { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    // Log submission
    await supabase.rpc('log_form_submission', {
      _user_identifier: data.email,
      _form_type: 'volunteer_registration'
    });

    // Save to database (signature_data is validated but not stored in DB)
    const { error: dbError } = await supabase
      .from('volunteer_registrations')
      .insert({
        first_name: data.firstName,
        last_name: data.lastName,
        id_number: data.idNumber,
        birth_date: data.birthDate,
        address: data.address,
        phone: data.phone,
        email: data.email,
        region: data.region,
        volunteer_types: data.volunteerTypes,
      });

    if (dbError) {
      console.error("Database insert error:", dbError);
      return new Response(
        JSON.stringify({ success: false, error: "Failed to save registration" }),
        { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    console.log("Volunteer registration received and saved:", data);

    const volunteerTypesHtml = data.volunteerTypes
      .map((type) => `<li>${type}</li>`)
      .join("");

    // Send email to organization using Resend API
    console.log("Attempting to send organization email...");
    console.log("RESEND_API_KEY exists:", !!RESEND_API_KEY);
    
    const orgEmailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "עמותת משעול החיים <office@wol.org.il>",
        to: ["office@wol.org.il"],
        subject: "רישום מתנדב חדש - משעול החיים",
        html: `
          <div dir="rtl" style="font-family: Arial, sans-serif; padding: 20px;">
            <h1 style="color: #581c87;">רישום מתנדב חדש</h1>
            <h2>פרטי המתנדב:</h2>
            <p><strong>שם פרטי:</strong> ${data.firstName}</p>
            <p><strong>שם משפחה:</strong> ${data.lastName}</p>
            <p><strong>תעודת זהות:</strong> ${data.idNumber}</p>
            <p><strong>תאריך לידה:</strong> ${data.birthDate}</p>
            <p><strong>כתובת:</strong> ${data.address}</p>
            <p><strong>טלפון:</strong> ${data.phone}</p>
            <p><strong>אימייל:</strong> ${data.email}</p>
            <p><strong>אזור מגורים:</strong> ${data.region}</p>
            <h3>תחומי התנדבות:</h3>
            <ul>
              ${volunteerTypesHtml}
            </ul>
          </div>
        `,
      }),
    });

    const orgEmailResult = await orgEmailResponse.text();
    console.log("Organization email response status:", orgEmailResponse.status);
    console.log("Organization email response:", orgEmailResult);

    // IMPORTANT: If the notification email fails, return a clear error to the client
    // so we don't silently succeed while no email is delivered.
    if (!orgEmailResponse.ok) {
      return new Response(
        JSON.stringify({
          success: false,
          error: `Failed to send notification email (status ${orgEmailResponse.status})`,
          details: orgEmailResult,
        }),
        {
          status: 200,
          headers: {
            "Content-Type": "application/json",
            ...corsHeaders,
          },
        }
      );
    }

    // Send thank you email to volunteer
    console.log("Attempting to send volunteer confirmation email to:", data.email);
    try {
      const volunteerEmailResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from: "עמותת משעול החיים <office@wol.org.il>",
          to: [data.email],
        subject: "אישור הרשמה להתנדבות בעמותת משעול החיים",
        html: `
           <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #ffffff;">
             <div style="text-align: center; padding: 30px 20px 20px;">
               <img src="https://psadeapcstjlyrmdshxw.supabase.co/storage/v1/object/public/email-assets/logo-purple.png" alt="משעול החיים" style="height: 80px; margin-bottom: 10px;" />
               <h1 style="color: #581c87; margin: 0; font-size: 24px;">אישור הרשמה להתנדבות</h1>
               <hr style="border: none; border-top: 2px solid #7c3aed; width: 60px; margin: 16px auto 0;" />
             </div>
             <div style="padding: 30px 20px;">
               <p style="font-size: 16px; line-height: 1.8; color: #333;">שלום רב,</p>
               <p style="font-size: 16px; line-height: 1.8; color: #333;">רציתי לומר תודה אישית על ההחלטה להצטרף כמתנדב בעמותת משעול החיים.</p>
               <p style="font-size: 16px; line-height: 1.8; color: #333;">הנוכחות שלך יכולה לעשות הבדל אמיתי למשפחה ברגעים הכי מורכבים של החיים.</p>
               
               <p style="font-size: 16px; line-height: 1.8; color: #333; margin-top: 20px;">קיבלנו את הפרטים שלך, ובימים הקרובים נחזור אליך לשיחת היכרות קצרה כדי להתאים לך משימות לפי הזמינות, האזור והיכולות שלך — גם משימות נקודתיות בלבד, בלי התחייבות קבועה.</p>
               
               <p style="font-size: 16px; line-height: 1.8; color: #333; margin-top: 20px;">תודה על הלב ועל האחריות.</p>
               
               <p style="font-size: 16px; line-height: 1.8; color: #333; margin-top: 24px;">בברכה,<br><strong>בן הראל</strong>, יו"ר<br>עמותת משעול החיים</p>
             </div>
             <div style="text-align: center; padding: 20px; background-color: #f3f4f6; border-radius: 0 0 8px 8px; border-top: 1px solid #e5e7eb;">
               <p style="color: #888; font-size: 13px; margin: 0;">
                 📧 <a href="mailto:office@wol.org.il" style="color: #7c3aed;">office@wol.org.il</a> | 
                 📞 051-5585368 | 
                 🌐 <a href="https://wol.org.il" style="color: #7c3aed;">wol.org.il</a>
               </p>
             </div>
           </div>
         `,
        }),
      });

      const volunteerEmailResult = await volunteerEmailResponse.text();
      console.log("Volunteer email response status:", volunteerEmailResponse.status);
      console.log("Volunteer email response:", volunteerEmailResult);
    } catch (emailError) {
      console.error("Failed to send volunteer thank you email:", emailError);
      // Don't fail the request - registration was successful
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: "Registration submitted successfully",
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
    console.error("Error in send-volunteer-registration function:", error);
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
