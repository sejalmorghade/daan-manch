
# DEVELOPER DOCUMENTATION

## Daan Manch – Donation & Reuse Platform for Clothes and Household Items

**Project Name:** Daan Manch (दान मंच)
**Project Type:** Web-Based Donation and Reuse Platform
**Internship Organization:** Unified Mentor
**Technology Stack:** MERN (MongoDB, Express.js, React.js, Node.js)
**Frontend Tool:** Vite
**UI Framework:** Bootstrap 5

---

# 1. Introduction

Daan Manch is a web-based platform designed to connect donors with NGOs and individual beneficiaries for the donation and reuse of clothes and household items.

This developer documentation explains the technical architecture, project structure, backend implementation, frontend organization, database integration, API routing, security mechanisms, and local development setup.

The application is developed using the MERN stack, with a React-based frontend and an Express.js backend connected to MongoDB through Mongoose.

## 1.1 Project Objectives

- Provide separate interfaces for donors, NGOs, beneficiaries, and administrators.
- Allow donors to create and track donation requests.
- Enable verified recipients to accept donation requests.
- Support pickup scheduling and rescheduling.
- Maintain donation progress history.
- Provide notifications, complaints, and feedback functionality.
- Allow administrators to manage users, verifications, categories, donations, and complaints.

---

# 2. Technology Stack


| Technology            | Purpose                                       |
| ----------------------- | ----------------------------------------------- |
| MongoDB Atlas         | Cloud database                                |
| Mongoose              | MongoDB object modeling and schema validation |
| Express.js            | Backend web framework                         |
| React.js              | Frontend user interface                       |
| Node.js               | Backend JavaScript runtime                    |
| Vite                  | Frontend development and build tool           |
| Bootstrap 5           | Responsive UI framework                       |
| Bootstrap Icons       | Interface icons                               |
| Axios                 | Frontend HTTP requests                        |
| React Router DOM      | Frontend navigation and routing               |
| bcryptjs              | Password hashing                              |
| JSON Web Token (JWT)  | Authentication token handling                 |
| Helmet                | HTTP security headers                         |
| CORS                  | Cross-origin request configuration            |
| Multer                | File upload handling                          |
| Nodemailer            | Email delivery                                |
| node-cron             | Scheduled backend tasks                       |
| Express Validator     | Request validation                            |
| Supertest             | API testing                                   |
| MongoDB Memory Server | Database environment for tests                |

---

# 3. System Architecture

The application follows a client-server architecture.

## 3.1 Architecture Components

**Frontend Layer**

- React.js components and pages.
- Role-based layouts.
- Authentication context.
- API service modules.
- Route protection.

**Backend Layer**

- Express.js application.
- API routes.
- Controllers.
- Middleware.
- Validation modules.
- Business logic services.

**Database Layer**

- MongoDB collections.
- Mongoose models.
- ObjectId references.
- Embedded documents.
- Schema validation and indexes.

**External Services**

- MongoDB Atlas for cloud database hosting.
- SMTP email service for email notifications.

## 3.2 Application Request Flow

1. The user interacts with the React frontend.
2. The frontend sends HTTP requests using Axios.
3. Express.js receives the request through the configured API route.
4. Middleware performs authentication, authorization, validation, and other required checks.
5. The controller processes the request.
6. Mongoose communicates with MongoDB.
7. The backend returns a response to the frontend.
8. React updates the interface based on the response.

---

# 4. Project Directory Structure

The project is divided into separate frontend and backend directories.

## 4.1 Root Structure

```text
Donation_Reuse_Patform/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── services/
│   ├── tests/
│   ├── uploads/
│   ├── utils/
│   ├── validators/
│   ├── app.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── ...
│
└── docs/
    ├── SRS_Original_Reference.md
    ├── SRS_Final.md
    ├── DATABASE_SCHEMA.md
    └── DEVELOPER_DOCUMENTATION.md
```

---

# 5. Backend Documentation

The backend is developed using Node.js and Express.js.

The backend source code is organized into modules to separate API routing, business logic, database models, security, and utility functions.

## 5.1 Backend Configuration

Location: `backend/config/`


| File           | Responsibility                  |
| ---------------- | --------------------------------- |
| db.js          | MongoDB database connection     |
| environment.js | Environment configuration       |
| mail.js        | Email transporter configuration |

## 5.2 Controllers

Location: `backend/controllers/`

Controllers process incoming API requests and coordinate application operations.


