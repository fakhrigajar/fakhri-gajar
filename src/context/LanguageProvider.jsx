import { useEffect, useMemo } from "react";
import { useLocation } from "react-router";
import PropTypes from "prop-types";
import { LanguageContext } from "./language";
import { translations } from "../i18n/translations";
import {
  DEFAULT_LANGUAGE,
  getLanguageFromPath,
  localize,
  localizeDate,
  localizePath,
} from "../i18n/languages";

const lookup = (dictionary, key) =>
  key.split(".").reduce((node, part) => node?.[part], dictionary);

// The language comes from the URL: /az/... is Azerbaijani, everything else English.
function LanguageProvider({ children }) {
  const { pathname } = useLocation();
  const lang = getLanguageFromPath(pathname);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(() => {
    // t("hero.greeting"), t("certificates.showAll", { count: 3 })
    const t = (key, vars, fallback) => {
      const template =
        lookup(translations[lang], key) ??
        lookup(translations[DEFAULT_LANGUAGE], key) ??
        fallback ??
        key;
      if (!vars) return template;
      return template.replace(/\{(\w+)\}/g, (match, name) =>
        name in vars ? vars[name] : match,
      );
    };

    return {
      lang,
      t,
      localize: (data) => localize(data, lang),
      formatDate: (text) => localizeDate(text, lang),
      localePath: (path) => localizePath(path, lang),
      homePath: localizePath("/", lang),
    };
  }, [lang]);

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

LanguageProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export default LanguageProvider;
