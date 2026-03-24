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

    const ELEVENLABS_API_KEY = Deno.env.get('ELEVENLABS_API_KEY')
    if (!ELEVENLABS_API_KEY) {
      throw new Error('ELEVENLABS_API_KEY not configured')
    }

    // Select voice based on language for natural pronunciation
    // Using Aria (9BWtsMINqrJLrRacOk9x) for Hebrew/Arabic/Russian - excellent multilingual support
    // Using Sarah (EXAVITQu4vr4xnSDxMaL) for English/French - warm, natural voice
    let voiceId = '9BWtsMINqrJLrRacOk9x'; // Default: Aria (multilingual)
    
    if (language === 'he') {
      voiceId = '9BWtsMINqrJLrRacOk9x'; // Aria - excellent Hebrew pronunciation
    } else if (language === 'en') {
      voiceId = 'EXAVITQu4vr4xnSDxMaL'; // Sarah - natural English
    } else if (language === 'ar') {
      voiceId = '9BWtsMINqrJLrRacOk9x'; // Aria - supports Arabic
    } else if (language === 'ru') {
      voiceId = '9BWtsMINqrJLrRacOk9x'; // Aria - supports Russian
    } else if (language === 'fr') {
      voiceId = 'EXAVITQu4vr4xnSDxMaL'; // Sarah - supports French
    }

    console.log(`Generating speech for language: ${language || 'default'}, text length: ${text.length}, voice: ${voiceId}`)
    
    // Generate speech using Eleven Labs - much better quality than OpenAI TTS
    const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
      method: 'POST',
      headers: {
        'xi-api-key': ELEVENLABS_API_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text: text,
        model_id: 'eleven_multilingual_v2', // Best quality multilingual model
        voice_settings: {
          stability: 0.5,
          similarity_boost: 0.75,
          style: 0.0,
          use_speaker_boost: true
        }
      }),
    })

    if (!response.ok) {
      const error = await response.text()
      console.error('Eleven Labs API error:', response.status, error)
      throw new Error(`Eleven Labs API error: ${response.status}`)
    }

    console.log('Speech generated successfully with Eleven Labs')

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
