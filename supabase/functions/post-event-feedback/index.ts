import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const eventTypeLabels: Record<string, string> = {
  last_wish: "הגשמת משאלה אחרונה",
  welfare_activity: "פעילות רווחה",
  visit: "ביקור",
  emotional_therapy: "טיפול רגשי",
  paramedical_therapy: "טיפול פרא-רפואי",
  other: "אחר",
};

serve(async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    console.log("Post-event feedback: checking recently completed events...");
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Find events completed in the last 24 hours that don't have volunteer feedback
    const oneDayAgo = new Date();
    oneDayAgo.setDate(oneDayAgo.getDate() - 1);

    const { data: events, error: eventsErr } = await supabase
      .from("events")
      .select("id, event_type, requested_date, city, event_description, completed_at, volunteer_feedback")
      .eq("status", "completed")
      .gte("completed_at", oneDayAgo.toISOString())
      .is("volunteer_feedback", null)
      .limit(20);

    if (eventsErr) throw eventsErr;

    if (!events || events.length === 0) {
      console.log("No recently completed events needing feedback.");
      return new Response(
        JSON.stringify({ success: true, requests_sent: 0, message: "No events needing feedback" }),
        { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    console.log(`Found ${events.length} completed events needing volunteer feedback`);
    let sent = 0;

    for (const event of events) {
      // Get assigned volunteers
      const { data: assignments } = await supabase
        .from("event_volunteers")
        .select("volunteer_id")
        .eq("event_id", event.id);

      if (!assignments || assignments.length === 0) continue;

      const volunteerIds = assignments.map(a => a.volunteer_id);
      const { data: volunteers } = await supabase
        .from("volunteer_specialists")
        .select("id, full_name, email")
        .in("id", volunteerIds)
        .not("email", "is", null);

      if (!volunteers || volunteers.length === 0) continue;

      const eventDate = new Date(event.requested_date).toLocaleDateString('he-IL');

      for (const vol of volunteers) {
        if (!vol.email) continue;

        try {
          const emailRes = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${RESEND_API_KEY}`,
            },
            body: JSON.stringify({
              from: "עמותת משעול החיים <office@wol.org.il>",
              to: [vol.email],
              subject: `📝 בקשת משוב - ${eventTypeLabels[event.event_type] || event.event_type} (${eventDate})`,
              html: `
                <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #ffffff;">
                  <div style="text-align: center; padding: 30px 20px 20px; background: linear-gradient(135deg, #581c87, #7c3aed); border-radius: 8px 8px 0 0;">
                    <img src="https://psadeapcstjlyrmdshxw.supabase.co/storage/v1/object/public/email-assets/logo-main.png?v=1" alt="משעול החיים" style="height: 80px; margin-bottom: 10px;" />
                    <h1 style="color: #ffffff; margin: 0; font-size: 22px;">📝 איך היה?</h1>
                  </div>
                  <div style="padding: 30px 20px;">
                    <p style="font-size: 16px; line-height: 1.8; color: #333;">שלום ${vol.full_name},</p>
                    <p style="font-size: 16px; line-height: 1.8; color: #333;">
                      תודה רבה על השתתפותך באירוע <strong>${eventTypeLabels[event.event_type] || event.event_type}</strong> 
                      שהתקיים ב-${eventDate} ב${event.city}.
                    </p>
                    <p style="font-size: 16px; line-height: 1.8; color: #333;">
                      המשוב שלך חשוב לנו מאוד ועוזר לנו לשפר את השירות. נשמח אם תענה על מספר שאלות קצרות:
                    </p>
                    <div style="background-color: #f3e8ff; padding: 25px; border-radius: 8px; margin: 25px 0; text-align: center;">
                      <p style="margin: 0 0 15px 0; color: #581c87; font-size: 16px; font-weight: 600;">
                        אנא שלח/י לנו משוב קצר במייל חוזר או בוואטסאפ:
                      </p>
                      <p style="margin: 5px 0; color: #333;">1. איך הרגשת באירוע? (1-5)</p>
                      <p style="margin: 5px 0; color: #333;">2. האם הציוד/לוגיסטיקה היו מספיקים?</p>
                      <p style="margin: 5px 0; color: #333;">3. מה ניתן לשפר?</p>
                      <p style="margin: 5px 0; color: #333;">4. הערות נוספות</p>
                    </div>
                    <div style="text-align: center; margin: 25px 0;">
                      <a href="https://wa.me/972515585368?text=${encodeURIComponent(`משוב אירוע ${eventDate} - ${eventTypeLabels[event.event_type] || event.event_type}\n\n1. הרגשה (1-5): \n2. ציוד/לוגיסטיקה: \n3. מה לשפר: \n4. הערות: `)}" 
                        style="display: inline-block; background: #25D366; color: white; padding: 12px 30px; border-radius: 8px; text-decoration: none; font-size: 16px; font-weight: 600;">
                        💬 שלח משוב בוואטסאפ
                      </a>
                    </div>
                    <p style="font-size: 16px; color: #333; margin-top: 25px;">
                      תודה על ההתנדבות ועל הזמן שלך! 💜<br><strong>צוות משעול החיים</strong>
                    </p>
                  </div>
                  <div style="text-align: center; padding: 20px; background-color: #f3f4f6; border-radius: 0 0 8px 8px; border-top: 1px solid #e5e7eb;">
                    <p style="color: #888; font-size: 12px; margin: 0;">
                      📧 <a href="mailto:office@wol.org.il" style="color: #7c3aed;">office@wol.org.il</a> | 📞 051-558-5368
                    </p>
                  </div>
                </div>
              `,
            }),
          });

          if (emailRes.ok) {
            sent++;
            console.log(`📧 Feedback request sent to ${vol.full_name}`);
          }
        } catch (err) {
          console.error(`Failed to send feedback request to ${vol.full_name}:`, err);
        }

        await new Promise(r => setTimeout(r, 600));
      }
    }

    console.log(`Post-event feedback complete: ${sent} requests sent`);

    return new Response(
      JSON.stringify({ success: true, requests_sent: sent }),
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  } catch (error: any) {
    console.error("Error in post-event-feedback:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
});
