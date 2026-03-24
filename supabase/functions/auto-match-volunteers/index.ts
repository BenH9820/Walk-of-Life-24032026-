import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// Map event types to most relevant volunteer specialties
const eventTypeToSpecialties: Record<string, string[]> = {
  last_wish: ["other", "driver", "musician", "social_worker"],
  welfare_activity: ["social_worker", "psychologist", "therapist"],
  visit: ["other", "social_worker", "therapist"],
  emotional_therapy: ["psychologist", "therapist", "social_worker"],
  paramedical_therapy: ["therapist", "doctor", "manicurist", "hairdresser"],
  other: ["other", "social_worker", "driver"],
};

const eventTypeLabels: Record<string, string> = {
  last_wish: "הגשמת משאלה אחרונה",
  welfare_activity: "פעילות רווחה",
  visit: "ביקור",
  emotional_therapy: "טיפול רגשי",
  paramedical_therapy: "טיפול פרא-רפואי",
  other: "אחר",
};

const regionLabels: Record<string, string> = {
  north: "צפון",
  center: "מרכז",
  south: "דרום",
  jerusalem: "ירושלים",
  haifa: "חיפה",
  sharon: "שרון",
};

serve(async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    console.log("Auto-match volunteers: checking unassigned events...");
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Find events in "waiting_assignment" status with no assigned volunteers
    const { data: events, error: eventsErr } = await supabase
      .from("events")
      .select("id, event_type, region, requested_date, requested_time, city, event_description, patient_id")
      .eq("status", "waiting_assignment")
      .order("requested_date", { ascending: true })
      .limit(10);

    if (eventsErr) throw eventsErr;

    if (!events || events.length === 0) {
      console.log("No unassigned events found.");
      return new Response(
        JSON.stringify({ success: true, matched: 0, message: "No unassigned events" }),
        { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    console.log(`Found ${events.length} unassigned events`);
    let matchedCount = 0;
    let notifiedCount = 0;

    for (const event of events) {
      // Check if volunteers are already assigned
      const { data: existingAssignments } = await supabase
        .from("event_volunteers")
        .select("id")
        .eq("event_id", event.id)
        .limit(1);

      if (existingAssignments && existingAssignments.length > 0) {
        console.log(`Event ${event.id} already has volunteers assigned, skipping`);
        continue;
      }

      // Get preferred specialties for this event type
      const preferredSpecialties = eventTypeToSpecialties[event.event_type] || ["other"];

      // Find matching active volunteers in same region, preferring matching specialty
      const { data: volunteers, error: volErr } = await supabase
        .from("volunteer_specialists")
        .select("*")
        .eq("is_active", true)
        .eq("region", event.region)
        .in("specialty", preferredSpecialties)
        .limit(5);

      if (volErr) {
        console.error(`Error finding volunteers for event ${event.id}:`, volErr);
        continue;
      }

      if (!volunteers || volunteers.length === 0) {
        // Fallback: any active volunteer in the region
        const { data: fallbackVols } = await supabase
          .from("volunteer_specialists")
          .select("*")
          .eq("is_active", true)
          .eq("region", event.region)
          .limit(3);

        if (!fallbackVols || fallbackVols.length === 0) {
          console.log(`No volunteers found for event ${event.id} in region ${event.region}`);
          continue;
        }

        // Notify staff that only non-specialty volunteers available
        console.log(`Only fallback volunteers found for event ${event.id}`);
      }

      const matchedVolunteers = volunteers && volunteers.length > 0 ? volunteers : [];

      // Assign top volunteer and notify
      if (matchedVolunteers.length > 0) {
        const bestMatch = matchedVolunteers[0];

        // Insert assignment
        const { error: assignErr } = await supabase
          .from("event_volunteers")
          .insert({
            event_id: event.id,
            volunteer_id: bestMatch.id,
            confirmed: false,
          });

        if (assignErr) {
          console.error(`Failed to assign volunteer ${bestMatch.id} to event ${event.id}:`, assignErr);
          continue;
        }

        matchedCount++;
        console.log(`✅ Matched ${bestMatch.full_name} to event ${event.id}`);

        // Send notification email to volunteer if they have email
        if (bestMatch.email && RESEND_API_KEY) {
          try {
            const eventDate = new Date(event.requested_date).toLocaleDateString('he-IL');
            const emailRes = await fetch("https://api.resend.com/emails", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${RESEND_API_KEY}`,
              },
              body: JSON.stringify({
                from: "עמותת משעול החיים <office@wol.org.il>",
                to: [bestMatch.email],
                subject: `שיוך לאירוע חדש - ${eventTypeLabels[event.event_type] || event.event_type}`,
                html: `
                  <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #ffffff;">
                    <div style="text-align: center; padding: 30px 20px 20px; background: linear-gradient(135deg, #581c87, #7c3aed); border-radius: 8px 8px 0 0;">
                      <img src="https://psadeapcstjlyrmdshxw.supabase.co/storage/v1/object/public/email-assets/logo-main.png?v=1" alt="משעול החיים" style="height: 80px; margin-bottom: 10px;" />
                      <h1 style="color: #ffffff; margin: 0; font-size: 22px;">שיוך לאירוע חדש</h1>
                    </div>
                    <div style="padding: 30px 20px;">
                      <p style="font-size: 16px; line-height: 1.8; color: #333;">שלום ${bestMatch.full_name},</p>
                      <p style="font-size: 16px; line-height: 1.8; color: #333;">שויכת לאירוע חדש של העמותה. להלן הפרטים:</p>
                      <div style="background-color: #f3e8ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
                        <p style="margin: 8px 0; color: #333;"><strong>סוג אירוע:</strong> ${eventTypeLabels[event.event_type] || event.event_type}</p>
                        <p style="margin: 8px 0; color: #333;"><strong>תאריך:</strong> ${eventDate}</p>
                        <p style="margin: 8px 0; color: #333;"><strong>שעה:</strong> ${event.requested_time}</p>
                        <p style="margin: 8px 0; color: #333;"><strong>עיר:</strong> ${event.city}</p>
                        <p style="margin: 8px 0; color: #333;"><strong>אזור:</strong> ${regionLabels[event.region] || event.region}</p>
                        ${event.event_description ? `<p style="margin: 8px 0; color: #333;"><strong>תיאור:</strong> ${event.event_description}</p>` : ''}
                      </div>
                      <p style="font-size: 16px; line-height: 1.8; color: #333;">
                        אנא אשר/י את השתתפותך בהקדם האפשרי על ידי יצירת קשר עם המשרד.
                      </p>
                      <p style="font-size: 16px; line-height: 1.8; color: #333; margin-top: 25px;">
                        בתודה,<br><strong>צוות משעול החיים</strong>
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
              notifiedCount++;
              console.log(`📧 Notification sent to ${bestMatch.full_name}`);
            }
          } catch (emailErr) {
            console.error(`Failed to notify ${bestMatch.full_name}:`, emailErr);
          }

          await new Promise(r => setTimeout(r, 600));
        }
      }
    }

    console.log(`Auto-match complete: ${matchedCount} matched, ${notifiedCount} notified`);

    return new Response(
      JSON.stringify({ success: true, matched: matchedCount, notified: notifiedCount }),
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  } catch (error: any) {
    console.error("Error in auto-match-volunteers:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
});
