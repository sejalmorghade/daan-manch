import { useEffect, useState, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { donationService } from '../../services/donationService';
import { feedbackService } from '../../services/feedbackService';
import DonationStatusTimeline from '../../components/donation/DonationStatusTimeline';
import RescheduleHistory from '../../components/donation/RescheduleHistory';
import StatusBadge from '../../components/common/StatusBadge';
import Loader from '../../components/common/Loader';
import { formatDate, formatDateTime } from '../../utils/formatDate';
import { PICKUP_TIME_SLOTS } from '../../utils/constants';

const DonationDetails = () => {
  const { donationId } = useParams();
  const [donation, setDonation] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [msg, setMsg] = useState('');

  // Reschedule state
  const [newDate, setNewDate] = useState('');
  const [dateError, setDateError] = useState('');
  const [newTimeSlot, setNewTimeSlot] = useState(PICKUP_TIME_SLOTS[0]);
  const [rescheduleReason, setRescheduleReason] = useState('');
  const [rescheduling, setRescheduling] = useState(false);

  // Feedback state
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submittingFeedback, setSubmittingFeedback] = useState(false);

  const loadDetails = useCallback(async () => {
    setLoading(true);
    try {
      const res = await donationService.getDonationById(donationId);
      setDonation(res.data?.data?.donation);
      setFeedback(res.data?.data?.feedback || null);
    } catch (err) {
      setError(err.message || 'Failed to load donation details.');
    } finally {
      setLoading(false);
    }
  }, [donationId]);

  useEffect(() => {
    loadDetails();
  }, [loadDetails]);

  const handleReschedule = async (e) => {
    e.preventDefault();
    setError('');
    setMsg('');
    if (!newDate) {
      setDateError('Pickup date is required.');
      return;
    }
    setDateError('');
    setRescheduling(true);
    try {
      await donationService.updatePickupSchedule(donationId, {
        date: newDate,
        timeSlot: newTimeSlot,
        reason: rescheduleReason
      });
      setMsg('Pickup schedule updated successfully.');
      setRescheduleReason('');
      await loadDetails();
    } catch (err) {
      setError(err.message || 'Failed to update pickup schedule.');
    } finally {
      setRescheduling(false);
    }
  };

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMsg('');
    setSubmittingFeedback(true);
    try {
      await feedbackService.submitFeedback({
        donationId,
        rating: Number(rating),
        comment
      });
      setMsg('Thank you! Your feedback has been recorded.');
      await loadDetails();
    } catch (err) {
      setError(err.message || 'Failed to submit feedback.');
    } finally {
      setSubmittingFeedback(false);
    }
  };

  if (loading) return <Loader />;
  if (!donation) return <div className="alert alert-danger">{error || 'Donation not found.'}</div>;

  const canReschedule =
    donation.requestStatus === 'accepted' &&
    ['request_accepted', 'pickup_scheduled'].includes(donation.currentProgress);

  const canSubmitFeedback = donation.currentProgress === 'distributed' && !feedback;

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <div>
          <Link to="/donor/donations" className="small text-muted">
            ← Back to My Donations
          </Link>
          <h3 className="fw-bold mb-0 mt-1">Donation {donation.donationRef}</h3>
        </div>
        <div className="d-flex gap-2">
          <StatusBadge status={donation.requestStatus} />
          <StatusBadge status={donation.currentProgress} />
        </div>
      </div>

      {msg && <div className="alert alert-success py-2 small">{msg}</div>}
      {error && <div className="alert alert-danger py-2 small">{error}</div>}

      {/* Progress Timeline */}
      <div className="dm-card p-4 mb-4">
        <h5 className="mb-2">Donation Progress</h5>
        <DonationStatusTimeline
          currentProgress={donation.currentProgress}
          statusHistory={donation.statusHistory}
        />
      </div>

      <div className="row g-4 mb-4">
        {/* Recipient & Pickup Summary */}
        <div className="col-md-6">
          <div className="dm-card p-4 h-100">
            <h5 className="mb-3">Recipient & Pickup Details</h5>
            <p className="mb-1">
              <strong>Recipient:</strong> {donation.recipient?.displayName} (
              {donation.recipient?.role === 'ngo' ? 'NGO' : 'Individual Beneficiary'})
            </p>
            <p className="mb-3 small text-muted">City: {donation.recipient?.city}</p>

            <p className="mb-1">
              <strong>Pickup Address:</strong>
            </p>
            <p className="small text-muted mb-3">
              {donation.pickupAddress?.fullAddress}
              {donation.pickupAddress?.landmark ? `, ${donation.pickupAddress.landmark}` : ''},{' '}
              {donation.pickupAddress?.city}, {donation.pickupAddress?.state} -{' '}
              {donation.pickupAddress?.postalCode}
            </p>

            <p className="mb-1 small">
              <strong>Preferred Pickup:</strong> {formatDate(donation.preferredPickup?.date)} (
              {donation.preferredPickup?.timeSlot})
            </p>
            {donation.confirmedPickup?.date && (
              <p className="mb-0 small text-success fw-semibold">
                <strong>Confirmed Pickup:</strong> {formatDate(donation.confirmedPickup.date)} (
                {donation.confirmedPickup.timeSlot})
              </p>
            )}
          </div>
        </div>

        {/* Reschedule Pickup or Feedback */}
        <div className="col-md-6">
          {canReschedule && (
            <div className="dm-card p-4 h-100">
              <h5 className="mb-3">Confirm / Reschedule Pickup</h5>
              <form onSubmit={handleReschedule} noValidate>
                <div className="mb-2">
                  <label className="form-label small">Pickup Date *</label>
                  <input
                    type="date"
                    className={`form-control form-control-sm ${dateError ? 'is-invalid' : ''}`}
                    min={new Date().toISOString().split('T')[0]}
                    value={newDate}
                    onChange={(e) => {
                      setNewDate(e.target.value);
                      if (dateError) setDateError('');
                    }}
                    required
                  />
                  {dateError && <div className="invalid-feedback">{dateError}</div>}
                </div>
                <div className="mb-2">
                  <label className="form-label small">Time Slot *</label>
                  <select
                    className="form-select form-select-sm"
                    value={newTimeSlot}
                    onChange={(e) => setNewTimeSlot(e.target.value)}
                  >
                    {PICKUP_TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label small">Note / Reason</label>
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    value={rescheduleReason}
                    onChange={(e) => setRescheduleReason(e.target.value)}
                    placeholder="Optional note for recipient"
                  />
                </div>
                <button type="submit" className="btn btn-sm btn-dm-primary" disabled={rescheduling}>
                  {rescheduling ? 'Updating...' : 'Save Pickup Schedule'}
                </button>
              </form>
            </div>
          )}

          {canSubmitFeedback && (
            <div className="dm-card p-4 h-100">
              <h5 className="mb-3">Rate Your Donation Experience</h5>
              <form onSubmit={handleFeedbackSubmit}>
                <div className="mb-3">
                  <label className="form-label small">Rating (1 to 5 Stars) *</label>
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
                  <label className="form-label small">Optional Comment</label>
                  <textarea
                    className="form-control form-control-sm"
                    rows="2"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn-sm btn-dm-primary"
                  disabled={submittingFeedback}
                >
                  {submittingFeedback ? 'Submitting...' : 'Submit Feedback'}
                </button>
              </form>
            </div>
          )}

          {feedback && (
            <div className="dm-card p-4 h-100">
              <h5 className="mb-2">Your Feedback</h5>
              <p className="mb-1 text-warning fs-5">
                {'★'.repeat(feedback.rating)}
                {'☆'.repeat(5 - feedback.rating)}
              </p>
              {feedback.comment && <p className="small text-muted mb-1">{feedback.comment}</p>}
              <small className="text-muted">Submitted on {formatDateTime(feedback.createdAt)}</small>
            </div>
          )}

          {!canReschedule && !canSubmitFeedback && !feedback && (
            <div className="dm-card p-4 h-100 d-flex align-items-center justify-content-center text-muted small">
              {donation.requestStatus === 'pending'
                ? 'Awaiting recipient acceptance. Pickup scheduling will be available once accepted.'
                : 'No pending donor actions at this stage.'}
            </div>
          )}
        </div>
      </div>

      {/* Donated Items */}
      <div className="dm-card p-4">
        <h5 className="mb-3">Donated Items ({donation.items?.length || 0})</h5>
        <div className="table-responsive">
          <table className="table table-sm align-middle mb-0">
            <thead>
              <tr>
                <th>Item</th>
                <th>Category</th>
                <th>Quantity</th>
                <th>Condition</th>
                <th>Photo</th>
              </tr>
            </thead>
            <tbody>
              {donation.items?.map((item) => (
                <tr key={item._id}>
                  <td>
                    <div className="fw-semibold">{item.itemName}</div>
                    {item.description && <small className="text-muted">{item.description}</small>}
                  </td>
                  <td className="small">
                    {item.categoryName} / {item.subcategoryName}
                  </td>
                  <td className="small">
                    {item.quantity} {item.unit}
                  </td>
                  <td className="small">{item.condition}</td>
                  <td>
                    {item.photo?.filePath ? (
                      <a
                        href={donationService.getItemPhotoUrl(donation._id, item._id)}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-sm btn-outline-secondary"
                      >
                        View Photo
                      </a>
                    ) : (
                      <span className="text-muted small">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <RescheduleHistory history={donation.rescheduleHistory} />
    </div>
  );
};

export default DonationDetails;
