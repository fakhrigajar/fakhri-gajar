import { Link, useLocation } from "react-router";
import { useLanguage } from "../../context/language";
import {
  LANGUAGES,
  LANGUAGE_NAMES,
  localizePath,
  stripLanguage,
} from "../../i18n/languages";

// Links to the same page in each language. Desktop shows both options; phones,
// where the bar is narrow, show one button for the other language.
function LanguageSwitch() {
  const { lang, t } = useLanguage();
  const { pathname, hash } = useLocation();
  const pagePath = stripLanguage(pathname);
  const pathFor = (code) => `${localizePath(pagePath, code)}${hash}`;
  const otherLanguage = LANGUAGES.find((code) => code !== lang);

  return (
    <>
      <nav
        aria-label={t("language.label")}
        className="hidden items-center rounded-full border border-surface-border bg-surface-card/80 p-1 sm:flex"
      >
        {LANGUAGES.map((code) => (
          <Link
            key={code}
            to={pathFor(code)}
            preventScrollReset
            lang={code}
            hrefLang={code}
            aria-label={LANGUAGE_NAMES[code]}
            aria-current={code === lang ? "true" : undefined}
            className={`rounded-full px-2.5 py-1.5 font-mono text-xs font-semibold uppercase no-underline transition-colors duration-300 ${
              code === lang
                ? "bg-primary/10 text-primary ring-1 ring-inset ring-primary/25"
                : "text-text-muted hover:text-text-primary"
            }`}
          >
            {code}
          </Link>
        ))}
      </nav>

      <Link
        to={pathFor(otherLanguage)}
        preventScrollReset
        lang={otherLanguage}
        hrefLang={otherLanguage}
        aria-label={LANGUAGE_NAMES[otherLanguage]}
        title={LANGUAGE_NAMES[otherLanguage]}
        className="icon-btn font-mono text-xs font-semibold uppercase text-text-primary no-underline sm:hidden"
      >
        {otherLanguage}
      </Link>
    </>
  );
}

export default LanguageSwitch;
