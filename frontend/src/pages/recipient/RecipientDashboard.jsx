import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { donationService } from '../../services/donationService';
import StatCard from '../../components/dashboard/StatCard';
import StatusBadge from '../../components/common/StatusBadge';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import { formatDate } from '../../utils/formatDate';

const RecipientDashboard = ({ roleType }) => {
  const { user } = useAuth();
  const baseRoute = roleType === 'ngo' ? '/ngo' : '/beneficiary';
  const verificationStatus =
    roleType === 'ngo'
      ? user?.ngoProfile?.verificationStatus
      : user?.beneficiaryProfile?.verificationStatus;

  const isApproved = verificationStatus === 'approved';
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(isApproved);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isApproved) return;
    const load = async () => {
      try {
        const res = await donationService.getRecipientRequests({ limit: 50 });
        setDonations(res.data?.data?.donations || []);
      } catch (err) {
        setError(err.message || 'Failed to load assigned donations.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [isApproved]);

  const displayName =
    roleType === 'ngo' ? user?.ngoProfile?.organizationName || user?.fullName : user?.fullName;

  if (!isApproved) {
    return (
      <div>
        <h3 className="fw-bold mb-1">Welcome, {displayName}</h3>
        <p className="text-muted small mb-4">
          {roleType === 'ngo' ? 'NGO Portal' : 'Individual Beneficiary Portal'}
        </p>

        <div className="dm-card p-4">
          <div className="d-flex align-items-center gap-3 mb-3">
            <h5 className="mb-0">Verification Status:</h5>
            <StatusBadge status={verificationStatus || 'pending'} />
          </div>
          <p className="text-muted mb-3">
            {verificationStatus === 'pending' &&
              'Your account is currently pending administrator verification. Donation-receiving features will unlock automatically once approved.'}
            {verificationStatus === 'rejected' &&
              `Your verification application was rejected. Reason: ${
                (roleType === 'ngo'
                  ? user?.ngoProfile?.rejectionReason
                  : user?.beneficiaryProfile?.rejectionReason) || 'Contact administrator.'
              }`}
            {verificationStatus === 'suspended' &&
              'Your verification status is currently suspended and cannot receive donation requests.'}
          </p>
          <Link to={`${baseRoute}/verification-status`} className="btn btn-dm-primary btn-sm">
            View Verification Details
          </Link>
        </div>
      </div>
    );
  }

  if (loading) return <Loader />;

  const total = donations.length;
  const pending = donations.filter((d) => d.requestStatus === 'pending').length;
  const collected = donations.filter((d) => d.currentProgress === 'collected').length;
  const distributed = donations.filter((d) => d.currentProgress === 'distributed').length;

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
        <div>
          <h3 className="fw-bold mb-1">Welcome, {displayName}</h3>
          <p className="text-muted small mb-0">
            {roleType === 'ngo'
              ? 'Coordinate pickup through your authorized representative and track distribution.'
              : 'Coordinate personal pickup and update collection and distribution status.'}
          </p>
        </div>
        <Link to={`${baseRoute}/requests`} className="btn btn-dm-primary">
          View Incoming Requests ({pending})
        </Link>
      </div>

      {error && <div className="alert alert-danger py-2 small">{error}</div>}

      <div className="row g-3 mb-4">
        <div className="col-sm-6 col-lg-3">
          <StatCard title="Assigned Requests" value={total} icon="bi-inbox" />
        </div>
        <div className="col-sm-6 col-lg-3">
          <StatCard title="Pending Requests" value={pending} icon="bi-hourglass-split" />
        </div>
        <div className="col-sm-6 col-lg-3">
          <StatCard title="Collected" value={collected} icon="bi-box-seam" />
        </div>
        <div className="col-sm-6 col-lg-3">
          <StatCard title="Distributed" value={distributed} icon="bi-check-circle" />
        </div>
      </div>

      <div className="dm-card p-4">
        <h5 className="mb-3">Recent Assigned Donations</h5>
        {donations.length === 0 ? (
          <EmptyState
            icon="bi-inbox"
            title="No assigned donations yet"
            description="When donors select you for a donation, requests will appear here."
          />
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead>
                <tr>
                  <th>Reference</th>
                  <th>Donor</th>
                  <th>Items</th>
                  <th>Request</th>
                  <th>Progress</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {donations.slice(0, 5).map((d) => (
                  <tr key={d._id}>
                    <td className="fw-semibold">{d.donationRef}</td>
                    <td>{d.donor?.fullName || '—'}</td>
                    <td>{d.items?.length || 0} item(s)</td>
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
        )}
      </div>
    </div>
  );
};

export default RecipientDashboard;
