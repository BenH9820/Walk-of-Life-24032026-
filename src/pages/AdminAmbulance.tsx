import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ShareAppDialog } from "@/components/ShareAppDialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Plus, Eye, Send, Copy, Edit } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";
import { he } from "date-fns/locale";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function AdminAmbulance() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [sendingId, setSendingId] = useState<string | null>(null);
  const [whatsappLinks, setWhatsappLinks] = useState<{victoriaUrl: string; aylonUrl: string} | null>(null);
  const [showLinksDialog, setShowLinksDialog] = useState(false);

  const { data: requests, isLoading, refetch } = useQuery({
    queryKey: ['ambulance-requests'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('ambulance_requests')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data;
    },
  });

  const handleSendWhatsApp = async (requestId: string) => {
    try {
      setSendingId(requestId);
      
      const { data, error } = await supabase.functions.invoke('send-ambulance-request', {
        body: { requestId },
      });

      if (error) throw error;

      if (data?.victoriaUrl && data?.aylonUrl) {
        // Store links and show dialog
        setWhatsappLinks({ victoriaUrl: data.victoriaUrl, aylonUrl: data.aylonUrl });
        setShowLinksDialog(true);
        
        // Auto-copy Victoria's link to clipboard
        try {
          await navigator.clipboard.writeText(data.victoriaUrl);
          toast({
            title: "✅ קישור ויקטוריה הועתק!",
            description: "הדבק בדפדפן חדש (Ctrl+V) או לחץ ימני → הדבק",
          });
        } catch (e) {
          console.log('Could not auto-copy');
        }
        
        refetch();
      }
    } catch (error) {
      console.error('Error sending WhatsApp:', error);
      toast({
        title: "שגיאה",
        description: "אירעה שגיאה בשליחת ההודעות",
        variant: "destructive",
      });
    } finally {
      setSendingId(null);
    }
  };

  const copyToClipboard = async (text: string, label: string) => {
    await navigator.clipboard.writeText(text);
    toast({
      title: "✅ הועתק!",
      description: `קישור ${label} הועתק - הדבק בדפדפן חדש`,
    });
  };

  const handleCopyLinks = async (requestId: string) => {
    try {
      const { data, error } = await supabase.functions.invoke('send-ambulance-request', {
        body: { requestId, copyOnly: true },
      });

      if (error) throw error;

      if (data?.victoriaUrl && data?.aylonUrl) {
        const linksText = `ויקטוריה: ${data.victoriaUrl}\n\nאיילון: ${data.aylonUrl}`;
        await navigator.clipboard.writeText(linksText);
        
        toast({
          title: "✅ הקישורים הועתקו",
          description: "קישורי הווטסאפ הועתקו ללוח",
        });
      }
    } catch (error) {
      console.error('Error copying links:', error);
      toast({
        title: "שגיאה",
        description: "אירעה שגיאה בהעתקת הקישורים",
        variant: "destructive",
      });
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
      pending: { label: "ממתין", variant: "outline" },
      approved: { label: "אושר", variant: "default" },
      completed: { label: "בוצע", variant: "secondary" },
      cancelled: { label: "בוטל", variant: "destructive" },
    };

    const config = variants[status] || variants.pending;
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  return (
    <div className="min-h-screen bg-background p-6" dir="rtl">
      <div className="container mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold">ניהול בקשות יוסי אמבולנס</h1>
            <p className="text-muted-foreground mt-2">
              ניהול בקשות הסעה ותיאום עם יוסי אמבולנס
            </p>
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
                <a href="/admin/inkind-donations"><strong>עבור לתרומות בעין</strong></a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/memory"><strong>עבור למסע הזיכרון</strong></a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/documents"><strong>עבור למסמכי שקיפות</strong></a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/testimonials"><strong>עבור למכתבי תודה</strong></a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/newsletters"><strong>עבור לידיעונים</strong></a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/audit-logs"><strong>יומן ביקורת</strong></a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/in-kind-donations"><strong>עבור לתרומות בעין</strong></a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/volunteers"><strong>עבור למתנדבים</strong></a>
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
            <Button onClick={() => navigate('/admin/audit-logs')} variant="outline">
              יומן ביקורת
            </Button>
            <Button onClick={() => navigate('/admin/ambulance/import')} variant="secondary">
              <Plus className="ml-2 h-4 w-4" />
              ייבוא מאקסל
            </Button>
            <Button onClick={() => navigate('/admin/ambulance/new')}>
              <Plus className="ml-2 h-4 w-4" />
              בקשה חדשה
            </Button>
          </div>
        </div>

        <Card className="p-6">
          {isLoading ? (
            <div className="text-center py-8">טוען...</div>
          ) : !requests || requests.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              אין בקשות עדיין
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-right">תאריך הסעה</TableHead>
                  <TableHead className="text-right">שם מטופל</TableHead>
                  <TableHead className="text-right">יעד</TableHead>
                  <TableHead className="text-right">סטטוס</TableHead>
                  <TableHead className="text-right">נשלח</TableHead>
                  <TableHead className="text-right">פעולות</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {requests.map((request) => (
                  <TableRow key={request.id}>
                    <TableCell>
                      {format(new Date(request.trip_date), 'dd/MM/yyyy', { locale: he })}
                      <br />
                      <span className="text-sm text-muted-foreground">
                        {request.trip_time}
                      </span>
                    </TableCell>
                    <TableCell className="font-medium">
                      {request.patient_name}
                    </TableCell>
                    <TableCell className="max-w-xs truncate">
                      {request.destination_address}
                    </TableCell>
                    <TableCell>{getStatusBadge(request.status)}</TableCell>
                    <TableCell>
                      {request.whatsapp_sent_at ? (
                        <span className="text-sm text-green-600">
                          ✓ {format(new Date(request.whatsapp_sent_at), 'dd/MM HH:mm')}
                        </span>
                      ) : (
                        <span className="text-sm text-muted-foreground">לא נשלח</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => navigate(`/admin/ambulance/${request.id}`)}
                          title="צפה בפרטים"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        {request.status !== 'completed' && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => navigate(`/admin/ambulance/${request.id}/edit`)}
                            title="ערוך בקשה"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                        )}
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => handleCopyLinks(request.id)}
                          title="העתק קישורים"
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="default"
                          size="sm"
                          onClick={() => handleSendWhatsApp(request.id)}
                          disabled={sendingId === request.id}
                          title="שלח בווטסאפ"
                        >
                          <Send className="h-4 w-4 ml-1" />
                          {sendingId === request.id ? 'שולח...' : 'שלח'}
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </Card>

        {/* WhatsApp Links Dialog */}
        <Dialog open={showLinksDialog} onOpenChange={setShowLinksDialog}>
          <DialogContent className="max-w-lg" dir="rtl">
            <DialogHeader>
              <DialogTitle className="text-xl">📱 שליחה לווטסאפ</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <p className="text-sm text-muted-foreground">
                לחץ על הכפתורים כדי לפתוח את הווטסאפ, או העתק את הקישור והדבק בדפדפן חדש:
              </p>
              
              {whatsappLinks && (
                <>
                  {/* Victoria */}
                  <div className="border-2 border-green-500 rounded-lg p-4 space-y-3 bg-green-50">
                    <p className="font-bold text-lg">📞 ויקטוריה</p>
                    <Button 
                      onClick={() => copyToClipboard(whatsappLinks.victoriaUrl, 'ויקטוריה')}
                      className="w-full bg-green-600 hover:bg-green-700"
                      size="lg"
                    >
                      <Copy className="ml-2 h-5 w-5" />
                      העתק קישור ויקטוריה
                    </Button>
                    <p className="text-xs text-center text-muted-foreground">
                      לאחר ההעתקה, פתח דפדפן חדש והדבק (Ctrl+V)
                    </p>
                  </div>

                  {/* Aylon */}
                  <div className="border-2 border-blue-500 rounded-lg p-4 space-y-3 bg-blue-50">
                    <p className="font-bold text-lg">📞 איילון</p>
                    <Button 
                      onClick={() => copyToClipboard(whatsappLinks.aylonUrl, 'איילון')}
                      className="w-full bg-blue-600 hover:bg-blue-700"
                      size="lg"
                    >
                      <Copy className="ml-2 h-5 w-5" />
                      העתק קישור איילון
                    </Button>
                    <p className="text-xs text-center text-muted-foreground">
                      לאחר ההעתקה, פתח דפדפן חדש והדבק (Ctrl+V)
                    </p>
                  </div>
                </>
              )}

              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-sm">
                <p className="font-semibold text-amber-800">💡 טיפ:</p>
                <p className="text-amber-700">
                  אם הכפתור לא עובד, לחץ קליק ימני על הקישור הכחול ובחר "פתח בלשונית חדשה"
                </p>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}