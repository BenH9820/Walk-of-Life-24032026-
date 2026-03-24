import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages, language, userIdentifier } = await req.json();
    
    // Get client IP for rate limiting
    const clientIp = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 
                     req.headers.get('x-real-ip') || 
                     userIdentifier ||
                     'unknown';
    
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const lovableApiKey = Deno.env.get('LOVABLE_API_KEY');
    
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Check rate limit - 10 conversation logs per hour per IP
    const { data: canProceed, error: rateLimitError } = await supabase.rpc('check_rate_limit', {
      _user_identifier: clientIp,
      _form_type: 'log_conversation',
      _max_submissions: 10,
      _time_window_hours: 1
    });

    if (rateLimitError) {
      console.error('Rate limit check error:', rateLimitError);
    }

    if (canProceed === false) {
      return new Response(
        JSON.stringify({ error: "Rate limit exceeded. Please try again later." }),
        { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Log this submission
    await supabase.rpc('log_form_submission', {
      _user_identifier: clientIp,
      _form_type: 'log_conversation',
      _ip_address: clientIp
    });

    // Create conversation record
    const { data: conversation, error: convError } = await supabase
      .from('conversations')
      .insert({
        user_identifier: userIdentifier,
        language: language || 'he',
        status: 'new'
      })
      .select()
      .single();

    if (convError) {
      console.error('Error creating conversation:', convError);
      throw convError;
    }

    // Insert all messages
    const messagesToInsert = messages.map((msg: any) => ({
      conversation_id: conversation.id,
      role: msg.role,
      content: msg.content
    }));

    const { error: msgError } = await supabase
      .from('messages')
      .insert(messagesToInsert);

    if (msgError) {
      console.error('Error inserting messages:', msgError);
      throw msgError;
    }

    // Use Lovable AI to analyze the conversation
    if (lovableApiKey) {
      try {
        const conversationText = messages
          .map((m: any) => `${m.role}: ${m.content}`)
          .join('\n');

        const analysisResponse = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${lovableApiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: 'google/gemini-2.5-flash',
            messages: [
              {
                role: 'system',
                content: `You are analyzing conversations for Walk of Life Foundation. Categorize the conversation into one of these categories: palliative_care, moments_of_light, memory_journey, volunteers, donations, patient_info, family_info, general. Also determine the sentiment: positive, neutral, negative, or urgent. Provide a brief summary (max 100 words). Respond ONLY with valid JSON in this exact format: {"category": "category_name", "sentiment": "sentiment_type", "summary": "brief summary"}`
              },
              {
                role: 'user',
                content: `Analyze this conversation:\n\n${conversationText}`
              }
            ],
          }),
        });

        if (analysisResponse.ok) {
          const analysisData = await analysisResponse.json();
          const analysisText = analysisData.choices[0].message.content;
          
          // Parse JSON response
          const analysis = JSON.parse(analysisText);

          // Update conversation with analysis
          const { error: updateError } = await supabase
            .from('conversations')
            .update({
              category: analysis.category,
              sentiment: analysis.sentiment,
              summary: analysis.summary
            })
            .eq('id', conversation.id);

          if (updateError) {
            console.error('Error updating conversation analysis:', updateError);
          }
        }
      } catch (error) {
        console.error('Error analyzing conversation:', error);
        // Continue even if analysis fails
      }
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        conversationId: conversation.id 
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('Error in log-conversation:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
