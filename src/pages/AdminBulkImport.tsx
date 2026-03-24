import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import * as XLSX from 'xlsx';
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react';

interface ContactToImport {
  full_name: string;
  first_name?: string;
  last_name?: string;
  email_primary: string;
  organization_name?: string;
  job_title?: string;
  phone_mobile?: string;
  country?: string;
  city?: string;
  source_file_name: string;
  source_system: string;
  relationship_type: string;
  category: string;
}

interface FileConfig {
  path: string;
  label: string;
  sourceSystem: string;
  relationshipType: string;
  category: string;
  parser: (data: any[]) => ContactToImport[];
}

function cleanEmail(email: string | undefined | null): string {
  if (!email || typeof email !== 'string') return '';
  return email.trim().replace(/^<|>$/g, '').replace(/\s/g, '').toLowerCase();
}

function isValidEmail(email: string): boolean {
  return email.includes('@') && email.includes('.') && !email.includes('N/A') && email.length > 5;
}

// Generic parser for Hebrew contact files with email in any column
function parseHebrewContactFile(rows: any[], sourceFileName: string, category: string = 'master'): ContactToImport[] {
  return rows.map(row => {
    const values = Object.entries(row);
    let email = '';
    let firstName = '';
    let lastName = '';
    let fullName = '';
    let phone = '';
    let org = '';
    let jobTitle = '';

    // Try known column names first
    const emailCols = ['E-mail', 'מייל', 'כתובת מייל', 'כתובת דוא"ל', 'Email', 'email'];
    const firstNameCols = ['שם פרטי', 'First Name'];
    const lastNameCols = ['שם משפחה', 'שם משפחה 2', 'Last Name'];
    const fullNameCols = ['שם', 'name'];
    const phoneCols = ['סלולרי', 'טלפון', 'Phone', 'Cell phone'];
    const orgCols = ['רשות/ ארגון', 'חברה', 'COMPANY', 'organization'];
    const titleCols = ['תפקיד', 'מקצוע התנדבות', 'Title'];

    for (const [key, val] of values) {
      const v = String(val || '').trim();
      if (!v) continue;
      
      // Check email
      if (!email && (emailCols.some(c => key.includes(c)) || v.includes('@'))) {
        const cleaned = cleanEmail(v);
        if (isValidEmail(cleaned)) email = cleaned;
      }
      // Check names
      if (!firstName && firstNameCols.some(c => key.includes(c))) firstName = v;
      if (!lastName && lastNameCols.some(c => key.includes(c))) lastName = v;
      if (!fullName && fullNameCols.some(c => key === c)) fullName = v;
      if (!phone && phoneCols.some(c => key.includes(c))) phone = v;
      if (!org && orgCols.some(c => key.includes(c))) org = v;
      if (!jobTitle && titleCols.some(c => key.includes(c))) jobTitle = v;
    }

    // If no named columns found, try positional for simple 3-column files
    if (!email) {
      for (const [, val] of values) {
        const v = String(val || '').trim();
        const cleaned = cleanEmail(v);
        if (isValidEmail(cleaned)) { email = cleaned; break; }
      }
    }

    // Build full name
    if (!fullName) {
      fullName = `${firstName} ${lastName}`.trim();
    }
    if (!fullName) {
      // Try to find a non-email, non-phone text value as name
      for (const [, val] of values) {
        const v = String(val || '').trim();
        if (v && !v.includes('@') && !v.match(/^\d/) && v.length > 1 && v.length < 50) {
          fullName = v;
          break;
        }
      }
    }

    return {
      full_name: fullName,
      first_name: firstName || undefined,
      last_name: lastName || undefined,
      email_primary: email,
      organization_name: org || undefined,
      job_title: jobTitle || undefined,
      phone_mobile: phone || undefined,
      source_file_name: sourceFileName,
      source_system: 'excel_manual',
      relationship_type: 'other',
      category,
    };
  }).filter(c => c.full_name && isValidEmail(c.email_primary));
}

