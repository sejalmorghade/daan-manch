import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { notificationService } from '../../services/notificationService';

const NotificationBell = ({ notificationsPath }) => {
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    let active = true;
    const fetchUnread = async () => {
      try {
        const res = await notificationService.getUnreadCount();
        if (active) setUnreadCount(res.data?.data?.unreadCount || 0);
      } catch {
        // ignore transient error
      }
    };
    fetchUnread();
    const timer = setInterval(fetchUnread, 30000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, []);

  return (
    <Link
      to={notificationsPath}
      className="btn btn-light position-relative border"
      aria-label="Notifications"
      title="View Notifications"
    >
      <i className="bi bi-bell" />
      {unreadCount > 0 && (
        <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
          {unreadCount > 99 ? '99+' : unreadCount}
        </span>
      )}
    </Link>
  );
};

export default NotificationBell;
