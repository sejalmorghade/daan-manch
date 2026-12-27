
# Daan Manch — Database Architecture

**Project:** Daan Manch – Donation & Reuse Platform for Clothes and Household Items
**Database:** MongoDB Atlas
**ODM:** Mongoose
**Backend:** Node.js + Express.js
**Architecture:** Document-oriented NoSQL database

---

## 1. Database Overview

Daan Manch uses MongoDB Atlas to store user accounts, recipient verification details, donation requests, item information, notifications, complaints, feedback, and donation categories.

Mongoose will be used as the Object Data Modeling (ODM) library to define schemas, validate data, manage relationships, and interact with MongoDB.

### Database Design Principles

- Use one common `users` collection for all user roles.
- Use separate collections for independently managed data.
- Use references (`ObjectId`) where documents are related.
- Embed data that belongs exclusively to a parent record, such as donation items and pickup details.
- Store uploaded file metadata and storage references in MongoDB, not the actual file binary.
- Apply server-side validation and role-based access control.
- Use timestamps to track record creation and updates.
- Design the database to support future multi-city expansion.

### Initial Operating Location

- Country: India
- State: Maharashtra
- City: Nagpur

Only Nagpur will be enabled during Phase 1. Address schemas will retain a city field so additional cities can be supported later without redesigning the database.

---

## 2. Database Collections

The database will contain the following primary collections:


| Collection      | Purpose                                                       |
| ----------------- | --------------------------------------------------------------- |
| `users`         | Stores donor, NGO, beneficiary, and admin accounts            |
| `donations`     | Stores donation requests, items, pickup details, and progress |
| `categories`    | Stores admin-managed donation categories                      |
| `subcategories` | Stores subcategories linked to categories                     |
| `notifications` | Stores in-app notifications                                   |
| `complaints`    | Stores complaints submitted by platform users                 |
| `feedbacks`     | Stores donor ratings for completed donations                  |

### Collection Design Approach

Role-specific information will be stored inside the common `users` collection. Separate user collections for donors, NGOs, beneficiaries, and admins will not be created.

Donation items and pickup information will be embedded inside the `donations` document because they belong to a particular donation and do not need independent collections.

---

## 3. Users Collection

**Collection:** `users`

The users collection stores authentication information, common profile details, role-specific information, and recipient verification records.

### 3.1 Common Fields


| Field           | Data Type | Required | Description                     |
| ----------------- | ----------- | ---------- | --------------------------------- |
| `_id`           | ObjectId  | Auto     | Unique user ID                  |
| `fullName`      | String    | Yes      | User's full name                |
| `email`         | String    | Yes      | Unique email address            |
| `password`      | String    | Yes      | Securely hashed password        |
| `phone`         | String    | Yes      | Contact number                  |
| `role`          | String    | Yes      | donor, ngo, beneficiary, admin  |
| `accountStatus` | String    | Yes      | active or suspended             |
| `profileImage`  | String    | No       | Profile image storage reference |
| `createdAt`     | Date      | Auto     | Account creation date           |
| `updatedAt`     | Date      | Auto     | Last profile update             |

Email addresses will be normalized before storage and compared without case sensitivity.

### 3.2 Donor Profile Fields

Donor-specific information will be stored in a nested `donorProfile` object.


| Field                                   | Data Type | Required         | Description                  |
| ----------------------------------------- | ----------- | ------------------ | ------------------------------ |
| `donorProfile.addresses`                | Array     | No               | Saved donor pickup addresses |
| `donorProfile.addresses[].label`        | String    | No               | Home, Office, or Other       |
| `donorProfile.addresses[].fullAddress`  | String    | Yes, per address | Complete address             |
| `donorProfile.addresses[].landmark`     | String    | No               | Nearby landmark              |
| `donorProfile.addresses[].city`         | String    | Yes, per address | City                         |
| `donorProfile.addresses[].state`        | String    | Yes, per address | State                        |
| `donorProfile.addresses[].postalCode`   | String    | Yes, per address | PIN code                     |
| `donorProfile.addresses[].isDefault`    | Boolean   | No               | Default address indicator    |
| `donorProfile.reminders.enabled`        | Boolean   | No               | Optional recurring reminders |
| `donorProfile.reminders.intervalMonths` | Number    | No               | Reminder interval; default 3 |

