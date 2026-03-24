import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Lock } from 'lucide-react';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isSignUp) {
        const { data: authData, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/admin/moments`,
          },
        });

        if (error) throw error;
        if (!authData.user) throw new Error('הרשמה נכשלה');

        // Check if user has admin role
        const { data: roleData } = await supabase
          .from('user_roles')
          .select('role')
          .eq('user_id', authData.user.id)
          .in('role', ['admin'])
          .maybeSingle();

        if (!roleData) {
          await supabase.auth.signOut();
          toast.error('גישה נדחתה. נדרשות הרשאות מנהל.');
          setLoading(false);
          return;
        }

        toast.success('נרשמת בהצלחה! אתה מועבר לדף הניהול...');
        navigate('/admin/moments');
      } else {
        const { data: authData, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;
        if (!authData.user) throw new Error('התחברות נכשלה');

        // Check if user has admin role
        const { data: roleData } = await supabase
          .from('user_roles')
          .select('role')
          .eq('user_id', authData.user.id)
          .in('role', ['admin'])
          .maybeSingle();

        if (!roleData) {
          await supabase.auth.signOut();
          toast.error('גישה נדחתה. נדרשות הרשאות מנהל.');
          setLoading(false);
          return;
        }

        toast.success('התחברת בהצלחה!');
        navigate('/admin/moments');
      }
    } catch (error: any) {
      toast.error('שגיאה: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/10 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-card rounded-lg shadow-xl p-8">
          <div className="flex justify-center mb-6">
            <div className="bg-primary/10 p-4 rounded-full">
              <Lock className="h-8 w-8 text-primary" />
            </div>
          </div>
          
          <h1 className="text-2xl font-bold text-center mb-2">
            {isSignUp ? 'הרשמה למערכת ניהול' : 'כניסת מנהל'}
          </h1>
          <p className="text-muted-foreground text-center mb-6">
            {isSignUp ? 'צור חשבון חדש לניהול התכנים' : 'התחבר כדי לנהל את רגעים של אור'}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">אימייל</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="admin@example.com"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">סיסמה</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
              />
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={loading}
            >
              {loading ? (isSignUp ? 'נרשם...' : 'מתחבר...') : (isSignUp ? 'הרשם' : 'התחבר')}
            </Button>

            <div className="text-center mt-4">
              <button
                type="button"
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-sm text-primary hover:underline"
              >
                {isSignUp ? 'כבר יש לך חשבון? התחבר כאן' : 'אין לך חשבון? הירשם כאן'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
