
# Daan Manch — Feature & Module Breakdown

**Project:** Daan Manch – Donation & Reuse Platform for Clothes and Household Items
**Document:** Feature & Module Breakdown
**Document Number:** 02 of 10
**Project Phase:** Phase 1
**Technology Stack:** MERN (MongoDB, Express.js, React.js + Vite, Node.js)
**Styling:** Bootstrap
**Initial Operating City:** Nagpur, Maharashtra, India
**Status:** Final

---

## 1. Document Purpose

This document defines the functional modules and features of Daan Manch for each user role.

It explains:

- What each user role can do.
- Which modules are available to each role.
- What actions are permitted or restricted.
- How donation requests and collection activities work.
- What business rules must be followed.
- Which notifications and administrative functions are required.

This document will serve as the functional reference during frontend and backend development.

All features must remain within the approved Phase 1 scope and the original project SRS.

---

## 2. User Roles

Daan Manch will have four primary user roles:


| Role                   | Description                                                                                                                                      |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Donor                  | An individual who lists clothes or household items and donates them to an eligible recipient.                                                    |
| NGO                    | A registered and admin-verified organization that can receive donation requests and collect donated items through its authorized representative. |
| Individual Beneficiary | An individual who registers, gets verified by the Admin, and can directly receive donations.                                                     |
| Administrator          | The platform administrator responsible for verification, platform management, monitoring, complaints, and reports.                               |

### 2.1 Role-Based Access

- Every registered user must have an assigned role.
- Users can access only the features permitted for their role.
- NGO and Individual Beneficiary accounts must be approved by the Admin before they can receive donation requests.
- Donors can use donation-related features after successful registration and login.
- Only the Administrator can approve, reject, or suspend recipient accounts.
- No separate pickup-agent, courier, logistics-provider, or third-party verification role will be created.

---

# 3. Donor Module

The Donor module allows individuals to list usable clothes and household items, select an eligible recipient, schedule doorstep pickup, and monitor their donations.

## 3.1 Donor Registration and Authentication

**Features:**

- Register using basic personal details.
- Provide name, email address, mobile number, and password.
- Log in using registered credentials.
- Log out securely.
- Access the donor account after successful authentication.
- Change password when required.

**Business Rules:**

- Email address must be unique.
- Required fields must be validated.
- Passwords must be stored securely using password hashing.
- Users must authenticate before accessing protected donor features.

## 3.2 Donor Profile Management

**Features:**

- View personal profile information.
- Update permitted personal details.
- Manage contact information.
- Add and manage pickup addresses.
- Select an available pickup address while creating a donation.

**Business Rules:**

- A valid pickup address is required before submitting a donation.
- Pickup addresses must belong to the logged-in donor.
- Updating profile information must not modify previously submitted donation records.

## 3.3 Donation Creation and Item Listing

**Features:**

- Start a new donation.
- Select one or more available item categories and subcategories.
- Enter item quantity and other required item details.
- Add an optional description.
- Upload item photographs optionally.
- Review donation information before submission.
- Select exactly one recipient for the donation.
- Select one pickup location.
- Submit the donation request.

**Supported Donation Categories:**

The platform will support clothes and household items.

The category and subcategory structure will be managed by the Administrator. Only active categories and subcategories will be available during donation creation.

**Business Rules:**

- One donation can contain multiple item types.
- One donation must have exactly one recipient.
- The recipient must be either an approved NGO or an approved Individual Beneficiary.
- One donation must have exactly one pickup location.
- Item quantity and required item details must be valid.
- Item photographs are optional.
- Only active categories and subcategories can be selected.
- The donor must review the information before submission.
- Once submitted, the donor cannot edit or cancel the donation.
- The submitted donation record must retain its original information.

## 3.4 Recipient Selection

**Features:**

- View eligible, approved NGOs.
- View eligible, approved Individual Beneficiaries.
- View relevant recipient information.
- Select one recipient for a donation.

**Business Rules:**

