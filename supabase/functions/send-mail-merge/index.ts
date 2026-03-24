import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface MailMergeRequest {
  subject: string;
  template: string;
  fromName: string;
  fromEmail: string;
  recipientIds: string[];
  recipientSource: 'international_donors' | 'master_contacts';
  testMode?: boolean;
  testEmail?: string;
  includeLogo?: boolean;
  isRtl?: boolean;
}

interface Recipient {
  id: string;
  organization_name: string;
  primary_email?: string | null;
  email_primary?: string | null;
  country?: string;
  type?: string;
  full_name?: string;
  first_name?: string;
}

// Replace placeholders in template with actual values
function mergePlaceholders(template: string, recipient: Recipient): string {
  let merged = template;
  
  const firstName = recipient.first_name || recipient.full_name?.split(' ')[0] || recipient.organization_name || '';
  const fullName = recipient.full_name || recipient.organization_name || '';
  
  merged = merged.replace(/\{\{first_name\}\}/g, firstName);
  merged = merged.replace(/\{\{full_name\}\}/g, fullName);
  merged = merged.replace(/\{\{organization_name\}\}/g, recipient.organization_name || '');
  merged = merged.replace(/\{\{country\}\}/g, recipient.country || '');
  merged = merged.replace(/\{\{type\}\}/g, recipient.type || '');
  
  return merged;
}

// Helper function to batch array into chunks
function chunkArray<T>(array: T[], chunkSize: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < array.length; i += chunkSize) {
    chunks.push(array.slice(i, i + chunkSize));
  }
  return chunks;
}

