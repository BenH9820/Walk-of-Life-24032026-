import React, { useState, useRef } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import * as XLSX from 'xlsx';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { Upload, FileSpreadsheet, ArrowRight, Check, AlertTriangle, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

type ParsedRow = Record<string, string>;
type ColumnMapping = Record<string, string>;

const targetFields = [
  { key: 'first_name', label: 'שם פרטי' },
  { key: 'last_name', label: 'שם משפחה' },
  { key: 'full_name', label: 'שם מלא' },
  { key: 'email_primary', label: 'אימייל ראשי' },
  { key: 'email_secondary', label: 'אימייל משני' },
  { key: 'phone_mobile', label: 'טלפון נייד' },
  { key: 'phone_other', label: 'טלפון נוסף' },
  { key: 'country', label: 'מדינה' },
  { key: 'city', label: 'עיר' },
  { key: 'organization_name', label: 'ארגון' },
  { key: 'job_title', label: 'תפקיד' },
  { key: 'linkedin_url', label: 'LinkedIn URL' },
  { key: 'notes', label: 'הערות' },
  { key: 'skip', label: '— דלג —' },
];

const sourceSystemOptions = [
  { value: 'outlook', label: 'Outlook' },
  { value: 'google_contacts', label: 'Google Contacts' },
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'excel_manual', label: 'Excel ידני' },
  { value: 'church_list', label: 'רשימת כנסיות' },
  { value: 'foundation_list', label: 'רשימת קרנות' },
  { value: 'other', label: 'אחר' },
];

const relationshipOptions = [
  { value: 'donor', label: 'תורם' },
  { value: 'church', label: 'כנסייה' },
  { value: 'foundation', label: 'קרן' },
  { value: 'partner', label: 'שותף' },
  { value: 'volunteer', label: 'מתנדב' },
  { value: 'healthcare', label: 'רפואה' },
  { value: 'other', label: 'אחר' },
];

