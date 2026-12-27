import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { donationService } from '../../services/donationService';
import StatCard from '../../components/dashboard/StatCard';
import StatusBadge from '../../components/common/StatusBadge';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import { formatDate } from '../../utils/formatDate';

const DonorDashboard = () => {
  const { user } = useAuth();
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const res = await donationService.getMyDonations({ limit: 50 });
        setDonations(res.data?.data?.donations || []);
      } catch (err) {
        setError(err.message || 'Failed to load dashboard data.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <Loader />;

  const total = donations.length;
  const completed = donations.filter((d) => d.currentProgress === 'distributed').length;
  const inProgress = total - completed;
  const recent = donations.slice(0, 5);

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
        <div>
          <h3 className="fw-bold mb-1">Welcome, {user?.fullName}</h3>
          <p className="text-muted small mb-0">
            Manage your donations, track progress, and coordinate pickups in Nagpur.
          </p>
        </div>
        <Link to="/donor/donations/new" className="btn btn-dm-primary">
          <i className="bi bi-plus-circle me-2" />
          Create Donation
        </Link>
      </div>

      {error && <div className="alert alert-danger py-2 small">{error}</div>}

      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <StatCard title="Total Donations" value={total} icon="bi-box2-heart" />
        </div>
        <div className="col-md-4">
          <StatCard title="Donations in Progress" value={inProgress} icon="bi-truck" />
        </div>
        <div className="col-md-4">
          <StatCard title="Completed (Distributed)" value={completed} icon="bi-check-circle" />
        </div>
      </div>

      <div className="dm-card p-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="mb-0">Recent Donations</h5>
          <Link to="/donor/donations" className="small fw-semibold">
            View All
          </Link>
        </div>

        {recent.length === 0 ? (
          <EmptyState
            icon="bi-heart"
            title="No donations yet"
            description="Start your first donation by listing clean clothes or household items."
            action={
              <Link to="/donor/donations/new" className="btn btn-dm-primary btn-sm">
                Create Donation
              </Link>
            }
          />
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead>
                <tr>
                  <th>Reference</th>
                  <th>Recipient</th>
                  <th>Items</th>
                  <th>Request</th>
                  <th>Progress</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((d) => (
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
                    <td className="small text-muted">{formatDate(d.createdAt)}</td>
                    <td>
                      <Link to={`/donor/donations/${d._id}`} className="btn btn-sm btn-dm-outline">
                        Track
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default DonorDashboard;
