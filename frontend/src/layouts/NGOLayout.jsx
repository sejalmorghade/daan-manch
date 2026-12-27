import DashboardLayout from '../components/dashboard/DashboardLayout';
import { useAuth } from '../hooks/useAuth';

const NGOLayout = () => {
  const { user } = useAuth();
  const isApproved = user?.ngoProfile?.verificationStatus === 'approved';

  const navItems = [
    { to: '/ngo/dashboard', label: 'Dashboard', icon: 'bi-speedometer2' },
    ...(isApproved
      ? [
          { to: '/ngo/requests', label: 'Donation Requests', icon: 'bi-inbox' },
          { to: '/ngo/donations', label: 'Donations', icon: 'bi-box-seam' },
          { to: '/ngo/history', label: 'Donation History', icon: 'bi-clock-history' }
        ]
      : []),
    { to: '/ngo/verification-status', label: 'Verification Status', icon: 'bi-shield-check' },
    { to: '/ngo/notifications', label: 'Notifications', icon: 'bi-bell' },
    { to: '/ngo/complaints', label: 'Complaints', icon: 'bi-exclamation-circle' },
    { to: '/ngo/profile', label: 'Profile', icon: 'bi-building' }
  ];

  return (
    <DashboardLayout
      roleTitle="NGO Portal"
      navItems={navItems}
      notificationsPath="/ngo/notifications"
      profilePath="/ngo/profile"
    />
  );
};

export default NGOLayout;
