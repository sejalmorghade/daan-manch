
# Daan Manch — Backend Architecture

**Project:** Daan Manch – Donation & Reuse Platform for Clothes and Household Items
**Backend:** Node.js + Express.js
**Database:** MongoDB Atlas
**ODM:** Mongoose
**API Architecture:** REST API
**Authentication:** JWT-based authentication using secure HTTP-only cookies

---

## 1. Backend Overview

The backend of Daan Manch will manage application logic, authentication, authorization, database operations, file handling, notifications, and communication between the frontend and MongoDB database.

The backend will be developed using Node.js and Express.js with a modular structure.

### Main Responsibilities

- User registration and login.
- Role-based access control.
- Donor, NGO, beneficiary, and Admin profile management.
- NGO and beneficiary verification.
- Donation request creation and management.
- Donation item and category management.
- Pickup scheduling and rescheduling.
- Donation progress tracking.
- In-app and email notifications.
- Complaint management.
- Donor feedback management.
- Secure file upload and access.
- Admin dashboard data and reports.
- Input validation and error handling.

### Backend Architecture Principles

- Use modular routes, controllers, services, and models.
- Keep authentication and authorization separate.
- Validate incoming requests before database operations.
- Keep business rules in service or controller logic, not in frontend components.
- Protect private user and verification information.
- Return consistent API responses.
- Follow the finalized SRS and Phase 1 scope.

---

## 2. Backend Technology Stack


| Technology         | Purpose                            |
| -------------------- | ------------------------------------ |
| Node.js            | JavaScript runtime                 |
| Express.js         | Backend framework                  |
| MongoDB Atlas      | Database                           |
| Mongoose           | MongoDB object modeling            |
| JWT                | Authentication tokens              |
| bcrypt             | Password hashing                   |
| Cookie Parser      | Reading authentication cookies     |
| CORS               | Cross-origin request configuration |
| Helmet             | HTTP security headers              |
| Express Rate Limit | Request rate limiting              |
| Multer             | File upload handling               |
| Nodemailer         | Email notifications                |
| dotenv             | Environment variable management    |
| express-validator  | Request validation                 |

Use stable compatible package versions during implementation.

---

## 3. Backend Folder Structure

The backend will follow a modular structure.

```text
backend/
│
├── config/
│   ├── db.js
│   ├── mail.js
│   └── environment.js
│
├── controllers/
│   ├── authController.js
│   ├── userController.js
│   ├── donorController.js
│   ├── recipientController.js
│   ├── verificationController.js
│   ├── donationController.js
│   ├── categoryController.js
│   ├── notificationController.js
│   ├── complaintController.js
│   ├── feedbackController.js
│   └── adminController.js
│
├── models/
│   ├── User.js
│   ├── Donation.js
│   ├── Category.js
│   ├── Subcategory.js
│   ├── Notification.js
│   ├── Complaint.js
│   └── Feedback.js
│
├── routes/
│   ├── authRoutes.js
│   ├── userRoutes.js
│   ├── donorRoutes.js
│   ├── recipientRoutes.js
│   ├── verificationRoutes.js
│   ├── donationRoutes.js
│   ├── categoryRoutes.js
│   ├── notificationRoutes.js
│   ├── complaintRoutes.js
│   ├── feedbackRoutes.js
│   └── adminRoutes.js
│
├── middleware/
│   ├── authMiddleware.js
│   ├── roleMiddleware.js
│   ├── validationMiddleware.js
│   ├── uploadMiddleware.js
│   ├── errorMiddleware.js
│   └── rateLimitMiddleware.js
│
├── services/
│   ├── authService.js
│   ├── donationService.js
│   ├── verificationService.js
│   ├── notificationService.js
│   ├── emailService.js
│   ├── complaintService.js
│   └── feedbackService.js
│
├── validators/
│   ├── authValidator.js
│   ├── userValidator.js
│   ├── donationValidator.js
│   ├── verificationValidator.js
│   ├── complaintValidator.js
│   └── feedbackValidator.js
│
├── utils/
│   ├── generateToken.js
│   ├── sendResponse.js
│   ├── asyncHandler.js
│   └── fileHelper.js
│
├── uploads/
│
├── app.js
├── server.js
├── package.json
└── .env
```