| Controller                | Responsibility                                               |
| --------------------------- | -------------------------------------------------------------- |
| authController.js         | Registration, login, logout, and authenticated user details  |
| userController.js         | Profile, password, addresses, and reminder settings          |
| adminController.js        | Administrative dashboard, user management, and reports       |
| verificationController.js | NGO and beneficiary verification operations                  |
| categoryController.js     | Category and subcategory management                          |
| donationController.js     | Donation creation, requests, pickup scheduling, and progress |
| notificationController.js | Notification retrieval and read-status updates               |
| complaintController.js    | Complaint submission and administration                      |
| feedbackController.js     | Feedback submission and retrieval                            |

## 5.3 Routes

Location: `backend/routes/`

Routes define the API endpoints and connect requests to their respective controllers.


| Route File            | Base API Path        |
| ----------------------- | ---------------------- |
| authRoutes.js         | `/api/auth`          |
| userRoutes.js         | `/api/users`         |
| verificationRoutes.js | `/api/verifications` |
| categoryRoutes.js     | `/api/categories`    |
| donationRoutes.js     | `/api/donations`     |
| notificationRoutes.js | `/api/notifications` |
| complaintRoutes.js    | `/api/complaints`    |
| feedbackRoutes.js     | `/api/feedback`      |
| adminRoutes.js        | `/api/admin`         |

## 5.4 Middleware

Location: `backend/middleware/`

Middleware functions execute before requests reach their controllers.


| Middleware              | Responsibility                                              |
| ------------------------- | ------------------------------------------------------------- |
| authMiddleware.js       | Authenticates users                                         |
| roleMiddleware.js       | Restricts access based on user roles and recipient approval |
| csrfMiddleware.js       | Protects cookie-authenticated state-changing requests       |
| errorMiddleware.js      | Handles invalid routes and application errors               |
| rateLimitMiddleware.js  | Limits excessive API requests                               |
| uploadMiddleware.js     | Handles file uploads and uploaded-file validation           |
| validationMiddleware.js | Processes request validation results                        |

## 5.5 Database Models

Location: `backend/models/`

The backend defines seven Mongoose models:


| Model           | Responsibility                           |
| ----------------- | ------------------------------------------ |
| User.js         | User accounts and role-specific profiles |
| Donation.js     | Donation records and progress            |
| Category.js     | Main donation categories                 |
| Subcategory.js  | Donation subcategories                   |
| Notification.js | User notifications                       |
| Complaint.js    | User complaints                          |
| Feedback.js     | Donation ratings and comments            |

Refer to `DATABASE_SCHEMA.md` for detailed fields, data types, validation rules, relationships, and indexes.

## 5.6 Services

Location: `backend/services/`


| Service                | Responsibility                                  |
| ------------------------ | ------------------------------------------------- |
| emailService.js        | Email-related operations                        |
| notificationService.js | Notification creation and delivery coordination |
| reminderService.js     | Scheduled reminder operations                   |

## 5.7 Validators

Location: `backend/validators/`


| Validator             | Responsibility                                      |
| ----------------------- | ----------------------------------------------------- |
| authValidator.js      | Registration and login validation                   |
| userValidator.js      | Profile, password, address, and reminder validation |
| donationValidator.js  | Donation-related validation                         |
| complaintValidator.js | Complaint-related validation                        |
| feedbackValidator.js  | Feedback-related validation                         |

## 5.8 Utilities

Location: `backend/utils/`


| File             | Responsibility                             |
| ------------------ | -------------------------------------------- |
| asyncHandler.js  | Handles asynchronous controller operations |
| fileHelper.js    | File-related helper operations             |
| generateToken.js | Token generation utility                   |
| sanitize.js      | Input sanitization utility                 |
| sendResponse.js  | Standardized API response utility          |

## 5.9 Other Backend Files


| File              | Purpose                                                |
| ------------------- | -------------------------------------------------------- |
| app.js            | Express application configuration and API registration |
| server.js         | Backend server entry point                             |
| scripts/seed.js   | Database seeding script                                |
| tests/api.test.js | Automated API tests                                    |
| .env.example      | Example environment variable configuration             |
| package.json      | Backend dependencies and scripts                       |

---

# 6. Frontend Documentation

The frontend is developed using React.js and Vite.

The frontend follows a component-based architecture with separate pages, reusable components, layouts, route protection, context, and API services.

## 6.1 Frontend Entry Points


