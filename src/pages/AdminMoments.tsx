import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { Upload, Trash2, LogOut, Plus, Edit, Share2 } from 'lucide-react';
import { AdminNavigation } from '@/components/AdminNavigation';

interface Story {
  id: string;
  title: string;
  description: string;
  media_url: string | null;
  media_type: string | null;
  date: string;
  icon_color: string;
  display_order: number;
}

export default function AdminMoments() {
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [editingStory, setEditingStory] = useState<Story | null>(null);
  const [postingToSocial, setPostingToSocial] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    icon_color: 'red',
  });
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    checkAuth();
    fetchStories();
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

  const fetchStories = async () => {
    try {
      const { data, error } = await supabase
        .from('moments_stories')
        .select('*')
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

  const triggerZapierWebhook = async (storyData: { title: string; description: string; media_url: string | null; date: string }) => {
    try {
      // Get the Zapier webhook URL from settings
      const { data: settings } = await supabase
        .from('zapier_settings')
        .select('webhook_url, is_active')
        .eq('setting_key', 'moments_stories_social')
        .single();

      if (!settings?.is_active || !settings?.webhook_url) {
        console.log('Zapier webhook not configured or inactive');
        return;
      }

      await fetch(settings.webhook_url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        mode: 'no-cors',
        body: JSON.stringify({
          title: storyData.title,
          description: storyData.description,
          media_url: storyData.media_url,
          date: storyData.date,
          timestamp: new Date().toISOString(),
          source: 'Walk of Life - Moments of Light'
        }),
      });

      console.log('Zapier webhook triggered for social media posting');
    } catch (error) {
      console.error('Error triggering Zapier webhook:', error);
    }
  };

  const postAllToSocialMedia = async () => {
    setPostingToSocial(true);
    try {
      for (const story of stories) {
        await triggerZapierWebhook({
          title: story.title,
          description: story.description,
          media_url: story.media_url,
          date: story.date,
        });
        // Small delay between posts to avoid overwhelming the webhook
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
      toast.success(`${stories.length} סיפורים נשלחו לרשתות החברתיות!`);
    } catch (error) {
      toast.error('שגיאה בשליחה לרשתות החברתיות');
    } finally {
      setPostingToSocial(false);
    }
  };

  const uploadFile = async (file: File): Promise<string> => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random()}.${fileExt}`;
    const filePath = `${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('moments-media')
      .upload(filePath, file);

    if (uploadError) throw uploadError;

    const { data } = supabase.storage
      .from('moments-media')
      .getPublicUrl(filePath);

    return data.publicUrl;
  };

  const handleEdit = (story: Story) => {
    setEditingStory(story);
    setFormData({
      title: story.title,
      description: story.description,
      date: story.date,
      icon_color: story.icon_color,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingStory(null);
    setFormData({ title: '', description: '', date: '', icon_color: 'red' });
    setFile(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploading(true);

    try {
      let media_url = editingStory?.media_url || null;
      let media_type = editingStory?.media_type || null;

      if (file) {
        // Delete old media if updating with new file
        if (editingStory?.media_url) {
          const fileName = editingStory.media_url.split('/').pop();
          if (fileName) {
            await supabase.storage
              .from('moments-media')
              .remove([fileName]);
          }
        }
        media_url = await uploadFile(file);
        media_type = file.type.startsWith('video/') ? 'video' : 'image';
      }

      if (editingStory) {
        // Update existing story
        const { error } = await supabase
          .from('moments_stories')
          .update({
            ...formData,
            media_url,
            media_type,
          })
          .eq('id', editingStory.id);

        if (error) throw error;
        toast.success('הסיפור עודכן בהצלחה!');
      } else {
        // Insert new story
        const { error } = await supabase
          .from('moments_stories')
          .insert({
            ...formData,
            media_url,
            media_type,
            display_order: stories.length + 1,
          });

        if (error) throw error;
        
        // Trigger Zapier webhook for social media posting
        await triggerZapierWebhook({
          title: formData.title,
          description: formData.description,
          media_url,
          date: formData.date,
        });
        
        toast.success('הסיפור נוסף בהצלחה!');
      }

      setFormData({ title: '', description: '', date: '', icon_color: 'red' });
      setFile(null);
      setEditingStory(null);
      fetchStories();
    } catch (error: any) {
      toast.error('שגיאה: ' + error.message);
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string, media_url: string | null) => {
    if (!confirm('האם אתה בטוח שברצונך למחוק את הסיפור?')) return;

    try {
      // Delete from storage if has media
      if (media_url) {
        const fileName = media_url.split('/').pop();
        if (fileName) {
          await supabase.storage
            .from('moments-media')
            .remove([fileName]);
        }
      }

      const { error } = await supabase
        .from('moments_stories')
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
      <div className="container mx-auto px-4 pt-24 pb-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">ניהול האתר</h1>
            <AdminNavigation />
          </div>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="ml-2 h-4 w-4" />
            התנתק
          </Button>
        </div>

        {/* Add/Edit Story Form */}
        <div className="bg-card rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            {editingStory ? <Edit className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
            {editingStory ? 'ערוך סיפור' : 'הוסף סיפור חדש'}
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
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
                <Label htmlFor="date">תאריך</Label>
                <Input
                  id="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  placeholder="יוני 2024"
                  required
                />
              </div>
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

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="icon_color">צבע אייקון</Label>
                <Select
                  value={formData.icon_color}
                  onValueChange={(value) => setFormData({ ...formData, icon_color: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="red">אדום</SelectItem>
                    <SelectItem value="yellow">צהוב</SelectItem>
                    <SelectItem value="purple">סגול</SelectItem>
                    <SelectItem value="blue">כחול</SelectItem>
                    <SelectItem value="green">ירוק</SelectItem>
                  </SelectContent>
                </Select>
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
            </div>

            <div className="flex gap-2">
              <Button type="submit" disabled={uploading}>
                {uploading ? (editingStory ? 'מעדכן...' : 'מעלה...') : (editingStory ? 'עדכן סיפור' : 'הוסף סיפור')}
              </Button>
              {editingStory && (
                <Button type="button" variant="outline" onClick={handleCancelEdit}>
                  ביטול
                </Button>
              )}
            </div>
          </form>
        </div>

        {/* Existing Stories */}
        <div className="bg-card rounded-lg shadow-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">סיפורים קיימים</h2>
            {stories.length > 0 && (
              <Button 
                onClick={postAllToSocialMedia}
                disabled={postingToSocial}
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold"
              >
                <Share2 className="ml-2 h-4 w-4" />
                {postingToSocial ? 'שולח...' : 'שלח הכל לרשתות'}
              </Button>
            )}
          </div>
          
          {stories.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">אין סיפורים עדיין</p>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {stories.map((story) => (
                <div key={story.id} className="border rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold">{story.title}</h3>
                    <div className="flex gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleEdit(story)}
                      >
                        <Edit className="h-4 w-4 text-primary" />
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
                  
                  <p className="text-sm text-muted-foreground mb-2">{story.description}</p>
                  <span className="text-xs text-primary">{story.date}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

