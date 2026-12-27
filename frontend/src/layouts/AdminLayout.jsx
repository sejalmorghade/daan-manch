import DashboardLayout from '../components/dashboard/DashboardLayout';

const ADMIN_NAV = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: 'bi-speedometer2' },
  { to: '/admin/users', label: 'User Management', icon: 'bi-people', end: true },
  { to: '/admin/users/donors', label: 'Donor Management', icon: 'bi-person-heart' },
  { to: '/admin/users/ngos', label: 'NGO Management', icon: 'bi-building' },
  { to: '/admin/users/beneficiaries', label: 'Beneficiaries', icon: 'bi-person-badge' },
  { to: '/admin/verifications/ngos', label: 'NGO Verification', icon: 'bi-patch-check' },
  { to: '/admin/verifications/beneficiaries', label: 'Beneficiary Verification', icon: 'bi-person-check' },
  { to: '/admin/donations', label: 'Donation Management', icon: 'bi-box2-heart' },
  { to: '/admin/categories', label: 'Category Management', icon: 'bi-tags' },
  { to: '/admin/complaints', label: 'Complaint Management', icon: 'bi-exclamation-triangle' },
  { to: '/admin/feedback', label: 'Feedback Management', icon: 'bi-star' },
  { to: '/admin/reports', label: 'Reports', icon: 'bi-bar-chart' },
  { to: '/admin/notifications', label: 'Notifications', icon: 'bi-bell' },
  { to: '/admin/profile', label: 'Admin Profile', icon: 'bi-person-gear' }
];

const AdminLayout = () => {
  return (
    <DashboardLayout
      roleTitle="Admin Console"
      navItems={ADMIN_NAV}
      notificationsPath="/admin/notifications"
      profilePath="/admin/profile"
    />
  );
};

export default AdminLayout;
