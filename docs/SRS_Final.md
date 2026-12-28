
# Software Requirements Specification (SRS)

## Daan Manch – Donation & Reuse Platform for Clothes and Household Items

**Project Name:** Daan Manch (दान मंच)
**Project Title:** Donation & Reuse Platform for Clothes and Household Items
**Tagline:** Give Again. Make a Difference.
**Internship Organization:** Unified Mentor
**Reference Platform:** ShareAt
**Initial Deployment Region:** Nagpur, Maharashtra, India
**Technology Stack:** MERN (MongoDB, Express.js, React.js, Node.js)

---

## 1. Introduction

### 1.1 Purpose

Daan Manch is a web-based donation and reuse platform developed to connect individuals who want to donate unused clothes and household items with verified Non-Governmental Organizations (NGOs) and individual beneficiaries.

The platform provides a centralized system for user registration, verification, donation requests, recipient coordination, donation tracking, and communication.

Its purpose is to make the donation process more organized, accessible, and transparent while encouraging the reuse of usable items and reducing unnecessary waste.

### 1.2 Project Scope

The platform acts as a digital connection and coordination medium between donors and recipients. It does not directly collect, transport, distribute, or deliver donated items.

The initial project implementation focuses on Nagpur, Maharashtra.

### 1.3 Project Objectives

- Provide a centralized platform for donating clothes and household items.
- Connect donors with verified NGOs and individual beneficiaries.
- Enable recipients to receive and respond to donation requests.
- Provide donation tracking and history.
- Maintain a verification process for NGOs and individual beneficiaries.
- Provide administrative control over users, donations, categories, and platform activities.
- Improve transparency and coordination throughout the donation process.
- Promote reuse, sustainability, and community participation.

---

## 2. Stakeholders and User Roles

The platform consists of four primary user roles.

### 2.1 Donor

A donor is an individual who wants to give away usable clothes or household items.

**Responsibilities and capabilities:**

- Register and log in to the platform.
- Manage personal profile information.
- Add and manage saved addresses.
- Browse available donation categories and item types.
- Create donation requests with item details, quantity, and relevant information.
- Select an eligible recipient for a donation.
- Submit donation requests.
- View donation status and donation history.
- Receive notifications regarding donation activities.
- Submit feedback or complaints where applicable.

**Important business rule:** Once a donation request has been submitted, the donor cannot edit or cancel that donation through the platform.

### 2.2 NGO

An NGO is an organization that receives donations for distribution to people in need.

**Responsibilities and capabilities:**

- Register an NGO account.
- Submit the required organizational information and verification documents.
- Access the platform after administrative approval.
- Manage organizational profile information.
- View eligible donation requests.
- Accept suitable donation requests.
- Coordinate the donation collection or handover.
- Update relevant donation progress information.
- Receive notifications regarding donation activities.

**Verification requirement:** NGO accounts must complete the required verification process before accessing recipient features.

### 2.3 Individual Beneficiary

An individual beneficiary is a person seeking donated clothes or household items for personal or household needs.

**Responsibilities and capabilities:**

- Register an individual beneficiary account.
- Submit the required personal information and verification documents.
- Manage beneficiary profile information.
- Access recipient features after administrative approval.
- View eligible donation requests.
- Accept suitable donation requests.
- Coordinate the donation collection or handover.
- Receive relevant notifications.

**Verification requirement:** Individual beneficiary accounts must complete the required verification process before accessing recipient features.

### 2.4 Administrator

The administrator is responsible for managing and monitoring the platform.

**Responsibilities and capabilities:**

- Access the administrative dashboard.
- Monitor platform activity and donation statistics.
- Review NGO and beneficiary verification submissions.
- Approve, reject, or suspend user accounts as applicable.
- Manage donation categories and subcategories.
- Manage user accounts.
- Monitor donation records.
- Review complaints and feedback.
- Access administrative activity information.
- Maintain platform configurations.

---

## 3. Functional Requirements

### 3.1 User Registration and Authentication

- The system shall provide registration and login functionality.
- Users shall register according to their applicable roles.
- The system shall validate registration information.
- Duplicate account information shall be restricted according to the applicable validation rules.
- Passwords shall be securely stored.
- Authenticated users shall access only the features permitted for their roles.
- Users shall be able to log out securely.

### 3.2 Donor Management

