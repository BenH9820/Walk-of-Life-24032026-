import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-webhook-secret",
};

interface DonationPayload {
  donation_id: string;
  amount: number;
  currency?: string;
  donor_name?: string;
  donor_email?: string;
  campaign_name?: string;
  message?: string;
  source?: string;
  external_id?: string;
}

const handler = async (req: Request): Promise<Response> => {
  console.log("Donation webhook received");

  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Validate webhook secret
    const webhookSecret = req.headers.get("x-webhook-secret");
    
    const { data: secretSetting } = await supabase
      .from("donation_notification_settings")
      .select("setting_value")
      .eq("setting_key", "webhook_secret")
      .single();

    if (!webhookSecret || webhookSecret !== secretSetting?.setting_value) {
      console.error("Invalid webhook secret");
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Parse donation payload
    const payload: DonationPayload = await req.json();
    console.log("Donation payload:", JSON.stringify(payload));

    // Check if notifications are enabled
    const { data: enabledSetting } = await supabase
      .from("donation_notification_settings")
      .select("setting_value, is_active")
      .eq("setting_key", "notifications_enabled")
      .single();

    if (!enabledSetting?.is_active || enabledSetting?.setting_value !== "true") {
      console.log("Notifications disabled, skipping");
      return new Response(JSON.stringify({ success: true, message: "Notifications disabled" }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Check for duplicate
    const { data: existing } = await supabase
      .from("donation_notifications")
      .select("id")
      .eq("donation_id", payload.donation_id)
      .single();

    if (existing) {
      console.log("Duplicate donation, skipping:", payload.donation_id);
      return new Response(JSON.stringify({ success: true, message: "Duplicate skipped" }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Store donation
    const { error: insertError } = await supabase
      .from("donation_notifications")
      .insert({
        donation_id: payload.donation_id,
        amount: payload.amount,
        currency: payload.currency || "ILS",
        donor_name: payload.donor_name,
        donor_email: payload.donor_email,
        campaign_name: payload.campaign_name,
        message: payload.message,
        source: payload.source || "jgive",
        external_id: payload.external_id,
      });

    if (insertError) {
      console.error("Error storing donation:", insertError);
      throw insertError;
    }

    // Get email recipients
    const { data: recipientsSetting } = await supabase
      .from("donation_notification_settings")
      .select("setting_value, is_active")
      .eq("setting_key", "email_recipients")
      .single();

    if (recipientsSetting?.is_active && recipientsSetting?.setting_value && resendApiKey) {
      const recipients = recipientsSetting.setting_value.split(",").map((e: string) => e.trim());
      
      const currencySymbol = payload.currency === "USD" ? "$" : "₪";
      const formattedAmount = `${currencySymbol}${payload.amount.toLocaleString()}`;
      
      const emailHtml = `
        <!DOCTYPE html>
        <html dir="rtl" lang="he">
        <head>
          <meta charset="UTF-8">
          <style>
            body { font-family: Arial, sans-serif; direction: rtl; text-align: right; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #7c3aed, #a855f7); color: white; padding: 20px; border-radius: 10px 10px 0 0; }
            .content { background: #f9fafb; padding: 20px; border-radius: 0 0 10px 10px; }
            .amount { font-size: 32px; font-weight: bold; color: #7c3aed; }
            .detail { margin: 10px 0; padding: 10px; background: white; border-radius: 5px; }
            .label { color: #6b7280; font-size: 14px; }
            .value { color: #111827; font-weight: 500; }
            .footer { margin-top: 20px; text-align: center; color: #6b7280; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🎉 תרומה חדשה התקבלה!</h1>
              <p>עמותת משעול החיים</p>
            </div>
            <div class="content">
              <div class="amount">${formattedAmount}</div>
              ${payload.donor_name ? `
                <div class="detail">
                  <div class="label">שם התורם/ת:</div>
                  <div class="value">${payload.donor_name}</div>
                </div>
              ` : ''}
              ${payload.campaign_name ? `
                <div class="detail">
                  <div class="label">קמפיין:</div>
                  <div class="value">${payload.campaign_name}</div>
                </div>
              ` : ''}
              ${payload.message ? `
                <div class="detail">
                  <div class="label">הודעה:</div>
                  <div class="value">${payload.message}</div>
                </div>
              ` : ''}
              <div class="detail">
                <div class="label">מקור:</div>
                <div class="value">${payload.source || 'JGive'}</div>
              </div>
              <div class="detail">
                <div class="label">זמן:</div>
                <div class="value">${new Date().toLocaleString('he-IL', { timeZone: 'Asia/Jerusalem' })}</div>
              </div>
            </div>
            <div class="footer">
              <p>הודעה זו נשלחה אוטומטית ממערכת משעול החיים</p>
            </div>
          </div>
        </body>
        </html>
      `;

      try {
        const emailResponse = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${resendApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: "עמותת משעול החיים <office@wol.org.il>",
            to: recipients,
            subject: `🎉 תרומה חדשה: ${formattedAmount}`,
            html: emailHtml,
          }),
        });
        
        if (!emailResponse.ok) {
          throw new Error(`Email API error: ${await emailResponse.text()}`);
        }
        console.log("Email notification sent to:", recipients);
      } catch (emailError) {
        console.error("Error sending email:", emailError);
      }
    }

    // Update notified_at timestamp
    await supabase
      .from("donation_notifications")
      .update({ notified_at: new Date().toISOString() })
      .eq("donation_id", payload.donation_id);

    console.log("Donation notification processed successfully");

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error: any) {
    console.error("Error in donation webhook:", error);
    return new Response(JSON.stringify({ error: 'An error occurred processing your request', code: 'INTERNAL_ERROR' }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
};

serve(handler);
