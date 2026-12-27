
# Daan Manch — Website Pages & Navigation

**Project:** Daan Manch – Donation & Reuse Platform for Clothes and Household Items
**Document:** Website Pages & Navigation
**Document Number:** 03 of 10
**Project Phase:** Phase 1
**Technology Stack:** MERN (MongoDB, Express.js, React.js + Vite, Node.js)
**Frontend:** React.js + Vite
**UI Framework:** Bootstrap
**Initial Operating City:** Nagpur, Maharashtra, India
**Status:** Final

---

## 1. Document Purpose

This document defines the complete website page structure, navigation, frontend routes, and role-based page access for Daan Manch.

It covers:

- Public website pages.
- Authentication pages.
- Donor dashboard and pages.
- NGO dashboard and pages.
- Individual Beneficiary dashboard and pages.
- Admin dashboard and management pages.
- Navigation menus.
- Frontend route structure.
- Route protection and access permissions.
- Common page components.

The website will be developed as a responsive web application using React.js and Bootstrap.

All pages and routes must support the features defined in:

- `PROJECT_FOUNDATION.md`
- `FEATURE_MODULE_BREAKDOWN.md`

This document defines where the approved features will be available on the website. It does not introduce additional functional scope.

---

# 2. Overall Website Structure

Daan Manch will have five main website areas:

1. Public Website
2. Authentication
3. Donor Dashboard
4. Recipient Dashboards (NGO and Individual Beneficiary)
5. Admin Dashboard

Each registered user will access the dashboard associated with their role.

## 2.1 Website Navigation Overview


| Website Area          | Accessible By                   | Purpose                                                                     |
| ----------------------- | --------------------------------- | ----------------------------------------------------------------------------- |
| Public Website        | Everyone                        | Introduce the platform and provide general information.                     |
| Authentication        | Visitors and registered users   | Registration, login, and account access.                                    |
| Donor Dashboard       | Donor                           | Create donations and track donation progress.                               |
| NGO Dashboard         | Approved NGO                    | Manage assigned requests, collection, and distribution.                     |
| Beneficiary Dashboard | Approved Individual Beneficiary | Manage assigned requests, collection, and distribution.                     |
| Admin Dashboard       | Admin only                      | Manage users, verification, donations, categories, complaints, and reports. |

---

# 3. Public Website Pages

Public pages will be accessible without login.

## 3.1 Home Page

**Route:** `/`

**Purpose:** Introduce Daan Manch and explain its purpose.

**Sections:**

- Website header and navigation.
- Hero section with project tagline.
- Brief introduction to Daan Manch.
- How the donation platform works.
- Supported donation categories.
- Information about donors and recipients.
- Call-to-action for registration and login.
- Footer with important links.

**Navigation Actions:**

- Register as Donor.
- Register as NGO.
- Register as Individual Beneficiary.
- Login.
- Navigate to About Us and Contact Us.

## 3.2 About Us Page

**Route:** `/about`

**Purpose:** Explain the purpose and working concept of Daan Manch.

**Content:**

- About the platform.
- Problem the platform addresses.
- Project objectives.
- How Daan Manch connects donors and recipients.
- Role of the platform in donation coordination.

## 3.3 How It Works Page

**Route:** `/how-it-works`

**Purpose:** Explain the donation process to visitors.

**Content:**

1. Donor registers on the platform.
2. Donor lists usable clothes or household items.
3. Donor selects an approved NGO or Individual Beneficiary.
4. Donor submits the donation and preferred pickup schedule.
5. Selected recipient accepts the request.
6. Donor and recipient coordinate pickup.
7. Recipient collects the donated items.
8. Recipient updates the distribution status.

The page must clearly explain that Daan Manch facilitates coordination and does not itself provide transportation or distribution services.

## 3.4 Contact Us Page

**Route:** `/contact`

**Purpose:** Provide general platform contact information.

**Content:**

- Platform contact information.
- General enquiry details.
- Contact email information, once configured.

This page is for general enquiries. Registered users must use the complaint functionality available in their dashboards for donation-related complaints.

## 3.5 Frequently Asked Questions Page

**Route:** `/faqs`

**Purpose:** Answer common questions about using Daan Manch.

**Topics:**

