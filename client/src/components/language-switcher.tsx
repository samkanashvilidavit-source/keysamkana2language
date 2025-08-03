import { Button } from "@/components/ui/button";
import { Languages } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";

export default function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div className="flex items-center space-x-2">
      <Languages className="w-4 h-4 text-gray-600" />
      <Button
        variant={language === 'en' ? 'default' : 'ghost'}
        size="sm"
        onClick={() => setLanguage('en')}
        className="px-2 py-1 text-xs"
      >
        {t('language.english')}
      </Button>
      <Button
        variant={language === 'ka' ? 'default' : 'ghost'}
        size="sm"
        onClick={() => setLanguage('ka')}
        className="px-2 py-1 text-xs"
      >
        {t('language.georgian')}
      </Button>
    </div>
  );
}