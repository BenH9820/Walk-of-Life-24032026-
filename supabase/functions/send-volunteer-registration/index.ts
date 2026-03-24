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
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const data: VolunteerRegistrationRequest = await req.json();
    
    // Validate input
    const validation = validateInput(data);
    if (!validation.valid) {
      return new Response(
        JSON.stringify({ error: validation.error }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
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
        JSON.stringify({ error: "Too many submissions. Please try again later." }),
        { status: 429, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    // Log submission
    await supabase.rpc('log_form_submission', {
      _user_identifier: data.email,
      _form_type: 'volunteer_registration'
    });

    // Save to database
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
        JSON.stringify({ error: "Failed to save registration" }),
        { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    console.log("Volunteer registration received and saved:", data);

    const volunteerTypesHtml = data.volunteerTypes
      .map((type) => `<li>${type}</li>`)
      .join("");

    // Send email to organization using Resend API
    const orgEmailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "משעול החיים <onboarding@resend.dev>",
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

    console.log("Organization email sent:", await orgEmailResponse.text());

    // Send thank you email to volunteer
    const volunteerEmailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "משעול החיים <onboarding@resend.dev>",
        to: [data.email],
        subject: "תודה על רישומך להתנדבות - משעול החיים",
        html: `
          <div dir="rtl" style="font-family: Arial, sans-serif; padding: 20px;">
            <h1 style="color: #581c87;">תודה רבה ${data.firstName}!</h1>
            <p>אנחנו מודים לך על נכונותך להתנדב ולסייע לעמותת משעול החיים.</p>
            <p>קיבלנו את הפרטים שלך ונחזור אליך בהקדם.</p>
            <p>בברכה,<br>צוות משעול החיים</p>
            <p style="margin-top: 30px; color: #666; font-size: 14px;">
              עמותת משעול החיים - פועלת לקידום ותמיכה באיכות חייהם וזכויותיהם של חולים בגירים הנוטים למות ובני משפחותיהם
            </p>
          </div>
        `,
      }),
    });

    console.log("Volunteer confirmation email sent:", await volunteerEmailResponse.text());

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
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