The donor can save multiple addresses and select one when creating a donation.

Recurring reminders are optional. They only remind donors to consider donating again; they do not automatically create donation requests.

### 3.3 NGO Profile Fields

NGO-specific information will be stored in a nested `ngoProfile` object.


| Field                            | Data Type | Required    | Description                            |
| ---------------------------------- | ----------- | ------------- | ---------------------------------------- |
| `ngoProfile.organizationName`    | String    | Yes         | Registered organization name           |
| `ngoProfile.registrationType`    | String    | Yes         | Trust, Society, or Section 8           |
| `ngoProfile.registrationNumber`  | String    | Yes         | Organization registration number       |
| `ngoProfile.description`         | String    | No          | Organization description               |
| `ngoProfile.address.fullAddress` | String    | Yes         | Organization address                   |
| `ngoProfile.address.landmark`    | String    | No          | Nearby landmark                        |
| `ngoProfile.address.city`        | String    | Yes         | City                                   |
| `ngoProfile.address.state`       | String    | Yes         | State                                  |
| `ngoProfile.address.postalCode`  | String    | Yes         | PIN code                               |
| `ngoProfile.contactPerson`       | String    | Yes         | Authorized representative              |
| `ngoProfile.documents`           | Array     | Yes         | Verification document metadata         |
| `ngoProfile.verificationStatus`  | String    | Yes         | pending, approved, rejected, suspended |
| `ngoProfile.rejectionReason`     | String    | Conditional | Reason for rejection                   |
| `ngoProfile.reviewedBy`          | ObjectId  | No          | Admin user reference                   |
| `ngoProfile.reviewedAt`          | Date      | No          | Verification review date               |

**Required NGO verification documents:**

1. Organization Registration Certificate (Trust, Society, or Section 8).
2. Organization PAN.
3. Organization Address Proof.
4. Authorized Representative Government ID.
5. Authorization Letter.

Each document entry will contain:


| Field          | Data Type | Description                |
| ---------------- | ----------- | ---------------------------- |
| `documentType` | String    | Type of submitted document |
| `fileName`     | String    | Original file name         |
| `filePath`     | String    | Private storage reference  |
| `uploadedAt`   | Date      | Upload date                |

80G certificates, FCRA certificates, and bank details are not mandatory.

### 3.4 Individual Beneficiary Profile Fields

Individual beneficiary-specific information will be stored in a nested `beneficiaryProfile` object.


| Field                                    | Data Type | Required    | Description                            |
| ------------------------------------------ | ----------- | ------------- | ---------------------------------------- |
| `beneficiaryProfile.address.fullAddress` | String    | Yes         | Residential address                    |
| `beneficiaryProfile.address.landmark`    | String    | No          | Nearby landmark                        |
| `beneficiaryProfile.address.city`        | String    | Yes         | City                                   |
| `beneficiaryProfile.address.state`       | String    | Yes         | State                                  |
| `beneficiaryProfile.address.postalCode`  | String    | Yes         | PIN code                               |
| `beneficiaryProfile.purpose`             | String    | Yes         | Reason for requesting donations        |
| `beneficiaryProfile.documents`           | Array     | Yes         | Identity and address proof metadata    |
| `beneficiaryProfile.verificationStatus`  | String    | Yes         | pending, approved, rejected, suspended |
| `beneficiaryProfile.rejectionReason`     | String    | Conditional | Reason for rejection                   |
| `beneficiaryProfile.reviewedBy`          | ObjectId  | No          | Admin user reference                   |
| `beneficiaryProfile.reviewedAt`          | Date      | No          | Verification review date               |

**Required beneficiary verification documents:**

1. One accepted Government Identity Proof.
2. One current Address Proof.

