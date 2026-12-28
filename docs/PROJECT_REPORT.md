# PROJECT REPORT

# Daan Manch – Donation & Reuse Platform for Clothes and Household Items

**Project Name:** Daan Manch (दान मंच)
**Tagline:** Give Again. Make a Difference.
**Project Type:** Full-Stack Web Application
**Internship Organization:** Unified Mentor
**Project Domain:** Social Impact / Donation and Reuse
**Technology Stack:** MERN
**Project Phase:** Phase 1 – Nagpur, Maharashtra, India
**Project Date:** December 2026

---

# 1. Abstract

Daan Manch is a web-based donation and reuse platform developed to connect people who want to donate clothes and household items with NGOs and eligible individual beneficiaries who need them.

Many usable household items and clothes remain unused or are discarded, while individuals and organizations may need access to such resources. Coordinating donations manually can involve communication difficulties, limited visibility, and challenges in tracking the donation process.

Daan Manch aims to make this process more organized by providing a centralized platform where donors can submit donation requests, select recipients, and coordinate pickup. NGOs and individual beneficiaries can register, undergo administrator verification, view assigned donation requests, and accept suitable donations.

The platform also provides donation progress tracking, pickup scheduling and rescheduling, in-app and email notifications, complaint management, feedback, and administrative controls.

The application is developed using the MERN stack, consisting of MongoDB, Express.js, React.js, and Node.js. MongoDB Atlas is used for database hosting, and the application is deployed on an AWS EC2 server.

The main objective is to encourage the reuse of usable items and simplify donation coordination through a structured digital platform.

---

# 2. Introduction

## 2.1 Background

Clothes and household items that are no longer needed by one person may still be useful to someone else.

However, connecting donors with suitable recipients and coordinating the donation process can be challenging when handled through informal communication channels.

A digital platform can help organize this process by providing a common place for donors, NGOs, and individual beneficiaries to interact.

Daan Manch is developed to address this need through a web-based donation coordination system.

## 2.2 About Daan Manch

Daan Manch (दान मंच) is a platform designed for donating and reusing clothes and household items.

It provides separate functionality for:

- Donors who want to contribute usable items.
- NGOs that collect donations for their beneficiaries.
- Individual beneficiaries who need donated items.
- Administrators who manage users, verification, donations, and platform activities.

The platform focuses on coordination, transparency, and structured donation tracking.

## 2.3 Problem Statement

Traditional donation coordination may involve several difficulties:

1. Donors may not know which organizations or individuals need particular items.
2. NGOs and beneficiaries may face difficulties finding available donations.
3. Manual communication can make pickup coordination time-consuming.
4. Donors may have limited visibility into the progress of their donations.
5. Verifying recipient identities and organizations is important for building trust.
6. Managing donation records and complaints manually can become difficult.

Daan Manch provides a centralized digital solution to organize these activities.

## 2.4 Proposed Solution

The proposed system allows donors to submit donation requests and select an NGO or eligible individual beneficiary.

Recipients can review and accept assigned requests. Donors and recipients can coordinate pickup schedules and update donation progress.

Administrators verify recipient accounts and manage platform activities.

The platform also provides notifications, complaints, and feedback to support communication and accountability.

---

# 3. Objectives

The primary objectives of Daan Manch are:

1. To develop a centralized platform for donating clothes and household items.
2. To connect donors with NGOs and individual beneficiaries.
3. To provide a structured registration and verification process.
4. To allow donors to submit donation requests with item details and photographs.
5. To enable recipients to review and accept donation requests.
6. To support pickup scheduling and rescheduling.
7. To provide donation progress tracking.
8. To send relevant in-app and email notifications.
9. To provide complaint management and feedback functionality.
10. To provide administrative tools for managing users and platform activities.
11. To encourage the reuse of usable items and reduce unnecessary disposal.

---

# 4. Project Scope

## 4.1 In-Scope Features

The project includes the following functionalities:

- Donor registration and login.
- NGO registration and verification.
- Individual beneficiary registration and verification.
- Role-based access control.
- User profile management.
- Saved donor pickup addresses.
- Donation creation and management.
- Category and subcategory management.
- Donation request acceptance.
- Pickup scheduling and rescheduling.
- Donation progress tracking.
- In-app notifications.
- Email notifications.
- Pending request reminders.
- Optional recurring donation reminders.
- Complaint submission and management.
- Donor feedback and rating.
- Admin dashboard and user management.

