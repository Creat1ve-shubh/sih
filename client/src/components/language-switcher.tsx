import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Languages } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import type { Language } from "@/lib/i18n";

const languageOptions = [
  { value: 'en' as Language, label: 'English', nativeLabel: 'English' },
  { value: 'hi' as Language, label: 'Hindi', nativeLabel: 'हिंदी' }
];

interface LanguageSwitcherProps {
  variant?: 'button' | 'select';
  showIcon?: boolean;
  className?: string;
}

export default function LanguageSwitcher({ 
  variant = 'select',
  showIcon = true,
  className = ""
}: LanguageSwitcherProps) {
  const { language, setLanguage } = useLanguage();

  if (variant === 'button') {
    const currentLang = languageOptions.find(lang => lang.value === language);
    const otherLang = languageOptions.find(lang => lang.value !== language);

    return (
      <Button
        variant="outline"
        size="sm"
        onClick={() => otherLang && setLanguage(otherLang.value)}
        className={`flex items-center gap-2 ${className}`}
        data-testid="language-switcher-button"
      >
        {showIcon && <Languages className="h-4 w-4" />}
        <span className="font-medium">{currentLang?.nativeLabel}</span>
      </Button>
    );
  }

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {showIcon && <Languages className="h-4 w-4 text-muted-foreground" />}
      <Select
        value={language}
        onValueChange={(value: Language) => setLanguage(value)}
        data-testid="language-switcher-select"
      >
        <SelectTrigger className="w-auto min-w-[120px] border-none shadow-none focus:ring-0">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {languageOptions.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              <div className="flex items-center gap-2">
                <span>{option.nativeLabel}</span>
                <span className="text-xs text-muted-foreground">({option.label})</span>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

// Compact version for mobile
export function CompactLanguageSwitcher({ className = "" }: { className?: string }) {
  const { language, setLanguage } = useLanguage();
  const currentLang = languageOptions.find(lang => lang.value === language);
  const otherLang = languageOptions.find(lang => lang.value !== language);

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => otherLang && setLanguage(otherLang.value)}
      className={`h-8 px-2 text-xs font-medium ${className}`}
      data-testid="compact-language-switcher"
    >
      {currentLang?.value.toUpperCase()}
    </Button>
  );
}