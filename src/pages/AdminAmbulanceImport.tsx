import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { ArrowLeft, Upload, FileSpreadsheet, CheckCircle2, Shield } from "lucide-react";
import * as XLSX from 'xlsx';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

interface ParsedAmbulanceData {
  patient_name: string;
  patient_id: string;
  patient_phone?: string;
  pickup_address: string;
  destination_address: string;
  trip_date: string;
  trip_time: string;
  escort_name?: string;
  escort_phone?: string;
  escort_relation?: string;
  escort_id?: string;
  contact_person_name: string;
  contact_person_phone: string;
  contact_person_relation?: string;
  contact_person_id?: string;
  medical_equipment?: string;
  additional_notes?: string;
}

const AdminAmbulanceImport = () => {
  const navigate = useNavigate();
  const [file, setFile] = useState<File | null>(null);
  const [parsedData, setParsedData] = useState<ParsedAmbulanceData[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    checkAuthentication();
  }, []);

  const checkAuthentication = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        toast.error("נדרש אימות. מפנה לדף התחברות...");
        navigate('/staff/login');
        return;
      }

      // Check if user has staff role
      const { data: roleData, error: roleError } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', session.user.id)
        .in('role', ['admin', 'staff'])
        .maybeSingle();

      if (roleError || !roleData) {
        toast.error("אין לך הרשאות גישה לדף זה");
        navigate('/');
        return;
      }

      setIsAuthenticated(true);
    } catch (error) {
      console.error('Authentication error:', error);
      navigate('/staff/login');
    } finally {
      setIsCheckingAuth(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      parseExcelFile(selectedFile);
    }
  };

  const parseExcelFile = async (file: File) => {
    setIsProcessing(true);
    try {
      const data = await file.arrayBuffer();
      const workbook = XLSX.read(data);
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 }) as any[][];

      // Skip the header rows (first 2 rows)
      const dataRows = jsonData.slice(2);

      const parsed: ParsedAmbulanceData[] = [];

      for (const row of dataRows) {
        // Skip empty rows
        if (!row[0] || !row[2] || !row[3]) continue;

        // Map Excel columns to our database fields
        const record: ParsedAmbulanceData = {
          patient_name: `${row[2] || ''} ${row[3] || ''}`.trim(), // שם + שם משפחה
          patient_id: row[5]?.toString() || '', // תעודת זהות
          patient_phone: row[7]?.toString() || '', // טלפון
          pickup_address: row[8] || '', // כתובת
          destination_address: row[43] || '', // נקודת החזרה
          trip_date: row[35] || '', // תאריך טיפול
          trip_time: row[41] || '10:00', // משעה עד שעה
          escort_name: row[16] || '', // שם המלווה
          escort_phone: row[19] || '', // מספר טלפון
          escort_relation: row[18] || '', // קירבה משפחתית
          contact_person_name: row[16] || '', // שם המלווה (same as escort)
          contact_person_phone: row[19] || '', // מספר טלפון (same as escort)
          contact_person_relation: row[18] || '', // קירבה משפחתית (same as escort)
          contact_person_id: row[17] || '', // תעודת זהות
          medical_equipment: row[39] || '', // ציוד נלווה
          additional_notes: row[172] || '', // פירוט הבקשה
        };

        parsed.push(record);
      }

      setParsedData(parsed);
      toast.success(`נמצאו ${parsed.length} רשומות לייבוא`);
    } catch (error) {
      console.error('Error parsing Excel:', error);
      toast.error("שגיאה בקריאת הקובץ");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleImport = async () => {
    if (parsedData.length === 0) {
      toast.error("אין נתונים לייבוא");
      return;
    }

    setIsImporting(true);
    let successCount = 0;
    let errorCount = 0;

    try {
      for (const record of parsedData) {
        try {
          // Parse date from Excel format
          const tripDate = parseExcelDate(record.trip_date);
          if (!tripDate) {
            errorCount++;
            continue;
          }

          // Parse time
          const tripTime = parseTime(record.trip_time);

          const { error } = await supabase
            .from('ambulance_requests')
            .insert({
              patient_name: record.patient_name,
              patient_id: record.patient_id,
              patient_phone: record.patient_phone,
              pickup_address: record.pickup_address || 'לא צוין',
              destination_address: record.destination_address || 'לא צוין',
              request_date: new Date().toISOString().split('T')[0],
              trip_date: tripDate,
              trip_time: tripTime,
              escort_name: record.escort_name,
              escort_phone: record.escort_phone,
              escort_relation: record.escort_relation,
              contact_person_name: record.contact_person_name || record.escort_name || 'לא צוין',
              contact_person_phone: record.contact_person_phone || record.escort_phone || 'לא צוין',
              contact_person_relation: record.contact_person_relation || 'לא צוין',
              contact_person_id: (record as any).contact_person_id || 'לא צוין',
              additional_notes: `${record.additional_notes || ''}\n\n[ייבוא מקובץ Excel היסטורי]`,
              status: 'completed', // Mark historical records as completed
            });

          if (error) {
            console.error('Error inserting record:', error);
            errorCount++;
          } else {
            successCount++;
          }
        } catch (err) {
          console.error('Error processing record:', err);
          errorCount++;
        }
      }

      toast.success(`ייבוא הושלם: ${successCount} הצליחו, ${errorCount} נכשלו`);
      
      if (successCount > 0) {
        setTimeout(() => {
          navigate('/admin/ambulance');
        }, 2000);
      }
    } catch (error) {
      console.error('Error during import:', error);
      toast.error("שגיאה בייבוא הנתונים");
    } finally {
      setIsImporting(false);
    }
  };

  const parseExcelDate = (dateValue: any): string | null => {
    if (!dateValue) return null;

    // If it's already a valid date string
    if (typeof dateValue === 'string' && dateValue.includes('/')) {
      const parts = dateValue.split('/');
      if (parts.length === 3) {
        const day = parts[0].padStart(2, '0');
        const month = parts[1].padStart(2, '0');
        const year = parts[2].length === 2 ? `20${parts[2]}` : parts[2];
        return `${year}-${month}-${day}`;
      }
    }

    // If it's an Excel serial date number
    if (typeof dateValue === 'number') {
      const date = XLSX.SSF.parse_date_code(dateValue);
      if (date) {
        const year = date.y;
        const month = String(date.m).padStart(2, '0');
        const day = String(date.d).padStart(2, '0');
        return `${year}-${month}-${day}`;
      }
    }

    return null;
  };

  const parseTime = (timeValue: any): string => {
    if (!timeValue) return '10:00';
    
    if (typeof timeValue === 'string') {
      // Extract first time if it's a range like "10:00-12:00"
      const firstTime = timeValue.split('-')[0].trim();
      return firstTime || '10:00';
    }
    
    return '10:00';
  };

  if (isCheckingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <Shield className="h-12 w-12 text-primary mx-auto animate-pulse" />
          <p className="text-muted-foreground">בודק הרשאות...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            onClick={() => navigate('/admin/ambulance')}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            חזרה
          </Button>
          <div>
            <h1 className="text-3xl font-bold">ייבוא נתוני אמבולנס מאקסל</h1>
            <p className="text-muted-foreground">העלה קובץ Excel עם נתוני פעילות היסטוריים</p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileSpreadsheet className="h-5 w-5" />
              העלאת קובץ
            </CardTitle>
            <CardDescription>
              העלה קובץ Excel (.xlsx) עם נתוני בקשות אמבולנס היסטוריים
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <Input
                type="file"
                accept=".xlsx,.xls"
                onChange={handleFileChange}
                className="max-w-md"
              />
              {file && (
                <Badge variant="secondary" className="gap-2">
                  <FileSpreadsheet className="h-3 w-3" />
                  {file.name}
                </Badge>
              )}
            </div>

            {isProcessing && (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                <p className="text-muted-foreground">מעבד את הקובץ...</p>
              </div>
            )}

            {parsedData.length > 0 && !isProcessing && (
              <>
                <div className="flex items-center justify-between py-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                    <span className="font-medium">נמצאו {parsedData.length} רשומות</span>
                  </div>
                  <Button
                    onClick={handleImport}
                    disabled={isImporting}
                    className="gap-2"
                  >
                    <Upload className="h-4 w-4" />
                    {isImporting ? 'מייבא...' : 'ייבא לבסיס הנתונים'}
                  </Button>
                </div>

                <div className="border rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>שם מטופל</TableHead>
                        <TableHead>תאריך טיול</TableHead>
                        <TableHead>כתובת איסוף</TableHead>
                        <TableHead>יעד</TableHead>
                        <TableHead>מלווה</TableHead>
                        <TableHead>טלפון</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {parsedData.slice(0, 10).map((record, index) => (
                        <TableRow key={index}>
                          <TableCell className="font-medium">{record.patient_name}</TableCell>
                          <TableCell>{record.trip_date}</TableCell>
                          <TableCell className="max-w-[200px] truncate">{record.pickup_address}</TableCell>
                          <TableCell className="max-w-[200px] truncate">{record.destination_address}</TableCell>
                          <TableCell>{record.escort_name}</TableCell>
                          <TableCell>{record.escort_phone}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                {parsedData.length > 10 && (
                  <p className="text-sm text-muted-foreground text-center">
                    מוצגות 10 רשומות ראשונות מתוך {parsedData.length}
                  </p>
                )}
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminAmbulanceImport;