- How to register as a donor.
- How to donate clothes and household items.
- How to select a recipient.
- How NGO verification works.
- How Individual Beneficiary verification works.
- How donation requests are accepted.
- How pickup scheduling works.
- How donation tracking works.
- How complaints are submitted.

## 3.6 Terms and Conditions Page

**Route:** `/terms`

**Purpose:** Display the platform's terms and usage conditions.

The page will explain the general rules for using Daan Manch, user responsibilities, and the platform's role in coordinating donations.

## 3.7 Privacy Policy Page

**Route:** `/privacy-policy`

**Purpose:** Explain how user information and uploaded documents are handled.

The policy must cover:

- Personal information.
- Contact information.
- Uploaded verification documents.
- Optional donation photographs.
- Complaint attachments.
- Data access and privacy.
- General data protection practices.

---

# 4. Authentication Pages

Authentication pages will allow visitors to register and existing users to access their accounts.

## 4.1 Login Page

**Route:** `/login`

**Accessible By:** Visitors and registered users.

**Features:**

- Email input.
- Password input.
- Login button.
- Validation messages.
- Link to registration.
- Link to password recovery, if implemented within the approved authentication requirements.

**Navigation:**

- Successful login redirects the user to the dashboard associated with their role.
- Invalid credentials display an appropriate error.
- Suspended accounts must not gain access to protected features.

## 4.2 Registration Role Selection Page

**Route:** `/register`

**Purpose:** Allow visitors to select their registration type.

**Available Registration Types:**

1. Donor
2. NGO
3. Individual Beneficiary

Each option redirects to its respective registration form.

Admin registration will not be publicly available.

## 4.3 Donor Registration Page

**Route:** `/register/donor`

**Features:**

- Personal information form.
- Contact information.
- Password creation.
- Required field validation.
- Registration submission.

After successful registration, the donor can log in and access the Donor Dashboard.

## 4.4 NGO Registration Page

**Route:** `/register/ngo`

**Features:**

- Organization details form.
- Authorized representative details.
- Contact information.
- Organization address.
- Required verification document uploads.
- Registration submission.

After submission, the NGO account will have Pending verification status.

The NGO must wait for Admin approval before receiving donation requests.

## 4.5 Individual Beneficiary Registration Page

**Route:** `/register/beneficiary`

**Features:**

- Personal information form.
- Contact information.
- Current residential address.
- Identity proof upload.
- Address proof upload.
- Registration submission.

After submission, the account will have Pending verification status.

The beneficiary must wait for Admin approval before receiving donation requests.

## 4.6 Registration Status Page

**Route:** `/registration-status`

**Accessible By:** Logged-in NGO and Individual Beneficiary users.

**Purpose:** Display the current verification status of the recipient account.

**Possible Statuses:**

- Pending
- Approved
- Rejected
- Suspended

The page will display the appropriate status information and relevant instructions.

Users with Pending, Rejected, or Suspended status must not access donation-receiving functionality.

---

# 5. Donor Dashboard Pages

**Base Route:** `/donor`

**Accessible By:** Authenticated Donor only.

The Donor Dashboard will provide access to donation creation, tracking, history, profile management, reminders, feedback, and complaints.

## 5.1 Donor Dashboard Home

**Route:** `/donor/dashboard`

**Purpose:** Provide an overview of the donor's donation activities.

**Content:**

- Welcome message.
- Total donations.
- Donations in progress.
- Completed donations.
- Recent donation activity.
- Relevant notifications.
- Quick action to create a donation.

All information must belong to the logged-in donor.

## 5.2 Create Donation Page

**Route:** `/donor/donations/new`

**Purpose:** Allow the donor to create a new donation.

**Form Sections:**

1. Select donation categories and subcategories.
2. Enter item details and quantities.
3. Add optional item description.
4. Upload optional item photographs.
5. Select one approved recipient.
6. Select one pickup location.
7. Choose preferred pickup date and time.
8. Review donation information.
9. Submit donation.

**Important Rules:**

- One donation can contain multiple item types.
- Exactly one recipient must be selected.
- Exactly one pickup location must be selected.
- Submitted donations cannot be edited or cancelled by the donor.

## 5.3 My Donations Page

**Route:** `/donor/donations`

