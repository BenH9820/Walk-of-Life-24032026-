import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const statusLabels: Record<string, string> = {
  draft: "טיוטה",
  submitted: "הוגשה",
  under_review: "בבדיקה",
  approved: "אושרה",
  in_progress: "בטיפול",
  completed: "הושלמה",
  cancelled: "בוטלה",
};

serve(async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { wishId, newStatus, patientEmail, patientName } = await req.json();

    if (!wishId || !newStatus) {
      return new Response(
        JSON.stringify({ success: false, error: "Missing wishId or newStatus" }),
        { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    console.log(`Wish status notification: ${wishId} -> ${newStatus}`);
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Get wish details if email not provided
    let email = patientEmail;
    let name = patientName;
    if (!email) {
      const { data: wish } = await supabase
        .from("wish_applications")
        .select("patient_email, patient_name")
        .eq("id", wishId)
        .single();
      
      email = wish?.patient_email;
      name = wish?.patient_name;
    }

    if (!email) {
      console.log("No email found for wish, skipping notification");
      return new Response(
        JSON.stringify({ success: true, sent: false, reason: "no_email" }),
        { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    const statusLabel = statusLabels[newStatus] || newStatus;
    const statusColor = newStatus === "approved" || newStatus === "completed" 
      ? "#16a34a" 
      : newStatus === "cancelled" 
        ? "#dc2626" 
        : "#7c3aed";

    const statusEmoji = newStatus === "approved" ? "✅" 
      : newStatus === "completed" ? "🎉" 
      : newStatus === "cancelled" ? "❌" 
      : newStatus === "in_progress" ? "⏳" 
      : "📋";

    const emailRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "עמותת משעול החיים <office@wol.org.il>",
        to: [email],
        subject: `${statusEmoji} עדכון סטטוס משאלה - ${statusLabel}`,
        html: `
          <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #ffffff;">
            <div style="text-align: center; padding: 30px 20px 20px; background: linear-gradient(135deg, #581c87, #7c3aed); border-radius: 8px 8px 0 0;">
              <img src="https://psadeapcstjlyrmdshxw.supabase.co/storage/v1/object/public/email-assets/logo-main.png?v=1" alt="משעול החיים" style="height: 80px; margin-bottom: 10px;" />
              <h1 style="color: #ffffff; margin: 0; font-size: 22px;">עדכון סטטוס הבקשה</h1>
            </div>
            <div style="padding: 30px 20px;">
              <p style="font-size: 16px; line-height: 1.8; color: #333;">שלום ${name || ''},</p>
              <p style="font-size: 16px; line-height: 1.8; color: #333;">
                רצינו לעדכן אותך שסטטוס בקשת המשאלה שלך עודכן:
              </p>
              <div style="text-align: center; margin: 30px 0;">
                <div style="display: inline-block; background-color: ${statusColor}; color: white; padding: 15px 40px; border-radius: 50px; font-size: 20px; font-weight: 600;">
                  ${statusEmoji} ${statusLabel}
                </div>
              </div>
              ${newStatus === "approved" ? `
                <p style="font-size: 16px; line-height: 1.8; color: #333;">
                  🎉 המשאלה אושרה! הצוות שלנו יצור איתך קשר בהקדם לתיאום הפרטים.
                </p>
              ` : newStatus === "in_progress" ? `
                <p style="font-size: 16px; line-height: 1.8; color: #333;">
                  הצוות שלנו עובד על הגשמת המשאלה. נעדכן אותך כשיהיו התפתחויות נוספות.
                </p>
              ` : newStatus === "completed" ? `
                <p style="font-size: 16px; line-height: 1.8; color: #333;">
                  המשאלה הוגשמה! 🎉 אנו מקווים שחוויתם רגעים מיוחדים ובלתי נשכחים.
                </p>
              ` : `
                <p style="font-size: 16px; line-height: 1.8; color: #333;">
                  לשאלות נוספות, ניתן ליצור קשר עם המשרד.
                </p>
              `}
              <p style="font-size: 16px; line-height: 1.8; color: #333; margin-top: 25px;">
                בברכה,<br><strong>צוות משעול החיים</strong>
              </p>
            </div>
            <div style="text-align: center; padding: 20px; background-color: #f3f4f6; border-radius: 0 0 8px 8px; border-top: 1px solid #e5e7eb;">
              <p style="color: #888; font-size: 12px; margin: 0;">
                📧 <a href="mailto:office@wol.org.il" style="color: #7c3aed;">office@wol.org.il</a> | 
                📞 051-558-5368 | 
                🌐 <a href="https://wol.org.il" style="color: #7c3aed;">wol.org.il</a>
              </p>
            </div>
          </div>
        `,
      }),
    });

    const sent = emailRes.ok;
    if (sent) {
      console.log(`✅ Status notification sent to ${email} (${newStatus})`);
    } else {
      const err = await emailRes.text();
      console.error(`Failed to send status notification:`, err);
    }

    return new Response(
      JSON.stringify({ success: true, sent }),
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  } catch (error: any) {
    console.error("Error in wish-status-notification:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
});
