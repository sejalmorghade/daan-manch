export const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
};

export const formatDateTime = (dateStr) => {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const formatProgressLabel = (status) => {
  const map = {
    donation_created: 'Donation Created',
    request_accepted: 'Request Accepted',
    pickup_scheduled: 'Pickup Scheduled',
    collected: 'Collected',
    distributed: 'Distributed',
    pending: 'Pending',
    accepted: 'Accepted',
    approved: 'Approved',
    rejected: 'Rejected',
    suspended: 'Suspended',
    active: 'Active',
    in_progress: 'In Progress',
    resolved: 'Resolved'
  };
  return map[status] || status;
};