**Purpose:** Display all donations submitted by the logged-in donor.

**Features:**

- List of donations.
- Donation creation information.
- Selected recipient information.
- Current donation progress.
- Relevant pickup information.
- Link to open donation details.

## 5.4 Donation Details and Tracking Page

**Route:** `/donor/donations/:donationId`

**Purpose:** Display detailed information and progress for a specific donation.

**Content:**

- Donation reference.
- Donated item details.
- Selected recipient.
- Pickup address information relevant to the donor.
- Pickup date and time.
- Donation progress milestones.
- Relevant status updates.
- Reschedule pickup action, where applicable.
- Feedback option after distribution.

**Business Rules:**

- Donor can access only their own donation details.
- Donor cannot directly change donation progress status.
- Donor cannot edit or cancel the submitted donation.

## 5.5 Select Recipient Page

**Route:** `/donor/recipients`

**Purpose:** Display eligible donation recipients.

**Features:**

- Approved NGO list.
- Approved Individual Beneficiary list.
- Relevant recipient information.
- Recipient selection.

Only approved and active recipient accounts should be displayed as eligible recipients.

This functionality will also be accessible as part of the Create Donation process.

## 5.6 Pickup Addresses Page

**Route:** `/donor/addresses`

**Purpose:** Allow donors to manage their pickup addresses.

**Features:**

- View saved addresses.
- Add an address.
- Edit permitted address details.
- Select an address for a donation.

A donor must use an address associated with their own account.

## 5.7 Donation History Page

**Route:** `/donor/history`

**Purpose:** Display previous and completed donations.

**Content:**

- Previous donation records.
- Donation details.
- Recipient information relevant to the donor.
- Final donation progress.
- Feedback status.

## 5.8 Notifications Page

**Route:** `/donor/notifications`

**Purpose:** Display notifications related to the donor's account and donations.

**Features:**

- View in-app notifications.
- Open relevant donation details.
- View pickup schedule updates.
- View collection and distribution updates.
- View complaint status updates.
- View optional recurring donation reminders.

## 5.9 Recurring Donation Reminders Page

**Route:** `/donor/reminders`

**Purpose:** Manage optional recurring donation reminders.

**Features:**

- Enable recurring donation reminders.
- Disable recurring donation reminders.
- View reminder preference.

The system will send reminders only. It will not automatically create donations.

## 5.10 Feedback Page

**Route:** `/donor/feedback`

**Purpose:** Submit feedback for eligible completed donations.

**Features:**

- View donations eligible for feedback.
- Select a rating from 1 to 5 stars.
- Submit overall donation experience feedback.

Only donations belonging to the logged-in donor and marked Distributed can receive feedback.

## 5.11 Complaints Page

**Route:** `/donor/complaints`

**Purpose:** Allow donors to submit and track complaints.

**Features:**

- View submitted complaints.
- Submit a new complaint.
- Add complaint description.
- Optionally upload a supporting attachment.
- View complaint status.

## 5.12 Donor Profile Page

**Route:** `/donor/profile`

**Purpose:** View and update permitted donor profile information.

**Features:**

- View personal details.
- Update permitted information.
- View contact details.
- Manage profile information.

---

# 6. NGO Dashboard Pages

**Base Route:** `/ngo`

**Accessible By:** Authenticated NGO users.

Recipient-specific donation functionality will be available only when the NGO account is Approved and active.

## 6.1 NGO Dashboard Home

**Route:** `/ngo/dashboard`

**Purpose:** Provide an overview of the NGO's donation activities.

**Content:**

- Organization information.
- Total assigned requests.
- Pending requests.
- Accepted donations.
- Collected donations.
- Distributed donations.
- Recent donation activity.
- Relevant notifications.

If the account is Pending, Rejected, or Suspended, the user must see the relevant account status instead of recipient-management functionality.

## 6.2 NGO Profile Page

**Route:** `/ngo/profile`

**Purpose:** View and manage permitted organization details.

**Features:**

- View organization information.
- View authorized representative details.
- Update permitted contact details.
- View organization address.
- View verification status.

## 6.3 Verification Status Page

**Route:** `/ngo/verification-status`

**Purpose:** Display the NGO's verification status.

**Content:**

