
# Daan Manch — Development & Deployment Plan

**Project:** Daan Manch – Donation & Reuse Platform for Clothes and Household Items
**Document:** Development & Deployment Plan
**Technology Stack:** MERN (MongoDB, Express.js, React.js, Node.js)
**Frontend:** React.js + Vite, Bootstrap 5
**Backend:** Node.js + Express.js
**Database:** MongoDB Atlas
**Deployment:** AWS EC2
**Domain:** DuckDNS
**Version Control:** Git and GitHub
**Phase:** Phase 1

---

# 1. Purpose

This document defines the development sequence, project setup, version control workflow, deployment architecture, environment configuration, and final deployment checklist for Daan Manch.

The objective is to develop and deploy the complete Phase 1 application in a structured manner while following the approved SRS and the decisions documented in the previous planning documents.

# 2. Development Approach

Development will follow a module-by-module approach.

The application will be developed in the following order:

1. Project setup and environment configuration.
2. Backend foundation and database connection.
3. Authentication and role-based access.
4. User registration and verification.
5. Frontend foundation and common layouts.
6. Role-specific dashboards and profiles.
7. Category and item management.
8. Donation creation and recipient selection.
9. Donation request and pickup management.
10. Donation collection and distribution tracking.
11. Notifications and recurring reminders.
12. Feedback and complaint management.
13. Admin dashboard and management modules.
14. Integration testing and security testing.
15. Production deployment.

Each module must be tested before moving to dependent modules.

# 3. Phase-Wise Development Plan

## Phase 1: Project Initialization

**Objective:** Prepare the development environment and project structure.

Tasks:

- Create the project root directory.
- Initialize the Git repository.
- Create frontend and backend folders.
- Initialize the React application using Vite.
- Initialize the Node.js and Express backend.
- Install required dependencies.
- Configure environment variables.
- Establish frontend-backend communication.
- Create the initial GitHub repository structure.

Expected output:

- Frontend application runs successfully.
- Backend server runs successfully.
- MongoDB Atlas connection is configured.
- Initial project structure is ready.

## Phase 2: Backend Foundation and Database

**Objective:** Establish the database architecture and backend structure.

Tasks:

- Configure MongoDB Atlas connection.
- Configure Mongoose.
- Create the required database models.
- Implement centralized error handling.
- Configure API routes and controllers.
- Add request validation.
- Configure authentication and authorization middleware.
- Configure secure file upload handling.

Expected output:

- Backend connects successfully to MongoDB Atlas.
- Required collections and models are available.
- API foundation is ready for feature development.

## Phase 3: Authentication and User Management

**Objective:** Implement secure registration and login for all user roles.

Tasks:

- Donor registration.
- NGO registration.
- Individual Beneficiary registration.
- User login and logout.
- JWT-based authentication using secure HTTP-only cookies.
- Password hashing using bcrypt.
- Authentication middleware.
- Role-based authorization.
- User profile management.
- Registration and verification status handling.

Expected output:

- All four roles are supported.
- Users can access only their authorized modules.
- Authentication and protected APIs work correctly.

## Phase 4: Verification Management

**Objective:** Implement recipient verification and Admin approval workflows.

Tasks:

- NGO verification form.
- Individual Beneficiary verification form.
- Secure document upload.
- Private document storage.
- Admin verification dashboard.
- Approve, reject, and suspend recipient accounts.
- Display verification status to relevant users.

Expected output:

- NGO and Individual Beneficiary verification workflows work correctly.
- Only approved and active recipients can receive donation requests.
- Verification documents remain private.

## Phase 5: Frontend Foundation and UI

**Objective:** Build the common frontend structure and navigation.

Tasks:

- Configure React Router DOM.
- Integrate Bootstrap 5.
- Configure Bootstrap Icons.
- Create common components.
- Create public website pages.
- Create authentication pages.
- Create common dashboard layouts.
- Implement protected routes.
- Implement role-based navigation.
- Apply the approved Daan Manch design system.

