import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { userService } from '../../services/userService';
import { formatDate } from '../../utils/formatDate';

const Reminders = () => {
  const { user, setUser } = useAuth();
  const reminders = user?.donorProfile?.reminders || { enabled: false, intervalMonths: 3 };

  const [enabled, setEnabled] = useState(Boolean(reminders.enabled));
  const [intervalMonths, setIntervalMonths] = useState(reminders.intervalMonths || 3);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  const handleSave = async (e) => {
    e.preventDefault();
    setMsg('');
    setErr('');
    setSaving(true);
    try {
      const res = await userService.updateReminders({
        enabled,
        intervalMonths: Number(intervalMonths)
      });
      const updatedReminders = res.data?.data?.reminders;
      setUser((prev) => ({
        ...prev,
        donorProfile: { ...prev.donorProfile, reminders: updatedReminders }
      }));
      setMsg('Recurring donation reminder preferences saved.');
    } catch (error) {
      setErr(error.message || 'Failed to update reminder settings.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ maxWidth: '700px' }}>
      <h3 className="fw-bold mb-1">Recurring Donation Reminders</h3>
      <p className="text-muted small mb-4">
        Enable optional periodic reminders to consider donating again.
      </p>

      <div className="dm-card p-4">
        {msg && <div className="alert alert-success py-2 small">{msg}</div>}
        {err && <div className="alert alert-danger py-2 small">{err}</div>}

        <form onSubmit={handleSave}>
          <div className="form-check form-switch mb-3">
            <input
              id="reminderSwitch"
              type="checkbox"
              className="form-check-input"
              checked={enabled}
              onChange={(e) => setEnabled(e.target.checked)}
            />
            <label htmlFor="reminderSwitch" className="form-check-label fw-medium">
              Enable optional recurring donation reminders
            </label>
          </div>

          <div className="mb-3" style={{ maxWidth: '260px' }}>
            <label className="form-label small">Reminder Interval (Months)</label>
            <select
              className="form-select form-select-sm"
              value={intervalMonths}
              onChange={(e) => setIntervalMonths(e.target.value)}
              disabled={!enabled}
            >
              <option value={1}>Every 1 month</option>
              <option value={3}>Every 3 months (Recommended)</option>
              <option value={6}>Every 6 months</option>
              <option value={12}>Every 12 months</option>
            </select>
          </div>

          {reminders.nextReminderAt && enabled && (
            <p className="small text-muted mb-3">
              Next scheduled reminder: <strong>{formatDate(reminders.nextReminderAt)}</strong>
            </p>
          )}

          <div className="alert alert-info small mb-3">
            <i className="bi bi-info-circle me-2" />
            <strong>Note:</strong> Reminders only notify you to consider creating a new donation.
            Daan Manch never automatically creates donations, and essential transaction
            notifications always remain enabled.
          </div>

          <button type="submit" className="btn btn-dm-primary" disabled={saving}>
            {saving ? 'Saving...' : 'Save Preferences'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Reminders;
