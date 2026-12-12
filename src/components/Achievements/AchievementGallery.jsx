import { useState } from "react";
import PropTypes from "prop-types";
import { Image } from "antd";
import { useLanguage } from "../../context/language";

// One large photo with thumbnails below it. Clicking the photo opens a full-screen viewer.
function AchievementGallery({ images, title }) {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const current = images[active];

  return (
    <div className="flex flex-col gap-3">
      <button
        type="button"
        onClick={() => setIsPreviewOpen(true)}
        aria-label={t("achievements.gallery.open", {
          index: active + 1,
          total: images.length,
        })}
        className="group relative block h-56 w-full overflow-hidden rounded-3xl border border-surface-border bg-surface-1 shadow-card sm:h-72 desktop:h-[clamp(220px,34vh,340px)]"
      >
        {/* A blurred copy fills the frame, so portrait photos and scanned diplomas show in full. */}
        <img
          src={current}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl"
        />
        <img
          key={current}
          src={current}
          alt={t("achievements.gallery.alt", { title, index: active + 1 })}
          decoding="async"
          className="relative h-full w-full animate-fade-up object-contain transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        />

        <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-0.5">
          <i aria-hidden="true" className="ri-zoom-in-line"></i>
          {t("achievements.gallery.fullSize")}
        </span>
        {images.length > 1 && (
          <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/50 px-2.5 py-1 font-mono text-[11px] text-white/90 backdrop-blur-md">
            {active + 1} / {images.length}
          </span>
        )}
      </button>

      {images.length > 1 && (
        <ul className="flex gap-3 overflow-x-auto pb-1">
          {images.map((image, index) => (
            <li key={image} className="shrink-0">
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-label={t("achievements.gallery.show", { index: index + 1 })}
                aria-current={index === active}
                className={`block h-12 w-16 overflow-hidden rounded-lg border-2 bg-surface-1 transition-all duration-300 sm:h-14 sm:w-20 ${
                  index === active
                    ? "border-primary"
                    : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <img
                  src={image}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      )}

      <Image.PreviewGroup
        items={images}
        styles={{
          popup: {
            mask: {
              backgroundColor: "rgb(0 0 0 / 0.88)",
              backdropFilter: "blur(8px)",
            },
          },
        }}
        preview={{
          open: isPreviewOpen,
          onOpenChange: (open) => setIsPreviewOpen(open),
          current: active,
          onChange: (index) => setActive(index),
        }}
      />
    </div>
  );
}

AchievementGallery.propTypes = {
  images: PropTypes.arrayOf(PropTypes.string).isRequired,
  title: PropTypes.string.isRequired,
};

export default AchievementGallery;