export default function ImportContacts() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [step, setStep] = useState<'upload' | 'mapping' | 'review' | 'complete'>('upload');
  const [file, setFile] = useState<File | null>(null);
  const [parsedData, setParsedData] = useState<ParsedRow[]>([]);
  const [fileHeaders, setFileHeaders] = useState<string[]>([]);
  const [columnMapping, setColumnMapping] = useState<ColumnMapping>({});
  const [sourceSystem, setSourceSystem] = useState<string>('excel_manual');
  const [sourceDescription, setSourceDescription] = useState('');
  const [relationshipType, setRelationshipType] = useState<string>('other');
  const [createDonorProfiles, setCreateDonorProfiles] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [importResult, setImportResult] = useState<{ created: number; skipped: number; errors: string[] } | null>(null);

  const { data: templates } = useQuery({
    queryKey: ['mapping-templates'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('column_mapping_templates')
        .select('*')
        .order('name');
      if (error) throw error;
      return data;
    },
  });

  const parseFile = async (file: File) => {
    const data = await file.arrayBuffer();
    const workbook = XLSX.read(data);
    const worksheet = workbook.Sheets[workbook.SheetNames[0]];
    const json = XLSX.utils.sheet_to_json<ParsedRow>(worksheet, { header: 1 });
    
    if (json.length < 2) {
      toast({ title: 'שגיאה', description: 'הקובץ ריק או לא תקין', variant: 'destructive' });
      return;
    }
    
    const headers = json[0] as unknown as string[];
    const rows = json.slice(1).filter(row => Object.values(row).some(v => v));
    
    setFileHeaders(headers.filter(Boolean));
    setParsedData(rows.map(row => {
      const obj: ParsedRow = {};
      headers.forEach((header, i) => {
        if (header) obj[header] = String((row as unknown as string[])[i] || '');
      });
      return obj;
    }));
    
    // Try to auto-map based on common patterns
    const autoMapping: ColumnMapping = {};
    headers.forEach(header => {
      const headerLower = header?.toLowerCase() || '';
      if (headerLower.includes('first') && headerLower.includes('name')) autoMapping[header] = 'first_name';
      else if (headerLower.includes('last') && headerLower.includes('name')) autoMapping[header] = 'last_name';
      else if (headerLower === 'name' || headerLower === 'full name') autoMapping[header] = 'full_name';
      else if (headerLower.includes('email') && !headerLower.includes('2')) autoMapping[header] = 'email_primary';
      else if (headerLower.includes('email') && headerLower.includes('2')) autoMapping[header] = 'email_secondary';
      else if (headerLower.includes('mobile') || headerLower.includes('phone')) autoMapping[header] = 'phone_mobile';
      else if (headerLower.includes('company') || headerLower.includes('organization')) autoMapping[header] = 'organization_name';
      else if (headerLower.includes('position') || headerLower.includes('title') || headerLower.includes('job')) autoMapping[header] = 'job_title';
      else if (headerLower.includes('country')) autoMapping[header] = 'country';
      else if (headerLower.includes('city')) autoMapping[header] = 'city';
      else if (headerLower.includes('linkedin')) autoMapping[header] = 'linkedin_url';
    });
    
    setColumnMapping(autoMapping);
    setStep('mapping');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      parseFile(selectedFile);
    }
  };

  const applyTemplate = (templateId: string) => {
    const template = templates?.find(t => t.id === templateId);
    if (template) {
      setColumnMapping(template.mapping as ColumnMapping);
      if (template.source_system) {
        setSourceSystem(template.source_system);
      }
      toast({ title: 'תבנית הוחלה בהצלחה' });
    }
  };

  const handleImport = async () => {
    setIsImporting(true);
    const errors: string[] = [];
    let created = 0;
    let skipped = 0;
    
    try {
      // Log the import
      const { data: importLog, error: logError } = await supabase
        .from('import_logs')
        .insert({
          source_system: sourceSystem as any,
          source_description: sourceDescription,
          file_name: file?.name,
          records_total: parsedData.length,
          status: 'processing',
        })
        .select()
        .single();
      
      if (logError) throw logError;
      
      for (const row of parsedData) {
        try {
          // Map the row data
          const contactData: Record<string, string | null> = {};
          Object.entries(columnMapping).forEach(([fileCol, targetCol]) => {
            if (targetCol && targetCol !== 'skip') {
              contactData[targetCol] = row[fileCol] || null;
            }
          });
          
          // Build full name if not provided
          if (!contactData.full_name) {
            const firstName = contactData.first_name || '';
            const lastName = contactData.last_name || '';
            contactData.full_name = `${firstName} ${lastName}`.trim() || 'Unknown';
          }
          
          // Check for duplicates by email
          if (contactData.email_primary) {
            const { data: existing } = await supabase
              .from('master_contacts')
              .select('id')
              .eq('email_primary', contactData.email_primary)
              .maybeSingle();
            
            if (existing) {
              skipped++;
              continue;
            }
          }
          
          // Insert contact
          const { data: newContact, error: insertError } = await supabase
            .from('master_contacts')
            .insert([{
              ...contactData,
              relationship_type: relationshipType,
              source_system: sourceSystem,
              source_file_name: file?.name,
            }] as any)
            .select()
            .single();
          
          if (insertError) {
            errors.push(`שורה עם ${contactData.email_primary || contactData.full_name}: ${insertError.message}`);
            continue;
          }
          
          created++;
          
          // Create donor profile if requested
          if (createDonorProfiles && newContact) {
            await supabase.from('donor_profiles').insert({
              contact_id: newContact.id,
              donor_status: 'prospect',
            });
          }
        } catch (rowError: any) {
          errors.push(rowError.message);
        }
      }
      
      // Update import log
      await supabase
        .from('import_logs')
        .update({
          records_created: created,
          records_skipped: skipped,
          records_duplicates: skipped,
          status: errors.length > 0 ? 'completed_with_errors' : 'completed',
          error_message: errors.length > 0 ? errors.join('; ') : null,
          completed_at: new Date().toISOString(),
        })
        .eq('id', importLog.id);
      
      setImportResult({ created, skipped, errors });
      setStep('complete');
      queryClient.invalidateQueries({ queryKey: ['master-contacts'] });
      queryClient.invalidateQueries({ queryKey: ['donor-profiles'] });
      
    } catch (error: any) {
      toast({ title: 'שגיאה בייבוא', description: error.message, variant: 'destructive' });
    } finally {
      setIsImporting(false);
    }
  };

  const resetImport = () => {
    setStep('upload');
    setFile(null);
    setParsedData([]);
    setFileHeaders([]);
    setColumnMapping({});
    setSourceDescription('');
    setImportResult(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="space-y-6">
      {/* Step Indicator */}
      <div className="flex items-center gap-2 justify-center">
        {['upload', 'mapping', 'review', 'complete'].map((s, i) => (
          <React.Fragment key={s}>
            <div className={`flex items-center gap-2 ${step === s ? 'text-primary' : 'text-muted-foreground'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                step === s ? 'border-primary bg-primary text-primary-foreground' : 
                ['upload', 'mapping', 'review', 'complete'].indexOf(step) > i ? 'border-primary bg-primary/20' : 'border-muted'
              }`}>
                {['upload', 'mapping', 'review', 'complete'].indexOf(step) > i ? <Check className="h-4 w-4" /> : i + 1}
              </div>
              <span className="text-sm hidden sm:inline">
                {s === 'upload' && 'העלאה'}
                {s === 'mapping' && 'מיפוי'}
                {s === 'review' && 'סקירה'}
                {s === 'complete' && 'סיום'}
              </span>
            </div>
            {i < 3 && <ArrowRight className="h-4 w-4 text-muted-foreground" />}
          </React.Fragment>
        ))}
      </div>

      {/* Upload Step */}
      {step === 'upload' && (
        <Card>
          <CardHeader>
            <CardTitle>העלאת קובץ אנשי קשר</CardTitle>
            <CardDescription>
              העלה קובץ CSV או Excel עם אנשי הקשר שלך
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>מקור הנתונים</Label>
                <Select value={sourceSystem} onValueChange={setSourceSystem}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {sourceSystemOptions.map(opt => (
                      <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>סוג קשר ברירת מחדל</Label>
                <Select value={relationshipType} onValueChange={setRelationshipType}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {relationshipOptions.map(opt => (
                      <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div>
              <Label>תיאור הייבוא (אופציונלי)</Label>
              <Input
                value={sourceDescription}
                onChange={(e) => setSourceDescription(e.target.value)}
                placeholder="למשל: ייצוא LinkedIn דצמבר 2025"
              />
            </div>

            <div className="flex items-center gap-2">
              <Checkbox 
                id="createDonors" 
                checked={createDonorProfiles}
                onCheckedChange={(checked) => setCreateDonorProfiles(checked === true)}
              />
              <Label htmlFor="createDonors" className="cursor-pointer">
                צור פרופיל תורם אוטומטית לכל איש קשר
              </Label>
            </div>
            
            <div
              className="border-2 border-dashed rounded-lg p-8 text-center cursor-pointer hover:bg-muted/50 transition-colors"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-lg font-medium mb-2">גרור קובץ לכאן או לחץ לבחירה</p>
              <p className="text-sm text-muted-foreground">CSV, XLSX, XLS</p>
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv,.xlsx,.xls"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Mapping Step */}
      {step === 'mapping' && (
        <Card>
          <CardHeader>
            <CardTitle>מיפוי עמודות</CardTitle>
            <CardDescription>
              התאם את עמודות הקובץ לשדות במערכת ({parsedData.length} שורות)
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {templates && templates.length > 0 && (
              <div>
                <Label>החל תבנית שמורה</Label>
                <Select onValueChange={applyTemplate}>
                  <SelectTrigger className="w-[300px]">
                    <SelectValue placeholder="בחר תבנית..." />
                  </SelectTrigger>
                  <SelectContent>
                    {templates.map(t => (
                      <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
            
            <div className="grid gap-3">
              {fileHeaders.map(header => (
                <div key={header} className="flex items-center gap-4">
                  <div className="w-1/3">
                    <Badge variant="outline" className="text-sm">
                      <FileSpreadsheet className="h-3 w-3 ml-1" />
                      {header}
                    </Badge>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                  <Select
                    value={columnMapping[header] || 'skip'}
                    onValueChange={(value) => setColumnMapping({ ...columnMapping, [header]: value })}
                  >
                    <SelectTrigger className="w-[200px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {targetFields.map(field => (
                        <SelectItem key={field.key} value={field.key}>{field.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {parsedData[0]?.[header] && (
                    <span className="text-sm text-muted-foreground truncate max-w-[200px]">
                      דוגמה: {parsedData[0][header]}
                    </span>
                  )}
                </div>
              ))}
            </div>
            
            <div className="flex gap-2">
              <Button variant="outline" onClick={resetImport}>התחל מחדש</Button>
              <Button onClick={() => setStep('review')}>
                המשך לסקירה
                <ArrowRight className="h-4 w-4 mr-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Review Step */}
      {step === 'review' && (
        <Card>
          <CardHeader>
            <CardTitle>סקירה לפני ייבוא</CardTitle>
            <CardDescription>
              בדוק את הנתונים לפני הייבוא ({parsedData.length} רשומות)
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="rounded-lg border overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    {Object.entries(columnMapping)
                      .filter(([_, target]) => target && target !== 'skip')
                      .map(([source, target]) => (
                        <TableHead key={source} className="text-right whitespace-nowrap">
                          {targetFields.find(f => f.key === target)?.label || target}
                        </TableHead>
                      ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {parsedData.slice(0, 10).map((row, i) => (
                    <TableRow key={i}>
                      {Object.entries(columnMapping)
                        .filter(([_, target]) => target && target !== 'skip')
                        .map(([source]) => (
                          <TableCell key={source} className="text-sm">
                            {row[source] || '-'}
                          </TableCell>
                        ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            {parsedData.length > 10 && (
              <p className="text-sm text-muted-foreground text-center">
                מציג 10 שורות ראשונות מתוך {parsedData.length}
              </p>
            )}
            
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setStep('mapping')}>חזרה למיפוי</Button>
              <Button onClick={handleImport} disabled={isImporting}>
                {isImporting ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    מייבא...
                  </>
                ) : (
                  <>
                    <Check className="h-4 w-4 mr-2" />
                    ייבא {parsedData.length} רשומות
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Complete Step */}
      {step === 'complete' && importResult && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Check className="h-6 w-6 text-green-500" />
              הייבוא הושלם
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <p className="text-3xl font-bold text-green-600">{importResult.created}</p>
                <p className="text-sm text-green-700">נוצרו בהצלחה</p>
              </div>
              <div className="text-center p-4 bg-amber-50 rounded-lg">
                <p className="text-3xl font-bold text-amber-600">{importResult.skipped}</p>
                <p className="text-sm text-amber-700">דולגו (כפילויות)</p>
              </div>
              <div className="text-center p-4 bg-red-50 rounded-lg">
                <p className="text-3xl font-bold text-red-600">{importResult.errors.length}</p>
                <p className="text-sm text-red-700">שגיאות</p>
              </div>
            </div>
            
            {importResult.errors.length > 0 && (
              <div className="bg-destructive/10 rounded-lg p-4">
                <p className="font-medium flex items-center gap-2 mb-2">
                  <AlertTriangle className="h-4 w-4" />
                  שגיאות בייבוא:
                </p>
                <ul className="text-sm space-y-1">
                  {importResult.errors.slice(0, 5).map((err, i) => (
                    <li key={i}>{err}</li>
                  ))}
                  {importResult.errors.length > 5 && (
                    <li>...ועוד {importResult.errors.length - 5} שגיאות</li>
                  )}
                </ul>
              </div>
            )}
            
            <Button onClick={resetImport}>ייבא קובץ נוסף</Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}