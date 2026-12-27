import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { adminService } from '../../services/adminService';
import StatusBadge from '../../components/common/StatusBadge';
import Loader from '../../components/common/Loader';
import Pagination from '../../components/common/Pagination';
import { formatDate } from '../../utils/formatDate';

const UserManagement = ({ defaultRole = '' }) => {
  const [users, setUsers] = useState([]);
  const [role, setRole] = useState(defaultRole);
  const [search, setSearch] = useState('');
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [msg, setMsg] = useState('');

  // User details modal state
  const [selectedDetails, setSelectedDetails] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);

  useEffect(() => {
    setRole(defaultRole);
  }, [defaultRole]);

  const loadUsers = useCallback(
    async (page = 1) => {
      setLoading(true);
      try {
        const res = await adminService.listUsers({
          role: role || undefined,
          search: search || undefined,
          page,
          limit: 15
        });
        setUsers(res.data?.data?.users || []);
        setPagination(res.data?.pagination || { page: 1, totalPages: 1 });
      } catch (err) {
        setError(err.message || 'Failed to load users.');
      } finally {
        setLoading(false);
      }
    },
    [role, search]
  );

  useEffect(() => {
    loadUsers(1);
  }, [loadUsers]);

  const handleViewDetails = async (userId) => {
    setDetailsLoading(true);
    setError('');
    try {
      const res = await adminService.getUserDetails(userId);
      setSelectedDetails(res.data?.data || null);
    } catch (err) {
      setError(err.message || 'Failed to load user details.');
    } finally {
      setDetailsLoading(false);
    }
  };

  const handleToggleStatus = async (user) => {
    const nextStatus = user.accountStatus === 'active' ? 'suspended' : 'active';
    setError('');
    setMsg('');
    try {
      await adminService.updateUserStatus(user._id, nextStatus);
      setMsg(`User ${user.fullName} is now ${nextStatus}.`);
      loadUsers(pagination.page);
    } catch (err) {
      setError(err.message || 'Failed to update account status.');
    }
  };

  const titleMap = {
    donor: 'Donor Management',
    ngo: 'NGO Management',
    beneficiary: 'Individual Beneficiary Management'
  };

  return (
    <div>
      <h3 className="fw-bold mb-3">{titleMap[defaultRole] || 'User Management'}</h3>

      <div className="row g-2 mb-3">
        <div className="col-md-4">
          <input
            type="text"
            className="form-control form-control-sm"
            placeholder="Search by name, email, phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        {!defaultRole && (
          <div className="col-md-3">
            <select
              className="form-select form-select-sm"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="">All Roles</option>
              <option value="donor">Donors</option>
              <option value="ngo">NGOs</option>
              <option value="beneficiary">Beneficiaries</option>
            </select>
          </div>
        )}
      </div>

      {msg && <div className="alert alert-success py-2 small">{msg}</div>}
      {error && <div className="alert alert-danger py-2 small">{error}</div>}

      {loading ? (
        <Loader />
      ) : (
        <div className="dm-card p-3">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead>
                <tr>
                  <th>Name / Organization</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Account Status</th>
                  <th>Verification</th>
                  <th>Joined</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => {
                  const vStatus =
                    u.role === 'ngo'
                      ? u.ngoProfile?.verificationStatus
                      : u.role === 'beneficiary'
                      ? u.beneficiaryProfile?.verificationStatus
                      : null;

                  return (
                    <tr key={u._id}>
                      <td className="fw-semibold">
                        {u.ngoProfile?.organizationName || u.fullName}
                      </td>
                      <td className="small text-muted">{u.email}</td>
                      <td className="small text-capitalize">{u.role}</td>
                      <td>
                        <StatusBadge status={u.accountStatus} />
                      </td>
                      <td>{vStatus ? <StatusBadge status={vStatus} /> : '—'}</td>
                      <td className="small text-muted">{formatDate(u.createdAt)}</td>
                      <td>
                        <div className="d-flex gap-2">
                          <button
                            onClick={() => handleViewDetails(u._id)}
                            className="btn btn-sm btn-dm-outline"
                            disabled={detailsLoading}
                          >
                            Details
                          </button>
                          <button
                            onClick={() => handleToggleStatus(u)}
                            className={`btn btn-sm ${
                              u.accountStatus === 'active'
                                ? 'btn-outline-danger'
                                : 'btn-outline-success'
                            }`}
                          >
                            {u.accountStatus === 'active' ? 'Suspend' : 'Activate'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <Pagination
            page={pagination.page}
            totalPages={pagination.totalPages}
            onPageChange={loadUsers}
          />
        </div>
      )}

      {/* User Details Modal */}
      {selectedDetails && (
        <div
          className="modal d-block"
          tabIndex="-1"
          style={{ backgroundColor: 'rgba(0,0,0,0.45)' }}
          role="dialog"
          aria-modal="true"
        >
          <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
            <div className="modal-content border-0 shadow">
              <div className="modal-header">
                <h5 className="modal-title">
                  {selectedDetails.user?.ngoProfile?.organizationName ||
                    selectedDetails.user?.fullName}
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setSelectedDetails(null)}
                />
              </div>
              <div className="modal-body">
                <div className="row g-3 mb-3 small">
                  <div className="col-md-6">
                    <strong>Full Name:</strong> {selectedDetails.user?.fullName}
                  </div>
                  <div className="col-md-6">
                    <strong>Role:</strong>{' '}
                    <span className="text-capitalize">{selectedDetails.user?.role}</span>
                  </div>
                  <div className="col-md-6">
                    <strong>Email:</strong> {selectedDetails.user?.email}
                  </div>
                  <div className="col-md-6">
                    <strong>Phone:</strong> {selectedDetails.user?.phone}
                  </div>
                  <div className="col-md-6">
                    <strong>Account Status:</strong>{' '}
                    <StatusBadge status={selectedDetails.user?.accountStatus} />
                  </div>
                  <div className="col-md-6">
                    <strong>Joined:</strong> {formatDate(selectedDetails.user?.createdAt)}
                  </div>
                  {selectedDetails.user?.role === 'ngo' && (
                    <div className="col-12">
                      <strong>NGO Verification:</strong>{' '}
                      <StatusBadge
                        status={selectedDetails.user?.ngoProfile?.verificationStatus}
                      />{' '}
                      <span className="ms-2 text-muted">
                        ({selectedDetails.user?.ngoProfile?.registrationType} #
                        {selectedDetails.user?.ngoProfile?.registrationNumber})
                      </span>
                    </div>
                  )}
                  {selectedDetails.user?.role === 'beneficiary' && (
                    <div className="col-12">
                      <strong>Beneficiary Verification:</strong>{' '}
                      <StatusBadge
                        status={selectedDetails.user?.beneficiaryProfile?.verificationStatus}
                      />
                      <div className="text-muted mt-1">
                        Purpose: {selectedDetails.user?.beneficiaryProfile?.purpose}
                      </div>
                    </div>
                  )}
                </div>

                <h6 className="border-top pt-3 mb-2">
                  Recent Donation History ({selectedDetails.donationHistory?.length || 0})
                </h6>
                {selectedDetails.donationHistory?.length > 0 ? (
                  <div className="table-responsive">
                    <table className="table table-sm align-middle mb-0">
                      <thead>
                        <tr>
                          <th>Ref</th>
                          <th>Progress</th>
                          <th>Date</th>
                          <th>View</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedDetails.donationHistory.map((d) => (
                          <tr key={d._id}>
                            <td className="fw-semibold">{d.donationRef}</td>
                            <td>
                              <StatusBadge status={d.currentProgress} />
                            </td>
                            <td className="small text-muted">{formatDate(d.createdAt)}</td>
                            <td>
                              <Link
                                to={`/admin/donations/${d._id}`}
                                className="btn btn-sm btn-dm-outline"
                                onClick={() => setSelectedDetails(null)}
                              >
                                Inspect
                              </Link>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="small text-muted mb-0">No donations associated with this user.</p>
                )}
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-outline-secondary btn-sm"
                  onClick={() => setSelectedDetails(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;