Accepted identity documents include Voter ID, Passport, Driving Licence, or masked Aadhaar.

Address proof may include accepted government identity/address documents or a recent utility bill.

The platform must not collect or store full Aadhaar numbers. Only the minimum information needed for verification should be retained.

### 3.5 Admin Account Fields

Admin accounts will use the common user fields with:

- `role`: `admin`
- `accountStatus`: `active` or `suspended`

Admin accounts will be created through a controlled administrative setup process, not through public registration.

### 3.6 User Role and Status Rules

**Role enum:**

- `donor`
- `ngo`
- `beneficiary`
- `admin`

**Common account status enum:**

- `active`
- `suspended`

**NGO and beneficiary verification status enum:**

- `pending`
- `approved`
- `rejected`
- `suspended`

Only approved recipients with active accounts can receive donation requests.

Donor accounts do not require NGO/beneficiary verification.

---

## 4. Donations Collection

**Collection:** `donations`

The donations collection stores donation requests submitted by donors, selected recipients, donation items, pickup information, request status, and donation progress.

Each donation represents exactly:

- One donor.
- One recipient (either one NGO or one individual beneficiary).
- One pickup location.
- One or more donation items.

A donation cannot be split between multiple recipients.

### 4.1 Main Donation Fields


| Field             | Data Type | Required | Description                                   |
| ------------------- | ----------- | ---------- | ----------------------------------------------- |
| `_id`             | ObjectId  | Auto     | Unique donation ID                            |
| `donor`           | ObjectId  | Yes      | Reference to donor in users                   |
| `recipient`       | ObjectId  | Yes      | Reference to selected NGO or beneficiary      |
| `recipientRole`   | String    | Yes      | ngo or beneficiary                            |
| `items`           | Array     | Yes      | Donated items                                 |
| `pickupAddress`   | Object    | Yes      | Snapshot of selected pickup address           |
| `preferredPickup` | Object    | Yes      | Donor's initially requested pickup schedule   |
| `confirmedPickup` | Object    | No       | Mutually agreed pickup schedule               |
| `requestStatus`   | String    | Yes      | pending or accepted                           |
| `currentProgress` | String    | Yes      | Current donation milestone                    |
| `reminderSentAt`  | Date      | No       | Timestamp of the one pending-request reminder |
| `statusHistory`   | Array     | No       | Donation progress history                     |
| `createdAt`       | Date      | Auto     | Donation submission date                      |
| `updatedAt`       | Date      | Auto     | Last update date                              |

### 4.2 Donation Item Fields

The `items` array will be embedded inside the donation document.


| Field             | Data Type | Required | Description                  |
| ------------------- | ----------- | ---------- | ------------------------------ |
| `category`        | ObjectId  | Yes      | Reference to category        |
| `categoryName`    | String    | Yes      | Category name snapshot       |
| `subcategory`     | ObjectId  | Yes      | Reference to subcategory     |
| `subcategoryName` | String    | Yes      | Subcategory name snapshot    |
| `itemName`        | String    | Yes      | Item name or description     |
| `quantity`        | Number    | Yes      | Number of items              |
| `unit`            | String    | Yes      | Unit of quantity             |
| `condition`       | String    | Yes      | Item condition               |
| `description`     | String    | No       | Additional item details      |
| `photo`           | Object    | No       | Optional item photo metadata |

Category and subcategory references support validation. Their names are also stored as snapshots so historical donation records remain understandable if an admin later renames a category.

The backend will validate that the selected subcategory belongs to the selected category.

### 4.3 Pickup Address Snapshot

The pickup address will be copied into the donation document when the donor submits the request.


| Field         | Data Type | Required |
| --------------- | ----------- | ---------- |
| `fullAddress` | String    | Yes      |
| `landmark`    | String    | No       |
| `city`        | String    | Yes      |
| `state`       | String    | Yes      |
| `postalCode`  | String    | Yes      |

A snapshot prevents later changes to a donor's saved address from changing the address of an existing donation.

### 4.4 Pickup Schedule

