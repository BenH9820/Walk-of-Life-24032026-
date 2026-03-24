import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { format } from 'date-fns';
import { he } from 'date-fns/locale';
import { Upload, RefreshCw, CheckCircle, XCircle, Clock } from 'lucide-react';

export default function ImportLogs() {
  const { data: importLogs, isLoading: importLoading } = useQuery({
    queryKey: ['import-logs'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('import_logs')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50);
      
      if (error) throw error;
      return data;
    }
  });

  const { data: syncLogs, isLoading: syncLoading } = useQuery({
    queryKey: ['sync-logs'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('sync_logs')
        .select('*')
        .order('triggered_at', { ascending: false })
        .limit(50);
      
      if (error) throw error;
      return data;
    }
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'success':
      case 'completed':
        return <Badge className="bg-green-100 text-green-800"><CheckCircle className="h-3 w-3 ml-1" />הושלם</Badge>;
      case 'failed':
        return <Badge variant="destructive"><XCircle className="h-3 w-3 ml-1" />נכשל</Badge>;
      case 'pending':
      case 'processing':
        return <Badge variant="secondary"><Clock className="h-3 w-3 ml-1" />בתהליך</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getSourceSystemLabel = (source: string) => {
    const labels: Record<string, string> = {
      'linkedin': 'לינקדאין',
      'outlook': 'Outlook',
      'google_contacts': 'Google Contacts',
      'excel_manual': 'Excel ידני',
      'salesforce': 'Salesforce',
      'other': 'אחר'
    };
    return labels[source] || source;
  };

  const getSyncTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      'contacts_export': 'ייצוא אנשי קשר',
      'donors_export': 'ייצוא תורמים',
      'full_sync': 'סנכרון מלא',
      'api_push': 'שליחה ל-API'
    };
    return labels[type] || type;
  };

  return (
    <div className="space-y-6">
      <Tabs defaultValue="imports">
        <TabsList>
          <TabsTrigger value="imports" className="gap-2">
            <Upload className="h-4 w-4" />
            ייבואים
          </TabsTrigger>
          <TabsTrigger value="syncs" className="gap-2">
            <RefreshCw className="h-4 w-4" />
            סנכרונים וייצואים
          </TabsTrigger>
        </TabsList>

        <TabsContent value="imports" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>היסטוריית ייבואים</CardTitle>
            </CardHeader>
            <CardContent>
              {importLoading ? (
                <div className="text-center py-8 text-muted-foreground">טוען...</div>
              ) : !importLogs?.length ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Upload className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>אין ייבואים עדיין</p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>תאריך</TableHead>
                      <TableHead>מקור</TableHead>
                      <TableHead>קובץ</TableHead>
                      <TableHead>סה"כ</TableHead>
                      <TableHead>נוצרו</TableHead>
                      <TableHead>עודכנו</TableHead>
                      <TableHead>דלגו</TableHead>
                      <TableHead>כפילויות</TableHead>
                      <TableHead>סטטוס</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {importLogs.map((log) => (
                      <TableRow key={log.id}>
                        <TableCell className="whitespace-nowrap">
                          {format(new Date(log.created_at!), 'dd/MM/yyyy HH:mm', { locale: he })}
                        </TableCell>
                        <TableCell>{getSourceSystemLabel(log.source_system || '')}</TableCell>
                        <TableCell className="max-w-[150px] truncate" title={log.file_name || ''}>
                          {log.file_name || '-'}
                        </TableCell>
                        <TableCell>{log.records_total || 0}</TableCell>
                        <TableCell className="text-green-600">{log.records_created || 0}</TableCell>
                        <TableCell className="text-blue-600">{log.records_updated || 0}</TableCell>
                        <TableCell className="text-muted-foreground">{log.records_skipped || 0}</TableCell>
                        <TableCell className="text-orange-600">{log.records_duplicates || 0}</TableCell>
                        <TableCell>{getStatusBadge(log.status || 'pending')}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="syncs" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>היסטוריית סנכרונים וייצואים</CardTitle>
            </CardHeader>
            <CardContent>
              {syncLoading ? (
                <div className="text-center py-8 text-muted-foreground">טוען...</div>
              ) : !syncLogs?.length ? (
                <div className="text-center py-8 text-muted-foreground">
                  <RefreshCw className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>אין סנכרונים עדיין</p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>תאריך</TableHead>
                      <TableHead>סוג</TableHead>
                      <TableHead>רשומות</TableHead>
                      <TableHead>סטטוס</TableHead>
                      <TableHead>הערות</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {syncLogs.map((log) => (
                      <TableRow key={log.id}>
                        <TableCell className="whitespace-nowrap">
                          {format(new Date(log.triggered_at), 'dd/MM/yyyy HH:mm', { locale: he })}
                        </TableCell>
                        <TableCell>{getSyncTypeLabel(log.sync_type)}</TableCell>
                        <TableCell>{log.records_count || 0}</TableCell>
                        <TableCell>{getStatusBadge(log.status)}</TableCell>
                        <TableCell className="max-w-[200px] truncate text-destructive">
                          {log.error_message || '-'}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
