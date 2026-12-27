
# Daan Manch — Security & Testing Plan

**Project:** Daan Manch – Donation & Reuse Platform for Clothes and Household Items
**Document:** Security & Testing Plan
**Technology Stack:** MERN (MongoDB, Express.js, React.js, Node.js)
**Frontend:** React.js + Vite, Bootstrap 5
**Backend:** Node.js + Express.js
**Database:** MongoDB Atlas
**API Style:** REST API
**Phase:** Phase 1

---

# 1. Purpose

This document defines the security measures, testing approach, test cases, and release acceptance criteria for Daan Manch.

The purpose is to ensure that:

- User accounts and personal information remain secure.
- Donors, NGOs, Individual Beneficiaries, and Admin users can access only authorized features and data.
- Donation workflows follow the defined business rules.
- Verification documents remain private.
- APIs validate incoming data and handle errors safely.
- The application works correctly across supported devices and browsers.
- The application meets the functional and non-functional requirements defined in the SRS.

Security and testing will be performed throughout development, not only before deployment.

# 2. Security Objectives

The application will follow these security objectives:

1. **Confidentiality:** Protect personal information, addresses, identity documents, and organization documents from unauthorized access.
2. **Integrity:** Prevent unauthorized modification of user records, donation details, verification statuses, and other important data.
3. **Availability:** Keep the platform accessible and handle application or service failures gracefully.
4. **Authentication:** Ensure users are properly authenticated before accessing protected features.
5. **Authorization:** Enforce role-based permissions on both frontend and backend.
6. **Data Validation:** Validate all user input before processing or storing it.
7. **Privacy:** Collect and display only the information required for platform operations.

# 3. Security Architecture

## 3.1 Authentication Security

Authentication will be implemented using JWT-based authentication.

Security measures:

- Passwords must be hashed using bcrypt before storing them in MongoDB.
- Plain-text passwords must never be stored.
- JWT tokens must be stored in secure, HTTP-only cookies.
- Tokens must not be stored in browser localStorage or sessionStorage.
- Protected APIs must verify the authentication token.
- Invalid, expired, or missing tokens must not grant access.
- Logout must invalidate the user's active authentication session using the implemented token/session strategy.
- Login attempts must be rate-limited to reduce brute-force attempts.
- Passwords must follow reasonable minimum-strength validation rules.

## 3.2 Cookie Security

Authentication cookies must use appropriate security settings:

- `httpOnly: true`
- `secure: true` in production over HTTPS
- Appropriate `sameSite` configuration based on the frontend and backend deployment arrangement.
- A suitable expiration period.
- Cookies must be cleared during logout.

For cookie-based authentication, state-changing requests must have CSRF protection.

## 3.3 Role-Based Access Control

Daan Manch has four roles:

- Donor
- NGO
- Individual Beneficiary
- Admin

Backend middleware must verify the authenticated user's role before allowing access to protected operations.

Frontend route protection improves navigation and user experience, but it must never be treated as the only security layer.

The backend remains the final authority for access control.

## 3.4 Record Ownership and Data Access

Users must access only records they are authorized to view or modify.

Examples:

- Donors can view their own donations and donation history.
- NGOs can view donation requests assigned to their organization.
- Individual Beneficiaries can view requests assigned to their account.
- Admin can access authorized management and monitoring records.
- A user must not access another user's private profile or verification documents by changing an ID in the URL or API request.

Every protected API must verify both role permissions and record ownership wherever applicable.

# 4. Personal Data and Document Privacy

## 4.1 Personal Information

The platform must protect:

- Names and contact details.
- Email addresses and phone numbers.
- Pickup addresses.
- Organization information.
- Beneficiary information.
- Account and donation history.

Personal information must be displayed only when required for the relevant platform workflow.

## 4.2 Identity Document Protection

The platform will collect only the verification information defined in the project requirements.

**NGO verification documents:**

- Organization Registration Certificate.
- Organization PAN.
- Organization Address Proof.
- Authorized Representative Government ID.
- Authorization Letter.

**Individual Beneficiary verification documents:**

- One Government Identity Proof.
- One Current Address Proof.

Accepted identity documents may include Voter ID, Passport, Driving Licence, or masked Aadhaar.

Security rules:

- Full Aadhaar numbers must not be collected or stored.
- Only the minimum information required for verification should be retained.
- Verification documents must be stored in private storage.
- Documents must not be accessible through public URLs.
- Only the document owner and authorized Admin users may access the relevant verification documents.
- Document access must be checked on the backend.
- Documents must not be included in public API responses.
- Rejected or unnecessary documents must be handled according to the platform's data-retention policy.

## 4.3 Profile and Donation Data

- Users must not be able to modify another user's profile.
- Donors must not be able to edit or cancel submitted donations.
- Recipients must not be able to access donations assigned to other recipients.
- Private user information must not be exposed in public pages or responses.

# 5. File Upload Security

Daan Manch supports optional item photos, profile images, verification documents, and complaint attachments.

File upload security measures:

1. Validate file extensions and actual MIME types.
2. Allow only supported image and document formats required by the application.
3. Apply suitable file-size limits.
4. Generate safe, unique server-side filenames.
5. Do not trust filenames supplied by users.
6. Prevent executable files and unsupported file types from being uploaded.
7. Store private verification documents outside publicly accessible static folders.
8. Restrict access to private documents through authorized backend routes.
9. Validate file ownership before allowing access or deletion.
10. Handle failed uploads without creating incomplete or misleading database records.

Multer will be used for handling uploads, with server-side validation and storage restrictions.

# 6. API and Backend Security

## 6.1 Input Validation

All incoming API data must be validated on the backend.

Validation must cover:

- Required fields.
- Data types and formats.
- Email and phone number formats.
- Password requirements.
- MongoDB ObjectId formats.
- Donation item details.
- Pickup address and schedule.
- Complaint and feedback fields.
- Uploaded file types and sizes.

Invalid requests must be rejected with appropriate HTTP status codes and clear error messages.

## 6.2 MongoDB Injection Protection

- Use Mongoose models and schema validation.
- Never directly trust user-provided MongoDB query objects.
- Do not pass unrestricted request objects into database queries.
- Validate IDs and filter values before database operations.
- Use safe query construction.

## 6.3 Cross-Site Scripting (XSS)

- Avoid rendering untrusted user input as raw HTML.
- Use React's normal text rendering wherever possible.
- Validate and sanitize user-generated content where required.
- Do not store or execute user-provided scripts.
- Avoid unsafe HTML rendering unless strictly necessary and securely sanitized.

## 6.4 Cross-Site Request Forgery (CSRF)

Since authentication uses cookies:

- Protect state-changing requests with CSRF validation.
- Verify the CSRF token on applicable POST, PATCH, and DELETE requests.
- Use suitable cookie settings.
- Reject invalid or missing CSRF tokens where required.

## 6.5 CORS Security

- Configure CORS to allow only the deployed frontend origin in production.
- Enable credentials only for trusted origins.
- Do not use unrestricted wildcard origins with credential-based authentication.
- Keep development and production origin settings separate.

## 6.6 Rate Limiting

Apply rate limits to sensitive endpoints, particularly:

- Login.
- Registration.
- Password-related operations, if implemented.
- Verification-related submissions.
- Complaint submissions.
- Other endpoints vulnerable to repeated automated requests.

Rate limits must prevent abuse without unnecessarily blocking normal users.

## 6.7 Security Headers

Use Helmet to configure appropriate HTTP security headers.

The production application must run over HTTPS.

## 6.8 Environment Variables and Secrets

Sensitive configuration must be stored in environment variables.

Examples:

- `MONGODB_URI`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `FRONTEND_URL`
- SMTP credentials.
- Upload storage configuration.
- Cookie security settings.

Rules:

- Never commit `.env` files to GitHub.
- Keep production credentials separate from development credentials.
- Do not expose secrets in frontend environment variables.
- Do not print passwords, tokens, database credentials, or private document contents in logs.

# 7. Business Rule and Data Integrity Security

The backend must enforce the following rules to prevent invalid or unauthorized operations.