- Only approved and active recipient accounts can receive donation requests.
- Pending, rejected, and suspended accounts must not appear as eligible recipients.
- A donation can be assigned to only one recipient.
- The donor must select the recipient before submitting the donation.
- Recipient selection must not automatically create or submit a donation without donor confirmation.

## 3.5 Pickup Scheduling

**Features:**

- Select a preferred pickup date.
- Select an available pickup time slot.
- Submit the preferred pickup schedule.
- View the current pickup schedule.
- Reschedule pickup when required.

**Business Rules:**

- Pickup scheduling is associated with the submitted donation.
- The donor can reschedule the pickup.
- The recipient can also reschedule the pickup.
- Updated pickup information must be visible to the relevant parties.
- The platform facilitates coordination; it does not provide or operate its own transportation service.
- No separate pickup-agent account or logistics-provider module will be created.

## 3.6 Donation Tracking

**Features:**

- View submitted donations.
- View the current status of each donation.
- View relevant pickup schedule information.
- Track progress from donation creation to distribution.
- View updates related to acceptance, pickup, collection, and distribution.

**Donation Progress Milestones:**

1. Donation Created
2. Request Accepted
3. Pickup Scheduled
4. Collected
5. Distributed

**Business Rules:**

- Donors can view only their own donation records.
- Status changes must be reflected in the donor's tracking view.
- The donor must not be shown unnecessary private information about the recipient.
- The donor cannot directly modify donation status.
- Donation status updates must be performed through authorized recipient or administrative actions, according to the defined workflow.

## 3.7 Donation History

**Features:**

- View previous and current donations.
- View donation details.
- View item information and selected recipient.
- View relevant pickup and donation progress information.
- Identify completed donations.

**Business Rules:**

- Donation history must be linked to the logged-in donor.
- Previous donation records must remain available for reference.
- Users must not be able to access another donor's history.

## 3.8 Recurring Donation Reminders

**Features:**

- Enable or disable optional recurring donation reminders.
- Receive reminders suggesting that the donor may donate again.
- Use a suggested reminder interval of approximately three months.

**Business Rules:**

- Recurring donation is a reminder feature only.
- The system must not automatically create a donation.
- The donor must independently decide whether to donate again.
- The donor must choose the items, recipient, and pickup schedule for every new donation.
- Optional recurring reminders can be disabled.
- Essential transaction notifications must remain enabled.

## 3.9 Donation Feedback

**Features:**

- Submit a rating after a donation has been distributed.
- Provide a rating from 1 to 5 stars.
- Rate the overall donation experience.

**Business Rules:**

- Only the donor associated with the donation can submit its feedback.
- Feedback is available only after the donation reaches Distributed status.
- Rating must be between 1 and 5.
- Feedback is associated with the relevant donation.
- The feedback feature is for rating the overall donation experience, not for making payments or monetary contributions.

---

# 4. NGO Module

The NGO module allows registered organizations to create an account, complete verification, receive donation requests, coordinate pickup, and update collection and distribution progress.

## 4.1 NGO Registration

**Features:**

- Register as an NGO.
- Provide organization details.
- Provide authorized representative details.
- Enter contact information.
- Provide the organization's address and operating location.
- Upload required verification documents.
- Submit the registration for Admin verification.

**Required Verification Documents:**

1. Organization Registration Certificate (Trust, Society, or Section 8 registration).
2. Organization PAN.
3. Organization Address Proof.
4. Authorized Representative Government ID.
5. Authorization Letter.

**Business Rules:**

- Required registration information must be provided.
- Required documents must be uploaded before submitting the verification request.
- The NGO account must initially remain in Pending status.
- An NGO cannot receive donation requests until its account is approved.
- 80G certificate, FCRA registration, bank details, and payment information are not mandatory.
- Documents must be accessible only to authorized users, particularly the Admin.

## 4.2 NGO Authentication and Profile Management

**Features:**

- Log in after successful registration and account approval.
- View organization profile information.
- Update permitted organization details.
- Update contact information.
- Manage relevant organization information.