Expected output:

- Public website and authentication pages are available.
- Common dashboard layouts are ready.
- Navigation and route protection work correctly.

## Phase 6: Role-Based Dashboards and Profiles

**Objective:** Build the main dashboards and profile modules.

Tasks:

- Donor dashboard.
- NGO dashboard.
- Individual Beneficiary dashboard.
- Admin dashboard.
- Donor profile and address management.
- NGO profile management.
- Beneficiary profile management.
- Admin user management.
- Verification status pages.

Expected output:

- Each role can access its own dashboard.
- Profile information is displayed and managed according to permissions.

## Phase 7: Category and Item Management

**Objective:** Implement donation item categories and subcategories.

Tasks:

- Create category management.
- Create subcategory management.
- Display available categories to donors.
- Implement item selection and item details.
- Support multiple item types within one donation.
- Allow Admin to manage categories and subcategories.

Expected output:

- Donors can select supported item types.
- Admin can manage the available categories.

## Phase 8: Donation Creation and Recipient Selection

**Objective:** Implement the donor's donation submission workflow.

Tasks:

- Create donation form.
- Add multiple items to one donation.
- Add optional item photos.
- Select exactly one approved NGO or Individual Beneficiary.
- Select pickup address.
- Provide preferred pickup date and time.
- Validate donation details.
- Submit donation request.
- Display submitted donation details and status.

Expected output:

- Donors can successfully create donation requests.
- Each donation is associated with exactly one recipient.
- New requests receive Pending status.

## Phase 9: Donation Request and Pickup Management

**Objective:** Implement recipient response and pickup scheduling.

Tasks:

- Display incoming donation requests to the assigned recipient.
- Implement Accept action.
- Update request status to Accepted.
- Display accepted donation details.
- Confirm pickup schedule.
- Allow donor and recipient to reschedule pickup.
- Maintain pickup rescheduling history.
- Display relevant pickup information to both parties.

Expected output:

- Recipients can accept assigned requests.
- Pickup scheduling and rescheduling work correctly.
- Requests remain Pending if no response is received.
- No Reject action is provided.

## Phase 10: Collection and Distribution Tracking

**Objective:** Implement donation progress tracking.

Tasks:

- Update donation progress to Collected.
- Update donation progress to Distributed.
- Maintain donation status history.
- Display progress to donors.
- Display relevant progress information to recipients.
- Provide Admin with donation monitoring functionality.

Expected output:

- Donation progress can be tracked through the defined milestones.
- Donors can view the progress of their donations.
- Recipients can update collection and distribution status according to permissions.

## Phase 11: Notifications and Recurring Reminders

**Objective:** Implement in-app and email notifications.

Tasks:

- Configure Nodemailer and SMTP.
- Create notification services.
- Generate in-app notifications.
- Send essential email notifications.
- Implement the one-time pending request reminder after 24 hours.
- Implement optional recurring donation reminders.
- Add notification preferences.
- Handle email delivery failures gracefully.

Expected output:

- Relevant users receive essential notifications.
- Pending requests receive only one eligible 24-hour reminder.
- Optional recurring reminders can be managed by donors.
- No automatic donation creation takes place.

## Phase 12: Feedback and Complaint Management

**Objective:** Implement user feedback and complaint workflows.

Tasks:

- Add donor feedback form.
- Allow 1–5 star ratings after a donation is Distributed.
- Prevent duplicate feedback for the same donation.
- Add complaint submission for donors, NGOs, and Individual Beneficiaries.
- Support optional complaint attachments.
- Add Admin complaint management.
- Implement Pending, In Progress, and Resolved complaint statuses.

Expected output:

- Eligible donors can submit feedback.
- Users can submit complaints.
- Admin can manage and resolve complaints.

## Phase 13: Admin Management and Reporting

**Objective:** Complete the Admin management functionality.

