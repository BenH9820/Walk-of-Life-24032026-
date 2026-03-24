import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { Trash2, Plus, Save, ArrowUp, ArrowDown, ExternalLink, LogOut } from 'lucide-react';
import { ShareAppDialog } from '@/components/ShareAppDialog';

interface NewsItem {
  id: string;
  title: string;
  url: string;
  is_active: boolean;
  display_order: number;
}

export default function AdminPalliativeNews() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [newItem, setNewItem] = useState({ title: '', url: '' });
  const navigate = useNavigate();

  useEffect(() => {
    checkAuth();
    fetchNews();
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      navigate('/admin/login');
      return;
    }
    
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

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/admin/login');
  };

  const fetchNews = async () => {
    try {
      const { data, error } = await supabase
        .from('palliative_news')
        .select('*')
        .order('display_order', { ascending: true });

      if (error) throw error;
      setNews(data || []);
    } catch (error) {
      console.error('Error fetching news:', error);
      toast.error('שגיאה בטעינת החדשות');
    } finally {
      setLoading(false);
    }
  };

  const addNews = async () => {
    if (!newItem.title || !newItem.url) {
      toast.error('יש למלא כותרת וקישור');
      return;
    }

    try {
      const maxOrder = Math.max(...news.map(n => n.display_order), 0);
      const { error } = await supabase
        .from('palliative_news')
        .insert({
          title: newItem.title,
          url: newItem.url,
          display_order: maxOrder + 1,
          is_active: true,
        });

      if (error) throw error;
      
      toast.success('חדשה נוספה בהצלחה');
      setNewItem({ title: '', url: '' });
      fetchNews();
    } catch (error) {
      console.error('Error adding news:', error);
      toast.error('שגיאה בהוספת חדשה');
    }
  };

  const updateNews = async (id: string, updates: Partial<NewsItem>) => {
    try {
      const { error } = await supabase
        .from('palliative_news')
        .update(updates)
        .eq('id', id);

      if (error) throw error;
      
      toast.success('עודכן בהצלחה');
      fetchNews();
    } catch (error) {
      console.error('Error updating news:', error);
      toast.error('שגיאה בעדכון');
    }
  };

  const deleteNews = async (id: string) => {
    if (!confirm('האם למחוק חדשה זו?')) return;

    try {
      const { error } = await supabase
        .from('palliative_news')
        .delete()
        .eq('id', id);

      if (error) throw error;
      
      toast.success('נמחק בהצלחה');
      fetchNews();
    } catch (error) {
      console.error('Error deleting news:', error);
      toast.error('שגיאה במחיקה');
    }
  };

  const moveNews = async (index: number, direction: 'up' | 'down') => {
    const newNews = [...news];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;

    if (targetIndex < 0 || targetIndex >= newNews.length) return;

    // Swap items
    [newNews[index], newNews[targetIndex]] = [newNews[targetIndex], newNews[index]];

    // Update display_order for both items
    try {
      await Promise.all([
        supabase
          .from('palliative_news')
          .update({ display_order: targetIndex })
          .eq('id', newNews[targetIndex].id),
        supabase
          .from('palliative_news')
          .update({ display_order: index })
          .eq('id', newNews[index].id)
      ]);

      fetchNews();
    } catch (error) {
      console.error('Error reordering news:', error);
      toast.error('שגיאה בשינוי סדר');
    }
  };

  if (loading) {
    return (
      <div className="container py-8">
        <div className="text-center">טוען...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30 py-8" dir="rtl">
      <div className="container max-w-6xl">
        {/* Header with Navigation */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold font-heebo mb-2">ניהול חדשות טיפול פליאטיבי</h1>
            <div className="flex gap-2 flex-wrap">
              <Button variant="ghost" size="sm" asChild>
                <Link to="/admin/moments"><strong>עבור לרגעים מאירים</strong></Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/admin/donors"><strong>עבור לתורמים</strong></Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/admin/volunteers"><strong>עבור למתנדבים</strong></Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/admin/memory"><strong>עבור למסע הזיכרון</strong></Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/admin/testimonials"><strong>עבור למכתבי תודה</strong></Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/admin/newsletters"><strong>עבור לידיעונים</strong></Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/admin/documents"><strong>עבור למסמכי שקיפות</strong></Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/admin/ambulance"><strong>עבור ליוסי אמבולנס</strong></Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/admin/in-kind-donations"><strong>עבור לתרומות בעין</strong></Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/admin/store"><strong>עבור לניהול החנות</strong></Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/admin/pwa"><strong>עבור לניהול PWA</strong></Link>
              </Button>
              <ShareAppDialog />
            </div>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="ml-2 h-4 w-4" />
            התנתק
          </Button>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="font-heebo">הוסף חדשה חדשה</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">כותרת החדשה</Label>
                <Input
                  id="title"
                  value={newItem.title}
                  onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                  placeholder="לדוגמה: מחקר חדש בתחום הטיפול הפליאטיבי"
                  className="font-assistant"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="url">קישור</Label>
                <Input
                  id="url"
                  type="url"
                  value={newItem.url}
                  onChange={(e) => setNewItem({ ...newItem, url: e.target.value })}
                  placeholder="https://..."
                  className="font-assistant"
                />
              </div>
              <Button onClick={addNews} className="w-full">
                <Plus className="ml-2 h-4 w-4" />
                הוסף חדשה
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <h2 className="text-xl font-bold font-heebo">חדשות קיימות</h2>
          
          {news.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-muted-foreground">
                אין חדשות להצגה
              </CardContent>
            </Card>
          ) : (
            news.map((item, index) => (
              <Card key={item.id}>
                <CardContent className="py-4">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 space-y-2">
                        <Input
                          value={item.title}
                          onChange={(e) => {
                            const updated = [...news];
                            updated[index].title = e.target.value;
                            setNews(updated);
                          }}
                          className="font-assistant font-medium"
                        />
                        <Input
                          value={item.url}
                          onChange={(e) => {
                            const updated = [...news];
                            updated[index].url = e.target.value;
                            setNews(updated);
                          }}
                          className="font-assistant text-sm"
                        />
                      </div>
                      
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => moveNews(index, 'up')}
                          disabled={index === 0}
                        >
                          <ArrowUp className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => moveNews(index, 'down')}
                          disabled={index === news.length - 1}
                        >
                          <ArrowDown className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <Switch
                            checked={item.is_active}
                            onCheckedChange={(checked) => 
                              updateNews(item.id, { is_active: checked })
                            }
                          />
                          <Label className="text-sm">
                            {item.is_active ? 'פעיל' : 'לא פעיל'}
                          </Label>
                        </div>
                        
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1"
                        >
                          <ExternalLink className="h-3 w-3" />
                          צפה בקישור
                        </a>
                      </div>

                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateNews(item.id, { 
                            title: item.title, 
                            url: item.url 
                          })}
                        >
                          <Save className="ml-2 h-4 w-4" />
                          שמור
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => deleteNews(item.id)}
                        >
                          <Trash2 className="ml-2 h-4 w-4" />
                          מחק
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
