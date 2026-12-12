import { useLayoutEffect } from "react";
import { useParams } from "react-router";
import AchievementCard from "../components/Achievements/AchievementCard";
import AchievementCover from "../components/Achievements/AchievementCover";
import AchievementGallery from "../components/Achievements/AchievementGallery";
import ShareButton from "../components/Achievements/ShareButton";
import SectionLink from "../components/Custom/SectionLink";
import { about } from "../data/constants";
import {
  findAchievement,
  getAchievementPath,
  getCategoryIcon,
  getInitials,
  getOtherAchievements,
  getTier,
} from "../lib/achievements";
import { scrollInstantly } from "../lib/scroll";
import { useDocumentMeta } from "../lib/useDocumentMeta";
import { useLanguage } from "../context/language";

function BackLink() {
  const { t } = useLanguage();

  return (
    <SectionLink
      hash="#achievements"
      className="group inline-flex w-fit items-center gap-2 text-sm font-medium text-text-secondary no-underline transition-colors hover:text-primary"
    >
      <i
        aria-hidden="true"
        className="ri-arrow-left-line transition-transform duration-300 group-hover:-translate-x-1"
      ></i>
      {t("achievements.back")}
    </SectionLink>
  );
}

function NotFound() {
  const { t } = useLanguage();

  return (
    <main className="container-page flex min-h-[75vh] flex-col items-center justify-center gap-6 pb-20 pt-32 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primaryOverlay text-3xl text-primary">
        <i aria-hidden="true" className="ri-medal-line"></i>
      </span>
      <div className="flex flex-col gap-3">
        <h1 className="text-3xl font-bold text-text-primary sm:text-4xl">
          {t("achievements.notFound.title")}
        </h1>
        <p className="max-w-md text-text-secondary">
          {t("achievements.notFound.text")}
        </p>
      </div>
      <SectionLink hash="#achievements" className="btn btn-primary no-underline">
        {t("achievements.notFound.cta")}
      </SectionLink>
    </main>
  );
}