The structure is a recommended organization. Files can be adjusted during implementation if required, without changing the defined functionality.

### Folder Responsibilities


| Folder        | Responsibility                                                |
| --------------- | --------------------------------------------------------------- |
| `config`      | Database, email, and environment configuration                |
| `controllers` | Handle HTTP requests and responses                            |
| `models`      | Define Mongoose schemas                                       |
| `routes`      | Define REST API endpoints                                     |
| `middleware`  | Authentication, authorization, validation, and error handling |
| `services`    | Reusable application and business logic                       |
| `validators`  | Validate request data                                         |
| `utils`       | Shared helper functions                                       |
| `uploads`     | Local uploaded files, if local storage is selected            |

---

## 4. Backend Request Flow

Every API request will follow a consistent processing flow.

```text
Frontend Request
       |
       v
Express Application
       |
       v
Route Matching
       |
       v
Authentication Middleware
       |
       v
Role Authorization
       |
       v
Request Validation
       |
       v
Controller
       |
       v
Service / Business Logic
       |
       v
Mongoose Model
       |
       v
MongoDB Atlas
       |
       v
API Response
       |
       v
Frontend
```

Not every route requires all middleware. Public routes, authenticated routes, and Admin-only routes will use the appropriate middleware.

---

## 5. Authentication Architecture

Authentication will use JSON Web Tokens (JWT).

The backend will authenticate users and maintain their login session through a secure HTTP-only cookie.

### 5.1 Registration

Supported registration roles:

- Donor
- NGO
- Individual Beneficiary

Admin registration will not be available publicly.

**Registration workflow:**

1. User selects the appropriate registration type.
2. Frontend submits the registration details.
3. Backend validates the submitted information.
4. Password is hashed using bcrypt.
5. User account is created in MongoDB.
6. NGO and beneficiary accounts receive `pending` verification status.
7. Donor account receives active account status.
8. Registration confirmation is returned.
9. Relevant in-app and email notifications are generated according to the notification rules.

NGO and beneficiary accounts cannot receive donation requests until Admin approves their verification.

### 5.2 Login

**Login workflow:**

1. User submits email and password.
2. Backend finds the account using normalized email.
3. Password is compared with the stored hash.
4. Account status is checked.
5. A signed JWT is generated.
6. JWT is set in a secure HTTP-only cookie.
7. User role and permitted account information are returned.

Suspended accounts must not be allowed to access protected functionality.

### 5.3 Authentication Middleware

The authentication middleware will:

- Read the JWT from the configured authentication cookie.
- Verify the token signature and expiry.
- Identify the authenticated user.
- Confirm that the user account is still active.
- Attach the authenticated user information to the request.
- Reject unauthenticated or invalid requests.

The frontend must not be treated as the authority for authentication or permissions.

### 5.4 Logout

- Clear the authentication cookie.
- Invalidate the current login session according to the implemented token/session strategy.
- Return a successful logout response.

### 5.5 Password Security

- Hash passwords using bcrypt.
- Never return password hashes in API responses.
- Never log passwords or authentication tokens.
- Use secure password reset and change flows if included in the approved authentication requirements.
- Protect password-related endpoints against abuse.

---

## 6. Role-Based Authorization

The backend will enforce permissions based on the authenticated user's role.

### Supported Roles


| Role        | Access                                               |
| ------------- | ------------------------------------------------------ |
| Donor       | Donor dashboard and donation-related functionality   |
| NGO         | NGO dashboard and assigned donation requests         |
| Beneficiary | Beneficiary dashboard and assigned donation requests |
| Admin       | Administrative management and verification           |

### Role Middleware

A reusable role middleware will restrict routes to permitted roles.

Example:

```javascript
const allowRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "Access denied"
      });
    }

    next();
  };
};
```

This is an illustrative implementation. Actual middleware must also work with the project's authentication and error-handling structure.

### Permission Rules

**Donor**

- Manage own profile and saved addresses.
- Create donation requests.
- View own donation history and progress.
- View relevant notifications.
- Manage optional recurring reminders.
- Submit feedback after distribution.
- Submit and view own complaints.

**NGO**

