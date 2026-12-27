import DashboardLayout from '../components/dashboard/DashboardLayout';

const DONOR_NAV = [
  { to: '/donor/dashboard', label: 'Dashboard', icon: 'bi-speedometer2' },
  { to: '/donor/donations/new', label: 'Create Donation', icon: 'bi-plus-circle' },
  { to: '/donor/donations', label: 'My Donations', icon: 'bi-box2-heart', end: true },
  { to: '/donor/recipients', label: 'Recipients', icon: 'bi-people' },
  { to: '/donor/addresses', label: 'Pickup Addresses', icon: 'bi-geo-alt' },
  { to: '/donor/history', label: 'Donation History', icon: 'bi-clock-history' },
  { to: '/donor/notifications', label: 'Notifications', icon: 'bi-bell' },
  { to: '/donor/reminders', label: 'Reminders', icon: 'bi-calendar-check' },
  { to: '/donor/feedback', label: 'Feedback', icon: 'bi-star' },
  { to: '/donor/complaints', label: 'Complaints', icon: 'bi-exclamation-circle' },
  { to: '/donor/profile', label: 'Profile', icon: 'bi-person' }
];

const DonorLayout = () => {
  return (
    <DashboardLayout
      roleTitle="Donor Portal"
      navItems={DONOR_NAV}
      notificationsPath="/donor/notifications"
      profilePath="/donor/profile"
    />
  );
};

export default DonorLayout;
