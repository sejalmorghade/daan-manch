import DashboardLayout from '../components/dashboard/DashboardLayout';
import { useAuth } from '../hooks/useAuth';

const BeneficiaryLayout = () => {
  const { user } = useAuth();
  const isApproved = user?.beneficiaryProfile?.verificationStatus === 'approved';

  const navItems = [
    { to: '/beneficiary/dashboard', label: 'Dashboard', icon: 'bi-speedometer2' },
    ...(isApproved
      ? [
          { to: '/beneficiary/requests', label: 'Donation Requests', icon: 'bi-inbox' },
          { to: '/beneficiary/donations', label: 'Donations', icon: 'bi-box-seam' },
          { to: '/beneficiary/history', label: 'Donation History', icon: 'bi-clock-history' }
        ]
      : []),
    { to: '/beneficiary/verification-status', label: 'Verification Status', icon: 'bi-shield-check' },
    { to: '/beneficiary/notifications', label: 'Notifications', icon: 'bi-bell' },
    { to: '/beneficiary/complaints', label: 'Complaints', icon: 'bi-exclamation-circle' },
    { to: '/beneficiary/profile', label: 'Profile', icon: 'bi-person' }
  ];

  return (
    <DashboardLayout
      roleTitle="Beneficiary Portal"
      navItems={navItems}
      notificationsPath="/beneficiary/notifications"
      profilePath="/beneficiary/profile"
    />
  );
};

export default BeneficiaryLayout;
