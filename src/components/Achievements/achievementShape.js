import PropTypes from "prop-types";

export const achievementShape = PropTypes.shape({
  slug: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  award: PropTypes.string.isRequired,
  place: PropTypes.number,
  category: PropTypes.string,
  students: PropTypes.arrayOf(PropTypes.string).isRequired,
  team: PropTypes.string,
  ranking: PropTypes.string,
  event: PropTypes.string,
  organizer: PropTypes.string,
  date: PropTypes.string,
  summary: PropTypes.string,
  description: PropTypes.arrayOf(PropTypes.string),
  skills: PropTypes.arrayOf(PropTypes.string),
  images: PropTypes.arrayOf(PropTypes.string),
  links: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      url: PropTypes.string.isRequired,
    }),
  ),
});