The donor provides a preferred pickup schedule when submitting the donation.

**Preferred pickup fields:**


| Field      | Data Type | Description                |
| ------------ | ----------- | ---------------------------- |
| `date`     | Date      | Preferred pickup date      |
| `timeSlot` | String    | Preferred pickup time slot |

**Confirmed pickup fields:**


| Field         | Data Type | Description                        |
| --------------- | ----------- | ------------------------------------ |
| `date`        | Date      | Mutually agreed pickup date        |
| `timeSlot`    | String    | Mutually agreed pickup time slot   |
| `confirmedAt` | Date      | Confirmation timestamp             |
| `confirmedBy` | ObjectId  | User who recorded the confirmation |

The preferred schedule is not automatically treated as a confirmed pickup appointment.

After the recipient accepts the request, the donor and recipient can coordinate and reschedule the pickup. Once the schedule is agreed upon, the confirmed pickup details are saved.

Rescheduling history may be stored as an embedded array containing the previous schedule, updated schedule, changed by, and change date.

### 4.5 Request Status

`requestStatus` represents the recipient's response to the donation request.

Allowed values:

- `pending`
- `accepted`

Rules:

- Every new donation request starts as `pending`.
- The selected recipient can accept the request.
- There is no recipient Reject action.
- If the recipient does not respond, the request remains pending.
- One reminder is sent after 24 hours if the request is still pending.
- The reminder must not be sent again for the same request.
- The reminder does not automatically reject or close the request.

### 4.6 Donation Progress

`currentProgress` represents the donation's progress through the collection and distribution process.

Allowed values:

1. `donation_created`
2. `request_accepted`
3. `pickup_scheduled`
4. `collected`
5. `distributed`


| Progress         | Meaning                                           |
| ------------------ | --------------------------------------------------- |
| Donation Created | Donor has submitted the donation request          |
| Request Accepted | Recipient has accepted the request                |
| Pickup Scheduled | Pickup date and time have been mutually confirmed |
| Collected        | Recipient has collected the donated items         |
| Distributed      | Recipient has distributed the items               |

**Important:** Request status and donation progress are separate fields.

For example, `requestStatus` can be `pending` while `currentProgress` is `donation_created`.

### 4.7 Donation Status History

An embedded `statusHistory` array records progress changes.


| Field       | Data Type | Description              |
| ------------- | ----------- | -------------------------- |
| `status`    | String    | Progress milestone       |
| `updatedBy` | ObjectId  | User who made the update |
| `updatedAt` | Date      | Update timestamp         |
| `note`      | String    | Optional short note      |

This history supports donor tracking and admin monitoring.

Progress updates must follow the defined order. Users must not directly skip milestones.

### 4.8 Donation Business Rules

- Donors cannot edit or cancel a submitted donation.
- Recipients cannot reject donation requests.
- Only the selected recipient can accept its request.
- Only authorized users can update the relevant pickup and progress information.
- A recipient can update the donation to `collected` after collection.
- A recipient can update the donation to `distributed` after distribution.
- Distribution tracking is limited to the `distributed` status.
- No beneficiary-wise distribution records or proof uploads are required.
- Donors can view the progress of their own donations without receiving unnecessary private information about recipients.

---

## 5. Categories Collection

**Collection:** `categories`

This collection stores donation categories managed by Admin.


| Field         | Data Type | Required | Description          |
| --------------- | ----------- | ---------- | ---------------------- |
| `_id`         | ObjectId  | Auto     | Unique category ID   |
| `name`        | String    | Yes      | Category name        |
| `description` | String    | No       | Category description |
| `isActive`    | Boolean   | Yes      | Availability status  |
| `createdAt`   | Date      | Auto     | Creation date        |
| `updatedAt`   | Date      | Auto     | Last update date     |

Examples may include:

- Clothes
- Footwear
- Books
- Toys
- Household Items

The examples are initial category suggestions. Final category and subcategory records will be maintained by Admin.

Inactive categories cannot be selected for new donations.

Existing donation records must retain their historical category information.

