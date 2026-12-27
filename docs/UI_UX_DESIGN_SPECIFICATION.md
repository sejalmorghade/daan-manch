
# Daan Manch — UI/UX Design Specification

**Project:** Daan Manch – Donation & Reuse Platform for Clothes and Household Items
**Document:** UI/UX Design Specification
**Document Number:** 04 of 10
**Project Phase:** Phase 1
**Frontend:** React.js + Vite
**UI Framework:** Bootstrap 5
**Styling:** CSS3 + Bootstrap
**Initial Operating City:** Nagpur, Maharashtra, India
**Status:** Final

---

## 1. Document Purpose

This document defines the visual design system, user interface standards, layout structure, reusable components, and responsive behaviour of the Daan Manch website.

It provides implementation guidelines for:

- Brand identity and visual direction.
- Color palette.
- Typography.
- Layout and spacing.
- Public website design.
- Authentication pages.
- Role-based dashboards.
- Forms and input fields.
- Tables and data presentation.
- Status indicators.
- Buttons and interactive elements.
- Notifications and feedback messages.
- Responsive design.

The design must remain consistent across all website pages and user roles.

All UI/UX implementation must follow:

- `PROJECT_FOUNDATION.md`
- `FEATURE_MODULE_BREAKDOWN.md`
- `WEBSITE_PAGES_NAVIGATION.md`

---

# 2. Design Philosophy

Daan Manch should have a clean, welcoming, trustworthy, and community-oriented design.

The website should communicate:

- Trust and transparency.
- Reuse and responsible donation.
- Community support.
- Simplicity and accessibility.
- Professionalism and reliability.

### 2.1 Design Principles

1. **Simple:** Users should understand how to donate and receive items without confusion.
2. **Consistent:** All pages should follow the same design system.
3. **Accessible:** Text, buttons, forms, and navigation should be easy to use.
4. **Responsive:** The website must work on desktop, tablet, and mobile.
5. **Trustworthy:** Verification status, donation progress, and important information should be clearly displayed.
6. **User-Friendly:** Important actions should be easy to find and complete.
7. **Professional:** Avoid unnecessary decoration, clutter, and inconsistent styling.

---

# 3. Brand Identity

## 3.1 Project Name

**Daan Manch (दान मंच)**

## 3.2 Project Title

Daan Manch – Donation & Reuse Platform for Clothes and Household Items.

## 3.3 Tagline

**Give Again. Make a Difference.**

## 3.4 Brand Meaning

Daan Manch represents a common platform that connects people willing to donate usable items with NGOs and individuals who need them.

The brand should communicate the idea of sharing, reuse, and community participation.

## 3.5 Logo Direction

The logo should be:

- Simple and recognizable.
- Suitable for a donation and reuse platform.
- Based on the concept of giving, sharing, or connection.
- Readable at small sizes.
- Suitable for website headers, authentication pages, and dashboard branding.

The logo should use the primary brand colors.

---

# 4. Color Palette

The website will use a warm, natural, and trustworthy color palette.

## 4.1 Primary Colors


| Color Name    | HEX Code  | Usage                                     |
| --------------- | ----------- | ------------------------------------------- |
| Primary Green | `#52796F` | Primary buttons, links, highlights        |
| Dark Green    | `#354F52` | Headings, navigation, important elements  |
| Warm Cream    | `#F7F5EF` | Main background                           |
| Soft White    | `#FFFFFF` | Cards, forms, content sections            |
| Light Sage    | `#E8EFEB` | Soft backgrounds and highlighted sections |

## 4.2 Secondary Colors


| Color Name    | HEX Code  | Usage                                  |
| --------------- | ----------- | ---------------------------------------- |
| Warm Beige    | `#E9E1D2` | Secondary backgrounds                  |
| Soft Orange   | `#D99A63` | Secondary highlights                   |
| Muted Brown   | `#8C735B` | Supporting text and decorative accents |
| Dark Charcoal | `#2D3436` | Main body text                         |
| Muted Gray    | `#6C757D` | Secondary text                         |

## 4.3 Status Colors


| Status              | Color     | Usage                                   |
| --------------------- | ----------- | ----------------------------------------- |
| Pending             | `#D99A2B` | Pending requests and verification       |
| Approved / Accepted | `#198754` | Approved accounts and accepted requests |
| Rejected            | `#DC3545` | Rejected verification applications      |
| Suspended           | `#6C757D` | Suspended accounts                      |
| In Progress         | `#0D6EFD` | Complaints being handled                |
| Resolved            | `#198754` | Resolved complaints                     |
| Collected           | `#0D6EFD` | Collected donations                     |
| Distributed         | `#198754` | Distributed donations                   |