- Manage own NGO profile.
- View verification status.
- View donation requests assigned to the NGO.
- Accept assigned pending requests.
- Coordinate and reschedule pickup.
- Update collection and distribution progress.
- View own notifications and complaints.

**Individual Beneficiary**

- Manage own beneficiary profile.
- View verification status.
- View donation requests assigned to the beneficiary.
- Accept assigned pending requests.
- Coordinate and reschedule pickup.
- Update collection and distribution progress.
- View own notifications and complaints.

**Admin**

- Manage users.
- Review NGO and beneficiary verification submissions.
- Approve, reject, or suspend recipient accounts.
- Manage donation categories and subcategories.
- Monitor donation requests and progress.
- Manage complaints.
- View feedback and reports.
- Manage permitted administrative records.

All ownership and role checks must be performed on the backend, even when the frontend hides unauthorized actions.

---

## 7. REST API Architecture

All backend APIs will use the common prefix:

```text
/api
```

API responses will use JSON.

### Standard Response Format

**Success response:**

```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": {}
}
```

**Error response:**

```json
{
  "success": false,
  "message": "An error occurred"
}
```

List endpoints may also return pagination information.

---

## 8. Authentication APIs

**Base route:** `/api/auth`


| Method | Endpoint                | Purpose                        | Access        |
| -------- | ------------------------- | -------------------------------- | --------------- |
| POST   | `/register/donor`       | Register donor                 | Public        |
| POST   | `/register/ngo`         | Register NGO                   | Public        |
| POST   | `/register/beneficiary` | Register beneficiary           | Public        |
| POST   | `/login`                | Login user                     | Public        |
| POST   | `/logout`               | Logout user                    | Authenticated |
| GET    | `/me`                   | Get current authenticated user | Authenticated |

Registration and login endpoints must validate all incoming data and return only permitted user information.

---

## 9. User and Profile APIs

**Base route:** `/api/users`


| Method | Endpoint                | Purpose                           | Access        |
| -------- | ------------------------- | ----------------------------------- | --------------- |
| GET    | `/profile`              | Get own profile                   | Authenticated |
| PUT    | `/profile`              | Update permitted profile fields   | Authenticated |
| PUT    | `/password`             | Change password                   | Authenticated |
| GET    | `/addresses`            | Get donor's saved addresses       | Donor         |
| POST   | `/addresses`            | Add saved address                 | Donor         |
| PUT    | `/addresses/:addressId` | Update saved address              | Donor         |
| DELETE | `/addresses/:addressId` | Delete saved address              | Donor         |
| PUT    | `/reminders`            | Update optional reminder settings | Donor         |

Profile endpoints must update only fields permitted for the authenticated role.

A donor's saved address can be changed or deleted without changing the pickup address snapshot of an existing donation.

---

## 10. Verification APIs

**Base route:** `/api/verifications`


| Method | Endpoint                         | Purpose                                | Access            |
| -------- | ---------------------------------- | ---------------------------------------- | ------------------- |
| GET    | `/status`                        | Get own verification status            | NGO / Beneficiary |
| POST   | `/documents`                     | Submit verification documents          | NGO / Beneficiary |
| GET    | `/ngos`                          | List NGO verification requests         | Admin             |
| GET    | `/beneficiaries`                 | List beneficiary verification requests | Admin             |
| GET    | `/ngos/:userId`                  | View NGO verification details          | Admin             |
| GET    | `/beneficiaries/:userId`         | View beneficiary verification details  | Admin             |
| PATCH  | `/ngos/:userId/approve`          | Approve NGO                            | Admin             |
| PATCH  | `/ngos/:userId/reject`           | Reject NGO                             | Admin             |
| PATCH  | `/beneficiaries/:userId/approve` | Approve beneficiary                    | Admin             |
| PATCH  | `/beneficiaries/:userId/reject`  | Reject beneficiary                     | Admin             |
| PATCH  | `/ngos/:userId/suspend`          | Suspend NGO account                    | Admin             |
| PATCH  | `/beneficiaries/:userId/suspend` | Suspend beneficiary account            | Admin             |

### Verification Rules

- Only Admin can make verification decisions.
- Rejection must record a reason.
- Review actions must record the Admin and timestamp.
- Only authorized users can access submitted verification documents.
- Suspended recipients cannot receive new donation requests.
- Verification approval and account suspension must be handled as separate concepts.

