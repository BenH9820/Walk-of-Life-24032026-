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
import { Plus, Eye, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";
import { he } from "date-fns/locale";

export default function AdminAmbulance() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [sendingId, setSendingId] = useState<string | null>(null);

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
        // Open both WhatsApp links
        window.open(data.victoriaUrl, '_blank');
        setTimeout(() => {
          window.open(data.aylonUrl, '_blank');
        }, 1000);

        toast({
          title: "הודעות נשלחו",
          description: "הודעות הווטסאפ נשלחו לויקטוריה ולאיילון",
        });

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
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="default"
                          size="sm"
                          onClick={() => handleSendWhatsApp(request.id)}
                          disabled={sendingId === request.id}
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
      </div>
    </div>
  );
}