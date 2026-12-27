
# Daan Manch — Notifications & Integrations

**Project:** Daan Manch – Donation & Reuse Platform for Clothes and Household Items
**Backend:** Node.js + Express.js
**Frontend:** React.js + Vite
**Database:** MongoDB Atlas
**Email Integration:** Nodemailer + SMTP
**File Upload:** Multer
**Map Integration:** Leaflet + OpenStreetMap (Optional)
**Deployment:** AWS EC2

---

## 1. Overview

Daan Manch will use notifications and selected integrations to support communication between donors, NGOs, and individual beneficiaries.

The platform will provide:

- In-app notifications.
- Email notifications.
- One-time pending donation request reminders.
- Optional recurring donation reminders.
- Secure document and image uploads.
- Optional map-based address visualization.

All integrations must support the approved Phase 1 requirements and must not introduce unnecessary external services or additional platform roles.

### Integration Principles

- Use simple and cost-effective integrations.
- Prefer free or open-source solutions where practical.
- Protect user information and uploaded documents.
- Keep essential transaction notifications enabled.
- Allow donors to control optional recurring reminders.
- Avoid paid third-party APIs unless genuinely required.
- Do not integrate payment or money collection services.

---

## 2. Notification Architecture

Daan Manch will support two notification channels:

1. In-app notifications.
2. Email notifications.

Both channels will communicate important platform events to relevant users.

### Notification Flow

```text
User Action / Platform Event
          |
          v
Backend Business Logic
          |
          v
Notification Service
          |
          +--------------------+
          |                    |
          v                    v
In-App Notification       Email Service
          |                    |
          v                    v
MongoDB Notification     SMTP Provider
          |                    |
          v                    v
User Dashboard           User Email Inbox
```

The backend will decide when a notification should be created and who should receive it.

The frontend will retrieve and display notifications through REST APIs.

---

## 3. In-App Notifications

In-app notifications will be stored in the MongoDB `notifications` collection.

### Main Features

- Display notifications inside the user's dashboard.
- Show unread notification count.
- Display notification title and message.
- Show notification creation date and time.
- Allow users to mark notifications as read.
- Allow users to mark all their notifications as read.
- Link relevant notifications to donation or complaint details where applicable.

### Notification Interface

The dashboard will include:

- Notification bell icon.
- Unread count indicator.
- Notification list.
- Read/unread visual distinction.
- Relevant action link.

### Notification API Endpoints


| Method | Endpoint                                  | Purpose                        |
| -------- | ------------------------------------------- | -------------------------------- |
| GET    | `/api/notifications`                      | Get own notifications          |
| GET    | `/api/notifications/unread-count`         | Get unread count               |
| PATCH  | `/api/notifications/:notificationId/read` | Mark one notification as read  |
| PATCH  | `/api/notifications/read-all`             | Mark all notifications as read |

Users must only be able to access and update their own notifications.

### Notification Read Status

Each notification will maintain:

- `isRead`
- `readAt`

A notification will be marked as read when the user performs the corresponding action.

---

## 4. Email Notification Integration

**Technology:** Nodemailer

Nodemailer will be used to send emails through a configured SMTP provider.

The actual SMTP provider will be selected during implementation based on availability, reliability, and free-tier limits.

### Email Notification Events


| Event                       | Recipient                    | Purpose                                |
| ----------------------------- | ------------------------------ | ---------------------------------------- |
| Registration submitted      | Registering user             | Confirm registration                   |
| Verification approved       | NGO / Beneficiary            | Inform approval                        |
| Verification rejected       | NGO / Beneficiary            | Inform rejection and reason            |
| Donation request received   | Selected recipient           | Notify about a new request             |
| Donation request accepted   | Donor                        | Confirm acceptance                     |
| Pickup schedule confirmed   | Donor and selected recipient | Share confirmed schedule               |
| Pickup rescheduled          | Donor and selected recipient | Inform about schedule change           |
| Donation collected          | Donor                        | Confirm collection                     |
| Donation distributed        | Donor                        | Confirm distribution                   |
| Pending request reminder    | Selected recipient           | Remind about an unanswered request     |
| Complaint status updated    | Complaint submitter          | Inform about complaint progress        |
| Optional recurring reminder | Donor                        | Encourage considering another donation |

