import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { toast } from '@/hooks/use-toast';
import { ArrowRight, Bell, Mail, Send, Copy, RefreshCw, Webhook } from 'lucide-react';
import { AdminNavigation } from '@/components/AdminNavigation';

interface NotificationSetting {
  id: string;
  setting_key: string;
  setting_value: string;
  is_active: boolean;
}

interface DonationNotification {
  id: string;
  donation_id: string;
  amount: number;
  currency: string;
  donor_name: string | null;
  campaign_name: string | null;
  source: string;
  notified_at: string | null;
  created_at: string;
}

export default function AdminDonationNotifications() {
  const navigate = useNavigate();
  const [settings, setSettings] = useState<NotificationSetting[]>([]);
  const [donations, setDonations] = useState<DonationNotification[]>([]);
  const [loading, setLoading] = useState(true);
  const [emailRecipients, setEmailRecipients] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [webhookSecret, setWebhookSecret] = useState('');
  const [testLoading, setTestLoading] = useState(false);

  useEffect(() => {
    checkAuth();
    loadSettings();
    loadDonations();
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      navigate('/admin/login');
      return;
    }
  };

  const loadSettings = async () => {
    try {
      const { data, error } = await supabase
        .from('donation_notification_settings')
        .select('*');

      if (error) throw error;

      setSettings(data || []);
      
      data?.forEach(setting => {
        switch (setting.setting_key) {
          case 'email_recipients':
            setEmailRecipients(setting.setting_value);
            break;
          case 'whatsapp_number':
            setWhatsappNumber(setting.setting_value);
            break;
          case 'notifications_enabled':
            setNotificationsEnabled(setting.setting_value === 'true' && setting.is_active);
            break;
          case 'webhook_secret':
            setWebhookSecret(setting.setting_value);
            break;
        }
      });
    } catch (error) {
      console.error('Error loading settings:', error);
      toast({ title: 'שגיאה בטעינת הגדרות', variant: 'destructive' });
    }
  };

  const loadDonations = async () => {
    try {
      const { data, error } = await supabase
        .from('donation_notifications')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) throw error;
      setDonations(data || []);
    } catch (error) {
      console.error('Error loading donations:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateSetting = async (key: string, value: string, isActive?: boolean) => {
    try {
      const updateData: any = { setting_value: value };
      if (isActive !== undefined) {
        updateData.is_active = isActive;
      }

      const { error } = await supabase
        .from('donation_notification_settings')
        .update(updateData)
        .eq('setting_key', key);

      if (error) throw error;
      
      toast({ title: 'ההגדרות נשמרו בהצלחה' });
      loadSettings();
    } catch (error) {
      console.error('Error updating setting:', error);
      toast({ title: 'שגיאה בשמירת ההגדרות', variant: 'destructive' });
    }
  };

  const copyWebhookUrl = () => {
    const webhookUrl = `https://psadeapcstjlyrmdshxw.supabase.co/functions/v1/donation-webhook`;
    navigator.clipboard.writeText(webhookUrl);
    toast({ title: 'כתובת ה-Webhook הועתקה' });
  };

  const copyWebhookSecret = () => {
    navigator.clipboard.writeText(webhookSecret);
    toast({ title: 'מפתח ה-Webhook הועתק' });
  };

  const sendTestNotification = async () => {
    setTestLoading(true);
    try {
      const response = await supabase.functions.invoke('donation-webhook', {
        headers: {
          'x-webhook-secret': webhookSecret,
        },
        body: {
          donation_id: `test-${Date.now()}`,
          amount: 100,
          currency: 'ILS',
          donor_name: 'תורם לדוגמה',
          campaign_name: 'בדיקת מערכת',
          message: 'זוהי הודעת בדיקה',
          source: 'test',
        },
      });

      if (response.error) throw response.error;
      
      toast({ title: 'הודעת בדיקה נשלחה בהצלחה!' });
      loadDonations();
    } catch (error) {
      console.error('Error sending test:', error);
      toast({ title: 'שגיאה בשליחת הודעת בדיקה', variant: 'destructive' });
    } finally {
      setTestLoading(false);
    }
  };

  const formatCurrency = (amount: number, currency: string) => {
    const symbol = currency === 'USD' ? '$' : '₪';
    return `${symbol}${amount.toLocaleString()}`;
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleString('he-IL', { timeZone: 'Asia/Jerusalem' });
  };

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      <AdminNavigation />
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" onClick={() => navigate('/admin/donors')}>
            <ArrowRight className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">התראות תרומות</h1>
            <p className="text-muted-foreground">ניהול התראות בזמן אמת על תרומות חדשות</p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 mb-8">
          {/* Webhook Setup Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Webhook className="h-5 w-5" />
                הגדרת Webhook
              </CardTitle>
              <CardDescription>
                חבר את JGive או Israel Gives לקבלת התראות אוטומטיות
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>כתובת Webhook</Label>
                <div className="flex gap-2 mt-1">
                  <Input 
                    value="https://psadeapcstjlyrmdshxw.supabase.co/functions/v1/donation-webhook"
                    readOnly
                    className="text-xs"
                  />
                  <Button variant="outline" size="icon" onClick={copyWebhookUrl}>
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div>
                <Label>מפתח אימות (Header: x-webhook-secret)</Label>
                <div className="flex gap-2 mt-1">
                  <Input 
                    value={webhookSecret}
                    readOnly
                    type="password"
                    className="text-xs"
                  />
                  <Button variant="outline" size="icon" onClick={copyWebhookSecret}>
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div className="p-3 bg-muted rounded-lg text-sm">
                <p className="font-medium mb-2">הוראות חיבור:</p>
                <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
                  <li>העתק את כתובת ה-Webhook ומפתח האימות</li>
                  <li>בממשק הניהול של JGive/Israel Gives, חפש "Webhooks" או "Integrations"</li>
                  <li>הוסף webhook חדש עם הכתובת והמפתח</li>
                  <li>או השתמש ב-Zapier לחיבור אוטומטי</li>
                </ol>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                הגדרות התראות
              </CardTitle>
              <CardDescription>
                הגדר לאן לשלוח התראות על תרומות חדשות
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>התראות מופעלות</Label>
                <Switch 
                  checked={notificationsEnabled}
                  onCheckedChange={(checked) => {
                    setNotificationsEnabled(checked);
                    updateSetting('notifications_enabled', checked ? 'true' : 'false', checked);
                  }}
                />
              </div>
              
              <div>
                <Label className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  כתובות אימייל (מופרדות בפסיק)
                </Label>
                <div className="flex gap-2 mt-1">
                  <Input 
                    value={emailRecipients}
                    onChange={(e) => setEmailRecipients(e.target.value)}
                    placeholder="office@wol.org.il, manager@wol.org.il"
                  />
                  <Button 
                    variant="outline" 
                    onClick={() => updateSetting('email_recipients', emailRecipients)}
                  >
                    שמור
                  </Button>
                </div>
              </div>

              <div>
                <Label>מספר WhatsApp להתראות</Label>
                <div className="flex gap-2 mt-1">
                  <Input 
                    value={whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                    placeholder="972515585368"
                  />
                  <Button 
                    variant="outline" 
                    onClick={() => updateSetting('whatsapp_number', whatsappNumber)}
                  >
                    שמור
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  * WhatsApp דורש חיבור דרך Zapier או Twilio
                </p>
              </div>

              <Button 
                onClick={sendTestNotification} 
                disabled={testLoading}
                className="w-full"
              >
                {testLoading ? (
                  <RefreshCw className="h-4 w-4 animate-spin ml-2" />
                ) : (
                  <Send className="h-4 w-4 ml-2" />
                )}
                שלח הודעת בדיקה
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Recent Donations Table */}
        <Card>
          <CardHeader>
            <CardTitle>תרומות אחרונות</CardTitle>
            <CardDescription>50 התרומות האחרונות שהתקבלו במערכת</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex justify-center py-8">
                <RefreshCw className="h-6 w-6 animate-spin" />
              </div>
            ) : donations.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <Bell className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>אין תרומות רשומות עדיין</p>
                <p className="text-sm">תרומות יופיעו כאן לאחר חיבור ה-Webhook</p>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>סכום</TableHead>
                    <TableHead>תורם/ת</TableHead>
                    <TableHead>קמפיין</TableHead>
                    <TableHead>מקור</TableHead>
                    <TableHead>תאריך</TableHead>
                    <TableHead>נשלחה התראה</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {donations.map((donation) => (
                    <TableRow key={donation.id}>
                      <TableCell className="font-medium">
                        {formatCurrency(donation.amount, donation.currency)}
                      </TableCell>
                      <TableCell>{donation.donor_name || 'אנונימי'}</TableCell>
                      <TableCell>{donation.campaign_name || '-'}</TableCell>
                      <TableCell>{donation.source}</TableCell>
                      <TableCell>{formatDate(donation.created_at)}</TableCell>
                      <TableCell>
                        {donation.notified_at ? (
                          <span className="text-green-600">✓</span>
                        ) : (
                          <span className="text-muted-foreground">-</span>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