**Business Rules:**

- NGO access must be restricted according to account status.
- Suspended or rejected accounts must not receive new donation requests.
- Changes to important organization information may require Admin review.
- Verification documents must not be publicly accessible.

## 4.3 Donation Request Management

**Features:**

- View donation requests assigned to the NGO.
- Open and review request details.
- View donated item information and quantities.
- View relevant donor-provided pickup information.
- Accept a donation request.

**Business Rules:**

- An NGO can view only requests assigned to its own organization.
- Only approved and active NGOs can receive requests.
- The NGO has an Accept action only.
- No Reject action will be provided.
- If the NGO does not respond, the request remains Pending.
- A pending request must not be automatically rejected or reassigned.
- One reminder notification will be sent after 24 hours if the request remains unanswered.

## 4.4 Pickup Coordination and Rescheduling

**Features:**

- View the preferred pickup schedule.
- Coordinate the pickup with the donor.
- Reschedule the pickup when necessary.
- View updated pickup information.

**Business Rules:**

- Both donor and recipient can reschedule the pickup.
- Updated schedules must be visible to the relevant parties.
- The NGO is responsible for coordinating collection through its authorized representative.
- The platform does not assign or manage independent pickup agents.
- The NGO must not access unrelated donor addresses or donation information.

## 4.5 Collection Management

**Features:**

- View accepted donation requests.
- Update the donation status to Collected after physically receiving the items.
- View collection-related information.
- Maintain accurate collection progress.

**Business Rules:**

- Only the assigned NGO can update collection status for its donation.
- Collection status must be updated only after the items have actually been received.
- A donation must be accepted before it can proceed to collection.
- The system must maintain the correct donation progress sequence.

## 4.6 Distribution Management

**Features:**

- Update the donation status to Distributed after the donated items have been distributed.
- View distribution-related donation records.
- Monitor the distribution status of received donations.

**Business Rules:**

- Only the assigned NGO can update distribution status for its donation.
- A donation can be marked Distributed only after it has been Collected.
- Distribution tracking is limited to a simple Distributed status.
- No beneficiary-wise distribution records are required.
- No distribution proof uploads or detailed distribution reports are required in Phase 1.

## 4.7 NGO Donation History

**Features:**

- View assigned donation requests.
- View accepted donations.
- View collected donations.
- View distributed donations.
- View relevant donation details and progress.

**Business Rules:**

- NGO records must remain restricted to the relevant organization.
- NGOs must not access another NGO's donation records.

## 4.8 NGO Complaints

**Features:**

- Submit a complaint to the Administrator.
- Describe the issue.
- Optionally attach a supporting photograph or document.
- View submitted complaint details.
- Track complaint resolution status.

**Business Rules:**

- NGOs can access only their own complaints.
- Complaints are managed and resolved by the Administrator.
- NGO users cannot directly change complaint status.

---

# 5. Individual Beneficiary Module

The Individual Beneficiary module allows eligible individuals to register independently, complete Admin verification, receive donation requests, coordinate collection, and update donation progress.

## 5.1 Individual Beneficiary Registration

**Features:**

- Register independently as an Individual Beneficiary.
- Provide personal details.
- Provide contact information.
- Enter the current residential address.
- Upload required identity and address documents.
- Submit the registration for Admin verification.

**Required Verification Documents:**

1. One accepted Government Identity Proof.
2. One current Address Proof.

**Accepted Identity Proofs:**

- Voter ID
- Passport
- Driving Licence
- Masked Aadhaar

**Accepted Address Proofs:**

- Voter ID
- Passport
- Driving Licence
- Recent utility bill

**Business Rules:**

- The applicant must provide one valid identity proof and one current address proof.
- Full Aadhaar numbers must not be collected.
- Only the minimum personal information necessary for verification should be stored.
- The account must remain in Pending status until Admin approval.
- An unapproved beneficiary cannot receive donation requests.

## 5.2 Beneficiary Authentication and Profile Management

