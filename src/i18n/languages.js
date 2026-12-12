export const LANGUAGES = ["en", "az"];
export const DEFAULT_LANGUAGE = "en";

// Each language's name in that language, for the language switch.
export const LANGUAGE_NAMES = {
  en: "English",
  az: "Azərbaycanca",
};

// English lives at the site root, other languages under their own prefix: /az, /az/achievements/...
export function getLanguageFromPath(pathname) {
  const [, firstSegment] = pathname.split("/");
  return LANGUAGES.includes(firstSegment) ? firstSegment : DEFAULT_LANGUAGE;
}

// "/az/achievements/x" -> "/achievements/x"
export function stripLanguage(pathname) {
  const lang = getLanguageFromPath(pathname);
  if (lang === DEFAULT_LANGUAGE) return pathname;
  return pathname.slice(lang.length + 1) || "/";
}

// "/achievements/x" -> "/az/achievements/x"
export function localizePath(path, lang) {
  if (lang === DEFAULT_LANGUAGE) return path;
  return path === "/" ? `/${lang}` : `/${lang}${path}`;
}

const isTranslation = (value) => {
  const keys = Object.keys(value);
  return keys.length > 0 && keys.every((key) => LANGUAGES.includes(key));
};

// Data can hold text as { en: "...", az: "..." }. This swaps every such object,
// however deeply nested, for the text in the given language (English if missing).
export function localize(value, lang) {
  if (Array.isArray(value)) return value.map((item) => localize(item, lang));
  if (value && typeof value === "object") {
    if (isTranslation(value)) return value[lang] ?? value[DEFAULT_LANGUAGE];
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, localize(item, lang)]),
    );
  }
  return value;
}

const MONTHS_EN = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const MONTHS = {
  az: {
    full: [
      "yanvar",
      "fevral",
      "mart",
      "aprel",
      "may",
      "iyun",
      "iyul",
      "avqust",
      "sentyabr",
      "oktyabr",
      "noyabr",
      "dekabr",
    ],
    short: [
      "yan",
      "fev",
      "mar",
      "apr",
      "may",
      "iyn",
      "iyl",
      "avq",
      "sen",
      "okt",
      "noy",
      "dek",
    ],
  },
};

const MONTH_PATTERN =
  /\b(January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sept|Sep|Oct|Nov|Dec)\b/g;

// Dates in the data are written in English ("Sep 2025", "29 Nov – 1 Dec 2025").
// This translates the month names and keeps everything else.
export function localizeDate(text, lang) {
  const months = MONTHS[lang];
  if (!text || !months) return text;

  const translated = text.replace(MONTH_PATTERN, (month) => {
    const fullIndex = MONTHS_EN.indexOf(month);
    if (fullIndex >= 0) return months.full[fullIndex];
    const shortIndex = MONTHS_EN.findIndex((name) =>
      name.startsWith(month.slice(0, 3)),
    );
    return months.short[shortIndex];
  });
  return translated.charAt(0).toLocaleUpperCase(lang) + translated.slice(1);
}