---

## 11. Donation APIs

**Base route:** `/api/donations`


| Method | Endpoint                       | Purpose                            | Access                               |
| -------- | -------------------------------- | ------------------------------------ | -------------------------------------- |
| POST   | `/`                            | Create donation request            | Donor                                |
| GET    | `/my-donations`                | Get donor's donations              | Donor                                |
| GET    | `/recipient-requests`          | Get requests assigned to recipient | NGO / Beneficiary                    |
| GET    | `/:donationId`                 | Get permitted donation details     | Authorized owner / recipient / Admin |
| PATCH  | `/:donationId/accept`          | Accept donation request            | Selected recipient                   |
| PATCH  | `/:donationId/pickup-schedule` | Confirm or reschedule pickup       | Donor / Selected recipient           |
| PATCH  | `/:donationId/collected`       | Mark donation collected            | Selected recipient                   |
| PATCH  | `/:donationId/distributed`     | Mark donation distributed          | Selected recipient                   |
| GET    | `/admin/all`                   | Get all donation records           | Admin                                |

### Donation Creation Workflow

1. Donor selects one approved recipient.
2. Donor adds one or more donation items.
3. Donor selects a pickup address.
4. Donor enters a preferred pickup date and time slot.
5. Backend validates the donor, recipient, items, and address.
6. Donation record is created.
7. `requestStatus` is set to `pending`.
8. `currentProgress` is set to `donation_created`.
9. The selected recipient receives an in-app and email notification.

### Recipient Acceptance Workflow

1. Recipient opens the assigned request.
2. Backend verifies recipient ownership.
3. Backend verifies that the request is still pending.
4. Recipient accepts the request.
5. `requestStatus` changes to `accepted`.
6. `currentProgress` changes to `request_accepted`.
7. Donation history is updated.
8. Donor receives a notification.

A recipient cannot accept another recipient's request or accept an already accepted request.

### Pickup Scheduling Workflow

1. After acceptance, donor and recipient coordinate pickup.
2. Either party can submit a proposed schedule update.
3. The other party can coordinate an alternative schedule.
4. Once agreed, the confirmed pickup schedule is saved.
5. `currentProgress` changes to `pickup_scheduled`.
6. Relevant users receive a notification.

Rescheduling must preserve the previous schedule history.

### Collection Workflow

1. Selected recipient collects the items.
2. Recipient marks the donation as collected.
3. Backend verifies the current progress.
4. `currentProgress` changes to `collected`.
5. Status history is updated.
6. Donor receives a notification.

### Distribution Workflow

1. Recipient distributes the donated items.
2. Recipient marks the donation as distributed.
3. Backend verifies that the previous progress is `collected`.
4. `currentProgress` changes to `distributed`.
5. Status history is updated.
6. Donor receives a notification.
7. Donor becomes eligible to submit feedback.

### Donation Restrictions

- No donor edit or cancellation endpoint.
- No recipient rejection endpoint.
- No automatic closure of pending requests.
- No multiple-recipient allocation.
- No payment or money collection endpoints.

---

## 12. Category and Subcategory APIs

**Base route:** `/api/categories`


| Method | Endpoint                               | Purpose                         | Access                 |
| -------- | ---------------------------------------- | --------------------------------- | ------------------------ |
| GET    | `/`                                    | Get active categories           | Public / Authenticated |
| GET    | `/:categoryId/subcategories`           | Get active subcategories        | Public / Authenticated |
| POST   | `/`                                    | Create category                 | Admin                  |
| PUT    | `/:categoryId`                         | Update category                 | Admin                  |
| PATCH  | `/:categoryId/status`                  | Activate/deactivate category    | Admin                  |
| POST   | `/subcategories`                       | Create subcategory              | Admin                  |
| PUT    | `/subcategories/:subcategoryId`        | Update subcategory              | Admin                  |
| PATCH  | `/subcategories/:subcategoryId/status` | Activate/deactivate subcategory | Admin                  |

Inactive categories and subcategories must not be available for new donation submissions.

Historical donation records must retain their stored category and subcategory snapshots.

---

## 13. Notification APIs

**Base route:** `/api/notifications`


