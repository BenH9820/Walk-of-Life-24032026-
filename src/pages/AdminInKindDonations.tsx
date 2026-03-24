import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { Trash2, Eye, LogOut, Mail, Phone, UserPlus, Package, TrendingUp, Users, Check, Clock, Archive, Filter } from 'lucide-react';
import { format } from 'date-fns';
import { ShareAppDialog } from '@/components/ShareAppDialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

interface InKindDonation {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  company_name: string | null;
  role: string | null;
  address: string | null;
  donation_types: string[];
  donation_description: string;
  quantity: number;
  unit_type: string;
  frequency: string;
  service_areas: string[];
  geographic_coverage: string[];
  languages: string[];
  preferred_days: string[];
  preferred_hours: string | null;
  coordination_method: string;
  limitations: string | null;
  estimated_value: number | null;
  allow_public_recognition: boolean | null;
  recognition_preference: string | null;
  newsletter_consent: boolean | null;
  short_notice: boolean | null;
  date_range_start: string | null;
  date_range_end: string | null;
  created_at: string;
  updated_at: string;
  status: string;
  admin_notes: string | null;
}

interface Statistics {
  total: number;
  pending: number;
  received: number;
  inUse: number;
  completed: number;
  totalEstimatedValue: number;
  returningDonors: number;
  byType: Record<string, number>;
}

const STATUS_OPTIONS = [
  { value: 'pending', label: 'ממתין', icon: Clock, color: 'bg-yellow-100 text-yellow-800' },
  { value: 'received', label: 'התקבל', icon: Check, color: 'bg-blue-100 text-blue-800' },
  { value: 'in_use', label: 'בשימוש', icon: Package, color: 'bg-green-100 text-green-800' },
  { value: 'completed', label: 'הושלם', icon: Archive, color: 'bg-gray-100 text-gray-800' },
];

