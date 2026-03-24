import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { Trash2, Plus, Save, ArrowLeft } from 'lucide-react';
import { ShareAppDialog } from '@/components/ShareAppDialog';

interface Testimonial {
  id: string;
  author_name: string;
  content: string;
  date: string;
  display_order: number;
}

export default function AdminTestimonials() {
  const navigate = useNavigate();
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    author_name: '',
    content: '',
    date: '',
    display_order: 0,
  });

  useEffect(() => {
    checkAuth();
    fetchTestimonials();
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      navigate('/admin/login');
      return;
    }
    
    // Verify user has admin/staff role
    const { data: roleData, error } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', user.id)
      .in('role', ['admin', 'staff'])
      .maybeSingle();
      
    if (error || !roleData) {
      toast.error('Access denied - Admin privileges required');
      navigate('/');
    }
  };

  const fetchTestimonials = async () => {
    try {
      const { data, error } = await supabase
        .from('testimonials')
        .select('*')
        .order('display_order', { ascending: true });

      if (error) throw error;
      setTestimonials(data || []);
    } catch (error) {
      console.error('Error fetching testimonials:', error);
      toast.error('שגיאה בטעינת המכתבים');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (testimonial: Testimonial) => {
    setEditingId(testimonial.id);
    setFormData({
      author_name: testimonial.author_name,
      content: testimonial.content,
      date: testimonial.date,
      display_order: testimonial.display_order,
    });
  };

  const handleSave = async () => {
    if (!formData.author_name || !formData.content || !formData.date) {
      toast.error('נא למלא את כל השדות');
      return;
    }

    try {
      if (editingId) {
        const { error } = await supabase
          .from('testimonials')
          .update(formData)
          .eq('id', editingId);

        if (error) throw error;
        toast.success('המכתב עודכן בהצלחה');
      } else {
        const { error } = await supabase
          .from('testimonials')
          .insert([formData]);

        if (error) throw error;
        toast.success('המכתב נוסף בהצלחה');
      }

      setEditingId(null);
      setFormData({ author_name: '', content: '', date: '', display_order: 0 });
      fetchTestimonials();
    } catch (error) {
      console.error('Error saving testimonial:', error);
      toast.error('שגיאה בשמירת המכתב');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('האם אתה בטוח שברצונך למחוק מכתב זה?')) return;

    try {
      const { error } = await supabase
        .from('testimonials')
        .delete()
        .eq('id', id);

      if (error) throw error;
      toast.success('המכתב נמחק בהצלחה');
      fetchTestimonials();
    } catch (error) {
      console.error('Error deleting testimonial:', error);
      toast.error('שגיאה במחיקת המכתב');
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({ author_name: '', content: '', date: '', display_order: 0 });
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">ניהול מכתבי תודה</h1>
            <div className="flex gap-2 mt-2 flex-wrap">
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/moments">עבור לרגעים של אור</a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/donors"><strong>עבור לתורמים</strong></a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/volunteers"><strong>עבור למתנדבים</strong></a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/memory">עבור למסע הזיכרון</a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/newsletters">עבור לידיעונים</a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/documents">עבור למסמכי שקיפות</a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/ambulance"><strong>עבור ליוסי אמבולנס</strong></a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/in-kind-donations"><strong>עבור לתרומות בעין</strong></a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/store"><strong>עבור לניהול החנות</strong></a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/pwa"><strong>עבור לניהול PWA</strong></a>
              </Button>
              <ShareAppDialog />
            </div>
          </div>
        </div>

        {/* Edit Form */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>{editingId ? 'עריכת מכתב' : 'הוספת מכתב חדש'}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">שם הכותב</label>
              <Input
                value={formData.author_name}
                onChange={(e) => setFormData({ ...formData, author_name: e.target.value })}
                placeholder="שם מלא"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">תוכן המכתב</label>
              <Textarea
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                placeholder="תוכן מכתב התודה..."
                rows={6}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">תאריך</label>
              <Input
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                placeholder="לדוגמה: ינואר 2025"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">סדר תצוגה</label>
              <Input
                type="number"
                value={formData.display_order}
                onChange={(e) => setFormData({ ...formData, display_order: parseInt(e.target.value) || 0 })}
              />
            </div>

            <div className="flex gap-2">
              <Button onClick={handleSave}>
                <Save className="h-4 w-4 mr-2" />
                {editingId ? 'שמור שינויים' : 'הוסף מכתב'}
              </Button>
              {editingId && (
                <Button variant="outline" onClick={handleCancel}>
                  ביטול
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Testimonials List */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">מכתבים קיימים</h2>
          {loading ? (
            <div className="text-center py-8">טוען...</div>
          ) : testimonials.length === 0 ? (
            <Card>
              <CardContent className="text-center py-8 text-muted-foreground">
                אין מכתבים להצגה
              </CardContent>
            </Card>
          ) : (
            testimonials.map((testimonial) => (
              <Card key={testimonial.id}>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-bold text-lg">{testimonial.author_name}</h3>
                      <p className="text-sm text-muted-foreground">{testimonial.date}</p>
                      <p className="text-xs text-muted-foreground">סדר: {testimonial.display_order}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(testimonial)}
                      >
                        ערוך
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDelete(testimonial.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <p className="whitespace-pre-wrap text-muted-foreground">{testimonial.content}</p>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