**Features:**

- Log in after successful registration.
- View personal profile details.
- Update permitted personal information.
- Update contact information.
- Manage relevant address information.

**Business Rules:**

- Access must follow the beneficiary account status.
- Suspended or rejected accounts cannot receive new donation requests.
- Changes to important verified details may require Admin review.
- Private identity and address documents must not be publicly accessible.

## 5.3 Donation Request Management

**Features:**

- View donation requests assigned to the beneficiary.
- Review donated item details and quantities.
- View relevant pickup information.
- Accept a donation request.

**Business Rules:**

- A beneficiary can view only requests assigned to their account.
- Only approved and active beneficiaries can receive donation requests.
- The beneficiary has an Accept action only.
- No Reject action will be provided.
- If the beneficiary does not respond, the request remains Pending.
- A pending request must not be automatically rejected or reassigned.
- One reminder notification will be sent after 24 hours if the request remains unanswered.

## 5.4 Pickup Coordination and Rescheduling

**Features:**

- View the preferred pickup schedule.
- Coordinate collection with the donor.
- Reschedule pickup when necessary.
- View updated pickup information.

**Business Rules:**

- Both donor and beneficiary can reschedule pickup.
- Updated schedule information must be visible to the relevant parties.
- The individual beneficiary is responsible for personally collecting the donated items.
- No separate pickup-agent or logistics-provider account will be created.

## 5.5 Collection Management

**Features:**

- View accepted donation requests.
- Update the donation status to Collected after physically receiving the donated items.
- View collection-related information.

**Business Rules:**

- Only the assigned beneficiary can update collection status for their donation.
- Collection status must be updated only after receiving the items.
- The donation must be accepted before collection.

## 5.6 Distribution Management

**Features:**

- Update the donation status to Distributed after the items have been used or passed on to the intended recipients, where applicable.
- View relevant donation progress.

**Business Rules:**

- Only the assigned beneficiary can update distribution status for their donation.
- A donation can be marked Distributed only after it has been Collected.
- Distribution tracking is limited to the simple Distributed status.
- No beneficiary-wise distribution records or proof uploads are required in Phase 1.

## 5.7 Beneficiary Donation History

**Features:**

- View received donation requests.
- View accepted donations.
- View collected donations.
- View distributed donations.
- View relevant donation information and progress.

**Business Rules:**

- Beneficiaries can access only their own donation records.
- One beneficiary must not be able to view another beneficiary's private records.

## 5.8 Beneficiary Complaints

**Features:**

- Submit complaints to the Administrator.
- Describe an issue.
- Optionally attach a photograph or document.
- View submitted complaints.
- Track complaint resolution status.

**Business Rules:**

- Beneficiaries can access only their own complaints.
- All complaints are managed by the Administrator.
- Beneficiaries cannot directly change complaint status.

---

# 6. Administrator Module

The Administrator module provides centralized control over user verification, platform operations, donation monitoring, categories, complaints, and reports.

## 6.1 Admin Authentication and Access Control

**Features:**

- Secure Admin login.
- Access the administrative functions.
- Log out securely.
- Access administrative records and management features.

**Business Rules:**

- Administrative features must be accessible only to authorized Admin accounts.
- Donor, NGO, and Individual Beneficiary accounts must not access Admin functionality.
- Administrative actions must be protected through role-based authorization.

## 6.2 Dashboard and Overview

**Features:**

- View total registered donors.
- View total registered NGOs.
- View total registered Individual Beneficiaries.
- View total donations.
- View pending verification requests.
- View donation progress summaries.
- View relevant platform activity summaries.

**Business Rules:**

- Dashboard figures must be based on actual platform records.
- Summary information must reflect the current platform data.
- Admin must be able to identify pending work and important platform activity.

## 6.3 Donor Management

**Features:**

- View registered donors.
- View donor account details.
- Search and filter donor records.
- View relevant donation history.
- Manage donor account status when necessary.

**Business Rules:**

