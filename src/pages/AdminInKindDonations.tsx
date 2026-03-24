import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { Trash2, Eye, LogOut, Mail, Phone } from 'lucide-react';
import { format } from 'date-fns';
import { ShareAppDialog } from '@/components/ShareAppDialog';

interface InKindDonation {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  company_name: string | null;
  role: string | null;
  donation_types: string[];
  donation_description: string;
  quantity: number;
  frequency: string;
  service_areas: string[];
  allow_public_recognition: boolean | null;
  created_at: string;
  status: string;
}

export default function AdminInKindDonations() {
  const navigate = useNavigate();
  const [donations, setDonations] = useState<InKindDonation[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDonation, setSelectedDonation] = useState<InKindDonation | null>(null);

  useEffect(() => {
    checkAuth();
    fetchDonations();
  }, []);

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
      setDonations(data || []);
    } catch (error) {
      console.error('Error fetching donations:', error);
      toast.error('שגיאה בטעינת התרומות');
    } finally {
      setLoading(false);
    }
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

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">ניהול תרומות בעין</h1>
            <div className="flex gap-2 mt-2 flex-wrap">
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/moments"><strong>עבור לרגעים של אור</strong></a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/donors"><strong>עבור לתורמים</strong></a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/volunteers"><strong>עבור למתנדבים</strong></a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/memory"><strong>עבור למסע הזיכרון</strong></a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/testimonials"><strong>עבור למכתבי תודה</strong></a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/newsletters"><strong>עבור לידיעונים</strong></a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/documents"><strong>עבור למסמכי שקיפות</strong></a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/ambulance"><strong>עבור ליוסי אמבולנס</strong></a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/store"><strong>עבור לניהול החנות</strong></a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="/admin/pwa"><strong>עבור לניהול PWA</strong></a>
              </Button>
              <ShareAppDialog />
            </div>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="ml-2 h-4 w-4" />
            התנתק
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Donations List */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">תרומות שהתקבלו</h2>
            {loading ? (
              <div className="text-center py-8">טוען...</div>
            ) : donations.length === 0 ? (
              <Card>
                <CardContent className="text-center py-8 text-muted-foreground">
                  אין תרומות להצגה
                </CardContent>
              </Card>
            ) : (
              donations.map((donation) => (
                <Card 
                  key={donation.id}
                  className={selectedDonation?.id === donation.id ? 'border-primary' : ''}
                >
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1">
                        <h3 className="font-bold text-lg">{donation.first_name} {donation.last_name}</h3>
                        {donation.company_name && (
                          <p className="text-sm text-muted-foreground">{donation.company_name}</p>
                        )}
                        <div className="flex gap-2 mt-2 flex-wrap">
                          {donation.donation_types.slice(0, 2).map((type) => (
                            <Badge key={type} variant="secondary" className="text-xs">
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
                          {format(new Date(donation.created_at), 'dd/MM/yyyy HH:mm')}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedDonation(donation)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleDelete(donation.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>

          {/* Donation Details */}
          <div className="sticky top-8">
            {selectedDonation ? (
              <Card>
                <CardHeader>
                  <CardTitle>פרטי התרומה</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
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
                    <p className="text-muted-foreground">{selectedDonation.donation_description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold mb-1">כמות</h4>
                      <p>{selectedDonation.quantity}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">תדירות</h4>
                      <p>{selectedDonation.frequency}</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">אזורי פעילות</h4>
                    <div className="flex gap-2 flex-wrap">
                      {selectedDonation.service_areas.map((area) => (
                        <Badge key={area} variant="outline">
                          {area}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-1">הסכמה לפרסום</h4>
                    <Badge variant={selectedDonation.allow_public_recognition ? "default" : "secondary"}>
                      {selectedDonation.allow_public_recognition ? 'כן' : 'לא'}
                    </Badge>
                  </div>

                  <div className="pt-4 border-t">
                    <p className="text-xs text-muted-foreground">
                      נשלח ב: {format(new Date(selectedDonation.created_at), 'dd/MM/yyyy בשעה HH:mm')}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="text-center py-16 text-muted-foreground">
                  בחר תרומה לצפייה בפרטים
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