| File          | Responsibility                                         |
| --------------- | -------------------------------------------------------- |
| main.jsx      | React application entry point and global style imports |
| App.jsx       | BrowserRouter, AuthProvider, and application routes    |
| AppRoutes.jsx | Application route definitions                          |

## 6.2 Components

Location: `frontend/src/components/`

Reusable components are organized by functionality.


| Directory      | Components / Purpose                                                       |
| ---------------- | ---------------------------------------------------------------------------- |
| common/        | Navbar, Footer, Loader, ConfirmDialog, EmptyState, Pagination, StatusBadge |
| complaints/    | ComplaintsView                                                             |
| dashboard/     | DashboardLayout, Sidebar, StatCard                                         |
| donation/      | DonationStatusTimeline, RescheduleHistory                                  |
| notifications/ | NotificationBell, NotificationsView                                        |
| profile/       | ProfileView                                                                |

These components help maintain consistent UI behavior across different application pages.

## 6.3 Context and Hooks

**Context:**

- `AuthContext.jsx` maintains authentication-related application state.
- It provides user information, loading state, login, logout, and user refresh functionality.

**Custom Hook:**

- `useAuth.js` provides access to authentication context.

## 6.4 Layouts

Location: `frontend/src/layouts/`


| Layout            | Purpose                               |
| ------------------- | --------------------------------------- |
| PublicLayout      | Public website pages                  |
| AuthLayout        | Authentication and registration pages |
| DonorLayout       | Donor dashboard interface             |
| NGOLayout         | NGO dashboard interface               |
| BeneficiaryLayout | Individual beneficiary interface      |
| AdminLayout       | Administrative interface              |

## 6.5 Pages

Location: `frontend/src/pages/`

### Public Pages

- Home
- About
- How It Works
- Contact
- FAQs
- Terms
- Privacy Policy
- Not Found

### Authentication Pages

- Login
- Register
- Donor Registration
- NGO Registration
- Beneficiary Registration
- Registration Status

### Donor Pages

- Donor Dashboard
- Create Donation
- My Donations
- Donation Details
- Recipients
- Saved Addresses
- Donation History
- Reminders
- Feedback

### Recipient Pages

- Recipient Dashboard
- Recipient Requests
- Recipient Donations
- Recipient Donation Details

### Admin Pages

- Admin Dashboard
- User Management
- Verification Management
- Donation Management
- Admin Donation Details
- Category Management
- Complaint Management
- Feedback Management
- Reports

## 6.6 Frontend Routing

Location: `frontend/src/routes/`


| Route Component            | Responsibility                                      |
| ---------------------------- | ----------------------------------------------------- |
| AppRoutes.jsx              | Defines public and authenticated routes             |
| ProtectedRoute.jsx         | Restricts access to authenticated users             |
| RoleBasedRoute.jsx         | Restricts access according to user roles            |
| ApprovedRecipientRoute.jsx | Restricts recipient operations to approved accounts |

The application uses React Router DOM for navigation.

Routes are organized into public, authentication, donor, NGO, beneficiary, and admin sections.

### Role-Based Access

- Donors access donor-specific pages.
- NGOs access NGO-specific pages.
- Individual beneficiaries access beneficiary-specific pages.
- Administrators access administrative pages.
- NGO and beneficiary donation-request operations are additionally protected by recipient approval checks.

## 6.7 Frontend API Services

Location: `frontend/src/services/`


| Service                | Responsibility                           |
| ------------------------ | ------------------------------------------ |
| api.js                 | Axios configuration and request handling |
| authService.js         | Authentication API operations            |
| userService.js         | User and profile API operations          |
| adminService.js        | Administrative API operations            |
| categoryService.js     | Category API operations                  |
| donationService.js     | Donation API operations                  |
| notificationService.js | Notification API operations              |
| complaintService.js    | Complaint API operations                 |
| feedbackService.js     | Feedback API operations                  |
| verificationService.js | Verification API operations              |

### Axios Configuration

The API service uses Axios with:

- Configurable API base URL.
- Credentials enabled for cookie-based authentication.
- Request interceptor for CSRF token handling.
- Response interceptor for standardized error messages.

The default local API base URL is:

```text
http://localhost:5000/api
```

The frontend can override this through `VITE_API_BASE_URL`.

## 6.8 Styles

Location: `frontend/src/styles/`


| File           | Purpose                    |
| ---------------- | ---------------------------- |
| variables.css  | CSS variables              |
| global.css     | Global application styles  |
| components.css | Component-specific styling |
| responsive.css | Responsive layout styling  |

