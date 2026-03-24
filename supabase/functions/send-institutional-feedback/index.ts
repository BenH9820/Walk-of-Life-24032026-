import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "https://esm.sh/resend@2.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface FeedbackData {
  institutionType: string;
  institutionName?: string;
  respondentName?: string;
  respondentContact?: string;
  ratings: {
    clarity: number;
    responsiveness: number;
    conduct: number;
    continuity: number;
  };
  patientContribution?: string;
  volunteerIntegration?: string;
  institutionalValue?: string;
  improvement?: string;
  additionalNotes?: string;
  consentType: string;
  language: string;
}

const institutionTypeLabels: Record<string, string> = {
  hospital: 'בית חולים / מרכז רפואי',
  hospice: 'הוספיס / יחידה פליאטיבית',
  community: 'שירותי בריאות קהילתיים',
  social: 'שירותים חברתיים / עמותה',
  other: 'אחר',
};

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const feedback: FeedbackData = await req.json();
    console.log("Received institutional feedback:", feedback);

    const ratingStars = (rating: number) => {
      if (!rating || rating === 0) return 'לא דורג';
      return '★'.repeat(rating) + '☆'.repeat(5 - rating);
    };

    const htmlContent = `
      <!DOCTYPE html>
      <html dir="rtl" lang="he">
      <head>
        <meta charset="UTF-8">
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; direction: rtl; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #9b87f5, #7E69AB); color: white; padding: 20px; border-radius: 8px 8px 0 0; text-align: center; }
          .content { background: #f9f9f9; padding: 20px; border: 1px solid #ddd; border-radius: 0 0 8px 8px; }
          .section { margin-bottom: 20px; padding: 15px; background: white; border-radius: 8px; border-right: 4px solid #9b87f5; }
          .section-title { font-weight: bold; color: #9b87f5; margin-bottom: 10px; }
          .field { margin: 8px 0; }
          .label { font-weight: bold; color: #555; }
          .value { color: #333; }
          .rating { color: #f59e0b; font-size: 18px; }
          .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>משוב מוסדי חדש</h1>
            <p>עמותת משעול החיים ע.ר. 58-0767721</p>
          </div>
          <div class="content">
            <div class="section">
              <div class="section-title">פרטי המוסד</div>
              <div class="field">
                <span class="label">סוג מוסד:</span>
                <span class="value">${institutionTypeLabels[feedback.institutionType] || feedback.institutionType}</span>
              </div>
              ${feedback.institutionName ? `
              <div class="field">
                <span class="label">שם המוסד:</span>
                <span class="value">${feedback.institutionName}</span>
              </div>
              ` : ''}
              ${feedback.respondentName ? `
              <div class="field">
                <span class="label">שם הממלא:</span>
                <span class="value">${feedback.respondentName}</span>
              </div>
              ` : ''}
              ${feedback.respondentContact ? `
              <div class="field">
                <span class="label">פרטי קשר:</span>
                <span class="value">${feedback.respondentContact}</span>
              </div>
              ` : ''}
            </div>

            <div class="section">
              <div class="section-title">דירוגים</div>
              <div class="field">
                <span class="label">בהירות תפקידים וגבולות:</span>
                <span class="rating">${ratingStars(feedback.ratings.clarity)}</span>
              </div>
              <div class="field">
                <span class="label">היענות וזמינות:</span>
                <span class="rating">${ratingStars(feedback.ratings.responsiveness)}</span>
              </div>
              <div class="field">
                <span class="label">התנהלות מקצועית של המתנדבים:</span>
                <span class="rating">${ratingStars(feedback.ratings.conduct)}</span>
              </div>
              <div class="field">
                <span class="label">תרומה לרציפות הטיפול:</span>
                <span class="rating">${ratingStars(feedback.ratings.continuity)}</span>
              </div>
            </div>

            ${feedback.patientContribution ? `
            <div class="section">
              <div class="section-title">תרומה למטופל ולמשפחה</div>
              <p>${feedback.patientContribution}</p>
            </div>
            ` : ''}

            ${feedback.volunteerIntegration ? `
            <div class="section">
              <div class="section-title">שילוב המתנדבים</div>
              <p>${feedback.volunteerIntegration}</p>
            </div>
            ` : ''}

            ${feedback.institutionalValue ? `
            <div class="section">
              <div class="section-title">ערך מוסדי</div>
              <p>${feedback.institutionalValue}</p>
            </div>
            ` : ''}

            ${feedback.improvement ? `
            <div class="section">
              <div class="section-title">הצעות לשיפור</div>
              <p>${feedback.improvement}</p>
            </div>
            ` : ''}

            ${feedback.additionalNotes ? `
            <div class="section">
              <div class="section-title">הערות נוספות</div>
              <p>${feedback.additionalNotes}</p>
            </div>
            ` : ''}

            <div class="section">
              <div class="section-title">הסכמה לשימוש</div>
              <p>${feedback.consentType === 'internal' ? 'לשימוש פנימי בלבד' : 
                   feedback.consentType === 'quote' ? 'ניתן להשתמש בציטוטים אנונימיים' : 
                   'אל תשתמשו מעבר לסקירה פנימית'}</p>
            </div>
          </div>
          <div class="footer">
            <p>משוב זה נשלח באופן אוטומטי ממערכת עמותת משעול החיים</p>
            <p>תאריך: ${new Date().toLocaleDateString('he-IL')}</p>
          </div>
        </div>
      </body>
      </html>
    `;

    const emailResponse = await resend.emails.send({
      from: "עמותת משעול החיים <office@wol.org.il>",
      to: ["office@wol.org.il"],
      subject: `משוב מוסדי חדש - ${institutionTypeLabels[feedback.institutionType] || feedback.institutionType}${feedback.institutionName ? ` - ${feedback.institutionName}` : ''}`,
      html: htmlContent,
    });

    console.log("Email sent successfully:", emailResponse);

    return new Response(JSON.stringify({ success: true, emailResponse }), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  } catch (error: any) {
    console.error("Error sending institutional feedback email:", error);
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