## 4.2 Out-of-Scope Features

The following functionalities are not included in the project:

- Online payments and payment gateways.
- Monetary donations and fundraising.
- Auction or resale functionality.
- Native Android or iOS applications.
- Separate pickup-agent accounts.
- Courier or transportation services.
- AI-based recipient matching.
- Advanced route optimization.
- SMS, WhatsApp, or push notifications.

The platform coordinates donations but does not provide transportation.

## 4.3 Geographical Scope

The initial implementation focuses on Nagpur, Maharashtra, India.

The platform uses this as its Phase 1 service area.

---

# 5. Requirement Analysis

## 5.1 User Roles

The application supports four roles.

| Role                   | Responsibilities                                                                                                                                    |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Donor                  | Registers, creates donations, manages pickup details, tracks donations, and provides feedback.                                                      |
| NGO                    | Registers an organization, submits verification documents, reviews and accepts assigned donations, and manages collection and distribution updates. |
| Individual Beneficiary | Registers, submits identity and address documents, accepts assigned donations, and updates collection and distribution progress.                    |
| Admin                  | Manages users, verifies recipients, manages categories, monitors donations, and handles complaints and feedback.                                    |

## 5.2 Functional Requirements

### Authentication and User Management

- Users can register according to their role.
- Registered users can log in and log out.
- Protected functionality requires authentication.
- Access is controlled according to user roles.
- Users can manage supported profile information.

### Verification Management

- NGOs must submit five required verification documents.
- Individual beneficiaries must submit identity and address proof.
- Administrators can approve, reject, or suspend recipient accounts.
- Only approved and active recipients can access recipient functionality.

### Donation Management

- Donors can create donation requests.
- Each donation is associated with one selected recipient.
- Donations can contain multiple item entries.
- Item information includes category, subcategory, quantity, unit, condition, description, and optional photographs.
- Submitted donations cannot be edited or cancelled by donors.

### Request Management

- Recipients can view donation requests assigned to them.
- Recipients can accept requests.
- A separate Reject action is not part of the defined workflow.
- Pending requests can receive reminders.

### Pickup and Progress Tracking

- Donors and recipients can coordinate pickup schedules.
- Both parties can reschedule pickup.
- Donation progress can be updated through the defined milestones.
- Collection and distribution updates help donors track progress.

### Notifications

- The application supports in-app notifications.
- Email notifications are supported.
- Pending request reminders are supported.
- Optional recurring donation reminders are supported.

### Complaints and Feedback

- Donors, NGOs, and beneficiaries can submit complaints.
- Administrators can manage complaint statuses.
- Donors can submit ratings and feedback after distribution.

### Administration

- Administrators can view dashboard information.
- Administrators can manage users and account statuses.
- Administrators can manage categories and subcategories.
- Administrators can review donations, complaints, and feedback.

## 5.3 Non-Functional Requirements

The system is designed with the following non-functional requirements:

**Security**

- Password hashing.
- Authentication and authorization.
- Protected API endpoints.
- CSRF protection.
- Input validation.
- Restricted access to uploaded documents.

**Usability**

- Role-specific interfaces.
- Clear navigation.
- Form validation.
- Responsive web interface.

**Maintainability**

- Modular frontend and backend structure.
- Reusable components.
- Separate controllers, models, routes, and services.

**Reliability**

- Centralized error handling.
- Database connection management.
- Input validation and controlled API responses.

**Performance**

- API rate limiting.
- Database indexing for frequently accessed records.
- Production frontend build optimization.

---

# 6. Technology Stack

The project uses the MERN stack.

| Technology          | Purpose                             |
| ------------------- | ----------------------------------- |
| MongoDB Atlas       | Cloud database                      |
| Mongoose            | MongoDB object modeling             |
| Express.js          | Backend web framework               |
| React.js            | Frontend user interface             |
| Vite                | Frontend development and build tool |
| Node.js             | Backend JavaScript runtime          |
| Bootstrap 5         | Responsive UI framework             |
| Bootstrap Icons     | Interface icons                     |
| Custom CSS          | Additional interface styling        |
| JWT                 | Authentication token mechanism      |
| bcryptjs            | Password hashing                    |
| Nodemailer          | Email communication                 |
| Multer              | File upload handling                |
| Helmet              | HTTP security headers               |
| Express Rate Limit  | API request rate limiting           |
| Node.js Test Runner | Automated backend testing           |
| Supertest           | HTTP API testing                    |

