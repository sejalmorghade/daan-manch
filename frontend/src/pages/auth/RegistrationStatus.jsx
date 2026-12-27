import { useEffect, useState, useCallback } from 'react';
import { verificationService } from '../../services/verificationService';
import { useAuth } from '../../hooks/useAuth';
import StatusBadge from '../../components/common/StatusBadge';
import Loader from '../../components/common/Loader';
import { formatDateTime } from '../../utils/formatDate';
import {
  NGO_DOCUMENT_LABELS,
  BENEFICIARY_DOCUMENT_LABELS,
  BENEFICIARY_ID_OPTIONS,
  BENEFICIARY_ADDRESS_OPTIONS
} from '../../utils/constants';

const RegistrationStatus = () => {
  const { user, refreshUser } = useAuth();
  const [statusData, setStatusData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [msg, setMsg] = useState('');

  const [files, setFiles] = useState({});
  const [identityDocumentType, setIdentityDocumentType] = useState('Voter ID');
  const [addressDocumentType, setAddressDocumentType] = useState('Voter ID');
  const [submitting, setSubmitting] = useState(false);

  const fetchStatus = useCallback(async () => {
    setLoading(true);
    try {
      const res = await verificationService.getOwnStatus();
      setStatusData(res.data?.data);
    } catch (err) {
      setError(err.message || 'Unable to load verification status.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStatus();
  }, [fetchStatus]);

  const handleFileChange = (field, file) => {
    setFiles((prev) => {
      if (!file) {
        const next = { ...prev };
        delete next[field];
        return next;
      }
      return { ...prev, [field]: file };
    });
  };

  const handleResubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMsg('');

    const entries = Object.entries(files).filter(([, f]) => Boolean(f));
    if (entries.length === 0) {
      setError('Please select at least one document to upload.');
      return;
    }

    const fd = new FormData();
    entries.forEach(([field, file]) => fd.append(field, file));
    if (user?.role === 'beneficiary') {
      if (files.identity_proof) fd.append('identityDocumentType', identityDocumentType);
      if (files.address_proof) fd.append('addressDocumentType', addressDocumentType);
    }

    setSubmitting(true);
    try {
      await verificationService.resubmitDocuments(fd);
      setMsg('Verification documents submitted successfully. Status is now Pending review.');
      setFiles({});
      e.target.reset();
      await fetchStatus();
      if (refreshUser) await refreshUser();
    } catch (err) {
      setError(err.message || 'Failed to submit verification documents.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader />;

  const docLabels = user?.role === 'ngo' ? NGO_DOCUMENT_LABELS : BENEFICIARY_DOCUMENT_LABELS;
  const vStatus = statusData?.verificationStatus || 'pending';
  const canResubmit = ['pending', 'rejected'].includes(vStatus);

  return (
    <div>
      <h3 className="fw-bold mb-3">Account Verification Status</h3>

      {msg && <div className="alert alert-success py-2 small">{msg}</div>}
      {error && <div className="alert alert-danger py-2 small">{error}</div>}

      <div className="dm-card p-4 mb-4">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
          <div>
            <span className="text-muted small d-block">Current Verification Status</span>
            <div className="mt-1">
              <StatusBadge status={vStatus} />
            </div>
          </div>
          {statusData?.reviewedAt && (
            <div className="text-muted small">
              Reviewed on: {formatDateTime(statusData.reviewedAt)}
            </div>
          )}
        </div>

        {vStatus === 'pending' && (
          <div className="alert alert-warning mb-0">
            Your registration and documents are under administrator review. You will be able to
            receive donation requests once approved.
          </div>
        )}
        {vStatus === 'approved' && (
          <div className="alert alert-success mb-0">
            Your account is verified and approved! Donors can now select you for donations.
          </div>
        )}
        {vStatus === 'rejected' && (
          <div className="alert alert-danger mb-0">
            <strong>Application Rejected:</strong>{' '}
            {statusData?.rejectionReason || 'Please contact support for details.'}
          </div>
        )}
        {vStatus === 'suspended' && (
          <div className="alert alert-secondary mb-0">
            Your account verification is currently suspended and cannot receive new donation
            requests.
          </div>
        )}
      </div>

      <div className="dm-card p-4 mb-4">
        <h5 className="mb-3">Submitted Verification Documents</h5>
        {statusData?.documents?.length > 0 ? (
          <div className="table-responsive">
            <table className="table table-sm align-middle mb-0">
              <thead>
                <tr>
                  <th>Document Type</th>
                  <th>File Name</th>
                  <th>Uploaded</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {statusData.documents.map((doc) => (
                  <tr key={doc._id}>
                    <td>
                      {docLabels[doc.documentType] || doc.documentType}
                      {doc.documentSubtype ? ` (${doc.documentSubtype})` : ''}
                    </td>
                    <td className="small text-muted">{doc.fileName}</td>
                    <td className="small">{formatDateTime(doc.uploadedAt)}</td>
                    <td>
                      <a
                        href={verificationService.getDocumentUrl(user._id, doc._id)}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-sm btn-dm-outline"
                      >
                        View
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-muted mb-0">No documents found.</p>
        )}
      </div>

      {canResubmit && (
        <div className="dm-card p-4">
          <h5 className="mb-2">Update / Resubmit Verification Documents</h5>
          <p className="small text-muted mb-3">
            Upload replacement PDF, JPG, or PNG files (max 5MB each). Submitting resets your
            verification status to Pending for administrator review.
          </p>
          <form onSubmit={handleResubmit}>
            <div className="row g-3 mb-3">
              {Object.entries(docLabels).map(([field, label]) => (
                <div className="col-md-6" key={field}>
                  <label className="form-label small fw-medium">{label}</label>
                  {user?.role === 'beneficiary' && field === 'identity_proof' && (
                    <select
                      className="form-select form-select-sm mb-2"
                      value={identityDocumentType}
                      onChange={(e) => setIdentityDocumentType(e.target.value)}
                    >
                      {BENEFICIARY_ID_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  )}
                  {user?.role === 'beneficiary' && field === 'address_proof' && (
                    <select
                      className="form-select form-select-sm mb-2"
                      value={addressDocumentType}
                      onChange={(e) => setAddressDocumentType(e.target.value)}
                    >
                      {BENEFICIARY_ADDRESS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  )}
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    className="form-control form-control-sm"
                    onChange={(e) => handleFileChange(field, e.target.files[0] || null)}
                  />
                </div>
              ))}
            </div>
            <button type="submit" className="btn btn-sm btn-dm-primary" disabled={submitting}>
              {submitting ? 'Uploading...' : 'Submit Updated Documents'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default RegistrationStatus;