Tasks:

- User management.
- NGO verification management.
- Beneficiary verification management.
- Donation monitoring.
- Category and subcategory management.
- Complaint management.
- Feedback management.
- Dashboard statistics.
- Basic donation and platform reports.

Expected output:

- Admin can manage the platform's required operations.
- Admin dashboard displays relevant management information.

## Phase 14: Integration and Final Testing

**Objective:** Verify the complete application before production deployment.

Tasks:

- Test all user registration and login workflows.
- Test role-based permissions.
- Test recipient verification.
- Test donation creation and acceptance.
- Test pickup scheduling and rescheduling.
- Test collection and distribution updates.
- Test notifications and reminders.
- Test feedback and complaints.
- Test file upload security.
- Test API validation and error handling.
- Test responsive layouts.
- Test the SRS performance requirement for donation status visibility.
- Fix Critical and High severity defects.

Expected output:

- All major Phase 1 workflows work correctly.
- Security and functional testing is completed.
- No Critical or High severity defects remain open.

## Phase 15: Production Deployment

**Objective:** Deploy the tested application to AWS EC2 and make it accessible through DuckDNS.

Tasks:

- Prepare the production environment.
- Configure MongoDB Atlas access.
- Configure environment variables.
- Build the React frontend.
- Configure the backend using Node.js.
- Configure Nginx.
- Configure persistent file storage.
- Configure HTTPS using Let's Encrypt and Certbot.
- Configure the system service.
- Verify production APIs and frontend.
- Perform deployment smoke testing.

Expected output:

- Daan Manch is accessible through its configured HTTPS URL.
- Frontend, backend, database, and file storage work correctly in production.

# 4. Project Folder Structure

The project will use a separate frontend and backend structure.

```text
daan-manch/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   │   ├── public/
│   │   │   ├── auth/
│   │   │   ├── donor/
│   │   │   ├── ngo/
│   │   │   ├── beneficiary/
│   │   │   └── admin/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── styles/
│   ├── .env.example
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── services/
│   ├── validators/
│   ├── utils/
│   ├── uploads/
│   ├── .env.example
│   └── package.json
│
├── docs/
│
├── .gitignore
└── README.md
```

The structure may be extended when required by actual implementation, without introducing unnecessary folders or architectural complexity.

# 5. Git and GitHub Workflow

Git and GitHub will be used for version control and project backup.

## 5.1 Repository Setup

- Create one GitHub repository for Daan Manch.
- Maintain frontend and backend inside the same repository.
- Keep project documentation in the `docs/` directory.
- Add a proper `.gitignore`.
- Maintain a README with project information and setup instructions.

## 5.2 Branch Strategy

A simple branch strategy will be followed:


| Branch           | Purpose                                          |
| ------------------ | -------------------------------------------------- |
| `main`           | Stable and deployable application                |
| `develop`        | Integration of completed development modules     |
| Feature branches | Development of individual features when required |

For a single-developer internship project, feature branches may be used only when useful. A complicated branching strategy is not required.

## 5.3 Commit Guidelines

Use clear and meaningful commit messages.

Examples:

```text
feat: add donor registration
feat: implement NGO verification
feat: add donation creation workflow
feat: implement pickup scheduling
fix: resolve donation status validation
fix: improve role-based access control
docs: update deployment guide
```

## 5.4 GitHub Security Rules

- Never commit `.env` files.
- Never commit database credentials or JWT secrets.
- Never commit SMTP passwords.
- Never upload real identity documents or private user data.
- Keep `.env.example` files with placeholder values only.
- Review changes before pushing to GitHub.

# 6. MongoDB Atlas Configuration

MongoDB Atlas will host the production database.

Configuration steps:

1. Create or use the MongoDB Atlas project.
2. Create a database cluster according to available plan limits.
3. Create a dedicated database user.
4. Configure network access for the AWS deployment environment.
5. Obtain the MongoDB connection string.
6. Store the connection string in the backend environment variables.
7. Connect using Mongoose.
8. Verify database connectivity from the deployed backend.
9. Verify collections and indexes.
10. Configure suitable database backups according to the available Atlas plan.

Database access must remain restricted to the backend.

The frontend must never connect directly to MongoDB Atlas.

# 7. AWS EC2 Deployment Architecture

AWS EC2 will host the production application.

## 7.1 Deployment Components


| Component     | Responsibility                                         |
| --------------- | -------------------------------------------------------- |
| AWS EC2       | Hosts the application                                  |
| Amazon Linux  | Server operating system                                |
| Node.js       | Runs the Express backend                               |
| Nginx         | Serves frontend files and reverse-proxies backend APIs |
| MongoDB Atlas | Hosts application database                             |
| DuckDNS       | Provides the domain name                               |
| Let's Encrypt | Provides the HTTPS certificate                         |
| Certbot       | Automates certificate installation and renewal         |
| systemd       | Keeps the backend service running                      |

## 7.2 Production Request Flow

```text
User Browser
     |
     v
DuckDNS Domain
     |
     v
HTTPS / Nginx
     |
     +--------------------------+
     |                          |
     v                          v
React Frontend             /api Requests
Static Build                    |
                                v
                         Express Backend
                                |
                    +-----------+-----------+
                    |                       |
                    v                       v
              MongoDB Atlas          Persistent Storage
               Application             Uploaded Files
                 Data
```

Nginx will serve the built frontend and forward API requests to the Express backend.

## 7.3 EC2 Server Setup

The following server setup will be performed:

- Launch an EC2 instance.
- Select a suitable Amazon Linux image.
- Configure SSH access securely.
- Install Node.js and npm.
- Install and configure Nginx.
- Configure Git.
- Clone the GitHub repository.
- Install backend dependencies.
- Build the frontend.
- Configure the backend service.
- Configure Nginx routing.
- Verify application access.

The EC2 instance type and storage capacity will be selected according to available free-tier eligibility, current AWS pricing, and application requirements.

# 8. DuckDNS Domain Configuration

DuckDNS will provide the project domain without requiring a separately purchased domain.

Configuration steps:

1. Create or use a DuckDNS account.
2. Create a subdomain for Daan Manch.
3. Point the subdomain to the EC2 public IP address.
4. Verify DNS resolution.
5. Configure Nginx using the domain name.
6. Configure HTTPS after DNS is correctly resolving.

The domain name must point to the correct public server address.

If the EC2 public IP changes, DuckDNS must be updated accordingly. An Elastic IP may be considered only if required and after checking its applicable AWS charges.

# 9. Nginx Configuration

Nginx will be used as the production web server and reverse proxy.

Responsibilities:

- Serve React production build files.
- Forward `/api` requests to the Express backend.
- Support React Router routes using frontend fallback configuration.
- Configure request size limits according to upload requirements.
- Support HTTPS.
- Handle static asset delivery.

The backend will listen on a local server port and should not be directly exposed to the public internet.

The production frontend and backend will use a consistent domain-based configuration to simplify secure cookie and CSRF handling.

# 10. Backend Process Management

The Express backend will run as a systemd service.

Responsibilities:

- Start the backend automatically when the server starts.
- Restart the backend when it exits unexpectedly, according to service configuration.
- Maintain service logs for debugging.
- Load production environment variables securely.
- Run the application under a dedicated, non-root service account where practical.

The backend must not depend on an open terminal session to remain running.

# 11. Persistent File Storage

Daan Manch supports:

- NGO verification documents.
- Beneficiary verification documents.
- Item photos.
- Profile images.
- Complaint attachments.

Uploaded files must remain available after application restarts and deployments.

For Phase 1, persistent local storage on the EC2 instance will be used.

Storage requirements:

