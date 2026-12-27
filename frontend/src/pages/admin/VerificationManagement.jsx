import { useEffect, useState, useCallback } from 'react';
import { verificationService } from '../../services/verificationService';
import StatusBadge from '../../components/common/StatusBadge';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import { formatDate } from '../../utils/formatDate';
import { NGO_DOCUMENT_LABELS, BENEFICIARY_DOCUMENT_LABELS } from '../../utils/constants';

const VerificationManagement = ({ roleType }) => {
  const isNgo = roleType === 'ngo';
  const [items, setItems] = useState([]);
  const [statusFilter, setStatusFilter] = useState('pending');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [msg, setMsg] = useState('');
  const [rejectReason, setRejectReason] = useState({});

  const loadList = useCallback(async () => {
    setLoading(true);
    try {
      const res = isNgo
        ? await verificationService.listNgos({ status: statusFilter || undefined })
        : await verificationService.listBeneficiaries({ status: statusFilter || undefined });
      setItems(isNgo ? res.data?.data?.ngos || [] : res.data?.data?.beneficiaries || []);
    } catch (err) {
      setError(err.message || 'Failed to load verification requests.');
    } finally {
      setLoading(false);
    }
  }, [isNgo, statusFilter]);

  useEffect(() => {
    loadList();
  }, [loadList]);

  const handleAction = async (userId, action) => {
    setError('');
    setMsg('');
    try {
      if (action === 'approve') {
        if (isNgo) await verificationService.approveNgo(userId);
        else await verificationService.approveBeneficiary(userId);
        setMsg('Account approved successfully.');
      } else if (action === 'reject') {
        const reason = (rejectReason[userId] || '').trim();
        if (!reason) {
          setError('Please enter a rejection reason before rejecting.');
          return;
        }
        if (isNgo) await verificationService.rejectNgo(userId, reason);
        else await verificationService.rejectBeneficiary(userId, reason);
        setMsg('Account rejected.');
      } else if (action === 'suspend') {
        if (isNgo) await verificationService.suspendNgo(userId, 'Suspended by Administrator');
        else await verificationService.suspendBeneficiary(userId, 'Suspended by Administrator');
        setMsg('Verification suspended.');
      }
      loadList();
    } catch (err) {
      setError(err.message || 'Verification action failed.');
    }
  };

  const docLabels = isNgo ? NGO_DOCUMENT_LABELS : BENEFICIARY_DOCUMENT_LABELS;

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <h3 className="fw-bold mb-0">
          {isNgo ? 'NGO Verification' : 'Individual Beneficiary Verification'}
        </h3>
        <select
          className="form-select form-select-sm"
          style={{ width: '180px' }}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
          <option value="suspended">Suspended</option>
          <option value="">All Statuses</option>
        </select>
      </div>

      {msg && <div className="alert alert-success py-2 small">{msg}</div>}
      {error && <div className="alert alert-danger py-2 small">{error}</div>}

      {loading ? (
        <Loader />
      ) : items.length === 0 ? (
        <EmptyState
          icon="bi-patch-check"
          title="No verification applications found"
          description={`No ${isNgo ? 'NGO' : 'beneficiary'} applications match this status.`}
        />
      ) : (
        <div className="d-flex flex-column gap-3">
          {items.map((u) => {
            const profile = isNgo ? u.ngoProfile : u.beneficiaryProfile;
            const vStatus = profile?.verificationStatus || 'pending';

            return (
              <div className="dm-card p-4" key={u._id}>
                <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-3">
                  <div>
                    <h5 className="mb-1">{isNgo ? profile?.organizationName : u.fullName}</h5>
                    <div className="small text-muted">
                      {isNgo
                        ? `Rep: ${u.fullName} (${profile?.contactPerson}) | ${profile?.registrationType} #${profile?.registrationNumber}`
                        : `Purpose: ${profile?.purpose}`}
                    </div>
                    <div className="small text-muted">
                      Email: {u.email} | Phone: {u.phone} | Registered: {formatDate(u.createdAt)}
                    </div>
                  </div>
                  <StatusBadge status={vStatus} />
                </div>

                <div className="mb-3">
                  <strong className="small d-block mb-2">Submitted Private Documents:</strong>
                  <div className="d-flex flex-wrap gap-2">
                    {(profile?.documents || []).map((doc) => (
                      <a
                        key={doc._id}
                        href={verificationService.getDocumentUrl(u._id, doc._id)}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-sm btn-outline-secondary"
                      >
                        <i className="bi bi-file-earmark-lock me-1" />
                        {docLabels[doc.documentType] || doc.documentType}
                        {doc.documentSubtype ? ` (${doc.documentSubtype})` : ''}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="d-flex flex-wrap align-items-center gap-2 pt-2 border-top">
                  {vStatus !== 'approved' && (
                    <button
                      onClick={() => handleAction(u._id, 'approve')}
                      className="btn btn-sm btn-success"
                    >
                      Approve
                    </button>
                  )}
                  {vStatus !== 'rejected' && (
                    <div className="d-flex gap-2 align-items-center">
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="Rejection reason..."
                        style={{ width: '220px' }}
                        value={rejectReason[u._id] || ''}
                        onChange={(e) =>
                          setRejectReason((prev) => ({ ...prev, [u._id]: e.target.value }))
                        }
                      />
                      <button
                        onClick={() => handleAction(u._id, 'reject')}
                        className="btn btn-sm btn-danger"
                      >
                        Reject
                      </button>
                    </div>
                  )}
                  {vStatus === 'approved' && (
                    <button
                      onClick={() => handleAction(u._id, 'suspend')}
                      className="btn btn-sm btn-outline-secondary"
                    >
                      Suspend Verification
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default VerificationManagement;
