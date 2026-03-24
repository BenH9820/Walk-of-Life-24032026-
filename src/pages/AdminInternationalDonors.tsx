import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { AdminNavigation } from "@/components/AdminNavigation";
import { IntroLettersSection } from "@/components/admin/IntroLettersSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Search, 
  Globe, 
  Mail, 
  Phone, 
  ExternalLink, 
  Star,
  Building2,
  Filter,
  Eye,
  RefreshCw,
  FileText,
  Copy,
  Check
} from "lucide-react";

type Donor = {
  id: string;
  organization_name: string;
  country: string;
  type: string;
  primary_email: string | null;
  secondary_email: string | null;
  phone: string | null;
  website: string | null;
  focus_area: string | null;
  alignment_score: number | null;
  tier: string | null;
  notes: string | null;
  contact_status: string | null;
  last_contacted_at: string | null;
  created_at: string;
  updated_at: string;
};

const tierColors: Record<string, string> = {
  "Tier 1": "bg-green-500 text-white",
  "Tier 2": "bg-blue-500 text-white",
  "Tier 3": "bg-gray-500 text-white",
  "Network": "bg-purple-500 text-white",
  "Partnership": "bg-orange-500 text-white",
};

const countryFlags: Record<string, string> = {
  "USA": "🇺🇸",
  "Canada": "🇨🇦",
  "Australia": "🇦🇺",
  "UK": "🇬🇧",
};

const statusColors: Record<string, string> = {
  "not_contacted": "bg-gray-200 text-gray-700",
  "contacted": "bg-blue-200 text-blue-700",
  "in_progress": "bg-yellow-200 text-yellow-700",
  "responded": "bg-green-200 text-green-700",
  "declined": "bg-red-200 text-red-700",
};

const statusLabels: Record<string, string> = {
  "not_contacted": "לא נוצר קשר",
  "contacted": "נוצר קשר",
  "in_progress": "בתהליך",
  "responded": "התקבלה תגובה",
  "declined": "נדחה",
};

