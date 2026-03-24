import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/i18n/translations';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import instagramIcon from '@/assets/social/instagram.jpg';
import facebookIcon from '@/assets/social/facebook.png';
import linkedinIcon from '@/assets/social/linkedin.png';
import tiktokIcon from '@/assets/social/tiktok.png';
import youtubeIcon from '@/assets/social/youtube.jpg';
import threadsIcon from '@/assets/social/threads.png';

export function Footer() {
  const { language } = useLanguage();
  
  const heContent = translations.he.footer;
  const enContent = translations.en.footer;

  return (
    <footer className="bg-[#f8f9fa] border-t border-border/50">
      <div className="container py-6">
        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-4">
          {/* Hebrew Column (Right on desktop) */}
          <div className="order-1 lg:order-2" dir="rtl">
            <div className="font-['Heebo',sans-serif]">
              <h3 className="text-base font-semibold text-[#006666] mb-2">
                {heContent.title}
              </h3>
              
              <div className="space-y-1.5 text-xs text-foreground/80 leading-relaxed">
                <p className="font-medium text-foreground">{heContent.copyright}</p>
                <p>{heContent.disclaimer}</p>
                <p>{heContent.usage}</p>
              </div>

              <div className="mt-3 space-y-1 text-xs text-foreground/70">
                <p><span className="font-medium">{heContent.ngoNumber}:</span> 580-767-721</p>
                <p><span className="font-medium">{heContent.phone}:</span> 051-558-5368</p>
                <div>
                  <p className="font-medium mb-1">{heContent.email}:</p>
                  <div className="space-y-0.5 mr-2">
                    <p>
                      <span className="text-xs">להגשמת משאלה: </span>
                      <a href="mailto:wish@wol.org.il" className="text-[#006666] hover:underline">
                        wish@wol.org.il
                      </a>
                    </p>
                    <p>
                      <span className="text-xs">לתרומה: </span>
                      <a href="mailto:donations@wol.org.il" className="text-[#006666] hover:underline">
                        donations@wol.org.il
                      </a>
                    </p>
                    <p>
                      <span className="text-xs">למשרד העמותה: </span>
                      <a href="mailto:office@wol.org.il" className="text-[#006666] hover:underline">
                        office@wol.org.il
                      </a>
                    </p>
                    <p>
                      <span className="text-xs">להנה"ח: </span>
                      <a href="mailto:accounting@wol.org.il" className="text-[#006666] hover:underline">
                        accounting@wol.org.il
                      </a>
                    </p>
                  </div>
                </div>
                <p>
                  <span className="font-medium">{heContent.website}:</span>{' '}
                  <a href="https://wol.org.il" target="_blank" rel="noopener noreferrer" className="text-[#006666] hover:underline">
                    https://wol.org.il
                  </a>
                </p>
                <p>
                  <span className="font-medium">{heContent.guidestar}:</span>{' '}
                  <a href="https://www.guidestar.org.il" target="_blank" rel="noopener noreferrer" className="text-[#006666] hover:underline">
                    https://www.guidestar.org.il
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* English Column (Left on desktop) */}
          <div className="order-2 lg:order-1" dir="ltr">
            <div className="font-['Assistant',sans-serif]">
              <h3 className="text-base font-semibold text-[#006666] mb-2">
                {enContent.title}
              </h3>
              
              <div className="space-y-1.5 text-xs text-foreground/80 leading-relaxed">
                <p className="font-medium text-foreground">{enContent.copyright}</p>
                <p>{enContent.disclaimer}</p>
                <p>{enContent.usage}</p>
              </div>

              <div className="mt-3 space-y-1 text-xs text-foreground/70">
                <p><span className="font-medium">{enContent.ngoNumber}:</span> 580-767-721</p>
                <p><span className="font-medium">{enContent.phone}:</span> +972-51-558-5368</p>
                <div>
                  <p className="font-medium mb-1">{enContent.email}:</p>
                  <div className="space-y-0.5 ml-2">
                    <p>
                      <span className="text-xs">For Wish Fulfillment: </span>
                      <a href="mailto:wish@wol.org.il" className="text-[#006666] hover:underline">
                        wish@wol.org.il
                      </a>
                    </p>
                    <p>
                      <span className="text-xs">For Donations: </span>
                      <a href="mailto:donations@wol.org.il" className="text-[#006666] hover:underline">
                        donations@wol.org.il
                      </a>
                    </p>
                    <p>
                      <span className="text-xs">Organization Office: </span>
                      <a href="mailto:office@wol.org.il" className="text-[#006666] hover:underline">
                        office@wol.org.il
                      </a>
                    </p>
                    <p>
                      <span className="text-xs">Accounting: </span>
                      <a href="mailto:accounting@wol.org.il" className="text-[#006666] hover:underline">
                        accounting@wol.org.il
                      </a>
                    </p>
                  </div>
                </div>
                <p>
                  <span className="font-medium">{enContent.website}:</span>{' '}
                  <a href="https://wol.org.il" target="_blank" rel="noopener noreferrer" className="text-[#006666] hover:underline">
                    https://wol.org.il
                  </a>
                </p>
                <p>
                  <span className="font-medium">{enContent.guidestar}:</span>{' '}
                  <a href="https://www.guidestar.org.il" target="_blank" rel="noopener noreferrer" className="text-[#006666] hover:underline">
                    https://www.guidestar.org.il
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar - Simple Footer */}
        <div className="border-t border-border/30 pt-4 mt-2">
          <div className="text-center" dir="rtl">
            <p className="text-sm mb-3 font-['Heebo',sans-serif]">
              © עמותת משעול החיים (ע"ר 580-767-721) · כל הזכויות שמורות · 
              <span className="text-primary font-semibold"> נותנים כבוד לחיים</span>
            </p>

            <div className="mb-3 space-x-2 space-x-reverse">
              <Link 
                to="/terms-he" 
                className="text-xs text-primary hover:underline font-medium"
              >
                תנאי שימוש
              </Link>
              <span className="text-xs text-muted-foreground">·</span>
              <Link to="/privacy" className="text-xs text-primary hover:underline font-medium">מדיניות פרטיות</Link>
              <span className="text-xs text-muted-foreground">·</span>
              <Link to="/terms-of-service" className="text-xs text-primary hover:underline font-medium">תנאי שימוש</Link>
              <span className="text-xs text-muted-foreground">·</span>
              <Link to="/shipping-policy" className="text-xs text-primary hover:underline font-medium">משלוחים והחזרות</Link>
              <span className="text-xs text-muted-foreground">·</span>
              <Link to="/store-faq" className="text-xs text-primary hover:underline font-medium">שאלות נפוצות</Link>
              <span className="text-xs text-muted-foreground">·</span>
              <Link to="/accessibility" className="text-xs text-primary hover:underline font-medium">הצהרת נגישות</Link>
              <span className="text-xs text-muted-foreground">·</span>
              <Link 
                to="/terms-en" 
                className="text-xs text-primary hover:underline font-medium"
              >
                English
              </Link>
              <span className="text-xs text-muted-foreground">·</span>
              <Link 
                to="/admin/login" 
                className="text-xs text-primary hover:underline font-medium"
              >
                ניהול
              </Link>
            </div>

            {/* Social Media Icons */}
            <div className="flex justify-center gap-4 mt-4">
              <a
                href="https://wa.me/972515585368"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#25D366] hover:text-[#20BA5A] transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-6 h-6" />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
                aria-label="Instagram"
              >
                <img src={instagramIcon} alt="Instagram" className="w-6 h-6 rounded" />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
                aria-label="Facebook"
              >
                <img src={facebookIcon} alt="Facebook" className="w-6 h-6 rounded-full" />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
                aria-label="LinkedIn"
              >
                <img src={linkedinIcon} alt="LinkedIn" className="w-6 h-6 rounded" />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
                aria-label="TikTok"
              >
                <img src={tiktokIcon} alt="TikTok" className="w-6 h-6 rounded-full" />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
                aria-label="YouTube"
              >
                <img src={youtubeIcon} alt="YouTube" className="w-6 h-6 rounded" />
              </a>
              <a
                href="https://www.threads.com/?hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
                aria-label="Threads"
              >
                <img src={threadsIcon} alt="Threads" className="w-6 h-6 rounded" />
              </a>
            </div>

            <p className="text-xs text-foreground/70 mt-2">
              <a href="mailto:office@wol.org.il" className="text-primary hover:underline">
                office@wol.org.il
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
