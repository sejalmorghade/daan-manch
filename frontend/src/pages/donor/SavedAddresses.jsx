import { useEffect, useState, useCallback, useRef } from 'react';
import { userService } from '../../services/userService';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import { focusFirstInvalidField } from '../../utils/validation';

const initialAddr = {
  label: 'Home',
  fullAddress: '',
  landmark: '',
  city: 'Nagpur',
  state: 'Maharashtra',
  postalCode: '',
  isDefault: false
};

const SavedAddresses = () => {
  const [addresses, setAddresses] = useState([]);
  const [form, setForm] = useState(initialAddr);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState('');
  const [msg, setMsg] = useState('');
  const formRef = useRef(null);

  const loadAddresses = useCallback(async () => {
    setLoading(true);
    try {
      const res = await userService.getAddresses();
      setAddresses(res.data?.data?.addresses || []);
    } catch (err) {
      setError(err.message || 'Failed to load addresses.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAddresses();
  }, [loadAddresses]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMsg('');

    const errs = {};
    if (!form.fullAddress.trim()) errs.fullAddress = 'Full address is required.';
    if (!form.postalCode.trim()) errs.postalCode = 'PIN code is required.';
    else if (!/^\d{6}$/.test(form.postalCode.trim())) errs.postalCode = 'Enter a valid 6-digit PIN code.';

    setFieldErrors(errs);
    if (Object.keys(errs).length > 0) {
      focusFirstInvalidField(formRef.current);
      return;
    }

    setSaving(true);
    try {
      if (editingId) {
        await userService.updateAddress(editingId, form);
        setMsg('Address updated successfully.');
      } else {
        await userService.addAddress(form);
        setMsg('Address added successfully.');
      }
      setForm(initialAddr);
      setEditingId(null);
      loadAddresses();
    } catch (err) {
      setError(err.message || 'Failed to save address.');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (addr) => {
    setEditingId(addr._id);
    setForm({
      label: addr.label || 'Home',
      fullAddress: addr.fullAddress,
      landmark: addr.landmark || '',
      city: addr.city || 'Nagpur',
      state: addr.state || 'Maharashtra',
      postalCode: addr.postalCode,
      isDefault: Boolean(addr.isDefault)
    });
  };

  const handleDelete = async (id) => {
    setError('');
    try {
      await userService.deleteAddress(id);
      setMsg('Address deleted.');
      loadAddresses();
    } catch (err) {
      setError(err.message || 'Failed to delete address.');
    }
  };

  return (
    <div>
      <h3 className="fw-bold mb-1">Pickup Addresses</h3>
      <p className="text-muted small mb-4">
        Manage your Nagpur pickup locations. Changing saved addresses does not alter previously
        submitted donations.
      </p>

      <div className="row g-4">
        <div className="col-lg-5">
          <div className="dm-card p-4">
            <h5 className="mb-3">{editingId ? 'Edit Address' : 'Add New Address'}</h5>
            {msg && <div className="alert alert-success py-2 small">{msg}</div>}
            {error && <div className="alert alert-danger py-2 small">{error}</div>}

            <form ref={formRef} onSubmit={handleSubmit} noValidate>
              <div className="mb-2">
                <label className="form-label small">Label</label>
                <select
                  className="form-select form-select-sm"
                  value={form.label}
                  onChange={(e) => setForm({ ...form, label: e.target.value })}
                >
                  <option value="Home">Home</option>
                  <option value="Office">Office</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="mb-2">
                <label className="form-label small">Full Address *</label>
                <textarea
                  className={`form-control form-control-sm ${fieldErrors.fullAddress ? 'is-invalid' : ''}`}
                  rows="2"
                  value={form.fullAddress}
                  onChange={(e) => {
                    setForm({ ...form, fullAddress: e.target.value });
                    if (fieldErrors.fullAddress) setFieldErrors((p) => ({ ...p, fullAddress: '' }));
                  }}
                  required
                />
                {fieldErrors.fullAddress && (
                  <div className="invalid-feedback">{fieldErrors.fullAddress}</div>
                )}
              </div>
              <div className="mb-2">
                <label className="form-label small">Landmark</label>
                <input
                  type="text"
                  className="form-control form-control-sm"
                  value={form.landmark}
                  onChange={(e) => setForm({ ...form, landmark: e.target.value })}
                />
              </div>
              <div className="row g-2 mb-2">
                <div className="col-5">
                  <label className="form-label small">City *</label>
                  <input type="text" className="form-control form-control-sm" value={form.city} readOnly />
                </div>
                <div className="col-4">
                  <label className="form-label small">State *</label>
                  <input type="text" className="form-control form-control-sm" value={form.state} readOnly />
                </div>
                <div className="col-3">
                  <label className="form-label small">PIN *</label>
                  <input
                    type="text"
                    maxLength={6}
                    className={`form-control form-control-sm ${fieldErrors.postalCode ? 'is-invalid' : ''}`}
                    value={form.postalCode}
                    onChange={(e) => {
                      setForm({ ...form, postalCode: e.target.value });
                      if (fieldErrors.postalCode) setFieldErrors((p) => ({ ...p, postalCode: '' }));
                    }}
                    placeholder="440001"
                    required
                  />
                  {fieldErrors.postalCode && (
                    <div className="invalid-feedback">{fieldErrors.postalCode}</div>
                  )}
                </div>
              </div>
              <div className="form-check mb-3">
                <input
                  type="checkbox"
                  id="isDefaultAddr"
                  className="form-check-input"
                  checked={form.isDefault}
                  onChange={(e) => setForm({ ...form, isDefault: e.target.checked })}
                />
                <label htmlFor="isDefaultAddr" className="form-check-label small">
                  Set as default pickup address
                </label>
              </div>
              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-sm btn-dm-primary" disabled={saving}>
                  {saving ? 'Saving...' : editingId ? 'Update Address' : 'Add Address'}
                </button>
                {editingId && (
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-secondary"
                    onClick={() => {
                      setEditingId(null);
                      setForm(initialAddr);
                    }}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>

        <div className="col-lg-7">
          {loading ? (
            <Loader />
          ) : addresses.length === 0 ? (
            <EmptyState
              icon="bi-geo-alt"
              title="No saved pickup addresses"
              description="Add a Nagpur pickup address to create donations."
            />
          ) : (
            <div className="d-flex flex-column gap-3">
              {addresses.map((addr) => (
                <div className="dm-card p-3" key={addr._id}>
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <span className="badge bg-dm-sage text-dm-dark me-2">{addr.label}</span>
                      {addr.isDefault && <span className="badge bg-success">Default</span>}
                      <p className="mb-1 mt-2 small fw-medium">{addr.fullAddress}</p>
                      <p className="mb-0 small text-muted">
                        {addr.landmark ? `${addr.landmark}, ` : ''}
                        {addr.city}, {addr.state} - {addr.postalCode}
                      </p>
                    </div>
                    <div className="d-flex gap-2">
                      <button
                        onClick={() => handleEdit(addr)}
                        className="btn btn-sm btn-outline-secondary"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(addr._id)}
                        className="btn btn-sm btn-outline-danger"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SavedAddresses;
