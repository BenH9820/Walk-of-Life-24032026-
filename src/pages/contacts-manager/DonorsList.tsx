import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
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
import { Slider } from '@/components/ui/slider';
import { useToast } from '@/hooks/use-toast';
import { Search, Edit, Star, TrendingUp, Users, DollarSign } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { format } from 'date-fns';

type DonorWithContact = {
  id: string;
  contact_id: string;
  donor_status: string;
  giving_capacity_estimate: string;
  engagement_level: string;
  last_contact_date: string | null;
  preferred_channel: string | null;
  preferred_language: string | null;
  connection_strength: number;
  connection_source: string | null;
  areas_of_interest: string[] | null;
  notes_development: string | null;
  last_donation_date: string | null;
  lifetime_giving_amount: number;
  donor_score: number;
  created_at: string;
  master_contacts: {
    id: string;
    full_name: string;
    email_primary: string | null;
    phone_mobile: string | null;
    organization_name: string | null;
    country: string | null;
  };
};

const statusLabels: Record<string, string> = {
  prospect: 'פוטנציאלי',
  active: 'פעיל',
  lapsed: 'לא פעיל',
  major: 'תורם גדול',
  legacy: 'תורם מורשת',
  not_a_donor: 'לא תורם',
};

const statusColors: Record<string, string> = {
  prospect: 'bg-blue-500',
  active: 'bg-green-500',
  lapsed: 'bg-gray-500',
  major: 'bg-purple-500',
  legacy: 'bg-amber-500',
  not_a_donor: 'bg-red-500',
};

const capacityLabels: Record<string, string> = {
  low: 'נמוך',
  medium: 'בינוני',
  high: 'גבוה',
  major: 'גדול מאוד',
};

const engagementLabels: Record<string, string> = {
  low: 'נמוך',
  medium: 'בינוני',
  high: 'גבוה',
  champion: 'שגריר',
};

