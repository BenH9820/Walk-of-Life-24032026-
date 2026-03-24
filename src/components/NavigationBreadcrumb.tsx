import { useLocation, Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Home } from 'lucide-react';

export function NavigationBreadcrumb() {
  const location = useLocation();
  const { t, language } = useLanguage();
  const isRTL = language === 'he';
  
  // Don't show breadcrumb on home page
  if (location.pathname === '/') {
    return null;
  }

  // Map of route paths to their display names
  const routeNames: Record<string, string> = {
    'about': t.nav.about,
    'services': t.nav.services,
    'volunteers': t.nav.volunteers,
    'patient-info': t.nav.patientInfo,
    'palliative-care': t.nav.palliativeCare,
    'family-info': t.nav.familyInfo,
    'newsletter': t.nav.newsletter,
    'moments-of-light': t.nav.momentsOfLight,
    'memory-journey': t.nav.memoryJourney,
    'contact': t.nav.contact,
    'donate': t.nav.donate,
    'store': language === 'he' ? 'משעול הלב' : 'Store',
    'my-wish': t.nav.myWish,
    'staff-dashboard': language === 'he' ? 'לוח בקרה' : 'Dashboard',
    'admin': language === 'he' ? 'ניהול' : 'Admin',
  };

  // Split the pathname and filter empty strings
  const pathSegments = location.pathname.split('/').filter(segment => segment);
  
  // Build breadcrumb items
  const breadcrumbItems = pathSegments.map((segment, index) => {
    const path = '/' + pathSegments.slice(0, index + 1).join('/');
    const isLast = index === pathSegments.length - 1;
    const displayName = routeNames[segment] || segment;

    return { path, displayName, isLast };
  });

  return (
    <div className="container mx-auto px-4 py-3" dir={isRTL ? 'rtl' : 'ltr'}>
      <Breadcrumb>
        <BreadcrumbList className="text-sm">
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/" className="flex items-center gap-1.5 hover:text-primary transition-colors">
                <Home className="h-3.5 w-3.5" />
                <span>{language === 'he' ? 'בית' : language === 'ru' ? 'Главная' : 'Home'}</span>
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          
          {breadcrumbItems.map((item, index) => (
            <div key={item.path} className="flex items-center gap-1.5">
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                {item.isLast ? (
                  <BreadcrumbPage className="font-medium">
                    {item.displayName}
                  </BreadcrumbPage>
                ) : (
                  <BreadcrumbLink asChild>
                    <Link to={item.path} className="hover:text-primary transition-colors">
                      {item.displayName}
                    </Link>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </div>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
}
