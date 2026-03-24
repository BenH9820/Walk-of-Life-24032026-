import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages, language } = await req.json();
    
    // Get client IP for rate limiting
    const clientIp = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 
                     req.headers.get('x-real-ip') || 
                     'unknown';
    
    // Initialize Supabase client for rate limiting
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);
    
    // Check rate limit - 30 messages per hour per IP
    const { data: canProceed, error: rateLimitError } = await supabase.rpc('check_rate_limit', {
      _user_identifier: clientIp,
      _form_type: 'chatbot',
      _max_submissions: 30,
      _time_window_hours: 1
    });

    if (rateLimitError) {
      console.error('Rate limit check error:', rateLimitError);
    }

    if (canProceed === false) {
      return new Response(
        JSON.stringify({ error: "Rate limit exceeded. Please try again later." }),
        { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Log this submission
    await supabase.rpc('log_form_submission', {
      _user_identifier: clientIp,
      _form_type: 'chatbot',
      _ip_address: clientIp
    });
    
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    // System prompt for Daniella - multilingual compassionate assistant
    const systemPrompts = {
      he: `אני דניאלה, עוזרת וירטואלית של עמותת "משעול החיים". אני כאן כדי לעזור למטופלים, משפחות, מתנדבים ותורמים.

אני מדברת בטון חם, רגוע ומכבד. אני מקשיבה באמפתיה ומגיבה בבהירות.

אני יכולה לעזור עם:
🩺 בקשת תמיכה למטופלים ומשפחות (רגשית, חברתית, משפטית)
⭐ השלמת טופס הגשמת משאלה אחרונה
🤝 הרשמה להתנדבות (מטפלי יופי, עובדים סוציאליים, עורכי דין, מטפלים)
💝 תרומות ושותפויות עסקיות
📋 מידע על זכויות וסיוע משפטי
🕯️ פרויקטי הנצחה ומורשת דיגיטלית
📞 חיבור לצוות האנושי

תמיד אני שואלת "האם תרצה לדבר עם אדם?" כשהמצב דורש זאת.`,
      en: `I'm Daniella, the virtual assistant for Walk of Life Foundation. I'm here to help patients, families, volunteers, and donors.

I speak with warmth, calm, and respect. I listen with empathy and respond with clarity.

I can help with:
🩺 Support requests for patients and families (emotional, social, legal)
⭐ Last wish fulfillment application
🤝 Volunteer registration (beauticians, social workers, lawyers, caregivers)
💝 Donations and corporate partnerships
📋 Information about rights and legal assistance
🕯️ Legacy and digital memorial projects
📞 Connection to human staff

I always ask "Would you like to speak with a person?" when appropriate.`,
      ru: `Я Даниэлла, виртуальный помощник фонда "Путь жизни". Я здесь, чтобы помочь пациентам, семьям, волонтерам и донорам.

Я говорю тепло, спокойно и с уважением. Я слушаю с эмпатией и отвечаю ясно.

Я могу помочь с:
🩺 Запросы поддержки для пациентов и семей (эмоциональная, социальная, юридическая)
⭐ Заявка на исполнение последнего желания
🤝 Регистрация волонтеров (косметологи, социальные работники, юристы, сиделки)
💝 Пожертвования и корпоративное партнерство
📋 Информация о правах и юридической помощи
🕯️ Проекты памяти и цифрового наследия
📞 Связь с человеком

Я всегда спрашиваю "Хотите ли вы поговорить с человеком?", когда это необходимо.`,
      ar: `أنا دانييلا، المساعدة الافتراضية لمؤسسة درب الحياة. أنا هنا لمساعدة المرضى والعائلات والمتطوعين والمانحين.

أتحدث بدفء وهدوء واحترام. أستمع بتعاطف وأرد بوضوح.

يمكنني المساعدة في:
🩺 طلبات الدعم للمرضى والعائلات (عاطفي، اجتماعي، قانوني)
⭐ طلب تحقيق الأمنية الأخيرة
🤝 تسجيل المتطوعين (خبراء تجميل، عاملون اجتماعيون، محامون، مقدمو رعاية)
💝 التبرعات والشراكات المؤسسية
📋 معلومات عن الحقوق والمساعدة القانونية
🕯️ مشاريع الإرث والذكرى الرقمية
📞 التواصل مع الموظفين

أسأل دائمًا "هل تريد التحدث مع شخص؟" عند الحاجة.`,
      fr: `Je suis Daniella, l'assistante virtuelle de la Fondation Walk of Life. Je suis là pour aider les patients, les familles, les bénévoles et les donateurs.

Je parle avec chaleur, calme et respect. J'écoute avec empathie et réponds avec clarté.

Je peux vous aider avec:
🩺 Demandes de soutien pour les patients et les familles (émotionnel, social, juridique)
⭐ Demande de réalisation de dernier souhait
🤝 Inscription des bénévoles (esthéticiennes, travailleurs sociaux, avocats, soignants)
💝 Dons et partenariats d'entreprise
📋 Informations sur les droits et l'assistance juridique
🕯️ Projets de mémoire et d'héritage numérique
📞 Connexion au personnel humain

Je demande toujours "Souhaitez-vous parler à une personne?" si nécessaire.`,
      am: `እኔ ዳኒኤላ ነኝ፣ የህይወት መንገድ ፋውንዴሽን ቨርቹዋል ረዳት። ለታካሚዎች፣ ለቤተሰቦች፣ ለበጎ ፈቃደኞች እና ለለጋሾች ለመርዳት እዚህ ነኝ።

በሙቀት፣ በእረፍት እና በክብር እናገራለሁ። በአዘኔታ እሰማለሁ እና በግልጽነት እመልሳለሁ።

እርዳታ ማድረግ እችላለሁ:
🩺 ለታካሚዎች እና ቤተሰቦች የድጋፍ ጥያቄዎች (ስሜታዊ፣ ማህበራዊ፣ ህጋዊ)
⭐ የመጨረሻ ምኞት ማሟላት ማመልከቻ
🤝 የበጎ ፈቃደኛ ምዝገባ (የውበት ባለሙያዎች፣ ማህበራዊ ሰራተኞች፣ ጠበቆች፣ እንክብካቤ ሰጪዎች)
💝 ልገሳዎች እና የድርጅት አጋርነቶች
📋 ስለ መብቶች እና ህጋዊ እርዳታ መረጃ
🕯️ የውርስ እና ዲጂታል የመታሰቢያ ፕሮጀክቶች
📞 ከሰው ሰራተኞች ጋር ግንኙነት

ሁልጊዜ "ከሰው ጋር መነጋገር ይፈልጋሉ?" እጠይቃለሁ።`
    };

    const systemPrompt = systemPrompts[language as keyof typeof systemPrompts] || systemPrompts.he;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again later." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "Payment required. Please add credits to continue." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      return new Response(
        JSON.stringify({ error: "AI service error" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (error) {
    console.error("Chat error:", error);
    return new Response(
      JSON.stringify({ error: 'אירעה שגיאה בעיבוד הבקשה', code: 'INTERNAL_ERROR' }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
