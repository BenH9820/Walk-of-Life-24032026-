import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Volume2, VolumeX, Mic, MicOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useLanguage } from '@/contexts/LanguageContext';
import { toast } from 'sonner';
import daniellaAvatar from '@/assets/daniella-avatar.png';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const { language, t } = useLanguage();

  // Greeting messages in multiple languages
  const greetings = {
    he: 'שלום! אני דניאלה, העוזרת הווירטואלית של עמותת משעול החיים. איך אוכל לעזור לך היום?',
    en: "Hello! I'm Daniella, Walk of Life Foundation's virtual assistant. How can I help you today?",
    ru: 'Здравствуйте! Я Даниэлла, виртуальный помощник фонда "Путь жизни". Как я могу помочь вам сегодня?',
    ar: 'مرحبا! أنا دانييلا، المساعدة الافتراضية لمؤسسة درب الحياة. كيف يمكنني مساعدتك اليوم؟',
    fr: "Bonjour! Je suis Daniella, l'assistante virtuelle de la Fondation Walk of Life. Comment puis-je vous aider aujourd'hui?",
    am: 'ሰላም! እኔ ዳኒኤላ ነኝ፣ የህይወት መንገድ ፋውንዴሽን ቨርቹዋል ረዳት። ዛሬ እንዴት እርዳታ ማድረግ እችላለሁ?'
  };

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const greeting = greetings[language as keyof typeof greetings] || greetings.he;
      setMessages([{ role: 'assistant', content: greeting }]);
    }
  }, [isOpen, language]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const speak = async (text: string) => {
    if (!text || isSpeaking) return;

    // Clean the text for better speech
    const cleanText = (text: string): string => {
      return text
        .replace(/\*\*|__/g, '')
        .replace(/\*|_/g, '')
        .replace(/#{1,6}\s/g, '')
        .replace(/`{1,3}/g, '')
        .replace(/~/g, '')
        .replace(/\[([^\]]+)\]\([^\)]+\)/g, '$1')
        .replace(/^[-•*]\s+/gm, '')
        .replace(/^\d+\.\s+/gm, '')
        .replace(/[\/\\|<>]/g, '')
        .replace(/[^\u0590-\u05FF\u0020-\u007E\s.,:;!?()״־]/g, '')
        .replace(/\s+/g, ' ')
        .replace(/\n+/g, '. ')
        .trim();
    };

    const processedText = cleanText(text);
    if (!processedText) return;

    setIsSpeaking(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/text-to-speech`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
          },
          body: JSON.stringify({
            text: processedText,
            language: language
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Failed to generate speech');
      }

      const audioBlob = await response.blob();
      
      if (audioBlob.size === 0) {
        throw new Error('Received empty audio blob');
      }

      const audioUrl = URL.createObjectURL(audioBlob);
      
      const audio = new Audio(audioUrl);
      audioRef.current = audio;
      
      audio.onended = () => {
        setIsSpeaking(false);
        URL.revokeObjectURL(audioUrl);
        audioRef.current = null;
      };
      
      audio.onerror = () => {
        setIsSpeaking(false);
        URL.revokeObjectURL(audioUrl);
        audioRef.current = null;
        toast.error(language === 'he' ? 'שגיאה בהפעלת השמע' : 'Failed to play audio');
      };

      await audio.play();
    } catch (error) {
      setIsSpeaking(false);
      audioRef.current = null;
      toast.error(language === 'he' ? 'שגיאה בהפעלת השמע' : 'Failed to play audio');
    }
  };

  const stopSpeaking = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    setIsSpeaking(false);
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        await transcribeAudio(audioBlob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (error) {
      toast.error(language === 'he' ? 'שגיאה' : 'Error');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const transcribeAudio = async (audioBlob: Blob) => {
    setIsLoading(true);
    try {
      const reader = new FileReader();
      reader.readAsDataURL(audioBlob);
      
      const base64Audio = await new Promise<string>((resolve) => {
        reader.onloadend = () => {
          const base64 = (reader.result as string).split(',')[1];
          resolve(base64);
        };
      });
      
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/voice-to-text`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
          },
          body: JSON.stringify({ audio: base64Audio }),
        }
      );

      if (!response.ok) {
        throw new Error('Transcription failed');
      }

      const { text } = await response.json();
      setInput(text);
    } catch (error) {
      toast.error(language === 'he' ? 'שגיאה' : 'Error');
    } finally {
      setIsLoading(false);
    }
  };

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/daniella-chat`;
      
      const response = await fetch(CHAT_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({
          messages: [...messages, userMessage],
          language,
        }),
      });

      if (response.status === 429) {
        toast.error('Too many requests. Please try again later.');
        setIsLoading(false);
        return;
      }

      if (response.status === 402) {
        toast.error('Service temporarily unavailable. Please try again later.');
        setIsLoading(false);
        return;
      }

      if (!response.ok || !response.body) {
        throw new Error('Failed to get response');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let textBuffer = '';
      let streamDone = false;
      let assistantContent = '';

      while (!streamDone) {
        const { done, value } = await reader.read();
        if (done) break;
        
        textBuffer += decoder.decode(value, { stream: true });

        let newlineIndex: number;
        while ((newlineIndex = textBuffer.indexOf('\n')) !== -1) {
          let line = textBuffer.slice(0, newlineIndex);
          textBuffer = textBuffer.slice(newlineIndex + 1);

          if (line.endsWith('\r')) line = line.slice(0, -1);
          if (line.startsWith(':') || line.trim() === '') continue;
          if (!line.startsWith('data: ')) continue;

          const jsonStr = line.slice(6).trim();
          if (jsonStr === '[DONE]') {
            streamDone = true;
            break;
          }

          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content;
            if (content) {
              assistantContent += content;
              setMessages(prev => {
                const last = prev[prev.length - 1];
                if (last?.role === 'assistant') {
                  return prev.map((m, i) => 
                    i === prev.length - 1 ? { ...m, content: assistantContent } : m
                  );
                }
                return [...prev, { role: 'assistant', content: assistantContent }];
              });
            }
          } catch {
            textBuffer = line + '\n' + textBuffer;
            break;
          }
        }
      }

      // Speak the response
      if (assistantContent) {
        speak(assistantContent);
      }

    } catch (error) {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const quickActions = {
    he: [
      { label: '🩺 בקשת תמיכה', path: '/patient-info' },
      { label: '⭐ הגשמת משאלה', path: '/my-wish' },
      { label: '🤝 התנדבות', path: '/volunteers' },
      { label: '💝 תרומה', path: '/donate' },
    ],
    en: [
      { label: '🩺 Request Support', path: '/patient-info' },
      { label: '⭐ Make a Wish', path: '/my-wish' },
      { label: '🤝 Volunteer', path: '/volunteers' },
      { label: '💝 Donate', path: '/donate' },
    ],
    ru: [
      { label: '🩺 Запрос поддержки', path: '/patient-info' },
      { label: '⭐ Загадать желание', path: '/my-wish' },
      { label: '🤝 Волонтерство', path: '/volunteers' },
      { label: '💝 Пожертвование', path: '/donate' },
    ],
  };

  const actions = quickActions[language as keyof typeof quickActions] || quickActions.he;

  return (
    <>
      {/* Chat Bubble Button */}
      {!isOpen && (
        <div className="fixed bottom-24 ltr:right-8 rtl:left-8 z-[100] flex items-center gap-4">
          <div className="relative">
            <div className="absolute inset-0 bg-secondary/30 rounded-lg blur-xl animate-pulse"></div>
            <div className="relative bg-gradient-to-r from-secondary to-secondary/90 border-4 border-white rounded-lg shadow-2xl px-6 py-4 animate-pulse">
              <p className="text-lg font-bold text-white whitespace-nowrap drop-shadow-lg">
                {language === 'he' ? '✨ דניאלה כאן לעזור! ✨' : 
                 language === 'en' ? '✨ Daniella here to help! ✨' :
                 language === 'ru' ? '✨ Даниэлла здесь, чтобы помочь! ✨' :
                 language === 'ar' ? '✨ دانييلا هنا للمساعدة! ✨' :
                 language === 'fr' ? '✨ Daniella ici pour aider! ✨' :
                 '✨ ዳኒኤላ እዚህ ለመርዳት! ✨'}
              </p>
              <p className="text-sm font-semibold text-white/90 whitespace-nowrap drop-shadow-lg text-center mt-1">
                {language === 'he' ? 'בכתב או בדיבור' : 
                 language === 'en' ? 'In writing or speech' :
                 language === 'ru' ? 'Письменно или устно' :
                 language === 'ar' ? 'كتابة أو حديثاً' :
                 language === 'fr' ? 'Par écrit ou par la parole' :
                 'በጽሑፍ ወይም በንግግር'}
              </p>
            </div>
          </div>
          <Button
            onClick={() => setIsOpen(true)}
            className="h-20 w-20 rounded-full shadow-2xl hover:shadow-3xl transition-all bg-secondary hover:bg-secondary/90 border-4 border-white flex items-center justify-center animate-pulse hover:scale-110"
            aria-label="Open chat"
          >
            <Avatar className="h-16 w-16 border-2 border-white">
              <AvatarImage src={daniellaAvatar} alt="Daniella" />
              <AvatarFallback className="bg-secondary text-secondary-foreground font-bold">
                D
              </AvatarFallback>
            </Avatar>
          </Button>
        </div>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 ltr:right-8 rtl:left-8 w-[280px] h-[450px] bg-background border rounded-lg shadow-2xl flex flex-col z-[100] animate-in slide-in-from-bottom-4">
          {/* Header */}
          <div className="flex items-center gap-3 p-4 border-b bg-secondary/10">
            <Avatar className="h-10 w-10">
              <AvatarImage src={daniellaAvatar} alt="Daniella" />
              <AvatarFallback className="bg-secondary text-secondary-foreground">D</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h3 className="font-semibold">
                {language === 'he' ? 'דניאלה' :
                 language === 'ru' ? 'Даниэлла' :
                 language === 'ar' ? 'دانييلا' :
                 'Daniella'}
              </h3>
              <p className="text-xs text-muted-foreground">
                {language === 'he' ? 'עוזרת וירטואלית' :
                 language === 'en' ? 'Virtual Assistant' :
                 language === 'ru' ? 'Виртуальный помощник' :
                 language === 'ar' ? 'مساعدة افتراضية' :
                 language === 'fr' ? 'Assistante virtuelle' :
                 'ቨርቹዋል ረዳት'}
              </p>
            </div>
            {isSpeaking ? (
              <Button size="icon" variant="ghost" onClick={stopSpeaking}>
                <VolumeX className="h-5 w-5" />
              </Button>
            ) : (
              <Button size="icon" variant="ghost" disabled>
                <Volume2 className="h-5 w-5 text-muted-foreground" />
              </Button>
            )}
            <Button size="icon" variant="ghost" onClick={() => setIsOpen(false)}>
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Messages */}
          <ScrollArea className="flex-1 p-4" ref={scrollRef}>
            <div className="space-y-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex gap-3 ${
                    message.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {message.role === 'assistant' && (
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={daniellaAvatar} alt="Daniella" />
                      <AvatarFallback className="bg-secondary text-secondary-foreground text-xs">
                        D
                      </AvatarFallback>
                    </Avatar>
                  )}
                  <div
                    className={`rounded-lg px-4 py-2 max-w-[80%] ${
                      message.role === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex gap-3 justify-start">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={daniellaAvatar} alt="Daniella" />
                    <AvatarFallback className="bg-secondary text-secondary-foreground text-xs">
                      D
                    </AvatarFallback>
                  </Avatar>
                  <div className="rounded-lg px-4 py-2 bg-muted">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-foreground/40 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-2 h-2 bg-foreground/40 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-2 h-2 bg-foreground/40 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Actions */}
            {messages.length <= 1 && !isLoading && (
              <div className="mt-4 space-y-2">
              <p className="text-xs text-muted-foreground text-center mb-2">
                {language === 'he' ? 'פעולות מהירות:' :
                 language === 'en' ? 'Quick actions:' :
                 language === 'ru' ? 'Быстрые действия:' :
                 language === 'ar' ? 'إجراءات سريعة:' :
                 language === 'fr' ? 'Actions rapides:' :
                 'ፈጣን ድርጊቶች:'}
              </p>
                <div className="grid grid-cols-2 gap-2">
                  {actions.map((action, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      className="text-xs h-auto py-2"
                      onClick={() => {
                        setInput(action.label);
                        window.open(action.path, '_blank');
                      }}
                    >
                      {action.label}
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </ScrollArea>

          {/* Input */}
          <div className="p-4 border-t">
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={language === 'he' ? 'הקלד/י הודעה...' :
                            language === 'en' ? 'Type a message...' :
                            language === 'ru' ? 'Введите сообщение...' :
                            language === 'ar' ? 'اكتب رسالة...' :
                            language === 'fr' ? 'Tapez un message...' :
                            'መልእክት ይተይቡ...'}
                disabled={isLoading || isRecording}
                className="flex-1"
              />
              <Button
                onClick={isRecording ? stopRecording : startRecording}
                disabled={isLoading}
                size="icon"
                variant={isRecording ? "destructive" : "secondary"}
              >
                {isRecording ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
              </Button>
              <Button
                onClick={sendMessage}
                disabled={isLoading || !input.trim() || isRecording}
                size="icon"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatBot;
