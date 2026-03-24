import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ShareAppDialog } from '@/components/ShareAppDialog';
import { MessageSquare } from 'lucide-react';

export function AdminNavigation() {
  return (
    <div className="flex gap-2 mt-2 flex-wrap">
      <Button variant="default" size="sm" asChild className="bg-gradient-to-r from-primary to-purple-600 text-primary-foreground hover:from-primary/90 hover:to-purple-700 shadow-lg border-2 border-primary-foreground/20">
        <Link to="/staff/dashboard" className="flex items-center gap-2">
          <MessageSquare className="h-4 w-4" />
          <strong>דשבורד צוות - שיחות דניאלה</strong>
        </Link>
      </Button>
      <Button variant="ghost" size="sm" asChild>
        <Link to="/admin/donors"><strong>עבור לתורמים</strong></Link>
      </Button>
      <Button variant="ghost" size="sm" asChild>
        <Link to="/admin/volunteers"><strong>עבור למתנדבים</strong></Link>
      </Button>
      <Button variant="ghost" size="sm" asChild>
        <Link to="/admin/memory"><strong>עבור למסע הזיכרון</strong></Link>
      </Button>
      <Button variant="ghost" size="sm" asChild>
        <Link to="/admin/moments"><strong>עבור לרגעי אור</strong></Link>
      </Button>
      <Button variant="ghost" size="sm" asChild>
        <Link to="/admin/testimonials"><strong>עבור למכתבי תודה</strong></Link>
      </Button>
      <Button variant="ghost" size="sm" asChild>
        <Link to="/admin/newsletters"><strong>עבור לידיעונים</strong></Link>
      </Button>
      <Button variant="ghost" size="sm" asChild>
        <Link to="/admin/documents"><strong>עבור למסמכי שקיפות</strong></Link>
      </Button>
      <Button variant="ghost" size="sm" asChild>
        <Link to="/admin/ambulance"><strong>עבור ליוסי אמבולנס</strong></Link>
      </Button>
      <Button variant="ghost" size="sm" asChild>
        <Link to="/admin/in-kind-donations"><strong>עבור לתרומות בעין</strong></Link>
      </Button>
      <Button variant="ghost" size="sm" asChild>
        <Link to="/admin/store"><strong>עבור לניהול החנות</strong></Link>
      </Button>
      <Button variant="ghost" size="sm" asChild>
        <Link to="/admin/palliative-news"><strong>עבור לחדשות פליאטיביות</strong></Link>
      </Button>
      <Button variant="ghost" size="sm" asChild>
        <Link to="/admin/pwa"><strong>עבור לניהול PWA</strong></Link>
      </Button>
      <ShareAppDialog />
    </div>
  );
}