| Business Rule                          | Required Validation                                                             |
| ---------------------------------------- | --------------------------------------------------------------------------------- |
| One donation has exactly one recipient | A donation must reference one NGO or one Individual Beneficiary, not both.      |
| Recipient eligibility                  | Only approved and active recipient accounts can receive donation requests.      |
| Donor donation modification            | Donors cannot edit or cancel submitted donations.                               |
| Recipient request response             | Recipients can accept requests but cannot reject them.                          |
| Pending request                        | A request remains Pending until accepted.                                       |
| Pending reminder                       | Only one reminder is sent after 24 hours if the request remains pending.        |
| Pickup scheduling                      | Donor and recipient can reschedule pickup according to the defined workflow.    |
| Collection update                      | Only the assigned recipient can update collection status.                       |
| Distribution update                    | Only the assigned recipient can mark the donation as Distributed.               |
| Feedback eligibility                   | Only the donor of a Distributed donation can submit feedback.                   |
| Feedback uniqueness                    | Only one feedback entry is allowed per donation.                                |
| Complaint access                       | Users can access their own complaints; Admin can manage all complaints.         |
| Verification                           | Only authorized Admin users can approve, reject, or suspend recipient accounts. |

## 7.1 Donation Status Validation

The application must keep request status separate from donation progress.

**Request statuses:**

- Pending
- Accepted

**Donation progress milestones:**

- Donation Created
- Request Accepted
- Pickup Scheduled
- Collected
- Distributed

The backend must prevent invalid status changes and updates by unauthorized users.

## 7.2 Duplicate Request and Action Protection

- Prevent duplicate feedback for the same donation.
- Prevent repeated acceptance of an already accepted request.
- Prevent duplicate reminder notifications.
- Validate the current database state before processing status-changing operations.
- Use appropriate database constraints or conditional updates where required.

# 8. Error Handling and Logging

The application must use centralized error handling.

Security requirements:

- Do not expose stack traces or internal server details in production API responses.
- Return clear, user-friendly error messages.
- Use appropriate HTTP status codes.
- Log important application errors for debugging.
- Avoid logging passwords, JWT tokens, CSRF tokens, SMTP credentials, or private document contents.
- Handle database, email, and file-storage failures gracefully.
- Email delivery failure must not incorrectly mark a donation workflow as failed if the core database operation succeeded.

Suggested HTTP status codes:


| Code | Usage                              |
| ------ | ------------------------------------ |
| 200  | Successful request                 |
| 201  | Resource created                   |
| 400  | Invalid request data               |
| 401  | Authentication required or invalid |
| 403  | Authenticated but not authorized   |
| 404  | Resource not found                 |
| 409  | Conflict or duplicate operation    |
| 422  | Validation failure, where used     |
| 429  | Rate limit exceeded                |
| 500  | Internal server error              |

# 9. Database Security and Backup

MongoDB Atlas security measures:

- Use a dedicated database user with only the permissions required by the application.
- Keep database credentials private.
- Configure network access appropriately for the deployment environment.
- Use encrypted database connections.
- Do not expose database access directly to the frontend.
- Perform database operations through the backend.
- Maintain suitable backups of important application data.
- Verify that backups can be restored when required.

Backup frequency and retention must be selected according to the available MongoDB Atlas plan and project requirements.

# 10. Testing Strategy

Testing will be performed at different levels to identify functional errors, security issues, and usability problems.

## 10.1 Unit Testing

Test individual functions and modules independently.

Examples:

- Password hashing and comparison.
- Input validation functions.
- Role and permission checks.
- Donation status validation.
- Feedback eligibility validation.
- Reminder eligibility logic.
- File validation utilities.

## 10.2 Integration Testing

Test interactions between connected application modules.

Examples:

- Registration and database storage.
- Login and authentication middleware.
- Donation creation and recipient request visibility.
- Recipient acceptance and donation status updates.
- Pickup scheduling and notifications.
- Collection and distribution updates.
- Complaint submission and Admin management.
- Feedback submission and database storage.

## 10.3 API Testing

Test REST APIs using Postman or an equivalent API testing tool.

Verify:

- Correct HTTP methods and endpoints.
- Request validation.
- Response structure.
- Authentication requirements.
- Role-based authorization.
- Record ownership.
- Error responses.
- Database updates.

## 10.4 Frontend Testing

Verify:

- Forms and validation messages.
- Login and registration flows.
- Protected routes.
- Role-based navigation.
- Dashboard data.
- Loading and error states.
- Empty states.
- Notifications.
- Responsive layouts.
- Correct display of donation progress.

