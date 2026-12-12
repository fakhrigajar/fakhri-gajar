import PropTypes from "prop-types";
import GridPattern from "../Custom/GridPattern";
import { cn } from "../../lib/utils";
import { getCategoryIcon, getTier } from "../../lib/achievements";

// The medal shown in place of a photo, colored by the place the student took.
function AchievementCover({ award, place, category, large = false, className }) {
  const icon = place ? "ri-trophy-fill" : getCategoryIcon(category);

  return (
    <div
      className={cn(
        "achievement-cover relative isolate flex h-full w-full flex-col items-center justify-center overflow-hidden",
        `tier-${getTier(place)}`,
        large ? "gap-6" : "gap-4",
        className,
      )}
    >
      <GridPattern
        width={large ? 48 : 28}
        height={large ? 48 : 28}
        className="-z-10 fill-transparent stroke-text-subtle/25 [mask-image:radial-gradient(circle_at_center,white,transparent_70%)]"
      />

      {place && (
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute -z-10 select-none font-display font-bold leading-none text-text-primary/[0.04]",
            large
              ? "-bottom-10 right-4 text-[220px] sm:text-[280px]"
              : "-bottom-6 right-2 text-[130px]",
          )}
        >
          {place}
        </span>
      )}

      <span
        className={cn(
          "relative flex items-center justify-center",
          large ? "h-36 w-36" : "h-24 w-24",
        )}
      >
        <span
          aria-hidden="true"
          className="medal-ring absolute inset-0 animate-spin-slow rounded-full"
        ></span>
        <span
          className={cn(
            "medal flex items-center justify-center rounded-full transition-transform duration-500 group-hover:rotate-[-10deg] group-hover:scale-105",
            large ? "h-28 w-28 text-5xl" : "h-[72px] w-[72px] text-3xl",
          )}
        >
          <i aria-hidden="true" className={icon}></i>
        </span>
      </span>

      <span
        className={cn(
          "max-w-[85%] text-center font-mono uppercase tracking-[0.2em] text-text-secondary",
          large ? "text-xs sm:text-sm" : "text-[11px]",
        )}
      >
        {award}
      </span>
    </div>
  );
}

AchievementCover.propTypes = {
  award: PropTypes.string.isRequired,
  place: PropTypes.number,
  category: PropTypes.string,
  large: PropTypes.bool,
  className: PropTypes.string,
};

export default AchievementCover;
