import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { FileText, Upload, Trash2, Edit2, X, ArrowLeft, FileSignature } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ShareAppDialog } from '@/components/ShareAppDialog';
import ConfidentialityForm from '@/components/ConfidentialityForm';

interface Document {
  id: string;
  name: string;
  description: string;
  file_url: string | null;
  display_order: number;
  created_at: string;
  updated_at: string;
}

const AdminDocuments = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showConfidentialityForm, setShowConfidentialityForm] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    display_order: 0,
  });
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        navigate('/staff-login');
        return;
      }

      const { data: roleData } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', user.id)
        .in('role', ['admin', 'staff'])
        .single();

      if (!roleData) {
        toast.error('Access denied - Admin privileges required');
        navigate('/');
        return;
      }

      await fetchDocuments();
    } catch (error) {
      console.error('Auth error:', error);
      toast.error('Access denied - Admin privileges required');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const fetchDocuments = async () => {
    const { data, error } = await supabase
      .from('transparency_documents')
      .select('*')
      .order('display_order', { ascending: true });

    if (error) {
      toast.error('שגיאה בטעינת המסמכים');
      return;
    }

    setDocuments(data || []);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success('התנתקת בהצלחה');
    navigate('/staff-login');
  };

  const uploadFile = async (file: File): Promise<string | null> => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random()}.${fileExt}`;
    const filePath = `${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('transparency-documents')
      .upload(filePath, file);

    if (uploadError) {
      toast.error('שגיאה בהעלאת הקובץ');
      return null;
    }

    const { data: { publicUrl } } = supabase.storage
      .from('transparency-documents')
      .getPublicUrl(filePath);

    return publicUrl;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploading(true);

    try {
      let fileUrl = null;
      if (file) {
        fileUrl = await uploadFile(file);
        if (!fileUrl) {
          setUploading(false);
          return;
        }
      }

      if (editingId) {
        // Update existing document
        const updateData: any = {
          name: formData.name,
          description: formData.description,
          display_order: formData.display_order,
        };
        
        if (fileUrl) {
          updateData.file_url = fileUrl;
        }

        const { error } = await supabase
          .from('transparency_documents')
          .update(updateData)
          .eq('id', editingId);

        if (error) throw error;
        toast.success('המסמך עודכן בהצלחה');
      } else {
        // Insert new document
        const { error } = await supabase
          .from('transparency_documents')
          .insert([{
            name: formData.name,
            description: formData.description,
            file_url: fileUrl,
            display_order: formData.display_order,
          }]);

        if (error) throw error;
        toast.success('המסמך נוסף בהצלחה');
      }

      setFormData({ name: '', description: '', display_order: 0 });
      setFile(null);
      setEditingId(null);
      await fetchDocuments();
    } catch (error) {
      console.error('Error:', error);
      toast.error('שגיאה בשמירת המסמך');
    } finally {
      setUploading(false);
    }
  };

  const handleEdit = (doc: Document) => {
    setEditingId(doc.id);
    setFormData({
      name: doc.name,
      description: doc.description,
      display_order: doc.display_order,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({ name: '', description: '', display_order: 0 });
    setFile(null);
  };

  const handleDelete = async (id: string, fileUrl: string | null) => {
    if (!confirm('האם אתה בטוח שברצונך למחוק מסמך זה?')) return;

    try {
      // Delete file from storage if exists
      if (fileUrl) {
        const fileName = fileUrl.split('/').pop();
        if (fileName) {
          await supabase.storage
            .from('transparency-documents')
            .remove([fileName]);
        }
      }

      // Delete from database
      const { error } = await supabase
        .from('transparency_documents')
        .delete()
        .eq('id', id);

      if (error) throw error;

      toast.success('המסמך נמחק בהצלחה');
      await fetchDocuments();
    } catch (error) {
      console.error('Error:', error);
      toast.error('שגיאה במחיקת המסמך');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8" dir="rtl">
      {showConfidentialityForm && (
        <ConfidentialityForm onClose={() => setShowConfidentialityForm(false)} />
      )}
      
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">ניהול מסמכי שקיפות</h1>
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
                <a href="/admin/memory"><strong>עבור למסע הזיכרון</strong></a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/testimonials"><strong>עבור למכתבי תודה</strong></a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/newsletters"><strong>עבור לידיעונים</strong></a>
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
        <div className="flex gap-2">
          <Button 
            onClick={() => setShowConfidentialityForm(true)}
            variant="secondary"
            className="gap-2"
          >
            <FileSignature className="h-4 w-4" />
            טופס סודיות
          </Button>
          <Button onClick={handleLogout} variant="outline">
            התנתק
          </Button>
        </div>
      </div>

      {/* Form */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>
            {editingId ? 'עריכת מסמך' : 'הוספת מסמך חדש'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">שם המסמך</label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                placeholder="לדוגמה: תקנון העמותה"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">תיאור</label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
                placeholder="תיאור קצר של המסמך"
                rows={3}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">סדר תצוגה</label>
              <Input
                type="number"
                value={formData.display_order}
                onChange={(e) => setFormData({ ...formData, display_order: parseInt(e.target.value) })}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                קובץ {editingId && '(אופציונלי - השאר ריק לשמירת הקובץ הקיים)'}
              </label>
              <Input
                type="file"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                accept=".pdf,.doc,.docx,.xls,.xlsx"
              />
            </div>

            <div className="flex gap-2">
              <Button type="submit" disabled={uploading}>
                {uploading ? (
                  <span className="flex items-center gap-2">
                    <Upload className="h-4 w-4 animate-spin" />
                    מעלה...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Upload className="h-4 w-4" />
                    {editingId ? 'עדכן מסמך' : 'הוסף מסמך'}
                  </span>
                )}
              </Button>
              {editingId && (
                <Button type="button" variant="outline" onClick={handleCancelEdit}>
                  <X className="h-4 w-4 ml-2" />
                  ביטול
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Documents List */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">מסמכים קיימים</h2>
        {documents.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-muted-foreground">
              אין מסמכים להצגה
            </CardContent>
          </Card>
        ) : (
          documents.map((doc) => (
            <Card key={doc.id}>
              <CardContent className="py-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    <FileText className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-2">{doc.name}</h3>
                      <p className="text-muted-foreground mb-2">{doc.description}</p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>סדר: {doc.display_order}</span>
                        {doc.file_url && (
                          <button
                            onClick={async () => {
                              try {
                                const fileName = doc.file_url!.split('/').pop();
                                if (!fileName) return;
                                
                                const { data, error } = await supabase.storage
                                  .from('transparency-documents')
                                  .download(fileName);
                                
                                if (error) throw error;
                                
                                const url = URL.createObjectURL(data);
                                const a = document.createElement('a');
                                a.href = url;
                                a.download = doc.name;
                                document.body.appendChild(a);
                                a.click();
                                document.body.removeChild(a);
                                URL.revokeObjectURL(url);
                              } catch (error) {
                                console.error('Error downloading file:', error);
                                toast.error('שגיאה בהורדת הקובץ');
                              }
                            }}
                            className="text-primary hover:underline cursor-pointer"
                          >
                            הורד קובץ
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleEdit(doc)}
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="destructive"
                      size="icon"
                      onClick={() => handleDelete(doc.id, doc.file_url)}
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
  );
};

export default AdminDocuments;