## 6.9 Frontend Utilities

Location: `frontend/src/utils/`


| File            | Responsibility                |
| ----------------- | ------------------------------- |
| constants.js    | Application constants         |
| formatDate.js   | Date formatting               |
| roleRedirect.js | Role-based redirection        |
| validation.js   | Frontend validation utilities |

---

# 7. API Documentation

The backend API uses the `/api` prefix.

The following tables summarize the routes defined in the backend route files.

## 7.1 Authentication APIs

Base path: `/api/auth`


| Method | Endpoint                | Purpose                         |
| -------- | ------------------------- | --------------------------------- |
| GET    | `/csrf-token`           | Obtain CSRF token               |
| POST   | `/register/donor`       | Register donor                  |
| POST   | `/register/ngo`         | Register NGO                    |
| POST   | `/register/beneficiary` | Register individual beneficiary |
| POST   | `/login`                | Authenticate user               |
| POST   | `/logout`               | Log out authenticated user      |
| GET    | `/me`                   | Retrieve authenticated user     |

## 7.2 User APIs

Base path: `/api/users`


| Method | Endpoint                | Purpose                            |
| -------- | ------------------------- | ------------------------------------ |
| GET    | `/profile`              | Retrieve profile                   |
| PUT    | `/profile`              | Update profile                     |
| PUT    | `/password`             | Change password                    |
| GET    | `/addresses`            | Retrieve donor addresses           |
| POST   | `/addresses`            | Add donor address                  |
| PUT    | `/addresses/:addressId` | Update donor address               |
| DELETE | `/addresses/:addressId` | Delete donor address               |
| PUT    | `/reminders`            | Update recurring reminder settings |
| GET    | `/recipients`           | Retrieve eligible recipients       |

## 7.3 Verification APIs

Base path: `/api/verifications`


| Method | Endpoint                         | Purpose                                   |
| -------- | ---------------------------------- | ------------------------------------------- |
| GET    | `/status`                        | Retrieve own verification status          |
| POST   | `/documents`                     | Resubmit verification documents           |
| GET    | `/documents/:userId/:docId`      | Download verification document            |
| GET    | `/ngos`                          | List NGO verification records             |
| GET    | `/beneficiaries`                 | List beneficiary verification records     |
| GET    | `/ngos/:userId`                  | Retrieve NGO verification details         |
| GET    | `/beneficiaries/:userId`         | Retrieve beneficiary verification details |
| PATCH  | `/ngos/:userId/approve`          | Approve NGO                               |
| PATCH  | `/ngos/:userId/reject`           | Reject NGO                                |
| PATCH  | `/ngos/:userId/suspend`          | Suspend NGO                               |
| PATCH  | `/beneficiaries/:userId/approve` | Approve beneficiary                       |
| PATCH  | `/beneficiaries/:userId/reject`  | Reject beneficiary                        |
| PATCH  | `/beneficiaries/:userId/suspend` | Suspend beneficiary                       |

## 7.4 Category APIs

Base path: `/api/categories`


| Method | Endpoint                               | Purpose                                |
| -------- | ---------------------------------------- | ---------------------------------------- |
| GET    | `/`                                    | Retrieve categories                    |
| GET    | `/with-subcategories`                  | Retrieve categories with subcategories |
| GET    | `/:categoryId/subcategories`           | Retrieve subcategories for a category  |
| POST   | `/`                                    | Create category                        |
| PUT    | `/:categoryId`                         | Update category                        |
| PATCH  | `/:categoryId/status`                  | Change category status                 |
| POST   | `/subcategories`                       | Create subcategory                     |
| PUT    | `/subcategories/:subcategoryId`        | Update subcategory                     |
| PATCH  | `/subcategories/:subcategoryId/status` | Change subcategory status              |

## 7.5 Donation APIs

Base path: `/api/donations`


| Method | Endpoint                           | Purpose                          |
| -------- | ------------------------------------ | ---------------------------------- |
| POST   | `/`                                | Create donation                  |
| GET    | `/my-donations`                    | Retrieve donor's donations       |
| GET    | `/recipient-requests`              | Retrieve recipient requests      |
| GET    | `/admin/all`                       | Retrieve all donations for admin |
| GET    | `/:donationId`                     | Retrieve donation details        |
| GET    | `/:donationId/items/:itemId/photo` | Retrieve donation item photo     |
| PATCH  | `/:donationId/accept`              | Accept donation request          |
| PATCH  | `/:donationId/pickup-schedule`     | Update pickup schedule           |
| PATCH  | `/:donationId/collected`           | Mark donation as collected       |
| PATCH  | `/:donationId/distributed`         | Mark donation as distributed     |