| Method | Endpoint                | Purpose                            | Access             |
| -------- | ------------------------- | ------------------------------------ | -------------------- |
| GET    | `/`                     | Get own notifications              | Authenticated      |
| PATCH  | `/:notificationId/read` | Mark notification as read          | Notification owner |
| PATCH  | `/read-all`             | Mark all own notifications as read | Authenticated      |
| GET    | `/unread-count`         | Get unread notification count      | Authenticated      |

### Notification Processing

The notification service will:

- Create in-app notification records.
- Send corresponding emails for relevant events.
- Store email delivery outcome where applicable.
- Prevent notifications from exposing private information.
- Ensure notifications are sent to the correct users.

Email delivery failure must not silently undo a successfully completed donation operation. Failed delivery should be handled separately and logged safely.

---

## 14. Complaint APIs

**Base route:** `/api/complaints`


| Method | Endpoint               | Purpose                 | Access                    |
| -------- | ------------------------ | ------------------------- | --------------------------- |
| POST   | `/`                    | Submit complaint        | Donor / NGO / Beneficiary |
| GET    | `/my-complaints`       | Get own complaints      | Authenticated             |
| GET    | `/admin/all`           | Get all complaints      | Admin                     |
| GET    | `/:complaintId`        | Get complaint details   | Owner / Admin             |
| PATCH  | `/:complaintId/status` | Update complaint status | Admin                     |

### Complaint Workflow

1. User submits complaint details.
2. Optional attachment is uploaded.
3. Backend validates the complaint.
4. Complaint is stored with `pending` status.
5. Admin reviews the complaint.
6. Admin changes status to `in_progress` when work begins.
7. Admin marks it `resolved` after resolution.
8. The submitting user receives relevant notifications.

Only Admin can update complaint resolution status.

---

## 15. Feedback APIs

**Base route:** `/api/feedback`


| Method | Endpoint       | Purpose                  | Access |
| -------- | ---------------- | -------------------------- | -------- |
| POST   | `/`            | Submit donation feedback | Donor  |
| GET    | `/my-feedback` | Get own feedback         | Donor  |
| GET    | `/admin/all`   | View feedback records    | Admin  |

### Feedback Workflow

1. Donor opens a distributed donation.
2. Donor submits a rating from 1 to 5.
3. Backend checks donation ownership.
4. Backend verifies `currentProgress` is `distributed`.
5. Backend prevents duplicate feedback.
6. Feedback is stored.
7. Admin can view feedback and rating summaries.

---

## 16. Admin APIs

**Base route:** `/api/admin`


| Method | Endpoint                | Purpose                               | Access |
| -------- | ------------------------- | --------------------------------------- | -------- |
| GET    | `/dashboard`            | Dashboard statistics                  | Admin  |
| GET    | `/users`                | List users                            | Admin  |
| GET    | `/users/:userId`        | View user details                     | Admin  |
| PATCH  | `/users/:userId/status` | Suspend/reactivate permitted accounts | Admin  |
| GET    | `/donations`            | Monitor all donations                 | Admin  |
| GET    | `/reports`              | Get platform reports                  | Admin  |
| GET    | `/profile`              | Get Admin profile                     | Admin  |
| PUT    | `/profile`              | Update permitted Admin profile fields | Admin  |

Verification-specific operations are handled through the verification APIs.

Category, complaint, and feedback management use their respective routes.

Admin must not impersonate users or access information beyond the permissions required for platform administration.

---

## 17. Email Notification Architecture

**Email service:** Nodemailer

Email notifications will be sent for relevant platform events.

### Main Email Events


| Event                        | Recipient                    |
| ------------------------------ | ------------------------------ |
| Registration confirmation    | Registering user             |
| Verification decision        | NGO / Beneficiary            |
| New donation request         | Selected recipient           |
| Donation request accepted    | Donor                        |
| Pickup schedule confirmation | Donor and selected recipient |
| Pickup rescheduling          | Donor and selected recipient |
| Donation collected           | Donor                        |
| Donation distributed         | Donor                        |
| Pending request reminder     | Selected recipient           |
| Complaint status update      | Complaint submitter          |
| Optional recurring reminder  | Donor                        |

### Email Rules