## 6.1 Development Tools

- Visual Studio Code
- Git and GitHub
- MongoDB Atlas
- Google Chrome
- AWS EC2
- Nginx
- Let's Encrypt / Certbot

---

# 7. System Architecture

## 7.1 Architecture Overview

Daan Manch follows a client-server architecture.

The React frontend communicates with the Express.js backend through REST APIs. The backend processes requests, applies authentication and authorization checks, interacts with MongoDB through Mongoose, and returns responses to the frontend.

<pre>
User
  |
  v
React Frontend (Vite)
  |
  | HTTP / REST API
  v
Express.js Backend
  |
  +---- Authentication & Authorization
  |
  +---- Controllers and Services
  |
  +---- Validation and Middleware
  |
  v
MongoDB Atlas
  |
  +---- User Data
  +---- Donations
  +---- Categories
  +---- Notifications
  +---- Complaints
  +---- Feedback

Backend
  |
  +---- Email Service (SMTP)
</pre>

## 7.2 Frontend Architecture

The frontend is developed using React.js and organized into reusable components.

Major frontend areas include:

- Public pages.
- Authentication pages.
- Donor pages.
- Recipient pages.
- Admin pages.
- Shared components.
- Context and hooks.
- API service modules.
- Route protection.
- Styling and utility modules.

## 7.3 Backend Architecture

The backend is developed using Node.js and Express.js.

It follows a modular structure:

- Routes define API endpoints.
- Controllers handle request processing.
- Models define database schemas.
- Middleware handles authentication, authorization, validation, and security.
- Services handle reusable application operations.
- Utilities provide shared helper functions.

## 7.4 Database Architecture

MongoDB Atlas is used as the cloud database.

Mongoose provides schema definitions, validation, relationships, and database operations.

The application uses seven primary collections:

1. User
2. Donation
3. Category
4. Subcategory
5. Notification
6. Complaint
7. Feedback

Detailed schema information is available in `DATABASE_SCHEMA.md`.

---

# 8. Major System Modules

## 8.1 Authentication Module

This module manages user registration, login, logout, and protected access.

It supports role-based access for donors, NGOs, beneficiaries, and administrators.

Passwords are hashed before storage using bcryptjs.

JWT-based authentication is implemented using HTTP-only cookies.

## 8.2 Donor Module

The donor module allows users to:

- Register and log in.
- Manage profile information.
- Save pickup addresses.
- Create donation requests.
- Upload item photographs.
- Track submitted donations.
- Coordinate pickup.
- Submit feedback.
- Manage optional reminders.
- Submit complaints.

## 8.3 NGO Module

The NGO module supports organization registration and verification.

NGOs submit required documents for administrator review.

Approved and active NGOs can access recipient requests, accept donations, coordinate pickup, and update donation progress.

## 8.4 Individual Beneficiary Module

This module allows individuals to register as beneficiaries.

Beneficiaries submit identity and address documents for verification.

After approval, they can view assigned requests, accept donations, coordinate collection, and update donation progress.

## 8.5 Admin Module

The admin module provides administrative functionality.

It includes:

- Dashboard information.
- User management.
- NGO verification.
- Beneficiary verification.
- Category management.
- Subcategory management.
- Donation monitoring.
- Complaint management.
- Feedback management.

## 8.6 Donation Module

The donation module handles the donation lifecycle.

A donor selects one recipient and submits item information.

The recipient can accept the request. The donor and recipient then coordinate pickup.

Donation progress is recorded through the defined milestones.

## 8.7 Notification Module

The notification module supports in-app and email communication.

It handles important events such as registration, verification, donation requests, acceptance, pickup updates, and donation progress.

## 8.8 Complaint Module

This module allows users to submit complaints and track their status.

Administrators can review complaints and update their status.

## 8.9 Feedback Module

Donors can submit ratings and optional comments after a donation is distributed.

Administrators can view submitted feedback.

---

# 9. Donation Workflow

The main donation process follows these stages:

<pre>
Donor Registration
       |
       v
Donor Login
       |
       v
Select Recipient
       |
       v
Enter Donation Details
       |
       v
Submit Donation Request
       |
       v
Recipient Reviews Request
       |
       v
Recipient Accepts Request
       |
       v
Coordinate Pickup
       |
       v
Donation Collected
       |
       v