## 7.6 Notification APIs

Base path: `/api/notifications`


| Method | Endpoint                | Purpose                            |
| -------- | ------------------------- | ------------------------------------ |
| GET    | `/`                     | Retrieve own notifications         |
| GET    | `/unread-count`         | Retrieve unread notification count |
| PATCH  | `/read-all`             | Mark all notifications as read     |
| PATCH  | `/:notificationId/read` | Mark a notification as read        |

## 7.7 Complaint APIs

Base path: `/api/complaints`


| Method | Endpoint                   | Purpose                           |
| -------- | ---------------------------- | ----------------------------------- |
| POST   | `/`                        | Submit complaint                  |
| GET    | `/my-complaints`           | Retrieve own complaints           |
| GET    | `/admin/all`               | Retrieve all complaints for admin |
| GET    | `/:complaintId`            | Retrieve complaint details        |
| GET    | `/:complaintId/attachment` | Retrieve complaint attachment     |
| PATCH  | `/:complaintId/status`     | Update complaint status           |

## 7.8 Feedback APIs

Base path: `/api/feedback`


| Method | Endpoint       | Purpose                         |
| -------- | ---------------- | --------------------------------- |
| POST   | `/`            | Submit feedback                 |
| GET    | `/my-feedback` | Retrieve donor feedback         |
| GET    | `/admin/all`   | Retrieve all feedback for admin |

## 7.9 Admin APIs

Base path: `/api/admin`


| Method | Endpoint                | Purpose                       |
| -------- | ------------------------- | ------------------------------- |
| GET    | `/dashboard`            | Retrieve dashboard statistics |
| GET    | `/users`                | List users                    |
| GET    | `/users/:userId`        | Retrieve user details         |
| PATCH  | `/users/:userId/status` | Update account status         |
| GET    | `/donations`            | Monitor donations             |
| GET    | `/reports`              | Retrieve platform reports     |
| GET    | `/profile`              | Retrieve admin profile        |
| PUT    | `/profile`              | Update admin profile          |

**Note:** The tables document route definitions, HTTP methods, and their declared purposes. They do not specify every request parameter, response field, or controller-level business rule.

---

# 8. Authentication and Security

Security is implemented through backend middleware and frontend authentication state management.

## 8.1 Authentication

- JWT is used for authentication.
- Authentication is handled through protected backend routes.
- The frontend uses an authentication context to maintain user state.
- The `protect` middleware authenticates requests.
- Logout is handled through the authentication API.

## 8.2 Role-Based Authorization

The backend uses `allowRoles()` middleware to restrict API access.

Supported roles:

- Donor
- NGO
- Beneficiary
- Admin

The `requireApprovedRecipient` middleware additionally checks recipient eligibility for protected donation operations.

## 8.3 Password Security

- Passwords are hashed using bcryptjs.
- Password hashing uses 12 salt rounds.
- Password fields are excluded from normal Mongoose query results by default.

## 8.4 CSRF Protection

The application implements CSRF protection for cookie-authenticated state-changing requests.

The frontend obtains a CSRF token and sends it through the `X-CSRF-Token` request header.

## 8.5 HTTP Security Headers

Helmet is configured to provide HTTP security headers.

## 8.6 CORS Configuration

The backend uses a restricted CORS configuration.

- Requests are allowed from the configured frontend origin.
- Credentials are enabled.
- Other origins are rejected.

## 8.7 Rate Limiting

Rate-limiting middleware is applied to the API and selected sensitive operations such as authentication and submissions.

## 8.8 File Upload Security

File upload middleware handles verification documents, donation photos, and complaint attachments.

Uploaded files are also processed through magic-byte validation.

## 8.9 Error Handling

The backend uses centralized error-handling middleware.

- Unknown routes are handled by a 404 handler.
- Application errors are processed by a centralized error handler.
- Controllers can use asynchronous error-handling utilities.

---

# 9. Environment Configuration

The backend uses environment variables for configuration.

The example configuration is maintained in:

`backend/.env.example`

The frontend uses Vite environment variables.

## 9.1 Backend Environment Variables

The exact environment variable names and required values should be taken from `backend/.env.example` and the backend environment configuration.

Sensitive values such as database credentials, JWT secrets, and email app passwords must never be committed to GitHub or included in public documentation.