- Use configured SMTP credentials stored in environment variables.
- Do not hardcode email credentials.
- Use reusable email templates.
- Handle email errors without exposing sensitive server details.
- Do not include private verification documents in email attachments.
- Essential transaction emails cannot be disabled through optional reminder settings.

The exact SMTP provider will be selected during integration setup.

---

## 18. File Upload Architecture

Multer will handle incoming file uploads.

Supported upload categories:

- Profile images.
- NGO verification documents.
- Individual beneficiary verification documents.
- Optional donation item photos.
- Optional complaint attachments.

### Upload Validation

- Validate file type and size on the backend.
- Generate safe storage names.
- Do not trust the original file extension alone.
- Prevent executable files from being uploaded.
- Restrict access to private verification documents.
- Store only file metadata and storage references in MongoDB.
- Return controlled file access responses.

The actual storage provider and deployment configuration will be defined in the integration architecture.

---

## 19. Pending Request Reminder Logic

A pending donation request must receive only one reminder after 24 hours.

### Processing Rules

1. Identify donation requests whose `requestStatus` is `pending`.
2. Check whether at least 24 hours have passed since creation.
3. Check whether `reminderSentAt` is empty.
4. Confirm that the request is still pending.
5. Create an in-app notification and send the reminder email.
6. Record the reminder timestamp.
7. Do not send another reminder for the same donation.

If the request is accepted before the reminder is processed, the reminder must not be sent.

The reminder mechanism will run through a scheduled backend task. Its scheduling and deployment configuration will be finalized in the deployment plan.

A reminder does not change the request status.

---

## 20. Error Handling Architecture

A centralized error-handling middleware will manage backend errors.

### Common HTTP Status Codes


| Status Code | Meaning                            |
| ------------- | ------------------------------------ |
| 200         | Successful request                 |
| 201         | Resource created                   |
| 400         | Invalid request data               |
| 401         | Authentication required or invalid |
| 403         | Access denied                      |
| 404         | Resource not found                 |
| 409         | Conflict or duplicate operation    |
| 422         | Validation error                   |
| 429         | Too many requests                  |
| 500         | Internal server error              |

### Error Handling Rules

- Return meaningful user-facing error messages.
- Do not expose stack traces in production.
- Log server-side errors securely.
- Handle MongoDB connection errors.
- Handle invalid ObjectIds.
- Handle duplicate email and duplicate feedback errors.
- Handle expired or invalid authentication tokens.
- Handle file upload validation errors.
- Prevent sensitive data from appearing in error responses.

---

## 21. Backend Security Measures

The backend must implement the following security controls:

### Authentication Security

- Password hashing using bcrypt.
- Signed JWT authentication.
- Secure HTTP-only authentication cookies.
- Token expiry and validation.
- Secure logout behaviour.
- Protection against brute-force login attempts.

### API Security

- Role-based authorization.
- Ownership checks for user-owned records.
- Request validation.
- Rate limiting for sensitive endpoints.
- Helmet security headers.
- Correct CORS configuration.
- Safe handling of user-provided input.
- Protection against unauthorized file access.

### Database Security

- Environment-based database credentials.
- Restricted MongoDB Atlas network access.
- Least-privilege database access where practical.
- No database credentials in source control.
- No sensitive information in application logs.

### Cookie and CSRF Security

- Configure cookie `httpOnly`, `secure`, and `sameSite` attributes appropriately for deployment.
- Use CSRF protection for state-changing requests when authentication relies on cookies.
- Configure allowed frontend origins explicitly.
- Never use wildcard credentialed CORS in production.

---

## 22. Environment Variables

The backend will use environment variables for configuration.

Example `.env` structure:

```env
PORT=5000
NODE_ENV=development

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_secure_jwt_secret
JWT_EXPIRES_IN=1d

FRONTEND_URL=http://localhost:5173

EMAIL_HOST=your_smtp_host
EMAIL_PORT=587
EMAIL_USER=your_email
EMAIL_PASSWORD=your_email_password
EMAIL_FROM=your_sender_email

UPLOAD_STORAGE_PATH=your_upload_directory

COOKIE_SECURE=false
```

These are configuration placeholders. Actual values must be provided through the local environment or deployment environment.

