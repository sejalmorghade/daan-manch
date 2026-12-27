import { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../../services/authService';
import { useAuth } from '../../hooks/useAuth';
import { NGO_DOCUMENT_LABELS } from '../../utils/constants';
import {
  isValidEmail,
  validateFullName,
  validateMobile,
  validatePasswordPolicy,
  focusFirstInvalidField
} from '../../utils/validation';

const NGORegister = () => {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    organizationName: '',
    registrationType: 'Trust',
    registrationNumber: '',
    contactPerson: '',
    description: '',
    fullAddress: '',
    landmark: '',
    city: 'Nagpur',
    state: 'Maharashtra',
    postalCode: ''
  });
  const [files, setFiles] = useState({});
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

  const handleFileChange = (field, file) => {
    setFiles((prev) => ({ ...prev, [field]: file }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const errs = {};
    const nameErr = validateFullName(form.fullName);
    if (nameErr) errs.fullName = nameErr;

    if (!form.contactPerson.trim()) {
      errs.contactPerson = 'Authorized contact person is required.';
    }

    const trimmedEmail = form.email.trim();
    if (!trimmedEmail) errs.email = 'Email is required.';
    else if (!isValidEmail(trimmedEmail)) errs.email = 'Please provide a valid email address.';

    const phoneErr = validateMobile(form.phone);
    if (phoneErr) errs.phone = phoneErr;

    const passErr = validatePasswordPolicy(form.password);
    if (passErr) errs.password = passErr;

    if (!form.organizationName.trim()) {
      errs.organizationName = 'Organization name is required.';
    }
    if (!form.registrationType) {
      errs.registrationType = 'Registration type is required.';
    }
    if (!form.registrationNumber.trim()) {
      errs.registrationNumber = 'Registration number is required.';
    }
    if (!form.fullAddress.trim()) {
      errs.fullAddress = 'Organization address is required.';
    }
    if (!form.postalCode.trim()) {
      errs.postalCode = 'PIN code is required.';
    } else if (!/^\d{6}$/.test(form.postalCode.trim())) {
      errs.postalCode = 'Enter a valid 6-digit PIN code.';
    }

    Object.keys(NGO_DOCUMENT_LABELS).forEach((docField) => {
      if (!files[docField]) {
        errs[docField] = 'This verification document is required.';
      }
    });

    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const errs = validate();
    setFieldErrors(errs);
    if (Object.keys(errs).length > 0) {
      setError('Please complete all required fields and upload all 5 verification documents.');
      focusFirstInvalidField(formRef.current);
      return;
    }

    const requiredDocs = Object.keys(NGO_DOCUMENT_LABELS);
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, typeof v === 'string' ? v.trim() : v));
    fd.set('password', form.password);
    requiredDocs.forEach((docField) => fd.append(docField, files[docField]));

    setSubmitting(true);
    try {
      const res = await authService.registerNgo(fd);
      setUser(res.data?.data?.user);
      navigate('/ngo/verification-status', { replace: true });
    } catch (err) {
      setError(err.message || 'NGO registration failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <div className="dm-card p-4 p-md-5">
          <h3 className="fw-bold mb-1">NGO Registration</h3>
          <p className="text-muted small mb-4">
            Submit organization details and verification documents. Accounts remain Pending until
            Admin approval.
          </p>

          {error && <div className="alert alert-danger py-2 small">{error}</div>}

          <form ref={formRef} onSubmit={handleSubmit} noValidate>
            <h6 className="text-dm-dark border-bottom pb-2 mb-3">Account & Representative</h6>
            <div className="row g-3 mb-4">
              <div className="col-md-6">
                <label className="form-label">Representative Full Name *</label>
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
                <label className="form-label">Authorized Contact Person *</label>
                <input
                  type="text"
                  name="contactPerson"
                  className={`form-control ${fieldErrors.contactPerson ? 'is-invalid' : ''}`}
                  value={form.contactPerson}
                  onChange={handleChange}
                  required
                />
                {fieldErrors.contactPerson && (
                  <div className="invalid-feedback">{fieldErrors.contactPerson}</div>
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
            </div>

            <h6 className="text-dm-dark border-bottom pb-2 mb-3">Organization Details</h6>
            <div className="row g-3 mb-4">
              <div className="col-md-6">
                <label className="form-label">Organization Name *</label>
                <input
                  type="text"
                  name="organizationName"
                  className={`form-control ${fieldErrors.organizationName ? 'is-invalid' : ''}`}
                  value={form.organizationName}
                  onChange={handleChange}
                  required
                />
                {fieldErrors.organizationName && (
                  <div className="invalid-feedback">{fieldErrors.organizationName}</div>
                )}
              </div>
              <div className="col-md-3">
                <label className="form-label">Registration Type *</label>
                <select
                  name="registrationType"
                  className={`form-select ${fieldErrors.registrationType ? 'is-invalid' : ''}`}
                  value={form.registrationType}
                  onChange={handleChange}
                >
                  <option value="Trust">Trust</option>
                  <option value="Society">Society</option>
                  <option value="Section 8">Section 8</option>
                </select>
                {fieldErrors.registrationType && (
                  <div className="invalid-feedback">{fieldErrors.registrationType}</div>
                )}
              </div>
              <div className="col-md-3">
                <label className="form-label">Registration No. *</label>
                <input
                  type="text"
                  name="registrationNumber"
                  className={`form-control ${fieldErrors.registrationNumber ? 'is-invalid' : ''}`}
                  value={form.registrationNumber}
                  onChange={handleChange}
                  required
                />
                {fieldErrors.registrationNumber && (
                  <div className="invalid-feedback">{fieldErrors.registrationNumber}</div>
                )}
              </div>
              <div className="col-12">
                <label className="form-label">Organization Description</label>
                <textarea
                  name="description"
                  className="form-control"
                  rows="2"
                  value={form.description}
                  onChange={handleChange}
                />
              </div>
              <div className="col-12">
                <label className="form-label">Organization Address *</label>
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
                  placeholder="440001"
                  required
                />
                {fieldErrors.postalCode && (
                  <div className="invalid-feedback">{fieldErrors.postalCode}</div>
                )}
              </div>
            </div>

            <h6 className="text-dm-dark border-bottom pb-2 mb-3">
              Required Verification Documents (PDF, JPG, PNG — Max 5MB each)
            </h6>
            <div className="row g-3 mb-4">
              {Object.entries(NGO_DOCUMENT_LABELS).map(([field, label]) => (
                <div className="col-md-6" key={field}>
                  <label className="form-label small fw-medium">{label} *</label>
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    className={`form-control form-control-sm ${fieldErrors[field] ? 'is-invalid' : ''}`}
                    onChange={(e) => handleFileChange(field, e.target.files[0])}
                    required
                  />
                  {fieldErrors[field] && (
                    <div className="invalid-feedback">{fieldErrors[field]}</div>
                  )}
                </div>
              ))}
            </div>

            <button type="submit" className="btn btn-dm-primary w-100" disabled={submitting}>
              {submitting ? 'Submitting Application...' : 'Submit NGO Registration'}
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

export default NGORegister;
