import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { userService } from '../../services/userService';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';

const Recipients = () => {
  const [recipients, setRecipients] = useState([]);
  const [type, setType] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchRecipients = async () => {
      setLoading(true);
      try {
        const res = await userService.getEligibleRecipients({
          type: type || undefined,
          search: search || undefined
        });
        setRecipients(res.data?.data?.recipients || []);
      } catch (err) {
        setError(err.message || 'Failed to load verified recipients.');
      } finally {
        setLoading(false);
      }
    };
    fetchRecipients();
  }, [type, search]);

  return (
    <div>
      <h3 className="fw-bold mb-1">Verified Recipients in Nagpur</h3>
      <p className="text-muted small mb-4">
        Only admin-approved and active NGOs and Individual Beneficiaries are listed here.
      </p>

      <div className="row g-2 mb-4">
        <div className="col-md-4">
          <input
            type="text"
            className="form-control"
            placeholder="Search by name or city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="col-md-3">
          <select className="form-select" value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">All Recipient Types</option>
            <option value="ngo">NGOs Only</option>
            <option value="beneficiary">Individual Beneficiaries Only</option>
          </select>
        </div>
      </div>

      {error && <div className="alert alert-danger py-2 small">{error}</div>}

      {loading ? (
        <Loader />
      ) : recipients.length === 0 ? (
        <EmptyState
          icon="bi-people"
          title="No verified recipients found"
          description="Try adjusting your search or check back after new recipients are verified."
        />
      ) : (
        <div className="row g-3">
          {recipients.map((r) => (
            <div className="col-md-6 col-lg-4" key={r._id}>
              <div className="dm-card p-4 h-100 d-flex flex-column">
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <span className="badge bg-dm-sage text-dm-dark">
                    {r.role === 'ngo' ? `NGO (${r.registrationType || 'Registered'})` : 'Individual Beneficiary'}
                  </span>
                  <span className="badge bg-success">Verified</span>
                </div>
                <h5 className="mb-1">{r.displayName}</h5>
                <p className="small text-muted mb-2">
                  <i className="bi bi-geo-alt me-1" />
                  {r.landmark ? `${r.landmark}, ` : ''}
                  {r.city}, {r.state}
                </p>
                <p className="small text-muted flex-grow-1">
                  {r.description || 'Verified recipient ready to accept reusable donations.'}
                </p>
                <Link
                  to={`/donor/donations/new?recipientId=${r._id}`}
                  className="btn btn-sm btn-dm-primary w-100 mt-2"
                >
                  Donate to This Recipient
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Recipients;