- Admin can monitor donor accounts for platform administration.
- Donor account information must remain protected from unauthorized access.
- Admin actions must not unnecessarily modify historical donation records.

## 6.4 NGO Verification and Management

**Features:**

- View NGO registration requests.
- Review organization details.
- Review uploaded verification documents.
- Approve NGO registration.
- Reject NGO registration.
- Suspend an approved NGO account when necessary.
- View NGO verification status.
- View registered NGO information.

**Verification Statuses:**

- Pending
- Approved
- Rejected
- Suspended

**Business Rules:**

- Only the Admin can approve, reject, or suspend NGO accounts.
- The Admin must review the required documents before approval.
- Rejected or suspended NGOs cannot receive new donation requests.
- Verification status must be reflected in the NGO account.
- The NGO must receive an appropriate notification when its verification status changes.

## 6.5 Individual Beneficiary Verification and Management

**Features:**

- View Individual Beneficiary registration requests.
- Review personal registration details.
- Review submitted identity documents.
- Review submitted address proof.
- Approve beneficiary registration.
- Reject beneficiary registration.
- Suspend an approved beneficiary account when necessary.
- View verification status and account details.

**Verification Statuses:**

- Pending
- Approved
- Rejected
- Suspended

**Business Rules:**

- Only the Admin can approve, reject, or suspend beneficiary accounts.
- Both identity proof and address proof must be reviewed.
- Full Aadhaar numbers must not be collected or required.
- Rejected or suspended beneficiaries cannot receive new donation requests.
- Verification decisions must be reflected in the beneficiary account.
- The beneficiary must receive an appropriate notification when verification status changes.

## 6.6 Category and Subcategory Management

**Features:**

- View available donation categories.
- Add new categories.
- Edit existing categories.
- Activate or deactivate categories.
- Add subcategories.
- Edit subcategories.
- Activate or deactivate subcategories.

**Business Rules:**

- Only Admin can manage donation categories and subcategories.
- Donors can select only active categories and subcategories.
- Existing donation records must retain their original category information.
- Deactivated categories must not be available for new donation submissions.

## 6.7 Donation Management and Monitoring

**Features:**

- View all platform donations.
- View donation details.
- Search and filter donation records.
- Monitor donation request statuses.
- Monitor pickup schedules.
- Monitor collection progress.
- Monitor distribution progress.
- Identify pending and delayed requests.

**Business Rules:**

- Admin can monitor all donation records.
- Admin monitoring must not bypass the defined role-based workflow.
- Admin must not be treated as the donor, NGO, or beneficiary.
- Donation records must retain their history and relevant status information.

## 6.8 Complaint Management

**Features:**

- View complaints submitted by donors.
- View complaints submitted by NGOs.
- View complaints submitted by Individual Beneficiaries.
- Open and review complaint details.
- View optional supporting attachments.
- Update complaint status.
- Manage and resolve complaints.

**Complaint Statuses:**

- Pending
- In Progress
- Resolved

**Business Rules:**

- Admin is responsible for managing and resolving all platform complaints.
- Admin can update complaint status.
- Complaint status changes must be visible to the complaint's submitter.
- Supporting attachments must be accessible only to authorized users.
- Complaint records must remain available for administrative reference.

## 6.9 Feedback Management

**Features:**

- View feedback submitted by donors.
- View donation-related ratings.
- Review overall donation experience ratings.
- Monitor feedback trends.

**Business Rules:**

- Only donors can submit donation feedback.
- Feedback can be submitted only after the donation is Distributed.
- Ratings must be between 1 and 5 stars.
- Admin can view and monitor feedback but must not alter the donor's original rating.

## 6.10 Reports and Platform Monitoring

**Features:**

- View donation statistics.
- View total donations.
- View donations by status.
- View recipient-related donation summaries.
- View registration and verification summaries.
- View complaint summaries.
- View feedback summaries.

**Business Rules:**

