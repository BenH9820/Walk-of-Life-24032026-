import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Search, Plus, Edit, Trash2, UserPlus, Users, Building2, Mail } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

type Contact = {
  id: string;
  first_name: string | null;
  last_name: string | null;
  full_name: string;
  email_primary: string | null;
  email_secondary: string | null;
  phone_mobile: string | null;
  phone_other: string | null;
  country: string | null;
  city: string | null;
  organization_name: string | null;
  job_title: string | null;
  relationship_type: string;
  source_system: string;
  category: string | null;
  linkedin_url: string | null;
  tags: string[];
  notes: string | null;
  consent_status: string;
  is_active: boolean;
  created_at: string;
  donor_profiles?: { id: string }[];
};

const categoryLabels: Record<string, string> = {
  master: 'ישראל',
  international: 'בינלאומי',
  christian: 'נוצרי',
  local_authorities: 'רשויות מקומיות',
  partner_organizations: 'עמותות לשיתוף פעולה',
  insurance_csr: 'חברות ביטוח CSR',
  pharma_csr: 'חברות תרופות CSR',
  volunteer_coordinators: 'רכזי התנדבות בעיריות',
  ambassador_1: 'שגריר 1',
  ambassador_2: 'שגריר 2',
  board_directors: 'וועד מנהל',
  advisory_board: 'וועד יועץ',
  association_members: 'חברי עמותה',
  volunteers_list: 'מתנדבים',
  donors_local: 'תורמים בארץ',
  donors_inkind: 'תורמים בעין',
  ben_list: 'רשימת בן',
  municipal_coordinators: 'רכזי עיריות',
  collaborations: 'שת"פ',
  suppliers: 'ספקים',
  miscellaneous: 'שונות',
  donors_international: 'תורמים חו"ל',
  newsletter_subscribers: 'נרשמו באתר (ניוזלטר)',
  external_relations: 'קשרי חוץ',
  patient_families: 'משפחות מטופלים',
  patients_contacts: 'מטופלים',
  wish_requesters: 'מבקשי חלומות',
  family_escorts: 'מלווי משפחות',
  avgol: 'Avgol',
  clalit: 'כללית',
};

const relationshipLabels: Record<string, string> = {
  family: 'משפחה',
  friend: 'חבר',
  donor: 'תורם',
  healthcare: 'רפואה',
  partner: 'שותף',
  volunteer: 'מתנדב',
  vendor: 'ספק',
  church: 'כנסייה',
  foundation: 'קרן',
  network: 'רשת',
  other: 'אחר',
};

const sourceLabels: Record<string, string> = {
  outlook: 'Outlook',
  google_contacts: 'Google Contacts',
  linkedin: 'LinkedIn',
  excel_manual: 'Excel',
  church_list: 'רשימת כנסיות',
  foundation_list: 'רשימת קרנות',
  salesforce: 'Salesforce',
  other: 'אחר',
};

const PAGE_SIZE = 50;

