import { about } from "../../data/constants";
import { useLanguage } from "../../context/language";

const currentYear = new Date().getFullYear();

function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative border-t border-surface-border/70 bg-surface-1/50 backdrop-blur-sm">
      <div className="container-page flex flex-col items-center gap-3 pb-24 pt-6 text-sm text-text-muted sm:pb-6">
        <p className="text-center">
          {t("footer.rights", { year: currentYear, name: about.name })}
        </p>
      </div>
    </footer>
  );
}

export default Footer;
