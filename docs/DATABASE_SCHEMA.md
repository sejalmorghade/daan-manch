
# DATABASE SCHEMA

## Daan Manch – Donation & Reuse Platform for Clothes and Household Items

## 1. Introduction

Daan Manch uses **MongoDB** as its database and **Mongoose** as its Object Data Modeling (ODM) library.

The database stores user accounts, donation details, item categories, notifications, complaints, and feedback.

The application currently defines seven Mongoose models:


| No. | Model        | Purpose                                             |
| ----- | -------------- | ----------------------------------------------------- |
| 1   | User         | Stores user accounts and role-specific profiles     |
| 2   | Donation     | Stores donation requests and their progress         |
| 3   | Category     | Stores main donation item categories                |
| 4   | Subcategory  | Stores subcategories linked to categories           |
| 5   | Notification | Stores user notifications and email delivery status |
| 6   | Complaint    | Stores complaints submitted by users                |
| 7   | Feedback     | Stores donor ratings and comments                   |

**Database name:** `daan_manch`

---

## 2. Database Design Approach

The application follows a document-oriented database structure.

- Each main model represents a MongoDB collection.
- MongoDB ObjectIds are used to identify documents.
- Mongoose references (`ref`) connect related collections.
- Embedded documents are used for data that belongs to a parent document.
- Schema validation ensures that stored data follows defined rules.
- Timestamps automatically maintain document creation and update dates.

### 2.1 Common Data Types


| Data Type         | Description                                  |
| ------------------- | ---------------------------------------------- |
| String            | Textual information                          |
| Number            | Numeric values                               |
| Boolean           | True or false values                         |
| Date              | Date and time information                    |
| ObjectId          | MongoDB document identifier and reference    |
| Array             | Collection of values or embedded documents   |
| Embedded Document | Nested object stored inside another document |

---

## 3. Collection Structure

### 3.1 User Collection

**Model:** `User.js`

**Purpose:** Stores account information for donors, NGOs, individual beneficiaries, and administrators.

#### Main Fields


| Field              | Data Type | Description                                                             |
| -------------------- | ----------- | ------------------------------------------------------------------------- |
| fullName           | String    | User's full name; required, 2–100 characters                           |
| email              | String    | Unique email address; required, lowercase and trimmed                   |
| password           | String    | Hashed password; minimum 8 characters; excluded from queries by default |
| phone              | String    | Required 10-digit Indian mobile number                                  |
| role               | String    | User role                                                               |
| accountStatus      | String    | Account status; default `active`                                        |
| profileImage       | String    | Profile image path; default empty string                                |
| donorProfile       | Object    | Donor-specific information                                              |
| ngoProfile         | Object    | NGO-specific information                                                |
| beneficiaryProfile | Object    | Individual beneficiary-specific information                             |
| createdAt          | Date      | Account creation timestamp                                              |
| updatedAt          | Date      | Last update timestamp                                                   |

#### User Roles

The `role` field supports:

- `donor`
- `ngo`
- `beneficiary`
- `admin`

#### Account Status

The `accountStatus` field supports:

- `active`
- `suspended`

#### Donor Profile

The `donorProfile` object contains:


| Field                    | Data Type | Description                                                   |
| -------------------------- | ----------- | --------------------------------------------------------------- |
| addresses                | Array     | Saved donor addresses                                         |
| reminders.enabled        | Boolean   | Enables or disables recurring donation reminders              |
| reminders.intervalMonths | Number    | Reminder interval in months; default 3, minimum 1, maximum 12 |
| reminders.nextReminderAt | Date      | Next scheduled reminder                                       |
| reminders.lastRemindedAt | Date      | Last reminder date                                            |

Each saved address contains:


| Field       | Data Type | Description                          |
| ------------- | ----------- | -------------------------------------- |
| label       | String    | Home, Office, or Other; default Home |
| fullAddress | String    | Complete address; required           |
| landmark    | String    | Optional landmark                    |
| city        | String    | City; default Nagpur                 |
| state       | String    | State; default Maharashtra           |
| postalCode  | String    | Six-digit PIN code                   |
| isDefault   | Boolean   | Indicates the default address        |

#### NGO Profile

The `ngoProfile` object contains:


| Field              | Data Type | Description                               |
| -------------------- | ----------- | ------------------------------------------- |
| organizationName   | String    | Name of the organization                  |
| registrationType   | String    | Trust, Society, or Section 8              |
| registrationNumber | String    | Organization registration number          |
| description        | String    | Organization description                  |
| address            | Object    | Organization address                      |
| contactPerson      | String    | Authorized contact person's name          |
| documents          | Array     | Uploaded verification documents           |
| verificationStatus | String    | NGO verification status                   |
| rejectionReason    | String    | Reason for rejection, if applicable       |
| reviewedBy         | ObjectId  | Reference to the reviewing admin (`User`) |
| reviewedAt         | Date      | Date of verification review               |

The NGO address contains `fullAddress`, `landmark`, `city`, `state`, and `postalCode`.

#### Beneficiary Profile

The `beneficiaryProfile` object contains:


| Field              | Data Type | Description                               |
| -------------------- | ----------- | ------------------------------------------- |
| address            | Object    | Beneficiary address                       |
| purpose            | String    | Purpose of requesting donations           |
| documents          | Array     | Uploaded verification documents           |
| verificationStatus | String    | Beneficiary verification status           |
| rejectionReason    | String    | Reason for rejection, if applicable       |
| reviewedBy         | ObjectId  | Reference to the reviewing admin (`User`) |
| reviewedAt         | Date      | Date of verification review               |

The beneficiary address contains `fullAddress`, `landmark`, `city`, `state`, and `postalCode`.

#### Verification Status

Both NGO and beneficiary profiles support:

- `pending`
- `approved`
- `rejected`
- `suspended`

#### Verification Document Structure

NGO and beneficiary documents use an embedded document structure.


| Field           | Data Type | Description               |
| ----------------- | ----------- | --------------------------- |
| documentType    | String    | Document category         |
| documentSubtype | String    | Optional document subtype |
| fileName        | String    | Uploaded file name        |
| filePath        | String    | Stored file path          |
| mimeType        | String    | File MIME type            |
| size            | Number    | File size                 |
| uploadedAt      | Date      | Upload timestamp          |

---

### 3.2 Donation Collection

**Model:** `Donation.js`

**Purpose:** Stores donation requests, donation items, pickup details, recipient information, and donation progress.

#### Main Fields


| Field             | Data Type | Description                           |
| ------------------- | ----------- | --------------------------------------- |
| donationRef       | String    | Unique donation reference             |
| donor             | ObjectId  | Reference to donor (`User`)           |
| recipient         | ObjectId  | Reference to recipient (`User`)       |
| recipientRole     | String    | `ngo` or `beneficiary`                |
| items             | Array     | Donation item details                 |
| pickupAddress     | Object    | Snapshot of the pickup address        |
| preferredPickup   | Object    | Donor's preferred pickup schedule     |
| confirmedPickup   | Object    | Confirmed pickup schedule             |
| rescheduleHistory | Array     | History of pickup schedule changes    |
| requestStatus     | String    | Donation request acceptance status    |
| currentProgress   | String    | Current donation progress             |
| reminderSentAt    | Date      | Timestamp of pending request reminder |
| statusHistory     | Array     | History of donation progress updates  |
| createdAt         | Date      | Creation timestamp                    |
| updatedAt         | Date      | Last update timestamp                 |

#### Donation Item Structure

Each donation can contain one or more items.


| Field           | Data Type | Description                         |
| ----------------- | ----------- | ------------------------------------- |
| category        | ObjectId  | Reference to `Category`             |
| categoryName    | String    | Category name snapshot              |
| subcategory     | ObjectId  | Reference to `Subcategory`          |
| subcategoryName | String    | Subcategory name snapshot           |
| itemName        | String    | Name of the donated item            |
| quantity        | Number    | Quantity; minimum 1, maximum 10,000 |
| unit            | String    | Quantity measurement unit           |
| condition       | String    | Item condition                      |
| description     | String    | Optional item description           |
| photo           | Object    | Optional item photo details         |

**Allowed units:**

- `pieces`
- `pairs`
- `sets`
- `boxes`
- `bags`
- `kg`

**Allowed item conditions:**

- `Like New`
- `Good`
- `Usable`

The item photo object contains `fileName`, `filePath`, `mimeType`, and `uploadedAt`.

#### Pickup Address Structure

The pickup address is stored as an embedded snapshot.


| Field       | Data Type | Description             |
| ------------- | ----------- | ------------------------- |
| fullAddress | String    | Complete pickup address |
| landmark    | String    | Optional landmark       |
| city        | String    | City                    |
| state       | String    | State                   |
| postalCode  | String    | PIN code                |

