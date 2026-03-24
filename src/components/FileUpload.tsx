import { useState, useRef } from 'react';
import { Upload, FileText, X, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface FileUploadProps {
  applicationId: string;
  formType: string;
  onUploadComplete: (fileUrl: string) => void;
  existingFile?: string;
}

export const FileUpload = ({ applicationId, formType, onUploadComplete, existingFile }: FileUploadProps) => {
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<string | undefined>(existingFile);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const validateFile = (file: File): boolean => {
    // Check file type
    if (file.type !== 'application/pdf') {
      toast({
        title: 'שגיאה',
        description: 'ניתן להעלות קבצי PDF בלבד',
        variant: 'destructive',
      });
      return false;
    }

    // Check file size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: 'שגיאה',
        description: 'גודל הקובץ חייב להיות עד 5MB',
        variant: 'destructive',
      });
      return false;
    }

    return true;
  };

  const uploadFile = async (file: File) => {
    if (!validateFile(file)) return;

    setUploading(true);

    try {
      // Create unique file path
      const fileExt = file.name.split('.').pop();
      const fileName = `${applicationId}/${formType}_${Date.now()}.${fileExt}`;

      // Upload to Supabase Storage
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('wish-documents')
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('wish-documents')
        .getPublicUrl(fileName);

      setUploadedFile(publicUrl);
      onUploadComplete(publicUrl);

      toast({
        title: 'הצלחה',
        description: 'הקובץ הועלה בהצלחה',
      });
    } catch (error) {
      console.error('Upload error:', error);
      toast({
        title: 'שגיאה',
        description: 'אירעה שגיאה בהעלאת הקובץ',
        variant: 'destructive',
      });
    } finally {
      setUploading(false);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      uploadFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      uploadFile(e.target.files[0]);
    }
  };

  const handleDelete = async () => {
    if (!uploadedFile) return;

    try {
      const filePath = uploadedFile.split('/wish-documents/')[1];
      if (filePath) {
        await supabase.storage.from('wish-documents').remove([filePath]);
      }
      
      setUploadedFile(undefined);
      onUploadComplete('');
      
      toast({
        title: 'הצלחה',
        description: 'הקובץ נמחק בהצלחה',
      });
    } catch (error) {
      console.error('Delete error:', error);
      toast({
        title: 'שגיאה',
        description: 'אירעה שגיאה במחיקת הקובץ',
        variant: 'destructive',
      });
    }
  };

  if (uploadedFile) {
    return (
      <div className="flex items-center gap-4 p-4 border-2 border-primary/20 rounded-lg bg-primary/5">
        <FileText className="h-8 w-8 text-primary" />
        <div className="flex-1">
          <p className="text-sm font-medium">קובץ הועלה בהצלחה</p>
          <a 
            href={uploadedFile} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-xs text-primary hover:underline"
          >
            צפה בקובץ
          </a>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleDelete}
          className="text-destructive hover:text-destructive hover:bg-destructive/10"
        >
          <X className="h-5 w-5" />
        </Button>
      </div>
    );
  }

  return (
    <div
      className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
        dragActive 
          ? 'border-primary bg-primary/5' 
          : 'border-muted-foreground/25 hover:border-primary/50'
      }`}
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf"
        onChange={handleChange}
        className="hidden"
      />

      {uploading ? (
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-12 w-12 text-primary animate-spin" />
          <p className="text-sm text-muted-foreground">מעלה קובץ...</p>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4">
          <Upload className="h-12 w-12 text-muted-foreground" />
          <div>
            <p className="text-base font-medium mb-1">
              גרור ושחרר קובץ PDF כאן
            </p>
            <p className="text-sm text-muted-foreground mb-4">
              או
            </p>
            <Button
              type="button"
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
            >
              בחר קובץ מהמחשב
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            PDF בלבד, עד 5MB
          </p>
        </div>
      )}
    </div>
  );
};