- Current verification status.
- Relevant verification information.
- Status-related instructions.

The NGO must not receive donation requests until approval.

## 6.4 Donation Requests Page

**Route:** `/ngo/requests`

**Purpose:** Display donation requests assigned to the NGO.

**Features:**

- View assigned donation requests.
- View request details.
- View item information and quantities.
- View relevant pickup information.
- Accept a donation request.

**Business Rules:**

- Only requests assigned to the NGO are visible.
- The NGO can Accept a request.
- No Reject action is available.
- Unanswered requests remain Pending.

## 6.5 Donation Request Details Page

**Route:** `/ngo/requests/:donationId`

**Purpose:** Display the details of a specific assigned donation request.

**Content:**

- Donation reference.
- Donated item details.
- Quantity.
- Relevant donor information.
- Pickup address information needed for collection.
- Preferred pickup schedule.
- Current request status.
- Accept action, when applicable.

## 6.6 NGO Donations Page

**Route:** `/ngo/donations`

**Purpose:** Display donations assigned to the NGO.

**Features:**

- Accepted donations.
- Donations awaiting collection.
- Collected donations.
- Distributed donations.
- Donation progress details.

## 6.7 NGO Donation Details Page

**Route:** `/ngo/donations/:donationId`

**Purpose:** Manage the progress of an assigned donation.

**Features:**

- View donation details.
- View pickup schedule.
- Reschedule pickup.
- Update status to Collected after receiving items.
- Update status to Distributed after distribution.
- View relevant donation progress.

Only the assigned NGO can update the collection and distribution status of its donation.

## 6.8 NGO Notifications Page

**Route:** `/ngo/notifications`

**Purpose:** Display notifications related to the NGO account.

**Features:**

- New donation request notifications.
- Pending request reminders.
- Pickup schedule updates.
- Relevant account verification updates.
- Complaint status updates.

## 6.9 NGO Complaints Page

**Route:** `/ngo/complaints`

**Purpose:** Submit and track complaints.

**Features:**

- View submitted complaints.
- Submit a new complaint.
- Add complaint description.
- Optionally upload an attachment.
- View complaint status.

## 6.10 NGO Donation History Page

**Route:** `/ngo/history`

**Purpose:** Display the NGO's previous donation records.

**Content:**

- Assigned donation requests.
- Accepted donations.
- Collected donations.
- Distributed donations.
- Relevant donation details.

---

# 7. Individual Beneficiary Dashboard Pages

**Base Route:** `/beneficiary`

**Accessible By:** Authenticated Individual Beneficiary users.

Recipient-specific functionality will be available only when the beneficiary account is Approved and active.

## 7.1 Beneficiary Dashboard Home

**Route:** `/beneficiary/dashboard`

**Purpose:** Provide an overview of the beneficiary's donation activities.

**Content:**

- Welcome message.
- Account verification status.
- Total assigned requests.
- Pending requests.
- Accepted donations.
- Collected donations.
- Distributed donations.
- Recent activity.
- Relevant notifications.

If the account is Pending, Rejected, or Suspended, the user must see the relevant account status instead of recipient-management functionality.

## 7.2 Beneficiary Profile Page

**Route:** `/beneficiary/profile`

**Purpose:** View and manage permitted personal information.

**Features:**

- View personal details.
- Update permitted profile information.
- View contact details.
- View current address.
- View verification status.

## 7.3 Verification Status Page

**Route:** `/beneficiary/verification-status`

**Purpose:** Display the beneficiary's account verification status.

**Content:**

- Current verification status.
- Relevant verification information.
- Status-related instructions.

## 7.4 Donation Requests Page

**Route:** `/beneficiary/requests`

**Purpose:** Display donation requests assigned to the beneficiary.

**Features:**

- View assigned requests.
- View donated item details.
- View quantities.
- View relevant pickup information.
- Accept donation requests.

**Business Rules:**

- Only requests assigned to the logged-in beneficiary are visible.
- The beneficiary can Accept a request.
- No Reject action is available.
- Unanswered requests remain Pending.

## 7.5 Donation Request Details Page

**Route:** `/beneficiary/requests/:donationId`

**Purpose:** Display details of a specific donation request.

**Content:**

