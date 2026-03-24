import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface NotificationRequest {
  eventId: string;
  volunteerId: string;
  notificationType: 'assignment' | 'update' | 'reminder';
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const resendApiKey = Deno.env.get('RESEND_API_KEY')!;

    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const { eventId, volunteerId, notificationType }: NotificationRequest = await req.json();

    console.log('Processing notification:', { eventId, volunteerId, notificationType });

    // Fetch event details
    const { data: event, error: eventError } = await supabase
      .from('events')
      .select(`
        *,
        patients (*)
      `)
      .eq('id', eventId)
      .single();

    if (eventError || !event) {
      throw new Error('Event not found');
    }

    // Fetch volunteer details
    const { data: volunteer, error: volunteerError } = await supabase
      .from('volunteer_specialists')
      .select('*')
      .eq('id', volunteerId)
      .single();

    if (volunteerError || !volunteer) {
      throw new Error('Volunteer not found');
    }

    if (!volunteer.email) {
      console.log('Volunteer has no email, skipping notification');
      return new Response(
        JSON.stringify({ success: true, message: 'No email available' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Prepare email content based on notification type
    let subject = '';
    let htmlContent = '';

    const eventDate = new Date(event.requested_date).toLocaleDateString('he-IL');
    const eventTime = event.requested_time;

    switch (notificationType) {
      case 'assignment':
        subject = `שיבוץ לאירוע חדש - ${event.patients.full_name}`;
        htmlContent = `
          <div dir="rtl" style="font-family: Arial, sans-serif; padding: 20px;">
            <h2 style="color: #8B5CF6;">שלום ${volunteer.full_name},</h2>
            <p>שובצת לאירוע חדש במסגרת עמותת משעול החיים.</p>
            
            <div style="background: #F3F4F6; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3>פרטי האירוע:</h3>
              <ul style="list-style: none; padding: 0;">
                <li><strong>מטופל:</strong> ${event.patients.full_name}</li>
                <li><strong>תאריך:</strong> ${eventDate}</li>
                <li><strong>שעה:</strong> ${eventTime}</li>
                <li><strong>מיקום:</strong> ${event.address}, ${event.city}</li>
                <li><strong>תיאור:</strong> ${event.event_description}</li>
              </ul>
            </div>

            <p>נא לאשר את הגעתך או לעדכן אם אינך זמין/ה.</p>
            <p>תודה על התנדבותך והמסירות שלך!</p>
            
            <p style="margin-top: 30px; color: #6B7280;">
              בברכה,<br/>
              צוות עמותת משעול החיים
            </p>
          </div>
        `;
        break;

      case 'update':
        subject = `עדכון באירוע - ${event.patients.full_name}`;
        htmlContent = `
          <div dir="rtl" style="font-family: Arial, sans-serif; padding: 20px;">
            <h2 style="color: #8B5CF6;">שלום ${volunteer.full_name},</h2>
            <p>חל עדכון באירוע אליו שובצת.</p>
            
            <div style="background: #F3F4F6; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3>פרטי האירוע המעודכנים:</h3>
              <ul style="list-style: none; padding: 0;">
                <li><strong>מטופל:</strong> ${event.patients.full_name}</li>
                <li><strong>תאריך:</strong> ${eventDate}</li>
                <li><strong>שעה:</strong> ${eventTime}</li>
                <li><strong>מיקום:</strong> ${event.address}, ${event.city}</li>
              </ul>
            </div>

            <p>נא לעדכן אם העדכון משפיע על זמינותך.</p>
            
            <p style="margin-top: 30px; color: #6B7280;">
              בברכה,<br/>
              צוות עמותת משעול החיים
            </p>
          </div>
        `;
        break;

      case 'reminder':
        subject = `תזכורת לאירוע מחר - ${event.patients.full_name}`;
        htmlContent = `
          <div dir="rtl" style="font-family: Arial, sans-serif; padding: 20px;">
            <h2 style="color: #8B5CF6;">שלום ${volunteer.full_name},</h2>
            <p>זוהי תזכורת לאירוע המתקרב מחר.</p>
            
            <div style="background: #FEF3C7; padding: 20px; border-radius: 8px; margin: 20px 0; border-right: 4px solid #F59E0B;">
              <h3>פרטי האירוע:</h3>
              <ul style="list-style: none; padding: 0;">
                <li><strong>מטופל:</strong> ${event.patients.full_name}</li>
                <li><strong>תאריך:</strong> ${eventDate}</li>
                <li><strong>שעה:</strong> ${eventTime}</li>
                <li><strong>מיקום:</strong> ${event.address}, ${event.city}</li>
                <li><strong>טלפון מטופל:</strong> ${event.patients.phone || 'לא צוין'}</li>
              </ul>
            </div>

            <p>מצפים לראותך מחר!</p>
            
            <p style="margin-top: 30px; color: #6B7280;">
              בברכה,<br/>
              צוות עמותת משעול החיים
            </p>
          </div>
        `;
        break;
    }

    // Send email via Resend
    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'עמותת משעול החיים <noreply@walkoflife.org.il>',
        to: [volunteer.email],
        subject: subject,
        html: htmlContent,
      }),
    });

    if (!emailResponse.ok) {
      const errorData = await emailResponse.text();
      console.error('Resend API error:', errorData);
      throw new Error(`Failed to send email: ${errorData}`);
    }

    const emailData = await emailResponse.json();
    console.log('Email sent successfully:', emailData);

    return new Response(
      JSON.stringify({ success: true, emailId: emailData.id }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error sending notification:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return new Response(
      JSON.stringify({ error: errorMessage }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  }
});