- Donors shall be able to create and manage their profiles.
- Donors shall be able to save and manage addresses.
- Donors shall be able to browse donation categories and item types.
- Donors shall be able to create donation requests.
- Donation requests shall contain relevant item, quantity, and collection information.
- Donors shall be able to select an eligible recipient for a donation.
- Donors shall be able to view their donation records and status.

### 3.3 NGO Registration and Verification

- NGOs shall be able to submit registration details.
- NGO registration shall require five verification documents.
- Newly registered NGO accounts shall remain pending until reviewed by an administrator.
- Administrators shall be able to approve, reject, or suspend NGO accounts.
- Unapproved NGOs shall not be allowed to use restricted recipient functionality.
- Approved NGOs shall be able to access the features permitted by their role.

### 3.4 Individual Beneficiary Registration and Verification

- Individual beneficiaries shall be able to submit registration details.
- Beneficiary registration shall require two verification documents.
- Aadhaar information shall be handled in masked form.
- Newly registered beneficiary accounts shall remain pending until reviewed by an administrator.
- Administrators shall be able to approve, reject, or suspend beneficiary accounts.
- Unapproved beneficiaries shall not be allowed to use restricted recipient functionality.
- Approved beneficiaries shall be able to access the features permitted by their role.

### 3.5 Donation Management

- Donors shall be able to create donation requests for eligible clothes and household items.
- The system shall maintain donation details, including item type, quantity, recipient, and relevant collection information.
- Each donation shall be associated with one selected recipient.
- Recipients shall be able to view eligible donation requests.
- A recipient shall be able to accept a suitable donation request.
- Donation records shall maintain their relevant status and progress information.
- Donors shall be able to track their submitted donations.
- The system shall maintain donation history.

### 3.6 Donation Collection and Coordination

- The platform shall support coordination of doorstep collection or donation handover.
- Relevant pickup address and scheduling information shall be maintained.
- Donors and recipients shall coordinate the physical handover.
- The platform shall record relevant donation progress updates.
- The platform itself shall not provide transportation or delivery services.

### 3.7 Notification Management

The system shall support notifications through:

- In-app notifications.
- Email notifications.

Notifications shall be used for relevant account, verification, and donation-related updates.

SMS notifications and third-party messaging services are not included in the initial project scope.

### 3.8 Complaint and Feedback Management

- Users shall be able to submit complaints or feedback through the available platform functionality.
- Administrators shall be able to review submitted complaints and feedback.
- Feedback information shall be maintained for administrative monitoring.

### 3.9 Category and Subcategory Management

- Administrators shall be able to manage donation categories.
- Administrators shall be able to manage relevant subcategories and item types.
- Donation forms shall use the available category information.

### 3.10 Administrative Dashboard

The administrator dashboard shall provide information and controls for platform management, including:

- Platform activity and key statistics.
- User management.
- NGO and beneficiary verification.
- Donation monitoring.
- Category and subcategory management.
- Complaint and feedback management.
- Administrative activity information.
- Platform configuration management.

---

## 4. Business Rules

The following rules define the core operational behavior of Daan Manch.

1. The platform supports four roles: Donor, NGO, Individual Beneficiary, and Admin.
2. NGO and individual beneficiary accounts require administrative verification.
3. NGO registration requires five verification documents.
4. Individual beneficiary registration requires two verification documents.
5. Aadhaar information for individual beneficiaries must be handled in masked form.
6. Only eligible and approved recipients can access restricted recipient functionality.
7. A donation request is associated with one selected recipient.
8. The recipient can accept a suitable donation request.
9. Donors cannot edit or cancel a donation after submitting it.
10. The platform facilitates coordination but does not physically collect, transport, or distribute donated items.
11. The platform does not process payments or fundraising transactions.
12. Administrative actions are restricted to authorized administrators.

---

## 5. Non-Functional Requirements

### 5.1 Security

- The system shall use secure authentication mechanisms.
- Passwords shall not be stored in plain text.
- Access shall be controlled according to user roles and permissions.
- Sensitive user information and verification documents shall be protected from unauthorized access.
- Secure communication shall be used for the deployed application.
- Appropriate input validation and security controls shall be applied.

### 5.2 Performance

- The application should provide responsive navigation and user interactions.
- Search, scheduling-related operations, and donation status updates should perform efficiently.
- The original project requirement specifies a target response time of less than three seconds for relevant operations under suitable conditions.

### 5.3 Usability