### Email Template Structure

Each email should contain:

- Daan Manch branding.
- Clear subject line.
- Relevant notification message.
- Related donation or complaint reference, where applicable.
- Link to the relevant dashboard page.
- Basic contact information.

Email content should be concise and should not expose private information.

### Email Service Responsibilities

- Connect to the configured SMTP server.
- Send emails using reusable templates.
- Handle delivery errors.
- Record delivery outcome where applicable.
- Avoid exposing SMTP credentials.
- Prevent failed email delivery from silently undoing a completed database operation.

### Email Configuration

Required environment variables:

```env
EMAIL_HOST=your_smtp_host
EMAIL_PORT=587
EMAIL_USER=your_email
EMAIL_PASSWORD=your_email_password
EMAIL_FROM=your_sender_email
```

These values must be stored securely in the backend environment.

---

## 5. Essential and Optional Notifications

Notifications will be divided into two categories.

### Essential Transaction Notifications

These notifications are always enabled.

Examples:

- Registration confirmation.
- Verification decisions.
- New donation request.
- Donation acceptance.
- Pickup confirmation or rescheduling.
- Collection and distribution updates.
- Complaint status updates.
- Pending request reminder.

Users cannot disable essential transaction notifications through optional reminder settings.

### Optional Notifications

The optional recurring donation reminder is controlled by the donor.

The donor can:

- Enable recurring reminders.
- Disable recurring reminders.
- Receive reminders at the configured interval.

Disabling optional reminders must not affect essential transaction notifications.

---

## 6. Pending Donation Request Reminder

The platform will send one reminder when a donation request remains unanswered for 24 hours.

### Reminder Conditions

- Donation request status must be `pending`.
- At least 24 hours must have passed since donation creation.
- No reminder must have been sent previously.
- The request must still be pending when the reminder is processed.

### Reminder Workflow

```text
Donation Request Created
          |
          v
Request Status = Pending
          |
          v
Wait Until 24 Hours Have Passed
          |
          v
Check Current Request Status
          |
          +----------------------+
          |                      |
          v                      v
      Accepted                Pending
          |                      |
          v                      v
   Do Not Send             Check Reminder
                              Timestamp
                                 |
                                 v
                         Reminder Not Sent?
                                 |
                                 v
                         Send One Reminder
                                 |
                                 v
                     Save reminderSentAt
```

### Reminder Behaviour

- Reminder is sent to the selected NGO or beneficiary.
- An in-app notification is created.
- A reminder email is sent.
- `reminderSentAt` is stored in the donation record.
- No additional reminder is sent for the same request.
- The request remains pending if the recipient does not respond.
- The reminder does not automatically reject, cancel, or close the donation.

### Technical Implementation

A scheduled backend task will periodically identify eligible pending requests.

The implementation must:

- Query only eligible pending requests.
- Check the reminder timestamp.
- Recheck the request status before sending.
- Prevent duplicate reminder processing.
- Record successful reminder processing.

The exact scheduling frequency will be finalized during implementation.

---

## 7. Optional Recurring Donation Reminders

Recurring reminders will help donors remember to consider donating again.

They will not create donation requests automatically.

### Default Reminder Interval

Suggested default interval: Every 3 months.

The donor can enable or disable the reminder.

### Reminder Settings


| Field            | Description                            |
| ------------------ | ---------------------------------------- |
| `enabled`        | Whether recurring reminders are active |
| `intervalMonths` | Reminder interval, default 3           |
| `nextReminderAt` | Next reminder date, when scheduled     |

These settings will be stored inside the donor's profile.

### Recurring Reminder Workflow

1. Donor enables recurring reminders.
2. Backend stores the selected reminder interval.
3. Backend determines the next reminder date.
4. Scheduled task checks eligible donor accounts.
5. In-app and email reminders are generated.
6. Donor decides whether to create a new donation.
7. Donor can disable reminders at any time.

### Important Rules

- No automatic donation creation.
- No automatic recipient selection.
- No automatic pickup scheduling.
- No automatic item selection.
- Donor must manually decide whether to create another donation.
- Essential transaction notifications remain enabled even when recurring reminders are disabled.

---

## 8. File Upload Integration

File uploads are required for verification documents and optional platform images.

**Backend Library:** Multer

