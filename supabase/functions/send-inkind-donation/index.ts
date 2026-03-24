import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface InKindDonationData {
  firstName: string;
  lastName: string;
  companyName?: string;
  role?: string;
  phone: string;
  email: string;
  address?: string;
  serviceAreas: string[];
  languages: string[];
  donationTypes: string[];
  donationDescription: string;
  unitType: string;
  quantity: number;
  frequency: string;
  dateRangeStart?: string;
  dateRangeEnd?: string;
  serviceLocation?: string;
  geographicCoverage: string[];
  limitations?: string;
  estimatedValue?: number;
  preferredDays: string[];
  preferredHours?: string;
  shortNotice: boolean;
  coordinationMethod: string;
  allowPublicRecognition: boolean;
  recognitionPreference?: string;
  newsletterConsent: boolean;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const data: InKindDonationData = await req.json();

    // Email to office
    const officeHtml = `
      <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px;">
        <img src="https://psadeapcstjlyrmdshxw.supabase.co/storage/v1/object/public/partner-logos/logo-main.png" alt="משעול החיים" style="max-width: 200px; margin-bottom: 20px;" />
        
        <h1 style="color: #2B6CB0; border-bottom: 3px solid #4299E1; padding-bottom: 10px;">
          הצעת תרומה בעין חדשה
        </h1>
        
        <h2 style="color: #2D3748; margin-top: 30px;">פרטי נותן התרומה</h2>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          <tr style="background-color: #EDF2F7;">
            <td style="padding: 10px; font-weight: bold; border: 1px solid #CBD5E0;">שם מלא</td>
            <td style="padding: 10px; border: 1px solid #CBD5E0;">${data.firstName} ${data.lastName}</td>
          </tr>
          ${data.companyName ? `
          <tr>
            <td style="padding: 10px; font-weight: bold; border: 1px solid #CBD5E0;">חברה/ארגון</td>
            <td style="padding: 10px; border: 1px solid #CBD5E0;">${data.companyName}</td>
          </tr>` : ''}
          ${data.role ? `
          <tr style="background-color: #EDF2F7;">
            <td style="padding: 10px; font-weight: bold; border: 1px solid #CBD5E0;">תפקיד/מקצוע</td>
            <td style="padding: 10px; border: 1px solid #CBD5E0;">${data.role}</td>
          </tr>` : ''}
          <tr>
            <td style="padding: 10px; font-weight: bold; border: 1px solid #CBD5E0;">טלפון</td>
            <td style="padding: 10px; border: 1px solid #CBD5E0;">${data.phone}</td>
          </tr>
          <tr style="background-color: #EDF2F7;">
            <td style="padding: 10px; font-weight: bold; border: 1px solid #CBD5E0;">דוא"ל</td>
            <td style="padding: 10px; border: 1px solid #CBD5E0;">${data.email}</td>
          </tr>
          ${data.address ? `
          <tr>
            <td style="padding: 10px; font-weight: bold; border: 1px solid #CBD5E0;">כתובת</td>
            <td style="padding: 10px; border: 1px solid #CBD5E0;">${data.address}</td>
          </tr>` : ''}
          <tr style="background-color: #EDF2F7;">
            <td style="padding: 10px; font-weight: bold; border: 1px solid #CBD5E0;">אזורי פעילות</td>
            <td style="padding: 10px; border: 1px solid #CBD5E0;">${data.serviceAreas.join(', ')}</td>
          </tr>
          <tr>
            <td style="padding: 10px; font-weight: bold; border: 1px solid #CBD5E0;">שפות שירות</td>
            <td style="padding: 10px; border: 1px solid #CBD5E0;">${data.languages.join(', ')}</td>
          </tr>
        </table>

        <h2 style="color: #2D3748; margin-top: 30px;">פרטי התרומה</h2>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          <tr style="background-color: #EDF2F7;">
            <td style="padding: 10px; font-weight: bold; border: 1px solid #CBD5E0;">סוגי תרומה</td>
            <td style="padding: 10px; border: 1px solid #CBD5E0;">${data.donationTypes.join(', ')}</td>
          </tr>
          <tr>
            <td style="padding: 10px; font-weight: bold; border: 1px solid #CBD5E0;">תיאור</td>
            <td style="padding: 10px; border: 1px solid #CBD5E0;">${data.donationDescription}</td>
          </tr>
          <tr style="background-color: #EDF2F7;">
            <td style="padding: 10px; font-weight: bold; border: 1px solid #CBD5E0;">סוג יחידה</td>
            <td style="padding: 10px; border: 1px solid #CBD5E0;">${data.unitType}</td>
          </tr>
          <tr>
            <td style="padding: 10px; font-weight: bold; border: 1px solid #CBD5E0;">כמות</td>
            <td style="padding: 10px; border: 1px solid #CBD5E0;">${data.quantity}</td>
          </tr>
          <tr style="background-color: #EDF2F7;">
            <td style="padding: 10px; font-weight: bold; border: 1px solid #CBD5E0;">תדירות</td>
            <td style="padding: 10px; border: 1px solid #CBD5E0;">${data.frequency}</td>
          </tr>
          ${data.dateRangeStart && data.dateRangeEnd ? `
          <tr>
            <td style="padding: 10px; font-weight: bold; border: 1px solid #CBD5E0;">טווח תאריכים</td>
            <td style="padding: 10px; border: 1px solid #CBD5E0;">${data.dateRangeStart} עד ${data.dateRangeEnd}</td>
          </tr>` : ''}
          ${data.serviceLocation ? `
          <tr style="background-color: #EDF2F7;">
            <td style="padding: 10px; font-weight: bold; border: 1px solid #CBD5E0;">מיקום מתן שירות</td>
            <td style="padding: 10px; border: 1px solid #CBD5E0;">${data.serviceLocation}</td>
          </tr>` : ''}
          <tr>
            <td style="padding: 10px; font-weight: bold; border: 1px solid #CBD5E0;">כיסוי גאוגרפי</td>
            <td style="padding: 10px; border: 1px solid #CBD5E0;">${data.geographicCoverage.join(', ')}</td>
          </tr>
          ${data.limitations ? `
          <tr style="background-color: #EDF2F7;">
            <td style="padding: 10px; font-weight: bold; border: 1px solid #CBD5E0;">מגבלות/התניות</td>
            <td style="padding: 10px; border: 1px solid #CBD5E0;">${data.limitations}</td>
          </tr>` : ''}
          ${data.estimatedValue ? `
          <tr>
            <td style="padding: 10px; font-weight: bold; border: 1px solid #CBD5E0;">שווי משוער</td>
            <td style="padding: 10px; border: 1px solid #CBD5E0;">₪${data.estimatedValue}</td>
          </tr>` : ''}
        </table>

        <h2 style="color: #2D3748; margin-top: 30px;">זמינות ותיאום</h2>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          <tr style="background-color: #EDF2F7;">
            <td style="padding: 10px; font-weight: bold; border: 1px solid #CBD5E0;">ימים מועדפים</td>
            <td style="padding: 10px; border: 1px solid #CBD5E0;">${data.preferredDays.join(', ')}</td>
          </tr>
          ${data.preferredHours ? `
          <tr>
            <td style="padding: 10px; font-weight: bold; border: 1px solid #CBD5E0;">שעות מועדפות</td>
            <td style="padding: 10px; border: 1px solid #CBD5E0;">${data.preferredHours}</td>
          </tr>` : ''}
          <tr style="background-color: #EDF2F7;">
            <td style="padding: 10px; font-weight: bold; border: 1px solid #CBD5E0;">זמינות בהתראה קצרה</td>
            <td style="padding: 10px; border: 1px solid #CBD5E0;">${data.shortNotice ? 'כן' : 'לא'}</td>
          </tr>
          <tr>
            <td style="padding: 10px; font-weight: bold; border: 1px solid #CBD5E0;">אמצעי תיאום מועדף</td>
            <td style="padding: 10px; border: 1px solid #CBD5E0;">${data.coordinationMethod}</td>
          </tr>
        </table>

        <h2 style="color: #2D3748; margin-top: 30px;">הוקרה</h2>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          <tr style="background-color: #EDF2F7;">
            <td style="padding: 10px; font-weight: bold; border: 1px solid #CBD5E0;">פרסום הוקרה ציבורית</td>
            <td style="padding: 10px; border: 1px solid #CBD5E0;">${data.allowPublicRecognition ? 'כן' : 'לא'}</td>
          </tr>
          ${data.recognitionPreference ? `
          <tr>
            <td style="padding: 10px; font-weight: bold; border: 1px solid #CBD5E0;">העדפת הוקרה</td>
            <td style="padding: 10px; border: 1px solid #CBD5E0;">${data.recognitionPreference}</td>
          </tr>` : ''}
          <tr style="background-color: #EDF2F7;">
            <td style="padding: 10px; font-weight: bold; border: 1px solid #CBD5E0;">הסכמה לניוזלטר</td>
            <td style="padding: 10px; border: 1px solid #CBD5E0;">${data.newsletterConsent ? 'כן' : 'לא'}</td>
          </tr>
        </table>

        <div style="margin-top: 30px; padding: 20px; background-color: #EBF8FF; border-right: 4px solid #4299E1;">
          <p style="margin: 0; color: #2C5282;">
            <strong>לתיאום ומעקב:</strong><br>
            נא לפנות לנותן/ת התרומה בהקדם דרך ${data.coordinationMethod}
          </p>
        </div>

        <div style="margin-top: 30px; padding: 20px; background-color: #F7FAFC; text-align: center; font-size: 12px; color: #718096;">
          <p>עמותת משעול החיים (ע"ר 580767721)</p>
          <p>טלפון: 051-558-5160 | דוא"ל: office@wol.org.il</p>
        </div>
      </div>
    `;

    // Confirmation email to donor
    const confirmationHtml = `
      <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <img src="https://psadeapcstjlyrmdshxw.supabase.co/storage/v1/object/public/partner-logos/logo-main.png" alt="משעול החיים" style="max-width: 200px; margin-bottom: 20px;" />
        
        <h1 style="color: #2B6CB0;">תודה מקרב לב על תרומתך בעין!</h1>
        
        <p style="font-size: 16px; line-height: 1.6; color: #2D3748;">
          שלום ${data.firstName},
        </p>
        
        <p style="font-size: 16px; line-height: 1.6; color: #2D3748;">
          קיבלנו את הצעת התרומה שלך ואנו מודים לך מקרב לב על הנדיבות והרצון לתרום מזמנך, מכישוריך או מהציוד שלך למען מטופלים בוגרים הנוטים למות ובני משפחותיהם.
        </p>

        <div style="background-color: #EBF8FF; padding: 20px; border-right: 4px solid #4299E1; margin: 20px 0;">
          <h3 style="color: #2C5282; margin-top: 0;">סיכום הצעת התרומה שלך:</h3>
          <p style="margin: 5px 0;"><strong>סוגי תרומה:</strong> ${data.donationTypes.join(', ')}</p>
          <p style="margin: 5px 0;"><strong>תיאור:</strong> ${data.donationDescription}</p>
          <p style="margin: 5px 0;"><strong>כמות:</strong> ${data.quantity} ${data.unitType}</p>
          <p style="margin: 5px 0;"><strong>תדירות:</strong> ${data.frequency}</p>
        </div>

        <p style="font-size: 16px; line-height: 1.6; color: #2D3748;">
          <strong>מה קורה עכשיו?</strong><br>
          נציג/ה של העמותה יצור/תיצור איתך קשר בימים הקרובים לתיאום פרטים והתאמה למטופלים המתאימים.
        </p>

        <p style="font-size: 16px; line-height: 1.6; color: #2D3748;">
          אם יש לך שאלות או תיאומים דחופים, ניתן ליצור קשר:
        </p>

        <div style="background-color: #F7FAFC; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <p style="margin: 5px 0;"><strong>טלפון:</strong> 051-558-5160</p>
          <p style="margin: 5px 0;"><strong>דוא"ל:</strong> office@wol.org.il</p>
        </div>

        <p style="font-size: 16px; line-height: 1.6; color: #2D3748;">
          תודה שבחרת להיות חלק מהמשפחה של משעול החיים. 💙
        </p>

        <div style="margin-top: 30px; padding: 20px; background-color: #F7FAFC; text-align: center; font-size: 12px; color: #718096; border-top: 2px solid #E2E8F0;">
          <p><strong>עמותת משעול החיים</strong> (ע"ר 580767721)</p>
          <p>ליווי הוליסטי למטופלים בוגרים הנוטים למות ולבני משפחותיהם</p>
          <p style="margin-top: 10px;">
            <a href="https://wol.org.il" style="color: #4299E1; text-decoration: none;">wol.org.il</a>
          </p>
        </div>
      </div>
    `;

    // Send emails
    const [officeEmailResult, confirmationEmailResult] = await Promise.all([
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from: "משעול החיים <office@wol.org.il>",
          to: ["office@wol.org.il"],
          subject: `הצעת תרומה בעין חדשה - ${data.firstName} ${data.lastName}`,
          html: officeHtml,
        }),
      }),
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from: "משעול החיים <office@wol.org.il>",
          to: [data.email],
          subject: "תודה על הצעת התרומה בעין - משעול החיים",
          html: confirmationHtml,
        }),
      }),
    ]);

    console.log("Emails sent successfully:", { 
      office: officeEmailResult.status, 
      confirmation: confirmationEmailResult.status 
    });

    return new Response(
      JSON.stringify({ success: true, message: "Emails sent successfully" }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error: any) {
    console.error("Error in send-inkind-donation function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
};

serve(handler);
