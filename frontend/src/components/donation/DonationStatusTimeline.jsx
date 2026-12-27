import { PROGRESS_MILESTONES } from '../../utils/constants';
import { formatDateTime } from '../../utils/formatDate';

const DonationStatusTimeline = ({ currentProgress, statusHistory = [] }) => {
  const currentIndex = PROGRESS_MILESTONES.findIndex((m) => m.key === currentProgress);

  const getTimestampFor = (key) => {
    const entry = [...statusHistory].reverse().find((h) => h.status === key);
    return entry ? formatDateTime(entry.updatedAt) : null;
  };

  return (
    <ul className="dm-timeline">
      {PROGRESS_MILESTONES.map((step, idx) => {
        const isCompleted = idx < currentIndex || (idx === currentIndex && currentProgress === 'distributed');
        const isCurrent = idx === currentIndex && currentProgress !== 'distributed';
        const ts = getTimestampFor(step.key);

        return (
          <li
            key={step.key}
            className={`dm-timeline-step ${isCompleted ? 'completed' : ''} ${
              isCurrent ? 'current' : ''
            }`}
          >
            <span className="dm-timeline-dot">
              {isCompleted ? <i className="bi bi-check-lg" /> : idx + 1}
            </span>
            <div>
              <span className="dm-timeline-label">{step.label}</span>
              {ts && <small className="text-muted d-block" style={{ fontSize: '0.7rem' }}>{ts}</small>}
            </div>
          </li>
        );
      })}
    </ul>
  );
};

export default DonationStatusTimeline;
