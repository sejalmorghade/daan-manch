import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import RoleBasedRoute from './RoleBasedRoute';
import ApprovedRecipientRoute from './ApprovedRecipientRoute';

import PublicLayout from '../layouts/PublicLayout';
import AuthLayout from '../layouts/AuthLayout';
import DonorLayout from '../layouts/DonorLayout';
import NGOLayout from '../layouts/NGOLayout';
import BeneficiaryLayout from '../layouts/BeneficiaryLayout';
import AdminLayout from '../layouts/AdminLayout';

// Public Pages
import Home from '../pages/public/Home';
import About from '../pages/public/About';
import HowItWorks from '../pages/public/HowItWorks';
import Contact from '../pages/public/Contact';
import FAQs from '../pages/public/FAQs';
import Terms from '../pages/public/Terms';
import PrivacyPolicy from '../pages/public/PrivacyPolicy';
import NotFound from '../pages/public/NotFound';

// Auth Pages
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import DonorRegister from '../pages/auth/DonorRegister';
import NGORegister from '../pages/auth/NGORegister';
import BeneficiaryRegister from '../pages/auth/BeneficiaryRegister';
import RegistrationStatus from '../pages/auth/RegistrationStatus';

// Shared Authenticated Views
import NotificationsView from '../components/notifications/NotificationsView';
import ComplaintsView from '../components/complaints/ComplaintsView';
import ProfileView from '../components/profile/ProfileView';

// Donor Pages
import DonorDashboard from '../pages/donor/DonorDashboard';
import CreateDonation from '../pages/donor/CreateDonation';
import MyDonations from '../pages/donor/MyDonations';
import DonationDetails from '../pages/donor/DonationDetails';
import Recipients from '../pages/donor/Recipients';
import SavedAddresses from '../pages/donor/SavedAddresses';
import DonationHistory from '../pages/donor/DonationHistory';
import Reminders from '../pages/donor/Reminders';
import Feedback from '../pages/donor/Feedback';

// Recipient Pages (NGO & Beneficiary)
import RecipientDashboard from '../pages/recipient/RecipientDashboard';
import RecipientRequests from '../pages/recipient/RecipientRequests';
import RecipientDonations from '../pages/recipient/RecipientDonations';
import RecipientDonationDetails from '../pages/recipient/RecipientDonationDetails';