---

## 6. Subcategories Collection

**Collection:** `subcategories`

This collection stores subcategories associated with donation categories.


| Field         | Data Type | Required | Description                  |
| --------------- | ----------- | ---------- | ------------------------------ |
| `_id`         | ObjectId  | Auto     | Unique subcategory ID        |
| `category`    | ObjectId  | Yes      | Reference to parent category |
| `name`        | String    | Yes      | Subcategory name             |
| `description` | String    | No       | Subcategory description      |
| `isActive`    | Boolean   | Yes      | Availability status          |
| `createdAt`   | Date      | Auto     | Creation date                |
| `updatedAt`   | Date      | Auto     | Last update date             |

A subcategory must belong to one valid category.

Admin can add, update, and deactivate categories and subcategories.

A subcategory cannot be selected for a new donation if it or its parent category is inactive.

---

## 7. Notifications Collection

**Collection:** `notifications`

This collection stores in-app notifications for users.

Email notifications will be triggered by the backend for relevant events. The notification record can also contain the email delivery outcome where needed.

### Fields


| Field              | Data Type | Required | Description                 |
| -------------------- | ----------- | ---------- | ----------------------------- |
| `_id`              | ObjectId  | Auto     | Unique notification ID      |
| `recipient`        | ObjectId  | Yes      | User receiving notification |
| `type`             | String    | Yes      | Notification event type     |
| `title`            | String    | Yes      | Notification title          |
| `message`          | String    | Yes      | Notification message        |
| `relatedDonation`  | ObjectId  | No       | Related donation reference  |
| `relatedComplaint` | ObjectId  | No       | Related complaint reference |
| `isRead`           | Boolean   | Yes      | Read/unread status          |
| `readAt`           | Date      | No       | Read timestamp              |
| `emailStatus`      | String    | No       | Email delivery outcome      |
| `emailSentAt`      | Date      | No       | Email sent timestamp        |
| `createdAt`        | Date      | Auto     | Notification creation date  |

### Notification Types

Examples of notification events:

- Registration submitted.
- Verification approved or rejected.
- Donation request received.
- Donation request accepted.
- Pickup schedule confirmed or changed.
- Donation collected.
- Donation distributed.
- Pending request reminder.
- Complaint status updated.
- Recurring donation reminder.

### Notification Rules

- In-app and email notifications are supported.
- Essential transaction notifications are always enabled.
- Donors can disable optional recurring donation reminders.
- Disabling optional reminders must not disable essential transaction notifications.
- The 24-hour pending-request reminder is sent only once per donation request.
- Notifications must be sent only to relevant users.
- Private verification documents must never be included in notification messages.

---

## 8. Complaints Collection

**Collection:** `complaints`

This collection stores complaints submitted by donors, NGOs, and individual beneficiaries.

### Fields


| Field             | Data Type | Required | Description                    |
| ------------------- | ----------- | ---------- | -------------------------------- |
| `_id`             | ObjectId  | Auto     | Unique complaint ID            |
| `submittedBy`     | ObjectId  | Yes      | User who submitted complaint   |
| `submittedByRole` | String    | Yes      | donor, ngo, or beneficiary     |
| `subject`         | String    | Yes      | Complaint subject              |
| `description`     | String    | Yes      | Complaint details              |
| `relatedDonation` | ObjectId  | No       | Related donation reference     |
| `attachment`      | Object    | No       | Optional attachment metadata   |
| `status`          | String    | Yes      | pending, in_progress, resolved |
| `adminNotes`      | String    | No       | Internal administrative notes  |
| `resolvedBy`      | ObjectId  | No       | Admin who resolved complaint   |
| `resolvedAt`      | Date      | No       | Resolution timestamp           |
| `createdAt`       | Date      | Auto     | Submission date                |
| `updatedAt`       | Date      | Auto     | Last update date               |

### Complaint Status

Allowed values:

- `pending`
- `in_progress`
- `resolved`

Admin manages all complaints and updates their status.

Complaint attachments are optional. Uploaded files must be stored securely and their metadata referenced in MongoDB.

