import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface AmbulanceRequest {
  id: string;
  request_date: string;
  trip_date: string;
  trip_time: string;
  return_time?: string;
  patient_name: string;
  patient_id: string;
  patient_phone?: string;
  patient_phone_secondary?: string;
  pickup_address: string;
  destination_address: string;
  contact_person_name: string;
  contact_person_phone: string;
  contact_person_relation: string;
  needs_wheelchair: boolean;
  needs_oxygen: boolean;
  needs_waiting: boolean;
  family_name_for_waiting?: string;
  pickup_has_elevator: boolean;
  round_trip: boolean;
  ambulance_waiting_required: boolean;
  escort_name?: string;
  escort_relation?: string;
  escort_id?: string;
  escort_phone?: string;
  escort_phone_secondary?: string;
  escort_email?: string;
  escort_notes?: string;
  additional_notes?: string;
  service_type: string;
  coordinator_type?: string;
  coordinator_name?: string;
  medical_equipment_adjustable_bed?: boolean;
  medical_equipment_oxygen_system?: boolean;
  medical_equipment_monitor?: boolean;
  medical_equipment_iv_kit?: boolean;
  medical_equipment_catheter_kit?: boolean;
  medical_equipment_suction?: boolean;
  medical_equipment_support_pillows?: boolean;
  required_medications_morphine?: boolean;
  required_medications_midazolam?: boolean;
  required_medications_ondansetron?: boolean;
  required_medications_atropine?: boolean;
  required_medications_dexamethasone?: boolean;
  medical_team_notes?: string;
  known_medical_risks?: string;
  palliative_medical_file?: boolean;
  case_description?: string;
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { requestId } = await req.json();

    if (!requestId) {
      throw new Error('Request ID is required');
    }

    // Initialize Supabase client
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Fetch the request details
    const { data: request, error: fetchError } = await supabase
      .from('ambulance_requests')
      .select('*')
      .eq('id', requestId)
      .single();

    if (fetchError || !request) {
      throw new Error('Failed to fetch ambulance request');
    }

    // Format the WhatsApp message in Hebrew
    const message = formatWhatsAppMessage(request);

    // WhatsApp numbers for Yossi Ambulance
    const victoriaNumber = '972506412070'; // 050-641-2070
    const aylonNumber = '972528509904';    // 052-850-9904

    // Send to both numbers
    const victoriaUrl = `https://wa.me/${victoriaNumber}?text=${encodeURIComponent(message)}`;
    const aylonUrl = `https://wa.me/${aylonNumber}?text=${encodeURIComponent(message)}`;

    // Update the request to mark WhatsApp as sent
    const { error: updateError } = await supabase
      .from('ambulance_requests')
      .update({ 
        whatsapp_sent_at: new Date().toISOString()
      })
      .eq('id', requestId);

    if (updateError) {
      console.error('Error updating request:', updateError);
    }

    console.log('WhatsApp message prepared for:', { victoriaNumber, aylonNumber });

    return new Response(
      JSON.stringify({ 
        success: true,
        victoriaUrl,
        aylonUrl,
        message: 'WhatsApp links generated successfully'
      }),
      { 
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );

  } catch (error: any) {
    console.error('Error in send-ambulance-request:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  }
});

function formatWhatsAppMessage(request: AmbulanceRequest): string {
  // Create update link
  const updateUrl = `https://psadeapcstjlyrmdshxw.supabase.co/storage/v1/render/image/public/transparency-documents/ambulance-status/${request.id}`;
  const actualUpdateUrl = `https://mashoulhachayim.lovable.app/ambulance-status/${request.id}`;
  
  const lines = [
    '🚑 *בקשת הסעת מטופל - משעול החיים*',
    '',
    `📅 *תאריך בקשה:* ${formatDate(request.request_date)}`,
    '',
    `🔗 *לעדכון סטטוס:* ${actualUpdateUrl}`,
    '',
    '👤 *פרטי המטופל:*',
    `שם: ${request.patient_name}`,
    `ת.ז: ${request.patient_id}`,
  ];

  if (request.patient_phone) {
    lines.push(`טלפון: ${request.patient_phone}`);
  }

  if (request.patient_phone_secondary) {
    lines.push(`טלפון נוסף: ${request.patient_phone_secondary}`);
  }

  lines.push(
    '',
    '🗓️ *פרטי ההסעה:*',
    `תאריך: ${formatDate(request.trip_date)}`,
    `שעת איסוף: ${request.trip_time}`,
  );

  if (request.return_time) {
    lines.push(`שעת חזרה: ${request.return_time}`);
  }

  if (request.ambulance_waiting_required) {
    lines.push('⏳ נדרשת המתנת אמבולנס');
  }

  if (request.case_description) {
    lines.push('', '📋 *פרטי המקרה/משאלה/בקשה:*', request.case_description);
  }

  lines.push(
    '',
    '📍 *מיקומים:*',
    `נקודת איסוף: ${request.pickup_address}`,
    request.pickup_has_elevator ? '✅ יש מעלית' : '❌ אין מעלית',
    `יעד: ${request.destination_address}`,
    request.round_trip ? '🔄 הסעה הלוך וחזור' : '➡️ הסעה חד כיוונית',
    '',
    '🏥 *צרכים רפואיים:*',
  );

  const medicalNeeds = [];
  if (request.needs_wheelchair) medicalNeeds.push('כיסא גלגלים');
  if (request.needs_oxygen) medicalNeeds.push('חיבור לחמצן');
  if (request.needs_waiting) {
    medicalNeeds.push(`המתנה עם המטופל${request.family_name_for_waiting ? ` (משפחה: ${request.family_name_for_waiting})` : ''}`);
  }

  if (medicalNeeds.length > 0) {
    lines.push(medicalNeeds.join(', '));
  } else {
    lines.push('אין צרכים בסיסיים');
  }

  // Medical Equipment
  const equipment = [];
  if (request.medical_equipment_adjustable_bed) equipment.push('מיטה מתכווננת');
  if (request.medical_equipment_oxygen_system) equipment.push('מערכת חמצן');
  if (request.medical_equipment_monitor) equipment.push('מוניטור/סטורציה');
  if (request.medical_equipment_iv_kit) equipment.push('ערכת עירוי ותרופות');
  if (request.medical_equipment_catheter_kit) equipment.push('ציוד סניטרי');
  if (request.medical_equipment_suction) equipment.push('ערכת יניקה');
  if (request.medical_equipment_support_pillows) equipment.push('כריות תמיכה');

  if (equipment.length > 0) {
    lines.push('', '🩺 *ציוד רפואי נדרש:*', equipment.map(e => `• ${e}`).join('\n'));
  }

  // Required Medications
  const medications = [];
  if (request.required_medications_morphine) medications.push('מורפין/אוקסיקודון');
  if (request.required_medications_midazolam) medications.push('מידזולם');
  if (request.required_medications_ondansetron) medications.push('Ondansetron');
  if (request.required_medications_atropine) medications.push('אטרופין');
  if (request.required_medications_dexamethasone) medications.push('דקסמטזון');

  if (medications.length > 0) {
    lines.push('', '💊 *תרופות נדרשות (בפיקוח רופא):*', medications.map(m => `• ${m}`).join('\n'));
  }

  // Medical Team Notes
  if (request.medical_team_notes) {
    lines.push('', '👨‍⚕️ *צוות מלווה:*', request.medical_team_notes);
  }

  // Known Medical Risks
  if (request.known_medical_risks) {
    lines.push('', '⚠️ *סיכונים רפואיים:*', request.known_medical_risks);
  }

  // Palliative Medical File
  if (request.palliative_medical_file) {
    lines.push('', '📋 *יש להכין תיק רפואי פליאטיבי לדרך*');
  }

  lines.push(
    '',
    '👥 *איש קשר בזמן האירוע:*',
    `שם: ${request.contact_person_name}`,
    `קשר ישיר: ${request.contact_person_relation}`,
    `טלפון: ${request.contact_person_phone}`,
  );

  if (request.escort_name) {
    const escortRelations: Record<string, string> = {
      'spouse': 'בן/בת זוג',
      'child': 'בן/בת',
      'grandchild': 'נכד/ה',
      'family': 'בן משפחה',
      'friend': 'חבר',
      'guardian': 'אפוטרופוס'
    };
    
    lines.push(
      '',
      '🤝 *פרטי המלווה:*',
      `שם: ${request.escort_name}`,
    );
    
    if (request.escort_relation) {
      lines.push(`קרבה: ${escortRelations[request.escort_relation] || request.escort_relation}`);
    }
    
    if (request.escort_id) {
      lines.push(`ת.ז: ${request.escort_id}`);
    }
    
    if (request.escort_phone) {
      lines.push(`טלפון: ${request.escort_phone}`);
    }
    
    if (request.escort_phone_secondary) {
      lines.push(`טלפון נוסף: ${request.escort_phone_secondary}`);
    }
    
    if (request.escort_email) {
      lines.push(`מייל: ${request.escort_email}`);
    }
    
    if (request.escort_notes) {
      lines.push(`הערות: ${request.escort_notes}`);
    }
  }

  if (request.service_type) {
    const serviceTypes: Record<string, string> = {
      'palliative': '💜 *סוג שירות:* פליאטיבי',
      'icu': '🏥 *סוג שירות:* נט"ן (טיפול נמרץ)',
      'other': '📋 *סוג שירות:* אחר'
    };
    
    lines.push('', serviceTypes[request.service_type] || '');
    
    if (request.service_type === 'palliative' && request.coordinator_name) {
      lines.push(`רכז: ${request.coordinator_name} (${request.coordinator_type || ''})`);
    }
  }

  if (request.additional_notes) {
    lines.push('', '📝 *הערות נוספות:*', request.additional_notes);
  }

  lines.push(
    '',
    '---',
    '📞 *איש קשר בעמותה:*',
    'בן הראל: 054-433-8712',
    '📱 משעול החיים: 051-558-5368',
  );

  return lines.join('\n');
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('he-IL', { 
    year: 'numeric', 
    month: '2-digit', 
    day: '2-digit' 
  });
}