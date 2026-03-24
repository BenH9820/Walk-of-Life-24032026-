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
    console.log("Form pipeline check: scanning for expiring/stalled forms...");
    const supabase = createClient(supabaseUrl, supabaseKey);

    const results = {
      expiring_approvals: 0,
      stalled_wishes: 0,
      pending_forms: 0,
      staff_notified: 0,
    };

    // 1. Check doctor approvals expiring in next 2 days
    const twoDaysFromNow = new Date();
    twoDaysFromNow.setDate(twoDaysFromNow.getDate() + 2);
    const now = new Date();

    const { data: expiringApprovals } = await supabase
      .from("doctor_approvals")
      .select("id, patient_name, doctor_name, expires_at, status")
      .eq("status", "pending")
      .lte("expires_at", twoDaysFromNow.toISOString())
      .gte("expires_at", now.toISOString());

    if (expiringApprovals && expiringApprovals.length > 0) {
      results.expiring_approvals = expiringApprovals.length;
      console.log(`⚠️ Found ${expiringApprovals.length} doctor approvals expiring soon`);

      // Notify staff
      for (const approval of expiringApprovals) {
        const expiryDate = new Date(approval.expires_at).toLocaleDateString('he-IL');
        await supabase.from("staff_notifications").insert({
          title: "⚠️ אישור רופא עומד לפוג",
          message: `אישור רופא ד"ר ${approval.doctor_name} עבור ${approval.patient_name} פג תוקף ב-${expiryDate}`,
          type: "warning",
          is_broadcast: true,
          link_url: "/admin/doctor-approvals",
        });
        results.staff_notified++;
      }
    }

    // 2. Check wish applications stuck in "draft" for more than 7 days
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const { data: stalledWishes } = await supabase
      .from("wish_applications")
      .select("id, patient_name, status, created_at, submitter_type")
      .eq("status", "draft")
      .lte("created_at", sevenDaysAgo.toISOString())
      .limit(20);

    if (stalledWishes && stalledWishes.length > 0) {
      results.stalled_wishes = stalledWishes.length;
      console.log(`📋 Found ${stalledWishes.length} stalled wish applications`);

      // Single notification for all stalled wishes
      await supabase.from("staff_notifications").insert({
        title: "📋 משאלות תקועות בטיוטה",
        message: `${stalledWishes.length} בקשות משאלה בסטטוס טיוטה מעל 7 ימים. יש לבדוק ולטפל.`,
        type: "info",
        is_broadcast: true,
        link_url: "/staff/wishes",
      });
      results.staff_notified++;
    }

    // 3. Check pending form links that haven't been used within 5 days
    const fiveDaysAgo = new Date();
    fiveDaysAgo.setDate(fiveDaysAgo.getDate() - 5);

    const { data: pendingForms } = await supabase
      .from("form_links")
      .select("id, form_type, patient_name, created_at, status")
      .eq("status", "pending")
      .lte("created_at", fiveDaysAgo.toISOString())
      .limit(20);

    if (pendingForms && pendingForms.length > 0) {
      results.pending_forms = pendingForms.length;
      console.log(`📄 Found ${pendingForms.length} unused form links`);

      const formTypeLabels: Record<string, string> = {
        doctor_approval: "אישור רופא",
        patient_consent: "הסכמת מטופל",
        power_of_attorney: "ייפוי כוח",
        family_feedback: "משוב משפחה",
      };

      await supabase.from("staff_notifications").insert({
        title: "📄 קישורי טפסים לא נוצלו",
        message: `${pendingForms.length} קישורי טפסים נשלחו לפני 5+ ימים ולא מולאו. יש ליצור קשר עם הנמענים.`,
        type: "info",
        is_broadcast: true,
        link_url: "/admin/form-links",
      });
      results.staff_notified++;
    }

    // 4. Check for expired form links and mark them
    const { data: expiredLinks, error: expiredErr } = await supabase
      .from("form_links")
      .select("id")
      .eq("status", "pending")
      .not("expires_at", "is", null)
      .lte("expires_at", now.toISOString());

    if (expiredLinks && expiredLinks.length > 0) {
      const expiredIds = expiredLinks.map(l => l.id);
      await supabase
        .from("form_links")
        .update({ status: "expired" })
        .in("id", expiredIds);
      console.log(`🕐 Marked ${expiredLinks.length} form links as expired`);
    }

    console.log("Form pipeline check complete:", results);

    return new Response(
      JSON.stringify({ success: true, ...results }),
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  } catch (error: any) {
    console.error("Error in form-pipeline-monitor:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
});