// Admin Pages
import AdminDashboard from '../pages/admin/AdminDashboard';
import UserManagement from '../pages/admin/UserManagement';
import VerificationManagement from '../pages/admin/VerificationManagement';
import DonationManagement from '../pages/admin/DonationManagement';
import AdminDonationDetails from '../pages/admin/AdminDonationDetails';
import CategoryManagement from '../pages/admin/CategoryManagement';
import ComplaintManagement from '../pages/admin/ComplaintManagement';
import FeedbackManagement from '../pages/admin/FeedbackManagement';
import Reports from '../pages/admin/Reports';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Website Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faqs" element={<FAQs />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      </Route>

      {/* Authentication Routes */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/register/donor" element={<DonorRegister />} />
        <Route path="/register/ngo" element={<NGORegister />} />
        <Route path="/register/beneficiary" element={<BeneficiaryRegister />} />
      </Route>

      {/* Protected Authenticated Routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<RoleBasedRoute allowedRoles={['ngo', 'beneficiary']} />}>
          <Route path="/registration-status" element={<RegistrationStatus />} />
        </Route>

        {/* Donor Routes */}
        <Route element={<RoleBasedRoute allowedRoles={['donor']} />}>
          <Route path="/donor" element={<DonorLayout />}>
            <Route index element={<Navigate to="/donor/dashboard" replace />} />
            <Route path="dashboard" element={<DonorDashboard />} />
            <Route path="donations/new" element={<CreateDonation />} />
            <Route path="donations" element={<MyDonations />} />
            <Route path="donations/:donationId" element={<DonationDetails />} />
            <Route path="recipients" element={<Recipients />} />
            <Route path="addresses" element={<SavedAddresses />} />
            <Route path="history" element={<DonationHistory />} />
            <Route path="notifications" element={<NotificationsView />} />
            <Route path="reminders" element={<Reminders />} />
            <Route path="feedback" element={<Feedback />} />
            <Route path="complaints" element={<ComplaintsView />} />
            <Route path="profile" element={<ProfileView />} />
          </Route>
        </Route>

        {/* NGO Routes */}
        <Route element={<RoleBasedRoute allowedRoles={['ngo']} />}>
          <Route path="/ngo" element={<NGOLayout />}>
            <Route index element={<Navigate to="/ngo/dashboard" replace />} />
            <Route path="dashboard" element={<RecipientDashboard roleType="ngo" />} />
            <Route path="profile" element={<ProfileView />} />
            <Route path="verification-status" element={<RegistrationStatus />} />
            <Route path="notifications" element={<NotificationsView />} />
            <Route path="complaints" element={<ComplaintsView />} />
            <Route element={<ApprovedRecipientRoute roleType="ngo" />}>
              <Route path="requests" element={<RecipientRequests roleType="ngo" />} />
              <Route
                path="requests/:donationId"
                element={<RecipientDonationDetails roleType="ngo" />}
              />
              <Route path="donations" element={<RecipientDonations roleType="ngo" />} />
              <Route
                path="donations/:donationId"
                element={<RecipientDonationDetails roleType="ngo" />}
              />
              <Route
                path="history"
                element={<RecipientDonations roleType="ngo" historyOnly />}
              />
            </Route>
          </Route>
        </Route>

        {/* Individual Beneficiary Routes */}
        <Route element={<RoleBasedRoute allowedRoles={['beneficiary']} />}>
          <Route path="/beneficiary" element={<BeneficiaryLayout />}>
            <Route index element={<Navigate to="/beneficiary/dashboard" replace />} />
            <Route path="dashboard" element={<RecipientDashboard roleType="beneficiary" />} />
            <Route path="profile" element={<ProfileView />} />
            <Route path="verification-status" element={<RegistrationStatus />} />
            <Route path="notifications" element={<NotificationsView />} />
            <Route path="complaints" element={<ComplaintsView />} />
            <Route element={<ApprovedRecipientRoute roleType="beneficiary" />}>
              <Route path="requests" element={<RecipientRequests roleType="beneficiary" />} />
              <Route
                path="requests/:donationId"
                element={<RecipientDonationDetails roleType="beneficiary" />}
              />
              <Route path="donations" element={<RecipientDonations roleType="beneficiary" />} />
              <Route
                path="donations/:donationId"
                element={<RecipientDonationDetails roleType="beneficiary" />}
              />
              <Route
                path="history"
                element={<RecipientDonations roleType="beneficiary" historyOnly />}
              />
            </Route>
          </Route>
        </Route>

        {/* Admin Routes */}
        <Route element={<RoleBasedRoute allowedRoles={['admin']} />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="users" element={<UserManagement />} />
            <Route path="users/donors" element={<UserManagement defaultRole="donor" />} />
            <Route path="users/ngos" element={<UserManagement defaultRole="ngo" />} />
            <Route
              path="users/beneficiaries"
              element={<UserManagement defaultRole="beneficiary" />}
            />
            <Route
              path="verifications/ngos"
              element={<VerificationManagement roleType="ngo" />}
            />
            <Route
              path="verifications/beneficiaries"
              element={<VerificationManagement roleType="beneficiary" />}
            />
            <Route path="donations" element={<DonationManagement />} />
            <Route path="donations/:donationId" element={<AdminDonationDetails />} />
            <Route path="categories" element={<CategoryManagement />} />
            <Route path="complaints" element={<ComplaintManagement />} />
            <Route path="feedback" element={<FeedbackManagement />} />
            <Route path="reports" element={<Reports />} />
            <Route path="notifications" element={<NotificationsView />} />
            <Route path="profile" element={<ProfileView />} />
          </Route>
        </Route>
      </Route>

      {/* Fallback 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
