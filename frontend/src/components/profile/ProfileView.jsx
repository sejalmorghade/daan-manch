import { useState, useRef } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { userService } from '../../services/userService';
import StatusBadge from '../common/StatusBadge';
import {
  validateFullName,
  validateMobile,
  validatePasswordPolicy,
  focusFirstInvalidField
} from '../../utils/validation';

const ProfileView = () => {
  const { user, setUser } = useAuth();
  const [form, setForm] = useState({
    fullName: user?.fullName || '',
    phone: user?.phone || '',
    contactPerson: user?.ngoProfile?.contactPerson || '',
    description: user?.ngoProfile?.description || '',
    purpose: user?.beneficiaryProfile?.purpose || ''
  });
  const [profileErrors, setProfileErrors] = useState({});
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '' });
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [pwErrors, setPwErrors] = useState({});
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const [pwMsg, setPwMsg] = useState('');
  const [pwErr, setPwErr] = useState('');

  const profileFormRef = useRef(null);
  const pwFormRef = useRef(null);

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setMsg('');
    setErr('');

    const errs = {};
    const nameErr = validateFullName(form.fullName);
    if (nameErr) errs.fullName = nameErr;
    const phoneErr = validateMobile(form.phone);
    if (phoneErr) errs.phone = phoneErr;

    setProfileErrors(errs);
    if (Object.keys(errs).length > 0) {
      focusFirstInvalidField(profileFormRef.current);
      return;
    }

    try {
      const res = await userService.updateProfile({
        ...form,
        fullName: form.fullName.trim(),
        phone: form.phone.trim()
      });
      setUser(res.data?.data?.user);
      setMsg('Profile updated successfully.');
    } catch (error) {
      setErr(error.message || 'Failed to update profile.');
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setPwMsg('');
    setPwErr('');

    const errs = {};
    if (!passwords.currentPassword) {
      errs.currentPassword = 'Current password is required.';
    }
    const newPassErr = validatePasswordPolicy(passwords.newPassword);
    if (newPassErr) {
      errs.newPassword = newPassErr;
    }

    setPwErrors(errs);
    if (Object.keys(errs).length > 0) {
      focusFirstInvalidField(pwFormRef.current);
      return;
    }

    try {
      await userService.changePassword(passwords);
      setPwMsg('Password changed successfully.');
      setPasswords({ currentPassword: '', newPassword: '' });
    } catch (error) {
      setPwErr(error.message || 'Failed to change password.');
    }
  };

  return (
    <div>
      <h3 className="fw-bold mb-3">My Profile</h3>
      <div className="row g-4">
        <div className="col-lg-7">
          <div className="dm-card p-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="mb-0">Account Information</h5>
              <StatusBadge status={user?.accountStatus} />
            </div>

            {msg && <div className="alert alert-success py-2 small">{msg}</div>}
            {err && <div className="alert alert-danger py-2 small">{err}</div>}

            <form ref={profileFormRef} onSubmit={handleProfileSave} noValidate>
              <div className="mb-3">
                <label className="form-label">Email Address</label>
                <input type="email" className="form-control" value={user?.email || ''} disabled />
              </div>
              <div className="mb-3">
                <label className="form-label">Full Name *</label>
                <input
                  type="text"
                  className={`form-control ${profileErrors.fullName ? 'is-invalid' : ''}`}
                  value={form.fullName}
                  onChange={(e) => {
                    setForm({ ...form, fullName: e.target.value });
                    if (profileErrors.fullName) setProfileErrors((p) => ({ ...p, fullName: '' }));
                  }}
                  required
                />
                {profileErrors.fullName && (
                  <div className="invalid-feedback">{profileErrors.fullName}</div>
                )}
              </div>
              <div className="mb-3">
                <label className="form-label">Mobile Number *</label>
                <input
                  type="tel"
                  maxLength={10}
                  className={`form-control ${profileErrors.phone ? 'is-invalid' : ''}`}
                  value={form.phone}
                  onChange={(e) => {
                    setForm({ ...form, phone: e.target.value });
                    if (profileErrors.phone) setProfileErrors((p) => ({ ...p, phone: '' }));
                  }}
                  required
                />
                {profileErrors.phone && (
                  <div className="invalid-feedback">{profileErrors.phone}</div>
                )}
              </div>

              {user?.role === 'ngo' && (
                <>
                  <div className="mb-3">
                    <label className="form-label">Organization Name</label>
                    <input
                      type="text"
                      className="form-control"
                      value={user?.ngoProfile?.organizationName || ''}
                      disabled
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Authorized Contact Person</label>
                    <input
                      type="text"
                      className="form-control"
                      value={form.contactPerson}
                      onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Organization Description</label>
                    <textarea
                      className="form-control"
                      rows="3"
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                    />
                  </div>
                </>
              )}

              {user?.role === 'beneficiary' && (
                <div className="mb-3">
                  <label className="form-label">Purpose / Need Description</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    value={form.purpose}
                    onChange={(e) => setForm({ ...form, purpose: e.target.value })}
                  />
                </div>
              )}

              <button type="submit" className="btn btn-dm-primary">
                Save Profile Changes
              </button>
            </form>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="dm-card p-4">
            <h5 className="mb-3">Change Password</h5>
            {pwMsg && <div className="alert alert-success py-2 small">{pwMsg}</div>}
            {pwErr && <div className="alert alert-danger py-2 small">{pwErr}</div>}

            <form ref={pwFormRef} onSubmit={handlePasswordChange} noValidate>
              <div className="mb-3">
                <label className="form-label">Current Password *</label>
                <div className="input-group">
                  <input
                    type={showCurrentPassword ? 'text' : 'password'}
                    className={`form-control ${pwErrors.currentPassword ? 'is-invalid' : ''}`}
                    value={passwords.currentPassword}
                    onChange={(e) => {
                      setPasswords({ ...passwords, currentPassword: e.target.value });
                      if (pwErrors.currentPassword) setPwErrors((p) => ({ ...p, currentPassword: '' }));
                    }}
                    required
                  />
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => setShowCurrentPassword((prev) => !prev)}
                    aria-label={showCurrentPassword ? 'Hide current password' : 'Show current password'}
                    title={showCurrentPassword ? 'Hide current password' : 'Show current password'}
                  >
                    <i className={`bi ${showCurrentPassword ? 'bi-eye-slash' : 'bi-eye'}`} />
                  </button>
                  {pwErrors.currentPassword && (
                    <div className="invalid-feedback d-block">{pwErrors.currentPassword}</div>
                  )}
                </div>
              </div>
              <div className="mb-3">
                <label className="form-label">New Password *</label>
                <div className="input-group">
                  <input
                    type={showNewPassword ? 'text' : 'password'}
                    className={`form-control ${pwErrors.newPassword ? 'is-invalid' : ''}`}
                    value={passwords.newPassword}
                    onChange={(e) => {
                      setPasswords({ ...passwords, newPassword: e.target.value });
                      if (pwErrors.newPassword) setPwErrors((p) => ({ ...p, newPassword: '' }));
                    }}
                    required
                  />
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => setShowNewPassword((prev) => !prev)}
                    aria-label={showNewPassword ? 'Hide new password' : 'Show new password'}
                    title={showNewPassword ? 'Hide new password' : 'Show new password'}
                  >
                    <i className={`bi ${showNewPassword ? 'bi-eye-slash' : 'bi-eye'}`} />
                  </button>
                  {pwErrors.newPassword && (
                    <div className="invalid-feedback d-block">{pwErrors.newPassword}</div>
                  )}
                </div>
                {!pwErrors.newPassword && (
                  <div className="form-text">Min 8 chars with letters & numbers.</div>
                )}
              </div>
              <button type="submit" className="btn btn-dm-outline w-100">
                Update Password
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileView;
