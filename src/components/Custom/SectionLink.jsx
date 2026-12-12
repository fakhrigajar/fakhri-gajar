import PropTypes from "prop-types";
import { Link, useLocation } from "react-router";
import { useLanguage } from "../../context/language";
import { stripLanguage } from "../../i18n/languages";

// Links to a section of the home page: an in-page anchor there, a route change from other pages.
function SectionLink({ hash, ...props }) {
  const { pathname } = useLocation();
  const { homePath } = useLanguage();

  if (stripLanguage(pathname) === "/") return <a href={hash} {...props} />;
  return <Link to={`${homePath}${hash}`} {...props} />;
}

SectionLink.propTypes = {
  hash: PropTypes.string.isRequired,
};

export default SectionLink;