Production settings must use HTTPS, secure cookies, strong secrets, and the correct frontend origin.

The `.env` file must be included in `.gitignore`. A separate `.env.example` file may be committed with placeholder values.

---

## 23. API Performance and Reliability

The backend must support the project's non-functional requirements.

- Use pagination for large lists.
- Apply database indexes to frequently queried fields.
- Avoid unnecessary database queries.
- Use selective field projection.
- Keep API responses lightweight.
- Validate requests before performing database writes.
- Handle email delivery independently of core database operations.
- Use atomic database operations for state transitions.
- Use MongoDB transactions where multiple related writes require all-or-nothing consistency and the deployment supports them.
- Ensure status changes are reflected promptly in subsequent API responses.

The platform should be designed to make status updates visible to users within the SRS target of 3 seconds under normal operating conditions. This must be verified through testing rather than assumed.

---

## 24. Backend Testing Requirements

Backend functionality will be tested through API and integration tests.

### Authentication Testing

- Donor registration.
- NGO registration.
- Beneficiary registration.
- Login with valid credentials.
- Login with invalid credentials.
- Duplicate email registration.
- Logout.
- Suspended account access.
- Protected route access.

### Verification Testing

- NGO document submission.
- Beneficiary document submission.
- Admin approval.
- Admin rejection.
- Admin suspension.
- Unauthorized verification access.
- Access to private verification documents.

### Donation Testing

- Create donation with valid data.
- Reject invalid donation data.
- Prevent unapproved recipients from receiving requests.
- Prevent selecting multiple recipients.
- Recipient accepts assigned request.
- Prevent another recipient from accepting the request.
- Confirm pickup schedule.
- Reschedule pickup.
- Mark donation collected.
- Mark donation distributed.
- Prevent invalid progress transitions.
- Verify one-time 24-hour reminder behaviour.
- Verify donor cannot edit or cancel submitted donations.

### Other Module Testing

- Category and subcategory management.
- In-app notifications.
- Email notification triggers.
- Complaint submission and resolution.
- Feedback submission.
- Duplicate feedback prevention.
- Role-based access restrictions.
- File upload validation.
- Pagination and filtering.
- Error response consistency.

---

## 25. Phase 1 Backend Scope

Only backend functionality required by the approved Phase 1 SRS will be implemented.

### Included

- Authentication and role-based access.
- Donor, NGO, beneficiary, and Admin management.
- Recipient verification.
- Donation request management.
- Donation items and categories.
- Pickup coordination and rescheduling.
- Collection and distribution tracking.
- In-app and email notifications.
- One-time pending request reminder.
- Optional recurring donation reminders.
- Complaints and feedback.
- Admin monitoring and reports.
- Secure file handling.

### Excluded

- Payment gateway integration.
- Fundraising and crowdfunding APIs.
- Money collection or transfer functionality.
- Courier or pickup-agent APIs.
- Third-party verification services.
- Automatic recipient matching.
- Rewards and points APIs.
- WhatsApp, SMS, and push notifications.
- AI-based donation recommendations.
- Automatic donation creation for recurring reminders.
- Advanced logistics optimization.

---

## 26. Final Backend Architecture Summary


| Area                   | Decision                                     |
| ------------------------ | ---------------------------------------------- |
| Runtime                | Node.js                                      |
| Framework              | Express.js                                   |
| Database               | MongoDB Atlas                                |
| ODM                    | Mongoose                                     |
| API Style              | REST API                                     |
| Authentication         | JWT + HTTP-only cookie                       |
| Password Security      | bcrypt                                       |
| Authorization          | Role-based middleware                        |
| Validation             | express-validator + Mongoose                 |
| File Upload            | Multer                                       |
| Email                  | Nodemailer                                   |
| Security               | Helmet, CORS, rate limiting, CSRF protection |
| Error Handling         | Centralized middleware                       |
| Architecture           | Modular backend                              |
| Deployment             | AWS EC2                                      |
| Initial Operating City | Nagpur, Maharashtra                          |

**Conclusion:** The backend architecture provides a modular and secure foundation for Daan Manch. It separates authentication, authorization, business logic, database operations, and notifications while ensuring that all core workflows follow the finalized Phase 1 requirements.
