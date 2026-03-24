import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowRight, Upload, FileSpreadsheet, Check, AlertCircle } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import * as XLSX from 'xlsx';

interface ParsedSubscriber {
  first_name: string;
  last_name: string;
  email: string;
}

export default function AdminNewsletterImport() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [file, setFile] = useState<File | null>(null);
  const [parsedData, setParsedData] = useState<ParsedSubscriber[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAuthentication();
  }, []);

  const checkAuthentication = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate('/staff/login');
        return;
      }

      const { data: roles } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', session.user.id);

      const hasAccess = roles?.some(r => r.role === 'admin' || r.role === 'staff');
      if (!hasAccess) {
        navigate('/staff/login');
        return;
      }

      setIsAuthenticated(true);
    } catch (error) {
      console.error('Auth check error:', error);
      navigate('/staff/login');
    } finally {
      setIsLoading(false);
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

      // Find header row (first row with email-like content or headers)
      let headerRowIndex = 0;
      const possibleHeaders = ['email', 'מייל', 'אימייל', 'first_name', 'שם פרטי', 'last_name', 'שם משפחה'];
      
      for (let i = 0; i < Math.min(5, jsonData.length); i++) {
        const row = jsonData[i];
        if (row && row.some((cell: any) => 
          typeof cell === 'string' && 
          possibleHeaders.some(h => cell.toLowerCase().includes(h.toLowerCase()))
        )) {
          headerRowIndex = i;
          break;
        }
      }

      // Parse headers
      const headers = jsonData[headerRowIndex]?.map((h: any) => String(h).toLowerCase().trim()) || [];
      
      // Find column indices
      const emailIndex = headers.findIndex((h: string) => 
        h.includes('email') || h.includes('מייל') || h.includes('אימייל') || h.includes('mail')
      );
      const firstNameIndex = headers.findIndex((h: string) => 
        h.includes('first') || h.includes('שם פרטי') || h.includes('פרטי')
      );
      const lastNameIndex = headers.findIndex((h: string) => 
        h.includes('last') || h.includes('שם משפחה') || h.includes('משפחה')
      );

      if (emailIndex === -1) {
        toast({
          title: 'שגיאה',
          description: 'לא נמצאה עמודת אימייל בקובץ. ודא שיש עמודה עם כותרת "email" או "מייל"',
          variant: 'destructive',
        });
        setIsProcessing(false);
        return;
      }

      // Parse data rows
      const subscribers: ParsedSubscriber[] = [];
      for (let i = headerRowIndex + 1; i < jsonData.length; i++) {
        const row = jsonData[i];
        if (!row || !row[emailIndex]) continue;

        const email = String(row[emailIndex]).trim().toLowerCase();
        
        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) continue;

        subscribers.push({
          email,
          first_name: firstNameIndex !== -1 ? String(row[firstNameIndex] || '').trim() : '',
          last_name: lastNameIndex !== -1 ? String(row[lastNameIndex] || '').trim() : '',
        });
      }

      setParsedData(subscribers);
      toast({
        title: 'קובץ נטען בהצלחה',
        description: `נמצאו ${subscribers.length} נרשמים תקינים`,
      });
    } catch (error) {
      console.error('Error parsing Excel:', error);
      toast({
        title: 'שגיאה בקריאת הקובץ',
        description: 'ודא שהקובץ הוא קובץ Excel תקין',
        variant: 'destructive',
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleImport = async () => {
    if (parsedData.length === 0) return;

    setIsImporting(true);
    let successCount = 0;
    let errorCount = 0;
    let duplicateCount = 0;

    try {
      for (const subscriber of parsedData) {
        const { error } = await supabase
          .from('newsletter_subscriptions')
          .insert({
            email: subscriber.email,
            first_name: subscriber.first_name || null,
            last_name: subscriber.last_name || null,
          });

        if (error) {
          if (error.code === '23505') {
            duplicateCount++;
          } else {
            errorCount++;
            console.error('Insert error:', error);
          }
        } else {
          successCount++;
        }
      }

      toast({
        title: 'הייבוא הושלם',
        description: `נוספו: ${successCount} | כפילויות: ${duplicateCount} | שגיאות: ${errorCount}`,
      });

      if (successCount > 0) {
        setParsedData([]);
        setFile(null);
      }
    } catch (error) {
      console.error('Import error:', error);
      toast({
        title: 'שגיאה בייבוא',
        description: 'אירעה שגיאה בעת ייבוא הנתונים',
        variant: 'destructive',
      });
    } finally {
      setIsImporting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">טוען...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto">
        <Button 
          variant="ghost" 
          onClick={() => navigate('/admin/newsletters')}
          className="mb-6"
        >
          <ArrowRight className="h-4 w-4 ml-2" />
          חזרה לניהול ניוזלטר
        </Button>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileSpreadsheet className="h-6 w-6 text-primary" />
              ייבוא נרשמים מקובץ Excel
            </CardTitle>
            <CardDescription>
              העלה קובץ Excel עם עמודות: שם פרטי, שם משפחה, אימייל
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center">
              <Input
                type="file"
                accept=".xlsx,.xls,.csv"
                onChange={handleFileChange}
                className="hidden"
                id="excel-upload"
                disabled={isProcessing || isImporting}
              />
              <label htmlFor="excel-upload" className="cursor-pointer">
                <Upload className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-lg font-medium mb-2">
                  {file ? file.name : 'לחץ לבחירת קובץ Excel'}
                </p>
                <p className="text-sm text-muted-foreground">
                  תומך בקבצי .xlsx, .xls, .csv
                </p>
              </label>
            </div>

            {isProcessing && (
              <div className="text-center py-4">
                <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-2"></div>
                <p>מעבד את הקובץ...</p>
              </div>
            )}

            {parsedData.length > 0 && (
              <>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-green-600">
                    <Check className="h-5 w-5" />
                    <span>נמצאו {parsedData.length} נרשמים</span>
                  </div>
                  <Button onClick={handleImport} disabled={isImporting}>
                    {isImporting ? 'מייבא...' : 'ייבא לדאטאבייס'}
                  </Button>
                </div>

                <div className="border rounded-lg overflow-hidden max-h-96 overflow-y-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="text-right">#</TableHead>
                        <TableHead className="text-right">שם פרטי</TableHead>
                        <TableHead className="text-right">שם משפחה</TableHead>
                        <TableHead className="text-right">אימייל</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {parsedData.slice(0, 50).map((subscriber, index) => (
                        <TableRow key={index}>
                          <TableCell>{index + 1}</TableCell>
                          <TableCell>{subscriber.first_name || '-'}</TableCell>
                          <TableCell>{subscriber.last_name || '-'}</TableCell>
                          <TableCell dir="ltr">{subscriber.email}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  {parsedData.length > 50 && (
                    <div className="p-2 text-center text-sm text-muted-foreground bg-muted">
                      מוצגות 50 שורות ראשונות מתוך {parsedData.length}
                    </div>
                  )}
                </div>
              </>
            )}

            <div className="bg-muted/50 rounded-lg p-4">
              <h4 className="font-medium mb-2 flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-primary" />
                פורמט הקובץ הנדרש
              </h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• עמודת אימייל (חובה): email / מייל / אימייל</li>
                <li>• עמודת שם פרטי: first_name / שם פרטי</li>
                <li>• עמודת שם משפחה: last_name / שם משפחה</li>
                <li>• השורה הראשונה צריכה להכיל את כותרות העמודות</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