export default function AdminInKindDonations() {
  const navigate = useNavigate();
  const [donations, setDonations] = useState<InKindDonation[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDonation, setSelectedDonation] = useState<InKindDonation | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [adminNotes, setAdminNotes] = useState('');
  const [statistics, setStatistics] = useState<Statistics>({
    total: 0,
    pending: 0,
    received: 0,
    inUse: 0,
    completed: 0,
    totalEstimatedValue: 0,
    returningDonors: 0,
    byType: {},
  });

  useEffect(() => {
    checkAuth();
    fetchDonations();
  }, []);

  useEffect(() => {
    if (selectedDonation) {
      setAdminNotes(selectedDonation.admin_notes || '');
    }
  }, [selectedDonation]);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      navigate('/admin/login');
      return;
    }
    
    const { data: roleData, error } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', user.id)
      .in('role', ['admin', 'staff'])
      .maybeSingle();
      
    if (error || !roleData) {
      toast.error('Access denied - Admin privileges required');
      navigate('/');
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/admin/login');
  };

  const fetchDonations = async () => {
    try {
      const { data, error } = await supabase
        .from('in_kind_donations')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      const donationsData = data || [];
      setDonations(donationsData);
      calculateStatistics(donationsData);
    } catch (error) {
      console.error('Error fetching donations:', error);
      toast.error('שגיאה בטעינת התרומות');
    } finally {
      setLoading(false);
    }
  };

  const calculateStatistics = (donationsData: InKindDonation[]) => {
    const stats: Statistics = {
      total: donationsData.length,
      pending: donationsData.filter(d => d.status === 'pending').length,
      received: donationsData.filter(d => d.status === 'received').length,
      inUse: donationsData.filter(d => d.status === 'in_use').length,
      completed: donationsData.filter(d => d.status === 'completed').length,
      totalEstimatedValue: donationsData.reduce((sum, d) => sum + (d.estimated_value || 0), 0),
      returningDonors: 0,
      byType: {},
    };

    // Count donation types
    donationsData.forEach(d => {
      d.donation_types.forEach(type => {
        stats.byType[type] = (stats.byType[type] || 0) + 1;
      });
    });

    // Count returning donors (same email appears more than once)
    const emailCounts: Record<string, number> = {};
    donationsData.forEach(d => {
      emailCounts[d.email] = (emailCounts[d.email] || 0) + 1;
    });
    stats.returningDonors = Object.values(emailCounts).filter(count => count > 1).length;

    setStatistics(stats);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('האם אתה בטוח שברצונך למחוק תרומה זו?')) return;

    try {
      const { error } = await supabase
        .from('in_kind_donations')
        .delete()
        .eq('id', id);

      if (error) throw error;
      toast.success('התרומה נמחקה בהצלחה');
      fetchDonations();
      if (selectedDonation?.id === id) {
        setSelectedDonation(null);
      }
    } catch (error) {
      console.error('Error deleting donation:', error);
      toast.error('שגיאה במחיקת התרומה');
    }
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('in_kind_donations')
        .update({ status: newStatus, updated_at: new Date().toISOString() })
        .eq('id', id);

      if (error) throw error;
      toast.success('הסטטוס עודכן בהצלחה');
      fetchDonations();
      if (selectedDonation?.id === id) {
        setSelectedDonation({ ...selectedDonation, status: newStatus });
      }
    } catch (error) {
      console.error('Error updating status:', error);
      toast.error('שגיאה בעדכון הסטטוס');
    }
  };

  const handleSaveNotes = async () => {
    if (!selectedDonation) return;

    try {
      const { error } = await supabase
        .from('in_kind_donations')
        .update({ admin_notes: adminNotes, updated_at: new Date().toISOString() })
        .eq('id', selectedDonation.id);

      if (error) throw error;
      toast.success('ההערות נשמרו בהצלחה');
      setSelectedDonation({ ...selectedDonation, admin_notes: adminNotes });
    } catch (error) {
      console.error('Error saving notes:', error);
      toast.error('שגיאה בשמירת ההערות');
    }
  };

  const handleAddToDonors = async (donation: InKindDonation) => {
    try {
      // Check if donor already exists
      const { data: existingDonor } = await supabase
        .from('donors')
        .select('id')
        .eq('email', donation.email)
        .maybeSingle();

      if (existingDonor) {
        toast.info('תורם זה כבר קיים במערכת התורמים');
        return;
      }

      // Add new donor
      const { error } = await supabase
        .from('donors')
        .insert({
          full_name: `${donation.first_name} ${donation.last_name}`,
          email: donation.email,
          mobile_phone: donation.phone,
          organization_name: donation.company_name,
          job_title: donation.role,
          street_address: donation.address,
          donation_type: 'in_kind',
          donation_amount: donation.estimated_value || 0,
          donation_date: donation.created_at.split('T')[0],
          consent_updates: donation.newsletter_consent || false,
          preferred_language: 'he',
          notes: `תרומה בעין: ${donation.donation_types.join(', ')}. ${donation.donation_description}`,
        });

      if (error) throw error;
      toast.success('התורם נוסף בהצלחה לרשימת התורמים');
    } catch (error) {
      console.error('Error adding donor:', error);
      toast.error('שגיאה בהוספת התורם');
    }
  };

  const filteredDonations = donations.filter(d => {
    const matchesStatus = statusFilter === 'all' || d.status === statusFilter;
    const matchesSearch = searchTerm === '' || 
      `${d.first_name} ${d.last_name}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (d.company_name && d.company_name.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesStatus && matchesSearch;
  });

  const getStatusBadge = (status: string) => {
    const statusOption = STATUS_OPTIONS.find(s => s.value === status);
    if (!statusOption) return <Badge>{status}</Badge>;
    return (
      <Badge className={statusOption.color}>
        {statusOption.label}
      </Badge>
    );
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">ניהול תרומות בעין</h1>
            <div className="flex gap-2 mt-2 flex-wrap">
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/donors"><strong>תורמים</strong></a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/volunteers"><strong>מתנדבים</strong></a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/ambulance"><strong>יוסי אמבולנס</strong></a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/store"><strong>חנות</strong></a>
              </Button>
              <ShareAppDialog />
            </div>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="ml-2 h-4 w-4" />
            התנתק
          </Button>
        </div>

        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="dashboard">סטטיסטיקות ודוחות</TabsTrigger>
            <TabsTrigger value="donations">ניהול תרומות</TabsTrigger>
          </TabsList>

          {/* Statistics Dashboard */}
          <TabsContent value="dashboard" className="space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <Package className="h-8 w-8 text-primary" />
                    <div>
                      <p className="text-2xl font-bold">{statistics.total}</p>
                      <p className="text-sm text-muted-foreground">סה"כ תרומות</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <Clock className="h-8 w-8 text-yellow-600" />
                    <div>
                      <p className="text-2xl font-bold">{statistics.pending}</p>
                      <p className="text-sm text-muted-foreground">ממתינות</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-8 w-8 text-green-600" />
                    <div>
                      <p className="text-2xl font-bold">₪{statistics.totalEstimatedValue.toLocaleString()}</p>
                      <p className="text-sm text-muted-foreground">ערך משוער</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <Users className="h-8 w-8 text-blue-600" />
                    <div>
                      <p className="text-2xl font-bold">{statistics.returningDonors}</p>
                      <p className="text-sm text-muted-foreground">תורמים חוזרים</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Status Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle>פילוח לפי סטטוס</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {STATUS_OPTIONS.map(status => {
                    const count = status.value === 'pending' ? statistics.pending :
                                  status.value === 'received' ? statistics.received :
                                  status.value === 'in_use' ? statistics.inUse :
                                  statistics.completed;
                    return (
                      <div key={status.value} className="text-center p-4 rounded-lg bg-muted/50">
                        <status.icon className="h-6 w-6 mx-auto mb-2 text-muted-foreground" />
                        <p className="text-xl font-bold">{count}</p>
                        <p className="text-sm text-muted-foreground">{status.label}</p>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Donation Types Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle>פילוח לפי סוג תרומה</CardTitle>
              </CardHeader>
              <CardContent>
                {Object.keys(statistics.byType).length === 0 ? (
                  <p className="text-muted-foreground text-center py-4">אין נתונים להצגה</p>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {Object.entries(statistics.byType)
                      .sort((a, b) => b[1] - a[1])
                      .map(([type, count]) => (
                        <div key={type} className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                          <span className="text-sm">{type}</span>
                          <Badge variant="secondary">{count}</Badge>
                        </div>
                      ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Donations Management */}
          <TabsContent value="donations">
            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="flex-1">
                <Input
                  placeholder="חיפוש לפי שם, אימייל או חברה..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full md:w-48">
                  <Filter className="h-4 w-4 ml-2" />
                  <SelectValue placeholder="סנן לפי סטטוס" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">כל הסטטוסים</SelectItem>
                  {STATUS_OPTIONS.map(status => (
                    <SelectItem key={status.value} value={status.value}>{status.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Donations List */}
              <div className="space-y-4">
                <h2 className="text-xl font-bold">תרומות ({filteredDonations.length})</h2>
                {loading ? (
                  <div className="text-center py-8">טוען...</div>
                ) : filteredDonations.length === 0 ? (
                  <Card>
                    <CardContent className="text-center py-8 text-muted-foreground">
                      אין תרומות להצגה
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-3 max-h-[600px] overflow-y-auto">
                    {filteredDonations.map((donation) => (
                      <Card 
                        key={donation.id}
                        className={`cursor-pointer transition-all hover:shadow-md ${selectedDonation?.id === donation.id ? 'border-primary ring-2 ring-primary/20' : ''}`}
                        onClick={() => setSelectedDonation(donation)}
                      >
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <h3 className="font-bold">{donation.first_name} {donation.last_name}</h3>
                                {getStatusBadge(donation.status)}
                              </div>
                              {donation.company_name && (
                                <p className="text-sm text-muted-foreground">{donation.company_name}</p>
                              )}
                              <div className="flex gap-1 mt-2 flex-wrap">
                                {donation.donation_types.slice(0, 2).map((type) => (
                                  <Badge key={type} variant="outline" className="text-xs">
                                    {type}
                                  </Badge>
                                ))}
                                {donation.donation_types.length > 2 && (
                                  <Badge variant="outline" className="text-xs">
                                    +{donation.donation_types.length - 2}
                                  </Badge>
                                )}
                              </div>
                              <p className="text-xs text-muted-foreground mt-2">
                                {format(new Date(donation.created_at), 'dd/MM/yyyy')}
                                {donation.estimated_value && ` • ₪${donation.estimated_value.toLocaleString()}`}
                              </p>
                            </div>
                            <div className="flex gap-1">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleAddToDonors(donation);
                                }}
                                title="הוסף לרשימת תורמים"
                              >
                                <UserPlus className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDelete(donation.id);
                                }}
                                className="text-destructive hover:text-destructive"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>

              {/* Donation Details */}
              <div className="sticky top-8">
                {selectedDonation ? (
                  <Card>
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle>פרטי התרומה</CardTitle>
                          <CardDescription>
                            נוצר: {format(new Date(selectedDonation.created_at), 'dd/MM/yyyy HH:mm')}
                          </CardDescription>
                        </div>
                        <Select 
                          value={selectedDonation.status} 
                          onValueChange={(value) => handleStatusChange(selectedDonation.id, value)}
                        >
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {STATUS_OPTIONS.map(status => (
                              <SelectItem key={status.value} value={status.value}>
                                {status.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4 max-h-[500px] overflow-y-auto">
                      <div>
                        <h4 className="font-semibold mb-1">נותן התרומה</h4>
                        <p className="text-lg font-bold">{selectedDonation.first_name} {selectedDonation.last_name}</p>
                        {selectedDonation.company_name && (
                          <p className="text-muted-foreground">{selectedDonation.company_name}</p>
                        )}
                        {selectedDonation.role && (
                          <p className="text-sm text-muted-foreground">{selectedDonation.role}</p>
                        )}
                      </div>

                      <div>
                        <h4 className="font-semibold mb-2">יצירת קשר</h4>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-sm">
                            <Mail className="h-4 w-4 text-muted-foreground" />
                            <a href={`mailto:${selectedDonation.email}`} className="text-primary hover:underline">
                              {selectedDonation.email}
                            </a>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Phone className="h-4 w-4 text-muted-foreground" />
                            <a href={`tel:${selectedDonation.phone}`} className="text-primary hover:underline">
                              {selectedDonation.phone}
                            </a>
                          </div>
                          {selectedDonation.address && (
                            <p className="text-sm text-muted-foreground">{selectedDonation.address}</p>
                          )}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-2">סוגי התרומה</h4>
                        <div className="flex gap-2 flex-wrap">
                          {selectedDonation.donation_types.map((type) => (
                            <Badge key={type} variant="secondary">
                              {type}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-1">תיאור</h4>
                        <p className="text-sm text-muted-foreground">{selectedDonation.donation_description}</p>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-semibold mb-1">כמות</h4>
                          <p>{selectedDonation.quantity} {selectedDonation.unit_type}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-1">תדירות</h4>
                          <p>{selectedDonation.frequency}</p>
                        </div>
                        {selectedDonation.estimated_value && (
                          <div>
                            <h4 className="font-semibold mb-1">ערך משוער</h4>
                            <p>₪{selectedDonation.estimated_value.toLocaleString()}</p>
                          </div>
                        )}
                      </div>

                      <div>
                        <h4 className="font-semibold mb-2">אזורי פעילות</h4>
                        <div className="flex gap-2 flex-wrap">
                          {selectedDonation.service_areas.map((area) => (
                            <Badge key={area} variant="outline" className="text-xs">
                              {area}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-2">זמינות</h4>
                        <p className="text-sm">ימים: {selectedDonation.preferred_days.join(', ')}</p>
                        {selectedDonation.preferred_hours && (
                          <p className="text-sm">שעות: {selectedDonation.preferred_hours}</p>
                        )}
                        <p className="text-sm">תיאום: {selectedDonation.coordination_method}</p>
                        {selectedDonation.short_notice && (
                          <Badge variant="secondary" className="mt-1">זמין בהתראה קצרה</Badge>
                        )}
                      </div>

                      {selectedDonation.limitations && (
                        <div>
                          <h4 className="font-semibold mb-1">מגבלות</h4>
                          <p className="text-sm text-muted-foreground">{selectedDonation.limitations}</p>
                        </div>
                      )}

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-semibold mb-1">הסכמה לפרסום</h4>
                          <Badge variant={selectedDonation.allow_public_recognition ? "default" : "secondary"}>
                            {selectedDonation.allow_public_recognition ? 'כן' : 'לא'}
                          </Badge>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-1">הסכמה לניוזלטר</h4>
                          <Badge variant={selectedDonation.newsletter_consent ? "default" : "secondary"}>
                            {selectedDonation.newsletter_consent ? 'כן' : 'לא'}
                          </Badge>
                        </div>
                      </div>

                      {/* Admin Notes Section */}
                      <div className="pt-4 border-t">
                        <Label htmlFor="admin-notes" className="font-semibold">הערות מנהל</Label>
                        <Textarea
                          id="admin-notes"
                          value={adminNotes}
                          onChange={(e) => setAdminNotes(e.target.value)}
                          placeholder="הוסף הערות פנימיות..."
                          className="mt-2"
                          rows={3}
                        />
                        <Button 
                          size="sm" 
                          className="mt-2"
                          onClick={handleSaveNotes}
                        >
                          שמור הערות
                        </Button>
                      </div>

                      {/* Action Buttons */}
                      <div className="pt-4 border-t flex gap-2">
                        <Button 
                          onClick={() => handleAddToDonors(selectedDonation)}
                          className="flex-1"
                        >
                          <UserPlus className="h-4 w-4 ml-2" />
                          הוסף לתורמים
                        </Button>
                        <Button 
                          variant="destructive"
                          onClick={() => handleDelete(selectedDonation.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ) : (
                  <Card>
                    <CardContent className="text-center py-16 text-muted-foreground">
                      <Eye className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      בחר תרומה לצפייה בפרטים
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