export default function ContactsList() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const [filterRelationship, setFilterRelationship] = useState<string>('all');
  const [filterSource, setFilterSource] = useState<string>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isNewDialogOpen, setIsNewDialogOpen] = useState(false);
  const [page, setPage] = useState(0);
  
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    full_name: '',
    email_primary: '',
    email_secondary: '',
    phone_mobile: '',
    phone_other: '',
    country: '',
    city: '',
    organization_name: '',
    job_title: '',
    relationship_type: 'other',
    source_system: 'other',
    linkedin_url: '',
    notes: '',
    consent_status: 'unknown',
  });

  // Get stats using database function (avoids 1000 row limit)
  const { data: statsData } = useQuery({
    queryKey: ['master-contacts-stats', search, filterRelationship, filterSource],
    queryFn: async () => {
      const { data, error } = await supabase.rpc('get_master_contacts_stats', {
        _search: search || null,
        _relationship_type: filterRelationship === 'all' ? null : filterRelationship,
        _source_system: filterSource === 'all' ? null : filterSource,
      });
      
      if (error) throw error;
      const result = data?.[0];
      return {
        total: Number(result?.total_count || 0),
        withEmail: Number(result?.with_email_count || 0),
        organizations: Number(result?.organizations_count || 0),
        donors: Number(result?.donors_count || 0),
      };
    },
  });

  const totalCount = statsData?.total || 0;

  const { data: contacts, isLoading } = useQuery({
    queryKey: ['master-contacts', search, filterRelationship, filterSource, filterCategory, page],
    queryFn: async () => {
      let query = supabase
        .from('master_contacts')
        .select('*, donor_profiles(id)')
        .eq('is_active', true)
        .order('created_at', { ascending: false })
        .range(page * PAGE_SIZE, (page + 1) * PAGE_SIZE - 1);
      
      if (search) {
        query = query.or(`full_name.ilike.%${search}%,email_primary.ilike.%${search}%,organization_name.ilike.%${search}%`);
      }
      if (filterRelationship !== 'all') {
        query = query.eq('relationship_type', filterRelationship as any);
      }
      if (filterSource !== 'all') {
        query = query.eq('source_system', filterSource as any);
      }
      if (filterCategory !== 'all') {
        query = query.eq('category', filterCategory as any);
      }
      
      const { data, error } = await query;
      if (error) throw error;
      return data as unknown as Contact[];
    },
  });

  const totalPages = Math.ceil((totalCount || 0) / PAGE_SIZE);

  const createContactMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const { error } = await supabase.from('master_contacts').insert([{
        ...data,
        full_name: data.full_name || `${data.first_name} ${data.last_name}`.trim(),
      }] as any);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['master-contacts'] });
      toast({ title: 'איש קשר נוסף בהצלחה' });
      setIsNewDialogOpen(false);
      resetForm();
    },
    onError: (error) => {
      toast({ title: 'שגיאה', description: error.message, variant: 'destructive' });
    },
  });

  const updateContactMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<typeof formData> }) => {
      const { error } = await supabase.from('master_contacts').update(data as any).eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['master-contacts'] });
      toast({ title: 'איש קשר עודכן בהצלחה' });
      setIsEditDialogOpen(false);
      setSelectedContact(null);
    },
    onError: (error) => {
      toast({ title: 'שגיאה', description: error.message, variant: 'destructive' });
    },
  });

  const deleteContactMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('master_contacts').update({ is_active: false }).eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['master-contacts'] });
      toast({ title: 'איש קשר הועבר לארכיון' });
    },
  });

  const createDonorProfileMutation = useMutation({
    mutationFn: async (contactId: string) => {
      const { error } = await supabase.from('donor_profiles').insert({
        contact_id: contactId,
        donor_status: 'prospect',
      });
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['master-contacts'] });
      toast({ title: 'פרופיל תורם נוצר בהצלחה' });
    },
    onError: (error) => {
      toast({ title: 'שגיאה', description: error.message, variant: 'destructive' });
    },
  });

  const resetForm = () => {
    setFormData({
      first_name: '',
      last_name: '',
      full_name: '',
      email_primary: '',
      email_secondary: '',
      phone_mobile: '',
      phone_other: '',
      country: '',
      city: '',
      organization_name: '',
      job_title: '',
      relationship_type: 'other',
      source_system: 'other',
      linkedin_url: '',
      notes: '',
      consent_status: 'unknown',
    });
  };

  const openEditDialog = (contact: Contact) => {
    setSelectedContact(contact);
    setFormData({
      first_name: contact.first_name || '',
      last_name: contact.last_name || '',
      full_name: contact.full_name,
      email_primary: contact.email_primary || '',
      email_secondary: contact.email_secondary || '',
      phone_mobile: contact.phone_mobile || '',
      phone_other: contact.phone_other || '',
      country: contact.country || '',
      city: contact.city || '',
      organization_name: contact.organization_name || '',
      job_title: contact.job_title || '',
      relationship_type: contact.relationship_type,
      source_system: contact.source_system,
      linkedin_url: contact.linkedin_url || '',
      notes: contact.notes || '',
      consent_status: contact.consent_status,
    });
    setIsEditDialogOpen(true);
  };

  const stats = {
    total: statsData?.total || 0,
    withEmail: statsData?.withEmail || 0,
    organizations: statsData?.organizations || 0,
    donors: statsData?.donors || 0,
  };

  // Reset page when filters change
  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(0);
  };
  
  const handleFilterRelationshipChange = (value: string) => {
    setFilterRelationship(value);
    setPage(0);
  };
  
  const handleFilterSourceChange = (value: string) => {
    setFilterSource(value);
    setPage(0);
  };

  const handleFilterCategoryChange = (value: string) => {
    setFilterCategory(value);
    setPage(0);
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              <div>
                <p className="text-2xl font-bold">{stats.total}</p>
                <p className="text-xs text-muted-foreground">סה״כ אנשי קשר</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <Mail className="h-5 w-5 text-blue-500" />
              <div>
                <p className="text-2xl font-bold">{stats.withEmail}</p>
                <p className="text-xs text-muted-foreground">עם אימייל</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-2xl font-bold">{stats.organizations}</p>
                <p className="text-xs text-muted-foreground">ארגונים</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <UserPlus className="h-5 w-5 text-purple-500" />
              <div>
                <p className="text-2xl font-bold">{stats.donors}</p>
                <p className="text-xs text-muted-foreground">תורמים</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-4">
          <div className="flex flex-wrap gap-4 items-end">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="חיפוש לפי שם, אימייל או ארגון..."
                  value={search}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="pr-10"
                />
              </div>
            </div>
            <Select value={filterRelationship} onValueChange={handleFilterRelationshipChange}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="סוג קשר" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">הכל</SelectItem>
                {Object.entries(relationshipLabels).map(([value, label]) => (
                  <SelectItem key={value} value={value}>{label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterSource} onValueChange={handleFilterSourceChange}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="מקור" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">הכל</SelectItem>
                {Object.entries(sourceLabels).map(([value, label]) => (
                  <SelectItem key={value} value={value}>{label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterCategory} onValueChange={handleFilterCategoryChange}>
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="קטגוריה" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">כל הקטגוריות</SelectItem>
                {Object.entries(categoryLabels).map(([value, label]) => (
                  <SelectItem key={value} value={value}>{label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button onClick={() => setIsNewDialogOpen(true)}>
              <Plus className="h-4 w-4 ml-2" />
              הוסף איש קשר
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Contacts Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-right">שם מלא</TableHead>
                <TableHead className="text-right">אימייל</TableHead>
                <TableHead className="text-right">ארגון</TableHead>
                <TableHead className="text-right">קטגוריה</TableHead>
                <TableHead className="text-right">סוג קשר</TableHead>
                <TableHead className="text-right">תורם</TableHead>
                <TableHead className="text-right">פעולות</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <TableRow key={i}>
                    <TableCell><Skeleton className="h-4 w-32" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-40" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-32" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-20" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-20" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-16" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                  </TableRow>
                ))
              ) : contacts?.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                    לא נמצאו אנשי קשר. הוסף אנשי קשר חדשים או ייבא מקובץ.
                  </TableCell>
                </TableRow>
              ) : (
                contacts?.map((contact) => (
                  <TableRow key={contact.id}>
                    <TableCell className="font-medium">{contact.full_name}</TableCell>
                    <TableCell className="text-sm">{contact.email_primary || '-'}</TableCell>
                    <TableCell className="text-sm">{contact.organization_name || '-'}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={
                        contact.category === 'local_authorities' ? 'border-emerald-500 text-emerald-700' :
                        contact.category === 'partner_organizations' ? 'border-purple-500 text-purple-700' :
                        contact.category === 'insurance_csr' ? 'border-teal-500 text-teal-700' :
                        contact.category === 'pharma_csr' ? 'border-rose-500 text-rose-700' :
                        contact.category === 'volunteer_coordinators' ? 'border-orange-500 text-orange-700' :
                        contact.category === 'international' ? 'border-blue-500 text-blue-700' :
                        contact.category === 'christian' ? 'border-amber-500 text-amber-700' :
                        contact.category === 'ambassador_1' || contact.category === 'ambassador_2' ? 'border-indigo-500 text-indigo-700' :
                        contact.category === 'board_directors' || contact.category === 'advisory_board' ? 'border-slate-500 text-slate-700' :
                        contact.category === 'association_members' ? 'border-violet-500 text-violet-700' :
                        contact.category === 'volunteers_list' ? 'border-lime-500 text-lime-700' :
                        contact.category === 'donors_local' || contact.category === 'donors_international' ? 'border-green-500 text-green-700' :
                        contact.category === 'donors_inkind' ? 'border-cyan-500 text-cyan-700' :
                        contact.category === 'ben_list' ? 'border-pink-500 text-pink-700' :
                        contact.category === 'municipal_coordinators' ? 'border-yellow-500 text-yellow-700' :
                        contact.category === 'collaborations' ? 'border-fuchsia-500 text-fuchsia-700' :
                        contact.category === 'suppliers' ? 'border-stone-500 text-stone-700' :
                        contact.category === 'newsletter_subscribers' ? 'border-sky-500 text-sky-700' :
                        contact.category === 'external_relations' ? 'border-red-500 text-red-700' :
                        contact.category === 'patient_families' || contact.category === 'family_escorts' ? 'border-amber-600 text-amber-800' :
                        contact.category === 'patients_contacts' ? 'border-rose-600 text-rose-800' :
                        contact.category === 'wish_requesters' ? 'border-violet-600 text-violet-800' :
                        contact.category === 'avgol' ? 'border-cyan-500 text-cyan-700' :
                        contact.category === 'clalit' ? 'border-blue-600 text-blue-800' :
                        ''
                      }>
                        {categoryLabels[contact.category || 'master'] || contact.category}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        {relationshipLabels[contact.relationship_type] || contact.relationship_type}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {contact.donor_profiles && contact.donor_profiles.length > 0 ? (
                        <Badge className="bg-purple-500">תורם</Badge>
                      ) : (
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => createDonorProfileMutation.mutate(contact.id)}
                        >
                          <UserPlus className="h-3 w-3" />
                        </Button>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => openEditDialog(contact)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => {
                            if (confirm('האם להעביר את איש הקשר לארכיון?')) {
                              deleteContactMutation.mutate(contact.id);
                            }
                          }}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
        
        {/* Pagination */}
        {totalPages > 1 && (
          <div className="p-4 border-t flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              מציג {page * PAGE_SIZE + 1}-{Math.min((page + 1) * PAGE_SIZE, totalCount || 0)} מתוך {totalCount} אנשי קשר
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage(p => Math.max(0, p - 1))}
                disabled={page === 0}
              >
                הקודם
              </Button>
              <div className="flex items-center gap-1 text-sm">
                עמוד {page + 1} מתוך {totalPages}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
                disabled={page >= totalPages - 1}
              >
                הבא
              </Button>
            </div>
          </div>
        )}
      </Card>


      {/* New/Edit Dialog */}
      <Dialog open={isNewDialogOpen || isEditDialogOpen} onOpenChange={(open) => {
        if (!open) {
          setIsNewDialogOpen(false);
          setIsEditDialogOpen(false);
          setSelectedContact(null);
          resetForm();
        }
      }}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" dir="rtl">
          <DialogHeader>
            <DialogTitle>{selectedContact ? 'עריכת איש קשר' : 'הוספת איש קשר חדש'}</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-4">
            <div>
              <Label>שם פרטי</Label>
              <Input
                value={formData.first_name}
                onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
              />
            </div>
            <div>
              <Label>שם משפחה</Label>
              <Input
                value={formData.last_name}
                onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
              />
            </div>
            <div className="col-span-2">
              <Label>שם מלא</Label>
              <Input
                value={formData.full_name}
                onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                placeholder="יושלם אוטומטית אם ריק"
              />
            </div>
            <div>
              <Label>אימייל ראשי</Label>
              <Input
                type="email"
                value={formData.email_primary}
                onChange={(e) => setFormData({ ...formData, email_primary: e.target.value })}
              />
            </div>
            <div>
              <Label>אימייל משני</Label>
              <Input
                type="email"
                value={formData.email_secondary}
                onChange={(e) => setFormData({ ...formData, email_secondary: e.target.value })}
              />
            </div>
            <div>
              <Label>טלפון נייד</Label>
              <Input
                value={formData.phone_mobile}
                onChange={(e) => setFormData({ ...formData, phone_mobile: e.target.value })}
              />
            </div>
            <div>
              <Label>טלפון נוסף</Label>
              <Input
                value={formData.phone_other}
                onChange={(e) => setFormData({ ...formData, phone_other: e.target.value })}
              />
            </div>
            <div>
              <Label>מדינה</Label>
              <Input
                value={formData.country}
                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
              />
            </div>
            <div>
              <Label>עיר</Label>
              <Input
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              />
            </div>
            <div>
              <Label>ארגון</Label>
              <Input
                value={formData.organization_name}
                onChange={(e) => setFormData({ ...formData, organization_name: e.target.value })}
              />
            </div>
            <div>
              <Label>תפקיד</Label>
              <Input
                value={formData.job_title}
                onChange={(e) => setFormData({ ...formData, job_title: e.target.value })}
              />
            </div>
            <div>
              <Label>סוג קשר</Label>
              <Select
                value={formData.relationship_type}
                onValueChange={(value) => setFormData({ ...formData, relationship_type: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(relationshipLabels).map(([value, label]) => (
                    <SelectItem key={value} value={value}>{label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>מקור</Label>
              <Select
                value={formData.source_system}
                onValueChange={(value) => setFormData({ ...formData, source_system: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(sourceLabels).map(([value, label]) => (
                    <SelectItem key={value} value={value}>{label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="col-span-2">
              <Label>LinkedIn URL</Label>
              <Input
                value={formData.linkedin_url}
                onChange={(e) => setFormData({ ...formData, linkedin_url: e.target.value })}
              />
            </div>
            <div className="col-span-2">
              <Label>הערות</Label>
              <Textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setIsNewDialogOpen(false);
              setIsEditDialogOpen(false);
              setSelectedContact(null);
              resetForm();
            }}>
              ביטול
            </Button>
            <Button onClick={() => {
              if (selectedContact) {
                updateContactMutation.mutate({ id: selectedContact.id, data: formData });
              } else {
                createContactMutation.mutate(formData);
              }
            }}>
              {selectedContact ? 'עדכן' : 'הוסף'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}