Status indicators must include readable text, not color alone.

## 4.4 Color Usage Guidelines

- Use Primary Green for important actions.
- Use Dark Green for headings and strong visual elements.
- Use Warm Cream for page backgrounds.
- Use Soft White for cards and form containers.
- Use status colors consistently.
- Maintain sufficient contrast between text and background.
- Avoid excessive use of bright colors.
- Do not use too many colors within a single section.

---

# 5. Typography

The website will use a clean, modern, and readable typography system.

## 5.1 Font Families

**Primary Font:** Inter

**Secondary Font:** System sans-serif fallback.

Suggested CSS:

```css
font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
```

## 5.2 Typography Hierarchy


| Element           | Suggested Size | Weight |
| ------------------- | ---------------: | -------- |
| Main Page Heading |       32–40px | 700    |
| Section Heading   |       24–30px | 600    |
| Subheading        |       18–22px | 600    |
| Card Heading      |       16–20px | 600    |
| Body Text         |       14–16px | 400    |
| Labels            |           14px | 500    |
| Helper Text       |       12–13px | 400    |
| Buttons           |       14–16px | 600    |

## 5.3 Typography Guidelines

- Use clear heading hierarchy.
- Avoid excessively small text.
- Maintain consistent line spacing.
- Use readable font sizes on mobile devices.
- Use bold text only for emphasis and important information.

---

# 6. Layout and Spacing System

The website will use Bootstrap's responsive grid system and layout utilities.

## 6.1 Main Layout

The website will use:

- A centered content container.
- Responsive Bootstrap grid.
- Consistent horizontal and vertical spacing.
- Reusable content sections.
- Card-based layouts where appropriate.

## 6.2 Spacing Guidelines

Use a consistent spacing scale:


| Spacing         |    Value |
| ----------------- | ---------: |
| Extra Small     |      4px |
| Small           |      8px |
| Medium          |     16px |
| Large           |     24px |
| Extra Large     |     32px |
| Section Spacing | 48–64px |

Bootstrap spacing utilities should be preferred wherever practical.

## 6.3 Border Radius


| Element        | Suggested Radius |
| ---------------- | -----------------: |
| Small Inputs   |              6px |
| Buttons        |              6px |
| Cards          |             10px |
| Modal          |             12px |
| Large Sections |             12px |

## 6.4 Shadows

- Use subtle shadows for cards and dropdowns.
- Avoid heavy shadows.
- Maintain consistent shadow styling.
- Do not use unnecessary visual effects.

---

# 7. Public Website UI Design

## 7.1 Header and Navigation

The public header should include:

- Daan Manch logo and brand name.
- Home.
- About Us.
- How It Works.
- FAQs.
- Contact Us.
- Login.
- Register.

**Design Guidelines:**

- Clean horizontal navigation on desktop.
- Sticky header may be used if it improves navigation.
- Collapsible navigation on mobile.
- Primary registration action should be visually distinguishable.
- Maintain consistent branding.

## 7.2 Home Page

The home page should introduce the platform clearly.

**Recommended Section Layout:**

1. Header.
2. Hero section.
3. Short platform introduction.
4. How It Works section.
5. Supported donation categories.
6. Donor and recipient introduction.
7. Registration call-to-action.
8. Footer.

**Hero Section:**

- Clear headline.
- Short supporting description.
- Primary call-to-action.
- Secondary informational action.
- Relevant donation and community-themed visual.

The hero section must clearly communicate that Daan Manch connects donors with recipients.

## 7.3 Informational Pages

About Us, How It Works, FAQs, Contact Us, Terms, and Privacy Policy should use a consistent content layout.

**Design Guidelines:**

- Clear page title.
- Readable content width.
- Proper section headings.
- Consistent spacing.
- Responsive text layout.
- Simple visual presentation.

---

# 8. Authentication UI Design

Authentication pages should have a clean and focused design.

## 8.1 Login Page

**Layout:**

- Daan Manch logo.
- Welcome heading.
- Email input.
- Password input.
- Login button.
- Registration link.
- Validation and error messages.