This embedded address structure does not generate its own `_id`.

#### Pickup Schedule Structure

`preferredPickup` contains:

- `date` – Date
- `timeSlot` – String

Both fields are required.

`confirmedPickup` contains:

- `date` – Date
- `timeSlot` – String
- `confirmedAt` – Date
- `confirmedBy` – ObjectId reference to `User`

The confirmed pickup fields default to `null`.

#### Request Status

The `requestStatus` field supports:

- `pending`
- `accepted`

Default value: `pending`.

#### Donation Progress Status

The `currentProgress` field supports:


| Status           | Description                        |
| ------------------ | ------------------------------------ |
| donation_created | Donation request created           |
| request_accepted | Recipient accepted the request     |
| pickup_scheduled | Pickup schedule confirmed          |
| collected        | Donated items collected            |
| distributed      | Items distributed to beneficiaries |

Default value: `donation_created`.

#### Status History Structure

Each status history entry contains:


| Field     | Data Type | Description                 |
| ----------- | ----------- | ----------------------------- |
| status    | String    | Donation progress status    |
| updatedBy | ObjectId  | User who updated the status |
| updatedAt | Date      | Update timestamp            |
| note      | String    | Optional update note        |

#### Reschedule History Structure

Each reschedule history entry contains:


| Field                     | Data Type | Description                      |
| --------------------------- | ----------- | ---------------------------------- |
| previousSchedule.date     | Date      | Previous pickup date             |
| previousSchedule.timeSlot | String    | Previous pickup time slot        |
| updatedSchedule.date      | Date      | New pickup date                  |
| updatedSchedule.timeSlot  | String    | New pickup time slot             |
| changedBy                 | ObjectId  | User who changed the schedule    |
| changedByRole             | String    | `donor`, `ngo`, or `beneficiary` |
| reason                    | String    | Optional reason for rescheduling |
| changedAt                 | Date      | Rescheduling timestamp           |

---

### 3.3 Category Collection

**Model:** `Category.js`

**Purpose:** Stores the main categories of donated items.


| Field       | Data Type | Description                                              |
| ------------- | ----------- | ---------------------------------------------------------- |
| name        | String    | Required, unique category name; maximum 80 characters    |
| description | String    | Optional description; maximum 300 characters             |
| isActive    | Boolean   | Indicates whether the category is active; default `true` |
| createdAt   | Date      | Creation timestamp                                       |
| updatedAt   | Date      | Last update timestamp                                    |

The category name is trimmed before storage.

---

### 3.4 Subcategory Collection

**Model:** `Subcategory.js`

**Purpose:** Stores subcategories associated with main donation categories.


| Field       | Data Type | Description                                                 |
| ------------- | ----------- | ------------------------------------------------------------- |
| category    | ObjectId  | Required reference to `Category`                            |
| name        | String    | Required subcategory name; maximum 80 characters            |
| description | String    | Optional description; maximum 300 characters                |
| isActive    | Boolean   | Indicates whether the subcategory is active; default `true` |
| createdAt   | Date      | Creation timestamp                                          |
| updatedAt   | Date      | Last update timestamp                                       |

A unique compound index on `category` and `name` prevents duplicate subcategory names within the same category.

---

### 3.5 Notification Collection

**Model:** `Notification.js`

**Purpose:** Stores notifications delivered to users and tracks their read and email delivery status.


| Field            | Data Type | Description                                                   |
| ------------------ | ----------- | --------------------------------------------------------------- |
| recipient        | ObjectId  | Required reference to receiving user (`User`)                 |
| type             | String    | Notification type                                             |
| title            | String    | Required notification title; maximum 150 characters           |
| message          | String    | Required notification message; maximum 600 characters         |
| relatedDonation  | ObjectId  | Optional reference to `Donation`                              |
| relatedComplaint | ObjectId  | Optional reference to `Complaint`                             |
| isRead           | Boolean   | Indicates whether notification has been read; default `false` |
| readAt           | Date      | Date and time when notification was read                      |
| emailStatus      | String    | Email delivery status; default `pending`                      |
| emailSentAt      | Date      | Email delivery timestamp                                      |
| createdAt        | Date      | Creation timestamp                                            |
| updatedAt        | Date      | Last update timestamp                                         |

