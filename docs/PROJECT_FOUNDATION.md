
# Project Foundation

## 1. Project Identity

**Project Name:** Daan Manch
**Project Title:** Daan Manch – Donation & Reuse Platform for Clothes and Household Items
**Project Type:** Responsive Web Application
**Architecture:** MERN Stack
**Initial Operating City:** Nagpur, Maharashtra, India

**Tagline:** Give Again. Make a Difference.

## 2. Project Overview

Daan Manch is a web-based donation and reuse platform that provides a common place for donors, NGOs, orphanages and needy individuals to connect for donating and receiving reusable clothes and household items.

The platform allows donors to register, list reusable items, select a verified recipient, schedule a doorstep collection and track donation status.

NGOs and individual beneficiaries can register independently, submit verification documents, receive donation requests and manage collection and distribution updates after admin approval.

An administrator manages user verification, donations, categories, complaints, platform activities and reports.

Daan Manch acts as a platform that connects donors and recipients and facilitates donation coordination. It does not directly collect, transport or distribute donated items.

The primary purpose is to encourage reuse, reduce household waste and make the donation process more organized and transparent.

## 3. Problem Statement

People often have unused but reusable clothes and household items that could benefit others. However, donors may face difficulties finding genuine recipients, coordinating collections and knowing whether their donated items have reached the intended recipients.

Similarly, NGOs and needy individuals may struggle to connect with potential donors.

Daan Manch aims to address these problems through a centralized platform that connects donors with verified recipients and provides a simple donation tracking process.

## 4. Project Objectives

### 4.1 Primary Objectives

1. Provide a centralized platform for donating reusable clothes and household items.
2. Connect donors with verified NGOs and individual beneficiaries.
3. Allow donors to select their preferred recipient.
4. Facilitate doorstep collection scheduling between donors and recipients.
5. Allow recipients to update collection and distribution statuses.
6. Provide donation status tracking and history.
7. Allow administrators to verify and manage platform users.

### 4.2 Secondary Objectives

1. Maintain donor donation history.
2. Improve transparency through donation status updates.
3. Encourage recurring donations through optional reminders.
4. Collect donor feedback to evaluate platform experience.
5. Design the system to support additional cities in the future.
6. Encourage responsible reuse and reduce unnecessary household waste.

## 5. Project Scope

### 5.1 Included in Phase 1

- Donor registration, login and profile management.
- NGO registration and profile management.
- Individual beneficiary registration and profile management.
- Document submission for account verification.
- Admin-based NGO and beneficiary verification.
- Donation creation and item listing.
- Clothes and household item categories and subcategories.
- Multiple item types within one donation.
- Optional item photographs.
- Recipient selection by donors.
- Pickup address and schedule management.
- Pickup rescheduling by donors and recipients.
- Collection status updates.
- Distribution status updates.
- Donation history and tracking.
- In-app and email notifications.
- Optional recurring donation reminders.
- Donor feedback and ratings.
- Complaint submission and admin resolution.
- Admin dashboard and reports.
- Responsive web interface.

### 5.2 Excluded from Phase 1

- Online payments or payment gateways.
- Cash collection or money transfers.
- Fundraising or crowdfunding.
- Paid donation services or convenience fees.
- Automatic recurring donation creation.
- External courier, logistics or pickup agencies.
- Separate pickup agent accounts.
- Native Android or iOS applications.
- AI-based recipient matching.
- Advanced route optimization.
- Auction or resale functionality.
- WhatsApp, SMS and push notifications.
- Distribution proof upload or beneficiary-wise distribution records.

## 6. User Roles

The platform will have four primary roles.

### 6.1 Donor

A donor is a registered user who wants to donate reusable clothes or household items.

**Responsibilities and capabilities:**

- Register and log in.
- Manage personal profile.
- Add donation details and item information.
- Upload optional item photographs.
- Select one verified recipient per donation.
- Provide one pickup location per donation.
- Schedule and reschedule pickup.
- Track donation status.
- View donation history.
- Receive relevant notifications.
- Submit feedback after distribution.
- Submit complaints.
- Manage optional donation reminders.

### 6.2 NGO

An NGO is an organization that registers to receive donations for people in need.

**Responsibilities and capabilities:**

- Register an NGO account.
- Submit organizational and representative documents.
- Manage organization profile.
- Receive donation requests after admin approval.
- Accept donation requests.
- Coordinate and reschedule collection.
- Arrange collection through its own representative; no separate pickup account is required.
- Update collection and distribution statuses.
- View relevant donation history.
- Receive notifications.
- Submit complaints.

### 6.3 Individual Beneficiary

An individual beneficiary is a person who registers independently to receive donations.

**Responsibilities and capabilities:**

- Register an individual beneficiary account.
- Submit identity and address verification documents.
- Manage personal profile.
- Receive donation requests after admin approval.
- Accept donation requests.
- Collect donations personally.
- Reschedule pickup.
- Update collection and distribution statuses.
- View relevant donation history.
- Receive notifications.
- Submit complaints.

### 6.4 Administrator

The administrator manages and monitors the platform.

**Responsibilities and capabilities:**

- Access the admin dashboard.
- Review NGO and individual beneficiary registrations.
- Verify, approve or reject accounts.
- Suspend accounts when required.
- Manage users and their profiles.
- Manage donation categories and subcategories.
- Monitor donation requests and collection statuses.
- Monitor distribution updates.
- Manage complaints and their resolution.
- View reports and platform statistics.
- Monitor platform activities.

## 7. User Verification Policy

NGOs and individual beneficiaries must be verified by the administrator before accessing donation-receiving functionality.

### 7.1 NGO Verification Documents

- Organization Registration Certificate.
- Organization PAN Card.
- Organization Address Proof.
- Authorized Representative's Government ID Proof.
- Authorization Letter.