### Supported Upload Categories


| Upload Type                | User                      |
| ---------------------------- | --------------------------- |
| NGO verification documents | NGO                       |
| Beneficiary identity proof | Beneficiary               |
| Beneficiary address proof  | Beneficiary               |
| Donation item photos       | Donor                     |
| Profile images             | Registered users          |
| Complaint attachments      | Donor / NGO / Beneficiary |

### Upload Flow

```text
User Selects File
        |
        v
Frontend Basic Validation
        |
        v
Multipart Form Submission
        |
        v
Backend Authentication
        |
        v
Multer File Processing
        |
        v
File Type and Size Validation
        |
        v
Secure File Storage
        |
        v
Save File Metadata in MongoDB
        |
        v
Return Upload Result
```

### File Validation

The backend must:

- Validate allowed file types.
- Check actual file content where practical, not only the filename extension.
- Restrict file size.
- Generate safe storage names.
- Reject unsupported or executable files.
- Prevent unauthorized file access.
- Avoid exposing private storage paths.
- Handle upload failures safely.

### Recommended File Formats


| File Purpose           | Allowed Formats      |
| ------------------------ | ---------------------- |
| Verification documents | PDF, JPG, JPEG, PNG  |
| Donation item photos   | JPG, JPEG, PNG, WebP |
| Profile images         | JPG, JPEG, PNG, WebP |
| Complaint attachments  | PDF, JPG, JPEG, PNG  |

The backend will enforce the final allowed file types and size limits.

### Storage Strategy

The actual file storage provider will be selected during implementation.

The project will use a storage approach compatible with AWS deployment and persistent file access.

MongoDB will store only file metadata and storage references.

Actual file contents will not be stored inside MongoDB documents.

### Private and Public File Access

**Private files:**

- NGO verification documents.
- Beneficiary verification documents.
- Other sensitive identity or address documents.

These files must be accessible only to the document owner and authorized Admin users.

**Controlled user content:**

- Donation item photos.
- Profile images.
- Complaint attachments.

Access must follow the relevant user permissions and privacy requirements.

No private verification document should be exposed through a public URL.

---

## 9. Optional Map Integration

**Map Library:** Leaflet
**Map Data Provider:** OpenStreetMap

Map integration is optional and will be used only if it improves address selection or location visualization within the approved project scope.

### Possible Uses

- Display a selected pickup address on a map.
- Help users understand the location associated with a donation.
- Provide a visual representation of an entered address.

### Technology


| Technology    | Purpose                       |
| --------------- | ------------------------------- |
| Leaflet       | Interactive map display       |
| OpenStreetMap | Map tiles and geographic data |

### Important Restrictions

- No paid Google Maps API integration.
- No Google Maps API key requirement.
- No courier tracking.
- No live pickup-agent tracking.
- No automatic pickup route optimization.
- No automatic recipient matching based on maps.
- No third-party logistics integration.

### Address Handling

The platform will primarily use manually entered addresses.

If map visualization is implemented, coordinates may be stored as optional address metadata where needed.

Map integration must not become a dependency for creating a donation request.

### Map Usage Decision

For Phase 1, map integration is optional. The main donation workflow must work correctly using standard address forms even if maps are not implemented.

OpenStreetMap tile and geocoding services have usage policies and rate limits. Any selected service must be used in accordance with its terms.

---

## 10. Integration Security

All external integrations must follow secure implementation practices.

### Email Security

- Store SMTP credentials in environment variables.
- Never expose email credentials to frontend code.
- Validate recipient email addresses.
- Avoid sending private verification information.
- Handle email failures safely.

### File Upload Security

- Validate file type and size.
- Generate safe filenames.
- Restrict private document access.
- Prevent executable uploads.
- Avoid public exposure of sensitive documents.
- Do not trust user-provided file paths.

### Map Security

- Do not expose private address information unnecessarily.
- Use only the location information required for the intended feature.
- Avoid transmitting sensitive user details to external map services.

### General Integration Security

- Use HTTPS in production.
- Validate all incoming data.
- Restrict access by role and record ownership.
- Keep API credentials on the backend.
- Log failures without recording passwords, tokens, or sensitive documents.

---

## 11. Error Handling and Reliability

Each integration must handle failures independently.


