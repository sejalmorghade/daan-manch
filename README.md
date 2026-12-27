# Daan Manch (दान मंच)

**Donation & Reuse Platform for Clothes and Household Items**  
*Give Again. Make a Difference.*

Initial Operating City: **Nagpur, Maharashtra, India**

---

## 1. Overview

Daan Manch is a full-stack **MERN** web application that connects donors with administrator-verified NGOs and Individual Beneficiaries to donate clean, reusable clothes and household items.

**Important Platform Scope (Phase 1):**
- Daan Manch coordinates donation requests, pickup scheduling, and progress tracking.
- Daan Manch does **not** directly collect, transport, store, or distribute items.
- **No payments, cash collection, fundraising, fees, courier integrations, pickup-agent roles, SMS/WhatsApp/push notifications, or AI matching** are included in Phase 1.

---

## 2. User Roles

1. **Donor** — Register, manage Nagpur pickup addresses, browse verified recipients, create donations with multiple items, track progress milestones, reschedule pickup, manage optional recurring reminders, submit 1–5 star feedback after distribution, and file complaints.
2. **NGO** — Register with 5 required verification documents, await admin approval, receive & accept assigned requests (no Reject action), coordinate/reschedule pickup, update `Collected` and `Distributed` status, view history, and submit complaints.
3. **Individual Beneficiary** — Separate account type requiring 1 Government Identity Proof and 1 Address Proof (full Aadhaar numbers are never collected; masked Aadhaar is accepted), await admin approval, receive & accept assigned requests, coordinate pickup, update `Collected` and `Distributed` status, and submit complaints.
4. **Administrator** — Review and approve/reject/suspend NGOs and Beneficiaries, access private verification documents, manage users, manage categories and subcategories, monitor donations, manage/resolve complaints, view donor feedback, and inspect platform reports.

---

## 3. Technology Stack

- **Frontend:** React.js, Vite, React Router DOM, Bootstrap 5, Bootstrap Icons, Axios, Context API, Custom CSS3 (`Inter` typography)
- **Backend:** Node.js, Express.js, REST APIs, Mongoose, JWT (HTTP-only cookies), bcryptjs, express-validator, Multer, Nodemailer, node-cron, Helmet, CORS, Express Rate Limit, Double-Submit CSRF protection
- **Database:** MongoDB Atlas / MongoDB (7 collections: `users`, `donations`, `categories`, `subcategories`, `notifications`, `complaints`, `feedbacks`)
- **File Storage:** Configurable persistent local storage (`UPLOAD_STORAGE_PATH`), with private verification documents stored outside public directories and served only via authenticated owner/Admin routes.

---

## 4. Project Folder Structure

```text
Donation_Reuse_Patform/
├── backend/
│   ├── config/          # Environment, MongoDB, Nodemailer config
│   ├── controllers/     # REST API controllers (9 modules)
│   ├── middleware/      # Auth, role, CSRF, validation, upload, rate-limit, error handlers
│   ├── models/          # 7 Mongoose models
│   ├── routes/          # 9 Express route modules
│   ├── scripts/         # Database seed script (Admin + default categories)
│   ├── services/        # Email, notification, and reminder scheduler services
│   ├── tests/           # Automated integration & security test suite
│   ├── uploads/         # Persistent local storage (ignored by Git)
│   ├── utils/           # Response helper, token helper, file helper, sanitize
│   ├── validators/      # express-validator rules
│   ├── app.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/  # Common, dashboard, donation, notifications, complaints, profile
│   │   ├── context/     # AuthContext
│   │   ├── hooks/       # useAuth
│   │   ├── layouts/     # Public, Auth, Donor, NGO, Beneficiary, Admin layouts
│   │   ├── pages/       # Public, Auth, Donor, Recipient (NGO/Beneficiary), Admin pages
│   │   ├── routes/      # AppRoutes, ProtectedRoute, RoleBasedRoute
│   │   ├── services/    # Axios api client + 9 API service modules
│   │   ├── styles/      # Brand palette variables, global, components, responsive CSS
│   │   └── utils/       # Constants, date formatting, role redirect
│   ├── index.html
│   ├── vite.config.js
│   ├── .env.example
│   └── package.json
├── docs/                # 10 approved planning documents + original SRS
├── IMPLEMENTATION_STATUS.md
├── DEVELOPMENT_LOG.md
└── README.md
```

