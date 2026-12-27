import { useState } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import NotificationBell from '../notifications/NotificationBell';
import { useAuth } from '../../hooks/useAuth';

const DashboardLayout = ({ roleTitle, navItems, notificationsPath, profilePath }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="dm-dashboard-wrapper">
      <Sidebar
        title={roleTitle}
        subtitle={roleTitle}
        navItems={navItems}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="dm-main-content">
        <header className="dm-topbar">
          <div className="d-flex align-items-center gap-2">
            <button
              type="button"
              className="btn btn-outline-secondary btn-sm d-lg-none"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <i className="bi bi-list fs-5" />
            </button>
            <span className="fw-semibold text-dm-dark d-none d-sm-inline">{roleTitle}</span>
          </div>

          <div className="d-flex align-items-center gap-3">
            <NotificationBell notificationsPath={notificationsPath} />
            <Link to={profilePath} className="text-decoration-none text-dark small fw-medium">
              <i className="bi bi-person-circle me-1 text-dm-green" />
              {user?.ngoProfile?.organizationName || user?.fullName}
            </Link>
            <button onClick={handleLogout} className="btn btn-outline-danger btn-sm">
              <i className="bi bi-box-arrow-right me-1" />
              Logout
            </button>
          </div>
        </header>

        <main className="p-3 p-md-4 flex-grow-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