- Keep uploaded files outside the public frontend build directory.
- Store private verification documents in a protected directory.
- Use separate access controls for private and non-private uploads.
- Store file metadata and storage references in MongoDB.
- Restrict private document access through authorized backend APIs.
- Ensure deployment does not delete existing uploaded files.
- Back up important uploaded files separately from the application code.

The storage path must be configurable through environment variables rather than hardcoded.

Cloudinary or other paid storage services are not required for Phase 1.

# 12. Environment Configuration

Environment-specific configuration must be maintained separately.

## 12.1 Backend Environment Variables

Example `.env.example`:

```env
NODE_ENV=development

PORT=5000

MONGODB_URI=

JWT_SECRET=
JWT_EXPIRES_IN=

FRONTEND_URL=http://localhost:5173

SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=
EMAIL_FROM=

UPLOAD_STORAGE_PATH=

COOKIE_SECURE=false
```

Production values must be configured on the server and must never be committed to GitHub.

Cookie settings, including `secure` and `sameSite`, must be configured according to the production HTTPS and domain arrangement.

## 12.2 Frontend Environment Variables

Example `.env.example`:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

For production, configure the API base URL according to the deployed domain and Nginx routing.

Only public configuration values may use the Vite `VITE_` prefix. Secrets must remain in the backend environment.

# 13. Production Build and Deployment Process

The following process will be used for production deployment.

## Step 1: Prepare the Code

- Complete the required Phase 1 modules.
- Run frontend and backend tests.
- Fix Critical and High severity defects.
- Review environment variable usage.
- Confirm `.env` and uploaded private documents are excluded from Git.

## Step 2: Push Code to GitHub

- Commit completed changes.
- Push the stable code to the `main` branch.
- Verify the latest changes on GitHub.

## Step 3: Prepare EC2

- Connect to the EC2 instance through SSH.
- Install required server dependencies.
- Configure server directories.
- Configure persistent upload storage.
- Configure production environment variables.

## Step 4: Deploy Backend

- Pull the latest stable code.
- Install production dependencies.
- Verify MongoDB Atlas connection.
- Configure and start the systemd backend service.
- Verify backend health endpoints.

## Step 5: Build and Deploy Frontend

- Install frontend dependencies.
- Generate the production build.
- Copy the build output to the Nginx frontend directory.
- Verify static files and React routes.

## Step 6: Configure Nginx and HTTPS

- Configure the domain.
- Configure frontend and API routing.
- Verify HTTP access.
- Install the HTTPS certificate using Certbot and Let's Encrypt.
- Verify HTTPS access and automatic certificate renewal configuration.

## Step 7: Verify Production

- Test registration and login.
- Test role-based access.
- Test donation creation.
- Test recipient acceptance.
- Test pickup scheduling.
- Test donation progress updates.
- Test notifications.
- Test private document access.
- Test feedback and complaints.
- Verify uploaded files remain available after backend restart.

# 14. Deployment Maintenance

The following maintenance practices will be followed:

## 14.1 Application Updates

- Make changes in the development environment.
- Test changes before deployment.
- Commit and push stable changes to GitHub.
- Pull approved changes on EC2.
- Rebuild the frontend when frontend code changes.
- Restart the backend service when backend changes require it.
- Verify production after every deployment.

## 14.2 Database Backup

- Maintain suitable MongoDB Atlas backups according to plan availability.
- Verify backup and restoration procedures.
- Avoid deleting production records during development.
- Never use real production personal information in test data unnecessarily.

## 14.3 Uploaded File Backup

- Back up the persistent upload directory.
- Protect backup files from public access.
- Keep database file references and actual uploaded files consistent.
- Verify that uploaded files can be restored when necessary.

## 14.4 Server Monitoring

Monitor:

- Backend service status.
- Nginx service status.
- Database connectivity.
- Disk space.
- Uploaded file storage usage.
- HTTPS certificate validity.
- Application error logs.

