import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { donationService } from '../../services/donationService';
import StatusBadge from '../../components/common/StatusBadge';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import { formatDate } from '../../utils/formatDate';

const RecipientRequests = ({ roleType }) => {
  const baseRoute = roleType === 'ngo' ? '/ngo' : '/beneficiary';
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [msg, setMsg] = useState('');
  const [acceptingId, setAcceptingId] = useState(null);

  const loadRequests = useCallback(async () => {
    setLoading(true);
    try {
      const res = await donationService.getRecipientRequests({ requestStatus: 'pending', limit: 50 });
      setRequests(res.data?.data?.donations || []);
    } catch (err) {
      setError(err.message || 'Failed to load pending requests.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadRequests();
  }, [loadRequests]);

  const handleAccept = async (donationId) => {
    setError('');
    setMsg('');
    setAcceptingId(donationId);
    try {
      await donationService.acceptRequest(donationId);
      setMsg('Donation request accepted! You can now coordinate pickup.');
      loadRequests();
    } catch (err) {
      setError(err.message || 'Failed to accept request.');
    } finally {
      setAcceptingId(null);
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <h3 className="fw-bold mb-1">Incoming Donation Requests</h3>
      <p className="text-muted small mb-4">
        Review pending donation requests assigned to you and accept them to begin pickup
        coordination.
      </p>

      {msg && <div className="alert alert-success py-2 small">{msg}</div>}
      {error && <div className="alert alert-danger py-2 small">{error}</div>}

      {requests.length === 0 ? (
        <EmptyState
          icon="bi-inbox"
          title="No pending donation requests"
          description="All assigned requests have been accepted or none have been received yet."
        />
      ) : (
        <div className="dm-card p-3">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead>
                <tr>
                  <th>Reference</th>
                  <th>Donor</th>
                  <th>Items</th>
                  <th>Pickup Location</th>
                  <th>Preferred Pickup</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((r) => (
                  <tr key={r._id}>
                    <td className="fw-semibold">{r.donationRef}</td>
                    <td>{r.donor?.fullName}</td>
                    <td className="small">{r.items?.length || 0} item(s)</td>
                    <td className="small text-muted">
                      {r.pickupAddress?.city} - {r.pickupAddress?.postalCode}
                    </td>
                    <td className="small">
                      {formatDate(r.preferredPickup?.date)} ({r.preferredPickup?.timeSlot})
                    </td>
                    <td>
                      <StatusBadge status={r.requestStatus} />
                    </td>
                    <td>
                      <div className="d-flex gap-2">
                        <button
                          onClick={() => handleAccept(r._id)}
                          className="btn btn-sm btn-success"
                          disabled={acceptingId === r._id}
                        >
                          {acceptingId === r._id ? 'Accepting...' : 'Accept'}
                        </button>
                        <Link
                          to={`${baseRoute}/requests/${r._id}`}
                          className="btn btn-sm btn-dm-outline"
                        >
                          Details
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecipientRequests;
