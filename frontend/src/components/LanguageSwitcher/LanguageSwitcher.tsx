import { setLanguage } from "@/app/actions";
import type { Language } from "@/site/language";
import "./LanguageSwitcher.scss";

export default function LanguageSwitcher({ language }: { language: Language }) {
  return (
    <form action={setLanguage} className="language-switcher" aria-label="Language / Idioma">
      <button type="submit" name="language" value="en" aria-pressed={language === "en"} lang="en">English</button>
      <span aria-hidden="true"> / </span>
      <button type="submit" name="language" value="es" aria-pressed={language === "es"} lang="es">Español</button>
    </form>
  );
}