## 10.5 Security Testing

Test common application security risks:

- Unauthorized API access.
- Access to another user's records.
- Invalid or expired JWT tokens.
- CSRF validation failures.
- Injection attempts.
- XSS input handling.
- Invalid file uploads.
- Oversized file uploads.
- Repeated login attempts.
- Exposure of private documents.
- Exposure of environment variables or sensitive information.

## 10.6 Compatibility and Responsive Testing

Test the application on:

- Google Chrome.
- Microsoft Edge.
- Mozilla Firefox, where available.

Verify layouts on:

- Desktop.
- Tablet.
- Mobile screens.

The website must remain usable on smaller screens without horizontal overflow or inaccessible controls.

# 11. Module-Wise Test Cases

## 11.1 Authentication and Registration


| Test ID | Test Scenario                                                       | Expected Result                                                         |
| --------- | --------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| AUTH-01 | Register a donor with valid details                                 | Donor account is created successfully.                                  |
| AUTH-02 | Register an NGO with valid details and documents                    | NGO registration is submitted with Pending verification status.         |
| AUTH-03 | Register an Individual Beneficiary with valid details and documents | Beneficiary registration is submitted with Pending verification status. |
| AUTH-04 | Register using an already registered email                          | Duplicate registration is rejected.                                     |
| AUTH-05 | Login using valid credentials                                       | User is authenticated and redirected according to role.                 |
| AUTH-06 | Login using incorrect credentials                                   | Login is rejected with a safe error message.                            |
| AUTH-07 | Access a protected API without authentication                       | Request is rejected.                                                    |
| AUTH-08 | Access a protected API using an expired or invalid token            | Request is rejected.                                                    |
| AUTH-09 | Logout                                                              | Authentication cookie is cleared and protected access is denied.        |

## 11.2 Verification and User Management


| Test ID | Test Scenario                                                       | Expected Result                                            |
| --------- | --------------------------------------------------------------------- | ------------------------------------------------------------ |
| VER-01  | NGO submits all required verification documents                     | Documents are stored privately and status remains Pending. |
| VER-02  | Beneficiary submits valid identity and address documents            | Documents are stored privately and status remains Pending. |
| VER-03  | Admin approves an NGO                                               | NGO verification status becomes Approved.                  |
| VER-04  | Admin rejects a beneficiary                                         | Beneficiary verification status becomes Rejected.          |
| VER-05  | Unapproved recipient attempts to receive donation requests          | Access is denied.                                          |
| VER-06  | Donor attempts to open another user's private verification document | Access is denied.                                          |
| VER-07  | Non-Admin user attempts to approve a recipient                      | Operation is rejected.                                     |
| VER-08  | User submits a prohibited or oversized file                         | Upload is rejected.                                        |

## 11.3 Donation Management


| Test ID | Test Scenario                                                        | Expected Result                                              |
| --------- | ---------------------------------------------------------------------- | -------------------------------------------------------------- |
| DON-01  | Donor creates a donation with valid items and one approved recipient | Donation is created with Pending request status.             |
| DON-02  | Donor submits a donation without selecting a recipient               | Submission is rejected.                                      |
| DON-03  | Donor attempts to select multiple recipients for one donation        | Submission is rejected.                                      |
| DON-04  | Donor attempts to edit a submitted donation                          | Operation is denied.                                         |
| DON-05  | Donor attempts to cancel a submitted donation                        | Operation is denied.                                         |
| DON-06  | Assigned recipient accepts a pending request                         | Request status becomes Accepted.                             |
| DON-07  | Recipient attempts to reject a request                               | No Reject operation is available or accepted by the backend. |
| DON-08  | Unassigned recipient attempts to access a donation                   | Access is denied.                                            |
| DON-09  | Assigned recipient updates collection status                         | Donation progress becomes Collected.                         |
| DON-10  | Assigned recipient updates distribution status                       | Donation progress becomes Distributed.                       |
| DON-11  | Unauthorized user attempts to update donation progress               | Operation is rejected.                                       |
| DON-12  | Recipient attempts to accept an already accepted request             | Duplicate action is rejected.                                |

## 11.4 Pickup Scheduling and Reminders


