import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Upload, FileSpreadsheet, CheckCircle, AlertCircle, X } from 'lucide-react';
import { toast } from 'sonner';
import * as XLSX from 'xlsx';

interface ColumnMapping {
  csvColumn: string;
  dbColumn: string;
  required?: boolean;
  aliases?: string[]; // Alternative column names to look for
}

interface CSVImportProps {
  title: string;
  description: string;
  expectedColumns: ColumnMapping[];
  onImport: (data: Record<string, any>[]) => Promise<{ success: number; failed: number; errors?: string[] }>;
  sampleData?: Record<string, string>[];
}

export function CSVImport({ title, description, expectedColumns, onImport, sampleData }: CSVImportProps) {
  const [file, setFile] = useState<File | null>(null);
  const [parsedData, setParsedData] = useState<Record<string, any>[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [importResult, setImportResult] = useState<{ success: number; failed: number; errors?: string[] } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const parseFile = async (file: File) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        const workbook = XLSX.read(data, { type: 'binary' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json<Record<string, any>>(worksheet, { defval: '' });
        
        // Find the row that contains actual column headers by looking for known email-related columns
        const emailAliases = ['email', 'Email', 'EMAIL', 'דוא״ל', 'מייל', 'דואר אלקטרוני'];
        
        // Map columns to expected format
        const mappedData = jsonData.map(row => {
          const mapped: Record<string, any> = {};
          expectedColumns.forEach(col => {
            // Build list of possible column names to check
            const possibleNames = [col.csvColumn, ...(col.aliases || [])];
            
            // Find the value by checking all possible column names
            let value = null;
            for (const name of possibleNames) {
              // Try exact match
              if (row[name] !== undefined && row[name] !== '') {
                value = row[name];
                break;
              }
              // Try case-insensitive match
              const found = Object.entries(row).find(([key]) => 
                key.toLowerCase().trim() === name.toLowerCase().trim()
              );
              if (found && found[1] !== '') {
                value = found[1];
                break;
              }
            }
            // Clean up the value - remove < > around emails
            if (typeof value === 'string') {
              value = value.trim().replace(/^<|>$/g, '');
            }
            mapped[col.dbColumn] = value ?? null;
          });
          return mapped;
        }).filter(row => {
          // Filter out rows that don't have any meaningful data
          const hasEmail = row.email && typeof row.email === 'string' && row.email.includes('@');
          const hasName = row.first_name || row.last_name || row.full_name;
          return hasEmail || hasName;
        });
        
        setParsedData(mappedData);
        toast.success(`נמצאו ${mappedData.length} רשומות תקינות בקובץ`);
      } catch (error) {
        console.error('Error parsing file:', error);
        toast.error('שגיאה בקריאת הקובץ');
      }
    };
    
    reader.readAsBinaryString(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setImportResult(null);
      parseFile(selectedFile);
    }
  };

  const handleImport = async () => {
    if (parsedData.length === 0) {
      toast.error('אין נתונים לייבוא');
      return;
    }

    setIsLoading(true);
    try {
      const result = await onImport(parsedData);
      setImportResult(result);
      
      if (result.success > 0) {
        toast.success(`יובאו ${result.success} רשומות בהצלחה`);
      }
      if (result.failed > 0) {
        toast.error(`${result.failed} רשומות נכשלו`);
      }
    } catch (error: any) {
      toast.error('שגיאה בייבוא: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setFile(null);
    setParsedData([]);
    setImportResult(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const downloadTemplate = () => {
    const headers = expectedColumns.map(col => col.csvColumn);
    const templateData = sampleData || [
      expectedColumns.reduce((acc, col) => ({ ...acc, [col.csvColumn]: col.required ? 'required' : 'optional' }), {})
    ];
    
    const ws = XLSX.utils.json_to_sheet(templateData, { header: headers });
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Template');
    XLSX.writeFile(wb, `${title.replace(/\s+/g, '_')}_template.xlsx`);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileSpreadsheet className="h-5 w-5" />
          {title}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Expected columns info */}
        <div className="bg-muted/50 rounded-lg p-4">
          <p className="text-sm font-medium mb-2">עמודות נדרשות:</p>
          <div className="flex flex-wrap gap-2">
            {expectedColumns.map((col, i) => (
              <span 
                key={i}
                className={`text-xs px-2 py-1 rounded ${col.required ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}
              >
                {col.csvColumn} {col.required && '*'}
              </span>
            ))}
          </div>
          <Button variant="link" size="sm" className="mt-2 p-0 h-auto" onClick={downloadTemplate}>
            הורד קובץ תבנית
          </Button>
        </div>

        {/* File input */}
        <div className="space-y-2">
          <Label htmlFor="csv-file">בחר קובץ CSV או Excel</Label>
          <div className="flex gap-2">
            <Input
              ref={fileInputRef}
              id="csv-file"
              type="file"
              accept=".csv,.xlsx,.xls"
              onChange={handleFileChange}
              className="flex-1"
            />
            {file && (
              <Button variant="ghost" size="icon" onClick={handleClear}>
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>

        {/* Preview */}
        {parsedData.length > 0 && (
          <div className="border rounded-lg p-4">
            <p className="text-sm font-medium mb-2">תצוגה מקדימה ({parsedData.length} רשומות):</p>
            <div className="max-h-48 overflow-auto text-xs">
              <table className="w-full">
                <thead className="bg-muted sticky top-0">
                  <tr>
                    {expectedColumns.slice(0, 4).map((col, i) => (
                      <th key={i} className="p-2 text-right">{col.csvColumn}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {parsedData.slice(0, 5).map((row, i) => (
                    <tr key={i} className="border-t">
                      {expectedColumns.slice(0, 4).map((col, j) => (
                        <td key={j} className="p-2 truncate max-w-32">{row[col.dbColumn] || '-'}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              {parsedData.length > 5 && (
                <p className="text-center text-muted-foreground mt-2">...ועוד {parsedData.length - 5} רשומות</p>
              )}
            </div>
          </div>
        )}

        {/* Import result */}
        {importResult && (
          <div className={`rounded-lg p-4 ${importResult.failed > 0 ? 'bg-destructive/10' : 'bg-green-500/10'}`}>
            <div className="flex items-center gap-2">
              {importResult.failed > 0 ? (
                <AlertCircle className="h-5 w-5 text-destructive" />
              ) : (
                <CheckCircle className="h-5 w-5 text-green-600" />
              )}
              <span>
                הצליחו: {importResult.success} | נכשלו: {importResult.failed}
              </span>
            </div>
            {importResult.errors && importResult.errors.length > 0 && (
              <ul className="mt-2 text-sm text-destructive">
                {importResult.errors.slice(0, 3).map((err, i) => (
                  <li key={i}>• {err}</li>
                ))}
                {importResult.errors.length > 3 && (
                  <li>...ועוד {importResult.errors.length - 3} שגיאות</li>
                )}
              </ul>
            )}
          </div>
        )}

        {/* Import button */}
        <Button 
          onClick={handleImport} 
          disabled={parsedData.length === 0 || isLoading}
          className="w-full"
        >
          <Upload className="ml-2 h-4 w-4" />
          {isLoading ? 'מייבא...' : `ייבא ${parsedData.length} רשומות`}
        </Button>
      </CardContent>
    </Card>
  );
}
