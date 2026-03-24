import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface ConfirmationRequest {
  doctor_name: string;
  patient_name: string;
  pdf_url: string;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { doctor_name, patient_name, pdf_url }: ConfirmationRequest = await req.json();

    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "עמותת משעול החיים <onboarding@resend.dev>",
        to: ["office@wol.org.il"],
        subject: `אישור רפואי התקבל - ${patient_name}`,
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
                background: linear-gradient(135deg, #28a745 0%, #218838 100%);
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
                background-color: #28a745;
                color: white !important;
                text-decoration: none;
                border-radius: 6px;
                margin: 20px 0;
                font-weight: bold;
              }
              .info-box {
                background-color: #d4edda;
                border-right: 4px solid #28a745;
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
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>✅ אישור רפואי התקבל</h1>
              </div>
              <div class="content">
                <p>שלום לצוות,</p>
                
                <p><strong>אישור רפואי חדש התקבל במערכת!</strong></p>
                
                <div class="info-box">
                  <strong>שם המטופל/ת:</strong> ${patient_name}<br>
                  <strong>שם הרופא:</strong> ד"ר ${doctor_name}<br>
                  <strong>תאריך קבלה:</strong> ${new Date().toLocaleDateString('he-IL')} ${new Date().toLocaleTimeString('he-IL')}
                </div>
                
                <p>האישור כולל:</p>
                <ul>
                  <li>אבחנה רפואית מלאה</li>
                  <li>פרוגנוזה משוערת</li>
                  <li>מגבלות רפואיות</li>
                  <li>המלצות למימוש המשאלה</li>
                  <li>חתימה דיגיטלית של הרופא</li>
                </ul>
                
                <p><strong>למעבר לטופס המלא:</strong></p>
                <center>
                  <a href="${pdf_url}" class="button">הורד אישור רפואי (PDF)</a>
                </center>
                
                <p>המסמך זמין גם במערכת הניהול תחת תיק המטופל.</p>
                
                <p><strong>צעדים הבאים:</strong></p>
                <ol>
                  <li>בדיקת האישור והמלצות הרופא</li>
                  <li>עדכון סטטוס הבקשה במערכת</li>
                  <li>תיאום המשאלה בהתאם למגבלות הרפואיות</li>
                </ol>
                
                <p>בברכה,<br>
                <strong>מערכת ניהול משאלות - עמותת משעול החיים</strong></p>
              </div>
              <div class="footer">
                <p><strong>עמותת משעול החיים (ע״ר 580767721) – נותנים כבוד לחיים</strong></p>
                <p>office@wol.org.il | טלפון: 051-558-5160</p>
                <p><a href="https://wol.org.il" style="color: #28a745;">www.wol.org.il</a></p>
              </div>
            </div>
          </body>
          </html>
        `,
      }),
    });

    const result = await emailResponse.json();
    console.log("Confirmation email sent:", result);

    return new Response(JSON.stringify(result), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        ...corsHeaders,
      },
    });
  } catch (error: any) {
    console.error("Error in send-doctor-approval-confirmation function:", error);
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