- Reports must be based on actual stored platform data.
- Reports must not expose unnecessary personal or verification-document information.
- Phase 1 reporting will focus on basic platform statistics and summaries.
- Advanced analytics and predictive reporting are outside the initial scope.

---

# 7. Shared Platform Modules

These modules support multiple user roles and common platform functionality.

## 7.1 Authentication and Authorization

**Features:**

- User registration and login.
- Secure password storage.
- Role-based access control.
- Protected access to role-specific functionality.
- Secure logout.
- Password change functionality.

**Business Rules:**

- Every authenticated user must have a valid role.
- Backend authorization must be enforced for protected operations.
- Frontend route protection alone is not sufficient.
- Users must not access another user's private records by changing identifiers or URLs.
- Verification status must be checked before allowing recipient-specific operations.

## 7.2 Notification Management

Daan Manch will support two notification channels:

1. In-app notifications.
2. Email notifications.

**Notification Events:**


| Event                                 | Recipient                                |
| --------------------------------------- | ------------------------------------------ |
| Registration submitted                | Relevant registered user                 |
| NGO/beneficiary verification approved | Relevant recipient account               |
| NGO/beneficiary verification rejected | Relevant recipient account               |
| Account suspended                     | Relevant recipient account               |
| Donation request created              | Selected NGO or beneficiary              |
| Donation request accepted             | Donor                                    |
| No response after 24 hours            | Selected NGO or beneficiary              |
| Pickup schedule created or changed    | Donor and selected recipient             |
| Donation marked Collected             | Donor                                    |
| Donation marked Distributed           | Donor                                    |
| Complaint submitted                   | Relevant submitter; Admin for management |
| Complaint status changed              | Complaint submitter                      |
| Recurring donation reminder           | Donor, if enabled                        |

**Business Rules:**

- Essential transaction notifications must always remain enabled.
- Optional recurring donation reminders can be disabled.
- The 24-hour pending-request reminder must be sent only once for the unanswered request.
- Notifications must be associated with the correct user and relevant donation or complaint.
- WhatsApp, SMS, and push notifications are not part of Phase 1.

## 7.3 File and Document Upload

**Features:**

- Upload NGO verification documents.
- Upload Individual Beneficiary verification documents.
- Upload optional donation item photographs.
- Upload optional complaint attachments.

**Business Rules:**

- Uploaded files must be validated.
- File type and size restrictions must be enforced.
- Verification documents must remain private.
- Donation photographs and complaint attachments must be accessible only according to their relevant permissions.
- Users must not be able to access private files belonging to other users without authorization.

## 7.4 Geographic and Pickup Location Support

**Features:**

- Store donor pickup addresses.
- Store NGO and beneficiary addresses.
- Support pickup coordination using address information.
- Support the initial Nagpur operating area.

**Business Rules:**

- Only Nagpur will be active during Phase 1.
- The system should be designed to support additional cities in the future.
- Optional map display may use Leaflet with OpenStreetMap.
- Paid Google Maps API integration is not required.
- Map integration must not be treated as a replacement for the actual pickup address.

---

# 8. Donation Request and Progress Workflow

This section defines the common workflow followed by donors and recipients.

## 8.1 Donation Creation

1. Donor logs in.
2. Donor selects one or more item categories and subcategories.
3. Donor enters item details and quantities.
4. Donor optionally uploads item photographs.
5. Donor selects exactly one approved NGO or Individual Beneficiary.
6. Donor selects one pickup location.
7. Donor selects a preferred pickup date and time.
8. Donor reviews and submits the donation.
9. The system creates the donation record with a Pending request status.
10. The selected recipient receives an in-app and email notification.

## 8.2 Recipient Response

1. The selected recipient opens the donation request.
2. The recipient reviews the donation information.
3. The recipient can accept the request.
4. Once accepted, the request status changes to Accepted.
5. The donor receives a notification.
6. If the recipient does not respond, the request remains Pending.
7. One reminder is sent after 24 hours if the request is still Pending.

**Important:** There is no Reject action, automatic rejection, or automatic reassignment.

