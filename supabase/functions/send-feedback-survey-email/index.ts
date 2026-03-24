import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

interface RequestBody {
  surveyId: string;
  recipientEmail: string;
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

    const { surveyId, recipientEmail, recipientName }: RequestBody = await req.json();

    console.log("Sending feedback survey email:", { surveyId, recipientEmail, recipientName });

    // Get survey details
    const { data: survey, error: surveyError } = await supabase
      .from("family_feedback_surveys")
      .select("access_token")
      .eq("id", surveyId)
      .single();

    if (surveyError) throw surveyError;

    // Generate survey link
    const appDomain = Deno.env.get("SUPABASE_URL")?.includes("localhost") 
      ? "http://localhost:5173" 
      : "https://app.lovable.app/projects/da98b9dd-c1be-409e-8208-cd69b8a9b58c";
    
    const surveyLink = `${appDomain}/family-feedback?token=${survey.access_token}`;

    // Send email using Resend
    const emailHtml = `
      <!DOCTYPE html>
      <html dir="rtl" lang="he">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            direction: rtl;
          }
          .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px;
            text-align: center;
            border-radius: 10px 10px 0 0;
          }
          .content {
            background: #f9f9f9;
            padding: 30px;
            border-radius: 0 0 10px 10px;
          }
          .button {
            display: inline-block;
            background: #667eea;
            color: white;
            padding: 15px 30px;
            text-decoration: none;
            border-radius: 5px;
            margin: 20px 0;
            font-weight: bold;
          }
          .footer {
            text-align: center;
            margin-top: 30px;
            color: #666;
            font-size: 14px;
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>שאלון משוב - אולי היום</h1>
        </div>
        <div class="content">
          <p>שלום ${recipientName},</p>
          
          <p>תודה שבחרתם בעמותת "אולי היום" ללוות אתכם ואת יקירכם.</p>
          
          <p>אנו מעוניינים מאוד לשמוע את המשוב שלכם על השירות שקיבלתם מאיתנו.</p>
          
          <p>המשוב שלכם חשוב לנו מאוד ויעזור לנו לשפר את השירות למשפחות נוספות.</p>
          
          <p style="text-align: center;">
            <a href="${surveyLink}" class="button">למילוי השאלון - לחץ כאן</a>
          </p>
          
          <p style="font-size: 14px; color: #666;">
            או העתק את הקישור הבא לדפדפן:<br>
            <a href="${surveyLink}">${surveyLink}</a>
          </p>
          
          <p>השאלון לוקח כ-3 דקות בלבד.</p>
          
          <p>תודה רבה על הזמן ועל השיתוף,<br>
          צוות "אולי היום"</p>
        </div>
        <div class="footer">
          <p>עמותת "אולי היום" - מחלקה פליאטיבית ביתית<br>
          לשאלות או בעיות טכניות, פנה אלינו</p>
        </div>
      </body>
      </html>
    `;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "אולי היום <onboarding@resend.dev>",
        to: [recipientEmail],
        subject: "שאלון משוב - אנא שתף אותנו בחוויה שלך",
        html: emailHtml,
      }),
    });

    if (!res.ok) {
      const error = await res.text();
      throw new Error(`Failed to send email: ${error}`);
    }

    const data = await res.json();
    console.log("Email sent successfully:", data);

    // Update survey status
    const { error: updateError } = await supabase
      .from("family_feedback_surveys")
      .update({
        status: "sent",
        sent_at: new Date().toISOString(),
      })
      .eq("id", surveyId);

    if (updateError) throw updateError;

    return new Response(
      JSON.stringify({
        success: true,
        message: "Email sent successfully",
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      }
    );
  } catch (error: any) {
    console.error("Error in send-feedback-survey-email function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 500,
      }
    );
  }
});
