import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const resendApiKey = Deno.env.get("RESEND_API_KEY");
const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

interface DonorThankYouRequest {
  donorId: string;
}

const getEmailTemplate = (donor: any, language: string) => {
  const templates = {
    he: {
      subject: `תודה ${donor.full_name} - המתנה שלך מביאה נחמה וכבוד`,
      body: `
        <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9fafb;">
          <div style="background: linear-gradient(135deg, #1aa3b4 0%, #0891a3 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 28px;">Walk of Life Foundation</h1>
            <p style="color: #e0f2f4; margin-top: 10px;">בכבוד, חמלה ואהבה</p>
          </div>
          
          <div style="background-color: white; padding: 40px; border-radius: 0 0 10px 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
            <h2 style="color: #1aa3b4; margin-bottom: 20px;">${donor.full_name} יקר/ה,</h2>
            
            <p style="line-height: 1.8; color: #374151; font-size: 16px;">
              תרומתך ${donor.donation_type === 'monetary' ? 'הכספית' : ''} בסך <strong>${donor.donation_amount ? '₪' + donor.donation_amount.toLocaleString() : ''}</strong> 
              מתאריך <strong>${new Date(donor.donation_date).toLocaleDateString('he-IL')}</strong> 
              עוזרת לנו לתמוך בחולים ובמשפחות המתמודדים עם הרגעים העדינים ביותר של החיים.
            </p>
            
            <div style="background-color: #f0f9fa; padding: 20px; border-right: 4px solid #1aa3b4; margin: 30px 0; border-radius: 5px;">
              <p style="margin: 0; color: #0891a3; font-size: 18px; font-weight: 600;">
                בזכותך, משפחה יכולה לנשום קצת יותר רגוע היום.
              </p>
            </div>
            
            <p style="line-height: 1.8; color: #374151; font-size: 16px;">
              ${donor.donation_channel ? `התרומה התקבלה דרך ${donor.donation_channel}.` : ''}
              ${donor.campaign_name ? `במסגרת קמפיין: ${donor.campaign_name}.` : ''}
            </p>
            
            <p style="line-height: 1.8; color: #374151; font-size: 16px; margin-top: 30px;">
              בהכרת תודה עמוקה,<br>
              <strong>צוות עמותת הליכה לחיים</strong><br>
              <span style="color: #1aa3b4; font-style: italic;">בכבוד, חמלה ואהבה</span>
            </p>
            
            <div style="margin-top: 40px; padding-top: 30px; border-top: 2px solid #e5e7eb;">
              <p style="color: #6b7280; font-size: 14px; margin: 5px 0;">
                <strong>עמותת הליכה לחיים</strong> (ע"ר 580767721)
              </p>
              <p style="color: #6b7280; font-size: 14px; margin: 5px 0;">
                🌐 <a href="https://wol.org.il" style="color: #1aa3b4; text-decoration: none;">www.wol.org.il</a> | 
                📧 <a href="mailto:office@wol.org.il" style="color: #1aa3b4; text-decoration: none;">office@wol.org.il</a> | 
                📱 <a href="tel:+972515585160" style="color: #1aa3b4; text-decoration: none;">051-558-5160</a>
              </p>
              ${donor.consent_updates ? '<p style="color: #6b7280; font-size: 12px; margin-top: 15px;">נרשמת לקבלת עדכונים מהעמותה. לביטול, פנה אלינו במייל.</p>' : ''}
            </div>
          </div>
        </div>
      `,
    },
    en: {
      subject: `Thank You ${donor.full_name} - Your Gift Brings Comfort and Dignity`,
      body: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9fafb;">
          <div style="background: linear-gradient(135deg, #1aa3b4 0%, #0891a3 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 28px;">Walk of Life Foundation</h1>
            <p style="color: #e0f2f4; margin-top: 10px;">With respect, compassion, and love</p>
          </div>
          
          <div style="background-color: white; padding: 40px; border-radius: 0 0 10px 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
            <h2 style="color: #1aa3b4; margin-bottom: 20px;">Dear ${donor.full_name},</h2>
            
            <p style="line-height: 1.8; color: #374151; font-size: 16px;">
              Your generous ${donor.donation_type === 'monetary' ? 'donation' : 'contribution'} of <strong>${donor.donation_amount ? '₪' + donor.donation_amount.toLocaleString() : ''}</strong> 
              on <strong>${new Date(donor.donation_date).toLocaleDateString('en-US')}</strong> 
              helps us support patients and families facing life's most delicate moments.
            </p>
            
            <div style="background-color: #f0f9fa; padding: 20px; border-left: 4px solid #1aa3b4; margin: 30px 0; border-radius: 5px;">
              <p style="margin: 0; color: #0891a3; font-size: 18px; font-weight: 600;">
                Because of you, a family can breathe easier today.
              </p>
            </div>
            
            <p style="line-height: 1.8; color: #374151; font-size: 16px;">
              ${donor.donation_channel ? `Your donation was received via ${donor.donation_channel}.` : ''}
              ${donor.campaign_name ? `As part of the ${donor.campaign_name} campaign.` : ''}
            </p>
            
            <p style="line-height: 1.8; color: #374151; font-size: 16px; margin-top: 30px;">
              With heartfelt gratitude,<br>
              <strong>The Walk of Life Foundation Team</strong><br>
              <span style="color: #1aa3b4; font-style: italic;">With respect, compassion, and love</span>
            </p>
            
            <div style="margin-top: 40px; padding-top: 30px; border-top: 2px solid #e5e7eb;">
              <p style="color: #6b7280; font-size: 14px; margin: 5px 0;">
                <strong>Walk of Life Foundation</strong> (ע"ר 580767721)
              </p>
              <p style="color: #6b7280; font-size: 14px; margin: 5px 0;">
                🌐 <a href="https://wol.org.il" style="color: #1aa3b4; text-decoration: none;">www.wol.org.il</a> | 
                📧 <a href="mailto:office@wol.org.il" style="color: #1aa3b4; text-decoration: none;">office@wol.org.il</a> | 
                📱 <a href="tel:+972515585160" style="color: #1aa3b4; text-decoration: none;">+972-51-558-5160</a>
              </p>
              ${donor.consent_updates ? '<p style="color: #6b7280; font-size: 12px; margin-top: 15px;">You are subscribed to receive updates from the foundation. To unsubscribe, contact us via email.</p>' : ''}
            </div>
          </div>
        </div>
      `,
    },
  };

  return templates[language as keyof typeof templates] || templates.en;
};

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { donorId }: DonorThankYouRequest = await req.json();
    console.log("Sending thank you email for donor:", donorId);

    const supabase = createClient(supabaseUrl, supabaseKey);

    // Get donor information
    const { data: donor, error: fetchError } = await supabase
      .from("donors")
      .select("*")
      .eq("id", donorId)
      .single();

    if (fetchError || !donor) {
      throw new Error("Donor not found");
    }

    // Get email template based on preferred language
    const template = getEmailTemplate(donor, donor.preferred_language || 'he');

    // Send email via Resend
    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Walk of Life Foundation <office@wol.org.il>',
        to: [donor.email],
        subject: template.subject,
        html: template.body,
      }),
    });

    if (!emailResponse.ok) {
      const errorData = await emailResponse.text();
      throw new Error(`Failed to send email: ${errorData}`);
    }

    const emailData = await emailResponse.json();
    console.log("Email sent successfully:", emailData);

    // Update donor record
    await supabase
      .from("donors")
      .update({
        thank_you_sent: true,
        last_contact_date: new Date().toISOString(),
      })
      .eq("id", donorId);

    // Log the message
    await supabase.from("donor_messages_log").insert({
      donor_id: donorId,
      message_type: "thank_you",
      sent_via: "email",
      subject: template.subject,
      status: "sent",
    });

    return new Response(
      JSON.stringify({ success: true, emailData }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (error: any) {
    console.error("Error in send-donor-thank-you function:", error);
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