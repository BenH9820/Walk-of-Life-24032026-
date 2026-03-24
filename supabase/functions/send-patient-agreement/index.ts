import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface PatientAgreementData {
  // פרטי מטופל
  patient_name: string;
  patient_id: string;
  patient_birth_date: string;
  patient_phone: string;
  patient_email: string;
  patient_address: string;
  patient_health_fund: string;
  
  // פרטים רפואיים
  medical_diagnosis: string;
  medical_equipment_needed: string;
  medical_treatment_needed: string;
  treating_doctor_name: string;
  treating_doctor_phone: string;
  functional_status: string;
  special_needs: string;
  para_medical_request: string;
  
  // פרטי נציג משפחה
  family_representative_name: string;
  family_representative_id: string;
  family_representative_phone: string;
  family_representative_email: string;
  family_representative_relation: string;
  family_representative_address: string;
  
  // בקשת משאלה
  wish_description: string;
  wish_reason: string;
  
  // הסכמות
  consent_photography: boolean;
  consent_use_material: boolean;
  consent_liability_waiver: boolean;
  consent_medical_confidentiality: boolean;
  
  // חתימות
  patient_signature: string;
  family_signature: string;
}

const healthFundNames: Record<string, string> = {
  'clalit': 'כללית',
  'maccabi': 'מכבי',
  'meuhedet': 'מאוחדת',
  'leumit': 'לאומית',
};

