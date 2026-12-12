import { achievements } from "../data/constants";

const TIERS = { 1: "gold", 2: "silver", 3: "bronze" };

const CATEGORY_ICONS = {
  hackathon: "ri-code-s-slash-line",
  olympiad: "ri-brain-line",
  competition: "ri-trophy-line",
  robotics: "ri-robot-2-line",
  project: "ri-lightbulb-flash-line",
  certificate: "ri-award-line",
};

// 1st, 2nd and 3rd place get gold, silver and bronze; any other award uses the brand colors.
export function getTier(place) {
  return TIERS[place] ?? "brand";
}

export function getCategoryIcon(category = "") {
  return CATEGORY_ICONS[category.toLowerCase()] ?? "ri-medal-line";
}

export function getInitials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toLocaleUpperCase())
    .join("");
}

export function formatStudents(students = [], and = "&") {
  if (students.length <= 1) return students[0] ?? "";
  if (students.length === 2) return `${students[0]} ${and} ${students[1]}`;
  return `${students[0]} +${students.length - 1}`;
}

export function getAchievementPath(slug) {
  return `/achievements/${slug}`;
}

export function findAchievement(slug) {
  return achievements.find((achievement) => achievement.slug === slug);
}

// The next few achievements after the given one, wrapping around the list.
export function getOtherAchievements(slug, count = 3) {
  const index = achievements.findIndex(
    (achievement) => achievement.slug === slug,
  );
  return achievements
    .slice(index + 1)
    .concat(achievements.slice(0, Math.max(index, 0)))
    .slice(0, count);
}
