import { useEffect, useState, useCallback, useRef } from 'react';
import { complaintService } from '../../services/complaintService';
import StatusBadge from '../common/StatusBadge';
import Loader from '../common/Loader';
import EmptyState from '../common/EmptyState';
import { formatDateTime } from '../../utils/formatDate';
import { focusFirstInvalidField } from '../../utils/validation';

const ComplaintsView = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [fieldErrors, setFieldErrors] = useState({});
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [attachment, setAttachment] = useState(null);
  const formRef = useRef(null);

  const fetchComplaints = useCallback(async () => {
    setLoading(true);
    try {
      const res = await complaintService.getMyComplaints();
      setComplaints(res.data?.data?.complaints || []);
    } catch (err) {
      setError(err.message || 'Failed to load complaints.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchComplaints();
  }, [fetchComplaints]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const errs = {};
    if (!subject.trim()) errs.subject = 'Subject is required.';
    else if (subject.trim().length < 5) errs.subject = 'Subject must be at least 5 characters.';
    if (!description.trim()) errs.description = 'Description is required.';
    else if (description.trim().length < 10) errs.description = 'Description must be at least 10 characters.';

    setFieldErrors(errs);
    if (Object.keys(errs).length > 0) {
      focusFirstInvalidField(formRef.current);
      return;
    }

    const fd = new FormData();
    fd.append('subject', subject.trim());
    fd.append('description', description.trim());
    if (attachment) fd.append('attachment', attachment);

    setSubmitting(true);
    try {
      await complaintService.createComplaint(fd);
      setSuccess('Complaint submitted successfully. An administrator will review it.');
      setSubject('');
      setDescription('');
      setAttachment(null);
      e.target.reset();
      fetchComplaints();
    } catch (err) {
      setError(err.message || 'Failed to submit complaint.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h3 className="fw-bold mb-3">Complaints & Support</h3>

      <div className="row g-4">
        <div className="col-lg-5">
          <div className="dm-card p-4">
            <h5 className="mb-3">Submit a Complaint</h5>
            {error && <div className="alert alert-danger py-2 small">{error}</div>}
            {success && <div className="alert alert-success py-2 small">{success}</div>}

            <form ref={formRef} onSubmit={handleSubmit} noValidate>
              <div className="mb-3">
                <label className="form-label">Subject *</label>
                <input
                  type="text"
                  className={`form-control ${fieldErrors.subject ? 'is-invalid' : ''}`}
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    if (fieldErrors.subject) setFieldErrors((p) => ({ ...p, subject: '' }));
                  }}
                  minLength={5}
                  maxLength={150}
                  required
                />
                {fieldErrors.subject && (
                  <div className="invalid-feedback">{fieldErrors.subject}</div>
                )}
              </div>
              <div className="mb-3">
                <label className="form-label">Description *</label>
                <textarea
                  className={`form-control ${fieldErrors.description ? 'is-invalid' : ''}`}
                  rows="4"
                  value={description}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    if (fieldErrors.description) setFieldErrors((p) => ({ ...p, description: '' }));
                  }}
                  minLength={10}
                  maxLength={2000}
                  required
                />
                {fieldErrors.description && (
                  <div className="invalid-feedback">{fieldErrors.description}</div>
                )}
              </div>
              <div className="mb-3">
                <label className="form-label">Optional Attachment (PDF, JPG, PNG — Max 5MB)</label>
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  className="form-control form-control-sm"
                  onChange={(e) => setAttachment(e.target.files[0] || null)}
                />
              </div>
              <button type="submit" className="btn btn-dm-primary w-100" disabled={submitting}>
                {submitting ? 'Submitting...' : 'Submit Complaint'}
              </button>
            </form>
          </div>
        </div>

        <div className="col-lg-7">
          <h5 className="mb-3">My Submitted Complaints</h5>
          {loading ? (
            <Loader />
          ) : complaints.length === 0 ? (
            <EmptyState
              icon="bi-chat-square-text"
              title="No complaints submitted"
              description="Any complaints you submit will be tracked here."
            />
          ) : (
            <div className="d-flex flex-column gap-3">
              {complaints.map((c) => (
                <div className="dm-card p-3" key={c._id}>
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <div>
                      <span className="small text-muted fw-semibold">{c.complaintRef}</span>
                      <h6 className="mb-0">{c.subject}</h6>
                    </div>
                    <StatusBadge status={c.status} />
                  </div>
                  <p className="small text-muted mb-2">{c.description}</p>
                  {c.adminNotes && (
                    <div className="alert alert-light border py-2 px-3 small mb-2">
                      <strong>Admin Note:</strong> {c.adminNotes}
                    </div>
                  )}
                  <div className="d-flex justify-content-between align-items-center small text-muted">
                    <span>Submitted: {formatDateTime(c.createdAt)}</span>
                    {c.attachment?.fileName && (
                      <a
                        href={complaintService.getAttachmentUrl(c._id)}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <i className="bi bi-paperclip me-1" />
                        View Attachment
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ComplaintsView;
