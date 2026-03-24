import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface FormData {
  full_name: string;
  id_number: string;
  address: string;
  phone: string;
  email: string;
  role: string;
  signature_data: string;
}

const handler = async (req: Request): Promise<Response> => {
  console.log("send-confidentiality-form function called");
  
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const formData: FormData = await req.json();
    console.log("Received form data for:", formData.full_name);
    console.log("RESEND_API_KEY exists:", !!RESEND_API_KEY);

    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "עמותת משעול החיים <noreply@wol.org.il>",
        reply_to: "office@wol.org.il",
        to: ["office@wol.org.il"],
        subject: "טופס סודיות חדש נחתם - " + formData.full_name,
        html: `
          <!DOCTYPE html>
          <html dir="rtl">
          <head>
            <meta charset="UTF-8">
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: #8B5CF6; color: white; padding: 20px; text-align: center; }
              .content { background: #f9f9f9; padding: 20px; }
              .field { margin: 10px 0; }
              .label { font-weight: bold; color: #555; }
              .signature { margin-top: 20px; padding: 10px; border: 1px solid #ddd; background: white; }
              .signature img { max-width: 100%; height: auto; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>🕊️ טופס סודיות ופרטיות חדש</h1>
                <p>עמותת משעול החיים (ע"ר)</p>
              </div>
              <div class="content">
                <h2>פרטי המתנדב/נותן השירות:</h2>
                
                <div class="field">
                  <span class="label">שם מלא:</span> ${formData.full_name}
                </div>
                
                <div class="field">
                  <span class="label">תעודת זהות:</span> ${formData.id_number}
                </div>
                
                <div class="field">
                  <span class="label">כתובת:</span> ${formData.address || 'לא צוין'}
                </div>
                
                <div class="field">
                  <span class="label">טלפון:</span> ${formData.phone}
                </div>
                
                <div class="field">
                  <span class="label">דוא"ל:</span> ${formData.email}
                </div>
                
                <div class="field">
                  <span class="label">תפקיד/תחום:</span> ${formData.role}
                </div>
                
                <div class="signature">
                  <p class="label">חתימה דיגיטלית:</p>
                  <img src="${formData.signature_data}" alt="חתימה" />
                </div>
                
                <p style="margin-top: 20px; font-size: 12px; color: #666;">
                  טופס זה נשלח אוטומטית ממערכת משעול החיים<br>
                  תאריך: ${new Date().toLocaleDateString('he-IL')} ${new Date().toLocaleTimeString('he-IL')}
                </p>
              </div>
            </div>
          </body>
          </html>
        `,
      }),
    });

    console.log("Email API response status:", emailResponse.status);
    const emailResponseText = await emailResponse.text();
    console.log("Email API response:", emailResponseText);

    if (!emailResponse.ok) {
      console.error("Failed to send email:", emailResponseText);
      throw new Error("Failed to send email: " + emailResponseText);
    }

    const emailResult = JSON.parse(emailResponseText);

    // Send thank you email to form submitter
    try {
      const thankYouResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from: "עמותת משעול החיים <noreply@wol.org.il>",
          reply_to: "office@wol.org.il",
          to: [formData.email],
          subject: "תודה על חתימת טופס הסודיות - עמותת משעול החיים",
          html: `
            <!DOCTYPE html>
            <html dir="rtl">
            <head>
              <meta charset="UTF-8">
              <style>
                body { font-family: Arial, sans-serif; line-height: 1.6; background: #f5f5f5; }
                .container { max-width: 600px; margin: 0 auto; background: white; }
                .header { background: linear-gradient(135deg, #8B5CF6 0%, #6B46C1 100%); color: white; padding: 30px; text-align: center; }
                .content { padding: 30px; }
                .box { background: #f8f9fa; padding: 20px; border-radius: 10px; margin: 20px 0; border-right: 5px solid #8B5CF6; }
                .footer { background: #f8f9fa; padding: 20px; text-align: center; border-top: 3px solid #8B5CF6; }
              </style>
            </head>
            <body>
              <div class="container">
                <div class="header">
                  <h1>🕊️ תודה על חתימת טופס הסודיות</h1>
                  <p>עמותת רגעי אור</p>
                </div>
                <div class="content">
                  <p style="font-size: 18px;">שלום ${formData.full_name},</p>
                  <p>תודה רבה על חתימת טופס הסודיות והפרטיות.</p>
                  <div class="box">
                    <p><strong>✅ הטופס נקלט במערכת</strong></p>
                    <p>אנו מתחייבים לשמור על פרטיותך ולשמור בסודיות מוחלטת על כל המידע שיגיע אלינו במהלך הפעילות.</p>
                  </div>
                  <p>אנחנו זמינים עבורך בכל שאלה:</p>
                  <p>
                    📞 קו חם: 051-558-5368<br>
                    ✉️ דוא"ל: office@wol.org.il
                  </p>
                </div>
                <div class="footer">
                  <p style="color: #666; font-size: 12px;">
                    עמותת רגעי אור - לצד מטופלי סרטן ומשפחותיהם<br>
                    🌐 <a href="https://wol.org.il" style="color: #6B46C1;">wol.org.il</a>
                  </p>
                </div>
              </div>
            </body>
            </html>
          `,
        }),
      });

      if (thankYouResponse.ok) {
        console.log("Thank you email sent to form submitter:", formData.email);
      } else {
        const errorText = await thankYouResponse.text();
        console.error("Failed to send thank you email:", errorText);
      }
    } catch (error) {
      console.error("Failed to send thank you email:", error);
      // Don't throw - office email was sent successfully
    }

    return new Response(JSON.stringify(emailResult), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        ...corsHeaders,
      },
    });
  } catch (error: any) {
    console.error("Error in send-confidentiality-form:", error);
    return new Response(
      JSON.stringify({ error: "Failed to send email", details: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
