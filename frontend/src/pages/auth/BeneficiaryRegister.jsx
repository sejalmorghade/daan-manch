import { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../../services/authService';
import { useAuth } from '../../hooks/useAuth';
import {
  BENEFICIARY_ID_OPTIONS,
  BENEFICIARY_ADDRESS_OPTIONS
} from '../../utils/constants';
import {
  isValidEmail,
  validateFullName,
  validateMobile,
  validatePasswordPolicy,
  focusFirstInvalidField
} from '../../utils/validation';

const BeneficiaryRegister = () => {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    purpose: '',
    fullAddress: '',
    landmark: '',
    city: 'Nagpur',
    state: 'Maharashtra',
    postalCode: '',
    identityDocumentType: 'Voter ID',
    addressDocumentType: 'Voter ID'
  });
  const [identityFile, setIdentityFile] = useState(null);
  const [addressFile, setAddressFile] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const formRef = useRef(null);
  const { setUser } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const errs = {};
    const nameErr = validateFullName(form.fullName);
    if (nameErr) errs.fullName = nameErr;

    const trimmedEmail = form.email.trim();
    if (!trimmedEmail) errs.email = 'Email is required.';
    else if (!isValidEmail(trimmedEmail)) errs.email = 'Please provide a valid email address.';

    const phoneErr = validateMobile(form.phone);
    if (phoneErr) errs.phone = phoneErr;

    const passErr = validatePasswordPolicy(form.password);
    if (passErr) errs.password = passErr;

    if (!form.purpose.trim()) {
      errs.purpose = 'Purpose is required.';
    } else if (form.purpose.trim().length < 10) {
      errs.purpose = 'Purpose must be at least 10 characters.';
    }

    if (!form.fullAddress.trim()) {
      errs.fullAddress = 'Residential address is required.';
    }
    if (!form.postalCode.trim()) {
      errs.postalCode = 'PIN code is required.';
    } else if (!/^\d{6}$/.test(form.postalCode.trim())) {
      errs.postalCode = 'Enter a valid 6-digit PIN code.';
    }

    if (!identityFile) errs.identity_proof = 'Government identity proof is required.';
    if (!addressFile) errs.address_proof = 'Current address proof is required.';

    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const errs = validate();
    setFieldErrors(errs);
    if (Object.keys(errs).length > 0) {
      setError('Please complete all required fields and upload both verification documents.');
      focusFirstInvalidField(formRef.current);
      return;
    }

    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, typeof v === 'string' ? v.trim() : v));
    fd.set('password', form.password);
    fd.append('identity_proof', identityFile);
    fd.append('address_proof', addressFile);

    setSubmitting(true);
    try {
      const res = await authService.registerBeneficiary(fd);
      setUser(res.data?.data?.user);
      navigate('/beneficiary/verification-status', { replace: true });
    } catch (err) {
      setError(err.message || 'Beneficiary registration failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <div className="dm-card p-4 p-md-5">
          <h3 className="fw-bold mb-1">Individual Beneficiary Registration</h3>
          <p className="text-muted small mb-4">
            Register independently to receive donations after Administrator verification.
          </p>

          <div className="alert alert-warning small">
            <i className="bi bi-shield-lock me-2" />
            <strong>Privacy Notice:</strong> Full Aadhaar numbers are never collected. If uploading
            Aadhaar, please use a <strong>masked Aadhaar copy</strong> only.
          </div>

          {error && <div className="alert alert-danger py-2 small">{error}</div>}

          <form ref={formRef} onSubmit={handleSubmit} noValidate>
            <div className="row g-3 mb-4">
              <div className="col-md-6">
                <label className="form-label">Full Name *</label>
                <input
                  type="text"
                  name="fullName"
                  className={`form-control ${fieldErrors.fullName ? 'is-invalid' : ''}`}
                  value={form.fullName}
                  onChange={handleChange}
                  required
                />
                {fieldErrors.fullName && (
                  <div className="invalid-feedback">{fieldErrors.fullName}</div>
                )}
              </div>
              <div className="col-md-6">
                <label className="form-label">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  className={`form-control ${fieldErrors.email ? 'is-invalid' : ''}`}
                  value={form.email}
                  onChange={handleChange}
                  required
                />
                {fieldErrors.email && <div className="invalid-feedback">{fieldErrors.email}</div>}
              </div>
              <div className="col-md-6">
                <label className="form-label">Mobile Number (10-digit) *</label>
                <input
                  type="tel"
                  name="phone"
                  maxLength={10}
                  className={`form-control ${fieldErrors.phone ? 'is-invalid' : ''}`}
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="9876543210"
                  required
                />
                {fieldErrors.phone && <div className="invalid-feedback">{fieldErrors.phone}</div>}
              </div>
              <div className="col-md-6">
                <label className="form-label">Password *</label>
                <div className="input-group">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    autoComplete="new-password"
                    className={`form-control ${fieldErrors.password ? 'is-invalid' : ''}`}
                    value={form.password}
                    onChange={handleChange}
                    required
                  />
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    title={showPassword ? 'Hide password' : 'Show password'}
                  >
                    <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`} />
                  </button>
                  {fieldErrors.password && (
                    <div className="invalid-feedback d-block">{fieldErrors.password}</div>
                  )}
                </div>
                {!fieldErrors.password && (
                  <div className="form-text">Min 8 chars with letters & numbers.</div>
                )}
              </div>
              <div className="col-12">
                <label className="form-label">Reason / Purpose for Requesting Donations *</label>
                <textarea
                  name="purpose"
                  className={`form-control ${fieldErrors.purpose ? 'is-invalid' : ''}`}
                  rows="2"
                  value={form.purpose}
                  onChange={handleChange}
                  placeholder="Briefly describe your need (min 10 characters)"
                  required
                />
                {fieldErrors.purpose && (
                  <div className="invalid-feedback">{fieldErrors.purpose}</div>
                )}
              </div>
              <div className="col-12">
                <label className="form-label">Current Residential Address *</label>
                <input
                  type="text"
                  name="fullAddress"
                  className={`form-control ${fieldErrors.fullAddress ? 'is-invalid' : ''}`}
                  value={form.fullAddress}
                  onChange={handleChange}
                  required
                />
                {fieldErrors.fullAddress && (
                  <div className="invalid-feedback">{fieldErrors.fullAddress}</div>
                )}
              </div>
              <div className="col-md-4">
                <label className="form-label">Landmark</label>
                <input
                  type="text"
                  name="landmark"
                  className="form-control"
                  value={form.landmark}
                  onChange={handleChange}
                />
              </div>
              <div className="col-md-3">
                <label className="form-label">City *</label>
                <input type="text" name="city" className="form-control" value={form.city} readOnly />
              </div>
              <div className="col-md-3">
                <label className="form-label">State *</label>
                <input
                  type="text"
                  name="state"
                  className="form-control"
                  value={form.state}
                  readOnly
                />
              </div>
              <div className="col-md-2">
                <label className="form-label">PIN Code *</label>
                <input
                  type="text"
                  name="postalCode"
                  maxLength={6}
                  className={`form-control ${fieldErrors.postalCode ? 'is-invalid' : ''}`}
                  value={form.postalCode}
                  onChange={handleChange}
                  required
                />
                {fieldErrors.postalCode && (
                  <div className="invalid-feedback">{fieldErrors.postalCode}</div>
                )}
              </div>
            </div>

            <h6 className="text-dm-dark border-bottom pb-2 mb-3">
              Verification Documents (PDF, JPG, PNG — Max 5MB each)
            </h6>
            <div className="row g-3 mb-4">
              <div className="col-md-6">
                <label className="form-label small fw-medium">Identity Proof Type *</label>
                <select
                  name="identityDocumentType"
                  className="form-select form-select-sm mb-2"
                  value={form.identityDocumentType}
                  onChange={handleChange}
                >
                  {BENEFICIARY_ID_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  className={`form-control form-control-sm ${fieldErrors.identity_proof ? 'is-invalid' : ''}`}
                  onChange={(e) => {
                    setIdentityFile(e.target.files[0] || null);
                    if (fieldErrors.identity_proof) {
                      setFieldErrors((prev) => ({ ...prev, identity_proof: '' }));
                    }
                  }}
                  required
                />
                {fieldErrors.identity_proof && (
                  <div className="invalid-feedback">{fieldErrors.identity_proof}</div>
                )}
              </div>

              <div className="col-md-6">
                <label className="form-label small fw-medium">Address Proof Type *</label>
                <select
                  name="addressDocumentType"
                  className="form-select form-select-sm mb-2"
                  value={form.addressDocumentType}
                  onChange={handleChange}
                >
                  {BENEFICIARY_ADDRESS_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  className={`form-control form-control-sm ${fieldErrors.address_proof ? 'is-invalid' : ''}`}
                  onChange={(e) => {
                    setAddressFile(e.target.files[0] || null);
                    if (fieldErrors.address_proof) {
                      setFieldErrors((prev) => ({ ...prev, address_proof: '' }));
                    }
                  }}
                  required
                />
                {fieldErrors.address_proof && (
                  <div className="invalid-feedback">{fieldErrors.address_proof}</div>
                )}
              </div>
            </div>

            <button type="submit" className="btn btn-dm-primary w-100" disabled={submitting}>
              {submitting ? 'Submitting Application...' : 'Submit Beneficiary Registration'}
            </button>
          </form>

          <p className="text-center small text-muted mt-3 mb-0">
            Already registered? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default BeneficiaryRegister;
