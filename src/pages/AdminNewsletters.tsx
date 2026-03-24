import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Trash2, Save, Upload, FileText, LogOut } from 'lucide-react';
import { ShareAppDialog } from '@/components/ShareAppDialog';

interface Newsletter {
  id: string;
  title: string;
  description: string;
  file_url: string;
  issue_number: number;
  publish_date: string;
  display_order: number;
}

export default function AdminNewsletters() {
  const navigate = useNavigate();
  const [newsletters, setNewsletters] = useState<Newsletter[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    issue_number: 1,
    publish_date: '',
    display_order: 0,
  });
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    checkAuth();
    fetchNewsletters();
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

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/admin/login');
  };

  const fetchNewsletters = async () => {
    try {
      const { data, error } = await supabase
        .from('newsletters')
        .select('*')
        .order('display_order', { ascending: true });

      if (error) throw error;
      setNewsletters(data || []);
    } catch (error) {
      console.error('Error fetching newsletters:', error);
      toast.error('שגיאה בטעינת הידיעונים');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (newsletter: Newsletter) => {
    setEditingId(newsletter.id);
    setFormData({
      title: newsletter.title,
      description: newsletter.description,
      issue_number: newsletter.issue_number,
      publish_date: newsletter.publish_date,
      display_order: newsletter.display_order,
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (selectedFile.type !== 'application/pdf') {
        toast.error('נא להעלות קובץ PDF בלבד');
        return;
      }
      setFile(selectedFile);
    }
  };

  const uploadFile = async () => {
    if (!file) return null;

    setUploading(true);
    try {
      const fileExt = 'pdf';
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = fileName;

      const { error: uploadError, data } = await supabase.storage
        .from('transparency-documents')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('transparency-documents')
        .getPublicUrl(filePath);

      return publicUrl;
    } catch (error) {
      console.error('Error uploading file:', error);
      toast.error('שגיאה בהעלאת הקובץ');
      return null;
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async () => {
    if (!formData.title || !formData.description || !formData.publish_date) {
      toast.error('נא למלא את כל השדות');
      return;
    }

    try {
      let fileUrl = '';

      if (file) {
        const uploadedUrl = await uploadFile();
        if (!uploadedUrl) return;
        fileUrl = uploadedUrl;
      }

      if (editingId) {
        const updateData: any = { ...formData };
        if (fileUrl) updateData.file_url = fileUrl;

        const { error } = await supabase
          .from('newsletters')
          .update(updateData)
          .eq('id', editingId);

        if (error) throw error;
        toast.success('הידיעון עודכן בהצלחה');
      } else {
        if (!fileUrl) {
          toast.error('נא להעלות קובץ PDF');
          return;
        }

        const { error } = await supabase
          .from('newsletters')
          .insert([{ ...formData, file_url: fileUrl }]);

        if (error) throw error;
        toast.success('הידיעון נוסף בהצלחה');
      }

      setEditingId(null);
      setFormData({ title: '', description: '', issue_number: 1, publish_date: '', display_order: 0 });
      setFile(null);
      fetchNewsletters();
    } catch (error) {
      console.error('Error saving newsletter:', error);
      toast.error('שגיאה בשמירת הידיעון');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('האם אתה בטוח שברצונך למחוק ידיעון זה?')) return;

    try {
      const { error } = await supabase
        .from('newsletters')
        .delete()
        .eq('id', id);

      if (error) throw error;
      toast.success('הידיעון נמחק בהצלחה');
      fetchNewsletters();
    } catch (error) {
      console.error('Error deleting newsletter:', error);
      toast.error('שגיאה במחיקת הידיעון');
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({ title: '', description: '', issue_number: 1, publish_date: '', display_order: 0 });
    setFile(null);
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">ניהול ידיעונים</h1>
            <div className="flex gap-2 mt-2 flex-wrap">
              <Button variant="default" size="sm" asChild>
                <a href="/admin/newsletters/import">ייבוא נרשמים מ-Excel</a>
              </Button>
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
                <a href="/admin/testimonials">עבור למכתבי תודה</a>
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
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="ml-2 h-4 w-4" />
            התנתק
          </Button>
        </div>

        {/* Edit Form */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>{editingId ? 'עריכת ידיעון' : 'הוספת ידיעון חדש'}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>כותרת</Label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="כותרת הידיעון"
                />
              </div>

              <div>
                <Label>מספר גיליון</Label>
                <Input
                  type="number"
                  value={formData.issue_number}
                  onChange={(e) => setFormData({ ...formData, issue_number: parseInt(e.target.value) || 1 })}
                />
              </div>
            </div>

            <div>
              <Label>תיאור</Label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="תיאור קצר של תוכן הידיעון..."
                rows={4}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>תאריך פרסום</Label>
                <Input
                  value={formData.publish_date}
                  onChange={(e) => setFormData({ ...formData, publish_date: e.target.value })}
                  placeholder="לדוגמה: ינואר 2025"
                />
              </div>

              <div>
                <Label>סדר תצוגה</Label>
                <Input
                  type="number"
                  value={formData.display_order}
                  onChange={(e) => setFormData({ ...formData, display_order: parseInt(e.target.value) || 0 })}
                />
              </div>
            </div>

            <div>
              <Label>קובץ PDF {!editingId && '(חובה)'}</Label>
              <Input
                type="file"
                accept="application/pdf"
                onChange={handleFileChange}
              />
              {file && (
                <p className="text-sm text-muted-foreground mt-2">
                  נבחר: {file.name}
                </p>
              )}
            </div>

            <div className="flex gap-2">
              <Button onClick={handleSave} disabled={uploading}>
                <Save className="h-4 w-4 mr-2" />
                {uploading ? 'מעלה...' : editingId ? 'שמור שינויים' : 'הוסף ידיעון'}
              </Button>
              {editingId && (
                <Button variant="outline" onClick={handleCancel}>
                  ביטול
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Newsletters List */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">ידיעונים קיימים</h2>
          {loading ? (
            <div className="text-center py-8">טוען...</div>
          ) : newsletters.length === 0 ? (
            <Card>
              <CardContent className="text-center py-8 text-muted-foreground">
                אין ידיעונים להצגה
              </CardContent>
            </Card>
          ) : (
            newsletters.map((newsletter) => (
              <Card key={newsletter.id}>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <FileText className="h-5 w-5 text-primary" />
                        <h3 className="font-bold text-lg">{newsletter.title}</h3>
                        <span className="text-sm bg-primary/10 text-primary px-2 py-1 rounded">
                          גיליון {newsletter.issue_number}
                        </span>
                      </div>
                      <p className="text-muted-foreground mb-2">{newsletter.description}</p>
                      <div className="flex gap-4 text-sm text-muted-foreground">
                        <span>תאריך: {newsletter.publish_date}</span>
                        <span>סדר: {newsletter.display_order}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(newsletter)}
                      >
                        ערוך
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        asChild
                      >
                        <a href={newsletter.file_url} target="_blank" rel="noopener noreferrer">
                          <FileText className="h-4 w-4" />
                        </a>
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDelete(newsletter.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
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
