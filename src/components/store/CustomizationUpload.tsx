import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Upload, X, Image as ImageIcon } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useLanguage } from "@/contexts/LanguageContext";

interface CustomizationUploadProps {
  onCustomizationChange: (customization: {
    text?: string;
    imageUrl?: string;
    imagePath?: string;
  }) => void;
}

export const CustomizationUpload = ({ onCustomizationChange }: CustomizationUploadProps) => {
  const { language } = useLanguage();
  const [customText, setCustomText] = useState("");
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [imagePath, setImagePath] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const isRTL = language === 'he';

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error(
        language === 'he' 
          ? 'הקובץ גדול מדי. מקסימום 5MB' 
          : 'File too large. Maximum 5MB'
      );
      return;
    }

    // Validate file type
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
    if (!validTypes.includes(file.type)) {
      toast.error(
        language === 'he' 
          ? 'סוג קובץ לא נתמך. השתמש ב-JPG, PNG, WEBP או GIF' 
          : 'Unsupported file type. Use JPG, PNG, WEBP or GIF'
      );
      return;
    }

    setUploading(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        toast.error(
          language === 'he' 
            ? 'יש להתחבר כדי להעלות קבצים' 
            : 'Please sign in to upload files'
        );
        return;
      }

      const fileExt = file.name.split('.').pop();
      const fileName = `${user.id}/${Date.now()}.${fileExt}`;

      const { data, error } = await supabase.storage
        .from('memorial-customizations')
        .upload(fileName, file);

      if (error) throw error;

      const { data: { publicUrl } } = supabase.storage
        .from('memorial-customizations')
        .getPublicUrl(fileName);

      setUploadedImage(publicUrl);
      setImagePath(fileName);
      onCustomizationChange({ 
        text: customText, 
        imageUrl: publicUrl,
        imagePath: fileName
      });

      toast.success(
        language === 'he' 
          ? 'התמונה הועלתה בהצלחה' 
          : 'Image uploaded successfully'
      );
    } catch (error) {
      console.error('Upload error:', error);
      toast.error(
        language === 'he' 
          ? 'שגיאה בהעלאת התמונה' 
          : 'Error uploading image'
      );
    } finally {
      setUploading(false);
    }
  };

  const handleRemoveImage = async () => {
    if (imagePath) {
      try {
        await supabase.storage
          .from('memorial-customizations')
          .remove([imagePath]);
      } catch (error) {
        console.error('Error removing image:', error);
      }
    }
    
    setUploadedImage(null);
    setImagePath(null);
    onCustomizationChange({ text: customText });
  };

  const handleTextChange = (text: string) => {
    setCustomText(text);
    onCustomizationChange({ 
      text, 
      imageUrl: uploadedImage || undefined,
      imagePath: imagePath || undefined
    });
  };

  return (
    <div className="border rounded-lg p-4 space-y-4 bg-secondary/5" dir={isRTL ? 'rtl' : 'ltr'}>
      <h3 className="font-semibold text-lg">
        {language === 'he' ? 'התאמה אישית' : 'Customization'}
      </h3>
      
      {/* Text Input */}
      <div className="space-y-2">
        <Label htmlFor="customText">
          {language === 'he' ? 'כיתוב מותאם אישית' : 'Custom Text'}
        </Label>
        <Textarea
          id="customText"
          placeholder={language === 'he' ? 'הזן את הכיתוב הרצוי...' : 'Enter your custom text...'}
          value={customText}
          onChange={(e) => handleTextChange(e.target.value)}
          rows={3}
          maxLength={500}
        />
        <p className="text-xs text-muted-foreground">
          {language === 'he' 
            ? `${customText.length}/500 תווים` 
            : `${customText.length}/500 characters`
          }
        </p>
      </div>

      {/* Image Upload */}
      <div className="space-y-2">
        <Label>
          {language === 'he' ? 'העלאת תמונה/לוגו' : 'Upload Image/Logo'}
        </Label>
        
        {uploadedImage ? (
          <div className="relative">
            <img
              src={uploadedImage}
              alt="Uploaded customization"
              className="w-full max-h-48 object-contain rounded-md border"
            />
            <Button
              variant="destructive"
              size="icon"
              className="absolute top-2 right-2"
              onClick={handleRemoveImage}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        ) : (
          <div className="border-2 border-dashed rounded-lg p-6 text-center hover:border-primary transition-colors">
            <Input
              type="file"
              accept="image/jpeg,image/jpg,image/png,image/webp,image/gif"
              onChange={handleImageUpload}
              disabled={uploading}
              className="hidden"
              id="imageUpload"
            />
            <label htmlFor="imageUpload" className="cursor-pointer">
              <div className="flex flex-col items-center gap-2">
                {uploading ? (
                  <>
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                    <p className="text-sm text-muted-foreground">
                      {language === 'he' ? 'מעלה...' : 'Uploading...'}
                    </p>
                  </>
                ) : (
                  <>
                    <div className="rounded-full bg-primary/10 p-3">
                      <Upload className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">
                        {language === 'he' ? 'לחץ להעלאת קובץ' : 'Click to upload'}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {language === 'he' 
                          ? 'JPG, PNG, WEBP או GIF (מקסימום 5MB)' 
                          : 'JPG, PNG, WEBP or GIF (max 5MB)'
                        }
                      </p>
                    </div>
                  </>
                )}
              </div>
            </label>
          </div>
        )}
      </div>

      <p className="text-xs text-muted-foreground">
        {language === 'he' 
          ? 'הקובץ יישמר בצורה מאובטחת ויועבר לצוות ההנצחה' 
          : 'File will be securely saved and sent to the memorial team'
        }
      </p>
    </div>
  );
};