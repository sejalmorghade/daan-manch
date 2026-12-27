import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { donationService } from '../../services/donationService';
import StatusBadge from '../../components/common/StatusBadge';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import Pagination from '../../components/common/Pagination';
import { formatDate } from '../../utils/formatDate';

const MyDonations = () => {
  const [donations, setDonations] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1 });
  const [progressFilter, setProgressFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchDonations = useCallback(
    async (page = 1) => {
      setLoading(true);
      try {
        const res = await donationService.getMyDonations({
          page,
          limit: 15,
          progress: progressFilter || undefined
        });
        setDonations(res.data?.data?.donations || []);
        setPagination(res.data?.pagination || { page: 1, totalPages: 1 });
      } catch (err) {
        setError(err.message || 'Failed to load donations.');
      } finally {
        setLoading(false);
      }
    },
    [progressFilter]
  );

  useEffect(() => {
    fetchDonations(1);
  }, [fetchDonations]);

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <h3 className="fw-bold mb-0">My Donations</h3>
        <div className="d-flex gap-2">
          <select
            className="form-select form-select-sm"
            value={progressFilter}
            onChange={(e) => setProgressFilter(e.target.value)}
            style={{ width: '190px' }}
          >
            <option value="">All Progress States</option>
            <option value="donation_created">Donation Created</option>
            <option value="request_accepted">Request Accepted</option>
            <option value="pickup_scheduled">Pickup Scheduled</option>
            <option value="collected">Collected</option>
            <option value="distributed">Distributed</option>
          </select>
          <Link to="/donor/donations/new" className="btn btn-sm btn-dm-primary">
            + New Donation
          </Link>
        </div>
      </div>

      {error && <div className="alert alert-danger py-2 small">{error}</div>}

      {loading ? (
        <Loader />
      ) : donations.length === 0 ? (
        <EmptyState
          icon="bi-box2-heart"
          title="No donations found"
          description="Create your first donation to get started."
          action={
            <Link to="/donor/donations/new" className="btn btn-sm btn-dm-primary">
              Create Donation
            </Link>
          }
        />
      ) : (
        <div className="dm-card p-3">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead>
                <tr>
                  <th>Reference</th>
                  <th>Recipient</th>
                  <th>Items</th>
                  <th>Request Status</th>
                  <th>Donation Progress</th>
                  <th>Preferred Pickup</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {donations.map((d) => (
                  <tr key={d._id}>
                    <td className="fw-semibold">{d.donationRef}</td>
                    <td>
                      {d.recipient?.ngoProfile?.organizationName || d.recipient?.fullName || '—'}
                    </td>
                    <td>{d.items?.length || 0} item(s)</td>
                    <td>
                      <StatusBadge status={d.requestStatus} />
                    </td>
                    <td>
                      <StatusBadge status={d.currentProgress} />
                    </td>
                    <td className="small">
                      {formatDate(d.preferredPickup?.date)}
                      <div className="text-muted" style={{ fontSize: '0.75rem' }}>
                        {d.preferredPickup?.timeSlot}
                      </div>
                    </td>
                    <td>
                      <Link to={`/donor/donations/${d._id}`} className="btn btn-sm btn-dm-outline">
                        Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination
            page={pagination.page}
            totalPages={pagination.totalPages}
            onPageChange={fetchDonations}
          />
        </div>
      )}
    </div>
  );
};

export default MyDonations;
