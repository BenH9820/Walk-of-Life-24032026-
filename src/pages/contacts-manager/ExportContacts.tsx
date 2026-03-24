import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Download, FileSpreadsheet, Users } from 'lucide-react';
import { toast } from 'sonner';

const CONTACT_FIELDS = [
  { key: 'full_name', label: 'שם מלא' },
  { key: 'first_name', label: 'שם פרטי' },
  { key: 'last_name', label: 'שם משפחה' },
  { key: 'email_primary', label: 'אימייל ראשי' },
  { key: 'email_secondary', label: 'אימייל משני' },
  { key: 'phone_mobile', label: 'טלפון נייד' },
  { key: 'phone_other', label: 'טלפון אחר' },
  { key: 'country', label: 'מדינה' },
  { key: 'city', label: 'עיר' },
  { key: 'organization_name', label: 'ארגון' },
  { key: 'job_title', label: 'תפקיד' },
  { key: 'relationship_type', label: 'סוג קשר' },
  { key: 'source_system', label: 'מקור' },
  { key: 'tags', label: 'תגיות' },
  { key: 'notes', label: 'הערות' },
  { key: 'consent_status', label: 'סטטוס הסכמה' },
  { key: 'linkedin_url', label: 'לינקדאין' },
];

const DONOR_FIELDS = [
  { key: 'donor_status', label: 'סטטוס תורם' },
  { key: 'giving_capacity_estimate', label: 'פוטנציאל תרומה' },
  { key: 'engagement_level', label: 'רמת מעורבות' },
  { key: 'donor_score', label: 'ציון תורם' },
  { key: 'connection_strength', label: 'חוזק קשר' },
  { key: 'preferred_channel', label: 'ערוץ מועדף' },
  { key: 'last_contact_date', label: 'תאריך קשר אחרון' },
  { key: 'areas_of_interest', label: 'תחומי עניין' },
];

export default function ExportContacts() {
  const [exportType, setExportType] = useState<'contacts' | 'donors'>('contacts');
  const [selectedFields, setSelectedFields] = useState<string[]>([
    'full_name', 'email_primary', 'phone_mobile', 'organization_name', 'relationship_type'
  ]);
  const [format, setFormat] = useState<'csv' | 'xlsx'>('csv');
  const [isExporting, setIsExporting] = useState(false);

  const { data: contactsCount } = useQuery({
    queryKey: ['contacts-count'],
    queryFn: async () => {
      const { count } = await supabase
        .from('master_contacts')
        .select('*', { count: 'exact', head: true })
        .eq('is_active', true);
      return count || 0;
    }
  });

  const { data: donorsCount } = useQuery({
    queryKey: ['donors-count'],
    queryFn: async () => {
      const { count } = await supabase
        .from('donor_profiles')
        .select('*', { count: 'exact', head: true });
      return count || 0;
    }
  });

  const fields = exportType === 'contacts' ? CONTACT_FIELDS : [...CONTACT_FIELDS, ...DONOR_FIELDS];

  const toggleField = (field: string) => {
    setSelectedFields(prev => 
      prev.includes(field) 
        ? prev.filter(f => f !== field)
        : [...prev, field]
    );
  };

  const selectAll = () => {
    setSelectedFields(fields.map(f => f.key));
  };

  const selectNone = () => {
    setSelectedFields([]);
  };

  const handleExport = async () => {
    if (selectedFields.length === 0) {
      toast.error('יש לבחור לפחות שדה אחד לייצוא');
      return;
    }

    setIsExporting(true);
    try {
      let data: any[] = [];

      if (exportType === 'contacts') {
        const { data: contacts, error } = await supabase
          .from('master_contacts')
          .select('*')
          .eq('is_active', true);
        
        if (error) throw error;
        data = contacts || [];
      } else {
        const { data: donors, error } = await supabase
          .from('donor_profiles')
          .select(`
            *,
            master_contacts (*)
          `);
        
        if (error) throw error;
        
        // Flatten the data
        data = (donors || []).map(d => ({
          ...d.master_contacts,
          ...d,
          master_contacts: undefined
        }));
      }

      // Filter to selected fields
      const exportData = data.map(row => {
        const filtered: Record<string, any> = {};
        selectedFields.forEach(field => {
          let value = row[field];
          if (Array.isArray(value)) {
            value = value.join(', ');
          }
          filtered[field] = value ?? '';
        });
        return filtered;
      });

      // Generate CSV
      const headers = selectedFields.map(f => {
        const fieldDef = fields.find(fd => fd.key === f);
        return fieldDef?.label || f;
      });

      const csvContent = [
        headers.join(','),
        ...exportData.map(row => 
          selectedFields.map(f => {
            const val = String(row[f] || '');
            // Escape quotes and wrap in quotes if contains comma
            if (val.includes(',') || val.includes('"')) {
              return `"${val.replace(/"/g, '""')}"`;
            }
            return val;
          }).join(',')
        )
      ].join('\n');

      // Add BOM for Hebrew support in Excel
      const BOM = '\uFEFF';
      const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = url;
      link.download = `${exportType === 'contacts' ? 'contacts' : 'donors'}_export_${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      // Log the sync
      await supabase.from('sync_logs').insert({
        sync_type: exportType === 'contacts' ? 'contacts_export' : 'donors_export',
        status: 'success',
        records_count: exportData.length
      });

      toast.success(`יוצאו ${exportData.length} רשומות בהצלחה`);
    } catch (error) {
      console.error('Export error:', error);
      toast.error('שגיאה בייצוא הנתונים');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card 
          className={`cursor-pointer transition-all ${exportType === 'contacts' ? 'ring-2 ring-primary' : ''}`}
          onClick={() => setExportType('contacts')}
        >
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              אנשי קשר
            </CardTitle>
            <CardDescription>{contactsCount} רשומות פעילות</CardDescription>
          </CardHeader>
        </Card>

        <Card 
          className={`cursor-pointer transition-all ${exportType === 'donors' ? 'ring-2 ring-primary' : ''}`}
          onClick={() => setExportType('donors')}
        >
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2">
              <FileSpreadsheet className="h-5 w-5" />
              תורמים
            </CardTitle>
            <CardDescription>{donorsCount} פרופילי תורמים</CardDescription>
          </CardHeader>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>בחירת שדות לייצוא</CardTitle>
          <CardDescription>
            <div className="flex gap-2 mt-2">
              <Button variant="outline" size="sm" onClick={selectAll}>בחר הכל</Button>
              <Button variant="outline" size="sm" onClick={selectNone}>נקה הכל</Button>
            </div>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {fields.map(field => (
              <div key={field.key} className="flex items-center space-x-2 space-x-reverse">
                <Checkbox
                  id={field.key}
                  checked={selectedFields.includes(field.key)}
                  onCheckedChange={() => toggleField(field.key)}
                />
                <Label htmlFor={field.key} className="text-sm cursor-pointer">
                  {field.label}
                </Label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>פורמט קובץ</CardTitle>
        </CardHeader>
        <CardContent>
          <Select value={format} onValueChange={(v: 'csv' | 'xlsx') => setFormat(v)}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="csv">CSV (מופרד בפסיקים)</SelectItem>
              <SelectItem value="xlsx">Excel (XLSX)</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button 
          onClick={handleExport} 
          disabled={isExporting || selectedFields.length === 0}
          size="lg"
        >
          <Download className="h-4 w-4 ml-2" />
          {isExporting ? 'מייצא...' : `ייצא ${exportType === 'contacts' ? 'אנשי קשר' : 'תורמים'}`}
        </Button>
      </div>
    </div>
  );
}
