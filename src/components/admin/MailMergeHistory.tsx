import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { History, ChevronDown, ChevronUp, CheckCircle2, XCircle, Users } from "lucide-react";
import { format } from "date-fns";
import { he } from "date-fns/locale";

export function MailMergeHistory() {
  const [expandedLogId, setExpandedLogId] = useState<string | null>(null);

  const { data: logs, isLoading } = useQuery({
    queryKey: ['mail-merge-logs'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('mail_merge_logs')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50);
      if (error) throw error;
      return data;
    },
  });

  const { data: recipients } = useQuery({
    queryKey: ['mail-merge-recipients', expandedLogId],
    queryFn: async () => {
      if (!expandedLogId) return [];
      const { data, error } = await supabase
        .from('mail_merge_recipients')
        .select('*')
        .eq('merge_log_id', expandedLogId)
        .order('sent_at', { ascending: true });
      if (error) throw error;
      return data;
    },
    enabled: !!expandedLogId,
  });

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-8 text-center text-muted-foreground">
          טוען היסטוריה...
        </CardContent>
      </Card>
    );
  }

  if (!logs || logs.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="h-5 w-5" />
            היסטוריית שליחות
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center text-muted-foreground py-8">
          אין היסטוריית שליחות עדיין. לאחר שליחת מיזוג דואר, הנתונים יופיעו כאן.
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <History className="h-5 w-5" />
          היסטוריית שליחות ({logs.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {logs.map((log: any) => (
            <div key={log.id} className="border rounded-lg">
              <button
                className="w-full p-4 flex items-center justify-between text-right hover:bg-muted/50 transition-colors"
                onClick={() => setExpandedLogId(expandedLogId === log.id ? null : log.id)}
              >
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{log.subject}</p>
                    <p className="text-sm text-muted-foreground">
                      {format(new Date(log.created_at), 'dd/MM/yyyy HH:mm', { locale: he })}
                      {' · '}
                      {log.recipient_source === 'international_donors' ? 'תורמים בינלאומיים' : 'אנשי קשר'}
                      {log.test_mode && <Badge variant="outline" className="mr-2 text-xs">בדיקה</Badge>}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="flex items-center gap-1 text-sm text-green-600">
                      <CheckCircle2 className="h-4 w-4" />
                      {log.sent_count}
                    </span>
                    {log.failed_count > 0 && (
                      <span className="flex items-center gap-1 text-sm text-red-600">
                        <XCircle className="h-4 w-4" />
                        {log.failed_count}
                      </span>
                    )}
                    <Badge variant="secondary" className="flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      {log.recipient_count}
                    </Badge>
                  </div>
                </div>
                {expandedLogId === log.id ? (
                  <ChevronUp className="h-4 w-4 mr-2 shrink-0" />
                ) : (
                  <ChevronDown className="h-4 w-4 mr-2 shrink-0" />
                )}
              </button>

              {expandedLogId === log.id && (
                <div className="border-t p-4">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">שולח:</span>{' '}
                      <span className="font-medium">{log.from_name}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">אימייל:</span>{' '}
                      <span className="font-medium">{log.from_email}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">כיוון:</span>{' '}
                      <Badge variant="outline">{log.is_rtl ? 'עברית (RTL)' : 'English (LTR)'}</Badge>
                    </div>
                    <div>
                      <span className="text-muted-foreground">לוגו:</span>{' '}
                      <Badge variant={log.include_logo ? 'default' : 'outline'}>
                        {log.include_logo ? 'כן' : 'לא'}
                      </Badge>
                    </div>
                  </div>

                  {recipients && recipients.length > 0 ? (
                    <div className="max-h-[300px] overflow-y-auto border rounded-md">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead className="text-right">שם</TableHead>
                            <TableHead className="text-right">אימייל</TableHead>
                            <TableHead className="text-right">סטטוס</TableHead>
                            <TableHead className="text-right">שעה</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {recipients.map((r: any) => (
                            <TableRow key={r.id}>
                              <TableCell className="font-medium">{r.recipient_name}</TableCell>
                              <TableCell className="text-sm text-muted-foreground">{r.recipient_email}</TableCell>
                              <TableCell>
                                {r.status === 'sent' ? (
                                  <Badge className="bg-green-100 text-green-800">נשלח</Badge>
                                ) : (
                                  <Badge variant="destructive">נכשל</Badge>
                                )}
                              </TableCell>
                              <TableCell className="text-sm text-muted-foreground">
                                {format(new Date(r.sent_at), 'HH:mm:ss')}
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground text-center py-4">
                      טוען פרטי נמענים...
                    </p>
                  )}

                  {log.errors && log.errors.length > 0 && (
                    <div className="mt-3 p-3 bg-red-50 rounded-md">
                      <p className="text-sm font-medium text-red-800 mb-1">שגיאות:</p>
                      {log.errors.slice(0, 5).map((err: string, i: number) => (
                        <p key={i} className="text-xs text-red-600">{err}</p>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
