import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { Trash2, LogOut, Plus, Edit } from 'lucide-react';
import { ShareAppDialog } from '@/components/ShareAppDialog';

interface MemoryStory {
  id: string;
  title: string;
  description: string;
  media_url: string | null;
  media_type: string | null;
  category: string;
  display_order: number;
}

const categoryLabels: Record<string, string> = {
  'life-story': 'סיפור חיים',
  'memory-album': 'אלבום זיכרונות',
  'future-letters': 'מכתבים לעתיד',
  'memory-garden': 'גן הזיכרון',
};

export default function AdminMemory() {
  const [stories, setStories] = useState<MemoryStory[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [editingStory, setEditingStory] = useState<MemoryStory | null>(null);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'life-story',
  });
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    checkAuth();
    fetchStories();
    checkAndAddIlyaStory();
  }, []);

  const checkAndAddIlyaStory = async () => {
    try {
      const { data: existingStories } = await supabase
        .from('memory_stories')
        .select('*')
        .eq('title', 'איליה בריט ז"ל - ילד נפלא');

      if (existingStories && existingStories.length === 0) {
        // Import and upload the image
        const ilyaImage1 = await import('@/assets/ilya-brit-1.jpg');
        
        // Convert image to blob and upload
        const response = await fetch(ilyaImage1.default);
        const blob = await response.blob();
        const fileName = `ilya-brit-${Date.now()}.jpg`;
        
        const { error: uploadError } = await supabase.storage
          .from('memory-media')
          .upload(fileName, blob);

        if (uploadError) {
          console.error('Error uploading Ilya image:', uploadError);
          return;
        }

        const { data: { publicUrl } } = supabase.storage
          .from('memory-media')
          .getPublicUrl(fileName);

        // Add the story
        const storyText = `איליה בריט ז"ל נולד ב-4.9.1997 במשפחתנו, הילד השני מבין חמישה ילדים. היה ילד נפלא, טוב לב, כן ונוח ולבלות איתו. הוא מעולם לא נכנס לעימותים, וידע לפתור כל בעיה בשלום ובטקט. נעים ופיקח, ותמיד אהב ללמוד, גילה תמיד דברים חדשים וניסה אותם. הציב תמיד מטרות בחיים והשתדל להשיג אותן.

אילייה תמיד היה בקשר עם חברים, והיו לו המון חברים. לא היה יום שאיליושה ישב בבית. הם אהבו לנסוע יחד לטייל, לים, לראות כוכבים נופלים במדבר - וזה היה פלא. הוא אהב לעסוק בספורט, היה לו גוף ספורטיבי יפה. על פניו תמיד היה חיוך קורן שמשך אליו את כולם, וזה היה פלא פלא. הוא תמיד שאף להשתפר בזה וכל מי ומה שסביבו. 

כשאיליושה היה בן 26, הוא התחתן עם בחורה נפלאה, והם היו מאושרים ואהבו מאוד זה את זה. באותו זמן, ממש אחרי חודשיים, אובחן אצלו סוג מאוד אגרסיבי של סרטן - אוסטאוסרקומה של העצמות.

איליושה היה נחוש להילחם עד הסוף, הוא מעולם לא התייאש והיה תמיד אופטימי! וכולנו תמכנו בו בזה. לצערנו, המחלה הערמומית התנהגה אליו ללא רחמים.

בתקופת המחלה, עמותת "משעול החיים" יצרה קשר עם אילייה דרך קופת חולים מכבי – אסותא בבית. הראל בן-לב, יו"ר העמותה, הוא אדם נפלא וטוב לב. הוא התייחס לאיליושה באהבה ובתשומת לב רבה, הייתי אומרת כמו לבן שלו. והיה מדהים לראות איך הוא תמך, עודד, ונתן תקווה בתקופה הקשה ביותר לאיליושה ולבן.

בנוסף, העמותה סיפקה גם עזרה מעשית לחלוטין בחינם, למשל משלוח של דברים שאילייה השתמש בהם יום יום (חיתולים, סדינים חד פעמיים, חבישות לפצעי לחץ, בלוני חמצן וכו'). זה באמת עזר לו להילחם במחלה. כמובן שהייתה תמיכה כלכלית גדולה גם לנו כמשפחה. גם העמותה סיפקה תמיכה פסיכולוגית לחולה ולבני המשפחה, מה שמאוד חשוב ומתאים בזמנים קשים. עובדים סוציאליים עזרו במילוי מסמכים נדרשים, לקבלת כל ההטבות ועזרה כספית מגורמים שונים.

לצערנו, המחלה הנוראה לקחה את הילד שלנו, הוא נפטר ב-23.10.2024. אני מודה מכל הלב לעמותת "משעול אחיים" על העזרה העצומה, ובמיוחד לבן הראל על החום והדאגה לכל בני משפחתנו!!!`;

        await supabase
          .from('memory_stories')
          .insert([{
            title: 'איליה בריט ז"ל - ילד נפלא',
            description: storyText,
            media_url: publicUrl,
            media_type: 'image',
            category: 'memory-garden',
            display_order: 0
          }]);

        toast.success('הסיפור של איליה נוסף בהצלחה לגן הזיכרונות');
        fetchStories();
      }
    } catch (error) {
      console.error('Error checking/adding Ilya story:', error);
    }
  };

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

  const fetchStories = async () => {
    try {
      const { data, error } = await supabase
        .from('memory_stories')
        .select('*')
        .order('category', { ascending: true })
        .order('display_order', { ascending: true });

      if (error) throw error;
      setStories(data || []);
    } catch (error: any) {
      toast.error('שגיאה בטעינת הסיפורים');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/admin/login');
  };

  const uploadFile = async (file: File): Promise<string> => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random()}.${fileExt}`;
    const filePath = `${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('memory-media')
      .upload(filePath, file);

    if (uploadError) throw uploadError;

    const { data } = supabase.storage
      .from('memory-media')
      .getPublicUrl(filePath);

    return data.publicUrl;
  };

  const handleEdit = (story: MemoryStory) => {
    setEditingStory(story);
    setFormData({
      title: story.title,
      description: story.description,
      category: story.category,
    });
    setFile(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingStory(null);
    setFormData({ title: '', description: '', category: 'life-story' });
    setFile(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploading(true);

    try {
      let media_url = editingStory?.media_url || null;
      let media_type = editingStory?.media_type || null;

      if (file) {
        // Delete old media if editing and there's an existing media
        if (editingStory?.media_url) {
          const oldFileName = editingStory.media_url.split('/').pop();
          if (oldFileName) {
            await supabase.storage
              .from('memory-media')
              .remove([oldFileName]);
          }
        }

        media_url = await uploadFile(file);
        media_type = file.type.startsWith('video/') ? 'video' : 'image';
      }

      if (editingStory) {
        // Update existing story
        const { error } = await supabase
          .from('memory_stories')
          .update({
            title: formData.title,
            description: formData.description,
            category: formData.category,
            media_url,
            media_type,
          })
          .eq('id', editingStory.id);

        if (error) throw error;
        toast.success('הסיפור עודכן בהצלחה!');
      } else {
        // Insert new story
        const categoryStories = stories.filter(s => s.category === formData.category);

        const { error } = await supabase
          .from('memory_stories')
          .insert({
            ...formData,
            media_url,
            media_type,
            display_order: categoryStories.length + 1,
          });

        if (error) throw error;
        toast.success('הסיפור נוסף בהצלחה!');
      }

      setFormData({ title: '', description: '', category: 'life-story' });
      setFile(null);
      setEditingStory(null);
      fetchStories();
    } catch (error: any) {
      toast.error('שגיאה בשמירת הסיפור: ' + error.message);
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string, media_url: string | null) => {
    if (!confirm('האם אתה בטוח שברצונך למחוק את הסיפור?')) return;

    try {
      if (media_url) {
        const fileName = media_url.split('/').pop();
        if (fileName) {
          await supabase.storage
            .from('memory-media')
            .remove([fileName]);
        }
      }

      const { error } = await supabase
        .from('memory_stories')
        .delete()
        .eq('id', id);

      if (error) throw error;

      toast.success('הסיפור נמחק בהצלחה');
      fetchStories();
    } catch (error: any) {
      toast.error('שגיאה במחיקת הסיפור');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">טוען...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/10">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">ניהול מסע הזיכרון</h1>
            <div className="flex gap-2 mt-2 flex-wrap">
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/moments"><strong>עבור לרגעים של אור</strong></a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/donors"><strong>עבור לתורמים</strong></a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/volunteers"><strong>עבור למתנדבים</strong></a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/testimonials"><strong>עבור למכתבי תודה</strong></a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/newsletters"><strong>עבור לידיעונים</strong></a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/documents"><strong>עבור למסמכי שקיפות</strong></a>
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
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="ml-2 h-4 w-4" />
            התנתק
          </Button>
        </div>

        <div className="bg-card rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            {editingStory ? <Edit className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
            {editingStory ? 'ערוך סיפור' : 'הוסף סיפור חדש'}
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="category">קטגוריה</Label>
              <Select
                value={formData.category}
                onValueChange={(value) => setFormData({ ...formData, category: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="life-story">סיפור חיים</SelectItem>
                  <SelectItem value="memory-album">אלבום זיכרונות</SelectItem>
                  <SelectItem value="future-letters">מכתבים לעתיד</SelectItem>
                  <SelectItem value="memory-garden">גן הזיכרון</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="title">כותרת</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">תיאור</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="file">תמונה או סרטון (אופציונלי)</Label>
              <Input
                id="file"
                type="file"
                accept="image/*,video/*"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
              />
            </div>

            <div className="flex gap-2">
              <Button type="submit" disabled={uploading}>
                {uploading ? 'שומר...' : (editingStory ? 'עדכן סיפור' : 'הוסף סיפור')}
              </Button>
              {editingStory && (
                <Button type="button" variant="outline" onClick={handleCancelEdit}>
                  ביטול
                </Button>
              )}
            </div>
          </form>
        </div>

        <div className="bg-card rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold mb-4">סיפורים קיימים</h2>
          
          {stories.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">אין סיפורים עדיין</p>
          ) : (
            <div className="space-y-6">
              {Object.entries(categoryLabels).map(([category, label]) => {
                const categoryStories = stories.filter(s => s.category === category);
                if (categoryStories.length === 0) return null;

                return (
                  <div key={category}>
                    <h3 className="text-lg font-semibold mb-3 text-primary">{label}</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      {categoryStories.map((story) => (
                        <div key={story.id} className="border rounded-lg p-4">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-semibold">{story.title}</h4>
                            <div className="flex gap-1">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleEdit(story)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleDelete(story.id, story.media_url)}
                              >
                                <Trash2 className="h-4 w-4 text-destructive" />
                              </Button>
                            </div>
                          </div>
                          
                          {story.media_url && (
                            <div className="mb-2">
                              {story.media_type === 'video' ? (
                                <video src={story.media_url} className="w-full h-40 object-cover rounded" controls />
                              ) : (
                                <img src={story.media_url} alt={story.title} className="w-full h-40 object-cover rounded" />
                              )}
                            </div>
                          )}
                          
                          <p className="text-sm text-muted-foreground">{story.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