- The interface shall be simple and understandable.
- The application shall support desktop and mobile-responsive layouts.
- Forms shall provide appropriate validation and feedback.
- Navigation shall be consistent across user roles.

### 5.4 Reliability

- The system shall maintain user, donation, verification, and notification records.
- Errors shall be handled without unnecessarily interrupting the application.
- Access to protected functionality shall be restricted to authorized users.

### 5.5 Maintainability

- The application shall use a modular architecture.
- Frontend and backend responsibilities shall be separated.
- APIs and database models shall be organized to support maintenance and future improvements.

---

## 6. Technology Stack

The project uses the MERN stack.

### 6.1 Frontend

- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Bootstrap 5
- Bootstrap Icons
- Inter font

### 6.2 Backend

- Node.js
- Express.js
- REST APIs

### 6.3 Database

- MongoDB Atlas
- Mongoose

### 6.4 Authentication and Security

- JSON Web Tokens (JWT)
- HTTP-only cookies
- CSRF protection
- Password hashing
- Role-based access control
- Security middleware

### 6.5 Notifications

- In-app notifications
- Email notifications through SMTP

### 6.6 Deployment

- AWS EC2
- Amazon Linux 2023
- Nginx
- DuckDNS
- HTTPS using Let's Encrypt

---

## 7. Data Requirements

The system maintains information related to the following major entities:

- Users
- Donations
- Categories
- Subcategories
- Notifications
- Complaints
- Feedback

### 7.1 User Information

User records include relevant registration, profile, role, account, and verification information.

### 7.2 Donation Information

Donation records include relevant donor, recipient, item, quantity, address, scheduling, and status information.

### 7.3 Verification Information

Verification records and documents are maintained for NGO and individual beneficiary registration and administrative review.

### 7.4 Notification Information

Notification records maintain relevant updates associated with users and platform activities.

### 7.5 Complaint and Feedback Information

Complaint and feedback records are maintained for administrative review and platform monitoring.

---

## 8. Project Scope and Limitations

### 8.1 Included in Phase 1

- Web-based donation and reuse platform.
- Donor registration and login.
- NGO registration and verification.
- Individual beneficiary registration and verification.
- Admin dashboard and management functionality.
- Donation creation and recipient selection.
- Donation acceptance and tracking.
- Address and collection coordination.
- In-app notifications.
- Email notifications.
- Category and subcategory management.
- Complaint and feedback functionality.
- Initial geographical focus on Nagpur, Maharashtra.

### 8.2 Excluded from Phase 1

- Native Android or iOS applications.
- Payment gateway integration.
- Cash collection or fundraising.
- Auctioning or resale of donated items.
- Platform-managed transportation or delivery.
- SMS notifications.
- AI-based donor-recipient matching.
- Advanced pickup route optimization.
- Gamification and reward systems.
- Integration with fundraising campaigns.
- Multi-city operational expansion.

---

## 9. Assumptions and Constraints

### 9.1 Assumptions

- Donors provide accurate information about donated items.
- NGOs and beneficiaries provide genuine registration information and required documents.
- Administrators review verification submissions.
- Donors and recipients coordinate the physical donation handover.
- Users have access to the internet and a compatible web browser.

### 9.2 Constraints

- The initial deployment focuses on Nagpur, Maharashtra.
- The platform is web-based.
- The platform does not handle payments or fundraising.
- Physical collection, transportation, and delivery are outside the platform's responsibility.
- The project is developed within the internship timeline and available resources.

---

## 10. Deployment and Accessibility

- The application is deployed on AWS EC2.
- Nginx is used to serve the frontend and handle web traffic.
- The backend runs as a managed system service.
- MongoDB Atlas is used for database hosting.
- DuckDNS provides the domain name.
- HTTPS is configured for secure access.

**Live Application:** https://daan-manch.duckdns.org/

---

## 11. Expected Outcomes

- A centralized platform for connecting donors and verified recipients.
- More organized donation request management.
- Improved visibility into donation progress.
- Better coordination between donors and recipients.
- Administrative control over verification and platform activities.
- Increased reuse of usable clothes and household items.
- Promotion of sustainability and community participation.

---

## 12. Future Enhancements

The following features may be considered for future versions:

- Native mobile applications.
- AI-based donor and beneficiary matching.
- Pickup scheduling optimization.
- Gamification and donor rewards.
- Integration with fundraising campaigns.
- Expansion to additional cities.

---

**End of Software Requirements Specification**
