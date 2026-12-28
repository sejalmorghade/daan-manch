# Testing and Verification Report

## Daan Manch – Donation & Reuse Platform for Clothes and Household Items

**Project Name:** Daan Manch (दान मंच)
**Project Tagline:** Give Again. Make a Difference.
**Project Type:** MERN Stack Web Application
**Internship Organization:** Unified Mentor
**Project Phase:** Phase 1 – Nagpur, Maharashtra, India
**Report Date:** 28 December 2026

---

## 1. Introduction

This document describes the testing and verification activities performed for the Daan Manch Donation & Reuse Platform.

The purpose of testing is to verify that the application's major functionalities work as expected, identify defects, validate backend APIs, and check the frontend build and basic security measures.

Testing is performed at different levels, including:

- Backend automated testing
- API and integration testing
- Frontend build verification
- Security-related verification
- Manual functional testing

This report distinguishes between successfully verified functionality and items that still require further verification or correction.

---

## 2. Testing Environment

The following environment was used during development and testing.

| Component           | Technology / Configuration |
| ------------------- | -------------------------- |
| Operating System    | Windows (Development)      |
| Runtime             | Node.js                    |
| Package Manager     | npm                        |
| Backend Framework   | Express.js                 |
| Frontend Framework  | React.js                   |
| Frontend Build Tool | Vite                       |
| Database            | MongoDB Atlas              |
| Database ODM        | Mongoose                   |
| Backend Testing     | Node.js Test Runner        |
| API Testing         | Supertest                  |
| Test Database       | MongoDB Memory Server      |
| UI Framework        | Bootstrap 5                |
| Browser             | Google Chrome              |

### Application Architecture

The application follows a client-server architecture:

1. React frontend handles the user interface.
2. Express.js backend handles API requests and business logic.
3. MongoDB stores application data.
4. Authentication and authorization middleware protect restricted resources.
5. Email and in-app notification services handle application notifications.

---

## 3. Types of Testing Performed

### 3.1 Backend Automated Testing

Backend automated tests were executed using Node.js's built-in test runner.

The tests cover backend API functionality, application behavior, and important security-related scenarios.

**Verified result:**

- 19 automated backend tests passed.
- No failures were reported in the executed test suite.

### 3.2 API and Integration Testing

API testing verifies communication between the frontend-facing backend endpoints, application services, and database operations.

The application includes API functionality for:

- User registration and login
- Authentication and authorization
- Donation creation and management
- Recipient requests and acceptance
- Pickup scheduling
- Donation progress updates
- Verification management
- Category and subcategory management
- Notifications
- Complaints
- Feedback
- Admin operations

Automated backend tests provide verification for the tested API and integration scenarios.

### 3.3 Frontend Build Verification

The frontend production build was executed using:

```bash
npm run build
```

**Verified result:**

- Vite production build completed successfully.
- Build execution time during the recorded verification was approximately 2.02 seconds.
- No build-blocking errors were reported.

A successful build confirms that the frontend can be compiled for production. It does not independently confirm that every page and user interaction works correctly.

### 3.4 Security Verification

Security-related implementation and behavior were reviewed during development.

The following areas were included in the verification:

- Password hashing using bcryptjs
- JWT-based authentication
- HTTP-only authentication cookies
- CSRF protection
- Role-based access control
- Protected API routes
- Request rate limiting
- Helmet security middleware
- CORS restrictions
- Uploaded-file validation
- Verification-document access restrictions
- Input validation and sanitization

These checks confirm the presence and tested behavior of the implemented controls. They should not be interpreted as a complete independent penetration test or security certification.

---

## 4. Functional Areas Covered

The following major application areas were included in the testing and verification process.

| Module              | Functionality Covered                               |
| ------------------- | --------------------------------------------------- |
| Authentication      | Registration, login, logout and protected access    |
| Donor               | Donation creation and donation history              |
| NGO                 | Registration, verification and recipient requests   |
| Beneficiary         | Registration, verification and recipient requests   |
| Admin               | Dashboard and administrative operations             |
| Donation Management | Donation requests, acceptance and progress tracking |
| Pickup Management   | Pickup scheduling and rescheduling                  |
| Categories          | Category and subcategory management                 |
| Notifications       | In-app notifications and email service integration  |
| Complaints          | Complaint submission and administration             |
| Feedback            | Donor feedback and rating                           |
| User Management     | Profile and account management                      |

