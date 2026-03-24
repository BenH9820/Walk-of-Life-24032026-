import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.75.1'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    const { token, formType, userIdentifier } = await req.json()
    
    // Initialize Supabase client for logging
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const supabase = createClient(supabaseUrl, supabaseServiceKey)
    
    // Get request metadata
    const ipAddress = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'unknown'
    const userAgent = req.headers.get('user-agent') || 'unknown'
    
    if (!token) {
      return new Response(
        JSON.stringify({ success: false, error: 'No reCAPTCHA token provided' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // If reCAPTCHA is disabled on client side, allow through
    if (token === 'disabled') {
      console.log('reCAPTCHA disabled, allowing through for form:', formType)
      return new Response(
        JSON.stringify({ success: true, score: 1.0 }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    const RECAPTCHA_SECRET_KEY = Deno.env.get('RECAPTCHA_SECRET_KEY')
    if (!RECAPTCHA_SECRET_KEY) {
      console.error('RECAPTCHA_SECRET_KEY not configured')
      return new Response(
        JSON.stringify({ success: false, error: 'Server configuration error' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Verify token with Google reCAPTCHA
    const verifyUrl = 'https://www.google.com/recaptcha/api/siteverify'
    const verifyResponse = await fetch(verifyUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: `secret=${RECAPTCHA_SECRET_KEY}&response=${token}`,
    })

    const verifyData = await verifyResponse.json()

    console.log('reCAPTCHA verification result:', {
      success: verifyData.success,
      score: verifyData.score,
      action: verifyData.action,
    })

    // For v3, check the score (0.0 - 1.0, higher is better)
    // Typical threshold is 0.5
    const isSuccess = verifyData.success && verifyData.score >= 0.5
    
    // Log the verification attempt
    await supabase.from('recaptcha_logs').insert({
      form_type: formType || 'unknown',
      recaptcha_score: verifyData.score || 0,
      success: isSuccess,
      action: verifyData.action,
      user_identifier: userIdentifier,
      ip_address: ipAddress,
      user_agent: userAgent,
      error_message: isSuccess ? null : 'Score below threshold'
    })
    
    if (isSuccess) {
      return new Response(
        JSON.stringify({ 
          success: true, 
          score: verifyData.score 
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    return new Response(
      JSON.stringify({ 
        success: false, 
        error: 'reCAPTCHA verification failed',
        score: verifyData.score 
      }),
      { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )

  } catch (error: any) {
    console.error('Error verifying reCAPTCHA:', error)
    
    // Try to log the error
    try {
      const supabaseUrl = Deno.env.get('SUPABASE_URL')!
      const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
      const supabase = createClient(supabaseUrl, supabaseServiceKey)
      
      await supabase.from('recaptcha_logs').insert({
        form_type: 'unknown',
        recaptcha_score: 0,
        success: false,
        error_message: error?.message || 'Unknown error'
      })
    } catch (logError) {
      console.error('Failed to log error:', logError)
    }
    
    return new Response(
      JSON.stringify({ success: false, error: 'Verification error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})
