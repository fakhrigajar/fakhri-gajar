import PropTypes from "prop-types";
import { toast } from "react-toastify";
import { useLanguage } from "../../context/language";

// Opens the device's share sheet where there is one, and copies the link otherwise.
function ShareButton({ title, text }) {
  const { t } = useLanguage();

  const share = async () => {
    const url = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
      } catch {
        // The visitor closed the share sheet.
      }
      return;
    }

    try {
      await navigator.clipboard.writeText(url);
      toast.success(t("achievements.linkCopied"));
    } catch {
      toast.error(t("achievements.copyFailed"));
    }
  };

  return (
    <button type="button" onClick={share} className="btn btn-primary w-full">
      <i aria-hidden="true" className="ri-share-forward-line text-base"></i>
      {t("achievements.share")}
    </button>
  );
}

ShareButton.propTypes = {
  title: PropTypes.string.isRequired,
  text: PropTypes.string,
};

export default ShareButton;
