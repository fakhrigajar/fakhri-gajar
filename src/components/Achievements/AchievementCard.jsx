import PropTypes from "prop-types";
import { Link } from "react-router";
import AchievementCover from "./AchievementCover";
import StudentAvatars from "./StudentAvatars";
import { achievementShape } from "./achievementShape";
import { useLanguage } from "../../context/language";
import {
  formatStudents,
  getAchievementPath,
  getCategoryIcon,
  getTier,
} from "../../lib/achievements";

// Expects an achievement already in the page's language (see localize in LanguageProvider).
function AchievementCard({ achievement, index = 0, revealed = false }) {
  const { t, formatDate, localePath } = useLanguage();
  const {
    slug,
    title,
    award,
    place,
    category,
    students,
    date,
    summary,
    images = [],
  } = achievement;
  const cover = images[0];

  // Cards added by "Show all" animate in with CSS; the initial ones use AOS.
  const revealProps = revealed
    ? {
        className: "animate-fade-up",
        style: { animationDelay: `${(index % 3) * 90}ms` },
      }
    : { "data-aos": "fade-up", "data-aos-delay": (index % 3) * 100 };

  return (
    <div {...revealProps}>
      <Link
        to={localePath(getAchievementPath(slug))}
        className="card card-hover group flex h-full flex-col no-underline hover:-translate-y-1 hover:shadow-glow"
      >
        <div className="relative m-2 mb-0 h-[200px] overflow-hidden rounded-2xl bg-surface-1">
          {cover ? (
            <>
              <img
                src={cover}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span
                className={`tier-${getTier(place)} absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/45 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md`}
              >
                <span className="medal-dot h-2 w-2 rounded-full"></span>
                {award}
              </span>
              {images.length > 1 && (
                <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/45 px-2 py-0.5 font-mono text-[11px] font-medium text-white/90 backdrop-blur-md">
                  <i aria-hidden="true" className="ri-image-line"></i>
                  {images.length}
                </span>
              )}
            </>
          ) : (
            <AchievementCover award={award} place={place} category={category} />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>

          <span className="absolute bottom-4 left-1/2 flex -translate-x-1/2 translate-y-4 items-center gap-2 whitespace-nowrap rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#141222] opacity-0 shadow-lg transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <i aria-hidden="true" className="ri-eye-line"></i>
            {t("achievements.viewDetails")}
          </span>
        </div>

        <div className="relative flex flex-1 flex-col gap-3 p-5">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex min-w-0 items-center gap-1.5 text-xs font-semibold text-primary">
              <i
                aria-hidden="true"
                className={`${getCategoryIcon(category)} text-sm`}
              ></i>
              <span className="truncate">
                {t(`categories.${category.toLowerCase()}`, null, category)}
              </span>
            </span>
            {date && (
              <span className="shrink-0 font-mono text-[11px] text-text-muted">
                {formatDate(date)}
              </span>
            )}
          </div>

          <h3 className="text-lg font-semibold leading-snug text-text-primary transition-colors duration-300 group-hover:text-primary">
            {title}
          </h3>
          {summary && (
            <p className="line-clamp-2 text-sm leading-relaxed text-text-secondary">
              {summary}
            </p>
          )}

          <div className="mt-auto flex items-center justify-between gap-3 border-t border-surface-border pt-4">
            <span className="flex min-w-0 items-center gap-3">
              <StudentAvatars students={students} />
              <span className="truncate text-sm font-medium text-text-primary">
                {formatStudents(students, t("achievements.and"))}
              </span>
            </span>
            <span
              aria-hidden="true"
              className="icon-btn h-9 w-9 text-base transition-all duration-300 group-hover:border-primary/50 group-hover:text-primary"
            >
              <i className="ri-arrow-right-up-line transition-transform duration-300 group-hover:rotate-45"></i>
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}

AchievementCard.propTypes = {
  achievement: achievementShape.isRequired,
  index: PropTypes.number,
  revealed: PropTypes.bool,
};

export default AchievementCard;