## 9.2 Frontend Environment Variable


| Variable          | Purpose              |
| ------------------- | ---------------------- |
| VITE_API_BASE_URL | Backend API base URL |

Example local configuration:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

---

# 10. Local Development Setup

## 10.1 Prerequisites

Install the following before running the application:

- Node.js
- npm
- MongoDB Atlas account or an accessible MongoDB instance
- Git
- Visual Studio Code or another code editor

## 10.2 Clone the Repository

```bash
git clone https://github.com/sejalmorghade/daan-manch.git
cd daan-manch
```

## 10.3 Backend Setup

Open a terminal:

```bash
cd backend
npm install
```

Create a local `.env` file using the example configuration:

```bash
cp .env.example .env
```

Configure the required environment variables in `.env`.

Start the backend in development mode:

```bash
npm run dev
```

The backend package also provides:

```bash
npm start
```

## 10.4 Frontend Setup

Open another terminal from the project root:

```bash
cd frontend
npm install
```

Configure the frontend API URL if necessary.

Start the frontend development server:

```bash
npm run dev
```

Vite displays the local frontend URL in the terminal, normally:

```text
http://localhost:5173
```

## 10.5 Build the Frontend

To generate a production build:

```bash
cd frontend
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

---

# 11. Database Setup

Daan Manch uses MongoDB with Mongoose.

## Steps

1. Create or access a MongoDB database instance.
2. Configure the database connection string in the backend environment file.
3. Start the backend application.
4. The backend database configuration establishes the MongoDB connection.
5. Use the seed script if initial seed data is required.

### Seed Command

```bash
cd backend
npm run seed
```

The seed script is located at:

`backend/scripts/seed.js`

---

# 12. Testing

The backend includes automated API tests.

**Test file:** `backend/tests/api.test.js`

The backend package defines the following test command:

```bash
cd backend
npm test
```

The test environment includes:

- Node.js built-in test runner.
- Supertest for HTTP/API testing.
- MongoDB Memory Server for an isolated database environment.

Frontend production build can be checked using:

```bash
cd frontend
npm run build
```

Refer to `TESTING_VERIFICATION_REPORT.md` for the project's testing activities, results, and known issues.

---

# 13. Deployment Overview

The application is deployed using:


| Component                  | Technology              |
| ---------------------------- | ------------------------- |
| Cloud server               | AWS EC2                 |
| Operating system           | Amazon Linux 2023       |
| Web server / Reverse proxy | Nginx                   |
| Backend process management | systemd                 |
| Database                   | MongoDB Atlas           |
| Domain / DNS               | DuckDNS                 |
| HTTPS                      | Let's Encrypt / Certbot |

The frontend production build is served through Nginx, while the backend runs as a managed Node.js service.

Refer to `DEPLOYMENT_GUIDE.md` for deployment configuration and maintenance instructions.

---

# 14. Development Guidelines

Developers maintaining the project should follow these practices:

1. Keep frontend and backend code separated.
2. Follow the existing folder structure when adding new functionality.
3. Use Mongoose models for database operations.
4. Keep request handling in routes and business logic in controllers.
5. Use middleware for authentication, authorization, and validation.
6. Validate user input before processing it.
7. Never store plain-text passwords.
8. Never expose environment secrets in frontend code or GitHub.
9. Preserve existing role-based access restrictions.
10. Test relevant functionality after code changes.
11. Keep API responses consistent with the existing backend response structure.
12. Update technical documentation when the implementation changes.

---

# 15. Project Scope and Limitations

The current project focuses on donation and reuse coordination.

The following are outside the project scope:

- Online payments and payment gateways.
- Fundraising and cash transfers.
- Auction and resale functionality.
- Native Android or iOS applications.
- Courier or transportation services.
- Separate pickup-agent accounts.
- AI-based item matching.
- Advanced route optimization.
- SMS, WhatsApp, and push notifications.

The platform facilitates communication and donation coordination between donors and recipients. It does not directly provide transportation services.

---

# 16. Conclusion

Daan Manch is developed using a modular MERN architecture that separates frontend presentation, backend request processing, and database management.

The project uses role-based routing, authentication middleware, Mongoose models, request validation, and security middleware to support its core donation and reuse workflows.

This documentation provides developers with an overview of the project structure, technical components, API routes, development environment, and deployment architecture.

**Project Repository:**
https://github.com/sejalmorghade/daan-manch

**Live Application:**
https://daanmanch.duckdns.org/
