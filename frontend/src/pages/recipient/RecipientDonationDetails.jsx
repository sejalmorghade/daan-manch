import { useEffect, useState, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { donationService } from '../../services/donationService';
import DonationStatusTimeline from '../../components/donation/DonationStatusTimeline';
import RescheduleHistory from '../../components/donation/RescheduleHistory';
import StatusBadge from '../../components/common/StatusBadge';
import Loader from '../../components/common/Loader';
import { formatDate } from '../../utils/formatDate';
import { PICKUP_TIME_SLOTS } from '../../utils/constants';

const RecipientDonationDetails = ({ roleType }) => {
  const { donationId } = useParams();
  const baseRoute = roleType === 'ngo' ? '/ngo' : '/beneficiary';

  const [donation, setDonation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  const [newDate, setNewDate] = useState('');
  const [dateError, setDateError] = useState('');
  const [newTimeSlot, setNewTimeSlot] = useState(PICKUP_TIME_SLOTS[0]);
  const [reason, setReason] = useState('');

  const loadDetails = useCallback(async () => {
    setLoading(true);
    try {
      const res = await donationService.getDonationById(donationId);
      setDonation(res.data?.data?.donation);
    } catch (err) {
      setError(err.message || 'Failed to load donation details.');
    } finally {
      setLoading(false);
    }
  }, [donationId]);

  useEffect(() => {
    loadDetails();
  }, [loadDetails]);

  const handleAccept = async () => {
    setBusy(true);
    setError('');
    setMsg('');
    try {
      await donationService.acceptRequest(donationId);
      setMsg('Donation request accepted! You can now confirm or reschedule pickup.');
      await loadDetails();
    } catch (err) {
      setError(err.message || 'Failed to accept request.');
    } finally {
      setBusy(false);
    }
  };

  const handleSchedule = async (e) => {
    e.preventDefault();
    setError('');
    setMsg('');
    if (!newDate) {
      setDateError('Pickup date is required.');
      return;
    }
    setDateError('');
    setBusy(true);
    try {
      await donationService.updatePickupSchedule(donationId, {
        date: newDate,
        timeSlot: newTimeSlot,
        reason
      });
      setMsg('Pickup schedule updated.');
      setReason('');
      await loadDetails();
    } catch (err) {
      setError(err.message || 'Failed to update pickup schedule.');
    } finally {
      setBusy(false);
    }
  };

  const handleCollected = async () => {
    setBusy(true);
    setError('');
    setMsg('');
    try {
      await donationService.markCollected(donationId);
      setMsg('Donation marked as Collected.');
      await loadDetails();
    } catch (err) {
      setError(err.message || 'Failed to mark collected.');
    } finally {
      setBusy(false);
    }
  };

  const handleDistributed = async () => {
    setBusy(true);
    setError('');
    setMsg('');
    try {
      await donationService.markDistributed(donationId);
      setMsg('Donation marked as Distributed.');
      await loadDetails();
    } catch (err) {
      setError(err.message || 'Failed to mark distributed.');
    } finally {
      setBusy(false);
    }
  };

  if (loading) return <Loader />;
  if (!donation) return <div className="alert alert-danger">{error || 'Donation not found.'}</div>;

  const canAccept = donation.requestStatus === 'pending';
  const canSchedule =
    donation.requestStatus === 'accepted' &&
    ['request_accepted', 'pickup_scheduled'].includes(donation.currentProgress);
  const canCollect =
    donation.requestStatus === 'accepted' &&
    ['request_accepted', 'pickup_scheduled'].includes(donation.currentProgress);
  const canDistribute = donation.currentProgress === 'collected';

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <div>
          <Link to={`${baseRoute}/donations`} className="small text-muted">
            ← Back to Donations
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

      <div className="dm-card p-4 mb-4">
        <h5 className="mb-2">Progress Timeline</h5>
        <DonationStatusTimeline
          currentProgress={donation.currentProgress}
          statusHistory={donation.statusHistory}
        />
      </div>

      <div className="row g-4 mb-4">
        <div className="col-md-6">
          <div className="dm-card p-4 h-100">
            <h5 className="mb-3">Donor & Pickup Information</h5>
            <p className="mb-1">
              <strong>Donor:</strong> {donation.donor?.fullName}
            </p>
            <p className="mb-3 small text-muted">
              Contact: {donation.donor?.phone} | {donation.donor?.email}
            </p>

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

        <div className="col-md-6">
          <div className="dm-card p-4 h-100">
            <h5 className="mb-3">Recipient Actions</h5>

            {canAccept && (
              <div className="mb-3">
                <p className="small text-muted">
                  This donation request is pending your acceptance.
                </p>
                <button onClick={handleAccept} className="btn btn-success" disabled={busy}>
                  {busy ? 'Accepting...' : 'Accept Donation Request'}
                </button>
              </div>
            )}

            {canSchedule && (
              <form onSubmit={handleSchedule} className="mb-4 pb-3 border-bottom" noValidate>
                <h6 className="small fw-bold mb-2">Confirm / Reschedule Pickup</h6>
                <div className="row g-2 mb-2">
                  <div className="col-6">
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
                  <div className="col-6">
                    <select
                      className="form-select form-select-sm"
                      value={newTimeSlot}
                      onChange={(e) => setNewTimeSlot(e.target.value)}
                    >
                      {PICKUP_TIME_SLOTS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <input
                  type="text"
                  className="form-control form-control-sm mb-2"
                  placeholder="Optional note / reason"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                />
                <button type="submit" className="btn btn-sm btn-dm-outline" disabled={busy}>
                  Confirm / Update Pickup
                </button>
              </form>
            )}

            {canCollect && (
              <div className="mb-3">
                <button onClick={handleCollected} className="btn btn-dm-primary" disabled={busy}>
                  <i className="bi bi-box-seam me-1" /> Mark as Collected
                </button>
              </div>
            )}

            {canDistribute && (
              <div className="mb-3">
                <button onClick={handleDistributed} className="btn btn-success" disabled={busy}>
                  <i className="bi bi-check2-circle me-1" /> Mark as Distributed
                </button>
              </div>
            )}

            {donation.currentProgress === 'distributed' && (
              <div className="alert alert-success small mb-0">
                This donation has been collected and distributed. Thank you!
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="dm-card p-4">
        <h5 className="mb-3">Donated Items</h5>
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

export default RecipientDonationDetails;
