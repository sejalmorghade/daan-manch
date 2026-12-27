import { formatProgressLabel } from '../../utils/formatDate';

const STATUS_BADGE_MAP = {
  pending: 'bg-warning text-dark',
  accepted: 'bg-success text-white',
  approved: 'bg-success text-white',
  rejected: 'bg-danger text-white',
  suspended: 'bg-secondary text-white',
  active: 'bg-success text-white',
  donation_created: 'bg-secondary text-white',
  request_accepted: 'bg-success text-white',
  pickup_scheduled: 'bg-primary text-white',
  collected: 'bg-primary text-white',
  distributed: 'bg-success text-white',
  in_progress: 'bg-primary text-white',
  resolved: 'bg-success text-white'
};

const StatusBadge = ({ status }) => {
  const badgeClass = STATUS_BADGE_MAP[status] || 'bg-secondary text-white';
  return <span className={`badge rounded-pill px-2 py-1 ${badgeClass}`}>{formatProgressLabel(status)}</span>;
};

export default StatusBadge;
