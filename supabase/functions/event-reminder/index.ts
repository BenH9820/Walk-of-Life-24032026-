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
    console.log("Event reminder: checking events tomorrow...");
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Get tomorrow's date in ISO format
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];

    // Find events happening tomorrow that aren't cancelled/completed
    const { data: events, error: eventsErr } = await supabase
      .from("events")
      .select("id, event_type, requested_date, requested_time, city, address, event_description")
      .eq("requested_date", tomorrowStr)
      .not("status", "in", '("cancelled","completed")')
      .limit(50);

    if (eventsErr) throw eventsErr;

    if (!events || events.length === 0) {
      console.log("No events tomorrow.");
      return new Response(
        JSON.stringify({ success: true, reminders_sent: 0, message: "No events tomorrow" }),
        { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    console.log(`Found ${events.length} events tomorrow`);
    let sent = 0;

    for (const event of events) {
      // Get assigned volunteers for this event
      const { data: assignments } = await supabase
        .from("event_volunteers")
        .select("volunteer_id")
        .eq("event_id", event.id);

      if (!assignments || assignments.length === 0) continue;

      const volunteerIds = assignments.map(a => a.volunteer_id);
      const { data: volunteers } = await supabase
        .from("volunteer_specialists")
        .select("id, full_name, email, phone")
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
              subject: `⏰ תזכורת: אירוע מחר - ${eventTypeLabels[event.event_type] || event.event_type}`,
              html: `
                <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #ffffff;">
                  <div style="text-align: center; padding: 30px 20px 20px; background: linear-gradient(135deg, #581c87, #7c3aed); border-radius: 8px 8px 0 0;">
                    <img src="https://psadeapcstjlyrmdshxw.supabase.co/storage/v1/object/public/email-assets/logo-main.png?v=1" alt="משעול החיים" style="height: 80px; margin-bottom: 10px;" />
                    <h1 style="color: #ffffff; margin: 0; font-size: 22px;">⏰ תזכורת לאירוע מחר</h1>
                  </div>
                  <div style="padding: 30px 20px;">
                    <p style="font-size: 16px; line-height: 1.8; color: #333;">שלום ${vol.full_name},</p>
                    <p style="font-size: 16px; line-height: 1.8; color: #333;">תזכורת שמחר מתקיים אירוע שאת/ה משויך/ת אליו:</p>
                    <div style="background-color: #fef3c7; padding: 20px; border-radius: 8px; margin: 20px 0; border-right: 4px solid #f59e0b;">
                      <p style="margin: 8px 0; color: #333;"><strong>📋 סוג:</strong> ${eventTypeLabels[event.event_type] || event.event_type}</p>
                      <p style="margin: 8px 0; color: #333;"><strong>📅 תאריך:</strong> ${eventDate}</p>
                      <p style="margin: 8px 0; color: #333;"><strong>🕐 שעה:</strong> ${event.requested_time}</p>
                      <p style="margin: 8px 0; color: #333;"><strong>📍 כתובת:</strong> ${event.address}, ${event.city}</p>
                      ${event.event_description ? `<p style="margin: 8px 0; color: #333;"><strong>📝 תיאור:</strong> ${event.event_description}</p>` : ''}
                    </div>
                    <p style="font-size: 14px; color: #666; margin-top: 20px;">
                      לשאלות או שינויים, ניתן לפנות למשרד: 051-558-5368
                    </p>
                    <p style="font-size: 16px; color: #333; margin-top: 25px;">
                      תודה על ההתנדבות! 💜<br><strong>צוות משעול החיים</strong>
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
            console.log(`📧 Reminder sent to ${vol.full_name}`);
          }
        } catch (err) {
          console.error(`Failed to send reminder to ${vol.full_name}:`, err);
        }

        await new Promise(r => setTimeout(r, 600));
      }
    }

    console.log(`Event reminders complete: ${sent} sent`);

    return new Response(
      JSON.stringify({ success: true, reminders_sent: sent }),
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  } catch (error: any) {
    console.error("Error in event-reminder:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
});