## 8.2 Registration Pages

Registration forms should be organized into clear sections.

**Donor Registration:**

- Personal information.
- Contact information.
- Password details.

**NGO Registration:**

- Organization information.
- Authorized representative information.
- Contact details.
- Address.
- Verification document uploads.

**Individual Beneficiary Registration:**

- Personal information.
- Contact information.
- Current address.
- Identity proof.
- Address proof.

**Design Guidelines:**

- Use clear field labels.
- Mark required fields.
- Provide appropriate validation messages.
- Display accepted file types and upload restrictions.
- Group related fields together.
- Avoid unnecessarily long or cluttered forms.

## 8.3 Verification Status UI

The verification status page should display the current account status prominently.

Use clear status indicators for:

- Pending.
- Approved.
- Rejected.
- Suspended.

Display relevant explanatory text below the status.

---

# 9. Dashboard UI Design

All dashboards must follow a consistent design system while displaying role-specific information.

## 9.1 Common Dashboard Layout

**Desktop Layout:**

- Sidebar navigation.
- Top header.
- Main content area.
- Dashboard cards.
- Data tables or activity sections.

**Mobile Layout:**

- Collapsible sidebar or navigation drawer.
- Compact top header.
- Stacked dashboard cards.
- Responsive content sections.

## 9.2 Dashboard Summary Cards

Summary cards should display important information.

Examples:

**Donor:**

- Total Donations.
- Donations in Progress.
- Completed Donations.

**NGO:**

- Assigned Requests.
- Pending Requests.
- Collected Donations.
- Distributed Donations.

**Individual Beneficiary:**

- Assigned Requests.
- Pending Requests.
- Collected Donations.
- Distributed Donations.

**Admin:**

- Total Donors.
- Total NGOs.
- Total Beneficiaries.
- Total Donations.
- Pending Verifications.
- Pending Complaints.

**Design Guidelines:**

- Use consistent card sizes.
- Keep headings short.
- Highlight important numbers.
- Use subtle backgrounds and borders.
- Avoid excessive decorative icons.

## 9.3 Sidebar Design

Each role will have its own sidebar navigation.

**Donor Sidebar:**

- Dashboard.
- Create Donation.
- My Donations.
- Recipients.
- Pickup Addresses.
- Donation History.
- Notifications.
- Reminders.
- Feedback.
- Complaints.
- Profile.

**NGO Sidebar:**

- Dashboard.
- Donation Requests.
- Donations.
- Donation History.
- Notifications.
- Complaints.
- Profile.
- Verification Status.

**Individual Beneficiary Sidebar:**

- Dashboard.
- Donation Requests.
- Donations.
- Donation History.
- Notifications.
- Complaints.
- Profile.
- Verification Status.

**Admin Sidebar:**

- Dashboard.
- User Management.
- Donor Management.
- NGO Management.
- Beneficiary Management.
- NGO Verification.
- Beneficiary Verification.
- Donation Management.
- Category Management.
- Complaint Management.
- Feedback Management.
- Reports.
- Notifications.
- Profile.

Navigation options must be displayed according to the logged-in user's role and account status.

---

# 10. Donation UI Design

## 10.1 Create Donation Form

The donation form should use a structured layout.

**Sections:**

1. Item Category.
2. Item Subcategory.
3. Item Details.
4. Quantity.
5. Optional Description.
6. Optional Photograph Upload.
7. Recipient Selection.
8. Pickup Address.
9. Pickup Date and Time.
10. Review and Submit.

**Design Guidelines:**

- Use clear labels and helper text.
- Group item information together.
- Clearly distinguish required and optional fields.
- Provide a review step before submission.
- Show validation errors near the relevant fields.
- Avoid overwhelming users with unnecessary information.

## 10.2 Recipient Selection UI

Display eligible NGOs and Individual Beneficiaries using clean cards or a structured list.

Each recipient entry should display only relevant information needed for selection.

Provide a clear selection action.

Only approved and active recipients should be available.

## 10.3 Donation Tracking UI

Donation progress should be displayed using a clear step-based progress indicator.

**Progress Milestones:**

1. Donation Created.
2. Request Accepted.
3. Pickup Scheduled.
4. Collected.
5. Distributed.

**Design Guidelines:**

- Clearly identify the current milestone.
- Distinguish completed and pending milestones.
- Use readable labels.
- Show relevant date and time information where available.
- Ensure progress remains understandable on mobile devices.

