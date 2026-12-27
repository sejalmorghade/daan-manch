import { useEffect, useState } from 'react';
import { adminService } from '../../services/adminService';
import Loader from '../../components/common/Loader';

const Reports = () => {
  const [reports, setReports] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const res = await adminService.getReports();
        setReports(res.data?.data?.reports);
      } catch (err) {
        setError(err.message || 'Failed to load reports.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <Loader />;
  if (error) return <div className="alert alert-danger">{error}</div>;

  const renderKeyValRows = (obj = {}) => {
    const entries = Object.entries(obj);
    if (entries.length === 0) return <p className="small text-muted mb-0">No data recorded yet.</p>;
    return (
      <ul className="list-group list-group-flush">
        {entries.map(([k, v]) => (
          <li key={k} className="list-group-item d-flex justify-content-between px-0 small">
            <span className="text-capitalize">{k.replace(/_/g, ' ')}</span>
            <strong>{v}</strong>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div>
      <h3 className="fw-bold mb-1">Platform Reports & Summaries</h3>
      <p className="text-muted small mb-4">
        Summary statistics generated directly from platform records.
      </p>

      <div className="row g-4">
        <div className="col-md-6">
          <div className="dm-card p-4 h-100">
            <h5>Donations by Progress</h5>
            {renderKeyValRows(reports?.donations?.byProgress)}
          </div>
        </div>
        <div className="col-md-6">
          <div className="dm-card p-4 h-100">
            <h5>Donations by Recipient Type</h5>
            {renderKeyValRows(reports?.donations?.byRecipientRole)}
          </div>
        </div>
        <div className="col-md-6">
          <div className="dm-card p-4 h-100">
            <h5>Users by Role</h5>
            {renderKeyValRows(reports?.users?.byRole)}
          </div>
        </div>
        <div className="col-md-6">
          <div className="dm-card p-4 h-100">
            <h5>NGO Verifications</h5>
            {renderKeyValRows(reports?.verifications?.ngo)}
          </div>
        </div>
        <div className="col-md-6">
          <div className="dm-card p-4 h-100">
            <h5>Beneficiary Verifications</h5>
            {renderKeyValRows(reports?.verifications?.beneficiary)}
          </div>
        </div>
        <div className="col-md-6">
          <div className="dm-card p-4 h-100">
            <h5>Complaints & Feedback Summary</h5>
            {renderKeyValRows(reports?.complaints?.byStatus)}
            <hr />
            <div className="d-flex justify-content-between small">
              <span>Total Feedbacks</span>
              <strong>{reports?.feedback?.totalFeedbacks || 0}</strong>
            </div>
            <div className="d-flex justify-content-between small mt-1">
              <span>Average Rating</span>
              <strong>{reports?.feedback?.averageRating || 0} / 5</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