#### Notification Types

The `type` field supports:

- `registration_submitted`
- `verification_approved`
- `verification_rejected`
- `account_suspended`
- `account_reactivated`
- `donation_request_received`
- `donation_request_accepted`
- `pickup_scheduled`
- `pickup_rescheduled`
- `donation_collected`
- `donation_distributed`
- `pending_request_reminder`
- `complaint_submitted`
- `complaint_status_updated`
- `recurring_donation_reminder`

#### Email Status

The `emailStatus` field supports:

- `pending`
- `sent`
- `failed`
- `skipped`

---

### 3.6 Complaint Collection

**Model:** `Complaint.js`

**Purpose:** Stores complaints submitted by donors, NGOs, and individual beneficiaries.


| Field           | Data Type | Description                                            |
| ----------------- | ----------- | -------------------------------------------------------- |
| complaintRef    | String    | Required unique complaint reference                    |
| submittedBy     | ObjectId  | Reference to submitting user (`User`)                  |
| submittedByRole | String    | `donor`, `ngo`, or `beneficiary`                       |
| subject         | String    | Required subject; 5–150 characters                    |
| description     | String    | Required description; 10–2,000 characters             |
| relatedDonation | ObjectId  | Optional reference to `Donation`                       |
| attachment      | Object    | Optional complaint attachment details                  |
| status          | String    | Complaint status; default `pending`                    |
| adminNotes      | String    | Optional administrator notes; maximum 1,000 characters |
| resolvedBy      | ObjectId  | Reference to resolving admin (`User`)                  |
| resolvedAt      | Date      | Complaint resolution timestamp                         |
| createdAt       | Date      | Creation timestamp                                     |
| updatedAt       | Date      | Last update timestamp                                  |

#### Attachment Structure

The optional attachment object contains:

- `fileName` – String
- `filePath` – String
- `mimeType` – String
- `size` – Number
- `uploadedAt` – Date

#### Complaint Status

The `status` field supports:

- `pending`
- `in_progress`
- `resolved`

---

### 3.7 Feedback Collection

**Model:** `Feedback.js`

**Purpose:** Stores ratings and comments submitted by donors for donations.


| Field     | Data Type | Description                              |
| ----------- | ----------- | ------------------------------------------ |
| donation  | ObjectId  | Required unique reference to `Donation`  |
| donor     | ObjectId  | Required reference to donor (`User`)     |
| rating    | Number    | Required whole number from 1 to 5        |
| comment   | String    | Optional comment; maximum 500 characters |
| createdAt | Date      | Creation timestamp                       |
| updatedAt | Date      | Last update timestamp                    |

A unique constraint on `donation` allows only one feedback document per donation.

---

## 4. Database Relationships

The database uses MongoDB ObjectId references to connect related collections.


| Source Collection | Field            | Referenced Collection | Relationship                                        |
| ------------------- | ------------------ | ----------------------- | ----------------------------------------------------- |
| User              | donor            | Donation              | One user can create multiple donations              |
| User              | recipient        | Donation              | One user can receive multiple donations             |
| User              | submittedBy      | Complaint             | One user can submit multiple complaints             |
| User              | resolvedBy       | Complaint             | Admin reference for complaint resolution            |
| User              | recipient        | Notification          | One user can receive multiple notifications         |
| User              | reviewedBy       | User                  | Admin reference for verification review             |
| User              | confirmedBy      | Donation              | User reference for pickup confirmation              |
| User              | updatedBy        | Donation              | User reference in status history                    |
| User              | changedBy        | Donation              | User reference in reschedule history                |
| User              | donor            | Feedback              | One donor can submit multiple feedback records      |
| Category          | category         | Subcategory           | One category can contain multiple subcategories     |
| Category          | category         | Donation              | Donation items reference a category                 |
| Subcategory       | subcategory      | Donation              | Donation items reference a subcategory              |
| Donation          | relatedDonation  | Complaint             | A complaint can optionally relate to a donation     |
| Donation          | relatedDonation  | Notification          | A notification can optionally relate to a donation  |
| Complaint         | relatedComplaint | Notification          | A notification can optionally relate to a complaint |
| Donation          | donation         | Feedback              | Feedback references a donation                      |

### Relationship Overview

