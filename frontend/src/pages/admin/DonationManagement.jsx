import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { adminService } from '../../services/adminService';
import StatusBadge from '../../components/common/StatusBadge';
import Loader from '../../components/common/Loader';
import Pagination from '../../components/common/Pagination';
import { formatDate } from '../../utils/formatDate';

const DonationManagement = () => {
  const [donations, setDonations] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1 });
  const [progress, setProgress] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(
    async (page = 1) => {
      setLoading(true);
      try {
        const res = await adminService.monitorDonations({
          progress: progress || undefined,
          search: search || undefined,
          page,
          limit: 15
        });
        setDonations(res.data?.data?.donations || []);
        setPagination(res.data?.pagination || { page: 1, totalPages: 1 });
      } catch (err) {
        setError(err.message || 'Failed to load donations.');
      } finally {
        setLoading(false);
      }
    },
    [progress, search]
  );

  useEffect(() => {
    load(1);
  }, [load]);

  return (
    <div>
      <h3 className="fw-bold mb-3">Donation Monitoring</h3>

      <div className="row g-2 mb-3">
        <div className="col-md-4">
          <input
            type="text"
            className="form-control form-control-sm"
            placeholder="Search by Donation Ref (e.g. DM-...)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="col-md-3">
          <select
            className="form-select form-select-sm"
            value={progress}
            onChange={(e) => setProgress(e.target.value)}
          >
            <option value="">All Progress Milestones</option>
            <option value="donation_created">Donation Created</option>
            <option value="request_accepted">Request Accepted</option>
            <option value="pickup_scheduled">Pickup Scheduled</option>
            <option value="collected">Collected</option>
            <option value="distributed">Distributed</option>
          </select>
        </div>
      </div>

      {error && <div className="alert alert-danger py-2 small">{error}</div>}

      {loading ? (
        <Loader />
      ) : (
        <div className="dm-card p-3">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead>
                <tr>
                  <th>Ref</th>
                  <th>Donor</th>
                  <th>Recipient</th>
                  <th>Request Status</th>
                  <th>Progress</th>
                  <th>Created</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {donations.map((d) => (
                  <tr key={d._id}>
                    <td className="fw-semibold">{d.donationRef}</td>
                    <td className="small">{d.donor?.fullName}</td>
                    <td className="small">
                      {d.recipient?.ngoProfile?.organizationName || d.recipient?.fullName}
                    </td>
                    <td>
                      <StatusBadge status={d.requestStatus} />
                    </td>
                    <td>
                      <StatusBadge status={d.currentProgress} />
                    </td>
                    <td className="small text-muted">{formatDate(d.createdAt)}</td>
                    <td>
                      <Link to={`/admin/donations/${d._id}`} className="btn btn-sm btn-dm-outline">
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
            onPageChange={load}
          />
        </div>
      )}
    </div>
  );
};

export default DonationManagement;
