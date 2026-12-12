import PropTypes from "prop-types";
import { cn } from "../../lib/utils";
import { getInitials } from "../../lib/achievements";

function StudentAvatars({ students, max = 3, className }) {
  const visible = students.slice(0, max);
  const hidden = students.length - visible.length;

  return (
    <span aria-hidden="true" className={cn("flex -space-x-2", className)}>
      {visible.map((student) => (
        <span
          key={student}
          className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-surface-card bg-primaryOverlay text-[11px] font-semibold text-primary"
        >
          {getInitials(student)}
        </span>
      ))}
      {hidden > 0 && (
        <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-surface-card bg-surface-1 text-[11px] font-semibold text-text-muted">
          +{hidden}
        </span>
      )}
    </span>
  );
}

StudentAvatars.propTypes = {
  students: PropTypes.arrayOf(PropTypes.string).isRequired,
  max: PropTypes.number,
  className: PropTypes.string,
};

export default StudentAvatars;
