import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface DoctorApprovalRequest {
  patient_name: string;
  patient_id: string;
  doctor_email: string;
  doctor_name?: string;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { patient_name, patient_id, doctor_email, doctor_name }: DoctorApprovalRequest = await req.json();

    // Validate input
    if (!patient_name?.trim() || !patient_id?.trim() || !doctor_email?.trim()) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(doctor_email)) {
      return new Response(
        JSON.stringify({ error: "Invalid email address" }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    // Create Supabase client
    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    // Generate unique token
    const token = crypto.randomUUID();

    // Calculate expiration (7 days from now)
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    // Insert approval request into database
    const { data: approvalData, error: dbError } = await supabase
      .from('doctor_approvals')
      .insert({
        token,
        patient_name,
        patient_id,
        doctor_name: doctor_name || '',
        doctor_license_number: '',
        diagnosis: '',
        prognosis: '1-3_months',
        signature_data: '',
        status: 'pending',
        expires_at: expiresAt.toISOString(),
      })
      .select()
      .single();

    if (dbError) {
      console.error("Database error:", dbError);
      throw new Error("Failed to create approval request");
    }

    // Generate approval URL
    const approvalUrl = `${req.headers.get('origin') || 'https://wol.org.il'}/doctor-approval/${token}`;

    // Send email to doctor
    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "עמותת משעול החיים <onboarding@resend.dev>",
        to: [doctor_email],
        subject: `בקשה לאישור רפואי עבור ${patient_name}`,
        html: `
          <!DOCTYPE html>
          <html dir="rtl" lang="he">
          <head>
            <meta charset="UTF-8">
            <style>
              body {
                font-family: Arial, sans-serif;
                line-height: 1.6;
                color: #333;
                direction: rtl;
                text-align: right;
              }
              .container {
                max-width: 600px;
                margin: 0 auto;
                padding: 20px;
                background-color: #f9f9f9;
              }
              .header {
                background: linear-gradient(135deg, #1aa3b4 0%, #0c7a87 100%);
                color: white;
                padding: 30px 20px;
                text-align: center;
                border-radius: 8px 8px 0 0;
              }
              .content {
                background: white;
                padding: 30px;
                border-radius: 0 0 8px 8px;
              }
              .button {
                display: inline-block;
                padding: 12px 30px;
                background-color: #1aa3b4;
                color: white !important;
                text-decoration: none;
                border-radius: 6px;
                margin: 20px 0;
                font-weight: bold;
              }
              .info-box {
                background-color: #f0f9fa;
                border-right: 4px solid #1aa3b4;
                padding: 15px;
                margin: 20px 0;
              }
              .footer {
                text-align: center;
                margin-top: 20px;
                padding: 20px;
                color: #666;
                font-size: 12px;
              }
              .warning {
                background-color: #fff3cd;
                border-right: 4px solid #ffc107;
                padding: 12px;
                margin: 15px 0;
                font-size: 14px;
              }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>בקשה לאישור רפואי</h1>
                <p>עמותת משעול החיים</p>
              </div>
              <div class="content">
                <p>שלום רב ${doctor_name ? `ד"ר ${doctor_name}` : ''},</p>
                
                <p>אנו פונים אליך בבקשה למלא טופס אישור רפואי עבור המטופל/ת:</p>
                
                <div class="info-box">
                  <strong>שם המטופל/ת:</strong> ${patient_name}<br>
                  <strong>תעודת זהות:</strong> ${patient_id}
                </div>
                
                <p>המטופל/ת הגיש/ה בקשה למימוש משאלה במסגרת עמותת משעול החיים. לצורך קידום הבקשה, נדרש אישור רפואי המכיל:</p>
                
                <ul>
                  <li>אבחנה רפואית עדכנית</li>
                  <li>פרוגנוזה משוערת</li>
                  <li>מגבלות רפואיות למימוש המשאלה</li>
                  <li>המלצות רפואיות</li>
                </ul>
                
                <p><strong>למילוי הטופס הדיגיטלי, לחץ על הכפתור הבא:</strong></p>
                
                <center>
                  <a href="${approvalUrl}" class="button">מלא טופס אישור רפואי</a>
                </center>
                
                <div class="warning">
                  <strong>⏰ חשוב:</strong> הקישור תקף ל-7 ימים בלבד (עד ${expiresAt.toLocaleDateString('he-IL')})
                </div>
                
                <p>מילוי הטופס אורך כ-5-10 דקות וכולל:</p>
                <ul>
                  <li>פרטים אישיים של הרופא (מספר רישיון, התמחות)</li>
                  <li>מידע רפואי על המטופל</li>
                  <li>חתימה דיגיטלית</li>
                </ul>
                
                <p>הטופס מאובטח ומוצפן, והמידע ישמש אך ורק לצורך קידום משאלת המטופל.</p>
                
                <p>בכל שאלה, ניתן לפנות אלינו:</p>
                <p>📧 <a href="mailto:office@wol.org.il">office@wol.org.il</a><br>
                📞 051-558-5160</p>
                
                <p>תודה רבה על שיתוף הפעולה,<br>
                <strong>צוות עמותת משעול החיים</strong></p>
              </div>
              <div class="footer">
                <p><strong>עמותת משעול החיים (ע״ר 580767721) – נותנים כבוד לחיים</strong></p>
                <p><a href="https://wol.org.il" style="color: #1aa3b4;">www.wol.org.il</a></p>
              </div>
            </div>
          </body>
          </html>
        `,
      }),
    });

    if (!emailResponse.ok) {
      const errorText = await emailResponse.text();
      console.error("Email send error:", errorText);
      throw new Error("Failed to send email");
    }

    const result = await emailResponse.json();
    console.log("Email sent successfully:", result);

    return new Response(
      JSON.stringify({
        success: true,
        token,
        approval_url: approvalUrl,
        expires_at: expiresAt.toISOString(),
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
    console.error("Error in send-doctor-approval-request function:", error);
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