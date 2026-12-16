import { Button } from "@chakra-ui/react";
import { useLanguage } from "../../providers/LanguageProvider";

export function LanguageToggle() {
  const { lang, setLang, t } = useLanguage();
  const nextLang = lang === "el" ? "en" : "el";

  return (
    <Button
      type="button"
      variant="ghost"
      colorPalette="brand"
      size="lg"
      px="3"
      gap="2"
      fontFamily="mono"
      fontSize="lg"
      aria-label={`${t.nav.langLabel}: ${nextLang === "el" ? "Ελληνικά" : "English"}`}
      title={t.nav.langLabel}
      lang={lang}
      onClick={() => setLang(nextLang)}
    >
      {lang === "el" ? "🇬🇧" : "🇬🇷"}
    </Button>
  );
}