---

## 9. Feedbacks Collection

**Collection:** `feedbacks`

This collection stores donor ratings for completed donations.

### Fields


| Field       | Data Type | Required | Description              |
| ------------- | ----------- | ---------- | -------------------------- |
| `_id`       | ObjectId  | Auto     | Unique feedback ID       |
| `donation`  | ObjectId  | Yes      | Reference to donation    |
| `donor`     | ObjectId  | Yes      | Reference to donor       |
| `rating`    | Number    | Yes      | Rating from 1 to 5       |
| `createdAt` | Date      | Auto     | Feedback submission date |
| `updatedAt` | Date      | Auto     | Last update date         |

### Feedback Rules

- Only the donor associated with the donation can submit feedback.
- Feedback can be submitted only after donation progress becomes `distributed`.
- Rating must be an integer between 1 and 5.
- One feedback record is allowed per donation.
- Admin can view feedback and generate rating summaries.

The feedback represents the donor's overall donation experience.

---

## 10. Database Relationships

The database uses MongoDB ObjectId references for related records.


| Source Collection | Field               | Related Collection | Relationship                       |
| ------------------- | --------------------- | -------------------- | ------------------------------------ |
| `donations`       | `donor`             | `users`            | Many donations to one donor        |
| `donations`       | `recipient`         | `users`            | Many donations to one recipient    |
| `donations`       | `items.category`    | `categories`       | Many items to one category         |
| `donations`       | `items.subcategory` | `subcategories`    | Many items to one subcategory      |
| `notifications`   | `recipient`         | `users`            | Many notifications to one user     |
| `notifications`   | `relatedDonation`   | `donations`        | Optional donation reference        |
| `notifications`   | `relatedComplaint`  | `complaints`       | Optional complaint reference       |
| `complaints`      | `submittedBy`       | `users`            | Many complaints to one user        |
| `complaints`      | `relatedDonation`   | `donations`        | Optional donation reference        |
| `complaints`      | `resolvedBy`        | `users`            | Admin reference                    |
| `feedbacks`       | `donor`             | `users`            | Donor reference                    |
| `feedbacks`       | `donation`          | `donations`        | One feedback per donation          |
| `subcategories`   | `category`          | `categories`       | Many subcategories to one category |

### Relationship Overview

- One user can create multiple donations as a donor.
- One NGO or beneficiary can receive multiple donation requests.
- Each donation belongs to exactly one donor and one recipient.
- One donation can contain multiple items.
- One category can have multiple subcategories.
- One user can receive multiple notifications.
- One user can submit multiple complaints.
- One distributed donation can have one feedback record.

---

## 11. Indexing Strategy

Indexes will be created to improve query performance and enforce important uniqueness rules.


| Collection      | Field(s)                                | Index Type      | Purpose                                           |
| ----------------- | ----------------------------------------- | ----------------- | --------------------------------------------------- |
| `users`         | `email`                                 | Unique          | Prevent duplicate accounts                        |
| `users`         | `role`                                  | Normal          | Filter users by role                              |
| `users`         | `accountStatus`                         | Normal          | Filter active/suspended accounts                  |
| `users`         | `ngoProfile.verificationStatus`         | Normal          | Find NGO verification requests                    |
| `users`         | `beneficiaryProfile.verificationStatus` | Normal          | Find beneficiary verification requests            |
| `donations`     | `donor`, `createdAt`                    | Compound        | Donor donation history                            |
| `donations`     | `recipient`, `requestStatus`            | Compound        | Recipient request list                            |
| `donations`     | `currentProgress`                       | Normal          | Track donation progress                           |
| `donations`     | `createdAt`                             | Normal          | Admin donation listing                            |
| `categories`    | `name`                                  | Unique          | Prevent duplicate category names                  |
| `subcategories` | `category`, `name`                      | Compound Unique | Prevent duplicate subcategories within a category |
| `notifications` | `recipient`, `createdAt`                | Compound        | Retrieve user notifications                       |
| `notifications` | `recipient`, `isRead`                   | Compound        | Retrieve unread notifications                     |
| `complaints`    | `submittedBy`, `createdAt`              | Compound        | User complaint history                            |
| `complaints`    | `status`, `createdAt`                   | Compound        | Admin complaint management                        |
| `feedbacks`     | `donation`                              | Unique          | One feedback per donation                         |
| `feedbacks`     | `donor`, `createdAt`                    | Compound        | Donor feedback history                            |

