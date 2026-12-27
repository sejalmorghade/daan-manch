import { useEffect, useState, useCallback } from 'react';
import { complaintService } from '../../services/complaintService';
import StatusBadge from '../../components/common/StatusBadge';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import { formatDateTime } from '../../utils/formatDate';

const ComplaintManagement = () => {
  const [complaints, setComplaints] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [msg, setMsg] = useState('');
  const [notesMap, setNotesMap] = useState({});

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await complaintService.getAllComplaintsAdmin({
        status: statusFilter || undefined,
        limit: 50
      });
      setComplaints(res.data?.data?.complaints || []);
    } catch (err) {
      setError(err.message || 'Failed to load complaints.');
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    load();
  }, [load]);

  const handleStatusUpdate = async (complaintId, status) => {
    setError('');
    setMsg('');
    try {
      await complaintService.updateStatus(complaintId, {
        status,
        adminNotes: notesMap[complaintId] ?? undefined
      });
      setMsg(`Complaint updated to ${status}.`);
      load();
    } catch (err) {
      setError(err.message || 'Failed to update complaint.');
    }
  };

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <h3 className="fw-bold mb-0">Complaint Management</h3>
        <select
          className="form-select form-select-sm"
          style={{ width: '180px' }}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="in_progress">In Progress</option>
          <option value="resolved">Resolved</option>
        </select>
      </div>

      {msg && <div className="alert alert-success py-2 small">{msg}</div>}
      {error && <div className="alert alert-danger py-2 small">{error}</div>}

      {loading ? (
        <Loader />
      ) : complaints.length === 0 ? (
        <EmptyState
          icon="bi-check-circle"
          title="No complaints found"
          description="No complaints match the selected filter."
        />
      ) : (
        <div className="d-flex flex-column gap-3">
          {complaints.map((c) => (
            <div className="dm-card p-4" key={c._id}>
              <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2">
                <div>
                  <span className="small text-muted fw-semibold">{c.complaintRef}</span>
                  <h5 className="mb-0">{c.subject}</h5>
                  <small className="text-muted">
                    By: {c.submittedBy?.ngoProfile?.organizationName || c.submittedBy?.fullName} (
                    {c.submittedByRole}) | {formatDateTime(c.createdAt)}
                  </small>
                </div>
                <StatusBadge status={c.status} />
              </div>

              <p className="small mb-3">{c.description}</p>

              {c.attachment?.fileName && (
                <div className="mb-3">
                  <a
                    href={complaintService.getAttachmentUrl(c._id)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-sm btn-outline-secondary"
                  >
                    <i className="bi bi-paperclip me-1" /> View Attachment ({c.attachment.fileName})
                  </a>
                </div>
              )}

              <div className="d-flex flex-wrap align-items-center gap-2 pt-2 border-top">
                <input
                  type="text"
                  className="form-control form-control-sm"
                  style={{ maxWidth: '320px' }}
                  placeholder="Admin resolution notes..."
                  value={notesMap[c._id] !== undefined ? notesMap[c._id] : c.adminNotes || ''}
                  onChange={(e) => setNotesMap((prev) => ({ ...prev, [c._id]: e.target.value }))}
                />
                {c.status !== 'in_progress' && (
                  <button
                    onClick={() => handleStatusUpdate(c._id, 'in_progress')}
                    className="btn btn-sm btn-outline-primary"
                  >
                    Mark In Progress
                  </button>
                )}
                {c.status !== 'resolved' && (
                  <button
                    onClick={() => handleStatusUpdate(c._id, 'resolved')}
                    className="btn btn-sm btn-success"
                  >
                    Mark Resolved
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ComplaintManagement;