serve(async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { 
      subject, 
      template, 
      fromName, 
      fromEmail,
      recipientIds, 
      recipientSource,
      testMode,
      testEmail,
      includeLogo = false,
      isRtl = false,
    }: MailMergeRequest = await req.json();

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const logoUrl = `${supabaseUrl}/storage/v1/object/public/email-assets/logo-purple.png`;
    const donationQrUrl = `${supabaseUrl}/storage/v1/object/public/email-assets/donation-qr-en.png`;

    console.log(`Mail merge request: ${recipientIds.length} recipients, source: ${recipientSource}, testMode: ${testMode}, includeLogo: ${includeLogo}, isRtl: ${isRtl}`);
    const supabase = createClient(supabaseUrl, supabaseKey);

    let recipients: Recipient[] = [];

    // Direct test mode: no recipient lookup needed, send template as-is
    if (testMode && recipientIds.length === 0 && testEmail) {
      recipients = [{
        id: 'direct-test',
        organization_name: 'Test Organization',
        primary_email: testEmail,
        first_name: 'Friend',
        full_name: 'Dear Friend',
      }];
    } else {
      // Batch IDs into chunks of 100 to avoid query limits
      const idChunks = chunkArray(recipientIds, 100);
      
      if (recipientSource === 'international_donors') {
        for (const chunk of idChunks) {
          const { data, error } = await supabase
            .from('international_donors')
            .select('id, organization_name, primary_email, country, type')
            .in('id', chunk)
            .not('primary_email', 'is', null)
            .eq('email_opt_out', false);
          
          if (error) throw error;
          recipients = recipients.concat(data || []);
        }
      } else {
        for (const chunk of idChunks) {
          const { data, error } = await supabase
            .from('master_contacts')
            .select('id, full_name, first_name, email_primary, organization_name, country')
            .in('id', chunk)
            .not('email_primary', 'is', null)
            .eq('email_opt_out', false);
          
          if (error) throw error;
          const mapped = (data || []).map(r => ({
            ...r,
            organization_name: r.organization_name || r.full_name,
            primary_email: r.email_primary,
            first_name: r.first_name || r.full_name?.split(' ')[0] || '',
          }));
          recipients = recipients.concat(mapped);
        }
      }
    }

    console.log(`Found ${recipients.length} recipients with email`);

    const results = {
      sent: 0,
      failed: 0,
      errors: [] as string[],
    };

    const recipientLogs: { recipient_name: string; recipient_email: string; recipient_source_id: string | null; status: string; error_message: string | null }[] = [];

    const senderEmail = fromEmail.includes('@') ? fromEmail : 'noreply@resend.dev';
    const sender = `${fromName} <${senderEmail}>`;

    for (let i = 0; i < recipients.length; i++) {
      const recipient = recipients[i];
      const email = recipient.primary_email || recipient.email_primary;
      if (!email) continue;

      const mergedSubject = mergePlaceholders(subject, recipient);
      const mergedBody = mergePlaceholders(template, recipient);

      const htmlBody = mergedBody
        .replace(/\r/g, '')
        .replace(/\n---\n/g, '<hr style="border: none; border-top: 1px solid #e5e7eb; margin: 16px 0;">')
        .replace(/\n/g, '<br>')
        .replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" style="color: #7c3aed; text-decoration: underline;">$1</a>');

      try {
        const targetEmail = testMode ? testEmail! : email;
        
        const res = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${RESEND_API_KEY}`,
          },
          body: JSON.stringify({
            from: sender,
            to: [targetEmail],
            subject: mergedSubject,
            html: `
              <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; direction: ${isRtl ? 'rtl' : 'ltr'}; text-align: ${isRtl ? 'right' : 'left'};">
                ${includeLogo ? `<div style="text-align: center; margin-bottom: 24px; padding-bottom: 16px; border-bottom: 2px solid #7c3aed;">
                  <img src="${logoUrl}" alt="משעול החיים" style="height: 80px; max-width: 200px;" />
                </div>` : ''}
                <div style="line-height: 1.8; font-size: 15px; color: #1a1a1a;">
                  ${htmlBody}
                </div>
                ${includeLogo ? `<div style="margin-top: 32px; padding: 24px; background: #f9f5ff; border-radius: 12px; text-align: center;">
                  <p style="font-size: 16px; font-weight: bold; color: #7c3aed; margin: 0 0 8px 0;">Support Our Mission — Donate Now</p>
                  <p style="font-size: 13px; color: #6b7280; margin: 0 0 16px 0;">Scan the QR code below to make a donation</p>
                  <img src="${donationQrUrl}" alt="Donation QR Code" style="width: 180px; height: 180px; margin: 0 auto; display: block;" />
                  <p style="font-size: 12px; color: #6b7280; margin: 12px 0 0 0;">
                    <a href="https://wol.org.il/donate" style="color: #7c3aed; text-decoration: underline;">Or click here to donate online</a>
                  </p>
                </div>
                <div style="margin-top: 16px; padding-top: 16px; border-top: 1px solid #e5e7eb; text-align: center; font-size: 12px; color: #6b7280;">
                  עמותת משעול החיים | Walk of Life Foundation<br>
                  <a href="https://wol.org.il" style="color: #7c3aed;">wol.org.il</a>
                </div>` : ''}
              </div>
            `,
          }),
        });

        if (!res.ok) {
          const errorData = await res.text();
          throw new Error(errorData);
        }

        console.log(`Email sent to ${targetEmail}`);
        results.sent++;
        recipientLogs.push({ recipient_name: recipient.organization_name || recipient.full_name || '', recipient_email: targetEmail, recipient_source_id: recipient.id !== 'direct-test' ? recipient.id : null, status: 'sent', error_message: null });

        if (testMode) {
          break;
        }

        // Add delay between emails to avoid rate limiting (max 2 requests per second)
        if (i < recipients.length - 1) {
          await new Promise(resolve => setTimeout(resolve, 1000));
        }
      } catch (emailError: any) {
        console.error(`Failed to send to ${email}:`, emailError);
        results.failed++;
        results.errors.push(`${recipient.organization_name}: ${emailError.message}`);
        recipientLogs.push({ recipient_name: recipient.organization_name || recipient.full_name || '', recipient_email: email!, recipient_source_id: recipient.id !== 'direct-test' ? recipient.id : null, status: 'failed', error_message: emailError.message });
      }
    }

    console.log(`Mail merge complete: ${results.sent} sent, ${results.failed} failed`);

    // Log the mail merge to the database for history tracking
    try {
      const { data: logEntry } = await supabase.from('mail_merge_logs').insert({
        subject,
        from_name: fromName,
        from_email: senderEmail,
        recipient_source: recipientSource,
        recipient_count: recipients.length,
        sent_count: results.sent,
        failed_count: results.failed,
        is_rtl: isRtl,
        include_logo: includeLogo,
        test_mode: testMode || false,
        errors: results.errors.slice(0, 50),
      }).select('id').single();

      // Log individual recipients
      if (logEntry && recipientLogs.length > 0) {
        const recipientRows = recipientLogs.map(r => ({ ...r, merge_log_id: logEntry.id }));
        // Insert in batches of 100
        for (let b = 0; b < recipientRows.length; b += 100) {
          await supabase.from('mail_merge_recipients').insert(recipientRows.slice(b, b + 100));
        }
      }
    } catch (logError) {
      console.error('Failed to log mail merge:', logError);
    }

    return new Response(JSON.stringify(results), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  } catch (error: any) {
    console.error("Error in mail merge function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
});
