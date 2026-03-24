import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { text, language } = await req.json()

    if (!text) {
      throw new Error('Text is required')
    }

    // Input validation
    if (typeof text !== 'string') {
      throw new Error('Text must be a string')
    }

    if (text.length > 5000) {
      throw new Error('Text exceeds maximum length of 5000 characters')
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const supabase = createClient(supabaseUrl, supabaseKey)

    // Rate limiting: 10 requests per hour per IP
    const clientIp = req.headers.get('x-forwarded-for')?.split(',')[0] || 'unknown'
    const { data: canProceed, error: rateLimitError } = await supabase.rpc('check_rate_limit', {
      _user_identifier: clientIp,
      _form_type: 'text-to-speech',
      _max_submissions: 10,
      _time_window_hours: 1
    })

    if (rateLimitError || !canProceed) {
      return new Response(
        JSON.stringify({ error: 'Rate limit exceeded. Please try again later.' }),
        {
          status: 429,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      )
    }

    await supabase.rpc('log_form_submission', {
      _user_identifier: clientIp,
      _form_type: 'text-to-speech',
      _ip_address: clientIp
    })

    const OPENAI_API_KEY = Deno.env.get('OPENAI_API_KEY')
    if (!OPENAI_API_KEY) {
      throw new Error('OPENAI_API_KEY not configured')
    }

    console.log('Generating speech for text length:', text.length)
    
    // Using nova voice - clear, warm female voice that works well with Hebrew
    const response = await fetch('https://api.openai.com/v1/audio/speech', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'tts-1',
        input: text,
        voice: 'nova',
        response_format: 'mp3',
      }),
    })

    if (!response.ok) {
      const error = await response.text()
      console.error('OpenAI API error:', response.status, error)
      throw new Error(`OpenAI API error: ${response.status}`)
    }

    console.log('Speech generated successfully')

    // Stream the audio back
    return new Response(response.body, {
      headers: {
        ...corsHeaders,
        'Content-Type': 'audio/mpeg',
      },
    })

  } catch (error) {
    console.error('Error in text-to-speech:', error)
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    )
  }
})
