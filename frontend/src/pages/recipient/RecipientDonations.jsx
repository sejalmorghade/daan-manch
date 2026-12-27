import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { donationService } from '../../services/donationService';
import StatusBadge from '../../components/common/StatusBadge';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import { formatDate } from '../../utils/formatDate';

const RecipientDonations = ({ roleType, historyOnly = false }) => {
  const baseRoute = roleType === 'ngo' ? '/ngo' : '/beneficiary';
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const res = await donationService.getRecipientRequests({
          requestStatus: historyOnly ? undefined : 'accepted',
          limit: 50
        });
        setDonations(res.data?.data?.donations || []);
      } catch (err) {
        setError(err.message || 'Failed to load donations.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [historyOnly]);

  if (loading) return <Loader />;

  return (
    <div>
      <h3 className="fw-bold mb-1">{historyOnly ? 'Donation History' : 'Assigned Donations'}</h3>
      <p className="text-muted small mb-4">
        {historyOnly
          ? 'All donation requests and completed records assigned to your account.'
          : 'Manage pickup schedules, collection, and distribution updates for accepted donations.'}
      </p>

      {error && <div className="alert alert-danger py-2 small">{error}</div>}

      {donations.length === 0 ? (
        <EmptyState
          icon="bi-box-seam"
          title="No donations found"
          description="Accepted donations will appear here."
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
                  <th>Request</th>
                  <th>Progress</th>
                  <th>Created</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {donations.map((d) => (
                  <tr key={d._id}>
                    <td className="fw-semibold">{d.donationRef}</td>
                    <td>{d.donor?.fullName}</td>
                    <td className="small">{d.items?.length || 0} item(s)</td>
                    <td>
                      <StatusBadge status={d.requestStatus} />
                    </td>
                    <td>
                      <StatusBadge status={d.currentProgress} />
                    </td>
                    <td className="small text-muted">{formatDate(d.createdAt)}</td>
                    <td>
                      <Link to={`${baseRoute}/donations/${d._id}`} className="btn btn-sm btn-dm-outline">
                        Manage
                      </Link>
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

export default RecipientDonations;