Indexes should be selected and reviewed based on actual query patterns. Unnecessary indexes should be avoided because they increase storage and write overhead.

---

## 12. Data Validation Rules

Validation will be implemented at both Mongoose schema level and backend business-logic level.

### User Validation

- Email must be valid and unique.
- Password must be securely hashed before saving.
- Phone number must follow the accepted format.
- Role must match an allowed role.
- Role-specific required fields must be validated.
- Only Admin can approve, reject, or suspend NGO and beneficiary accounts.
- Public registration must not allow users to select the Admin role.

### Recipient Verification Validation

- NGO registration must include all mandatory NGO documents.
- Individual beneficiary registration must include identity and address proof.
- Verification status must match the defined enum.
- Only approved and active recipients can receive donation requests.
- Verification documents must remain private and accessible only to authorized users.

### Donation Validation

- Donor must be authenticated and active.
- Recipient must exist, be approved, and have an active account.
- Recipient role must match the actual user's role.
- Exactly one recipient must be selected.
- At least one valid donation item is required.
- Quantity must be a positive number.
- Category and subcategory must be active and correctly related.
- Pickup address and preferred schedule must be valid.
- Submitted donations cannot be edited or cancelled by donors.
- Recipient can only accept its own pending requests.
- Progress updates must follow the permitted sequence.

### Feedback Validation

- Rating must be an integer between 1 and 5.
- Donation must belong to the submitting donor.
- Donation progress must be `distributed`.
- Duplicate feedback for the same donation must be prevented.

### Complaint Validation

- Only authenticated donor, NGO, or beneficiary accounts can submit complaints.
- Complaint description and subject must be valid.
- Status must match the allowed complaint status values.
- Only Admin can manage complaint resolution.

---

## 13. Data Security and Privacy

The database must follow secure data-handling practices.

- Passwords must be stored as secure hashes, never as plain text.
- Authentication and authorization must be enforced by the backend.
- Private verification documents must not be publicly accessible.
- Users must not access other users' private profile or document data without authorization.
- Donors must see only the recipient information necessary for donation coordination.
- Admin-only verification and management data must be protected.
- Full Aadhaar numbers must not be stored.
- File paths and storage references must not expose private files publicly.
- Sensitive information must not be included in application logs or notification messages.
- MongoDB Atlas access must use secured credentials and restricted network access.
- Environment variables and database credentials must never be committed to GitHub.

---

## 14. File Storage and Database Handling

MongoDB will store file metadata and storage references, not the actual uploaded file contents.

Files may include:

- NGO verification documents.
- Individual beneficiary verification documents.
- Optional donation item photos.
- Optional complaint attachments.
- Profile images.

The actual storage provider and upload implementation will be defined in the integration architecture.

Every stored file reference should include the information required to identify and securely retrieve the file, such as file name, storage path/key, and upload timestamp.

Private verification documents must use protected storage and authorized access.

---

## 15. Database Operations and Performance

The backend will use Mongoose models to perform database operations.

### General Practices

- Use pagination for donation lists, user lists, complaints, and notifications.
- Use filtering for role, verification status, donation status, and complaint status.
- Use `.select()` to retrieve only required fields.
- Use `.populate()` selectively when related information is required.
- Avoid unnecessary population of large documents or private information.
- Validate ObjectIds before querying records.
- Use atomic updates or transactions where multiple related writes must remain consistent.
- Handle duplicate key and validation errors properly.
- Use database indexes for frequently queried fields.
- Keep API responses limited to the data required by the requesting role.

### Data Consistency

