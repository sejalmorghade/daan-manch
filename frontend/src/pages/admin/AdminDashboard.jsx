import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminService } from '../../services/adminService';
import StatCard from '../../components/dashboard/StatCard';
import StatusBadge from '../../components/common/StatusBadge';
import Loader from '../../components/common/Loader';
import { formatDate } from '../../utils/formatDate';

const AdminDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const res = await adminService.getDashboard();
        setData(res.data?.data);
      } catch (err) {
        setError(err.message || 'Failed to load admin dashboard.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <Loader />;
  if (error) return <div className="alert alert-danger">{error}</div>;

  const s = data?.stats || {};
  const recent = data?.recentDonations || [];

  return (
    <div>
      <h3 className="fw-bold mb-1">Admin Dashboard</h3>
      <p className="text-muted small mb-4">Platform overview and pending administrative actions.</p>

      <div className="row g-3 mb-4">
        <div className="col-sm-6 col-lg-4">
          <StatCard title="Total Donors" value={s.totalDonors || 0} icon="bi-person-heart" />
        </div>
        <div className="col-sm-6 col-lg-4">
          <StatCard title="Total NGOs" value={s.totalNgos || 0} icon="bi-building" />
        </div>
        <div className="col-sm-6 col-lg-4">
          <StatCard
            title="Total Beneficiaries"
            value={s.totalBeneficiaries || 0}
            icon="bi-person-badge"
          />
        </div>
        <div className="col-sm-6 col-lg-4">
          <StatCard title="Total Donations" value={s.totalDonations || 0} icon="bi-box2-heart" />
        </div>
        <div className="col-sm-6 col-lg-4">
          <StatCard
            title="Pending Verifications"
            value={s.pendingVerifications || 0}
            icon="bi-patch-check"
            subtitle={`NGOs: ${s.pendingNgos || 0} | Beneficiaries: ${s.pendingBeneficiaries || 0}`}
          />
        </div>
        <div className="col-sm-6 col-lg-4">
          <StatCard
            title="Pending Complaints"
            value={s.pendingComplaints || 0}
            icon="bi-exclamation-triangle"
          />
        </div>
      </div>

      <div className="dm-card p-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="mb-0">Recent Platform Donations</h5>
          <Link to="/admin/donations" className="small fw-semibold">
            Monitor All
          </Link>
        </div>
        {recent.length === 0 ? (
          <p className="text-muted small mb-0">No donations recorded yet.</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead>
                <tr>
                  <th>Reference</th>
                  <th>Donor</th>
                  <th>Recipient</th>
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
                    <td>{d.donor?.fullName}</td>
                    <td>{d.recipient?.ngoProfile?.organizationName || d.recipient?.fullName}</td>
                    <td>
                      <StatusBadge status={d.requestStatus} />
                    </td>
                    <td>
                      <StatusBadge status={d.currentProgress} />
                    </td>
                    <td className="small text-muted">{formatDate(d.createdAt)}</td>
                    <td>
                      <Link to={`/admin/donations/${d._id}`} className="btn btn-sm btn-dm-outline">
                        Inspect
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

export default AdminDashboard;
