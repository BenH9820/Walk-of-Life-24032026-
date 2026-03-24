import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    console.log("Generating staff activity digest...");
    const supabase = createClient(supabaseUrl, supabaseKey);

    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const periodStart = thirtyDaysAgo.toISOString();

    // Gather stats
    const [wishes, events, donations, volunteers, ambulances, feedback, inKind] = await Promise.all([
      supabase.from("wish_applications").select("id, status", { count: "exact" }).gte("created_at", periodStart),
      supabase.from("events").select("id, status", { count: "exact" }).gte("created_at", periodStart),
      supabase.from("donors").select("id, donation_amount", { count: "exact" }).gte("created_at", periodStart),
      supabase.from("volunteer_registrations").select("id", { count: "exact" }).gte("created_at", periodStart),
      supabase.from("ambulance_requests").select("id, status", { count: "exact" }).gte("created_at", periodStart),
      supabase.from("family_feedback_surveys").select("id, status", { count: "exact" }).gte("created_at", periodStart),
      supabase.from("in_kind_donations").select("id", { count: "exact" }).gte("created_at", periodStart),
    ]);

    const totalDonations = donations.data?.reduce((sum, d) => sum + (d.donation_amount || 0), 0) || 0;
    const completedWishes = wishes.data?.filter(w => w.status === "completed").length || 0;
    const completedEvents = events.data?.filter(e => e.status === "completed").length || 0;
    const completedFeedback = feedback.data?.filter(f => f.status === "completed").length || 0;

    const now = new Date();
    const monthNames = ["ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני", "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"];
    const monthLabel = monthNames[now.getMonth()] + " " + now.getFullYear();

    const digestHtml = `
      <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #ffffff;">
        <div style="text-align: center; padding: 30px 20px 20px; background: linear-gradient(135deg, #581c87, #7c3aed); border-radius: 8px 8px 0 0;">
          <img src="https://psadeapcstjlyrmdshxw.supabase.co/storage/v1/object/public/email-assets/logo-main.png?v=1" alt="משעול החיים" style="height: 80px; margin-bottom: 10px;" />
          <h1 style="color: #ffffff; margin: 0; font-size: 22px;">📊 סיכום חודשי - ${monthLabel}</h1>
        </div>
        <div style="padding: 30px 20px;">
          <p style="font-size: 16px; line-height: 1.8; color: #333;">שלום צוות,</p>
          <p style="font-size: 16px; line-height: 1.8; color: #333;">להלן סיכום הפעילות של 30 הימים האחרונים:</p>
          
          <table style="width: 100%; border-collapse: collapse; margin: 25px 0;">
            <tr style="background-color: #f3e8ff;">
              <td style="padding: 12px 15px; border: 1px solid #e5e7eb; font-weight: 600; color: #581c87;">🌟 משאלות</td>
              <td style="padding: 12px 15px; border: 1px solid #e5e7eb; text-align: center;">${wishes.count || 0} חדשות</td>
              <td style="padding: 12px 15px; border: 1px solid #e5e7eb; text-align: center; color: #16a34a;">${completedWishes} הושלמו</td>
            </tr>
            <tr>
              <td style="padding: 12px 15px; border: 1px solid #e5e7eb; font-weight: 600; color: #581c87;">🎉 אירועים</td>
              <td style="padding: 12px 15px; border: 1px solid #e5e7eb; text-align: center;">${events.count || 0} חדשים</td>
              <td style="padding: 12px 15px; border: 1px solid #e5e7eb; text-align: center; color: #16a34a;">${completedEvents} הושלמו</td>
            </tr>
            <tr style="background-color: #f3e8ff;">
              <td style="padding: 12px 15px; border: 1px solid #e5e7eb; font-weight: 600; color: #581c87;">🚑 הסעות</td>
              <td style="padding: 12px 15px; border: 1px solid #e5e7eb; text-align: center;" colspan="2">${ambulances.count || 0} בקשות</td>
            </tr>
            <tr>
              <td style="padding: 12px 15px; border: 1px solid #e5e7eb; font-weight: 600; color: #581c87;">💰 תרומות</td>
              <td style="padding: 12px 15px; border: 1px solid #e5e7eb; text-align: center;">${donations.count || 0} תורמים</td>
              <td style="padding: 12px 15px; border: 1px solid #e5e7eb; text-align: center; color: #16a34a;">₪${totalDonations.toLocaleString()}</td>
            </tr>
            <tr style="background-color: #f3e8ff;">
              <td style="padding: 12px 15px; border: 1px solid #e5e7eb; font-weight: 600; color: #581c87;">🤝 מתנדבים חדשים</td>
              <td style="padding: 12px 15px; border: 1px solid #e5e7eb; text-align: center;" colspan="2">${volunteers.count || 0} נרשמו</td>
            </tr>
            <tr>
              <td style="padding: 12px 15px; border: 1px solid #e5e7eb; font-weight: 600; color: #581c87;">🎁 תרומות בעין</td>
              <td style="padding: 12px 15px; border: 1px solid #e5e7eb; text-align: center;" colspan="2">${inKind.count || 0} חדשות</td>
            </tr>
            <tr style="background-color: #f3e8ff;">
              <td style="padding: 12px 15px; border: 1px solid #e5e7eb; font-weight: 600; color: #581c87;">📝 משובים</td>
              <td style="padding: 12px 15px; border: 1px solid #e5e7eb; text-align: center;">${feedback.count || 0} נשלחו</td>
              <td style="padding: 12px 15px; border: 1px solid #e5e7eb; text-align: center; color: #16a34a;">${completedFeedback} מולאו</td>
            </tr>
          </table>

          <p style="font-size: 14px; color: #666; margin-top: 20px;">
            דוח זה נשלח אוטומטית מדי חודש. לצפייה בנתונים מפורטים, היכנסו ל<a href="https://wol.org.il/staff/kpi" style="color: #7c3aed;">לוח KPI</a>.
          </p>
          <p style="font-size: 16px; color: #333; margin-top: 25px;">
            בהצלחה! 💜<br><strong>מערכת משעול החיים</strong>
          </p>
        </div>
        <div style="text-align: center; padding: 20px; background-color: #f3f4f6; border-radius: 0 0 8px 8px; border-top: 1px solid #e5e7eb;">
          <p style="color: #888; font-size: 12px; margin: 0;">דוח אוטומטי | משעול החיים</p>
        </div>
      </div>
    `;

    // Send to office
    const emailRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "עמותת משעול החיים <office@wol.org.il>",
        to: ["office@wol.org.il"],
        subject: `📊 סיכום חודשי - ${monthLabel} | משעול החיים`,
        html: digestHtml,
      }),
    });

    const sent = emailRes.ok;
    console.log(`Staff digest ${sent ? "sent" : "failed"}`);

    return new Response(
      JSON.stringify({
        success: true,
        sent,
        stats: {
          wishes: wishes.count || 0,
          completedWishes,
          events: events.count || 0,
          completedEvents,
          donors: donations.count || 0,
          totalDonations,
          volunteers: volunteers.count || 0,
          ambulances: ambulances.count || 0,
          inKindDonations: inKind.count || 0,
          feedbackSent: feedback.count || 0,
          feedbackCompleted: completedFeedback,
        },
      }),
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  } catch (error: any) {
    console.error("Error in staff-activity-digest:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
});
