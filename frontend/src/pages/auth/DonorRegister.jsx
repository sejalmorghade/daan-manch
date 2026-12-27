import { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../../services/authService';
import { useAuth } from '../../hooks/useAuth';
import {
  isValidEmail,
  validateFullName,
  validateMobile,
  validatePasswordPolicy,
  focusFirstInvalidField
} from '../../utils/validation';

const DonorRegister = () => {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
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

    if (!form.confirmPassword) {
      errs.confirmPassword = 'Confirm password is required.';
    } else if (form.password !== form.confirmPassword) {
      errs.confirmPassword = 'Passwords do not match.';
    }

    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const errs = validate();
    setFieldErrors(errs);
    if (Object.keys(errs).length > 0) {
      focusFirstInvalidField(formRef.current);
      return;
    }

    setSubmitting(true);
    try {
      const res = await authService.registerDonor({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        password: form.password
      });
      setUser(res.data?.data?.user);
      navigate('/donor/dashboard', { replace: true });
    } catch (err) {
      setError(err.message || 'Registration failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-7 col-lg-6">
        <div className="dm-card p-4 p-md-5">
          <h3 className="fw-bold mb-1">Donor Registration</h3>
          <p className="text-muted small mb-4">Create your donor account on Daan Manch</p>

          {error && <div className="alert alert-danger py-2 small">{error}</div>}

          <form ref={formRef} onSubmit={handleSubmit} noValidate>
            <div className="mb-3">
              <label className="form-label fw-medium">
                Full Name <span className="text-danger">*</span>
              </label>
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

            <div className="mb-3">
              <label className="form-label fw-medium">
                Email Address <span className="text-danger">*</span>
              </label>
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

            <div className="mb-3">
              <label className="form-label fw-medium">
                Mobile Number (10-digit) <span className="text-danger">*</span>
              </label>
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

            <div className="row g-3 mb-4">
              <div className="col-sm-6">
                <label className="form-label fw-medium">
                  Password <span className="text-danger">*</span>
                </label>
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
                  <div className="form-text">Min 8 chars, include letters & numbers.</div>
                )}
              </div>
              <div className="col-sm-6">
                <label className="form-label fw-medium">
                  Confirm Password <span className="text-danger">*</span>
                </label>
                <div className="input-group">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    autoComplete="new-password"
                    className={`form-control ${fieldErrors.confirmPassword ? 'is-invalid' : ''}`}
                    value={form.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                    title={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                  >
                    <i className={`bi ${showConfirmPassword ? 'bi-eye-slash' : 'bi-eye'}`} />
                  </button>
                  {fieldErrors.confirmPassword && (
                    <div className="invalid-feedback d-block">{fieldErrors.confirmPassword}</div>
                  )}
                </div>
              </div>
            </div>

            <button type="submit" className="btn btn-dm-primary w-100" disabled={submitting}>
              {submitting ? 'Creating Account...' : 'Register as Donor'}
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

export default DonorRegister;