export default function AdminInternationalDonors() {
  const [searchQuery, setSearchQuery] = useState("");
  const [countryFilter, setCountryFilter] = useState<string>("all");
  const [tierFilter, setTierFilter] = useState<string>("all");
  const [selectedDonor, setSelectedDonor] = useState<Donor | null>(null);

  const { data: donors, isLoading, refetch } = useQuery({
    queryKey: ["international-donors"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("international_donors")
        .select("*")
        .order("alignment_score", { ascending: false });

      if (error) throw error;
      return data as Donor[];
    },
  });

  const updateContactStatus = async (donorId: string, status: string) => {
    const { error } = await supabase
      .from("international_donors")
      .update({ 
        contact_status: status,
        last_contacted_at: status !== "not_contacted" ? new Date().toISOString() : null
      })
      .eq("id", donorId);

    if (error) {
      toast.error("שגיאה בעדכון סטטוס");
    } else {
      toast.success("סטטוס עודכן בהצלחה");
      refetch();
    }
  };

  const filteredDonors = donors?.filter((donor) => {
    const matchesSearch = 
      donor.organization_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      donor.focus_area?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      donor.primary_email?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCountry = countryFilter === "all" || donor.country === countryFilter;
    const matchesTier = tierFilter === "all" || donor.tier === tierFilter;

    return matchesSearch && matchesCountry && matchesTier;
  });

  const stats = {
    total: donors?.length || 0,
    tier1: donors?.filter(d => d.tier === "Tier 1").length || 0,
    tier2: donors?.filter(d => d.tier === "Tier 2").length || 0,
    networks: donors?.filter(d => d.tier === "Network").length || 0,
    contacted: donors?.filter(d => d.contact_status !== "not_contacted").length || 0,
  };

  const countries = [...new Set(donors?.map(d => d.country) || [])];
  const tiers = [...new Set(donors?.map(d => d.tier).filter(Boolean) || [])];

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      <AdminNavigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            תורמים בינלאומיים פוטנציאליים
          </h1>
          <p className="text-muted-foreground">
            רשימת ארגונים פילנתרופיים יהודיים לגיוס משאבים
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-primary">{stats.total}</div>
              <div className="text-sm text-muted-foreground">סה"כ ארגונים</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-600">{stats.tier1}</div>
              <div className="text-sm text-muted-foreground">Tier 1</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">{stats.tier2}</div>
              <div className="text-sm text-muted-foreground">Tier 2</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-purple-600">{stats.networks}</div>
              <div className="text-sm text-muted-foreground">רשתות</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-orange-600">{stats.contacted}</div>
              <div className="text-sm text-muted-foreground">נוצר קשר</div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex flex-wrap gap-4 items-center">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="חיפוש לפי שם, תחום או אימייל..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pr-10"
                />
              </div>
              
              <Select value={countryFilter} onValueChange={setCountryFilter}>
                <SelectTrigger className="w-[150px]">
                  <Globe className="h-4 w-4 ml-2" />
                  <SelectValue placeholder="מדינה" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">כל המדינות</SelectItem>
                  {countries.map(country => (
                    <SelectItem key={country} value={country}>
                      {countryFlags[country]} {country}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={tierFilter} onValueChange={setTierFilter}>
                <SelectTrigger className="w-[150px]">
                  <Filter className="h-4 w-4 ml-2" />
                  <SelectValue placeholder="דירוג" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">כל הדירוגים</SelectItem>
                  {tiers.map(tier => (
                    <SelectItem key={tier} value={tier!}>
                      {tier}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Button variant="outline" onClick={() => refetch()}>
                <RefreshCw className="h-4 w-4 ml-2" />
                רענון
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Donors Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              ארגונים ({filteredDonors?.length || 0})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="text-center py-8">טוען...</div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-right">ארגון</TableHead>
                      <TableHead className="text-right">מדינה</TableHead>
                      <TableHead className="text-right">סוג</TableHead>
                      <TableHead className="text-right">תחום מיקוד</TableHead>
                      <TableHead className="text-center">התאמה</TableHead>
                      <TableHead className="text-center">דירוג</TableHead>
                      <TableHead className="text-center">סטטוס</TableHead>
                      <TableHead className="text-center">פעולות</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredDonors?.map((donor) => (
                      <TableRow key={donor.id}>
                        <TableCell>
                          <div className="font-medium">{donor.organization_name}</div>
                          {donor.primary_email && (
                            <div className="text-sm text-muted-foreground flex items-center gap-1">
                              <Mail className="h-3 w-3" />
                              {donor.primary_email}
                            </div>
                          )}
                        </TableCell>
                        <TableCell>
                          <span className="text-lg">{countryFlags[donor.country]}</span>
                          <span className="mr-1 text-sm">{donor.country}</span>
                        </TableCell>
                        <TableCell className="text-sm">{donor.type}</TableCell>
                        <TableCell className="text-sm max-w-[200px] truncate">
                          {donor.focus_area}
                        </TableCell>
                        <TableCell className="text-center">
                          <div className="flex items-center justify-center gap-1">
                            <Star className={`h-4 w-4 ${(donor.alignment_score || 0) >= 8 ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`} />
                            <span className="font-medium">{donor.alignment_score}/10</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-center">
                          {donor.tier && (
                            <Badge className={tierColors[donor.tier] || "bg-gray-500"}>
                              {donor.tier}
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-center">
                          <Select
                            value={donor.contact_status || "not_contacted"}
                            onValueChange={(value) => updateContactStatus(donor.id, value)}
                          >
                            <SelectTrigger className="w-[130px]">
                              <Badge className={statusColors[donor.contact_status || "not_contacted"]}>
                                {statusLabels[donor.contact_status || "not_contacted"]}
                              </Badge>
                            </SelectTrigger>
                            <SelectContent>
                              {Object.entries(statusLabels).map(([value, label]) => (
                                <SelectItem key={value} value={value}>
                                  {label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell className="text-center">
                          <div className="flex items-center justify-center gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => setSelectedDonor(donor)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            {donor.website && (
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => window.open(`https://${donor.website}`, '_blank')}
                              >
                                <ExternalLink className="h-4 w-4" />
                              </Button>
                            )}
                            {donor.primary_email && (
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => window.open(`mailto:${donor.primary_email}`, '_blank')}
                              >
                                <Mail className="h-4 w-4" />
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Intro Letters to Donors */}
        <IntroLettersSection />
      </main>
      <Dialog open={!!selectedDonor} onOpenChange={() => setSelectedDonor(null)}>
        <DialogContent className="max-w-2xl" dir="rtl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {selectedDonor && countryFlags[selectedDonor.country]}
              {selectedDonor?.organization_name}
            </DialogTitle>
          </DialogHeader>
          
          {selectedDonor && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">מדינה</label>
                  <p>{selectedDonor.country}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">סוג</label>
                  <p>{selectedDonor.type}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">תחום מיקוד</label>
                  <p>{selectedDonor.focus_area || "-"}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">ציון התאמה</label>
                  <p className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                    {selectedDonor.alignment_score}/10
                  </p>
                </div>
              </div>

              <div className="border-t pt-4">
                <h4 className="font-medium mb-2">פרטי קשר</h4>
                <div className="space-y-2">
                  {selectedDonor.primary_email && (
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <a href={`mailto:${selectedDonor.primary_email}`} className="text-primary hover:underline">
                        {selectedDonor.primary_email}
                      </a>
                    </div>
                  )}
                  {selectedDonor.secondary_email && (
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <a href={`mailto:${selectedDonor.secondary_email}`} className="text-primary hover:underline">
                        {selectedDonor.secondary_email}
                      </a>
                    </div>
                  )}
                  {selectedDonor.phone && (
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <a href={`tel:${selectedDonor.phone}`} className="text-primary hover:underline">
                        {selectedDonor.phone}
                      </a>
                    </div>
                  )}
                  {selectedDonor.website && (
                    <div className="flex items-center gap-2">
                      <ExternalLink className="h-4 w-4 text-muted-foreground" />
                      <a href={`https://${selectedDonor.website}`} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                        {selectedDonor.website}
                      </a>
                    </div>
                  )}
                </div>
              </div>

              {selectedDonor.notes && (
                <div className="border-t pt-4">
                  <h4 className="font-medium mb-2">הערות</h4>
                  <p className="text-sm text-muted-foreground bg-muted p-3 rounded-md">
                    {selectedDonor.notes}
                  </p>
                </div>
              )}

              <div className="flex items-center gap-2 pt-4">
                {selectedDonor.tier && (
                  <Badge className={tierColors[selectedDonor.tier]}>
                    {selectedDonor.tier}
                  </Badge>
                )}
                <Badge className={statusColors[selectedDonor.contact_status || "not_contacted"]}>
                  {statusLabels[selectedDonor.contact_status || "not_contacted"]}
                </Badge>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