| Test ID | Test Scenario                                              | Expected Result                                                 |
| --------- | ------------------------------------------------------------ | ----------------------------------------------------------------- |
| PICK-01 | Donor provides a valid preferred pickup schedule           | Schedule is saved with the donation.                            |
| PICK-02 | Recipient accepts and confirms a pickup schedule           | Confirmed pickup details are saved.                             |
| PICK-03 | Donor or recipient reschedules pickup                      | Updated schedule and relevant history are stored.               |
| PICK-04 | Pending request reaches the 24-hour reminder condition     | One reminder is generated and sent through configured channels. |
| PICK-05 | Reminder scheduler runs again for the same pending request | Duplicate reminder is not sent.                                 |
| PICK-06 | Recipient accepts a request before the reminder condition  | Pending reminder is not sent.                                   |

## 11.5 Notifications


| Test ID | Test Scenario                                | Expected Result                                                                 |
| --------- | ---------------------------------------------- | --------------------------------------------------------------------------------- |
| NOT-01  | Important donation event occurs              | Relevant in-app notification is created.                                        |
| NOT-02  | Email notification is triggered              | Email is sent when the configured SMTP service is available.                    |
| NOT-03  | SMTP service is unavailable                  | Core donation operation remains successful and email failure is handled safely. |
| NOT-04  | Donor disables optional recurring reminders  | Optional reminder notifications are disabled.                                   |
| NOT-05  | Essential donation notification is triggered | Essential notification remains enabled.                                         |

## 11.6 Feedback and Complaints


| Test ID | Test Scenario                                               | Expected Result                           |
| --------- | ------------------------------------------------------------- | ------------------------------------------- |
| FB-01   | Donor submits a 1–5 star rating for a Distributed donation | Feedback is saved successfully.           |
| FB-02   | Donor submits feedback for a Pending donation               | Submission is rejected.                   |
| FB-03   | Donor submits feedback for the same donation again          | Duplicate feedback is rejected.           |
| CMP-01  | Donor submits a complaint                                   | Complaint is created with Pending status. |
| CMP-02  | NGO submits a complaint                                     | Complaint is created with Pending status. |
| CMP-03  | Individual Beneficiary submits a complaint                  | Complaint is created with Pending status. |
| CMP-04  | Admin changes complaint status to In Progress               | Updated status is saved.                  |
| CMP-05  | Admin resolves a complaint                                  | Status becomes Resolved.                  |
| CMP-06  | User attempts to access another user's complaint            | Access is denied.                         |

## 11.7 Admin and Access Control


| Test ID | Test Scenario                                  | Expected Result                                                      |
| --------- | ------------------------------------------------ | ---------------------------------------------------------------------- |
| ADM-01  | Admin opens the Admin dashboard                | Authorized dashboard data is displayed.                              |
| ADM-02  | Donor attempts to access Admin routes          | Access is denied.                                                    |
| ADM-03  | NGO attempts to access Beneficiary-only routes | Access is denied.                                                    |
| ADM-04  | Beneficiary attempts to access NGO-only routes | Access is denied.                                                    |
| ADM-05  | Admin views donation records                   | Authorized donation monitoring data is displayed.                    |
| ADM-06  | Non-Admin user attempts to manage categories   | Operation is denied.                                                 |
| ADM-07  | User changes a record ID in an API request     | Backend ownership and permission checks prevent unauthorized access. |

## 11.8 General Security Tests


| Test ID | Test Scenario                                             | Expected Result                                    |
| --------- | ----------------------------------------------------------- | ---------------------------------------------------- |
| SEC-01  | Submit invalid or malformed input                         | Request is rejected safely.                        |
| SEC-02  | Submit MongoDB injection-style input                      | Input cannot alter or bypass database queries.     |
| SEC-03  | Submit script or HTML injection input                     | Script is not executed.                            |
| SEC-04  | Send a state-changing request without a valid CSRF token  | Request is rejected.                               |
| SEC-05  | Send requests from an untrusted origin                    | CORS policy blocks unauthorized browser access.    |
| SEC-06  | Exceed configured rate limits                             | Further requests are temporarily rejected.         |
| SEC-07  | Attempt to access a private document through a public URL | Document is not publicly accessible.               |
| SEC-08  | Inspect production error responses                        | Internal stack traces and secrets are not exposed. |
| SEC-09  | Inspect GitHub repository and frontend build for secrets  | Private credentials are not exposed.               |