- Donation reference.
- Item details.
- Quantity.
- Relevant donor information.
- Pickup address information needed for collection.
- Preferred pickup schedule.
- Current request status.
- Accept action, when applicable.

## 7.6 Beneficiary Donations Page

**Route:** `/beneficiary/donations`

**Purpose:** Display donations assigned to the beneficiary.

**Features:**

- Accepted donations.
- Donations awaiting collection.
- Collected donations.
- Distributed donations.
- Donation progress details.

## 7.7 Beneficiary Donation Details Page

**Route:** `/beneficiary/donations/:donationId`

**Purpose:** Manage progress for an assigned donation.

**Features:**

- View donation details.
- View pickup schedule.
- Reschedule pickup.
- Update status to Collected after receiving items.
- Update status to Distributed after distribution, where applicable.
- View relevant donation progress.

## 7.8 Beneficiary Notifications Page

**Route:** `/beneficiary/notifications`

**Purpose:** Display notifications related to the beneficiary account.

**Features:**

- New donation request notifications.
- Pending request reminders.
- Pickup schedule updates.
- Verification status updates.
- Complaint status updates.

## 7.9 Beneficiary Complaints Page

**Route:** `/beneficiary/complaints`

**Purpose:** Submit and track complaints.

**Features:**

- View submitted complaints.
- Submit a new complaint.
- Add complaint description.
- Optionally upload an attachment.
- View complaint status.

## 7.10 Beneficiary Donation History Page

**Route:** `/beneficiary/history`

**Purpose:** Display previous donation records assigned to the beneficiary.

**Content:**

- Assigned requests.
- Accepted donations.
- Collected donations.
- Distributed donations.
- Relevant donation details.

---

# 8. Admin Dashboard Pages

**Base Route:** `/admin`

**Accessible By:** Admin only.

The Admin Dashboard will provide centralized platform management.

## 8.1 Admin Dashboard Home

**Route:** `/admin/dashboard`

**Purpose:** Display an overview of platform activity.

**Dashboard Information:**

- Total registered donors.
- Total registered NGOs.
- Total registered Individual Beneficiaries.
- Total donations.
- Pending NGO verification requests.
- Pending beneficiary verification requests.
- Donation progress summaries.
- Pending complaints.
- Recent platform activity.

## 8.2 User Management Page

**Route:** `/admin/users`

**Purpose:** Manage registered platform users.

**Features:**

- View registered users.
- Filter users by role.
- Search user records.
- View user details.
- View relevant account status.
- Access role-specific management information.

The Admin must be able to distinguish donors, NGOs, and Individual Beneficiaries.

## 8.3 Donor Management Page

**Route:** `/admin/users/donors`

**Purpose:** View and manage donor accounts.

**Features:**

- View donor list.
- Search and filter donors.
- View donor details.
- View relevant donation history.
- Manage donor account status when necessary.

## 8.4 NGO Management Page

**Route:** `/admin/users/ngos`

**Purpose:** Manage NGO accounts.

**Features:**

- View NGO list.
- Search and filter NGOs.
- View organization details.
- View verification status.
- Open NGO details.

## 8.5 NGO Verification Page

**Route:** `/admin/verifications/ngos`

**Purpose:** Review and process NGO verification requests.

**Features:**

- View pending NGO applications.
- Review organization details.
- View uploaded verification documents.
- Approve NGO.
- Reject NGO.
- Suspend approved NGO accounts when necessary.
- View verification history and status.

## 8.6 Individual Beneficiary Management Page

**Route:** `/admin/users/beneficiaries`

**Purpose:** Manage Individual Beneficiary accounts.

**Features:**

- View beneficiary list.
- Search and filter beneficiaries.
- View personal details.
- View verification status.
- Open beneficiary details.

## 8.7 Individual Beneficiary Verification Page

**Route:** `/admin/verifications/beneficiaries`

**Purpose:** Review and process beneficiary verification requests.

**Features:**

- View pending beneficiary applications.
- Review personal information.
- Review identity proof.
- Review address proof.
- Approve beneficiary.
- Reject beneficiary.
- Suspend approved beneficiary accounts when necessary.
- View verification status.

## 8.8 Donation Management Page

**Route:** `/admin/donations`

