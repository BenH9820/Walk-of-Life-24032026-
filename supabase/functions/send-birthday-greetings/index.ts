import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const resendApiKey = Deno.env.get("RESEND_API_KEY");
const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

const getBirthdayTemplate = (donor: any, language: string) => {
  const templates = {
    he: {
      subject: `🎂 יום הולדת שמח ${donor.full_name}!`,
      body: `
        <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);">
          <div style="background: white; padding: 40px; border-radius: 15px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
            <div style="text-align: center; margin-bottom: 30px;">
              <span style="font-size: 60px;">🎉</span>
              <h1 style="color: #1aa3b4; margin: 10px 0; font-size: 32px;">יום הולדת שמח!</h1>
            </div>
            
            <p style="line-height: 1.8; color: #374151; font-size: 18px; text-align: center;">
              ${donor.full_name} היקר/ה,
            </p>
            
            <p style="line-height: 1.8; color: #374151; font-size: 16px; text-align: center; margin: 30px 0;">
              אנו מברכים אותך ביום המיוחד הזה ומאחלים לך שנה טובה, בריאות ושמחה.<br>
              תודה על היותך חלק מהמשפחה שלנו ועל כל התמיכה שלך בעמותת הליכה לחיים.
            </p>
            
            <div style="background-color: #f0f9fa; padding: 25px; border-radius: 10px; text-align: center; margin: 30px 0;">
              <p style="margin: 0; color: #0891a3; font-size: 20px; font-weight: 600;">
                🎂 מאחלים לך שנה מתוקה ומלאת ברכה! 🎈
              </p>
            </div>
            
            <p style="line-height: 1.8; color: #374151; font-size: 16px; text-align: center; margin-top: 30px;">
              באהבה ובברכה,<br>
              <strong>צוות עמותת הליכה לחיים</strong><br>
              <span style="color: #1aa3b4; font-style: italic;">בכבוד, חמלה ואהבה</span>
            </p>
            
            <div style="margin-top: 40px; padding-top: 30px; border-top: 2px solid #e5e7eb; text-align: center;">
              <p style="color: #6b7280; font-size: 14px; margin: 5px 0;">
                <strong>עמותת הליכה לחיים</strong> (ע"ר 580767721)
              </p>
              <p style="color: #6b7280; font-size: 14px; margin: 5px 0;">
                🌐 <a href="https://wol.org.il" style="color: #1aa3b4; text-decoration: none;">www.wol.org.il</a>
              </p>
            </div>
          </div>
        </div>
      `,
    },
    en: {
      subject: `🎂 Happy Birthday ${donor.full_name}!`,
      body: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);">
          <div style="background: white; padding: 40px; border-radius: 15px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
            <div style="text-align: center; margin-bottom: 30px;">
              <span style="font-size: 60px;">🎉</span>
              <h1 style="color: #1aa3b4; margin: 10px 0; font-size: 32px;">Happy Birthday!</h1>
            </div>
            
            <p style="line-height: 1.8; color: #374151; font-size: 18px; text-align: center;">
              Dear ${donor.full_name},
            </p>
            
            <p style="line-height: 1.8; color: #374151; font-size: 16px; text-align: center; margin: 30px 0;">
              We wish you a wonderful birthday filled with health, happiness, and joy.<br>
              Thank you for being part of our Walk of Life family and for your continued support.
            </p>
            
            <div style="background-color: #f0f9fa; padding: 25px; border-radius: 10px; text-align: center; margin: 30px 0;">
              <p style="margin: 0; color: #0891a3; font-size: 20px; font-weight: 600;">
                🎂 Wishing you a sweet and blessed year ahead! 🎈
              </p>
            </div>
            
            <p style="line-height: 1.8; color: #374151; font-size: 16px; text-align: center; margin-top: 30px;">
              With love and blessings,<br>
              <strong>The Walk of Life Foundation Team</strong><br>
              <span style="color: #1aa3b4; font-style: italic;">With respect, compassion, and love</span>
            </p>
            
            <div style="margin-top: 40px; padding-top: 30px; border-top: 2px solid #e5e7eb; text-align: center;">
              <p style="color: #6b7280; font-size: 14px; margin: 5px 0;">
                <strong>Walk of Life Foundation</strong> (ע"ר 580767721)
              </p>
              <p style="color: #6b7280; font-size: 14px; margin: 5px 0;">
                🌐 <a href="https://wol.org.il" style="color: #1aa3b4; text-decoration: none;">www.wol.org.il</a>
              </p>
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
    console.log("Checking for birthdays today...");
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Get today's date (month and day only)
    const today = new Date();
    const currentMonth = today.getMonth() + 1;
    const currentDay = today.getDate();
    const currentYear = today.getFullYear();

    console.log(`Checking birthdays for ${currentMonth}/${currentDay}`);

    // Get all donors with birthdays today who haven't received a greeting this year
    const { data: donors, error: fetchError } = await supabase
      .from("donors")
      .select("*")
      .not("date_of_birth", "is", null)
      .or(`birthday_greeting_sent_year.is.null,birthday_greeting_sent_year.neq.${currentYear}`);

    if (fetchError) {
      throw fetchError;
    }

    console.log(`Found ${donors?.length || 0} donors with birthdays`);

    // Filter donors with birthdays today
    const birthdayDonors = donors?.filter(donor => {
      if (!donor.date_of_birth) return false;
      const birthDate = new Date(donor.date_of_birth);
      return birthDate.getMonth() + 1 === currentMonth && birthDate.getDate() === currentDay;
    }) || [];

    console.log(`Found ${birthdayDonors.length} donors with birthdays today`);

    let successCount = 0;
    let errorCount = 0;

    // Send birthday greetings
    for (const donor of birthdayDonors) {
      try {
        const template = getBirthdayTemplate(donor, donor.preferred_language || 'he');

        // Send email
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

        // Update donor record
        await supabase
          .from("donors")
          .update({
            birthday_greeting_sent_year: currentYear,
            last_contact_date: new Date().toISOString(),
          })
          .eq("id", donor.id);

        // Log the message
        await supabase.from("donor_messages_log").insert({
          donor_id: donor.id,
          message_type: "birthday",
          sent_via: "email",
          subject: template.subject,
          status: "sent",
        });

        successCount++;
        console.log(`Birthday greeting sent to ${donor.full_name}`);
      } catch (error: any) {
        errorCount++;
        console.error(`Error sending birthday greeting to ${donor.full_name}:`, error);

        // Log the error
        await supabase.from("donor_messages_log").insert({
          donor_id: donor.id,
          message_type: "birthday",
          sent_via: "email",
          subject: "Birthday greeting",
          status: "failed",
          error_message: error.message,
        });
      }
    }

    return new Response(
      JSON.stringify({
        success: true,
        birthdayDonors: birthdayDonors.length,
        successCount,
        errorCount,
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (error: any) {
    console.error("Error in send-birthday-greetings function:", error);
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