import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ShareAppDialog } from '@/components/ShareAppDialog';
import { MessageSquare, Shield, Database, Link2, ChevronDown, Users, Heart, FileText, Truck, ShoppingBag, Newspaper, Settings, Menu, Globe, Mail, Megaphone } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const adminLinks = [
  { to: "/admin/bulletin-board", label: "📌 לוח מודעות", icon: Megaphone },
  { to: "/admin/donors", label: "תורמים", icon: Users },
  { to: "/admin/volunteers", label: "מתנדבים", icon: Users },
  { to: "/admin/memory", label: "מסע הזיכרון", icon: Heart },
  { to: "/admin/moments", label: "רגעי אור", icon: Heart },
  { to: "/admin/testimonials", label: "מכתבי תודה", icon: FileText },
  { to: "/admin/newsletters", label: "ידיעונים", icon: Newspaper },
  { to: "/admin/documents", label: "מסמכי שקיפות", icon: FileText },
  { to: "/admin/ambulance", label: "יוסי אמבולנס", icon: Truck },
  { to: "/admin/in-kind-donations", label: "תרומות בעין", icon: Heart },
  { to: "/admin/store", label: "ניהול החנות", icon: ShoppingBag },
  { to: "/admin/palliative-news", label: "חדשות פליאטיביות", icon: Newspaper },
  { to: "/admin/pwa", label: "ניהול PWA", icon: Settings },
  { to: "/admin/recaptcha", label: "מעקב reCAPTCHA", icon: Shield },
  { to: "/admin/salesforce", label: "International Contacts", icon: Database },
  { to: "/admin/international-donors", label: "International Donors", icon: Globe },
  { to: "/admin/mail-merge", label: "דיוור המוני", icon: Mail },
  { to: "/admin/resend-domains", label: "Resend דומיינים", icon: Mail },
  { to: "/admin/international-donors#intro-letters", label: "מכתבי היכרות CRM", icon: FileText },
  { to: "/admin/donor-templates-he", label: "תבניות תורמים (עברית)", icon: FileText },
  { to: "/admin/volunteer-materials", label: "חומרים למתנדבים", icon: Users },
  { to: "/admin/marketing-materials", label: "חומרי שיווק", icon: Megaphone },
];

export function AdminNavigation() {
  const location = useLocation();
  const currentPage = adminLinks.find(link => location.pathname === link.to);

  return (
    <div className="flex gap-2 mt-2 flex-wrap items-center">
      <Button variant="default" size="sm" asChild className="bg-gradient-to-r from-primary to-purple-600 text-primary-foreground hover:from-primary/90 hover:to-purple-700 shadow-lg border-2 border-primary-foreground/20">
        <Link to="/staff/dashboard" className="flex items-center gap-2">
          <MessageSquare className="h-4 w-4" />
          <strong>דשבורד צוות</strong>
        </Link>
      </Button>
      
      <Button variant="default" size="sm" asChild className="bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 shadow-lg">
        <Link to="/admin/form-links" className="flex items-center gap-2">
          <Link2 className="h-4 w-4" />
          <strong>קישורים לטפסים</strong>
        </Link>
      </Button>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm" className="gap-2">
            <Menu className="h-4 w-4" />
            <span>כל הפונקציות</span>
            <ChevronDown className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-52 max-h-[70vh] overflow-y-auto">
          <div className="px-3 py-2 text-sm font-semibold text-white bg-gradient-to-r from-primary to-secondary rounded-t-md -mt-1 -mx-1 mb-1">
            ניהול האתר - כל הפונקציות
          </div>
          {adminLinks.map((link) => (
            <DropdownMenuItem key={link.to} asChild>
              <Link 
                to={link.to} 
                className={`flex items-center gap-2 w-full ${location.pathname === link.to ? 'bg-muted' : ''}`}
              >
                <link.icon className="h-4 w-4" />
                <span>{link.label}</span>
              </Link>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      <ShareAppDialog />
    </div>
  );
}
