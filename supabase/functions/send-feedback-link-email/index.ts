import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

interface RequestBody {
  recipientEmail: string;
  recipientName: string;
  feedbackType: "family" | "institutional";
  feedbackUrl: string;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { recipientEmail, recipientName, feedbackType, feedbackUrl }: RequestBody = await req.json();

    console.log("Sending feedback link email:", { recipientEmail, recipientName, feedbackType });

    const isFamily = feedbackType === "family";
    const feedbackTitle = isFamily ? "שאלון משוב למשפחה" : "שאלון משוב מוסדי";
    const intro = isFamily 
      ? "תודה שבחרתם בעמותת משעול החיים ללוות אתכם ואת יקירכם. המשוב שלכם חשוב לנו מאוד ויעזור לנו להמשיך לתמוך במשפחות נוספות."
      : "תודה על שיתוף הפעולה עם עמותת משעול החיים. המשוב שלכם חשוב לנו מאוד ויעזור לנו לשפר את השירות והשותפות עם מוסדות רפואיים.";

    const emailHtml = `
      <!DOCTYPE html>
      <html dir="rtl" lang="he">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 0; direction: rtl; background-color: #f5f5f5;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff;">
          <!-- Header with Logo -->
          <div style="text-align: center; padding: 30px 20px 20px; background: linear-gradient(135deg, #581c87, #7c3aed); border-radius: 8px 8px 0 0;">
            <img src="https://wol.org.il/assets/logo-purple-no-bg.png" alt="משעול החיים" style="height: 80px; margin-bottom: 10px;" />
            <h1 style="color: #ffffff; margin: 0; font-size: 22px;">${feedbackTitle}</h1>
          </div>

          <!-- Content -->
          <div style="padding: 30px 25px;">
            <p style="font-size: 16px; line-height: 1.8; color: #333;">שלום ${recipientName},</p>
            
            <p style="font-size: 16px; line-height: 1.8; color: #333;">${intro}</p>
            
            <p style="font-size: 16px; line-height: 1.8; color: #333;">השאלון לוקח כ-3 דקות בלבד.</p>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${feedbackUrl}" style="display: inline-block; background: linear-gradient(135deg, #581c87, #7c3aed); color: #ffffff; padding: 15px 40px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 16px;">למילוי השאלון - לחצו כאן</a>
            </div>
            
            <p style="font-size: 13px; color: #888;">
              או העתיקו את הקישור הבא לדפדפן:<br>
              <a href="${feedbackUrl}" style="color: #7c3aed;">${feedbackUrl}</a>
            </p>
            
            <p style="font-size: 16px; line-height: 1.8; color: #333;">
              תודה רבה על הזמן ועל השיתוף,<br>
              <strong>צוות משעול החיים</strong>
            </p>
          </div>

          <!-- Footer -->
          <div style="text-align: center; padding: 20px; background-color: #f3f4f6; border-radius: 0 0 8px 8px; border-top: 1px solid #e5e7eb;">
            <p style="color: #666; font-size: 13px; margin: 0;">
              עמותת משעול החיים - פועלת לקידום ותמיכה באיכות חייהם וזכויותיהם של חולים בגירים הנוטים למות ובני משפחותיהם
            </p>
            <p style="color: #888; font-size: 12px; margin: 8px 0 0;">
              📧 <a href="mailto:office@wol.org.il" style="color: #7c3aed;">office@wol.org.il</a> | 
              📞 051-558-5368 | 
              🌐 <a href="https://wol.org.il" style="color: #7c3aed;">wol.org.il</a>
            </p>
          </div>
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
        from: "עמותת משעול החיים <office@wol.org.il>",
        to: [recipientEmail],
        subject: `${feedbackTitle} - עמותת משעול החיים`,
        html: emailHtml,
      }),
    });

    if (!res.ok) {
      const error = await res.text();
      throw new Error(`Failed to send email: ${error}`);
    }

    const data = await res.json();
    console.log("Email sent successfully:", data);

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
    console.error("Error in send-feedback-link-email function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 500,
      }
    );
  }
});