Monitoring will use basic server and service checks. Additional paid monitoring services are not required for Phase 1.

# 15. Deployment Smoke Testing Checklist

After deployment, verify the following:


| Test ID | Check                                    | Expected Result                                  |
| --------- | ------------------------------------------ | -------------------------------------------------- |
| DEP-01  | Open the DuckDNS project URL             | Website loads successfully.                      |
| DEP-02  | Open the website over HTTPS              | Secure connection works.                         |
| DEP-03  | Refresh a frontend dashboard route       | React route loads correctly.                     |
| DEP-04  | Open backend health endpoint             | Backend reports healthy status.                  |
| DEP-05  | Verify MongoDB connection                | Database is connected.                           |
| DEP-06  | Register a test donor                    | Registration works.                              |
| DEP-07  | Login and logout                         | Authentication works correctly.                  |
| DEP-08  | Open protected routes                    | Access is controlled by authentication and role. |
| DEP-09  | Submit a test donation                   | Donation is saved successfully.                  |
| DEP-10  | Accept a test request                    | Recipient workflow works.                        |
| DEP-11  | Update donation progress                 | Status changes are visible.                      |
| DEP-12  | Upload an allowed file                   | File is stored successfully.                     |
| DEP-13  | Try unauthorized private document access | Access is denied.                                |
| DEP-14  | Restart backend service                  | Backend starts successfully.                     |
| DEP-15  | Verify previously uploaded files         | Existing files remain available.                 |
| DEP-16  | Verify email configuration               | Configured email notifications work.             |

Test accounts and sample data should be used for deployment verification. Real identity documents and personal information must not be used as test data.

# 16. Final Project Completion Checklist

## Development

- [ ]  Project structure is complete.
- [ ]  Frontend and backend are connected.
- [ ]  MongoDB Atlas integration works.
- [ ]  All four roles are implemented.
- [ ]  Authentication and authorization work.
- [ ]  Verification workflows work.
- [ ]  Donation workflows work.
- [ ]  Pickup scheduling and rescheduling work.
- [ ]  Donation progress tracking works.
- [ ]  Notifications and reminders work.
- [ ]  Feedback and complaints work.
- [ ]  Admin management modules work.
- [ ]  Responsive UI is implemented.

## Security and Testing

- [ ]  Backend validation is implemented.
- [ ]  Role-based access is verified.
- [ ]  Record ownership is verified.
- [ ]  Private documents are protected.
- [ ]  Cookie and CSRF security is configured.
- [ ]  API security testing is completed.
- [ ]  Functional testing is completed.
- [ ]  Responsive testing is completed.
- [ ]  No Critical or High severity defects remain.

## GitHub and Documentation

- [ ]  Source code is pushed to GitHub.
- [ ]  `.gitignore` excludes sensitive files.
- [ ]  `.env.example` files are available.
- [ ]  README contains project setup instructions.
- [ ]  All project planning and technical documents are updated.
- [ ]  No private credentials or personal documents are committed.

## Deployment

- [ ]  MongoDB Atlas production connection works.
- [ ]  EC2 server is configured.
- [ ]  Backend systemd service works.
- [ ]  Nginx configuration works.
- [ ]  DuckDNS domain resolves correctly.
- [ ]  HTTPS is enabled.
- [ ]  Persistent file storage works.
- [ ]  Database and file backup arrangements are configured.
- [ ]  Production smoke tests pass.

# 17. Final Deployment Principles

- Develop and test modules in a logical sequence.
- Keep the GitHub repository clean and secure.
- Use MongoDB Atlas only through the backend.
- Keep production secrets outside source control.
- Use persistent storage for uploaded files.
- Serve the frontend and API through the configured Nginx setup.
- Use HTTPS for production authentication and data transfer.
- Verify every important workflow after deployment.
- Avoid unnecessary paid services and infrastructure.
- Keep the implementation within the approved Phase 1 SRS scope.