| Integration          | Possible Failure           | Expected Behaviour                                         |
| ---------------------- | ---------------------------- | ------------------------------------------------------------ |
| In-app notifications | Database operation failure | Log error and handle notification failure                  |
| Email                | SMTP unavailable           | Preserve completed core operation and handle email failure |
| File upload          | Unsupported file           | Reject upload with a clear message                         |
| File storage         | Storage unavailable        | Return controlled error and avoid saving invalid metadata  |
| Map                  | Map tiles unavailable      | Keep address form usable                                   |
| Scheduled reminder   | Task execution failure     | Log failure and safely retry eligible work                 |

### Reliability Rules

- Notification failure must not incorrectly change donation status.
- Email failure must not undo a successful donation acceptance or progress update.
- Failed uploads must not create broken file references.
- Reminder processing must avoid duplicate sends.
- Map availability must not block donation submission.

---

## 12. Environment Configuration

Example backend configuration:

```env
# Email
EMAIL_HOST=your_smtp_host
EMAIL_PORT=587
EMAIL_USER=your_email
EMAIL_PASSWORD=your_email_password
EMAIL_FROM=your_sender_email

# File storage
UPLOAD_STORAGE_PATH=your_persistent_storage_directory

# Frontend URL
FRONTEND_URL=http://localhost:5173
```

The actual storage path and email configuration will be set separately for development and production.

All credentials and private configuration values must remain outside GitHub.

---

## 13. Testing Requirements

### In-App Notification Testing

- Notification creation.
- Correct recipient assignment.
- Read/unread state.
- Mark one notification as read.
- Mark all notifications as read.
- Unread count accuracy.
- Unauthorized notification access.

### Email Testing

- Registration confirmation.
- Verification decision emails.
- Donation request emails.
- Acceptance and pickup update emails.
- Collection and distribution emails.
- Complaint status emails.
- Email failure handling.

### Pending Reminder Testing

- Reminder after 24 hours.
- No reminder before 24 hours.
- No reminder after request acceptance.
- Exactly one reminder per request.
- No automatic rejection or closure.

### Recurring Reminder Testing

- Enable reminders.
- Disable reminders.
- Correct interval calculation.
- No automatic donation creation.
- Essential notifications unaffected by optional reminder settings.

### File Upload Testing

- Valid file upload.
- Unsupported file rejection.
- File size restriction.
- Unauthorized document access.
- Private document access permissions.
- Invalid file upload handling.
- Storage failure handling.

### Map Testing

If map integration is implemented:

- Map display.
- Address visualization.
- Map loading failure.
- Address form usability without maps.
- No exposure of unnecessary private location data.

---

## 14. Phase 1 Integration Scope

### Included

- In-app notifications.
- Email notifications.
- One-time 24-hour pending request reminder.
- Optional recurring donation reminders.
- Secure document uploads.
- Optional donation item photos.
- Optional profile images.
- Optional complaint attachments.
- Optional Leaflet and OpenStreetMap visualization.

### Excluded

- WhatsApp notifications.
- SMS notifications.
- Push notifications.
- Payment gateway integration.
- Money collection or transfers.
- Courier or pickup-agent services.
- Live location tracking.
- Advanced route optimization.
- Paid Google Maps API.
- Automatic recipient matching.
- Automatic donation creation.

---

## 15. Final Integration Summary


| Area                     | Technology / Decision               |
| -------------------------- | ------------------------------------- |
| In-App Notifications     | MongoDB + React UI                  |
| Email Notifications      | Nodemailer + SMTP                   |
| Pending Request Reminder | Scheduled backend task              |
| Recurring Reminders      | Optional donor-controlled reminders |
| File Upload              | Multer                              |
| File Metadata            | MongoDB                             |
| Actual File Storage      | Persistent secure storage           |
| Map Library              | Leaflet (optional)                  |
| Map Data                 | OpenStreetMap                       |
| WhatsApp / SMS           | Not included                        |
| Push Notifications       | Not included                        |
| Payments                 | Not included                        |

**Conclusion:** The notification and integration architecture provides the communication and file-handling capabilities required by Daan Manch. It keeps essential notifications reliable, optional reminders under donor control, and sensitive documents protected while avoiding unnecessary paid integrations and out-of-scope services.