**Purpose:** Monitor all platform donations.

**Features:**

- View all donations.
- Search donation records.
- Filter donations.
- View donation details.
- Monitor request status.
- Monitor pickup scheduling.
- Monitor collection status.
- Monitor distribution status.

## 8.9 Donation Details Page

**Route:** `/admin/donations/:donationId`

**Purpose:** Display complete administrative information about a donation.

**Content:**

- Donation reference.
- Donor information.
- Assigned recipient.
- Donated item details.
- Pickup information.
- Request status.
- Donation progress milestones.
- Relevant activity information.

Admin access is for monitoring and administration, not for impersonating the donor or recipient.

## 8.10 Category Management Page

**Route:** `/admin/categories`

**Purpose:** Manage donation categories and subcategories.

**Features:**

- View categories.
- Add category.
- Edit category.
- Activate or deactivate category.
- Manage associated subcategories.
- Activate or deactivate subcategories.

## 8.11 Complaint Management Page

**Route:** `/admin/complaints`

**Purpose:** Manage complaints submitted by donors, NGOs, and Individual Beneficiaries.

**Features:**

- View all complaints.
- Filter complaints by status.
- View complaint details.
- View submitter information.
- View optional attachments.
- Update complaint status.
- Resolve complaints.

**Complaint Statuses:**

- Pending
- In Progress
- Resolved

## 8.12 Feedback Management Page

**Route:** `/admin/feedback`

**Purpose:** Monitor donor feedback.

**Features:**

- View submitted feedback.
- View associated donation reference.
- View rating.
- Monitor overall donation experience feedback.

Admin can view feedback but must not change the donor's original rating.

## 8.13 Reports Page

**Route:** `/admin/reports`

**Purpose:** Display basic platform reports and summaries.

**Reports:**

- Total donation summary.
- Donation status summary.
- Recipient-related donation summary.
- User registration summary.
- Verification status summary.
- Complaint summary.
- Feedback summary.

Advanced analytics and predictive reports are not included in Phase 1.

## 8.14 Admin Notifications Page

**Route:** `/admin/notifications`

**Purpose:** Display relevant administrative notifications.

**Content:**

- New NGO verification requests.
- New beneficiary verification requests.
- New complaints.
- Relevant platform activity alerts.

## 8.15 Admin Profile Page

**Route:** `/admin/profile`

**Purpose:** View and manage permitted Admin account information.

**Features:**

- View Admin profile.
- Update permitted information.
- Change password.

---

# 9. Common Pages and Components

The following common elements will be shared across applicable website sections.

## 9.1 Header

**Public Website Header:**

- Daan Manch logo and brand name.
- Home.
- About Us.
- How It Works.
- FAQs.
- Contact Us.
- Login.
- Register.

**Authenticated Header:**

- Daan Manch branding.
- Notifications.
- User profile access.
- Logout.

The authenticated header must reflect the logged-in user's role.

## 9.2 Sidebar Navigation

Dashboard sections will use role-specific sidebar navigation.

Each sidebar must display only the navigation options permitted for the logged-in role.

## 9.3 Footer

The public website footer will include:

- About Daan Manch.
- Contact Us.
- FAQs.
- Terms and Conditions.
- Privacy Policy.
- Copyright information.

## 9.4 Reusable UI Components

The following components will be reused where applicable:

- Navigation bar.
- Sidebar.
- Dashboard summary cards.
- Data tables.
- Search and filter controls.
- Form fields.
- File upload controls.
- Status badges.
- Confirmation dialogs.
- Notification list.
- Donation progress indicator.
- Pagination controls.
- Loading indicators.
- Empty states.
- Error messages.

These are reusable UI elements, not separate functional modules.

---

# 10. Complete Frontend Route Summary

## 10.1 Public and Authentication Routes


| Route                   | Page                        | Access                        |
| ------------------------- | ----------------------------- | ------------------------------- |
| `/`                     | Home                        | Public                        |
| `/about`                | About Us                    | Public                        |
| `/how-it-works`         | How It Works                | Public                        |
| `/contact`              | Contact Us                  | Public                        |
| `/faqs`                 | FAQs                        | Public                        |
| `/terms`                | Terms and Conditions        | Public                        |
| `/privacy-policy`       | Privacy Policy              | Public                        |
| `/login`                | Login                       | Public                        |
| `/register`             | Registration Role Selection | Public                        |
| `/register/donor`       | Donor Registration          | Public                        |
| `/register/ngo`         | NGO Registration            | Public                        |
| `/register/beneficiary` | Beneficiary Registration    | Public                        |
| `/registration-status`  | Verification Status         | Authenticated NGO/Beneficiary |