const FILE_CONFIGS: FileConfig[] = [
  {
    path: '/imports/jewish-donors.xlsx',
    label: 'Jewish Donors Directory',
    sourceSystem: 'excel_manual',
    relationshipType: 'donor',
    category: 'international',
    parser: (rows) => {
      return rows.map((row: any) => {
        const org = String(row['Organization Name'] || '').trim();
        const email = cleanEmail(row['Primary Email']);
        const country = String(row['Country'] || '').trim();
        const type = String(row['Type'] || '').trim();
        const phone = String(row['Phone'] || '').trim();
        const focusArea = String(row['Focus Area'] || '').trim();
        return {
          full_name: org,
          email_primary: email,
          organization_name: org,
          country,
          job_title: type,
          phone_mobile: phone || undefined,
          source_file_name: 'Jewish_Donors_Directory.xlsx',
          source_system: 'excel_manual',
          relationship_type: 'donor',
          category: 'international',
        };
      }).filter((c: ContactToImport) => c.full_name && isValidEmail(c.email_primary));
    },
  },
  {
    path: '/imports/potential-investors.xlsx',
    label: 'Potential Investors USA',
    sourceSystem: 'excel_manual',
    relationshipType: 'donor',
    category: 'international',
    parser: (rows) => {
      return rows.map((row: any) => {
        const firstName = String(row['First Name'] || '').trim();
        const lastName = String(row['Last Name'] || '').trim();
        const email = cleanEmail(row['eMail']);
        const company = String(row['Company Name'] || '').trim();
        const title = String(row['Title'] || '').trim();
        const phone = String(row['Phone Number'] || '').trim();
        const city = String(row['City'] || '').trim();
        const state = String(row['State'] || '').trim();
        const fullName = `${firstName} ${lastName}`.trim();
        return {
          full_name: fullName,
          first_name: firstName || undefined,
          last_name: lastName || undefined,
          email_primary: email,
          organization_name: company || undefined,
          job_title: title || undefined,
          phone_mobile: phone || undefined,
          country: 'USA',
          city: state ? `${city}, ${state}` : city || undefined,
          source_file_name: 'Potential_Investors_USA.xlsx',
          source_system: 'excel_manual',
          relationship_type: 'donor',
          category: 'international',
        };
      }).filter((c: ContactToImport) => c.full_name && isValidEmail(c.email_primary));
    },
  },
  {
    path: '/imports/christian-orgs.xlsx',
    label: 'Christian Organizations',
    sourceSystem: 'excel_manual',
    relationshipType: 'partner',
    category: 'christian',
    parser: (rows) => {
      // This file has a non-standard layout - extract emails from any column
      const contacts: ContactToImport[] = [];
      for (const row of rows) {
        const values = Object.values(row).map(v => String(v || '').trim());
        let email = '';
        let orgName = '';
        let leaderName = '';
        let phone = '';

        for (const v of values) {
          if (!email) {
            const cleaned = cleanEmail(v);
            if (isValidEmail(cleaned)) email = cleaned;
          }
          if (!phone && v.match(/^\+?\(?\d[\d\s\-\(\)]{6,}/)) phone = v;
        }

        // Try to find org name (longest non-email, non-phone text)
        const textValues = values.filter(v => v && !v.includes('@') && !v.match(/^\+?\(?\d[\d\s\-\(\)]{6,}/) && v.length > 3 && !v.startsWith('http') && !v.startsWith('www'));
        if (textValues.length > 0) {
          orgName = textValues[0];
          if (textValues.length > 1) leaderName = textValues[1];
        }

        if (email && orgName) {
          contacts.push({
            full_name: orgName,
            email_primary: email,
            organization_name: orgName,
            job_title: leaderName || undefined,
            phone_mobile: phone || undefined,
            source_file_name: 'Christian_Organizations.xlsx',
            source_system: 'excel_manual',
            relationship_type: 'partner',
            category: 'christian',
          });
        }
      }
      return contacts;
    },
  },
  {
    path: '/imports/mailing-list-2025.xlsx',
    label: 'רשימת תפוצה 2025',
    sourceSystem: 'excel_manual',
    relationshipType: 'other',
    category: 'master',
    parser: (rows) => parseHebrewContactFile(rows, 'רשימת_תפוצה_2025.xlsx'),
  },
];

export default function AdminBulkImport() {
  const [results, setResults] = useState<Record<string, { status: string; parsed: number; imported: number; skipped: number; error?: string }>>({});
  const [isRunning, setIsRunning] = useState(false);

  const processFile = async (config: FileConfig) => {
    try {
      setResults(prev => ({ ...prev, [config.label]: { status: 'loading', parsed: 0, imported: 0, skipped: 0 } }));
      
      const response = await fetch(config.path);
      const arrayBuffer = await response.arrayBuffer();
      const workbook = XLSX.read(arrayBuffer, { type: 'array' });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const jsonData = XLSX.utils.sheet_to_json<Record<string, any>>(sheet, { defval: '' });
      
      const contacts = config.parser(jsonData);
      
      if (contacts.length === 0) {
        setResults(prev => ({ ...prev, [config.label]: { status: 'done', parsed: jsonData.length, imported: 0, skipped: jsonData.length } }));
        return;
      }

      // Deduplicate within file
      const seenEmails = new Set<string>();
      const uniqueContacts = contacts.filter(c => {
        if (seenEmails.has(c.email_primary)) return false;
        seenEmails.add(c.email_primary);
        return true;
      });

      // Use edge function with service role to bypass RLS
      const contactsToInsert = uniqueContacts.map(c => ({
        full_name: c.full_name,
        first_name: c.first_name || null,
        last_name: c.last_name || null,
        email_primary: c.email_primary,
        organization_name: c.organization_name || null,
        job_title: c.job_title || null,
        phone_mobile: c.phone_mobile || null,
        country: c.country || null,
        city: c.city || null,
        source_file_name: c.source_file_name,
        source_system: c.source_system,
        relationship_type: c.relationship_type,
        category: c.category,
        is_active: true,
      }));

      // Send in batches of 200 to avoid payload size limits
      let totalImported = 0;
      let totalSkipped = 0;
      
      for (let i = 0; i < contactsToInsert.length; i += 200) {
        const batch = contactsToInsert.slice(i, i + 200);
        const { data: result, error } = await supabase.functions.invoke('bulk-import-contacts', {
          body: { contacts: batch },
        });

        if (error) {
          setResults(prev => ({ ...prev, [config.label]: { status: 'error', parsed: contacts.length, imported: totalImported, skipped: totalSkipped, error: error.message } }));
          return;
        }
        totalImported += result?.imported || 0;
        totalSkipped += result?.skipped || 0;
      }

      setResults(prev => ({ ...prev, [config.label]: { status: 'done', parsed: contacts.length, imported: totalImported, skipped: totalSkipped } }));
    } catch (err: any) {
      console.error('Process error:', err);
      setResults(prev => ({ ...prev, [config.label]: { status: 'error', parsed: 0, imported: 0, skipped: 0, error: err.message } }));
    }
  };

  const runAll = async () => {
    setIsRunning(true);
    for (const config of FILE_CONFIGS) {
      await processFile(config);
    }
    setIsRunning(false);
    toast.success('Import complete!');
  };

  return (
    <div className="container mx-auto p-6 max-w-3xl" dir="rtl">
      <h1 className="text-2xl font-bold mb-6">ייבוא קבצים לרשימת אנשי קשר</h1>
      <p className="text-muted-foreground mb-4">
        ייבוא 5 קבצי Excel לטבלת master_contacts. כפילויות לפי אימייל ידלגו אוטומטית.
      </p>

      <Button onClick={runAll} disabled={isRunning} className="mb-6 w-full" size="lg">
        {isRunning ? <><Loader2 className="ml-2 h-4 w-4 animate-spin" /> מייבא...</> : 'התחל ייבוא כל הקבצים'}
      </Button>

      <div className="space-y-3">
        {FILE_CONFIGS.map(config => {
          const result = results[config.label];
          return (
            <Card key={config.label}>
              <CardHeader className="py-3">
                <CardTitle className="text-base flex items-center gap-2">
                  {result?.status === 'done' && <CheckCircle className="h-4 w-4 text-green-600" />}
                  {result?.status === 'error' && <AlertCircle className="h-4 w-4 text-destructive" />}
                  {result?.status === 'loading' && <Loader2 className="h-4 w-4 animate-spin" />}
                  {config.label}
                </CardTitle>
              </CardHeader>
              {result && (
                <CardContent className="py-2 text-sm">
                  <p>נמצאו: {result.parsed} | יובאו: {result.imported} | דולגו (כפילויות): {result.skipped}</p>
                  {result.error && <p className="text-destructive mt-1">{result.error}</p>}
                </CardContent>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
