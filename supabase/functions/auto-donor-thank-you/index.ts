import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const getThankYouHtml = (donor: any) => {
  const isHebrew = (donor.preferred_language || 'he') === 'he';
  const dir = isHebrew ? 'rtl' : 'ltr';
  const amount = donor.donation_amount ? (isHebrew ? '₪' : '₪') + donor.donation_amount.toLocaleString() : '';
  const date = new Date(donor.donation_date).toLocaleDateString(isHebrew ? 'he-IL' : 'en-US');

  if (isHebrew) {
    return {
      subject: `תודה ${donor.full_name} - המתנה שלך מביאה נחמה וכבוד`,
      html: `
        <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #ffffff;">
          <div style="text-align: center; padding: 30px 20px 20px; background: linear-gradient(135deg, #581c87, #7c3aed); border-radius: 8px 8px 0 0;">
            <img src="https://psadeapcstjlyrmdshxw.supabase.co/storage/v1/object/public/email-assets/logo-main.png?v=1" alt="משעול החיים" style="height: 80px; margin-bottom: 10px;" />
            <h1 style="color: #ffffff; margin: 0; font-size: 24px;">תודה רבה ${donor.full_name}!</h1>
          </div>
          <div style="padding: 30px 20px;">
            <p style="font-size: 16px; line-height: 1.8; color: #333;">
              תרומתך ${amount ? 'בסך <strong>' + amount + '</strong>' : ''} מתאריך <strong>${date}</strong> 
              עוזרת לנו לתמוך בחולים ובמשפחות המתמודדים עם הרגעים העדינים ביותר של החיים.
            </p>
            <div style="background-color: #f3e8ff; padding: 20px; border-right: 4px solid #7c3aed; margin: 25px 0; border-radius: 5px;">
              <p style="margin: 0; color: #581c87; font-size: 18px; font-weight: 600;">
                בזכותך, משפחה יכולה לנשום קצת יותר רגוע היום. 💜
              </p>
            </div>
            ${donor.campaign_name ? `<p style="font-size: 14px; color: #666;">במסגרת קמפיין: ${donor.campaign_name}</p>` : ''}
            <p style="font-size: 16px; line-height: 1.8; color: #333; margin-top: 25px;">
              בהכרת תודה עמוקה,<br><strong>צוות עמותת משעול החיים</strong>
            </p>
          </div>
          <div style="text-align: center; padding: 20px; background-color: #f3f4f6; border-radius: 0 0 8px 8px; border-top: 1px solid #e5e7eb;">
            <p style="color: #666; font-size: 13px; margin: 0;">עמותת משעול החיים (ע"ר 580767721)</p>
            <p style="color: #888; font-size: 12px; margin: 8px 0 0;">
              📧 <a href="mailto:office@wol.org.il" style="color: #7c3aed;">office@wol.org.il</a> | 
              📞 051-558-5368 | 
              🌐 <a href="https://wol.org.il" style="color: #7c3aed;">wol.org.il</a>
            </p>
          </div>
        </div>`,
    };
  }

  return {
    subject: `Thank You ${donor.full_name} – Your Gift Brings Comfort and Dignity`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #ffffff;">
        <div style="text-align: center; padding: 30px 20px 20px; background: linear-gradient(135deg, #581c87, #7c3aed); border-radius: 8px 8px 0 0;">
          <img src="https://psadeapcstjlyrmdshxw.supabase.co/storage/v1/object/public/email-assets/logo-main.png?v=1" alt="Walk of Life" style="height: 80px; margin-bottom: 10px;" />
          <h1 style="color: #ffffff; margin: 0; font-size: 24px;">Thank You ${donor.full_name}!</h1>
        </div>
        <div style="padding: 30px 20px;">
          <p style="font-size: 16px; line-height: 1.8; color: #333;">
            Your generous donation ${amount ? 'of <strong>' + amount + '</strong>' : ''} on <strong>${date}</strong> 
            helps us support patients and families facing life's most delicate moments.
          </p>
          <div style="background-color: #f3e8ff; padding: 20px; border-left: 4px solid #7c3aed; margin: 25px 0; border-radius: 5px;">
            <p style="margin: 0; color: #581c87; font-size: 18px; font-weight: 600;">
              Because of you, a family can breathe easier today. 💜
            </p>
          </div>
          ${donor.campaign_name ? `<p style="font-size: 14px; color: #666;">As part of the ${donor.campaign_name} campaign.</p>` : ''}
          <p style="font-size: 16px; line-height: 1.8; color: #333; margin-top: 25px;">
            With heartfelt gratitude,<br><strong>The Walk of Life Foundation Team</strong>
          </p>
        </div>
        <div style="text-align: center; padding: 20px; background-color: #f3f4f6; border-radius: 0 0 8px 8px; border-top: 1px solid #e5e7eb;">
          <p style="color: #666; font-size: 13px; margin: 0;">Walk of Life Foundation (ע"ר 580767721)</p>
          <p style="color: #888; font-size: 12px; margin: 8px 0 0;">
            📧 <a href="mailto:office@wol.org.il" style="color: #7c3aed;">office@wol.org.il</a> | 
            📞 051-558-5368 | 
            🌐 <a href="https://wol.org.il" style="color: #7c3aed;">wol.org.il</a>
          </p>
        </div>
      </div>`,
  };
};

serve(async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    console.log("Auto donor thank-you: checking for unsent thank-yous...");
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Find donors who haven't received a thank-you yet
    const { data: donors, error: fetchError } = await supabase
      .from("donors")
      .select("*")
      .eq("thank_you_sent", false)
      .not("email", "is", null)
      .order("donation_date", { ascending: false })
      .limit(20); // Process in batches to avoid timeouts

    if (fetchError) throw fetchError;

    if (!donors || donors.length === 0) {
      console.log("No pending thank-you emails to send.");
      return new Response(
        JSON.stringify({ success: true, sent: 0, message: "No pending thank-yous" }),
        { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    console.log(`Found ${donors.length} donors needing thank-you emails`);

    let sent = 0;
    let failed = 0;
    const errors: string[] = [];

    for (const donor of donors) {
      try {
        const template = getThankYouHtml(donor);

        const emailRes = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${RESEND_API_KEY}`,
          },
          body: JSON.stringify({
            from: "עמותת משעול החיים <office@wol.org.il>",
            to: [donor.email],
            subject: template.subject,
            html: template.html,
          }),
        });

        if (!emailRes.ok) {
          const errText = await emailRes.text();
          throw new Error(errText);
        }

        // Mark as sent
        await supabase
          .from("donors")
          .update({ thank_you_sent: true, last_contact_date: new Date().toISOString() })
          .eq("id", donor.id);

        // Log success
        await supabase.from("donor_messages_log").insert({
          donor_id: donor.id,
          message_type: "thank_you",
          sent_via: "email",
          subject: template.subject,
          status: "sent",
        });

        sent++;
        console.log(`✅ Thank-you sent to ${donor.full_name} (${donor.email})`);

        // Rate limit: 600ms between emails
        if (sent < donors.length) {
          await new Promise(r => setTimeout(r, 600));
        }
      } catch (err: any) {
        failed++;
        errors.push(`${donor.full_name}: ${err.message}`);
        console.error(`❌ Failed for ${donor.full_name}:`, err.message);

        await supabase.from("donor_messages_log").insert({
          donor_id: donor.id,
          message_type: "thank_you",
          sent_via: "email",
          subject: "Auto thank-you",
          status: "failed",
          error_message: err.message,
        });
      }
    }

    console.log(`Auto thank-you complete: ${sent} sent, ${failed} failed`);

    return new Response(
      JSON.stringify({ success: true, sent, failed, errors }),
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  } catch (error: any) {
    console.error("Error in auto-donor-thank-you:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
});
