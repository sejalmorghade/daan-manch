import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { notificationService } from '../../services/notificationService';
import { useAuth } from '../../hooks/useAuth';
import Loader from '../common/Loader';
import EmptyState from '../common/EmptyState';
import Pagination from '../common/Pagination';
import { formatDateTime } from '../../utils/formatDate';

const NotificationsView = () => {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1 });
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchNotifications = useCallback(async (page = 1) => {
    setLoading(true);
    setError('');
    try {
      const res = await notificationService.getNotifications({ page, limit: 15 });
      setNotifications(res.data?.data?.notifications || []);
      setUnreadCount(res.data?.data?.unreadCount || 0);
      setPagination(res.data?.pagination || { page: 1, totalPages: 1 });
    } catch (err) {
      setError(err.message || 'Failed to load notifications.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNotifications(1);
  }, [fetchNotifications]);

  const handleMarkRead = async (id) => {
    try {
      await notificationService.markAsRead(id);
      setNotifications((prev) => prev.map((n) => (n._id === id ? { ...n, isRead: true } : n)));
      setUnreadCount((c) => Math.max(0, c - 1));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await notificationService.markAllAsRead();
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
      setUnreadCount(0);
    } catch (err) {
      setError(err.message);
    }
  };

  const getDonationLink = (donationId) => {
    if (!donationId) return null;
    if (user?.role === 'donor') return `/donor/donations/${donationId}`;
    if (user?.role === 'ngo') return `/ngo/donations/${donationId}`;
    if (user?.role === 'beneficiary') return `/beneficiary/donations/${donationId}`;
    if (user?.role === 'admin') return `/admin/donations/${donationId}`;
    return null;
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <div>
          <h3 className="fw-bold mb-0">Notifications</h3>
          <small className="text-muted">{unreadCount} unread notification(s)</small>
        </div>
        {unreadCount > 0 && (
          <button onClick={handleMarkAllRead} className="btn btn-sm btn-dm-outline">
            <i className="bi bi-check2-all me-1" /> Mark All as Read
          </button>
        )}
      </div>

      {error && <div className="alert alert-danger py-2 small">{error}</div>}

      {notifications.length === 0 ? (
        <EmptyState
          icon="bi-bell-slash"
          title="No notifications yet"
          description="Important updates about donations, verifications, and complaints will appear here."
        />
      ) : (
        <div className="d-flex flex-column gap-2">
          {notifications.map((n) => {
            const dLink = getDonationLink(n.relatedDonation);
            return (
              <div
                key={n._id}
                className={`dm-card p-3 ${!n.isRead ? 'border-start border-4 border-success' : ''}`}
              >
                <div className="d-flex justify-content-between align-items-start gap-2">
                  <div>
                    <div className="d-flex align-items-center gap-2 mb-1">
                      <h6 className="mb-0">{n.title}</h6>
                      {!n.isRead && <span className="badge bg-success">New</span>}
                    </div>
                    <p className="small text-muted mb-1">{n.message}</p>
                    <small className="text-muted" style={{ fontSize: '0.75rem' }}>
                      {formatDateTime(n.createdAt)}
                    </small>
                  </div>
                  <div className="d-flex gap-2 flex-shrink-0">
                    {dLink && (
                      <Link to={dLink} className="btn btn-sm btn-dm-outline">
                        View
                      </Link>
                    )}
                    {!n.isRead && (
                      <button
                        onClick={() => handleMarkRead(n._id)}
                        className="btn btn-sm btn-light border"
                      >
                        Mark Read
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
          <Pagination
            page={pagination.page}
            totalPages={pagination.totalPages}
            onPageChange={fetchNotifications}
          />
        </div>
      )}
    </div>
  );
};

export default NotificationsView;