## 8.3 Pickup Scheduling

1. Donor and recipient coordinate the preferred pickup schedule.
2. The pickup date and time are recorded.
3. The donation progresses to Pickup Scheduled.
4. Either the donor or recipient can reschedule the pickup.
5. Relevant parties receive an update when the schedule changes.

## 8.4 Collection

1. The NGO representative or individual beneficiary physically receives the donated items.
2. The assigned recipient updates the donation status to Collected.
3. The donor receives a notification.
4. The collection update becomes visible in donation tracking.

## 8.5 Distribution

1. The recipient uses or distributes the collected items as appropriate.
2. The assigned recipient updates the donation status to Distributed.
3. The donor receives a notification.
4. The donation becomes eligible for donor feedback.

## 8.6 Donation Progress Summary


| Progress Milestone | Meaning                                              |
| -------------------- | ------------------------------------------------------ |
| Donation Created   | Donor has successfully submitted the donation.       |
| Request Accepted   | Selected recipient has accepted the request.         |
| Pickup Scheduled   | Pickup date and time have been recorded.             |
| Collected          | Recipient has physically received the donated items. |
| Distributed        | Recipient has marked the donation as distributed.    |

**Request Statuses:** Pending, Accepted.

**Donation Progress Milestones:** Donation Created, Request Accepted, Pickup Scheduled, Collected, Distributed.

These represent two related but distinct aspects of the donation workflow and must not be treated as interchangeable status values.

---

# 9. Complaint and Feedback Workflows

## 9.1 Complaint Workflow

1. Donor, NGO, or Individual Beneficiary submits a complaint.
2. The user describes the issue.
3. The user can optionally attach a supporting photograph or document.
4. The complaint is recorded with Pending status.
5. Admin reviews the complaint.
6. Admin can change its status to In Progress.
7. After resolving the issue, Admin changes the status to Resolved.
8. The complaint submitter receives relevant status notifications.

**Complaint Statuses:**

- Pending
- In Progress
- Resolved

## 9.2 Feedback Workflow

1. Donation reaches Distributed status.
2. Donor receives an option to submit feedback.
3. Donor selects a rating between 1 and 5 stars.
4. Feedback is submitted and associated with the donation.
5. Admin can review feedback for platform monitoring.

Only the donor associated with the donation can submit its feedback.

---

# 10. Role and Permission Summary


| Feature / Action                      | Donor                   | NGO                     | Individual Beneficiary  | Admin               |
| --------------------------------------- | ------------------------- | ------------------------- | ------------------------- | --------------------- |
| Register account                      | Yes                     | Yes                     | Yes                     | Admin account only  |
| Manage own profile                    | Yes                     | Yes                     | Yes                     | Manage user records |
| Submit donation                       | Yes                     | No                      | No                      | No                  |
| Select recipient                      | Yes                     | No                      | No                      | No                  |
| View assigned donation requests       | No                      | Yes                     | Yes                     | All                 |
| Accept donation request               | No                      | Yes                     | Yes                     | Monitoring          |
| Reject donation request               | No                      | No                      | No                      | No                  |
| Reschedule pickup                     | Yes                     | Yes                     | Yes                     | Monitoring          |
| Update Collected status               | No                      | Yes, assigned donations | Yes, assigned donations | Monitoring          |
| Update Distributed status             | No                      | Yes, assigned donations | Yes, assigned donations | Monitoring          |
| View own donation history             | Yes                     | Yes                     | Yes                     | All records         |
| Submit donation feedback              | Yes, after distribution | No                      | No                      | No                  |
| Submit complaint                      | Yes                     | Yes                     | Yes                     | No                  |
| Manage complaint status               | No                      | No                      | No                      | Yes                 |
| Verify NGO account                    | No                      | No                      | No                      | Yes                 |
| Verify Individual Beneficiary account | No                      | No                      | No                      | Yes                 |
| Manage categories                     | No                      | No                      | No                      | Yes                 |
| View platform reports                 | No                      | No                      | No                      | Yes                 |
| View platform-wide donations          | No                      | No                      | No                      | Yes                 |

