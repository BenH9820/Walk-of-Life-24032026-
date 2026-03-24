import React from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import { Users, Upload, FileDown, History, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const navItems = [
  { to: '/contacts-manager', label: 'אנשי קשר', icon: Users, exact: true },
  { to: '/contacts-manager/donors', label: 'תורמים', icon: Users },
  { to: '/contacts-manager/import', label: 'ייבוא', icon: Upload },
  { to: '/contacts-manager/export', label: 'ייצוא', icon: FileDown },
  { to: '/contacts-manager/logs', label: 'לוגים', icon: History },
];

export default function ContactsManagerLayout() {
  const location = useLocation();
  
  return (
    <div className="container mx-auto px-4 py-6" dir="rtl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">מערכת ניהול אנשי קשר</h1>
          <p className="text-muted-foreground text-sm mt-1">
            ניהול, ייבוא וייצוא אנשי קשר ותורמים
          </p>
        </div>
        <Link to="/admin/international-donors">
          <Button variant="outline" size="sm">
            חזרה לניהול
          </Button>
        </Link>
      </div>
      
      <nav className="flex gap-2 mb-6 flex-wrap border-b pb-4">
        {navItems.map(({ to, label, icon: Icon, exact }) => {
          const isActive = exact 
            ? location.pathname === to 
            : location.pathname.startsWith(to);
          
          return (
            <Link key={to} to={to}>
              <Button
                variant={isActive ? "default" : "ghost"}
                size="sm"
                className={cn("gap-2", isActive && "bg-primary")}
              >
                <Icon className="h-4 w-4" />
                {label}
              </Button>
            </Link>
          );
        })}
      </nav>
      
      <Outlet />
    </div>
  );
}