## 10.4 Donation Cards

Donation cards may display:

- Donation reference.
- Item summary.
- Recipient name.
- Current progress.
- Pickup schedule.
- View Details action.

Only relevant information should be shown to each role.

---

# 11. Forms and Input Design

All forms must follow a consistent style.

## 11.1 Input Fields

- Clear field labels.
- Appropriate input types.
- Required field indicators.
- Consistent input height.
- Proper spacing.
- Visible focus state.
- Clear validation messages.

## 11.2 Buttons


| Button Type | Usage                                               |
| ------------- | ----------------------------------------------------- |
| Primary     | Main actions such as Submit, Login, Create Donation |
| Secondary   | Supporting actions                                  |
| Success     | Approval or confirmation actions                    |
| Danger      | Rejection or destructive administrative actions     |
| Outline     | Secondary navigation and less prominent actions     |

Buttons must have:

- Consistent padding.
- Readable text.
- Clear hover and focus states.
- Disabled states where actions are unavailable.

The UI must not display donor edit or cancel actions for submitted donations or recipient Reject actions.

## 11.3 File Upload Controls

File upload controls must display:

- Accepted file formats.
- Maximum file size.
- Selected file name.
- Upload validation feedback.
- Optional or required status.

Private verification documents must not be displayed through public file URLs.

---

# 12. Tables and Data Presentation

Tables will be used for administrative records and donation lists where appropriate.

## 12.1 Table Design

- Clear column headings.
- Consistent row spacing.
- Readable text.
- Appropriate column widths.
- Responsive behaviour.
- Pagination where needed.
- Search and filters where required.

## 12.2 Donation Table

Possible columns:

- Donation Reference.
- Donor.
- Recipient.
- Item Summary.
- Request Status.
- Donation Progress.
- Created Date.
- Actions.

Displayed columns must be adjusted according to the user's role and permissions.

## 12.3 User Management Table

Possible columns:

- User Name.
- Email.
- Role.
- Account Status.
- Registration Date.
- Actions.

## 12.4 Complaint Table

Possible columns:

- Complaint Reference.
- Submitted By.
- User Role.
- Complaint Date.
- Complaint Status.
- Actions.

## 12.5 Responsive Tables

On smaller screens:

- Use Bootstrap responsive table containers.
- Allow horizontal scrolling where necessary.
- Avoid cutting off important information.
- Keep important actions accessible.

---

# 13. Status Badges and Indicators

Status badges must use consistent colors and readable labels.

## 13.1 Account Status


| Status    | Suggested Color |
| ----------- | ----------------- |
| Pending   | Warning         |
| Approved  | Success         |
| Rejected  | Danger          |
| Suspended | Secondary       |

## 13.2 Donation Request Status


| Status   | Suggested Color |
| ---------- | ----------------- |
| Pending  | Warning         |
| Accepted | Success         |

## 13.3 Donation Progress


| Milestone        | Suggested Color |
| ------------------ | ----------------- |
| Donation Created | Secondary       |
| Request Accepted | Success         |
| Pickup Scheduled | Primary         |
| Collected        | Primary         |
| Distributed      | Success         |

## 13.4 Complaint Status


| Status      | Suggested Color |
| ------------- | ----------------- |
| Pending     | Warning         |
| In Progress | Primary         |
| Resolved    | Success         |

Status labels must remain visible even if colors are unavailable or difficult to distinguish.

---

# 14. Notifications and Feedback UI

## 14.1 Notification UI

Notifications should be displayed through:

- Header notification icon.
- Notification count indicator where applicable.
- Notification list.
- Relevant notification details.
- Link to associated donation or complaint.

## 14.2 Success Messages

Examples:

- Registration successful.
- Donation submitted successfully.
- Donation request accepted.
- Pickup schedule updated.
- Complaint submitted successfully.
- Feedback submitted successfully.

## 14.3 Error Messages

Examples:

- Invalid login credentials.
- Required field missing.
- Invalid file format.
- File size exceeds the permitted limit.
- Unauthorized access.
- Operation could not be completed.

## 14.4 Empty States

When no records are available, display clear messages.

Examples:

- No donations found.
- No pending requests.
- No notifications available.
- No complaints submitted.
- No feedback available.

Empty states should guide users toward the relevant permitted action where applicable.

---

# 15. Modal and Confirmation Design

