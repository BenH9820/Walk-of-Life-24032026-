import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { toast } from 'sonner';
import { Plus, Pencil, Trash2, GripVertical, Megaphone, Heart, AlertCircle, Info, Star, Bell, Calendar, ExternalLink } from 'lucide-react';
import { format } from 'date-fns';
import { AdminNavigation } from '@/components/AdminNavigation';

interface BulletinMessage {
  id: string;
  title: string;
  content: string;
  title_en: string | null;
  content_en: string | null;
  link_text_en: string | null;
  title_fr: string | null;
  content_fr: string | null;
  link_text_fr: string | null;
  title_ru: string | null;
  content_ru: string | null;
  link_text_ru: string | null;
  background_color: string | null;
  text_color: string | null;
  icon: string | null;
  link_url: string | null;
  link_text: string | null;
  image_url: string | null;
  display_order: number | null;
  is_active: boolean | null;
  starts_at: string | null;
  expires_at: string | null;
  created_at: string;
  updated_at: string;
}

const iconOptions = [
  { value: 'megaphone', label: 'Megaphone', icon: Megaphone },
  { value: 'heart', label: 'Heart', icon: Heart },
  { value: 'alert', label: 'Alert', icon: AlertCircle },
  { value: 'info', label: 'Info', icon: Info },
  { value: 'star', label: 'Star', icon: Star },
  { value: 'bell', label: 'Bell', icon: Bell },
];

const emptyMessage: Partial<BulletinMessage> = {
  title: '',
  content: '',
  title_en: '',
  content_en: '',
  link_text_en: '',
  title_fr: '',
  content_fr: '',
  link_text_fr: '',
  title_ru: '',
  content_ru: '',
  link_text_ru: '',
  icon: 'megaphone',
  link_url: '',
  link_text: '',
  image_url: '',
  is_active: true,
  starts_at: null,
  expires_at: null,
};