The presence of a module in this table does not mean every possible input, edge case, or user journey has been manually verified.

---

## 5. Automated Test Results

### 5.1 Backend Test Execution

| Test Category                | Recorded Result |
| ---------------------------- | --------------- |
| Backend automated test suite | 19 tests passed |
| Failed tests                 | 0               |
| Overall execution            | Successful      |

**Result:** The recorded backend automated test execution completed successfully.

### 5.2 Frontend Build

| Verification          | Result                     |
| --------------------- | -------------------------- |
| Vite production build | Successful                 |
| Build-blocking errors | None reported              |
| Recorded build time   | Approximately 2.02 seconds |

**Result:** Frontend production compilation completed successfully.

---

## 6. Manual Testing

Manual testing is performed by interacting with the application through its user interface.

The purpose is to verify actual user-facing behavior, including form validation, navigation, registration, authentication, document uploads, and role-specific workflows.

Manual testing is an ongoing verification activity. Observations and issues identified during testing must be corrected and retested before they can be marked as passed.

### 6.1 Areas Included in Manual Testing

- Public home page and navigation
- FAQ section
- Contact Us page
- Login form
- Donor registration
- NGO registration
- Beneficiary registration
- Password visibility controls
- Required-field validation
- Email and mobile number validation
- Document upload behavior
- Role-specific dashboard access
- Donation workflows
- Administrative workflows

### 6.2 Manual Testing Status

Manual testing is tracked separately from automated test results.

| Testing Area             | Status                                                  |
| ------------------------ | ------------------------------------------------------- |
| Public home page         | Initial checks completed                                |
| FAQ section              | Initial checks completed                                |
| Contact Us page          | Tested; observations recorded                           |
| Login form               | Negative-input checks performed; corrections identified |
| Donor registration       | Initial validation and registration checks performed    |
| NGO registration         | Testing in progress; observations recorded              |
| Beneficiary registration | Further verification required                           |
| Donation workflows       | Further verification required                           |
| Admin workflows          | Further verification required                           |
| End-to-end workflows     | Further verification required                           |

**Note:** A feature should be marked as manually passed only after its expected behavior has been checked successfully.

---

## 7. Email Service Verification

The backend email configuration was verified using the configured SMTP service.

The following checks were performed:

1. SMTP transporter verification.
2. Test email transmission.
3. Confirmation that the test email was received.

**Recorded result:** SMTP verification succeeded, and a test email was successfully sent and received on 28 December 2026.

This confirms basic SMTP connectivity and email delivery for the test message. It does not establish that every application notification workflow has been tested end-to-end.

---

## 8. Issues and Further Verification

Issues identified during manual testing are maintained separately so that they can be corrected and retested systematically.

Examples of areas requiring attention include:

- Clear field-specific required-field validation.
- Correct validation of full names and mobile numbers.
- Duplicate mobile number handling.
- Password confirmation and visibility controls.
- NGO registration document validation.
- Clear feedback for invalid or missing form inputs.
- Verification of role-specific user journeys.

These observations must not be treated as resolved until the corresponding correction has been implemented and successfully retested.

---

## 9. Testing Limitations

The following limitations apply to this report:

1. Automated test results cover only the scenarios included in the executed test suite.
2. A successful frontend build does not guarantee that all UI interactions are correct.
3. Manual testing is not yet complete for every module.
4. SMTP verification confirms basic email service operation, not every notification scenario.
5. No independent third-party penetration test or formal security certification is claimed.
6. Production behavior should be rechecked after significant code changes or deployment updates.

---

## 10. Conclusion

The Daan Manch application has undergone backend automated testing, frontend production build verification, and initial manual functional testing.

The recorded backend automated test suite completed with 19 passing tests and no reported failures. The frontend production build also completed successfully.

Basic SMTP connectivity and test email delivery were verified.

Manual testing remains a separate activity, and identified observations must be corrected and retested before final acceptance. The results documented here provide a record of the verification completed so far without overstating the application's testing coverage.

---

**Document:** TESTING_VERIFICATION_REPORT.md
**Project:** Daan Manch – Donation & Reuse Platform
**Organization:** Unified Mentor