Donation Distributed
       |
       v
Donor Submits Feedback
</pre>

## 9.1 Important Workflow Rules

- Each donation is assigned to one recipient.
- A recipient can accept the request.
- Donors cannot edit or cancel submitted donations.
- Both donor and recipient can reschedule pickup.
- NGOs collect on behalf of their organizations.
- Individual beneficiaries collect donations personally.
- The platform does not provide transportation.
- Recurring donation reminders do not create donations automatically.

---

# 10. Database Design

The application uses MongoDB with seven main collections.

| Collection   | Purpose                                                                   |
| ------------ | ------------------------------------------------------------------------- |
| User         | Stores user accounts, roles, profiles, and verification information.      |
| Donation     | Stores donation requests, item details, pickup information, and progress. |
| Category     | Stores donation item categories.                                          |
| Subcategory  | Stores subcategories associated with categories.                          |
| Notification | Stores in-app and email notification records.                             |
| Complaint    | Stores user complaints and administrative updates.                        |
| Feedback     | Stores donor ratings and comments.                                        |

## 10.1 Relationships

The database uses document references to connect related records.

Examples:

- Donation references a donor and a recipient through User records.
- Donation items reference Category and Subcategory records.
- Notifications can reference related donations and complaints.
- Complaints reference the submitting user and optionally a related donation.
- Feedback references a donation and its donor.

Unique indexes and additional indexes are used where required for data integrity and query efficiency.

For detailed field-level information, refer to `DATABASE_SCHEMA.md`.

---

# 11. Security Implementation

Security is an important part of the application.

The following measures are implemented:

| Security Measure          | Purpose                                               |
| ------------------------- | ----------------------------------------------------- |
| bcryptjs password hashing | Protects stored passwords                             |
| JWT authentication        | Authenticates users                                   |
| HTTP-only cookies         | Restricts JavaScript access to authentication cookies |
| CSRF protection           | Helps protect against cross-site request forgery      |
| Role-based authorization  | Restricts access according to user roles              |
| Helmet                    | Adds security-related HTTP headers                    |
| CORS restrictions         | Controls permitted cross-origin requests              |
| Rate limiting             | Limits excessive API requests                         |
| Input validation          | Validates user-submitted information                  |
| File validation           | Checks uploaded file types and content                |
| Protected document access | Restricts access to verification documents            |

The security implementation is documented in the developer documentation.

---

# 12. Testing and Verification

Testing was performed to verify important application functionality.

## 12.1 Backend Automated Testing

The backend automated test suite was executed using Node.js's built-in test runner.

**Recorded result:**

- 19 automated tests passed.
- 0 test failures.

## 12.2 Frontend Build Verification

The frontend production build was executed using:

```bash
npm run build
```

**Recorded result:**

- Vite build completed successfully.
- Approximate recorded build time: 2.02 seconds.

## 12.3 Security Verification

Security-related implementation and behavior were reviewed, including authentication, authorization, CSRF protection, rate limiting, CORS, and file validation.

## 12.4 Email Verification

SMTP transporter verification succeeded.

A test email was sent and received successfully on 28 December 2026.

This verifies basic SMTP connectivity and test-message delivery, not every application notification workflow.

## 12.5 Manual Testing

Initial manual testing was performed on public pages, login, donor registration, and NGO registration.

Additional manual testing and correction of identified observations remain necessary.

The detailed test results and current verification status are maintained in `TESTING_VERIFICATION_REPORT.md`.

---

# 13. Deployment

The application is deployed on an AWS EC2 instance.

## 13.1 Deployment Environment

| Component               | Configuration           |
| ----------------------- | ----------------------- |
| Cloud Provider          | AWS                     |
| Compute Service         | EC2                     |
| Operating System        | Amazon Linux 2023       |
| Web Server              | Nginx                   |
| Backend Runtime         | Node.js                 |
| Backend Process Manager | systemd                 |
| Database Hosting        | MongoDB Atlas           |
| Domain / DNS            | DuckDNS                 |
| SSL Certificate         | Let's Encrypt / Certbot |

## 13.2 Deployment Architecture

The production architecture uses:

- Nginx to serve the frontend.
- Nginx reverse proxy to forward `/api/` requests to the backend.
- Node.js backend running as a systemd service.
- MongoDB Atlas for database storage.
- HTTPS for secure browser communication.

**Production URL:** https://daanmanch.duckdns.org/

