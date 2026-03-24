import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { AdminNavigation } from "@/components/AdminNavigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { Video, Plus, Trash2, Pencil, Youtube, Upload, Search, Filter, Eye, EyeOff, ExternalLink } from "lucide-react";

const CATEGORIES = [
  { value: "general", label: "כללי" },
  { value: "events", label: "אירועים" },
  { value: "testimonials", label: "עדויות" },
  { value: "moments", label: "רגעים של אור" },
  { value: "training", label: "הדרכה" },
  { value: "media", label: "תקשורת" },
  { value: "memorial", label: "הנצחה" },
];

interface FoundationVideo {
  id: string;
  title: string;
  description: string | null;
  category: string;
  video_type: string;
  video_url: string | null;
  youtube_url: string | null;
  thumbnail_url: string | null;
  tags: string[];
  is_published: boolean;
  display_order: number;
  created_at: string;
}

const extractYoutubeId = (url: string): string | null => {
  const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : null;
};

const AdminVideos = () => {
  const navigate = useNavigate();
  const [videos, setVideos] = useState<FoundationVideo[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingVideo, setEditingVideo] = useState<FoundationVideo | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [uploading, setUploading] = useState(false);

  // Form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("general");
  const [videoType, setVideoType] = useState<"upload" | "youtube">("youtube");
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [tags, setTags] = useState("");
  const [isPublished, setIsPublished] = useState(true);
  const [videoFile, setVideoFile] = useState<File | null>(null);

  useEffect(() => {
    checkAuth();
    fetchVideos();
  }, []);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      navigate("/admin/login");
    }
  };

  const fetchVideos = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("foundation_videos")
      .select("*")
      .order("category", { ascending: true })
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error) {
      toast({ title: "שגיאה בטעינת סרטונים", variant: "destructive" });
    } else {
      setVideos((data as FoundationVideo[]) || []);
    }
    setLoading(false);
  };

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setCategory("general");
    setVideoType("youtube");
    setYoutubeUrl("");
    setTags("");
    setIsPublished(true);
    setVideoFile(null);
    setEditingVideo(null);
  };

  const openEditDialog = (video: FoundationVideo) => {
    setEditingVideo(video);
    setTitle(video.title);
    setDescription(video.description || "");
    setCategory(video.category);
    setVideoType(video.video_type as "upload" | "youtube");
    setYoutubeUrl(video.youtube_url || "");
    setTags((video.tags || []).join(", "));
    setIsPublished(video.is_published);
    setDialogOpen(true);
  };

  const handleSubmit = async () => {
    if (!title.trim()) {
      toast({ title: "נא להזין כותרת", variant: "destructive" });
      return;
    }

    let videoUrl: string | null = null;
    let thumbnailUrl: string | null = null;
    let finalYoutubeUrl: string | null = null;

    if (videoType === "youtube") {
      if (!youtubeUrl.trim()) {
        toast({ title: "נא להזין קישור YouTube", variant: "destructive" });
        return;
      }
      finalYoutubeUrl = youtubeUrl.trim();
      const ytId = extractYoutubeId(finalYoutubeUrl);
      if (ytId) {
        thumbnailUrl = `https://img.youtube.com/vi/${ytId}/maxresdefault.jpg`;
      }
    } else if (videoType === "upload" && videoFile) {
      setUploading(true);
      const ext = videoFile.name.split(".").pop();
      const filePath = `videos/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      const { error: uploadError } = await supabase.storage
        .from("foundation-videos")
        .upload(filePath, videoFile);

      if (uploadError) {
        toast({ title: "שגיאה בהעלאת הסרטון", description: uploadError.message, variant: "destructive" });
        setUploading(false);
        return;
      }
      const { data: urlData } = supabase.storage.from("foundation-videos").getPublicUrl(filePath);
      videoUrl = urlData.publicUrl;
      setUploading(false);
    }

    const tagArray = tags.split(",").map(t => t.trim()).filter(Boolean);
    const payload = {
      title: title.trim(),
      description: description.trim() || null,
      category,
      video_type: videoType,
      video_url: videoUrl || (editingVideo?.video_url ?? null),
      youtube_url: finalYoutubeUrl,
      thumbnail_url: thumbnailUrl || (editingVideo?.thumbnail_url ?? null),
      tags: tagArray,
      is_published: isPublished,
    };

    if (editingVideo) {
      const { error } = await supabase
        .from("foundation_videos")
        .update(payload as any)
        .eq("id", editingVideo.id);
      if (error) {
        toast({ title: "שגיאה בעדכון", variant: "destructive" });
        return;
      }
      toast({ title: "הסרטון עודכן בהצלחה ✅" });
    } else {
      const { error } = await supabase
        .from("foundation_videos")
        .insert(payload as any);
      if (error) {
        toast({ title: "שגיאה בהוספת סרטון", variant: "destructive" });
        return;
      }
      toast({ title: "הסרטון נוסף בהצלחה ✅" });
    }

    setDialogOpen(false);
    resetForm();
    fetchVideos();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("למחוק את הסרטון?")) return;
    const { error } = await supabase.from("foundation_videos").delete().eq("id", id);
    if (error) {
      toast({ title: "שגיאה במחיקה", variant: "destructive" });
    } else {
      toast({ title: "הסרטון נמחק" });
      fetchVideos();
    }
  };

  const togglePublished = async (video: FoundationVideo) => {
    const { error } = await supabase
      .from("foundation_videos")
      .update({ is_published: !video.is_published } as any)
      .eq("id", video.id);
    if (!error) fetchVideos();
  };

  const filteredVideos = videos.filter(v => {
    const matchesSearch = v.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (v.description || "").toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === "all" || v.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const groupedVideos = filteredVideos.reduce((acc, v) => {
    if (!acc[v.category]) acc[v.category] = [];
    acc[v.category].push(v);
    return acc;
  }, {} as Record<string, FoundationVideo[]>);

  const getCategoryLabel = (val: string) => CATEGORIES.find(c => c.value === val)?.label || val;

  return (
    <div className="min-h-screen bg-muted/30" dir="rtl">
      <AdminNavigation />
      <div className="container mx-auto p-4 md:p-6 max-w-7xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <Video className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-2xl font-bold text-foreground">מאגר סרטוני העמותה</h1>
              <p className="text-muted-foreground text-sm">{videos.length} סרטונים במאגר</p>
            </div>
          </div>
          <Dialog open={dialogOpen} onOpenChange={(open) => { setDialogOpen(open); if (!open) resetForm(); }}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                הוספת סרטון
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto" dir="rtl">
              <DialogHeader>
                <DialogTitle>{editingVideo ? "עריכת סרטון" : "הוספת סרטון חדש"}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div>
                  <Label>כותרת *</Label>
                  <Input value={title} onChange={e => setTitle(e.target.value)} placeholder="שם הסרטון" />
                </div>
                <div>
                  <Label>תיאור</Label>
                  <Textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="תיאור קצר" rows={3} />
                </div>
                <div>
                  <Label>קטגוריה</Label>
                  <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {CATEGORIES.map(c => (
                        <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>סוג סרטון</Label>
                  <Select value={videoType} onValueChange={(v) => setVideoType(v as "upload" | "youtube")}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="youtube">
                        <span className="flex items-center gap-2"><Youtube className="h-4 w-4" /> קישור YouTube</span>
                      </SelectItem>
                      <SelectItem value="upload">
                        <span className="flex items-center gap-2"><Upload className="h-4 w-4" /> העלאת קובץ</span>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                {videoType === "youtube" ? (
                  <div>
                    <Label>קישור YouTube</Label>
                    <Input value={youtubeUrl} onChange={e => setYoutubeUrl(e.target.value)} placeholder="https://youtube.com/watch?v=..." dir="ltr" />
                    {youtubeUrl && extractYoutubeId(youtubeUrl) && (
                      <img src={`https://img.youtube.com/vi/${extractYoutubeId(youtubeUrl)}/mqdefault.jpg`} alt="תצוגה מקדימה" className="mt-2 rounded-lg w-full max-w-xs" />
                    )}
                  </div>
                ) : (
                  <div>
                    <Label>קובץ וידאו (עד 500MB)</Label>
                    <Input type="file" accept="video/*" onChange={e => setVideoFile(e.target.files?.[0] || null)} />
                  </div>
                )}
                <div>
                  <Label>תגיות (מופרדות בפסיקים)</Label>
                  <Input value={tags} onChange={e => setTags(e.target.value)} placeholder="אירוע, עדות, 2024" />
                </div>
                <div className="flex items-center gap-2">
                  <Switch checked={isPublished} onCheckedChange={setIsPublished} />
                  <Label>פורסם</Label>
                </div>
                <Button onClick={handleSubmit} disabled={uploading} className="w-full">
                  {uploading ? "מעלה..." : editingVideo ? "עדכון" : "הוספה"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="חיפוש סרטונים..." className="pr-10" />
          </div>
          <Select value={filterCategory} onValueChange={setFilterCategory}>
            <SelectTrigger className="w-[180px]">
              <Filter className="h-4 w-4 ml-2" />
              <SelectValue placeholder="כל הקטגוריות" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">כל הקטגוריות</SelectItem>
              {CATEGORIES.map(c => (
                <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Video Grid by Category */}
        {loading ? (
          <div className="text-center py-12 text-muted-foreground">טוען סרטונים...</div>
        ) : Object.keys(groupedVideos).length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <Video className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p>אין סרטונים עדיין. הוסיפו את הסרטון הראשון!</p>
          </div>
        ) : (
          Object.entries(groupedVideos).map(([cat, vids]) => (
            <div key={cat} className="mb-8">
              <h2 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
                <Badge variant="secondary">{getCategoryLabel(cat)}</Badge>
                <span className="text-sm text-muted-foreground">({vids.length})</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {vids.map(video => (
                  <Card key={video.id} className={`overflow-hidden transition-shadow hover:shadow-md ${!video.is_published ? "opacity-60" : ""}`}>
                    {/* Thumbnail */}
                    <div className="aspect-video bg-muted relative group">
                      {video.thumbnail_url ? (
                        <img src={video.thumbnail_url} alt={video.title} className="w-full h-full object-cover" />
                      ) : (
                        <div className="flex items-center justify-center h-full">
                          <Video className="h-10 w-10 text-muted-foreground/40" />
                        </div>
                      )}
                      {video.video_type === "youtube" && (
                        <div className="absolute top-2 left-2">
                          <Badge className="bg-destructive/90 text-destructive-foreground text-xs">
                            <Youtube className="h-3 w-3 ml-1" /> YouTube
                          </Badge>
                        </div>
                      )}
                      {!video.is_published && (
                        <div className="absolute top-2 right-2">
                          <Badge variant="outline" className="bg-background/80 text-xs">
                            <EyeOff className="h-3 w-3 ml-1" /> טיוטה
                          </Badge>
                        </div>
                      )}
                    </div>
                    <CardContent className="p-3">
                      <h3 className="font-medium text-sm truncate">{video.title}</h3>
                      {video.description && (
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{video.description}</p>
                      )}
                      {video.tags && video.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {video.tags.slice(0, 3).map(tag => (
                            <Badge key={tag} variant="outline" className="text-[10px]">{tag}</Badge>
                          ))}
                        </div>
                      )}
                      <div className="flex items-center gap-1 mt-3">
                        <Button size="sm" variant="ghost" onClick={() => openEditDialog(video)}>
                          <Pencil className="h-3.5 w-3.5" />
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => togglePublished(video)}>
                          {video.is_published ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                        </Button>
                        {(video.youtube_url || video.video_url) && (
                          <Button size="sm" variant="ghost" asChild>
                            <a href={video.youtube_url || video.video_url || "#"} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          </Button>
                        )}
                        <Button size="sm" variant="ghost" className="text-destructive mr-auto" onClick={() => handleDelete(video.id)}>
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminVideos;