---

## 5. Local Development Setup

### Prerequisites
- Node.js 18+ (tested with Node.js `v24.16.0`)
- npm 9+ (on Windows PowerShell, use `npm.cmd` if script execution policy blocks `npm.ps1`)
- MongoDB Atlas connection string (or local MongoDB instance)

### Step 1: Configure Environment Variables

Copy the example files if needed:
- `backend/.env.example` → `backend/.env`
- `frontend/.env.example` → `frontend/.env`

Key variables in `backend/.env`:
- `PORT=5000`
- `NODE_ENV=development`
- `MONGODB_URI=your_mongodb_atlas_or_local_uri`
- `JWT_SECRET=your_strong_random_secret`
- `FRONTEND_URL=http://localhost:5173`
- `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, `EMAIL_PASSWORD`, `EMAIL_FROM` (optional in local dev; email delivery fails gracefully if SMTP is not configured)
- `UPLOAD_STORAGE_PATH=./uploads`
- `COOKIE_SECURE=false` (local HTTP)
- `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME`, `ADMIN_PHONE` (used by `seed.js`)

Key variable in `frontend/.env`:
- `VITE_API_BASE_URL=http://localhost:5000/api`

### Step 2: Install Dependencies

```bash
cd backend
npm install

cd ../frontend
npm install
```

### Step 3: Seed Initial Admin & Categories

Make sure `MONGODB_URI` points to a running MongoDB instance (local or Atlas), then run:

```bash
cd backend
npm run seed
```

This creates the initial Admin account (from `ADMIN_EMAIL` / `ADMIN_PASSWORD` in `.env`) and the 5 default categories with subcategories (`Clothes`, `Footwear`, `Books & Stationery`, `Toys & Games`, `Household Items`).

### Step 4: Start Backend & Frontend

Terminal 1 (Backend):
```bash
cd backend
npm run dev
```

Terminal 2 (Frontend):
```bash
cd frontend
npm run dev
```

Open `http://localhost:5173` in your browser. Backend API runs at `http://localhost:5000/api` (health check: `GET /api/health`).

---

## 6. Testing & Verification

### Automated Backend Integration & Security Tests
Uses Node's built-in test runner (`node --test`), `supertest`, and `mongodb-memory-server` (no live Atlas credentials required):

```bash
cd backend
node --test tests/api.test.js
```

### Frontend Production Build Verification

```bash
cd frontend
npm run build
```

---

## 7. Security Notes

- Passwords are hashed with `bcryptjs`.
- Authentication uses JWT stored in HTTP-only cookies (never `localStorage`).
- Double-submit CSRF protection (`XSRF-TOKEN` cookie + `X-CSRF-Token` header) guards state-changing requests.
- Private verification documents are stored under `backend/uploads/private/verifications` and are accessible only to the document owner and Admins via `GET /api/verifications/documents/:userId/:docId`.
- Donors cannot edit or cancel submitted donations; recipients have an Accept action only (no Reject action).
- Pending donation requests receive at most one 24-hour reminder via atomic claim update.
- Never commit `.env` files or uploaded private verification documents.

---

## 8. Documentation

All 10 approved planning documents and the original SRS are preserved inside `docs/`.  
Current development status and history are tracked in [IMPLEMENTATION_STATUS.md](./IMPLEMENTATION_STATUS.md) and [DEVELOPMENT_LOG.md](./DEVELOPMENT_LOG.md).

> **Note:** This repository is prepared for **local development and verification only**. No production deployment or GitHub publishing has been performed.
