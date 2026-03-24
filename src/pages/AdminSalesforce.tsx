import { useState } from "react";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, RefreshCw, Database, Pencil, Trash2 } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { format } from "date-fns";
import { CSVImport } from "@/components/admin/CSVImport";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function AdminSalesforce() {
  const queryClient = useQueryClient();
  const [selectedContacts, setSelectedContacts] = useState<string[]>([]);
  const [editingContact, setEditingContact] = useState<{ id: string; email: string } | null>(null);
  const [deletingContact, setDeletingContact] = useState<{ id: string; name: string } | null>(null);
  const [newEmail, setNewEmail] = useState("");

  // Fetch total count
  const { data: totalCount } = useQuery({
    queryKey: ["contacts-count"],
    queryFn: async () => {
      const { count, error } = await supabase
        .from("contacts")
        .select("*", { count: "exact", head: true });

      if (error) throw error;
      return count || 0;
    },
  });

  // Fetch contacts with pagination (all records)
  const { data: contacts, isLoading } = useQuery({
    queryKey: ["contacts"],
    queryFn: async () => {
      const allContacts: any[] = [];
      let from = 0;
      const pageSize = 1000;
      
      while (true) {
        const { data, error } = await supabase
          .from("contacts")
          .select("*")
          .order("last_name", { ascending: true })
          .range(from, from + pageSize - 1);

        if (error) throw error;
        if (!data || data.length === 0) break;
        
        allContacts.push(...data);
        if (data.length < pageSize) break;
        from += pageSize;
      }
      
      return allContacts;
    },
  });

  const toggleContactSelection = (contactId: string) => {
    setSelectedContacts((prev) =>
      prev.includes(contactId)
        ? prev.filter((id) => id !== contactId)
        : [...prev, contactId]
    );
  };

  const selectAllContacts = () => {
    if (contacts) {
      setSelectedContacts(contacts.map((c) => c.id));
    }
  };

  const deselectAllContacts = () => {
    setSelectedContacts([]);
  };

  // Update email mutation
  const updateEmailMutation = useMutation({
    mutationFn: async ({ id, email }: { id: string; email: string }) => {
      const { error } = await supabase
        .from("contacts")
        .update({ email, updated_at: new Date().toISOString() })
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("האימייל עודכן בהצלחה");
      queryClient.invalidateQueries({ queryKey: ["contacts"] });
      setEditingContact(null);
      setNewEmail("");
    },
    onError: (error: any) => {
      toast.error(`שגיאה בעדכון: ${error.message}`);
    },
  });

  // Delete contact mutation
  const deleteContactMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from("contacts")
        .delete()
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("איש הקשר נמחק בהצלחה");
      queryClient.invalidateQueries({ queryKey: ["contacts"] });
      queryClient.invalidateQueries({ queryKey: ["contacts-count"] });
      setDeletingContact(null);
    },
    onError: (error: any) => {
      toast.error(`שגיאה במחיקה: ${error.message}`);
    },
  });

  const handleEditEmail = (contact: any) => {
    setEditingContact({ id: contact.id, email: contact.email });
    setNewEmail(contact.email);
  };

  const handleDeleteContact = (contact: any) => {
    setDeletingContact({ 
      id: contact.id, 
      name: `${contact.first_name || ""} ${contact.last_name || ""}`.trim() || contact.email 
    });
  };

  return (
    <div className="container mx-auto p-6 space-y-6" dir="rtl">
      <div>
        <h1 className="text-3xl font-bold mb-2">ניהול מסד נתונים</h1>
        <p className="text-muted-foreground">
          ניהול אנשי קשר ושליחת מיילים
        </p>
      </div>

      {/* Quick Stats */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-5 w-5" />
            סיכום
          </CardTitle>
        </CardHeader>
        <CardContent className="flex items-center justify-between">
          <div className="text-2xl font-bold">{totalCount?.toLocaleString() || 0} אנשי קשר</div>
          <Button
            variant="outline"
            onClick={() => {
              queryClient.invalidateQueries({ queryKey: ["contacts"] });
              queryClient.invalidateQueries({ queryKey: ["contacts-count"] });
            }}
          >
            <RefreshCw className="ml-2 h-4 w-4" />
            רענן רשימה
          </Button>
        </CardContent>
      </Card>

      {/* Contacts Table */}
      <Card>
        <CardHeader>
          <CardTitle>אנשי קשר</CardTitle>
          <CardDescription>
            בחר אנשי קשר לשליחת מיילים
          </CardDescription>
          <div className="flex gap-2 pt-2">
            <Button variant="outline" size="sm" onClick={selectAllContacts}>
              בחר הכל
            </Button>
            <Button variant="outline" size="sm" onClick={deselectAllContacts}>
              בטל בחירה
            </Button>
            <span className="text-sm text-muted-foreground self-center mr-auto">
              {selectedContacts.length} נבחרו
            </span>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex justify-center p-8">
              <Loader2 className="h-8 w-8 animate-spin" />
            </div>
          ) : contacts && contacts.length > 0 ? (
            <div className="border rounded-md overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[50px] text-right">בחר</TableHead>
                    <TableHead className="text-right">שם פרטי</TableHead>
                    <TableHead className="text-right">שם משפחה</TableHead>
                    <TableHead className="text-right">אימייל</TableHead>
                    <TableHead className="text-right">טלפון</TableHead>
                    <TableHead className="text-right">חברה</TableHead>
                    <TableHead className="w-[100px] text-right">פעולות</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {contacts.map((contact) => (
                    <TableRow key={contact.id}>
                      <TableCell>
                        <input
                          type="checkbox"
                          checked={selectedContacts.includes(contact.id)}
                          onChange={() => toggleContactSelection(contact.id)}
                          className="h-4 w-4"
                        />
                      </TableCell>
                      <TableCell>{contact.first_name || "-"}</TableCell>
                      <TableCell>{contact.last_name || "-"}</TableCell>
                      <TableCell className="font-mono text-sm">{contact.email}</TableCell>
                      <TableCell>{contact.phone || "-"}</TableCell>
                      <TableCell>{contact.account_name || "-"}</TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleEditEmail(contact)}
                            title="ערוך אימייל"
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDeleteContact(contact)}
                            title="מחק איש קשר"
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="text-center p-8 text-muted-foreground">
              אין אנשי קשר עדיין. ייבא קובץ CSV למטה.
            </div>
          )}
        </CardContent>
      </Card>

      {/* CSV Import */}
      <CSVImport
        title="ייבוא אנשי קשר מ-CSV"
        description="ייבא אנשי קשר מקובץ CSV או Excel"
        expectedColumns={[
          { csvColumn: "email", dbColumn: "email", required: true, aliases: ["Email", "דוא״ל", "מייל"] },
          { csvColumn: "first_name", dbColumn: "first_name", aliases: ["First name", "First Name", "שם פרטי"] },
          { csvColumn: "last_name", dbColumn: "last_name", aliases: ["Last name", "Last Name", "שם משפחה"] },
          { csvColumn: "phone", dbColumn: "phone", aliases: ["Cell phone", "Mobile", "טלפון", "נייד"] },
          { csvColumn: "account_name", dbColumn: "account_name", aliases: ["COMPANY", "Account Name", "חברה"] },
          { csvColumn: "title", dbColumn: "title", aliases: ["Title", "תפקיד"] },
          { csvColumn: "department", dbColumn: "department", aliases: ["Department", "מחלקה"] },
          { csvColumn: "mailing_city", dbColumn: "mailing_city", aliases: ["City", "עיר"] },
          { csvColumn: "mailing_country", dbColumn: "mailing_country", aliases: ["Country", "מדינה"] },
        ]}
        onImport={async (data) => {
          let success = 0;
          let failed = 0;
          const errors: string[] = [];

          for (const row of data) {
            if (!row.email) {
              failed++;
              errors.push(`שורה ללא אימייל`);
              continue;
            }

            const contactData = {
              email: row.email,
              first_name: row.first_name || null,
              last_name: row.last_name || null,
              phone: row.phone || null,
              account_name: row.account_name || null,
              title: row.title || null,
              department: row.department || null,
              mailing_city: row.mailing_city || null,
              mailing_country: row.mailing_country || null,
              salesforce_id: row.salesforce_id || `import_${row.email}`,
              last_synced_at: new Date().toISOString(),
            };

            const { error } = await supabase
              .from("contacts")
              .upsert(contactData, { onConflict: 'salesforce_id' });

            if (error) {
              failed++;
              errors.push(`${row.email}: ${error.message}`);
            } else {
              success++;
            }
          }

          queryClient.invalidateQueries({ queryKey: ["contacts"] });
          queryClient.invalidateQueries({ queryKey: ["contacts-count"] });
          return { success, failed, errors };
        }}
      />

      {/* Edit Email Dialog */}
      <Dialog open={!!editingContact} onOpenChange={() => setEditingContact(null)}>
        <DialogContent dir="rtl">
          <DialogHeader>
            <DialogTitle>עריכת אימייל</DialogTitle>
            <DialogDescription>
              עדכן את כתובת האימייל של איש הקשר
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="email">אימייל חדש</Label>
              <Input
                id="email"
                type="email"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                placeholder="example@email.com"
                dir="ltr"
              />
            </div>
          </div>
          <DialogFooter className="flex-row-reverse gap-2">
            <Button
              onClick={() => editingContact && updateEmailMutation.mutate({ id: editingContact.id, email: newEmail })}
              disabled={!newEmail || updateEmailMutation.isPending}
            >
              {updateEmailMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin ml-2" /> : null}
              שמור
            </Button>
            <Button variant="outline" onClick={() => setEditingContact(null)}>
              ביטול
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deletingContact} onOpenChange={() => setDeletingContact(null)}>
        <AlertDialogContent dir="rtl">
          <AlertDialogHeader>
            <AlertDialogTitle>האם אתה בטוח?</AlertDialogTitle>
            <AlertDialogDescription>
              פעולה זו תמחק את איש הקשר "{deletingContact?.name}" לצמיתות. לא ניתן לבטל פעולה זו.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-row-reverse gap-2">
            <AlertDialogAction
              onClick={() => deletingContact && deleteContactMutation.mutate(deletingContact.id)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {deleteContactMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin ml-2" /> : null}
              מחק
            </AlertDialogAction>
            <AlertDialogCancel>ביטול</AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