- **User – Donation:** Donors and recipients are referenced through the `User` collection.
- **Category – Subcategory:** Each subcategory belongs to one category.
- **Donation – Category/Subcategory:** Each donation item references its category and subcategory.
- **User – Notification:** Each notification belongs to one receiving user.
- **User – Complaint:** Each complaint records its submitting user.
- **Donation – Feedback:** Each feedback document references one donation, with a unique donation constraint.

---

## 5. Database Indexes

Indexes are defined to improve query performance and enforce uniqueness where required.


| Collection   | Indexed Fields                           | Index Type / Purpose  |
| -------------- | ------------------------------------------ | ----------------------- |
| User         | email                                    | Unique index          |
| User         | role                                     | Single-field index    |
| User         | accountStatus                            | Single-field index    |
| User         | ngoProfile.verificationStatus            | Single-field index    |
| User         | beneficiaryProfile.verificationStatus    | Single-field index    |
| Donation     | donationRef                              | Unique index          |
| Donation     | donor, createdAt                         | Compound index        |
| Donation     | recipient, requestStatus                 | Compound index        |
| Donation     | currentProgress                          | Single-field index    |
| Donation     | createdAt                                | Single-field index    |
| Donation     | requestStatus, reminderSentAt, createdAt | Compound index        |
| Category     | name                                     | Unique index          |
| Subcategory  | category, name                           | Unique compound index |
| Notification | recipient, createdAt                     | Compound index        |
| Notification | recipient, isRead                        | Compound index        |
| Complaint    | complaintRef                             | Unique index          |
| Complaint    | submittedBy, createdAt                   | Compound index        |
| Complaint    | status, createdAt                        | Compound index        |
| Feedback     | donation                                 | Unique index          |
| Feedback     | donor, createdAt                         | Compound index        |

---

## 6. Validation and Data Integrity

Mongoose schema validation is used to maintain data consistency.

Important validation rules include:

1. User email addresses must be unique and follow the defined email format.
2. Passwords must contain at least 8 characters.
3. Indian mobile numbers must contain exactly 10 digits and begin with a digit from 6 to 9.
4. User roles are restricted to the four defined role values.
5. Donation requests must contain at least one item.
6. Donation quantity must be between 1 and 10,000.
7. Donation item units and conditions must match the allowed enum values.
8. Donation request and progress statuses are restricted to predefined values.
9. Complaint subjects and descriptions must satisfy their minimum and maximum lengths.
10. Feedback ratings must be whole numbers between 1 and 5.
11. Category and subcategory uniqueness is enforced through unique indexes.
12. A donation can have only one feedback document.

### Password Security

Passwords are processed using `bcryptjs`.

- A salt is generated with 12 rounds.
- Passwords are hashed before saving.
- The password field is excluded from query results by default using `select: false`.
- The `comparePassword()` method checks a candidate password against the stored hash.

---

## 7. Automatic Timestamps

All seven main Mongoose schemas use:

`{ timestamps: true }`

Mongoose automatically maintains:

- `createdAt` – Date and time when the document was created.
- `updatedAt` – Date and time when the document was last updated.

Embedded schemas do not all use automatic timestamps. Their date fields are defined individually where required.

---

## 8. Embedded Documents

The database uses embedded documents for information that belongs directly to a parent document.


| Parent Model | Embedded Structure      | Purpose                                      |
| -------------- | ------------------------- | ---------------------------------------------- |
| User         | Address                 | Stores saved donor addresses                 |
| User         | Verification Document   | Stores NGO and beneficiary document metadata |
| Donation     | Donation Item           | Stores individual donated item details       |
| Donation     | Pickup Address Snapshot | Preserves pickup address details             |
| Donation     | Status History          | Tracks donation progress updates             |
| Donation     | Reschedule History      | Tracks pickup schedule changes               |
| Complaint    | Attachment              | Stores complaint attachment metadata         |

This approach keeps closely related information within its parent document.

---

## 9. Summary

Daan Manch uses seven Mongoose models to organize its database operations.

The database supports:

- User account and role management.
- NGO and beneficiary verification information.
- Donation creation and progress tracking.
- Category and subcategory management.
- Pickup scheduling and rescheduling history.
- In-app notification and email delivery tracking.
- Complaint submission and resolution.
- Donor feedback and ratings.

The schema combines document embedding, ObjectId references, validation rules, unique constraints, and indexes to support the platform's functionality and data consistency.

---

**Technology Used:** MongoDB, Mongoose, Node.js and Express.js.

**Database Name:** `daan_manch`