## 10.2 Donor Routes


| Route                          | Page                          |
| -------------------------------- | ------------------------------- |
| `/donor/dashboard`             | Dashboard Home                |
| `/donor/donations/new`         | Create Donation               |
| `/donor/donations`             | My Donations                  |
| `/donor/donations/:donationId` | Donation Details and Tracking |
| `/donor/recipients`            | Select Recipient              |
| `/donor/addresses`             | Pickup Addresses              |
| `/donor/history`               | Donation History              |
| `/donor/notifications`         | Notifications                 |
| `/donor/reminders`             | Recurring Donation Reminders  |
| `/donor/feedback`              | Feedback                      |
| `/donor/complaints`            | Complaints                    |
| `/donor/profile`               | Profile                       |

## 10.3 NGO Routes


| Route                        | Page                          |
| ------------------------------ | ------------------------------- |
| `/ngo/dashboard`             | Dashboard Home                |
| `/ngo/profile`               | Organization Profile          |
| `/ngo/verification-status`   | Verification Status           |
| `/ngo/requests`              | Donation Requests             |
| `/ngo/requests/:donationId`  | Request Details               |
| `/ngo/donations`             | NGO Donations                 |
| `/ngo/donations/:donationId` | Donation Details and Progress |
| `/ngo/notifications`         | Notifications                 |
| `/ngo/complaints`            | Complaints                    |
| `/ngo/history`               | Donation History              |

## 10.4 Individual Beneficiary Routes


| Route                                | Page                          |
| -------------------------------------- | ------------------------------- |
| `/beneficiary/dashboard`             | Dashboard Home                |
| `/beneficiary/profile`               | Profile                       |
| `/beneficiary/verification-status`   | Verification Status           |
| `/beneficiary/requests`              | Donation Requests             |
| `/beneficiary/requests/:donationId`  | Request Details               |
| `/beneficiary/donations`             | Beneficiary Donations         |
| `/beneficiary/donations/:donationId` | Donation Details and Progress |
| `/beneficiary/notifications`         | Notifications                 |
| `/beneficiary/complaints`            | Complaints                    |
| `/beneficiary/history`               | Donation History              |

## 10.5 Admin Routes


| Route                                | Page                     |
| -------------------------------------- | -------------------------- |
| `/admin`                             | Admin Dashboard Entry    |
| `/admin/dashboard`                   | Dashboard Home           |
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
| `/admin/notifications`               | Admin Notifications      |
| `/admin/profile`                     | Admin Profile            |

---

# 11. Role-Based Route Protection

All protected routes must enforce authentication and authorization.

## 11.1 Public Routes

Public routes can be accessed without login.

Examples:

- Home.
- About Us.
- How It Works.
- FAQs.
- Contact Us.
- Terms and Conditions.
- Privacy Policy.
- Login.
- Registration.

## 11.2 Authenticated Routes

Protected routes require a valid authenticated session.

Examples:

- Donor dashboard.
- NGO dashboard.
- Beneficiary dashboard.
- Admin dashboard.
- Profile pages.
- Donation pages.
- Complaint pages.
- Notification pages.

## 11.3 Role-Based Restrictions


| User Role              | Permitted Route Prefix |
| ------------------------ | ------------------------ |
| Donor                  | `/donor/*`             |
| NGO                    | `/ngo/*`               |
| Individual Beneficiary | `/beneficiary/*`       |
| Admin                  | `/admin/*`             |

Users must not access routes belonging to another role.

## 11.4 Verification-Based Restrictions


| Account Status | Recipient Dashboard Access                        |
| ---------------- | --------------------------------------------------- |
| Pending        | Limited access to account and verification status |
| Approved       | Full permitted recipient functionality            |
| Rejected       | Limited access to account and verification status |
| Suspended      | No donation-receiving functionality               |