Modals may be used for actions that need confirmation or additional information.

Examples:

- Confirm donation submission.
- Confirm NGO approval.
- Confirm beneficiary approval.
- Confirm account suspension.
- Confirm complaint status update.

**Design Guidelines:**

- Use clear modal headings.
- Explain the action briefly.
- Provide clearly labelled action buttons.
- Avoid unnecessary confirmation steps.
- Destructive or sensitive administrative actions should require confirmation.

Modals must not introduce actions excluded from the approved project scope.

---

# 16. Icons and Visual Assets

Icons should be simple, consistent, and easy to understand.

Suitable icon categories include:

- User and profile.
- Donation and sharing.
- Clothing and household items.
- Notifications.
- Dashboard.
- Pickup location.
- History.
- Feedback.
- Complaints.
- Administration.

**Guidelines:**

- Use one consistent icon library.
- Avoid mixing unrelated icon styles.
- Icons should support text labels, not replace important labels.
- Images must be relevant to donation and reuse.
- Avoid unnecessary decorative graphics.

---

# 17. Responsive Design Specification

The website must work across desktop, tablet, and mobile devices.

## 17.1 Desktop

- Full navigation bar.
- Sidebar-based dashboards.
- Multi-column layouts where suitable.
- Dashboard summary cards in rows.
- Readable tables and forms.

## 17.2 Tablet

- Responsive navigation.
- Collapsible sidebar.
- Adjusted dashboard card layout.
- Forms and tables adapted to available width.
- Consistent spacing.

## 17.3 Mobile

- Collapsible public navigation.
- Mobile-friendly dashboard navigation.
- Single-column content layouts where appropriate.
- Full-width form controls.
- Touch-friendly buttons.
- Responsive tables.
- Readable text without horizontal page overflow.

## 17.4 Bootstrap Breakpoints

Use Bootstrap's standard responsive breakpoints:


| Breakpoint | Minimum Width | Target        |
| ------------ | --------------: | --------------- |
| XS         |   Below 576px | Mobile        |
| SM         |         576px | Large mobile  |
| MD         |         768px | Tablet        |
| LG         |         992px | Small desktop |
| XL         |        1200px | Desktop       |
| XXL        |        1400px | Large desktop |

The layout should adapt naturally using Bootstrap's grid system and responsive utilities.

---

# 18. Accessibility and Usability

The UI should follow basic accessibility practices.

- Use semantic HTML elements.
- Associate form labels with inputs.
- Provide meaningful button labels.
- Maintain readable text contrast.
- Make interactive elements keyboard accessible.
- Display visible focus states.
- Do not communicate status through color alone.
- Provide alternative text for meaningful images.
- Display validation errors clearly.
- Avoid unnecessarily complex navigation.

---

# 19. Frontend Styling Standards

## 19.1 Technology

- React.js with Vite.
- Bootstrap 5.
- Custom CSS3.
- Bootstrap Icons or another consistent icon library.

## 19.2 Styling Rules

- Use Bootstrap components and utilities wherever practical.
- Keep custom CSS organized.
- Reuse common styling classes.
- Avoid excessive inline styles.
- Avoid duplicate CSS definitions.
- Maintain consistent colors, spacing, typography, and component styles.
- Keep responsive styles organized.
- Do not use multiple styling frameworks unnecessarily.

## 19.3 Component Reusability

Common components should be reusable across pages.

Examples:

- Header.
- Footer.
- Sidebar.
- Dashboard cards.
- Status badges.
- Form controls.
- Data tables.
- Notification list.
- Confirmation modal.
- Donation progress indicator.

Reusable components should support role-specific content without duplicating the same UI implementation unnecessarily.

---

# 20. UI/UX Implementation Rules

1. All pages must follow the approved Daan Manch brand identity.
2. Use Bootstrap as the primary UI framework.
3. Use the defined color palette consistently.
4. Use Inter as the primary font.
5. Maintain consistent spacing and typography.
6. Use reusable components wherever practical.
7. Keep dashboards role-specific.
8. Display only permitted actions to each user role.
9. Clearly display account, request, donation, and complaint statuses.
10. Keep forms simple and properly validated.
11. Ensure all pages are responsive.
12. Protect private information and verification documents.
13. Display meaningful success, error, and empty-state messages.
14. Avoid unnecessary animations and visual effects.
15. Do not introduce features outside the approved Phase 1 scope.

---