# 12. Non-Functional Testing

## 12.1 Performance Testing

The application must be checked for:

- Reasonable page loading time.
- Efficient API responses.
- Efficient database queries.
- Responsive dashboard loading.
- Proper handling of file uploads.
- Smooth navigation between modules.

**SRS requirement:** Donation status updates must become visible to relevant users within 3 seconds under normal operating conditions.

This will be tested by updating a donation status and measuring how quickly the updated status becomes visible through the application's normal refresh or data-fetching mechanism.

## 12.2 Usability Testing

Verify that:

- Navigation is understandable.
- Forms clearly identify required fields.
- Validation messages explain what needs correction.
- Donation progress is easy to understand.
- Important actions provide confirmation or feedback.
- Users can use the application without technical knowledge.

## 12.3 Reliability Testing

Verify that:

- Database connection failures are handled gracefully.
- Failed email delivery does not corrupt donation records.
- Failed file uploads do not create invalid records.
- Invalid operations do not partially modify important data.
- The application can restart without losing data stored in persistent database and file storage.

# 13. Defect Classification

Issues found during testing will be classified by severity.


| Severity | Description                                                                 | Example                                                                          |
| ---------- | ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Critical | Major security breach, unauthorized access, or complete application failure | User can access private verification documents belonging to another user.        |
| High     | Important functionality or business rule is broken                          | Donor can cancel a submitted donation or an unapproved NGO can receive requests. |
| Medium   | A module works incorrectly but a workaround exists                          | Notification is delayed or a dashboard displays incorrect information.           |
| Low      | Minor UI or usability issue                                                 | Small spacing, alignment, or text-display problem.                               |

Critical and High severity issues must be fixed before release.

Medium and Low severity issues should be resolved based on their impact and available development time.

# 14. Release Acceptance Criteria

Daan Manch will be considered ready for Phase 1 release when:

1. All four user roles can access their authorized modules.
2. Registration, login, logout, and protected routes work correctly.
3. NGO and Individual Beneficiary verification workflows work correctly.
4. Private verification documents cannot be accessed publicly.
5. Donors can create donations with exactly one eligible recipient.
6. Donation request acceptance and progress updates follow the defined workflow.
7. Donors cannot edit or cancel submitted donations.
8. Recipients cannot reject donation requests.
9. Pickup scheduling and rescheduling work correctly.
10. The 24-hour pending reminder is sent only once per eligible request.
11. In-app and email notifications work with graceful failure handling.
12. Feedback is accepted only for eligible Distributed donations.
13. Complaints can be submitted and managed by Admin.
14. Role-based access and record ownership checks pass.
15. Important security tests pass.
16. Responsive layouts work on desktop, tablet, and mobile.
17. Donation status visibility meets the SRS target of 3 seconds under normal operating conditions.
18. No Critical or High severity defects remain open.
19. Production environment variables and credentials are configured securely.
20. Deployment smoke tests pass.

# 15. Testing Tools

The following tools may be used during development and testing:


| Tool                    | Purpose                                                        |
| ------------------------- | ---------------------------------------------------------------- |
| Postman                 | REST API testing                                               |
| Browser Developer Tools | Frontend debugging, network inspection, and responsive testing |
| MongoDB Atlas           | Database inspection and validation                             |
| Jest or Vitest          | Unit testing, depending on project test setup                  |
| Supertest               | Backend API integration testing, if included                   |
| React Testing Library   | Frontend component testing, if included                        |
| Git and GitHub          | Version control and change tracking                            |

The testing tools will be selected according to project requirements and development complexity. Unnecessary testing infrastructure will not be introduced.

# 16. Final Security and Testing Principles

- Security checks must be enforced on the backend.
- Frontend validation must not replace backend validation.
- Private documents must never be publicly accessible.
- Personal data must be collected and displayed only when necessary.
- Every important action must verify the user's role and record ownership.
- Donation business rules must be enforced through backend logic.
- Errors must be handled without exposing sensitive information.
- Testing must cover normal, invalid, and unauthorized user actions.
- Critical and High severity defects must be resolved before deployment.
- All testing must remain aligned with the approved Phase 1 SRS.

---
