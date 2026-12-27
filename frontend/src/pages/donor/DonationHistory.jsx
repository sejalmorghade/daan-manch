import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { donationService } from '../../services/donationService';
import StatusBadge from '../../components/common/StatusBadge';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import { formatDate } from '../../utils/formatDate';

const DonationHistory = () => {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const res = await donationService.getMyDonations({ limit: 50 });
        setDonations(res.data?.data?.donations || []);
      } catch (err) {
        setError(err.message || 'Failed to load donation history.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <Loader />;

  return (
    <div>
      <h3 className="fw-bold mb-1">Donation History</h3>
      <p className="text-muted small mb-4">Complete record of your submitted and completed donations.</p>

      {error && <div className="alert alert-danger py-2 small">{error}</div>}

      {donations.length === 0 ? (
        <EmptyState
          icon="bi-clock-history"
          title="No donation history yet"
          description="Your submitted donations will appear here."
        />
      ) : (
        <div className="dm-card p-3">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead>
                <tr>
                  <th>Reference</th>
                  <th>Date</th>
                  <th>Recipient</th>
                  <th>Items</th>
                  <th>Final Progress</th>
                  <th>Feedback</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {donations.map((d) => (
                  <tr key={d._id}>
                    <td className="fw-semibold">{d.donationRef}</td>
                    <td className="small text-muted">{formatDate(d.createdAt)}</td>
                    <td>
                      {d.recipient?.ngoProfile?.organizationName || d.recipient?.fullName || '—'}
                    </td>
                    <td className="small">{d.items?.map((i) => i.itemName).join(', ')}</td>
                    <td>
                      <StatusBadge status={d.currentProgress} />
                    </td>
                    <td className="small">
                      {d.feedbackSubmitted ? (
                        <span className="text-warning fw-semibold">
                          {'★'.repeat(d.feedbackRating || 5)}
                        </span>
                      ) : d.currentProgress === 'distributed' ? (
                        <Link to={`/donor/donations/${d._id}`} className="small">
                          Rate Now
                        </Link>
                      ) : (
                        <span className="text-muted">—</span>
                      )}
                    </td>
                    <td>
                      <Link to={`/donor/donations/${d._id}`} className="btn btn-sm btn-dm-outline">
                        View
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

export default DonationHistory;
