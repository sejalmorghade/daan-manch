
# Daan Manch — Frontend Architecture

**Project:** Daan Manch – Donation & Reuse Platform for Clothes and Household Items
**Frontend:** React.js + Vite
**Language:** JavaScript (ES6+)
**Styling:** Bootstrap 5 + Custom CSS3
**Routing:** React Router
**API Communication:** Axios
**Backend:** Node.js + Express.js REST APIs
**Database:** MongoDB Atlas

---

## 1. Frontend Overview

The frontend of Daan Manch will provide a responsive and user-friendly interface for donors, NGOs, individual beneficiaries, and Admin.

The application will be developed using React.js with Vite as the development and build tool.

The frontend will communicate with the backend through REST APIs and display data according to the authenticated user's role and permissions.

### Main Responsibilities

- Display public website pages.
- Provide registration and login interfaces.
- Display role-specific dashboards.
- Allow donors to create and track donation requests.
- Allow NGOs and beneficiaries to manage assigned donation requests.
- Provide verification status and document submission interfaces.
- Display donation categories and subcategories.
- Manage pickup scheduling and rescheduling interfaces.
- Display in-app notifications.
- Provide complaint submission and management interfaces.
- Allow donors to submit donation feedback.
- Provide Admin management dashboards.
- Display loading states, validation messages, and error messages.
- Maintain responsive layouts across desktop, tablet, and mobile devices.

### Frontend Development Principles

- Use reusable React components.
- Maintain a consistent UI across all user roles.
- Separate pages, components, layouts, services, and utilities.
- Keep API communication separate from UI components.
- Protect role-specific routes.
- Validate forms on the frontend and backend.
- Avoid unnecessary duplicate code.
- Follow the approved UI/UX design specification.
- Implement only the finalized Phase 1 functionality.

---

## 2. Frontend Technology Stack


| Technology        | Purpose                                  |
| ------------------- | ------------------------------------------ |
| React.js          | Component-based UI development           |
| Vite              | Development server and build tool        |
| JavaScript (ES6+) | Application programming                  |
| React Router DOM  | Client-side routing                      |
| Bootstrap 5       | Responsive UI styling                    |
| Bootstrap Icons   | Interface icons                          |
| Custom CSS3       | Project-specific styling                 |
| Axios             | Backend API communication                |
| Context API       | Shared authentication and user state     |
| React Hooks       | Component state and lifecycle management |

Additional libraries should be introduced only when an actual implementation requirement justifies them.

---

## 3. Frontend Folder Structure

The frontend will follow a modular and feature-oriented structure.

