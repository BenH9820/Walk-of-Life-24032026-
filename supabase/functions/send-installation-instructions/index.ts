import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface InstallInstructionsRequest {
  recipientEmail: string;
  installUrl: string;
  appName: string;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { recipientEmail, installUrl, appName }: InstallInstructionsRequest = await req.json();

    console.log("Sending installation instructions to:", recipientEmail);

    // Send email to office@wol.org.il with installation instructions using Resend API
    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "עמותת משעול החיים <office@wol.org.il>",
        to: [recipientEmail],
        subject: `[לשליחה ל-office@wol.org.il] הנחיות התקנה - ${appName}`,
        html: `
          <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <h1 style="color: #7E22CE; margin-bottom: 20px;">🌟 הנחיות התקנת אפליקציית ${appName}</h1>
            
            <div style="background: #f5f5f5; padding: 15px; border-radius: 8px; margin: 20px 0;">
              <p style="margin: 0; font-size: 14px;"><strong>נשלח עבור:</strong> ${recipientEmail}</p>
            </div>

            <h2 style="color: #333; margin-top: 30px;">שלב 1: כניסה לאתר</h2>
            <p style="font-size: 16px; line-height: 1.6;">היכנס לקישור הבא מהמכשיר הנייד שלך:</p>
            <p style="text-align: center; margin: 20px 0;">
              <a href="${installUrl}" 
                 style="display: inline-block; background: #7E22CE; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; font-size: 18px; font-weight: bold;">
                👉 לחץ כאן להתקנה
              </a>
            </p>
            <p style="text-align: center; font-size: 14px; color: #666;">
              או העתק את הקישור: <br>
              <code style="background: #f5f5f5; padding: 5px 10px; border-radius: 4px;">${installUrl}</code>
            </p>

            <h2 style="color: #333; margin-top: 30px;">שלב 2: התקנה</h2>
            
            <div style="background: #e8f5e9; padding: 15px; border-radius: 8px; margin: 15px 0;">
              <h3 style="color: #2e7d32; margin-top: 0;">📱 במכשירי Android:</h3>
              <ol style="margin: 10px 0; padding-right: 20px;">
                <li style="margin-bottom: 8px;">לחץ על כפתור "הורד לטלפון"</li>
                <li style="margin-bottom: 8px;">אשר את ההתקנה</li>
                <li style="margin-bottom: 8px;">האפליקציה תופיע במסך הבית</li>
              </ol>
            </div>

            <div style="background: #e3f2fd; padding: 15px; border-radius: 8px; margin: 15px 0;">
              <h3 style="color: #1565c0; margin-top: 0;">🍎 במכשירי iPhone:</h3>
              <ol style="margin: 10px 0; padding-right: 20px;">
                <li style="margin-bottom: 8px;">פתח את הדף בדפדפן Safari</li>
                <li style="margin-bottom: 8px;">לחץ על כפתור השיתוף למטה (ריבוע עם חץ למעלה)</li>
                <li style="margin-bottom: 8px;">גלול למטה ובחר "הוסף למסך הבית"</li>
                <li style="margin-bottom: 8px;">לחץ על "הוסף" בפינה הימנית העליונה</li>
              </ol>
            </div>

            <h2 style="color: #333; margin-top: 30px;">שלב 3: שימוש באפליקציה</h2>
            <p style="font-size: 16px; line-height: 1.6;">
              ✅ לאחר ההתקנה, תוכל לפתוח את האפליקציה ישירות ממסך הבית של הטלפון שלך.<br>
              💡 האפליקציה פועלת גם במצב לא מקוון!
            </p>

            <hr style="margin: 30px 0; border: none; border-top: 1px solid #ddd;">
            
            <div style="text-align: center; color: #666; font-size: 14px;">
              <p style="margin: 10px 0;">
                📞 <strong>לשאלות:</strong> צור קשר דרך האתר<br>
                ✉️ <strong>דוא"ל:</strong> office@wol.org.il<br>
                🌐 <strong>אתר:</strong> <a href="https://wol.org.il" style="color: #7E22CE;">wol.org.il</a>
              </p>
              <p style="margin-top: 20px; color: #999; font-size: 12px;">
                עמותת רגעי אור - לצד מטופלי סרטן ומשפחותיהם
              </p>
            </div>
          </div>
        `,
      }),
    });

    if (!emailResponse.ok) {
      const errorText = await emailResponse.text();
      console.error("Resend API error:", errorText);
      throw new Error(`Failed to send email: ${errorText}`);
    }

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
    console.error("Error in send-installation-instructions function:", error);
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
