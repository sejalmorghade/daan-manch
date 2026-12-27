import { formatDate, formatDateTime } from '../../utils/formatDate';

const RescheduleHistory = ({ history = [] }) => {
  if (!Array.isArray(history) || history.length === 0) {
    return null;
  }

  const sortedHistory = [...history].sort((a, b) => {
    const tA = a.changedAt ? new Date(a.changedAt).getTime() : 0;
    const tB = b.changedAt ? new Date(b.changedAt).getTime() : 0;
    return tA - tB;
  });

  return (
    <div className="dm-card p-4 mt-4">
      <h5 className="mb-3">Pickup Schedule & Rescheduling History</h5>
      <div className="table-responsive">
        <table className="table table-sm align-middle mb-0">
          <thead>
            <tr>
              <th>Previous Schedule</th>
              <th>Updated Schedule</th>
              <th>Changed By</th>
              <th>Reason / Note</th>
              <th>Updated At</th>
            </tr>
          </thead>
          <tbody>
            {sortedHistory.map((entry, idx) => (
              <tr key={entry._id || idx}>
                <td className="small text-muted">
                  {entry.previousSchedule?.date ? (
                    <>
                      {formatDate(entry.previousSchedule.date)} ({entry.previousSchedule.timeSlot})
                    </>
                  ) : (
                    '—'
                  )}
                </td>
                <td className="small fw-semibold">
                  {formatDate(entry.updatedSchedule?.date)} ({entry.updatedSchedule?.timeSlot})
                </td>
                <td className="small text-capitalize">{entry.changedByRole || '—'}</td>
                <td className="small text-muted">{entry.reason || '—'}</td>
                <td className="small text-muted">{formatDateTime(entry.changedAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RescheduleHistory;
