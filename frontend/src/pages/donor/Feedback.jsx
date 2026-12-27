import { useEffect, useState, useCallback } from 'react';
import { donationService } from '../../services/donationService';
import { feedbackService } from '../../services/feedbackService';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import { formatDate } from '../../utils/formatDate';

const Feedback = () => {
  const [eligibleDonations, setEligibleDonations] = useState([]);
  const [myFeedback, setMyFeedback] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDonation, setSelectedDonation] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [donRes, fbRes] = await Promise.all([
        donationService.getMyDonations({ progress: 'distributed', limit: 50 }),
        feedbackService.getMyFeedback()
      ]);
      const allDistributed = donRes.data?.data?.donations || [];
      setEligibleDonations(allDistributed.filter((d) => !d.feedbackSubmitted));
      setMyFeedback(fbRes.data?.data?.feedbacks || []);
    } catch (error) {
      setErr(error.message || 'Failed to load feedback data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');
    setErr('');
    if (!selectedDonation) {
      setErr('Please select a distributed donation.');
      return;
    }
    setSubmitting(true);
    try {
      await feedbackService.submitFeedback({
        donationId: selectedDonation,
        rating: Number(rating),
        comment
      });
      setMsg('Feedback submitted successfully!');
      setSelectedDonation('');
      setComment('');
      load();
    } catch (error) {
      setErr(error.message || 'Failed to submit feedback.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <h3 className="fw-bold mb-1">Donation Feedback</h3>
      <p className="text-muted small mb-4">
        Rate your overall donation experience (1–5 stars) after a donation is marked Distributed.
      </p>

      <div className="row g-4">
        <div className="col-lg-5">
          <div className="dm-card p-4">
            <h5 className="mb-3">Submit Feedback</h5>
            {msg && <div className="alert alert-success py-2 small">{msg}</div>}
            {err && <div className="alert alert-danger py-2 small">{err}</div>}

            {eligibleDonations.length === 0 ? (
              <p className="small text-muted mb-0">
                No distributed donations are currently awaiting your feedback.
              </p>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-3">
                  <label className="form-label small">Select Distributed Donation *</label>
                  <select
                    className={`form-select form-select-sm ${err && !selectedDonation ? 'is-invalid' : ''}`}
                    value={selectedDonation}
                    onChange={(e) => {
                      setSelectedDonation(e.target.value);
                      if (err) setErr('');
                    }}
                    required
                  >
                    <option value="">-- Choose Donation --</option>
                    {eligibleDonations.map((d) => (
                      <option key={d._id} value={d._id}>
                        {d.donationRef} —{' '}
                        {d.recipient?.ngoProfile?.organizationName || d.recipient?.fullName}
                      </option>
                    ))}
                  </select>
                  {err && !selectedDonation && (
                    <div className="invalid-feedback">{err}</div>
                  )}
                </div>
                <div className="mb-3">
                  <label className="form-label small">Rating (1–5 Stars) *</label>
                  <select
                    className="form-select form-select-sm"
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>
                        {n} Star{n > 1 ? 's' : ''}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label small">Comment (Optional)</label>
                  <textarea
                    className="form-control form-control-sm"
                    rows="3"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                  />
                </div>
                <button type="submit" className="btn btn-dm-primary w-100" disabled={submitting}>
                  {submitting ? 'Submitting...' : 'Submit Feedback'}
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="col-lg-7">
          <h5 className="mb-3">Submitted Feedback</h5>
          {myFeedback.length === 0 ? (
            <EmptyState
              icon="bi-star"
              title="No feedback submitted yet"
              description="Once your donations are distributed, you can rate your experience here."
            />
          ) : (
            <div className="d-flex flex-column gap-3">
              {myFeedback.map((fb) => (
                <div className="dm-card p-3" key={fb._id}>
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <strong>{fb.donation?.donationRef}</strong>
                    <span className="text-warning fs-6">
                      {'★'.repeat(fb.rating)}
                      {'☆'.repeat(5 - fb.rating)}
                    </span>
                  </div>
                  {fb.comment && <p className="small text-muted mb-1">{fb.comment}</p>}
                  <small className="text-muted">Submitted on {formatDate(fb.createdAt)}</small>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Feedback;