function AchievementPage() {
  const { slug } = useParams();
  const { t, localize, formatDate } = useLanguage();
  const achievement = localize(findAchievement(slug));

  useLayoutEffect(() => {
    scrollInstantly(() => window.scrollTo(0, 0));
  }, [slug]);

  useDocumentMeta({
    title: achievement
      ? `${achievement.title} | ${about.name}`
      : `${t("achievements.notFound.title")} | ${about.name}`,
    description: achievement?.summary,
    path: achievement ? getAchievementPath(achievement.slug) : undefined,
  });

  if (!achievement) return <NotFound />;

  const {
    title,
    award,
    place,
    category,
    students,
    team,
    ranking,
    event,
    organizer,
    date,
    summary,
    description = [],
    skills = [],
    images = [],
    links = [],
  } = achievement;
  const tier = getTier(place);
  const others = localize(getOtherAchievements(slug));

  const details = [
    { icon: "ri-bar-chart-2-line", key: "ranking", value: ranking },
    { icon: "ri-calendar-event-line", key: "date", value: formatDate(date) },
    { icon: "ri-flag-line", key: "event", value: event },
    { icon: "ri-building-line", key: "organizer", value: organizer },
    { icon: "ri-team-line", key: "team", value: team },
  ].filter((detail) => detail.value);

  return (
    // Keyed so moving between achievements resets the gallery and replays the entrance.
    <main key={slug} className="pb-20 pt-28 desktop:pt-32">
      <article className="container-page flex flex-col gap-8">
        <BackLink />

        {/* Desktop: title, photo and story on the left, the details card beside them from the top,
            so the facts are on screen as soon as the page opens. Mobile: title, photo, details, story. */}
        <div className="grid items-start gap-8 desktop:grid-cols-[minmax(0,1fr)_340px] desktop:grid-rows-[auto_auto_1fr] desktop:gap-x-12">
          <header className="flex animate-fade-up flex-col gap-4 desktop:col-start-1 desktop:row-start-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`tier-${tier} inline-flex items-center gap-2 rounded-full border border-surface-border bg-surface-card/80 px-3.5 py-1.5 text-xs font-semibold text-text-primary backdrop-blur`}
              >
                <span className="medal-dot h-2.5 w-2.5 rounded-full"></span>
                {award}
              </span>
              {category && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primaryOverlay px-3.5 py-1.5 text-xs font-semibold text-primary">
                  <i aria-hidden="true" className={getCategoryIcon(category)}></i>
                  {t(`categories.${category.toLowerCase()}`, null, category)}
                </span>
              )}
            </div>
            <h1 className="text-3xl font-bold leading-[1.15] text-text-primary sm:text-4xl">
              {title}
            </h1>
            {summary && (
              <p className="text-base leading-relaxed text-text-secondary sm:text-lg">
                {summary}
              </p>
            )}
          </header>

          <div className="animate-fade-up [animation-delay:120ms] desktop:col-start-1 desktop:row-start-2">
            {images.length > 0 ? (
              <AchievementGallery images={images} title={title} />
            ) : (
              <div className="h-56 overflow-hidden rounded-3xl border border-surface-border shadow-card sm:h-64 desktop:h-[clamp(220px,34vh,320px)]">
                <AchievementCover
                  award={award}
                  place={place}
                  category={category}
                  large
                />
              </div>
            )}
          </div>

          <aside className="flex flex-col gap-4 desktop:sticky desktop:top-28 desktop:col-start-2 desktop:row-span-3 desktop:row-start-1">
            <div className="card flex flex-col gap-6 p-6">
              <div className="flex flex-col gap-3">
                <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-text-muted">
                  {t(
                    students.length === 1
                      ? "achievements.student"
                      : "achievements.students",
                  )}
                </h2>
                <ul className="flex flex-col gap-3">
                  {students.map((student) => (
                    <li key={student} className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-onBrand"
                      >
                        {getInitials(student)}
                      </span>
                      <span className="font-semibold text-text-primary">
                        {student}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {details.length > 0 && (
                <dl className="flex flex-col gap-4 border-t border-surface-border pt-6">
                  {details.map((detail) => (
                    <div key={detail.key} className="flex items-start gap-3">
                      <i
                        aria-hidden="true"
                        className={`${detail.icon} mt-0.5 text-lg text-primary`}
                      ></i>
                      <div className="flex min-w-0 flex-col">
                        <dt className="text-xs text-text-muted">
                          {t(`achievements.details.${detail.key}`)}
                        </dt>
                        <dd className="text-sm font-medium text-text-primary">
                          {detail.value}
                        </dd>
                      </div>
                    </div>
                  ))}
                </dl>
              )}

              {links.length > 0 && (
                <div className="flex flex-col gap-2 border-t border-surface-border pt-6">
                  {links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between gap-3 rounded-2xl border border-surface-border bg-surface-1/60 px-4 py-3 text-sm font-medium text-text-primary no-underline transition-colors hover:border-primary/50 hover:text-primary"
                    >
                      {link.label}
                      <i
                        aria-hidden="true"
                        className="ri-arrow-right-up-line transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      ></i>
                    </a>
                  ))}
                </div>
              )}

              <ShareButton title={title} text={summary} />
            </div>
          </aside>

          <div className="flex flex-col gap-8 desktop:col-start-1 desktop:row-start-3">
            {description.length > 0 && (
              <div className="flex flex-col gap-4">
                <h2 className="text-2xl font-semibold text-text-primary">
                  {t("achievements.story")}
                </h2>
                {description.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-base leading-relaxed text-text-secondary sm:text-lg"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            )}

            {skills.length > 0 && (
              <div className="flex flex-col gap-3">
                <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-text-muted">
                  {t("achievements.skills")}
                </h2>
                <ul className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-primary/15 bg-primaryOverlay px-3 py-1 text-xs font-medium text-primary"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </article>

      {others.length > 0 && (
        <aside className="container-page mt-20 flex flex-col gap-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl font-bold text-text-primary">
              {t("achievements.moreTitle")}{" "}
              <span className="text-gradient">
                {t("achievements.moreHighlight")}
              </span>
            </h2>
            <BackLink />
          </div>
          <div className="grid w-full gap-6 sm:grid-cols-2 desktop:grid-cols-3">
            {others.map((other, index) => (
              <AchievementCard
                key={other.slug}
                achievement={other}
                index={index}
                revealed
              />
            ))}
          </div>
        </aside>
      )}
    </main>
  );
}

export default AchievementPage;
