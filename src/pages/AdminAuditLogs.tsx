import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Download, Search, Filter } from "lucide-react";
import { format } from "date-fns";
import { he } from "date-fns/locale";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface AuditLog {
  id: string;
  created_at: string;
  table_name: string;
  record_id: string;
  action: string;
  user_email: string | null;
  changed_fields: string[] | null;
  old_data: any;
  new_data: any;
}

export default function AdminAuditLogs() {
  const navigate = useNavigate();
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [filteredLogs, setFilteredLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLog, setSelectedLog] = useState<AuditLog | null>(null);
  const [tableFilter, setTableFilter] = useState<string>("all");
  const [actionFilter, setActionFilter] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    checkAuth();
    loadLogs();
  }, []);

  useEffect(() => {
    filterLogs();
  }, [logs, tableFilter, actionFilter, searchTerm]);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      navigate("/admin/login");
    }
  };

  const loadLogs = async () => {
    try {
      const { data, error } = await supabase
        .from("audit_logs")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(500);

      if (error) throw error;
      setLogs(data || []);
    } catch (error) {
      console.error("Error loading audit logs:", error);
    } finally {
      setLoading(false);
    }
  };

  const filterLogs = () => {
    let filtered = [...logs];

    if (tableFilter !== "all") {
      filtered = filtered.filter(log => log.table_name === tableFilter);
    }

    if (actionFilter !== "all") {
      filtered = filtered.filter(log => log.action === actionFilter);
    }

    if (searchTerm) {
      filtered = filtered.filter(log => 
        log.user_email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.record_id.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredLogs(filtered);
  };

  const exportToCSV = () => {
    const headers = ["תאריך", "טבלה", "פעולה", "משתמש", "שדות שהשתנו"];
    const rows = filteredLogs.map(log => [
      format(new Date(log.created_at), "dd/MM/yyyy HH:mm:ss", { locale: he }),
      getTableNameHebrew(log.table_name),
      getActionHebrew(log.action),
      log.user_email || "אנונימי",
      log.changed_fields?.join(", ") || "-"
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(","))
    ].join("\n");

    const blob = new Blob(["\ufeff" + csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `audit-logs-${format(new Date(), "yyyy-MM-dd")}.csv`;
    link.click();
  };

  const getTableNameHebrew = (tableName: string): string => {
    const tableNames: Record<string, string> = {
      ambulance_requests: "בקשות אמבולנס",
      conversations: "שיחות",
      patient_support_agreements: "הסכמי תמיכה",
      confidentiality_forms: "טפסי סודיות",
      user_roles: "תפקידי משתמשים",
      staff_profiles: "פרופילי צוות",
      testimonials: "המלצות",
      newsletters: "ניוזלטרים",
      moments_stories: "רגעי אור",
      memory_stories: "מסע הזיכרון",
    };
    return tableNames[tableName] || tableName;
  };

  const getActionHebrew = (action: string): string => {
    const actions: Record<string, string> = {
      INSERT: "יצירה",
      UPDATE: "עדכון",
      DELETE: "מחיקה",
    };
    return actions[action] || action;
  };

  const getActionColor = (action: string): string => {
    const colors: Record<string, string> = {
      INSERT: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100",
      UPDATE: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100",
      DELETE: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100",
    };
    return colors[action] || "bg-gray-100 text-gray-800";
  };

  const uniqueTables = Array.from(new Set(logs.map(log => log.table_name)));

  if (loading) {
    return (
      <div className="container mx-auto py-8 px-4">
        <div className="text-center">טוען...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4" dir="rtl">
      <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">יומן ביקורת</h1>
          <p className="text-muted-foreground mt-1">
            תיעוד כל הפעולות במערכת לצורך ביקורת ושקיפות
          </p>
        </div>
        <div className="flex gap-2">
          <Button onClick={exportToCSV} variant="outline">
            <Download className="ml-2 h-4 w-4" />
            ייצוא לאקסל
          </Button>
          <Button onClick={() => navigate("/admin/ambulance")} variant="outline">
            <ArrowRight className="ml-2 h-4 w-4" />
            חזרה
          </Button>
        </div>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            סינון
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute right-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="חיפוש לפי משתמש או מזהה"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pr-10"
              />
            </div>
            <Select value={tableFilter} onValueChange={setTableFilter}>
              <SelectTrigger>
                <SelectValue placeholder="כל הטבלאות" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">כל הטבלאות</SelectItem>
                {uniqueTables.map(table => (
                  <SelectItem key={table} value={table}>
                    {getTableNameHebrew(table)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={actionFilter} onValueChange={setActionFilter}>
              <SelectTrigger>
                <SelectValue placeholder="כל הפעולות" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">כל הפעולות</SelectItem>
                <SelectItem value="INSERT">יצירה</SelectItem>
                <SelectItem value="UPDATE">עדכון</SelectItem>
                <SelectItem value="DELETE">מחיקה</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" onClick={() => {
              setTableFilter("all");
              setActionFilter("all");
              setSearchTerm("");
            }}>
              איפוס סינון
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-right">תאריך ושעה</TableHead>
                  <TableHead className="text-right">טבלה</TableHead>
                  <TableHead className="text-right">פעולה</TableHead>
                  <TableHead className="text-right">משתמש</TableHead>
                  <TableHead className="text-right">שדות שהשתנו</TableHead>
                  <TableHead className="text-right">פעולות</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLogs.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8">
                      לא נמצאו רשומות
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredLogs.map((log) => (
                    <TableRow key={log.id}>
                      <TableCell className="text-right whitespace-nowrap">
                        {format(new Date(log.created_at), "dd/MM/yyyy HH:mm:ss", { locale: he })}
                      </TableCell>
                      <TableCell className="text-right">
                        {getTableNameHebrew(log.table_name)}
                      </TableCell>
                      <TableCell className="text-right">
                        <Badge className={getActionColor(log.action)}>
                          {getActionHebrew(log.action)}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        {log.user_email || "אנונימי"}
                      </TableCell>
                      <TableCell className="text-right">
                        {log.changed_fields && log.changed_fields.length > 0 ? (
                          <span className="text-sm">{log.changed_fields.join(", ")}</span>
                        ) : (
                          "-"
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedLog(log)}
                        >
                          פרטים
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Details Dialog */}
      <Dialog open={!!selectedLog} onOpenChange={() => setSelectedLog(null)}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto" dir="rtl">
          <DialogHeader>
            <DialogTitle>פרטי רשומת ביקורת</DialogTitle>
          </DialogHeader>
          {selectedLog && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-semibold">תאריך ושעה</p>
                  <p className="text-sm">
                    {format(new Date(selectedLog.created_at), "dd/MM/yyyy HH:mm:ss", { locale: he })}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold">טבלה</p>
                  <p className="text-sm">{getTableNameHebrew(selectedLog.table_name)}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold">פעולה</p>
                  <Badge className={getActionColor(selectedLog.action)}>
                    {getActionHebrew(selectedLog.action)}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm font-semibold">משתמש</p>
                  <p className="text-sm">{selectedLog.user_email || "אנונימי"}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold">מזהה רשומה</p>
                  <p className="text-sm font-mono text-xs">{selectedLog.record_id}</p>
                </div>
              </div>

              {selectedLog.changed_fields && selectedLog.changed_fields.length > 0 && (
                <div>
                  <p className="text-sm font-semibold mb-2">שדות שהשתנו</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedLog.changed_fields.map((field, index) => (
                      <Badge key={index} variant="outline">{field}</Badge>
                    ))}
                  </div>
                </div>
              )}

              {selectedLog.old_data && (
                <div>
                  <p className="text-sm font-semibold mb-2">נתונים לפני השינוי</p>
                  <pre className="bg-muted p-4 rounded text-xs overflow-auto max-h-60">
                    {JSON.stringify(selectedLog.old_data, null, 2)}
                  </pre>
                </div>
              )}

              {selectedLog.new_data && (
                <div>
                  <p className="text-sm font-semibold mb-2">נתונים אחרי השינוי</p>
                  <pre className="bg-muted p-4 rounded text-xs overflow-auto max-h-60">
                    {JSON.stringify(selectedLog.new_data, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
