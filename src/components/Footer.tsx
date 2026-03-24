import { useLanguage } from '@/contexts/LanguageContext';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import instagramIcon from '@/assets/social/instagram.jpg';
import facebookIcon from '@/assets/social/facebook.png';
import linkedinIcon from '@/assets/social/linkedin.png';

export function Footer() {
  const { language } = useLanguage();

  return (
    <footer className="bg-[#f8f9fa] border-t border-border/50 pb-2">
      <div className="container py-1 sm:py-2 px-3 sm:px-4">
        {/* Compact Info Row */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 mb-3 text-[10px] sm:text-xs">
          {/* Hebrew */}
          <div dir="rtl" className="text-foreground/70 leading-tight">
            <p className="font-medium text-foreground text-[11px]">© 2025 עמותת משעול החיים (ע"ר 580-767-721)</p>
            <p className="mt-0.5">המידע באתר למטרות תמיכה בלבד ואינו תחליף לייעוץ מקצועי.</p>
            <p className="mt-1">
              <span className="font-medium">טלפון:</span> 051-558-5368 · 
              <span className="font-medium"> מיילים:</span>{' '}
              <a href="mailto:office@wol.org.il" className="text-[#006666] hover:underline">office@wol.org.il</a> · 
              <a href="mailto:wish@wol.org.il" className="text-[#006666] hover:underline">wish@wol.org.il</a> · 
              <a href="mailto:donations@wol.org.il" className="text-[#006666] hover:underline">donations@wol.org.il</a>
            </p>
          </div>
          
          {/* English */}
          <div dir="ltr" className="text-foreground/70 leading-tight">
            <p className="font-medium text-foreground text-[11px]">© 2025 Walk of Life Foundation (NPO 580-767-721)</p>
            <p className="mt-0.5">Information for support only, not a substitute for professional advice.</p>
            <p className="mt-1">
              <span className="font-medium">Phone:</span> +972-51-558-5368 · 
              <a href="https://wol.org.il" className="text-[#006666] hover:underline">wol.org.il</a> · 
              <a href="https://www.guidestar.org.il" className="text-[#006666] hover:underline">Guidestar</a>
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border/30 pt-2">
          <div className="text-center" dir="rtl">
            <div className="mb-2 flex flex-wrap justify-center gap-x-1 gap-y-0.5 sm:gap-x-2">
              {language === 'he' ? (
                <>
                  <Link to="/terms-he" className="text-[9px] sm:text-[10px] text-primary hover:underline">תנאי שימוש</Link>
                  <span className="text-[9px] sm:text-[10px] text-muted-foreground">·</span>
                  <Link to="/privacy" className="text-[9px] sm:text-[10px] text-primary hover:underline">פרטיות</Link>
                  <span className="text-[9px] sm:text-[10px] text-muted-foreground">·</span>
                  <Link to="/shipping-policy" className="text-[9px] sm:text-[10px] text-primary hover:underline">משלוחים</Link>
                  <span className="text-[9px] sm:text-[10px] text-muted-foreground">·</span>
                  <Link to="/accessibility" className="text-[9px] sm:text-[10px] text-primary hover:underline">נגישות</Link>
                  <span className="text-[9px] sm:text-[10px] text-muted-foreground">·</span>
                  <Link to="/terms-en" className="text-[9px] sm:text-[10px] text-primary hover:underline">English</Link>
                </>
              ) : (
                <>
                  <Link to="/terms-en" className="text-[9px] sm:text-[10px] text-primary hover:underline">Terms of Use</Link>
                  <span className="text-[9px] sm:text-[10px] text-muted-foreground">·</span>
                  <Link to="/privacy" className="text-[9px] sm:text-[10px] text-primary hover:underline">Privacy</Link>
                  <span className="text-[9px] sm:text-[10px] text-muted-foreground">·</span>
                  <Link to="/accessibility" className="text-[9px] sm:text-[10px] text-primary hover:underline">Accessibility</Link>
                  <span className="text-[9px] sm:text-[10px] text-muted-foreground">·</span>
                  <Link to="/terms-he" className="text-[9px] sm:text-[10px] text-primary hover:underline">עברית</Link>
                </>
              )}
              <span className="text-[9px] sm:text-[10px] text-muted-foreground">·</span>
              <Link to="/admin/login" className="text-[9px] sm:text-[10px] text-primary hover:underline">{language === 'he' ? 'ניהול' : 'Admin'}</Link>
              <span className="text-[9px] sm:text-[10px] text-muted-foreground">·</span>
              <Link to="/staff/login" className="text-[9px] sm:text-[10px] text-primary hover:underline font-bold bg-primary/10 px-1 py-0.5 rounded">{language === 'he' ? 'צוות' : 'Staff'}</Link>
            </div>

            {/* Social Media Icons */}
            <div className="flex justify-center gap-3">
              <a href="https://wa.me/972515585368" target="_blank" rel="noopener noreferrer" className="text-[#25D366] hover:text-[#20BA5A] transition-colors" aria-label="WhatsApp">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/walkoflifefoundation" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity" aria-label="Instagram">
                <img src={instagramIcon} alt="Instagram" className="w-5 h-5 rounded" />
              </a>
              <a href="https://www.facebook.com/walkoflifefoundation" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity" aria-label="Facebook">
                <img src={facebookIcon} alt="Facebook" className="w-5 h-5 rounded-full" />
              </a>
              <a href="https://www.linkedin.com/in/ben-harel-10530?originalSubdomain=il" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity" aria-label="LinkedIn">
                <img src={linkedinIcon} alt="LinkedIn" className="w-5 h-5 rounded" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
