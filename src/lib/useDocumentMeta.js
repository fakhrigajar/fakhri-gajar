import { useEffect } from "react";
import { useLanguage } from "../context/language";
import { LANGUAGES, localizePath } from "../i18n/languages";

const SITE_URL = "https://fakhrigajar.com";

// Sets the tab title, description, canonical URL and the links to the same page in
// other languages, and puts the previous values back when the page is left.
// `path` is the page's path without a language prefix, e.g. "/" or "/achievements/x".
export function useDocumentMeta({ title, description, path }) {
  const { lang } = useLanguage();

  useEffect(() => {
    const head = document.head;
    const changes = [];
    const set = (element, attribute, value) => {
      if (!element || !value) return;
      changes.push([element, attribute, element.getAttribute(attribute)]);
      element.setAttribute(attribute, value);
    };

    const previousTitle = document.title;
    if (title) document.title = title;
    set(head.querySelector('meta[name="description"]'), "content", description);

    if (path) {
      set(
        head.querySelector('link[rel="canonical"]'),
        "href",
        `${SITE_URL}${localizePath(path, lang)}`,
      );
      LANGUAGES.forEach((code) =>
        set(
          head.querySelector(`link[rel="alternate"][hreflang="${code}"]`),
          "href",
          `${SITE_URL}${localizePath(path, code)}`,
        ),
      );
      set(
        head.querySelector('link[rel="alternate"][hreflang="x-default"]'),
        "href",
        `${SITE_URL}${path}`,
      );
    }

    return () => {
      document.title = previousTitle;
      changes
        .reverse()
        .forEach(([element, attribute, previous]) =>
          previous === null
            ? element.removeAttribute(attribute)
            : element.setAttribute(attribute, previous),
        );
    };
  }, [title, description, path, lang]);
}
