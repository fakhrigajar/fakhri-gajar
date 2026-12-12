import { localizeDate } from "../i18n/languages";

// `present` is the word for an ongoing range, in the page's language.
export function formatDateRange(date, lang = "en", present = "Present") {
  if (!date) return "";
  if (typeof date === "string") return localizeDate(date, lang);

  const start = localizeDate(date.start, lang) || "";
  const end = localizeDate(date.end, lang) || "";
  if (date.ongoing) return start ? `${start} - ${present}` : present;
  if (start && end && start !== end) return `${start} - ${end}`;
  return start || end || "";
}