const functionalStatusNames: Record<string, string> = {
  'independent': 'עצמאי/ת',
  'partial_assistance': 'עם סיוע חלקי',
  'wheelchair': 'כסא גלגלים',
  'bedridden': 'מרותק/ת למיטה',
};

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const agreementData: PatientAgreementData = await req.json();

    // Input validation
    if (!agreementData.patient_name || agreementData.patient_name.length > 100) {
      throw new Error('Invalid patient name');
    }
    if (!agreementData.patient_id || agreementData.patient_id.length > 20) {
      throw new Error('Invalid patient ID');
    }
    if (agreementData.medical_diagnosis && agreementData.medical_diagnosis.length > 2000) {
      throw new Error('Medical diagnosis too long');
    }
    if (agreementData.wish_description && agreementData.wish_description.length > 2000) {
      throw new Error('Wish description too long');
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Rate limiting: 3 submissions per hour per email
    const { data: canProceed, error: rateLimitError } = await supabase.rpc('check_rate_limit', {
      _user_identifier: agreementData.patient_email || agreementData.patient_id,
      _form_type: 'patient-agreement',
      _max_submissions: 3,
      _time_window_hours: 1
    });

    if (rateLimitError || !canProceed) {
      return new Response(
        JSON.stringify({ error: 'Rate limit exceeded. Please try again later.' }),
        {
          status: 429,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    await supabase.rpc('log_form_submission', {
      _user_identifier: agreementData.patient_email || agreementData.patient_id,
      _form_type: 'patient-agreement',
      _ip_address: req.headers.get('x-forwarded-for')?.split(',')[0]
    });

    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "עמותת משעול החיים <office@wol.org.il>",
        to: ["wish@wol.org.il"],
        subject: `הסכם ליווי ותמיכה מלא - ${agreementData.patient_name}`,
        html: `
          <!DOCTYPE html>
          <html dir="rtl">
          <head>
            <meta charset="UTF-8">
            <style>
              body { 
                font-family: Arial, sans-serif; 
                line-height: 1.8; 
                margin: 0;
                padding: 0;
                background: #f5f5f5;
              }
              .container { 
                max-width: 900px; 
                margin: 0 auto; 
                background: white;
              }
              .header { 
                background: linear-gradient(135deg, #8B5CF6 0%, #6B46C1 100%);
                color: white; 
                padding: 40px 30px; 
                text-align: center;
              }
              .header h1 {
                margin: 0 0 10px 0;
                font-size: 32px;
              }
              .header p {
                margin: 0;
                font-size: 18px;
                opacity: 0.95;
              }
              .content { 
                padding: 30px; 
              }
              .section {
                margin: 30px 0;
                padding: 25px;
                background: #f8f9fa;
                border-radius: 10px;
                border-right: 5px solid #8B5CF6;
              }
              .section-title {
                font-size: 22px;
                font-weight: bold;
                color: #6B46C1;
                margin-bottom: 20px;
                padding-bottom: 10px;
                border-bottom: 2px solid #e0e0e0;
              }
              .field { 
                margin: 15px 0;
                padding: 10px 0;
                border-bottom: 1px solid #e9ecef;
              }
              .field:last-child {
                border-bottom: none;
              }
              .label { 
                font-weight: bold; 
                color: #495057;
                display: block;
                margin-bottom: 5px;
                font-size: 14px;
              }
              .value {
                color: #212529;
                font-size: 16px;
              }
              .consent-section {
                background: #e8f5e9;
                border: 2px solid #4caf50;
                padding: 20px;
                margin: 20px 0;
                border-radius: 8px;
              }
              .consent-title {
                font-weight: bold;
                color: #2e7d32;
                font-size: 18px;
                margin-bottom: 15px;
              }
              .consent-item {
                margin: 10px 0;
                padding: 10px;
                background: white;
                border-radius: 5px;
              }
              .consent-yes {
                color: #2e7d32;
                font-weight: bold;
              }
              .consent-no {
                color: #666;
              }
              .signature-section { 
                margin-top: 30px; 
                padding: 25px;
                background: white;
                border-radius: 10px;
                box-shadow: 0 4px 6px rgba(0,0,0,0.1);
              }
              .signature-title {
                font-weight: bold;
                color: #6B46C1;
                margin-bottom: 15px;
                font-size: 20px;
              }
              .signature-container {
                padding: 20px;
                border: 3px solid #8B5CF6;
                border-radius: 10px;
                background: #fafafa;
                text-align: center;
              }
              .signature-container img { 
                max-width: 100%; 
                height: auto;
                max-height: 180px;
              }
              .footer {
                margin-top: 40px;
                padding: 30px;
                background: #f8f9fa;
                border-top: 3px solid #8B5CF6;
                text-align: center;
              }
              .footer p {
                margin: 5px 0;
                font-size: 14px;
                color: #666;
              }
              .timestamp {
                background: #8B5CF6;
                color: white;
                padding: 15px 20px;
                border-radius: 8px;
                display: inline-block;
                margin-top: 15px;
                font-size: 15px;
              }
              .wish-section {
                background: #fff3cd;
                border: 2px solid #ffc107;
                padding: 20px;
                margin: 20px 0;
                border-radius: 8px;
              }
              .wish-title {
                font-weight: bold;
                color: #856404;
                font-size: 18px;
                margin-bottom: 15px;
              }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>🕊️ הסכם ליווי ותמיכה מלא במטופל</h1>
                <p>עמותת משעול החיים (ע"ר) – מספר ע"ר 580767721</p>
              </div>
              
              <div class="content">
                <!-- פרטי המטופל -->
                <div class="section">
                  <div class="section-title">📋 פרטי המטופל</div>
                  
                  <div class="field">
                    <span class="label">שם מלא:</span>
                    <span class="value">${agreementData.patient_name}</span>
                  </div>
                  
                  <div class="field">
                    <span class="label">תעודת זהות:</span>
                    <span class="value">${agreementData.patient_id}</span>
                  </div>
                  
                  <div class="field">
                    <span class="label">תאריך לידה:</span>
                    <span class="value">${agreementData.patient_birth_date || 'לא צוין'}</span>
                  </div>
                  
                  <div class="field">
                    <span class="label">טלפון:</span>
                    <span class="value">${agreementData.patient_phone}</span>
                  </div>
                  
                  <div class="field">
                    <span class="label">דוא"ל:</span>
                    <span class="value">${agreementData.patient_email || 'לא צוין'}</span>
                  </div>
                  
                  <div class="field">
                    <span class="label">כתובת:</span>
                    <span class="value">${agreementData.patient_address || 'לא צוין'}</span>
                  </div>
                  
                  <div class="field">
                    <span class="label">קופת חולים:</span>
                    <span class="value">${healthFundNames[agreementData.patient_health_fund] || agreementData.patient_health_fund || 'לא צוין'}</span>
                  </div>
                </div>
                
                <!-- פרטים רפואיים -->
                <div class="section">
                  <div class="section-title">⚕️ פרטים רפואיים</div>
                  
                  <div class="field">
                    <span class="label">תיאור רפואי והמחלה:</span>
                    <div class="value" style="white-space: pre-wrap; margin-top: 10px; padding: 15px; background: white; border-radius: 5px;">${agreementData.medical_diagnosis || 'לא צוין'}</div>
                  </div>
                  
                  <div class="field">
                    <span class="label">רופא מטפל:</span>
                    <span class="value">${agreementData.treating_doctor_name || 'לא צוין'}</span>
                  </div>
                  
                  <div class="field">
                    <span class="label">טלפון רופא מטפל:</span>
                    <span class="value">${agreementData.treating_doctor_phone || 'לא צוין'}</span>
                  </div>
                  
                  <div class="field">
                    <span class="label">מצב תפקודי:</span>
                    <span class="value">${functionalStatusNames[agreementData.functional_status] || agreementData.functional_status || 'לא צוין'}</span>
                  </div>
                  
                  ${agreementData.medical_equipment_needed ? `
                  <div class="field">
                    <span class="label">ציוד רפואי נדרש:</span>
                    <div class="value" style="white-space: pre-wrap; margin-top: 10px; padding: 15px; background: white; border-radius: 5px;">${agreementData.medical_equipment_needed}</div>
                  </div>
                  ` : ''}
                  
                  ${agreementData.medical_treatment_needed ? `
                  <div class="field">
                    <span class="label">טיפול רפואי נדרש:</span>
                    <div class="value" style="white-space: pre-wrap; margin-top: 10px; padding: 15px; background: white; border-radius: 5px;">${agreementData.medical_treatment_needed}</div>
                  </div>
                  ` : ''}
                  
                  ${agreementData.special_needs ? `
                  <div class="field">
                    <span class="label">צרכים מיוחדים:</span>
                    <div class="value" style="white-space: pre-wrap; margin-top: 10px; padding: 15px; background: white; border-radius: 5px;">${agreementData.special_needs}</div>
                  </div>
                  ` : ''}
                  
                  ${agreementData.para_medical_request ? `
                  <div class="field" style="background: #e3f2fd; padding: 15px; border-radius: 8px; border-left: 4px solid #2196f3;">
                    <span class="label" style="color: #1976d2; font-weight: bold;">🩺 בקשה למטפל פארה-רפואי / שירות מיוחד:</span>
                    <div class="value" style="white-space: pre-wrap; margin-top: 10px; padding: 15px; background: white; border-radius: 5px; border: 1px solid #2196f3;">${agreementData.para_medical_request}</div>
                  </div>
                  ` : ''}
                </div>
                
                <!-- פרטי נציג המשפחה -->
                <div class="section">
                  <div class="section-title">👥 פרטי נציג המשפחה / מלווה</div>
                  
                  <div class="field">
                    <span class="label">שם מלא:</span>
                    <span class="value">${agreementData.family_representative_name}</span>
                  </div>
                  
                  <div class="field">
                    <span class="label">תעודת זהות:</span>
                    <span class="value">${agreementData.family_representative_id}</span>
                  </div>
                  
                  <div class="field">
                    <span class="label">טלפון:</span>
                    <span class="value">${agreementData.family_representative_phone}</span>
                  </div>
                  
                  <div class="field">
                    <span class="label">דוא"ל:</span>
                    <span class="value">${agreementData.family_representative_email || 'לא צוין'}</span>
                  </div>
                  
                  <div class="field">
                    <span class="label">קרבה משפחתית:</span>
                    <span class="value">${agreementData.family_representative_relation}</span>
                  </div>
                  
                  ${agreementData.family_representative_address ? `
                  <div class="field">
                    <span class="label">כתובת:</span>
                    <span class="value">${agreementData.family_representative_address}</span>
                  </div>
                  ` : ''}
                </div>
                
                <!-- בקשת משאלה -->
                ${agreementData.wish_description ? `
                <div class="wish-section">
                  <div class="wish-title">⭐ בקשת משאלה</div>
                  
                  <div class="field">
                    <span class="label">תיאור המשאלה:</span>
                    <div class="value" style="white-space: pre-wrap; margin-top: 10px; padding: 15px; background: white; border-radius: 5px;">${agreementData.wish_description}</div>
                  </div>
                  
                  ${agreementData.wish_reason ? `
                  <div class="field">
                    <span class="label">המשמעות של המשאלה:</span>
                    <div class="value" style="white-space: pre-wrap; margin-top: 10px; padding: 15px; background: white; border-radius: 5px;">${agreementData.wish_reason}</div>
                  </div>
                  ` : ''}
                </div>
                ` : ''}
                
                <!-- הסכמות -->
                <div class="consent-section">
                  <div class="consent-title">✅ הסכמות והצהרות</div>
                  
                  <div class="consent-item">
                    <strong>הסכמה לצילום:</strong> 
                    <span class="${agreementData.consent_photography ? 'consent-yes' : 'consent-no'}">
                      ${agreementData.consent_photography ? '✓ מסכים/ה' : '✗ לא מסכים/ה'}
                    </span>
                  </div>
                  
                  <div class="consent-item">
                    <strong>הסכמה לשימוש בחומר מצולם:</strong> 
                    <span class="${agreementData.consent_use_material ? 'consent-yes' : 'consent-no'}">
                      ${agreementData.consent_use_material ? '✓ מסכים/ה' : '✗ לא מסכים/ה'}
                    </span>
                  </div>
                  
                  <div class="consent-item">
                    <strong>שחרור מאחריות:</strong> 
                    <span class="${agreementData.consent_liability_waiver ? 'consent-yes' : 'consent-no'}">
                      ${agreementData.consent_liability_waiver ? '✓ מאשר/ת' : '✗ לא מאשר/ת'}
                    </span>
                  </div>
                  
                  <div class="consent-item">
                    <strong>ויתור על סודיות רפואית:</strong> 
                    <span class="${agreementData.consent_medical_confidentiality ? 'consent-yes' : 'consent-no'}">
                      ${agreementData.consent_medical_confidentiality ? '✓ מאשר/ת' : '✗ לא מאשר/ת'}
                    </span>
                  </div>
                </div>
                
                <!-- חתימות -->
                <div class="signature-section">
                  <div class="signature-title">✍️ חתימת המטופל</div>
                  <div class="signature-container">
                    <img src="${agreementData.patient_signature}" alt="חתימת המטופל" />
                  </div>
                </div>
                
                <div class="signature-section">
                  <div class="signature-title">✍️ חתימת נציג המשפחה / מלווה</div>
                  <div class="signature-container">
                    <img src="${agreementData.family_signature}" alt="חתימת נציג המשפחה" />
                  </div>
                </div>
                
                <div class="footer">
                  <p style="font-weight: bold; color: #6B46C1; font-size: 16px; margin-bottom: 10px;">
                    📧 טופס זה נשלח אוטומטית ממערכת משעול החיים
                  </p>
                  <p style="color: #666; margin-bottom: 5px;">
                    כל המידע הכלול במסמך זה הוא חסוי ומיועד לשימוש פנימי של העמותה בלבד
                  </p>
                  <div class="timestamp">
                    📅 תאריך: ${new Date().toLocaleDateString('he-IL', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                    <br>
                    🕐 שעה: ${new Date().toLocaleTimeString('he-IL', { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </div>
                  <p style="margin-top: 20px; font-size: 12px; color: #999;">
                    עמותת משעול החיים | 058-6770770 | wish@wol.org.il
                  </p>
                </div>
              </div>
            </div>
          </body>
          </html>
        `,
      }),
    });

    if (!emailResponse.ok) {
      const errorText = await emailResponse.text();
      console.error("Resend API error:", errorText);
      throw new Error(`Failed to send email: ${errorText}`);
    }

    const emailResult = await emailResponse.json();
    console.log("Comprehensive patient agreement email sent successfully:", emailResult);

    // Send thank you email to patient and family representative
    try {
      const thankYouResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from: "עמותת משעול החיים <office@wol.org.il>",
          to: [
            agreementData.patient_email,
            ...(agreementData.family_representative_email ? [agreementData.family_representative_email] : [])
          ].filter(Boolean),
          subject: "תודה על מילוי הטופס - עמותת משעול החיים",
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
                  <h1>🕊️ תודה על מילוי הטופס</h1>
                  <p>עמותת רגעי אור</p>
                </div>
                <div class="content">
                  <p style="font-size: 18px;">שלום ${agreementData.patient_name},</p>
                  <p>תודה רבה על מילוי טופס הליווי והתמיכה.</p>
                  <div class="box">
                    <p><strong>✅ קיבלנו את הטופס שלך</strong></p>
                    <p>צוות רגעי אור יצור איתך קשר בהקדם האפשרי כדי להתחיל בתהליך.</p>
                  </div>
                  <p><strong>אנחנו זמינים עבורך 24/7:</strong></p>
                  <p>
                    📞 קו חם: 051-558-5368<br>
                    ✉️ דוא"ל: wish@wol.org.il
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
        console.log("Thank you email sent to patient/family");
      }
    } catch (error) {
      console.error("Failed to send thank you email:", error);
      // Don't throw - office email was sent successfully
    }

    return new Response(JSON.stringify({ success: true, emailResult }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        ...corsHeaders,
      },
    });
  } catch (error: any) {
    return new Response(
      JSON.stringify({ success: false, error: "Failed to send email" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
