import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const ApprovedRecipientRoute = ({ roleType }) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const verificationStatus =
    roleType === 'ngo'
      ? user.ngoProfile?.verificationStatus
      : user.beneficiaryProfile?.verificationStatus;

  if (verificationStatus !== 'approved') {
    const redirectPath =
      roleType === 'ngo' ? '/ngo/verification-status' : '/beneficiary/verification-status';
    return <Navigate to={redirectPath} replace />;
  }

  return <Outlet />;
};

export default ApprovedRecipientRoute;
