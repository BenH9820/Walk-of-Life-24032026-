import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface PowerOfAttorneyRequest {
  patient_name: string;
  attorney_name: string;
  patient_email: string;
  pdf_url: string;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { patient_name, attorney_name, patient_email, pdf_url }: PowerOfAttorneyRequest = await req.json();

    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "עמותת משעול החיים <onboarding@resend.dev>",
        to: ["office@wol.org.il"],
        cc: [patient_email],
        subject: "אישור ייפוי כוח – עמותת משעול החיים",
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
              color: white;
              text-decoration: none;
              border-radius: 6px;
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
              <h1>ייפוי כוח - אישור קבלה</h1>
            </div>
            <div class="content">
              <p>שלום ${patient_name},</p>
              
              <p>העמותה קיבלה את טופס ייפוי הכוח שלך בהצלחה.</p>
              
              <p><strong>פרטי הטופס:</strong></p>
              <ul>
                <li>שם המטופל/ת: ${patient_name}</li>
                <li>שם מיופה הכוח: ${attorney_name}</li>
                <li>תאריך קבלה: ${new Date().toLocaleDateString('he-IL')}</li>
              </ul>
              
              <p>המסמך ישמש לצורך תיאום המשאלה בלבד, ואינו מהווה ייפוי כוח כללי לפי חוק.</p>
              
              <p>מצורף עותק PDF לחתימתך:</p>
              <a href="${pdf_url}" class="button">הורד את המסמך</a>
              
              <p><strong>חשוב:</strong></p>
              <ul>
                <li>ייפוי הכוח תקף עד להשלמת המשאלה או למועד שצוין בטופס</li>
                <li>ניתן לבטל את ייפוי הכוח בכל עת בהודעה בכתב לעמותה</li>
                <li>מימוש ייפוי הכוח כפוף להצגת תעודת זהות ואימות זהות</li>
              </ul>
              
              <p>בכבוד, חמלה ואהבה,<br>
              <strong>צוות עמותת משעול החיים</strong></p>
            </div>
            <div class="footer">
              <p><strong>עמותת משעול החיים (ע״ר 580767721) – נותנים כבוד לחיים</strong></p>
              <p>טלפון: 051-558-5160 | דוא״ל: office@wol.org.il</p>
              <p><a href="https://wol.org.il" style="color: #1aa3b4;">www.wol.org.il</a></p>
            </div>
          </div>
        </body>
        </html>
      `,
      }),
    });

    const result = await emailResponse.json();
    console.log("Email sent successfully:", result);

    return new Response(JSON.stringify(result), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        ...corsHeaders,
      },
    });
  } catch (error: any) {
    console.error("Error in send-power-of-attorney function:", error);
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