export default function DonorsList() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterCapacity, setFilterCapacity] = useState<string>('all');
  const [selectedDonor, setSelectedDonor] = useState<DonorWithContact | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  
  const [formData, setFormData] = useState({
    donor_status: 'prospect',
    giving_capacity_estimate: 'medium',
    engagement_level: 'low',
    last_contact_date: '',
    preferred_channel: '',
    preferred_language: 'he',
    connection_strength: 3,
    connection_source: '',
    areas_of_interest: [] as string[],
    notes_development: '',
  });

  const { data: donors, isLoading } = useQuery({
    queryKey: ['donor-profiles', search, filterStatus, filterCapacity],
    queryFn: async () => {
      let query = supabase
        .from('donor_profiles')
        .select(`
          *,
          master_contacts!inner(
            id,
            full_name,
            email_primary,
            phone_mobile,
            organization_name,
            country
          )
        `)
        .order('donor_score', { ascending: false });
      
      if (filterStatus !== 'all') {
        query = query.eq('donor_status', filterStatus as any);
      }
      if (filterCapacity !== 'all') {
        query = query.eq('giving_capacity_estimate', filterCapacity as any);
      }
      
      const { data, error } = await query.limit(100);
      if (error) throw error;
      
      // Filter by search on client side (for joined fields)
      let filtered = data as DonorWithContact[];
      if (search) {
        const searchLower = search.toLowerCase();
        filtered = filtered.filter(d => 
          d.master_contacts.full_name.toLowerCase().includes(searchLower) ||
          d.master_contacts.email_primary?.toLowerCase().includes(searchLower) ||
          d.master_contacts.organization_name?.toLowerCase().includes(searchLower)
        );
      }
      
      return filtered;
    },
  });

  const updateDonorMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<typeof formData> }) => {
      const { error } = await supabase.from('donor_profiles').update({
        ...data,
        last_contact_date: data.last_contact_date || null,
      } as any).eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['donor-profiles'] });
      toast({ title: 'פרופיל תורם עודכן בהצלחה' });
      setIsEditDialogOpen(false);
      setSelectedDonor(null);
    },
    onError: (error) => {
      toast({ title: 'שגיאה', description: error.message, variant: 'destructive' });
    },
  });

  const openEditDialog = (donor: DonorWithContact) => {
    setSelectedDonor(donor);
    setFormData({
      donor_status: donor.donor_status,
      giving_capacity_estimate: donor.giving_capacity_estimate,
      engagement_level: donor.engagement_level,
      last_contact_date: donor.last_contact_date || '',
      preferred_channel: donor.preferred_channel || '',
      preferred_language: donor.preferred_language || 'he',
      connection_strength: donor.connection_strength,
      connection_source: donor.connection_source || '',
      areas_of_interest: donor.areas_of_interest || [],
      notes_development: donor.notes_development || '',
    });
    setIsEditDialogOpen(true);
  };

  const getScoreColor = (score: number) => {
    if (score >= 15) return 'text-green-600 bg-green-50';
    if (score >= 10) return 'text-blue-600 bg-blue-50';
    if (score >= 5) return 'text-amber-600 bg-amber-50';
    return 'text-gray-600 bg-gray-50';
  };

  const stats = {
    total: donors?.length || 0,
    active: donors?.filter(d => d.donor_status === 'active' || d.donor_status === 'major')?.length || 0,
    avgScore: donors?.length ? Math.round(donors.reduce((sum, d) => sum + d.donor_score, 0) / donors.length) : 0,
    highPotential: donors?.filter(d => d.giving_capacity_estimate === 'high' || d.giving_capacity_estimate === 'major')?.length || 0,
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
                <p className="text-xs text-muted-foreground">סה״כ תורמים</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-2xl font-bold">{stats.active}</p>
                <p className="text-xs text-muted-foreground">פעילים</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 text-amber-500" />
              <div>
                <p className="text-2xl font-bold">{stats.avgScore}</p>
                <p className="text-xs text-muted-foreground">ציון ממוצע</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-purple-500" />
              <div>
                <p className="text-2xl font-bold">{stats.highPotential}</p>
                <p className="text-xs text-muted-foreground">פוטנציאל גבוה</p>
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
                  onChange={(e) => setSearch(e.target.value)}
                  className="pr-10"
                />
              </div>
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="סטטוס" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">הכל</SelectItem>
                {Object.entries(statusLabels).map(([value, label]) => (
                  <SelectItem key={value} value={value}>{label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterCapacity} onValueChange={setFilterCapacity}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="יכולת נתינה" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">הכל</SelectItem>
                {Object.entries(capacityLabels).map(([value, label]) => (
                  <SelectItem key={value} value={value}>{label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Donors Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-right">ציון</TableHead>
                <TableHead className="text-right">שם</TableHead>
                <TableHead className="text-right">ארגון</TableHead>
                <TableHead className="text-right">סטטוס</TableHead>
                <TableHead className="text-right">יכולת נתינה</TableHead>
                <TableHead className="text-right">מעורבות</TableHead>
                <TableHead className="text-right">חוזק קשר</TableHead>
                <TableHead className="text-right">פעולות</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <TableRow key={i}>
                    {Array.from({ length: 8 }).map((_, j) => (
                      <TableCell key={j}><Skeleton className="h-4 w-20" /></TableCell>
                    ))}
                  </TableRow>
                ))
              ) : donors?.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                    לא נמצאו תורמים. הוסף פרופיל תורם מרשימת אנשי הקשר.
                  </TableCell>
                </TableRow>
              ) : (
                donors?.map((donor) => (
                  <TableRow key={donor.id}>
                    <TableCell>
                      <Badge className={getScoreColor(donor.donor_score)}>
                        {donor.donor_score}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-medium">
                      {donor.master_contacts.full_name}
                    </TableCell>
                    <TableCell className="text-sm">
                      {donor.master_contacts.organization_name || '-'}
                    </TableCell>
                    <TableCell>
                      <Badge className={statusColors[donor.donor_status]}>
                        {statusLabels[donor.donor_status]}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {capacityLabels[donor.giving_capacity_estimate]}
                    </TableCell>
                    <TableCell>
                      {engagementLabels[donor.engagement_level]}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3 w-3 ${i < donor.connection_strength ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`}
                          />
                        ))}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => openEditDialog(donor)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={(open) => {
        if (!open) {
          setIsEditDialogOpen(false);
          setSelectedDonor(null);
        }
      }}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" dir="rtl">
          <DialogHeader>
            <DialogTitle>
              עריכת פרופיל תורם - {selectedDonor?.master_contacts.full_name}
            </DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-4">
            <div>
              <Label>סטטוס תורם</Label>
              <Select
                value={formData.donor_status}
                onValueChange={(value) => setFormData({ ...formData, donor_status: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(statusLabels).map(([value, label]) => (
                    <SelectItem key={value} value={value}>{label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>יכולת נתינה</Label>
              <Select
                value={formData.giving_capacity_estimate}
                onValueChange={(value) => setFormData({ ...formData, giving_capacity_estimate: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(capacityLabels).map(([value, label]) => (
                    <SelectItem key={value} value={value}>{label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>רמת מעורבות</Label>
              <Select
                value={formData.engagement_level}
                onValueChange={(value) => setFormData({ ...formData, engagement_level: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(engagementLabels).map(([value, label]) => (
                    <SelectItem key={value} value={value}>{label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>תאריך יצירת קשר אחרון</Label>
              <Input
                type="date"
                value={formData.last_contact_date}
                onChange={(e) => setFormData({ ...formData, last_contact_date: e.target.value })}
              />
            </div>
            <div className="col-span-2">
              <Label>חוזק הקשר (1-5)</Label>
              <div className="pt-2">
                <Slider
                  value={[formData.connection_strength]}
                  onValueChange={([value]) => setFormData({ ...formData, connection_strength: value })}
                  min={1}
                  max={5}
                  step={1}
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>חלש</span>
                  <span>חזק מאוד</span>
                </div>
              </div>
            </div>
            <div>
              <Label>ערוץ תקשורת מועדף</Label>
              <Select
                value={formData.preferred_channel || 'email'}
                onValueChange={(value) => setFormData({ ...formData, preferred_channel: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="email">אימייל</SelectItem>
                  <SelectItem value="phone">טלפון</SelectItem>
                  <SelectItem value="whatsapp">WhatsApp</SelectItem>
                  <SelectItem value="in-person">פגישה</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>מקור הקשר</Label>
              <Input
                value={formData.connection_source}
                onChange={(e) => setFormData({ ...formData, connection_source: e.target.value })}
                placeholder="למשל: חבר הנהלה, אירוע..."
              />
            </div>
            <div className="col-span-2">
              <Label>הערות לפיתוח קשר</Label>
              <Textarea
                value={formData.notes_development}
                onChange={(e) => setFormData({ ...formData, notes_development: e.target.value })}
                rows={3}
                placeholder="הערות פנימיות לגיוס..."
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setIsEditDialogOpen(false);
              setSelectedDonor(null);
            }}>
              ביטול
            </Button>
            <Button onClick={() => {
              if (selectedDonor) {
                updateDonorMutation.mutate({ id: selectedDonor.id, data: formData });
              }
            }}>
              עדכן
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}