**GitHub Repository:** https://github.com/sejalmorghade/daan-manch

For detailed server configuration, deployment commands, environment variables, and maintenance instructions, refer to `DEPLOYMENT_GUIDE.md`.

---

# 14. Challenges and Solutions

The development and deployment process involved several technical and implementation challenges.

## 14.1 Database Connectivity

**Challenge:** Establishing a reliable connection between the backend and MongoDB Atlas.

**Solution:** Configured the MongoDB connection, database credentials, network access, and environment settings.

## 14.2 Authentication and Authorization

**Challenge:** Protecting user accounts and ensuring that users can access only their permitted functionality.

**Solution:** Implemented JWT-based authentication, HTTP-only cookies, authentication middleware, and role-based authorization.

## 14.3 Document Uploads

**Challenge:** Handling verification documents and uploaded item photographs securely.

**Solution:** Implemented file upload middleware and file-content validation.

## 14.4 Role-Based Workflows

**Challenge:** Supporting different registration, verification, and donation workflows for multiple user roles.

**Solution:** Organized the application around donor, NGO, beneficiary, and admin roles with separate access controls.

## 14.5 Donation Coordination

**Challenge:** Maintaining visibility into donation requests and pickup progress.

**Solution:** Implemented request acceptance, pickup scheduling, rescheduling, and donation progress tracking.

## 14.6 Production Deployment

**Challenge:** Configuring the frontend, backend, database, web server, and HTTPS for production.

**Solution:** Used AWS EC2, Nginx, systemd, MongoDB Atlas, DuckDNS, and Let's Encrypt.

---

# 15. Future Enhancements

The current project is limited to its defined scope. The following features may be considered for future versions, subject to separate requirements and planning:

1. Expansion to additional cities.
2. Improved analytics and reporting.
3. More advanced donation discovery and filtering.
4. Enhanced accessibility.
5. Additional language support.
6. More detailed operational reports.
7. Improved monitoring and performance analysis.

These are potential future enhancements and are not claimed as implemented project features.

---

# 16. Conclusion

Daan Manch is a full-stack web application developed to make the donation and reuse of clothes and household items more organized.

The platform connects donors with NGOs and eligible individual beneficiaries through a structured registration, verification, donation request, pickup coordination, and progress-tracking process.

The MERN stack provides the foundation for the application, while MongoDB Atlas and AWS EC2 support database hosting and production deployment.

The project also incorporates authentication, role-based authorization, notifications, complaint management, and feedback functionality.

Backend automated testing, frontend build verification, and initial manual testing have been performed. Further manual verification and correction of identified observations remain part of the final quality-assurance process.

Overall, Daan Manch demonstrates how a web-based system can support donation coordination and encourage the reuse of useful household resources.

---

# 17. References

The following resources were used during project planning and development:

1. Unified Mentor – Internship Project Requirements.
2. ShareAt – Reference donation and reuse platform: https://shareatdoorstep.com/
3. MongoDB Documentation – https://www.mongodb.com/docs/
4. Express.js Documentation – https://expressjs.com/
5. React Documentation – https://react.dev/
6. Node.js Documentation – https://nodejs.org/docs/
7. Bootstrap Documentation – https://getbootstrap.com/docs/
8. AWS Documentation – https://docs.aws.amazon.com/
9. Nginx Documentation – https://nginx.org/en/docs/
10. Let's Encrypt Documentation – https://letsencrypt.org/docs/

---

# 18. Project Documentation

Additional technical and user documentation is maintained in the project's `docs/` directory.

| Document                       | Description                                     |
| ------------------------------ | ----------------------------------------------- |
| SRS_Original_Reference.md      | Original project requirement reference          |
| SRS_Final.md                   | Finalized software requirements                 |
| DATABASE_SCHEMA.md             | Database collections, fields, and relationships |
| DEVELOPER_DOCUMENTATION.md     | Technical architecture and development guide    |
| DEPLOYMENT_GUIDE.md            | Production deployment and server configuration  |
| TESTING_VERIFICATION_REPORT.md | Testing activities and verification results     |
| USER_GUIDE.md                  | Instructions for platform users                 |
| PROJECT_REPORT.md              | Detailed project report                         |

---

**Project:** Daan Manch – Donation & Reuse Platform for Clothes and Household Items
**Organization:** Unified Mentor
**Report:** Detailed Project Report
**Date:** December 2026