The frontend must display appropriate access restrictions, and the backend must independently enforce them.

## 11.5 Unauthorized Access

If a user attempts to access a page without the required permissions:

- Unauthenticated users must be redirected to Login where appropriate.
- Authenticated users with the wrong role must be redirected to their own permitted dashboard.
- Pending, Rejected, or Suspended recipients must not access donation-receiving operations.
- Invalid routes must display an appropriate Not Found page.

---

# 12. Navigation Flow

## 12.1 Public Visitor Flow

Home → Register → Select Role → Complete Registration → Login → Role-Based Dashboard

## 12.2 Donor Flow

Login → Donor Dashboard → Create Donation → Select Items → Select Recipient → Select Pickup Location and Schedule → Review → Submit → Track Donation → View History → Submit Feedback after Distribution

## 12.3 NGO Flow

Register → Pending Verification → Admin Review → Approved → Login → NGO Dashboard → View Requests → Accept Request → Coordinate Pickup → Update Collected → Update Distributed

## 12.4 Individual Beneficiary Flow

Register → Pending Verification → Admin Review → Approved → Login → Beneficiary Dashboard → View Requests → Accept Request → Coordinate Pickup → Collect Personally → Update Collected → Update Distributed, where applicable

## 12.5 Admin Flow

Login → Admin Dashboard → Manage Users → Verify Recipients → Monitor Donations → Manage Categories → Manage Complaints → Review Feedback → View Reports

---

# 13. Responsive Navigation Requirements

The website must be responsive and usable across desktop, tablet, and mobile screen sizes.

**Desktop:**

- Full navigation bar for public pages.
- Sidebar navigation for dashboards.
- Tables and dashboard cards arranged appropriately.

**Tablet:**

- Responsive navigation.
- Sidebar may collapse.
- Dashboard cards and forms must adjust to available width.

**Mobile:**

- Collapsible navigation menu.
- Dashboard sidebar must be accessible through a mobile-friendly menu.
- Forms must use mobile-friendly layouts.
- Tables must remain usable through responsive layouts or horizontal scrolling.
- Buttons and controls must be easy to tap.
- Content must not overflow the screen horizontally.

Responsive design must be implemented using Bootstrap's grid system and responsive utilities.

---

# 14. General Page-Level Rules

1. Each protected page must check authentication and role permissions.
2. Each dashboard must display information belonging to the logged-in user or organization.
3. Admin pages must be accessible only to Admin.
4. NGO and Individual Beneficiary recipient functionality must depend on approval and active account status.
5. Donation details must be accessible only to authorized users associated with that donation and Admin.
6. Private verification documents must never be displayed on public pages.
7. Users must receive clear success and error messages after relevant actions.
8. Forms must include appropriate validation.
9. Empty states must be displayed when no records are available.
10. Navigation must remain consistent across the website.
11. The same feature must not be implemented as multiple unrelated modules.
12. Frontend route protection must be supported by backend authorization.
13. Page content must follow the approved Phase 1 feature scope.

---

# 15. SRS Compliance


| SRS Requirement          | Website Pages                                 |
| -------------------------- | ----------------------------------------------- |
| Donor registration       | Donor Registration                            |
| Donor profile            | Donor Profile                                 |
| Item listing             | Create Donation                               |
| Recipient selection      | Select Recipient                              |
| Pickup scheduling        | Create Donation and Donation Details          |
| Donation tracking        | Donation Details and Tracking                 |
| Donation history         | Donor History                                 |
| NGO registration         | NGO Registration                              |
| NGO verification         | NGO Verification                              |
| Beneficiary registration | Individual Beneficiary Registration           |
| Beneficiary verification | Beneficiary Verification                      |
| Request management       | NGO and Beneficiary Requests                  |
| Collection updates       | Recipient Donation Details                    |
| Distribution updates     | Recipient Donation Details                    |
| Admin management         | Admin Dashboard and Management Pages          |
| Category management      | Admin Categories                              |
| Complaints               | Donor, NGO, Beneficiary, and Admin Complaints |
| Feedback                 | Donor Feedback and Admin Feedback             |
| Reports                  | Admin Reports                                 |
| Notifications            | Role-Specific Notification Pages              |

---