**Note:** Admin monitoring access does not mean that Admin can impersonate users or perform their normal workflow actions.

---

# 11. Global Business Rules

The following rules apply across the entire platform:

1. One donation must have exactly one donor, exactly one recipient, and one pickup location.
2. A donation can contain multiple item types.
3. A recipient must be an approved and active NGO or Individual Beneficiary.
4. Donors cannot edit or cancel submitted donations.
5. Recipients can Accept donation requests but cannot Reject them.
6. Unanswered requests remain Pending.
7. One reminder is sent after 24 hours for an unanswered request.
8. Donor and recipient can reschedule pickup.
9. NGOs collect through their authorized representatives.
10. Individual Beneficiaries collect personally.
11. Only the assigned recipient can update its donation's Collected and Distributed milestones.
12. Distribution tracking is limited to the Distributed status.
13. Feedback is available only to the donor after distribution.
14. Only Admin can verify, reject, or suspend NGO and Individual Beneficiary accounts.
15. Only Admin manages and resolves complaints.
16. Essential transaction notifications cannot be disabled.
17. Optional recurring donation reminders can be disabled.
18. Recurring donation reminders must never create donations automatically.
19. No payments or monetary transactions are supported.
20. Nagpur is the only active operating city during Phase 1.
21. User data and verification documents must be protected through role-based access control.
22. Historical donation information must remain available for authorized reference.

---

# 12. Explicit Phase 1 Exclusions

The following features will not be developed in Phase 1:

- Online payments or payment gateways.
- Cash collection or money transfers.
- Fundraising, crowdfunding, or financial donations.
- Convenience fees or platform charges.
- WhatsApp, SMS, or push notifications.
- Automatic donation creation through recurring reminders.
- Automatic recipient matching or AI-based matching.
- Automatic request rejection or recipient reassignment.
- Donor editing or cancellation of submitted donations.
- Reject action for NGO or Individual Beneficiary donation requests.
- Separate pickup-agent accounts.
- Third-party courier or logistics-provider integration.
- Third-party verification agency integration.
- NGO bank account or payment management.
- Mandatory 80G or FCRA verification.
- Beneficiary-wise distribution records.
- Distribution proof uploads.
- Advanced analytics or predictive reports.
- AI-based item recognition.
- Pickup route optimization.
- Gamification, rewards, or points.
- Dedicated mobile applications.
- Advanced real-time map tracking.

These exclusions must be respected even if similar features are available on the reference platform Share At Door Step.

---

# 13. SRS Compliance

The functional modules in this document are organized around the project SRS requirements:


| SRS Requirement Area                                 | Covered Modules                                 |
| ------------------------------------------------------ | ------------------------------------------------- |
| Donor registration and profile                       | Donor Registration, Profile Management          |
| Item listing and donation                            | Donation Creation and Item Listing              |
| Recipient selection                                  | Recipient Selection                             |
| Doorstep pickup scheduling                           | Pickup Scheduling and Coordination              |
| Donation tracking                                    | Donation Tracking and Progress Workflow         |
| Donation history                                     | Donor, NGO, and Beneficiary History             |
| NGO registration and verification                    | NGO Registration and Admin Verification         |
| Individual beneficiary registration and verification | Beneficiary Registration and Admin Verification |
| Request acceptance                                   | NGO and Beneficiary Request Management          |
| Collection and distribution                          | Collection and Distribution Management          |
| Admin management                                     | Dashboard, User Management, Donation Monitoring |
| Category management                                  | Category and Subcategory Management             |
| Complaints and disputes                              | Complaint Management                            |
| Reports                                              | Reports and Platform Monitoring                 |
| Notifications                                        | Notification Management                         |
| Security and access control                          | Authentication, Authorization, File Privacy     |

All implementation decisions must remain consistent with the original SRS and the finalized decisions documented in `PROJECT_FOUNDATION.md`.

---