Important business operations must be handled carefully:

- Donation creation must validate donor, recipient, categories, and pickup information before saving.
- Recipient acceptance must update request status and progress consistently.
- Pickup confirmation and rescheduling must preserve schedule history.
- Collection and distribution updates must follow the allowed progress sequence.
- Feedback creation must verify donation ownership and distribution status.
- Verification decisions must record the reviewing Admin and review timestamp.

---

## 16. Mongoose Model Structure

Suggested backend model files:

```text
backend/
└── models/
    ├── User.js
    ├── Donation.js
    ├── Category.js
    ├── Subcategory.js
    ├── Notification.js
    ├── Complaint.js
    └── Feedback.js
```

Each model will define:

- Schema fields and data types.
- Required and optional fields.
- Enum restrictions.
- Default values.
- Validation rules.
- References to related collections.
- Timestamps where applicable.
- Required indexes.

Nested schemas will be used for role-specific profiles, addresses, verification documents, donation items, pickup schedules, and status history.

---

## 17. Important Database Business Rules

The following rules must remain consistent throughout database and backend implementation:

1. One common users collection supports all four roles.
2. Only Admin verifies NGOs and individual beneficiaries.
3. Only approved and active recipients can receive donation requests.
4. Each donation has one donor and exactly one recipient.
5. Multiple item types can be included in one donation.
6. Donors cannot edit or cancel submitted donation requests.
7. Recipients can accept requests but cannot reject them.
8. Pending requests remain pending if no response is received.
9. Only one reminder is sent after 24 hours for a pending request.
10. Request status and donation progress are stored separately.
11. Donor and recipient can coordinate pickup rescheduling.
12. Recipient updates collection and distribution progress.
13. Distribution tracking ends at the `distributed` milestone.
14. Recurring reminders never create donations automatically.
15. Feedback is submitted by the donor only after distribution.
16. Complaints can be submitted by donors, NGOs, and individual beneficiaries.
17. Admin manages and resolves complaints.
18. No payment, money collection, fundraising, or financial transaction data is stored.
19. Private verification documents must be protected.
20. Initial operation is limited to Nagpur, with future multi-city support considered in the schema.

---

## 18. Phase 1 Database Scope

Only the collections and fields required for the approved Phase 1 functionality will be implemented.

The following are intentionally excluded:

- Payment and transaction collections.
- Fundraising and crowdfunding records.
- Courier or pickup-agent accounts.
- Third-party verification agency records.
- Automatic recipient matching records.
- Rewards, points, and gamification records.
- Beneficiary-wise distribution tracking.
- Automatic donation creation for recurring reminders.
- Separate pickup collection.
- Separate audit-log collection unless a specific SRS requirement makes it necessary.

These exclusions prevent unnecessary database complexity and keep implementation aligned with the approved project scope.

---

## 19. Final Database Architecture Summary


| Area                   | Design Decision                                       |
| ------------------------ | ------------------------------------------------------- |
| Database               | MongoDB Atlas                                         |
| ODM                    | Mongoose                                              |
| User Management        | One common users collection                           |
| Roles                  | Donor, NGO, Beneficiary, Admin                        |
| Donation Management    | Separate donations collection                         |
| Donation Items         | Embedded array                                        |
| Pickup Details         | Embedded in donation                                  |
| Categories             | Separate categories collection                        |
| Subcategories          | Separate subcategories collection                     |
| Notifications          | Separate notifications collection                     |
| Complaints             | Separate complaints collection                        |
| Feedback               | Separate feedbacks collection                         |
| Verification Documents | Metadata in user profiles; files in protected storage |
| Donation Progress      | Embedded status history                               |
| Relationships          | MongoDB ObjectId references                           |
| Validation             | Mongoose + backend business validation                |
| Initial Location       | Nagpur, Maharashtra                                   |
| Payments               | Not included                                          |

**Conclusion:** This database architecture provides a structured foundation for Daan Manch while keeping the implementation manageable, secure, scalable, and aligned with the finalized Phase 1 requirements.
