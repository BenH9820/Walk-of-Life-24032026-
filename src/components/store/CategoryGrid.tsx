import { Heart, Users, Lightbulb, Package, Sparkles, GraduationCap, Briefcase, Gift } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";

const categories = [
  {
    id: 'medical',
    icon: Package,
    titleHe: "ציוד סיעודי ורפואי",
    titleEn: "Medical & Nursing Equipment",
    descHe: "ציוד מקצועי לטיפול ביתי",
    descEn: "Professional home care equipment",
  },
  {
    id: 'comfort',
    icon: Heart,
    titleHe: "מוצרי נוחות ואיכות חיים",
    titleEn: "Comfort & Quality of Life Products",
    descHe: "מוצרים לשיפור איכות החיים היומיומית",
    descEn: "Products for daily quality of life improvement",
  },
  {
    id: 'technology',
    icon: Lightbulb,
    titleHe: "טכנולוגיה ותקשורת",
    titleEn: "Technology & Communication",
    descHe: "כלים טכנולוgiים לתקשורת וניהול",
    descEn: "Technological tools for communication and management",
  },
  {
    id: 'services',
    icon: Briefcase,
    titleHe: "שירותים מקצועiים",
    titleEn: "Professional Services",
    descHe: "ליווי מקצועי וייעוץ אישי",
    descEn: "Professional guidance and personal consultation",
  },
  {
    id: 'memorial',
    icon: Sparkles,
    titleHe: "מוצרי הנצחה",
    titleEn: "Memorial Products",
    descHe: "דרכים משמעותיות להנצחה וזיכרון",
    descEn: "Meaningful ways to commemorate and remember",
  },
  {
    id: 'family',
    icon: Users,
    titleHe: "תמיכה למשפחה",
    titleEn: "Family Support",
    descHe: "משאבים וכלים לבני משפחה",
    descEn: "Resources and tools for family members",
  },
  {
    id: 'workshops',
    icon: GraduationCap,
    titleHe: "סדנאות וקורסים",
    titleEn: "Workshops & Courses",
    descHe: "הכשרה והעשרה מקצועית",
    descEn: "Professional training and enrichment",
  },
  {
    id: 'packages',
    icon: Gift,
    titleHe: "חבילות מיוחדות",
    titleEn: "Special Packages",
    descHe: "חבילות מותאמות אישית",
    descEn: "Customized packages",
  },
];

interface CategoryGridProps {
  selectedCategory: string | null;
  onSelectCategory: (categoryId: string | null) => void;
}

export const CategoryGrid = ({ selectedCategory, onSelectCategory }: CategoryGridProps) => {
  const { language } = useLanguage();
  const isRTL = language === 'he';

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {categories.map((category) => {
        const Icon = category.icon;
        const isSelected = selectedCategory === category.id;
        
        return (
          <Card 
            key={category.id}
            className={cn(
              "hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer",
              isSelected && "ring-2 ring-primary shadow-lg bg-primary/5"
            )}
            onClick={() => onSelectCategory(isSelected ? null : category.id)}
          >
            <CardContent className="p-6 text-center" dir={isRTL ? 'rtl' : 'ltr'}>
              <div className={cn(
                "w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center transition-colors",
                isSelected ? "bg-primary text-primary-foreground" : "bg-primary/10"
              )}>
                <Icon className={cn(
                  "h-8 w-8 transition-colors",
                  isSelected ? "text-primary-foreground" : "text-primary"
                )} />
              </div>
              <h3 className="font-semibold text-lg mb-2">
                {language === 'he' ? category.titleHe : category.titleEn}
              </h3>
              <p className="text-sm text-muted-foreground">
                {language === 'he' ? category.descHe : category.descEn}
              </p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};