```text
frontend/
│
├── public/
│   ├── images/
│   ├── icons/
│   └── favicon.ico
│
├── src/
│   │
│   ├── assets/
│   │   ├── images/
│   │   ├── icons/
│   │   └── styles/
│   │
│   ├── components/
│   │   ├── common/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Button.jsx
│   │   │   ├── Loader.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── Pagination.jsx
│   │   │   ├── StatusBadge.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   └── ConfirmDialog.jsx
│   │   │
│   │   ├── forms/
│   │   │   ├── FormInput.jsx
│   │   │   ├── FormSelect.jsx
│   │   │   ├── FormTextarea.jsx
│   │   │   └── FileUpload.jsx
│   │   │
│   │   ├── donation/
│   │   │   ├── DonationCard.jsx
│   │   │   ├── DonationItemForm.jsx
│   │   │   ├── DonationStatusTimeline.jsx
│   │   │   ├── PickupSchedule.jsx
│   │   │   └── DonationDetails.jsx
│   │   │
│   │   ├── notifications/
│   │   │   ├── NotificationBell.jsx
│   │   │   └── NotificationList.jsx
│   │   │
│   │   └── dashboard/
│   │       ├── Sidebar.jsx
│   │       ├── DashboardHeader.jsx
│   │       ├── StatCard.jsx
│   │       └── DashboardLayout.jsx
│   │
│   ├── layouts/
│   │   ├── PublicLayout.jsx
│   │   ├── AuthLayout.jsx
│   │   ├── DonorLayout.jsx
│   │   ├── NGOLayout.jsx
│   │   ├── BeneficiaryLayout.jsx
│   │   └── AdminLayout.jsx
│   │
│   ├── pages/
│   │   ├── public/
│   │   │   ├── Home.jsx
│   │   │   ├── About.jsx
│   │   │   ├── HowItWorks.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── FAQs.jsx
│   │   │   ├── Terms.jsx
│   │   │   └── PrivacyPolicy.jsx
│   │   │
│   │   ├── auth/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── DonorRegister.jsx
│   │   │   ├── NGORegister.jsx
│   │   │   ├── BeneficiaryRegister.jsx
│   │   │   └── RegistrationStatus.jsx
│   │   │
│   │   ├── donor/
│   │   │   ├── DonorDashboard.jsx
│   │   │   ├── CreateDonation.jsx
│   │   │   ├── MyDonations.jsx
│   │   │   ├── DonationDetails.jsx
│   │   │   ├── Recipients.jsx
│   │   │   ├── SavedAddresses.jsx
│   │   │   ├── DonationHistory.jsx
│   │   │   ├── Notifications.jsx
│   │   │   ├── Reminders.jsx
│   │   │   ├── Feedback.jsx
│   │   │   ├── Complaints.jsx
│   │   │   └── Profile.jsx
│   │   │
│   │   ├── ngo/
│   │   │   ├── NGODashboard.jsx
│   │   │   ├── NGOProfile.jsx
│   │   │   ├── VerificationStatus.jsx
│   │   │   ├── DonationRequests.jsx
│   │   │   ├── RequestDetails.jsx
│   │   │   ├── MyDonations.jsx
│   │   │   ├── DonationDetails.jsx
│   │   │   ├── Notifications.jsx
│   │   │   ├── Complaints.jsx
│   │   │   └── History.jsx
│   │   │
│   │   ├── beneficiary/
│   │   │   ├── BeneficiaryDashboard.jsx
│   │   │   ├── BeneficiaryProfile.jsx
│   │   │   ├── VerificationStatus.jsx
│   │   │   ├── DonationRequests.jsx
│   │   │   ├── RequestDetails.jsx
│   │   │   ├── MyDonations.jsx
│   │   │   ├── DonationDetails.jsx
│   │   │   ├── Notifications.jsx
│   │   │   ├── Complaints.jsx
│   │   │   └── History.jsx
│   │   │
│   │   └── admin/
│   │       ├── AdminDashboard.jsx
│   │       ├── UserManagement.jsx
│   │       ├── UserDetails.jsx
│   │       ├── NGOVerification.jsx
│   │       ├── BeneficiaryVerification.jsx
│   │       ├── DonationManagement.jsx
│   │       ├── DonationDetails.jsx
│   │       ├── CategoryManagement.jsx
│   │       ├── ComplaintManagement.jsx
│   │       ├── FeedbackManagement.jsx
│   │       ├── Reports.jsx
│   │       ├── Notifications.jsx
│   │       └── Profile.jsx
│   │
│   ├── context/
│   │   └── AuthContext.jsx
│   │
│   ├── hooks/
│   │   ├── useAuth.js
│   │   └── useNotifications.js
│   │
│   ├── services/
│   │   ├── api.js
│   │   ├── authService.js
│   │   ├── userService.js
│   │   ├── donationService.js
│   │   ├── verificationService.js
│   │   ├── categoryService.js
│   │   ├── notificationService.js
│   │   ├── complaintService.js
│   │   ├── feedbackService.js
│   │   └── adminService.js
│   │
│   ├── routes/
│   │   ├── AppRoutes.jsx
│   │   ├── ProtectedRoute.jsx
│   │   └── RoleBasedRoute.jsx
│   │
│   ├── utils/
│   │   ├── constants.js
│   │   ├── formatDate.js
│   │   ├── validation.js
│   │   └── roleRedirect.js
│   │
│   ├── styles/
│   │   ├── global.css
│   │   ├── variables.css
│   │   ├── components.css
│   │   └── responsive.css
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── .env
├── .env.example
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

The structure is a recommended starting point. Related components and pages can be grouped differently during implementation if the project remains modular and maintainable.

---

## 4. Application Entry Point

### `main.jsx`

The main entry point will:

- Import React and ReactDOM.
- Import Bootstrap CSS and JavaScript where required.
- Import global project styles.
- Wrap the application with required providers.
- Render the main App component.

### `App.jsx`

The main application component will:

- Set up the application structure.
- Render the configured routes.
- Provide common application-level components.
- Handle shared error or fallback pages where required.

Authentication state will be available through the Auth Context.

---

## 5. Routing Architecture

React Router DOM will manage client-side navigation.

Routes will be organized according to the pages and navigation structure defined in `WEBSITE_PAGES_NAVIGATION.md`.

### 5.1 Public Routes


| Route             | Page           |
| ------------------- | ---------------- |
| `/`               | Home           |
| `/about`          | About          |
| `/how-it-works`   | How It Works   |
| `/contact`        | Contact        |
| `/faqs`           | FAQs           |
| `/terms`          | Terms          |
| `/privacy-policy` | Privacy Policy |

### 5.2 Authentication Routes


| Route                   | Page                     |
| ------------------------- | -------------------------- |
| `/login`                | Login                    |
| `/register`             | Registration Selection   |
| `/register/donor`       | Donor Registration       |
| `/register/ngo`         | NGO Registration         |
| `/register/beneficiary` | Beneficiary Registration |
| `/registration-status`  | Registration Status      |

### 5.3 Donor Routes


| Route                          | Page                 |
| -------------------------------- | ---------------------- |
| `/donor/dashboard`             | Donor Dashboard      |
| `/donor/donations/new`         | Create Donation      |
| `/donor/donations`             | My Donations         |
| `/donor/donations/:donationId` | Donation Details     |
| `/donor/recipients`            | Available Recipients |
| `/donor/addresses`             | Saved Addresses      |
| `/donor/history`               | Donation History     |
| `/donor/notifications`         | Notifications        |
| `/donor/reminders`             | Recurring Reminders  |
| `/donor/feedback`              | Feedback             |
| `/donor/complaints`            | Complaints           |
| `/donor/profile`               | Profile              |

### 5.4 NGO Routes


| Route                        | Page                       |
| ------------------------------ | ---------------------------- |
| `/ngo/dashboard`             | NGO Dashboard              |
| `/ngo/profile`               | NGO Profile                |
| `/ngo/verification-status`   | Verification Status        |
| `/ngo/requests`              | Assigned Donation Requests |
| `/ngo/requests/:donationId`  | Request Details            |
| `/ngo/donations`             | Received Donations         |
| `/ngo/donations/:donationId` | Donation Details           |
| `/ngo/notifications`         | Notifications              |
| `/ngo/complaints`            | Complaints                 |
| `/ngo/history`               | Donation History           |

### 5.5 Beneficiary Routes


| Route                                | Page                       |
| -------------------------------------- | ---------------------------- |
| `/beneficiary/dashboard`             | Beneficiary Dashboard      |
| `/beneficiary/profile`               | Beneficiary Profile        |
| `/beneficiary/verification-status`   | Verification Status        |
| `/beneficiary/requests`              | Assigned Donation Requests |
| `/beneficiary/requests/:donationId`  | Request Details            |
| `/beneficiary/donations`             | Received Donations         |
| `/beneficiary/donations/:donationId` | Donation Details           |
| `/beneficiary/notifications`         | Notifications              |
| `/beneficiary/complaints`            | Complaints                 |
| `/beneficiary/history`               | Donation History           |

### 5.6 Admin Routes


| Route                                | Page                     |
| -------------------------------------- | -------------------------- |
| `/admin`                             | Admin Entry / Redirect   |
| `/admin/dashboard`                   | Admin Dashboard          |
| `/admin/users`                       | User Management          |
| `/admin/users/donors`                | Donor Management         |
| `/admin/users/ngos`                  | NGO Management           |
| `/admin/users/beneficiaries`         | Beneficiary Management   |
| `/admin/verifications/ngos`          | NGO Verification         |
| `/admin/verifications/beneficiaries` | Beneficiary Verification |
| `/admin/donations`                   | Donation Management      |
| `/admin/donations/:donationId`       | Donation Details         |
| `/admin/categories`                  | Category Management      |
| `/admin/complaints`                  | Complaint Management     |
| `/admin/feedback`                    | Feedback Management      |
| `/admin/reports`                     | Reports                  |
| `/admin/notifications`               | Notifications            |
| `/admin/profile`                     | Admin Profile            |

---

## 6. Protected Routes and Role-Based Navigation

The frontend will use reusable route guards.

### ProtectedRoute

Responsible for:

- Checking whether the user is authenticated.
- Redirecting unauthenticated users to login.
- Preventing access to protected dashboards without a valid session.

### RoleBasedRoute

Responsible for:

- Checking the authenticated user's role.
- Allowing access only to permitted role routes.
- Redirecting users who attempt to access another role's dashboard.

### Route Access Rules


| User        | Permitted Dashboard |
| ------------- | --------------------- |
| Donor       | `/donor/*`          |
| NGO         | `/ngo/*`            |
| Beneficiary | `/beneficiary/*`    |
| Admin       | `/admin/*`          |

These frontend checks improve navigation and user experience, but the backend remains responsible for enforcing actual authorization.

### Verification-Based Access

- Pending NGOs and beneficiaries can access permitted profile and verification pages.
- Pending or rejected recipients cannot access donation request management.
- Approved and active recipients can access their donation-related functionality.
- Suspended users cannot use protected application features.

---

## 7. Layout Architecture

Different layouts will be used for different application sections.

### PublicLayout

Contains:

- Public navigation bar.
- Main page content.
- Footer.
- Common public website sections.

### AuthLayout

Contains:

- Login and registration forms.
- Authentication-related branding.
- Validation and error messages.

### DonorLayout

Contains:

- Donor sidebar.
- Dashboard header.
- Notification access.
- Main donor content area.

### NGOLayout

Contains:

- NGO sidebar.
- NGO dashboard header.
- Verification and donation navigation.
- Main NGO content area.

### BeneficiaryLayout

Contains:

- Beneficiary sidebar.
- Dashboard header.
- Verification and donation navigation.
- Main beneficiary content area.

### AdminLayout

Contains:

- Admin sidebar.
- Admin header.
- Dashboard statistics.
- Management navigation.
- Main administrative content area.

Role-specific layouts must show only the navigation and actions permitted for the authenticated user.

---

## 8. Reusable Component Architecture

Reusable components will maintain consistent design and reduce duplicate code.

### Common Components


| Component     | Purpose                               |
| --------------- | --------------------------------------- |
| Navbar        | Public navigation                     |
| Footer        | Public website footer                 |
| Button        | Consistent action buttons             |
| Loader        | Loading indicator                     |
| Modal         | Reusable modal                        |
| Pagination    | Paginated list navigation             |
| StatusBadge   | Display status labels                 |
| EmptyState    | Display empty list messages           |
| ConfirmDialog | Confirmation before sensitive actions |

### Form Components


| Component    | Purpose                  |
| -------------- | -------------------------- |
| FormInput    | Text input               |
| FormSelect   | Dropdown input           |
| FormTextarea | Multiline input          |
| FileUpload   | Document or image upload |

### Donation Components


| Component              | Purpose                                         |
| ------------------------ | ------------------------------------------------- |
| DonationCard           | Donation summary                                |
| DonationItemForm       | Add and manage donation items before submission |
| DonationStatusTimeline | Show donation progress                          |
| PickupSchedule         | Display and coordinate pickup schedules         |
| DonationDetails        | Display donation information                    |

### Notification Components


| Component        | Purpose                                   |
| ------------------ | ------------------------------------------- |
| NotificationBell | Show notification access and unread count |
| NotificationList | Display notifications                     |

### Dashboard Components


| Component       | Purpose                       |
| ----------------- | ------------------------------- |
| Sidebar         | Role-specific navigation      |
| DashboardHeader | Dashboard heading and actions |
| StatCard        | Display summary statistics    |
| DashboardLayout | Common dashboard structure    |

Components should receive data and callbacks through props wherever practical.

---

## 9. State Management Architecture

React Context API and React Hooks will manage shared and component-level state.

No additional state-management library is required for the initial Phase 1 implementation.

### 9.1 Authentication State

`AuthContext` will manage:

- Current authenticated user.
- User role.
- Authentication loading state.
- Login result.
- Logout action.
- Current user refresh.

The application will call the backend's `/api/auth/me` endpoint on initial load to determine whether a valid authenticated session exists.

The frontend must not treat local storage as proof of authentication.

### 9.2 Component-Level State

React `useState` and other hooks will manage local UI state, such as:

- Form inputs.
- Validation messages.
- Modal visibility.
- Selected category and subcategory.
- Selected recipient.
- Donation item list before submission.
- Loading indicators.
- Filters and pagination.
- Notification display state.

### 9.3 Shared State

Context should be used only for data that genuinely needs to be shared across multiple components.

Initial shared state:

- Authentication and user information.
- Notification information where shared across the dashboard.

Donation lists and other module-specific data should normally be fetched through their respective services rather than placing all application data in one global context.

---

## 10. API Integration Architecture

Axios will be used to communicate with the Express.js backend.

All API requests will be organized inside the `services` folder.

### `api.js`

This file will configure the shared Axios instance.

Responsibilities:

- Define the backend API base URL.
- Enable credentials for cookie-based authentication.
- Configure common request settings.
- Handle common authentication errors.
- Provide consistent API communication.

Example:

```javascript
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json"
  }
});

export default api;
```

For file uploads, the request must use the appropriate multipart form data configuration.

### Service Responsibilities


| Service                  | Responsibility                                       |
| -------------------------- | ------------------------------------------------------ |
| `authService.js`         | Registration, login, logout, current user            |
| `userService.js`         | Profile and saved address operations                 |
| `donationService.js`     | Donation creation, listing, acceptance, and progress |
| `verificationService.js` | Verification status and document submission          |
| `categoryService.js`     | Categories and subcategories                         |
| `notificationService.js` | Notifications and read status                        |
| `complaintService.js`    | Complaint submission and management                  |
| `feedbackService.js`     | Feedback submission and retrieval                    |
| `adminService.js`        | Admin dashboard and management data                  |

Pages should call service functions instead of directly writing Axios requests throughout the application.

---

## 11. Frontend Form Handling and Validation

Forms will use controlled inputs and reusable form components.

### General Validation Rules

- Required fields must not be empty.
- Email addresses must follow a valid format.
- Password fields must follow the defined password policy.
- Phone numbers must follow the accepted format.
- File types and sizes must be validated.
- Donation quantity must be greater than zero.
- Rating must be between 1 and 5.
- Pickup details must be valid.
- Required verification documents must be provided.

Frontend validation improves usability, but all important validations must be repeated on the backend.

### Form Behaviour

- Show clear field-level validation messages.
- Display submission progress.
- Prevent accidental repeated submissions.
- Preserve entered values when appropriate.
- Show success and failure messages.
- Use confirmation dialogs for actions that require confirmation.

---

## 12. Role-Specific Frontend Workflows

### 12.1 Donor Workflow

1. Register or log in.
2. Open donor dashboard.
3. View available approved recipients.
4. Create a donation.
5. Select one recipient.
6. Add donation items.
7. Select pickup address and preferred schedule.
8. Submit donation request.
9. Track request and donation progress.
10. Coordinate pickup scheduling or rescheduling.
11. View donation history.
12. Submit feedback after distribution.
13. Manage optional recurring reminders.
14. Submit complaints when required.

Donors cannot edit or cancel submitted donation requests.

### 12.2 NGO Workflow

1. Register as an NGO.
2. Submit required verification documents.
3. View verification status.
4. Access donation management after approval.
5. View assigned donation requests.
6. Accept a pending request.
7. Coordinate pickup with the donor.
8. Confirm or reschedule pickup.
9. Mark donation as collected.
10. Mark donation as distributed.
11. View donation history.
12. Manage profile and complaints.

### 12.3 Individual Beneficiary Workflow

1. Register as an individual beneficiary.
2. Submit identity and address proof.
3. View verification status.
4. Access donation management after approval.
5. View assigned donation requests.
6. Accept a pending request.
7. Coordinate pickup with the donor.
8. Confirm or reschedule pickup.
9. Mark donation as collected.
10. Mark donation as distributed.
11. View donation history.
12. Manage profile and complaints.

### 12.4 Admin Workflow

1. Log in through the Admin account.
2. View dashboard statistics.
3. Manage user accounts.
4. Review NGO verification submissions.
5. Review beneficiary verification submissions.
6. Approve, reject, or suspend recipient accounts.
7. Manage categories and subcategories.
8. Monitor donations and their progress.
9. Review and resolve complaints.
10. View donor feedback.
11. View platform reports.
12. Manage permitted Admin profile information.

---

## 13. Donation Progress UI

The frontend will visually distinguish request status from donation progress.

### Request Status

- Pending
- Accepted

### Donation Progress Timeline

1. Donation Created
2. Request Accepted
3. Pickup Scheduled
4. Collected
5. Distributed

The donation detail page will display:

- Current progress.
- Previous completed milestones.
- Relevant status timestamps.
- Preferred and confirmed pickup information where applicable.
- Donation item details.

The UI must not show Reject or Cancel actions.

The frontend must display only the actions allowed for the authenticated role and current donation state.

---

## 14. Loading, Error, and Empty States

Every data-driven page should handle the following states:

### Loading State

Display a loader or skeleton while data is being fetched.

### Error State

Display a clear error message when:

- API requests fail.
- Authentication expires.
- The user does not have permission.
- A requested record does not exist.
- Form submission fails.

### Empty State

Display helpful messages when:

- The donor has no donations.
- The recipient has no assigned requests.
- The user has no notifications.
- No complaints are available.
- No feedback records exist.
- Search or filters return no results.

The interface should not display misleading empty data when the actual request has failed.

---

## 15. Responsive Design

The frontend must follow the approved UI/UX specification and support desktop, tablet, and mobile screens.

Bootstrap 5 grid and responsive utilities will be used.

### Desktop

- Full dashboard sidebar.
- Multi-column dashboard cards.
- Tables with suitable spacing.
- Spacious page layouts.

### Tablet

- Responsive dashboard layout.
- Adjusted grid columns.
- Collapsible navigation where appropriate.
- Adapted tables and forms.

### Mobile

- Collapsible navigation or mobile menu.
- Single-column forms and cards.
- Touch-friendly buttons.
- Responsive tables or card-based data presentation where necessary.
- Readable typography and spacing.
- No horizontal overflow.

All major pages and workflows must remain usable on smaller screens.

---

## 16. UI Styling Architecture

The frontend will use Bootstrap 5 with custom CSS3.

### Styling Responsibilities

- Bootstrap grid and responsive utilities for layouts.
- Bootstrap components for forms, buttons, modals, cards, and navigation.
- Custom CSS variables for the approved brand palette.
- Reusable classes for common UI elements.
- Consistent typography and spacing.
- Bootstrap Icons for interface icons.

### Brand Colors


| Color         | Hex Code  | Purpose                   |
| --------------- | ----------- | --------------------------- |
| Primary Green | `#52796F` | Primary actions and brand |
| Dark Green    | `#354F52` | Headings and navigation   |
| Warm Cream    | `#F7F5EF` | Main background           |
| Soft White    | `#FFFFFF` | Cards and surfaces        |
| Light Sage    | `#E8EFEB` | Soft background sections  |
| Warm Beige    | `#E9E1D2` | Secondary sections        |
| Soft Orange   | `#D99A63` | Highlights                |
| Muted Brown   | `#8C735B` | Supporting elements       |
| Dark Charcoal | `#2D3436` | Main text                 |
| Muted Gray    | `#6C757D` | Secondary text            |

Typography: Inter with system font fallbacks.

The detailed visual rules are defined in `UI_UX_DESIGN_SPECIFICATION.md`.

---

## 17. Frontend Environment Configuration

The frontend will use Vite environment variables.

Example `.env` structure:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Production deployment will use the production backend API base URL.

Environment variables prefixed with `VITE_` are exposed to frontend code. Therefore, only public configuration values should be stored in frontend environment files.

Never store:

- JWT secrets.
- Database credentials.
- SMTP passwords.
- Private API keys.
- Admin passwords.
- Other backend secrets.

The `.env` file must be included in `.gitignore`.

---

## 18. Frontend Security Considerations

- Use protected routes for authenticated sections.
- Enforce role-based navigation.
- Never rely on frontend checks as the only authorization mechanism.
- Keep authentication cookies HTTP-only.
- Use the backend to validate user permissions.
- Avoid storing passwords or authentication secrets in local storage.
- Validate user input before submission.
- Do not expose private verification documents.
- Avoid rendering untrusted user content as raw HTML.
- Handle expired authentication sessions safely.
- Use HTTPS in production.
- Keep sensitive business logic on the backend.

---

## 19. Frontend Performance and Accessibility

### Performance

- Use reusable components.
- Avoid unnecessary component re-renders.
- Fetch only the data required by each page.
- Use pagination for large lists.
- Load large page sections lazily where appropriate.
- Optimize uploaded and displayed images.
- Avoid unnecessary third-party libraries.

### Accessibility

- Use semantic HTML elements.
- Provide labels for form controls.
- Ensure keyboard-accessible navigation.
- Maintain sufficient color contrast.
- Provide accessible validation messages.
- Use meaningful button labels.
- Provide alternative text for meaningful images.
- Do not communicate status using color alone.

---

## 20. Frontend Testing Requirements

The frontend must be tested across all major roles and workflows.

### Public Pages

- Home page navigation.
- About and How It Works pages.
- Contact and FAQ pages.
- Terms and Privacy Policy pages.
- Responsive layout.

### Authentication

- Donor registration.
- NGO registration.
- Beneficiary registration.
- Login and logout.
- Invalid login handling.
- Protected route access.
- Role-based redirection.

### Donor Module

- Profile management.
- Saved address management.
- Recipient selection.
- Donation creation.
- Multiple item entry.
- Preferred pickup selection.
- Donation progress tracking.
- Pickup coordination.
- Notifications.
- Optional reminders.
- Feedback submission.
- Complaint submission.

### NGO and Beneficiary Modules

- Registration and verification status.
- Profile management.
- Assigned request listing.
- Request acceptance.
- Pickup coordination and rescheduling.
- Collection and distribution updates.
- Donation history.
- Notifications.
- Complaint submission.

### Admin Module

- Dashboard statistics.
- User management.
- NGO and beneficiary verification.
- Account suspension.
- Category and subcategory management.
- Donation monitoring.
- Complaint resolution.
- Feedback management.
- Reports.

### General Testing

- API loading and error states.
- Form validation.
- Unauthorized navigation.
- Responsive design.
- Browser compatibility.
- No broken links or routes.
- No unexpected horizontal overflow.
- Consistent status display.

---

## 21. Phase 1 Frontend Scope

### Included

- Public website.
- Registration and login pages.
- Donor dashboard.
- NGO dashboard.
- Individual beneficiary dashboard.
- Admin dashboard.
- Profile and verification interfaces.
- Donation creation and tracking.
- Pickup scheduling and rescheduling.
- Notifications.
- Optional recurring reminders.
- Complaints and feedback.
- Category and subcategory management.
- Reports and user management.
- Responsive layouts.

### Excluded

- Native mobile application.
- AR/VR functionality.
- AI-based recommendations.
- Automatic donation creation.
- Advanced logistics tracking.
- Rewards and gamification.
- Fundraising and payment interfaces.
- WhatsApp, SMS, and push notification interfaces.
- Third-party pickup-agent dashboards.

---

## 22. Final Frontend Architecture Summary


| Area                  | Decision                        |
| ----------------------- | --------------------------------- |
| UI Library            | React.js                        |
| Build Tool            | Vite                            |
| Language              | JavaScript (ES6+)               |
| Routing               | React Router DOM                |
| Styling               | Bootstrap 5 + Custom CSS3       |
| Icons                 | Bootstrap Icons                 |
| API Client            | Axios                           |
| Shared State          | React Context API               |
| Local State           | React Hooks                     |
| Authentication        | Backend JWT cookie session      |
| Route Protection      | ProtectedRoute + RoleBasedRoute |
| Project Structure     | Modular and reusable            |
| Responsive Design     | Desktop, tablet, mobile         |
| Backend Communication | Express.js REST APIs            |

**Conclusion:** The frontend architecture provides a modular, responsive, and role-based interface for Daan Manch. It separates page layouts, reusable components, application state, and API communication while maintaining consistency with the approved SRS and UI/UX specification.