### 7.2 Individual Beneficiary Verification Documents

- One accepted Government Identity Proof.
- One accepted Current Address Proof.

Accepted identity documents may include Voter ID, Passport, Driving Licence or masked Aadhaar copy.

Accepted address documents may include Voter ID, masked Aadhaar, Passport, Driving Licence or a recent utility bill.

The platform will collect only the minimum necessary personal information. Full Aadhaar numbers will not be collected.

### 7.3 Account Verification Statuses

- Pending
- Approved
- Rejected
- Suspended

Only approved and active NGO and individual beneficiary accounts can receive donation requests.

## 8. Core Business Rules

1. Every donation must be associated with one donor.
2. Every donation must have exactly one selected recipient.
3. The selected recipient must be an approved and active NGO or individual beneficiary.
4. One donation can contain multiple item types.
5. Every donation has one pickup location.
6. Item photographs are optional.
7. Donated items must be clean, reusable and in acceptable condition.
8. Broken, torn or unusable items are not accepted.
9. Donors cannot edit or cancel donations after submission.
10. Recipients have an Accept action; no Reject action will be provided.
11. Requests remain Pending until accepted.
12. A reminder is sent if a request remains Pending for 24 hours. It remains Pending if there is no response.
13. Both donors and recipients can reschedule pickup.
14. NGO representatives collect donations on behalf of their NGO.
15. Individual beneficiaries collect their donations personally.
16. Recipients update collection and distribution statuses.
17. Distribution tracking is limited to a simple Distributed status.
18. Donors can rate their donation experience after distribution.
19. Recurring donations are supported through optional reminders, not automatic donation creation.
20. Essential transaction notifications remain enabled.
21. Optional donation reminders can be turned on or off.
22. Complaints can be submitted by donors, NGOs and individual beneficiaries.
23. Administrators manage and resolve all complaints.

## 9. Donation and Request Status Overview

The platform will maintain separate request and donation progress information.

### 9.1 Donation Request Statuses

- Pending
- Accepted

A donation request remains Pending until the selected recipient accepts it. No rejection or automatic cancellation action will be provided.

### 9.2 Donation Progress Milestones

The platform will maintain the following key milestones:

1. Donation Created
2. Request Accepted
3. Pickup Scheduled
4. Collected
5. Distributed

Important milestone timestamps will be maintained for donation tracking.

The detailed status-transition rules and database representation will be defined in the relevant architecture documents.

## 10. Notification Policy

The platform will support only:

- In-app notifications.
- Email notifications.

Notifications will be sent to the relevant users for events such as:

- New donation request.
- Donation request accepted.
- Pickup scheduled or rescheduled.
- Donation collected.
- Donation distributed.
- Pending request reminder.
- Complaint-related updates.

Essential transaction notifications cannot be disabled. Optional donation reminders can be disabled by the user.

## 11. Geographic Scope

The initial implementation will operate in **Nagpur, Maharashtra, India**.

The application will be designed so that additional cities can be introduced in the future without requiring major architectural changes.

Only Nagpur will be active in the initial implementation.

## 12. Technology Stack


| Layer             | Technology                              |
| ------------------- | ----------------------------------------- |
| Frontend          | React.js with Vite                      |
| UI Framework      | Bootstrap                               |
| Backend           | Node.js                                 |
| Backend Framework | Express.js                              |
| Database          | MongoDB Atlas                           |
| Architecture      | MERN                                    |
| API Communication | REST APIs                               |
| Notifications     | In-app and Email                        |
| Maps              | Leaflet with OpenStreetMap, if required |
| Deployment        | AWS EC2                                 |
| Domain            | DuckDNS                                 |
| Version Control   | Git and GitHub                          |

## 13. Non-Functional Requirements

### Performance

- Common application operations should respond efficiently.
- Donation status updates should become visible within 3 seconds under normal operating conditions.

### Security

- Secure authentication and password handling.
- Role-based access control.
- Protected administrative operations.
- Secure handling of verification documents.
- Minimum collection of personal information.
- Server-side validation and authorization.

### Usability

- Simple and beginner-friendly user interface.
- Clear navigation and understandable forms.
- Responsive design for desktop, tablet and mobile.

### Scalability

- Database and application architecture should support future expansion to additional cities.
- The application should support growth in users and donation records.

### Maintainability

- Organized frontend and backend code.
- Reusable components.
- Consistent API structure.
- Clear documentation.

## 14. Project Constraints and Assumptions

1. The project is a web application, not a native mobile application.
2. The initial operating city is Nagpur.
3. NGOs and individual beneficiaries must be verified by the administrator.
4. Donors are responsible for providing accurate donation and item information.
5. Recipients are responsible for collecting donations from donor pickup locations.
6. The platform coordinates donation requests and collection scheduling but does not directly provide transportation.
7. No money will be collected or transferred through the platform.
8. Notifications are restricted to in-app and email.
9. Development will follow the approved project requirements and available internship timeline.
10. Advanced features outside Phase 1 will not be included in the initial build.

## 15. Future Scope

The following features may be considered in future versions, subject to separate requirements and approval:

- Native mobile applications.
- AI-based donation and recipient matching.
- Pickup route optimization.
- Advanced analytics.
- Gamification and donor rewards.
- Additional cities and geographic expansion.

These features are not part of Phase 1.

## 16. SRS Compliance Principle

The original project SRS and the decisions finalized during project planning will be the primary references for implementation.

Every module, page, database collection, API and feature must be traceable to an approved requirement.

No additional feature should be introduced merely because it is available on the reference website or technically possible.

If a conflict or ambiguity is discovered during implementation, it must be resolved against the approved requirements before development proceeds.