export default function AdminBulletinBoard() {
  const [messages, setMessages] = useState<BulletinMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingMessage, setEditingMessage] = useState<Partial<BulletinMessage> | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const { data, error } = await supabase
        .from('bulletin_messages')
        .select('*')
        .order('display_order', { ascending: true });

      if (error) throw error;
      setMessages(data || []);
    } catch (error) {
      console.error('Error fetching messages:', error);
      toast.error('שגיאה בטעינת ההודעות');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!editingMessage?.title || !editingMessage?.content) {
      toast.error('נא למלא כותרת ותוכן');
      return;
    }

    setSaving(true);
    try {
      if (editingMessage.id) {
        // Update existing
        const { error } = await supabase
          .from('bulletin_messages')
          .update({
            title: editingMessage.title,
            content: editingMessage.content,
            title_en: editingMessage.title_en || null,
            content_en: editingMessage.content_en || null,
            link_text_en: editingMessage.link_text_en || null,
            title_fr: editingMessage.title_fr || null,
            content_fr: editingMessage.content_fr || null,
            link_text_fr: editingMessage.link_text_fr || null,
            title_ru: editingMessage.title_ru || null,
            content_ru: editingMessage.content_ru || null,
            link_text_ru: editingMessage.link_text_ru || null,
            icon: editingMessage.icon,
            link_url: editingMessage.link_url || null,
            link_text: editingMessage.link_text || null,
            image_url: editingMessage.image_url || null,
            is_active: editingMessage.is_active,
            starts_at: editingMessage.starts_at || null,
            expires_at: editingMessage.expires_at || null,
            updated_at: new Date().toISOString(),
          })
          .eq('id', editingMessage.id);

        if (error) throw error;
        toast.success('ההודעה עודכנה בהצלחה');
      } else {
        // Create new
        const maxOrder = messages.length > 0 
          ? Math.max(...messages.map(m => m.display_order || 0)) 
          : 0;

        const { error } = await supabase
          .from('bulletin_messages')
          .insert({
            title: editingMessage.title,
            content: editingMessage.content,
            title_en: editingMessage.title_en || null,
            content_en: editingMessage.content_en || null,
            link_text_en: editingMessage.link_text_en || null,
            title_fr: editingMessage.title_fr || null,
            content_fr: editingMessage.content_fr || null,
            link_text_fr: editingMessage.link_text_fr || null,
            title_ru: editingMessage.title_ru || null,
            content_ru: editingMessage.content_ru || null,
            link_text_ru: editingMessage.link_text_ru || null,
            icon: editingMessage.icon || 'megaphone',
            link_url: editingMessage.link_url || null,
            link_text: editingMessage.link_text || null,
            image_url: editingMessage.image_url || null,
            is_active: editingMessage.is_active ?? true,
            starts_at: editingMessage.starts_at || null,
            expires_at: editingMessage.expires_at || null,
            display_order: maxOrder + 1,
          });

        if (error) throw error;
        toast.success('ההודעה נוצרה בהצלחה');
      }

      setDialogOpen(false);
      setEditingMessage(null);
      fetchMessages();
    } catch (error) {
      console.error('Error saving message:', error);
      toast.error('שגיאה בשמירת ההודעה');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('האם אתה בטוח שברצונך למחוק הודעה זו?')) return;

    try {
      const { error } = await supabase
        .from('bulletin_messages')
        .delete()
        .eq('id', id);

      if (error) throw error;
      toast.success('ההודעה נמחקה בהצלחה');
      fetchMessages();
    } catch (error) {
      console.error('Error deleting message:', error);
      toast.error('שגיאה במחיקת ההודעה');
    }
  };

  const handleToggleActive = async (id: string, isActive: boolean) => {
    try {
      const { error } = await supabase
        .from('bulletin_messages')
        .update({ is_active: isActive, updated_at: new Date().toISOString() })
        .eq('id', id);

      if (error) throw error;
      toast.success(isActive ? 'ההודעה הופעלה' : 'ההודעה הושבתה');
      fetchMessages();
    } catch (error) {
      console.error('Error toggling message:', error);
      toast.error('שגיאה בעדכון ההודעה');
    }
  };

  const moveMessage = async (id: string, direction: 'up' | 'down') => {
    const index = messages.findIndex(m => m.id === id);
    if (index === -1) return;
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === messages.length - 1) return;

    const swapIndex = direction === 'up' ? index - 1 : index + 1;
    const currentOrder = messages[index].display_order || index;
    const swapOrder = messages[swapIndex].display_order || swapIndex;

    try {
      await Promise.all([
        supabase
          .from('bulletin_messages')
          .update({ display_order: swapOrder })
          .eq('id', messages[index].id),
        supabase
          .from('bulletin_messages')
          .update({ display_order: currentOrder })
          .eq('id', messages[swapIndex].id),
      ]);
      fetchMessages();
    } catch (error) {
      console.error('Error reordering:', error);
      toast.error('שגיאה בשינוי הסדר');
    }
  };

  const getMessageStatus = (message: BulletinMessage) => {
    const now = new Date();
    const startsAt = message.starts_at ? new Date(message.starts_at) : null;
    const expiresAt = message.expires_at ? new Date(message.expires_at) : null;

    if (!message.is_active) return { label: 'לא פעיל', color: 'bg-gray-200 text-gray-700' };
    if (startsAt && startsAt > now) return { label: 'מתוזמן', color: 'bg-blue-100 text-blue-700' };
    if (expiresAt && expiresAt < now) return { label: 'פג תוקף', color: 'bg-red-100 text-red-700' };
    return { label: 'פעיל', color: 'bg-green-100 text-green-700' };
  };

  const openEditDialog = (message?: BulletinMessage) => {
    setEditingMessage(message ? { ...message } : { ...emptyMessage });
    setDialogOpen(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <AdminNavigation />
        <div className="container py-8 text-center">טוען...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      <AdminNavigation />
      <div className="container py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-primary">ניהול לוח מודעות</h1>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => openEditDialog()} className="gap-2">
                <Plus className="h-4 w-4" />
                הודעה חדשה
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto" dir="rtl">
              <DialogHeader>
                <DialogTitle>
                  {editingMessage?.id ? 'עריכת הודעה' : 'הודעה חדשה'}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div>
                  <Label htmlFor="title">כותרת *</Label>
                  <Input
                    id="title"
                    value={editingMessage?.title || ''}
                    onChange={(e) => setEditingMessage(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="כותרת ההודעה"
                  />
                </div>

                <div>
                  <Label htmlFor="content">תוכן *</Label>
                  <Textarea
                    id="content"
                    value={editingMessage?.content || ''}
                    onChange={(e) => setEditingMessage(prev => ({ ...prev, content: e.target.value }))}
                    placeholder="תוכן ההודעה"
                    rows={3}
                  />
                </div>

                <div>
                  <Label htmlFor="icon">אייקון</Label>
                  <Select
                    value={editingMessage?.icon || 'megaphone'}
                    onValueChange={(value) => setEditingMessage(prev => ({ ...prev, icon: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {iconOptions.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value}>
                          <div className="flex items-center gap-2">
                            <opt.icon className="h-4 w-4" />
                            {opt.label}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="link_url">קישור (אופציונלי)</Label>
                  <Input
                    id="link_url"
                    value={editingMessage?.link_url || ''}
                    onChange={(e) => setEditingMessage(prev => ({ ...prev, link_url: e.target.value }))}
                    placeholder="/page או https://..."
                  />
                </div>

                <div>
                  <Label htmlFor="link_text">טקסט הקישור</Label>
                  <Input
                    id="link_text"
                    value={editingMessage?.link_text || ''}
                    onChange={(e) => setEditingMessage(prev => ({ ...prev, link_text: e.target.value }))}
                    placeholder="למידע נוסף"
                  />
                </div>

                <div>
                  <Label htmlFor="image_url">כתובת תמונה/לוגו (אופציונלי)</Label>
                  <Input
                    id="image_url"
                    value={editingMessage?.image_url || ''}
                    onChange={(e) => setEditingMessage(prev => ({ ...prev, image_url: e.target.value }))}
                    placeholder="https://... או /partners/logo.png"
                    dir="ltr"
                  />
                  <p className="text-xs text-muted-foreground mt-1">הזן כתובת URL לתמונה או נתיב יחסי לקובץ בתיקיית public</p>
                  {editingMessage?.image_url && (
                    <div className="mt-2 p-2 bg-muted rounded">
                      <img 
                        src={editingMessage.image_url} 
                        alt="Preview" 
                        className="h-12 object-contain"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                    </div>
                  )}
                </div>

                {/* English Fields */}
                <div className="border-t pt-4 mt-4">
                  <h4 className="font-semibold text-sm text-muted-foreground mb-3">🇬🇧 English Version (Optional)</h4>
                  
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="title_en">Title (English)</Label>
                      <Input
                        id="title_en"
                        value={editingMessage?.title_en || ''}
                        onChange={(e) => setEditingMessage(prev => ({ ...prev, title_en: e.target.value }))}
                        placeholder="English title"
                        dir="ltr"
                      />
                    </div>

                    <div>
                      <Label htmlFor="content_en">Content (English)</Label>
                      <Textarea
                        id="content_en"
                        value={editingMessage?.content_en || ''}
                        onChange={(e) => setEditingMessage(prev => ({ ...prev, content_en: e.target.value }))}
                        placeholder="English content"
                        rows={3}
                        dir="ltr"
                      />
                    </div>

                    <div>
                      <Label htmlFor="link_text_en">Link Text (English)</Label>
                      <Input
                        id="link_text_en"
                        value={editingMessage?.link_text_en || ''}
                        onChange={(e) => setEditingMessage(prev => ({ ...prev, link_text_en: e.target.value }))}
                        placeholder="Learn more"
                        dir="ltr"
                      />
                    </div>
                  </div>
                </div>

                {/* French Fields */}
                <div className="border-t pt-4 mt-4">
                  <h4 className="font-semibold text-sm text-muted-foreground mb-3">🇫🇷 Version Française (Optionnel)</h4>
                  
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="title_fr">Titre (Français)</Label>
                      <Input
                        id="title_fr"
                        value={editingMessage?.title_fr || ''}
                        onChange={(e) => setEditingMessage(prev => ({ ...prev, title_fr: e.target.value }))}
                        placeholder="Titre en français"
                        dir="ltr"
                      />
                    </div>

                    <div>
                      <Label htmlFor="content_fr">Contenu (Français)</Label>
                      <Textarea
                        id="content_fr"
                        value={editingMessage?.content_fr || ''}
                        onChange={(e) => setEditingMessage(prev => ({ ...prev, content_fr: e.target.value }))}
                        placeholder="Contenu en français"
                        rows={3}
                        dir="ltr"
                      />
                    </div>

                    <div>
                      <Label htmlFor="link_text_fr">Texte du lien (Français)</Label>
                      <Input
                        id="link_text_fr"
                        value={editingMessage?.link_text_fr || ''}
                        onChange={(e) => setEditingMessage(prev => ({ ...prev, link_text_fr: e.target.value }))}
                        placeholder="En savoir plus"
                        dir="ltr"
                      />
                    </div>
                  </div>
                </div>

                {/* Russian Fields */}
                <div className="border-t pt-4 mt-4">
                  <h4 className="font-semibold text-sm text-muted-foreground mb-3">🇷🇺 Русская версия (Необязательно)</h4>
                  
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="title_ru">Заголовок (Русский)</Label>
                      <Input
                        id="title_ru"
                        value={editingMessage?.title_ru || ''}
                        onChange={(e) => setEditingMessage(prev => ({ ...prev, title_ru: e.target.value }))}
                        placeholder="Заголовок на русском"
                        dir="ltr"
                      />
                    </div>

                    <div>
                      <Label htmlFor="content_ru">Содержание (Русский)</Label>
                      <Textarea
                        id="content_ru"
                        value={editingMessage?.content_ru || ''}
                        onChange={(e) => setEditingMessage(prev => ({ ...prev, content_ru: e.target.value }))}
                        placeholder="Содержание на русском"
                        rows={3}
                        dir="ltr"
                      />
                    </div>

                    <div>
                      <Label htmlFor="link_text_ru">Текст ссылки (Русский)</Label>
                      <Input
                        id="link_text_ru"
                        value={editingMessage?.link_text_ru || ''}
                        onChange={(e) => setEditingMessage(prev => ({ ...prev, link_text_ru: e.target.value }))}
                        placeholder="Подробнее"
                        dir="ltr"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="starts_at">תאריך התחלה</Label>
                    <Input
                      id="starts_at"
                      type="datetime-local"
                      value={editingMessage?.starts_at ? editingMessage.starts_at.slice(0, 16) : ''}
                      onChange={(e) => setEditingMessage(prev => ({ 
                        ...prev, 
                        starts_at: e.target.value ? new Date(e.target.value).toISOString() : null 
                      }))}
                    />
                    <p className="text-xs text-muted-foreground mt-1">השאר ריק להתחלה מיידית</p>
                  </div>
                  <div>
                    <Label htmlFor="expires_at">תאריך סיום</Label>
                    <Input
                      id="expires_at"
                      type="datetime-local"
                      value={editingMessage?.expires_at ? editingMessage.expires_at.slice(0, 16) : ''}
                      onChange={(e) => setEditingMessage(prev => ({ 
                        ...prev, 
                        expires_at: e.target.value ? new Date(e.target.value).toISOString() : null 
                      }))}
                    />
                    <p className="text-xs text-muted-foreground mt-1">השאר ריק ללא תפוגה</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Switch
                    id="is_active"
                    checked={editingMessage?.is_active ?? true}
                    onCheckedChange={(checked) => setEditingMessage(prev => ({ ...prev, is_active: checked }))}
                  />
                  <Label htmlFor="is_active">הודעה פעילה</Label>
                </div>

                <Button onClick={handleSave} disabled={saving} className="w-full">
                  {saving ? 'שומר...' : 'שמור'}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="space-y-3">
          {messages.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center text-muted-foreground">
                אין הודעות בלוח המודעות. לחץ על "הודעה חדשה" להוספת הודעה ראשונה.
              </CardContent>
            </Card>
          ) : (
            messages.map((message, index) => {
              const IconComponent = iconOptions.find(o => o.value === message.icon)?.icon || Megaphone;
              const status = getMessageStatus(message);
              
              return (
                <Card key={message.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div className="flex flex-col gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6"
                          onClick={() => moveMessage(message.id, 'up')}
                          disabled={index === 0}
                        >
                          ▲
                        </Button>
                        <GripVertical className="h-4 w-4 text-muted-foreground mx-auto" />
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6"
                          onClick={() => moveMessage(message.id, 'down')}
                          disabled={index === messages.length - 1}
                        >
                          ▼
                        </Button>
                      </div>

                      <div className="p-2 bg-primary/10 rounded-lg">
                        <IconComponent className="h-6 w-6 text-primary" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-lg">{message.title}</h3>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${status.color}`}>
                            {status.label}
                          </span>
                        </div>
                        <p className="text-muted-foreground text-sm line-clamp-2">{message.content}</p>
                        
                        <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                          {message.link_url && (
                            <span className="flex items-center gap-1">
                              <ExternalLink className="h-3 w-3" />
                              {message.link_url}
                            </span>
                          )}
                          {message.starts_at && (
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              מתחיל: {format(new Date(message.starts_at), 'dd/MM/yyyy HH:mm')}
                            </span>
                          )}
                          {message.expires_at && (
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              מסתיים: {format(new Date(message.expires_at), 'dd/MM/yyyy HH:mm')}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Switch
                          checked={message.is_active ?? false}
                          onCheckedChange={(checked) => handleToggleActive(message.id, checked)}
                        />
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => openEditDialog(message)}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(message.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}