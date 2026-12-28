Daan Manch – Donation & Reuse Platform

### Give Again. Make a Difference.

Daan Manch (दान मंच) is a web-based donation and reuse platform that connects donors with NGOs and eligible individual beneficiaries to facilitate the donation of clothes and household items.

The platform provides a structured process for user registration, recipient verification, donation requests, pickup coordination, progress tracking, notifications, complaints, and feedback.

---

## Live Application

[https://daanmanch.duckdns.org/](https://daanmanch.duckdns.org/)

## GitHub Repository

[https://github.com/sejalmorghade/daan-manch](https://github.com/sejalmorghade/daan-manch)

---

## Project Overview

Many clothes and household items that are no longer needed by one person may still be useful to someone else.

Daan Manch aims to make this exchange more organized by providing a centralized platform where donors can connect with NGOs and eligible individual beneficiaries.

The platform supports a structured donation lifecycle, from creating a donation request to recipient acceptance, pickup coordination, collection, and distribution.

**Initial Service Area:** Nagpur, Maharashtra, India

**Internship Organization:** Unified Mentor

---

## User Roles


| Role                   | Description                                                                                                            |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| Donor                  | Creates donation requests,`provides pickup details, coordinates pickup schedules, ` donations, and submits feedback.   |
| NGO                    | Registers an organization, completes verification, accepts donations, and manages collection and distribution updates. |
| Individual Beneficiary | Registers for assistance, completes verification, accepts assigned donations, and collects items personally.           |
| Admin                  | Manages users, verifies recipients, manages categories, monitors donations, and handles complaints and feedback.       |

---

## Key Features

### Authentication and User Management

- Role-based registration and login.
- Secure password hashing.
- JWT-based authentication using HTTP-only cookies.
- Protected routes and role-based authorization.
- Profile management.

### Recipient Verification

- NGO registration with five supporting documents.
- Individual beneficiary registration with identity and address proof (masked Aadhaar is accepted).`
- Admin approval, rejection, and suspension.
- Restricted recipient functionality for unapproved accounts.

### Donation Management

- Create donation requests.
- Select one recipient per donation.
- Add multiple donated items.
- Select categories and subcategories.
- Provide item quantity, unit, condition, and description.
- Upload optional item photographs.
- View donation history and progress.

### Pickup Coordination

- Manage saved donor pickup addresses.
- Coordinate pickup schedules.
- Support pickup rescheduling by both parties.
- Track collection and distribution progress.

### Notifications

- In-app notifications.
- Email notifications.
- Pending request reminders.
- Optional reminders for recurring donation intentions (donations are not created automatically).

### Complaints and Feedback

- Complaint submission by donors, NGOs, and beneficiaries.
- Admin complaint management.
- Donor ratings and feedback after distribution.

### Admin Management

- Dashboard and activity overview.
- User management.
- NGO and beneficiary verification.
- Category and subcategory management.
- Donation monitoring.
- Complaint and feedback management.

---

## Donation Workflow

```text
Donor Registration
        |
        v
Donor Login
        |
        v
Select Recipient
        |
        v
Add Donation Details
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
Pickup Scheduling
        |
        v
Donation Collected
        |
        v
Donation Distributed
        |
        v
Donor Feedback
```

### Donation Progress Stages

1. Created
2. Pending
3. Accepted
4. Pickup Scheduled
5. Collected
6. Distributed

---

## Technology Stack


| Technology          | Purpose                             |
| --------------------- | ------------------------------------- |
| MongoDB Atlas       | Cloud database                      |
| Mongoose            | MongoDB object modeling             |
| Express.js          | Backend framework                   |
| React.js            | Frontend library                    |
| Vite                | Frontend development and build tool |
| Node.js             | Backend runtime                     |
| Bootstrap 5         | Responsive UI framework             |
| Bootstrap Icons     | Interface icons                     |
| Custom CSS          | Additional styling                  |
| JWT                 | Authentication                      |
| bcryptjs            | Password hashing                    |
| Nodemailer          | Email service                       |
| Multer              | File uploads                        |
| Helmet              | Security headers                    |
| Express Rate Limit  | API rate limiting                   |
| Node.js Test Runner | Automated testing                   |
| Supertest           | API testing                         |

**Architecture:** MERN Stack (MongoDB, Express.js, React.js, Node.js)

---

## System Architecture

```text
             User
               |
               v
       React.js Frontend
           (Vite)
               |
               | REST API
               v
       Express.js Backend
               |
       +-------+--------+
       |       |        |
       v       v        v
   MongoDB   Security  Email
    Atlas   Middleware Service
```

---

## Project Structure

```text
Donation_Reuse_Patform/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── services/
│   ├── tests/
│   ├── utils/
│   ├── validators/
│   ├── uploads/
│   ├── app.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── styles/
│   │   └── utils/
│   ├── package.json
│   └── vite.config.js
│
├── docs/
│   ├── SRS_Original_Reference.md
│   ├── SRS_Final.md
│   ├── DATABASE_SCHEMA.md
│   ├── DEVELOPER_DOCUMENTATION.md
│   ├── DEPLOYMENT_GUIDE.md
│   ├── TESTING_VERIFICATION_REPORT.md
│   ├── USER_GUIDE.md
│   └── PROJECT_REPORT.md
│
└── README.md
```

---

## Installation and Local Setup

### Prerequisites

Install the following before running the project:

- Node.js
- npm
- MongoDB Atlas account or another supported MongoDB connection
- Git
- Visual Studio Code (recommended)

### 1. Clone the Repository

```bash
git clone https://github.com/sejalmorghade/daan-manch.git
```

Navigate to the project directory:

```bash
cd daan-manch
```

### 2. Backend Setup

Open a terminal:

```bash
cd backend
npm install
```

Create a local environment file:

```bash
cp .env.example .env
```

On Windows PowerShell, you can use:

```powershell
Copy-Item .env.example .env
```

Configure the required environment variables in `backend/.env`.

Start the backend development server:

```bash
npm run dev
```

The backend runs on the configured port, which is 5000 in the development setup.

### 3. Frontend Setup

Open another terminal from the project root:

```bash
cd frontend
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Open the local frontend URL displayed in the terminal, typically:

[http://localhost:5173/](http://localhost:5173/)

### 4. Production Build

To create the frontend production build:

```bash
cd frontend
npm run build
```

The generated production files are placed in the `frontend/dist` directory.

---

## Environment Configuration

The backend uses environment variables for configuration.

Refer to `backend/.env.example` for the variable names and expected configuration.

Common configuration variables include:


| Variable            | Purpose                        |
| --------------------- | -------------------------------- |
| PORT                | Backend server port            |
| NODE_ENV            | Application environment        |
| MONGODB_URI         | MongoDB connection string      |
| JWT_SECRET          | JWT signing secret             |
| JWT_EXPIRES_IN      | JWT expiration setting         |
| FRONTEND_URL        | Frontend application URL       |
| EMAIL_HOST          | SMTP host                      |
| EMAIL_PORT          | SMTP port                      |
| EMAIL_USER          | SMTP username                  |
| EMAIL_PASSWORD      | SMTP password or app password  |
| EMAIL_FROM          | Sender email address           |
| UPLOAD_STORAGE_PATH | File storage location          |
| COOKIE_SECURE       | Secure cookie configuration    |
| ADMIN_EMAIL         | Initial administrator email    |
| ADMIN_PASSWORD      | Initial administrator password |
| ADMIN_NAME          | Initial administrator name     |
| ADMIN_PHONE         | Initial administrator phone    |

**Important Security Notes:**

- Never commit `.env` files to GitHub.
- Never publish database credentials, JWT secrets, email passwords, or administrator credentials.
- Use strong secrets in production.
- Keep `.env.example` limited to variable names and safe placeholder values.

---

## Available Backend Scripts


| Command        | Purpose                                |
| ---------------- | ---------------------------------------- |
| `npm start`    | Starts the backend server              |
| `npm run dev`  | Starts the backend in development mode |
| `npm run seed` | Runs the database seed script          |
| `npm test`     | Executes backend automated tests       |

Run these commands from the `backend/` directory.

## Available Frontend Scripts


| Command           | Purpose                               |
| ------------------- | --------------------------------------- |
| `npm run dev`     | Starts the Vite development server    |
| `npm run build`   | Creates a production build            |
| `npm run preview` | Previews the production build locally |

Run these commands from the `frontend/` directory.

---

## Database Collections

The application uses seven primary MongoDB collections:


| Collection   | Purpose                                                      |
| -------------- | -------------------------------------------------------------- |
| User         | User accounts, roles, profiles, and verification information |
| Donation     | Donation requests, item details, and progress                |
| Category     | Donation categories                                          |
| Subcategory  | Category-related subcategories                               |
| Notification | In-app and email notification records                        |
| Complaint    | User complaints and administrative updates                   |
| Feedback     | Donor ratings and comments                                   |

For detailed database fields and relationships, refer to `docs/DATABASE_SCHEMA.md`.

---

## Security Features

The application implements several security measures:

- Password hashing using bcryptjs.
- JWT-based authentication.
- HTTP-only authentication cookies.
- CSRF protection.
- Role-based authorization.
- Protected API routes.
- Helmet security middleware.
- CORS restrictions.
- API rate limiting.
- Input validation.
- Uploaded-file validation.
- Restricted access to verification documents.

---

## Testing and Verification

Testing activities include:

- Backend automated testing.
- API and integration testing.
- Frontend production build verification.
- Security-related verification.
- `Manual functional testing (in progress).`sting.
- SMTP connectivity and test email verification.

**Recorded verification results:**

- Backend automated tests: 19 passed, 0 failed.
- Frontend Vite production build: successful.
- SMTP verification: successful.
- Test email: sent and received on 28 December 2026.

Manual testing and correction of identified observations remain separate activities. Refer to `docs/TESTING_VERIFICATION_REPORT.md` for the detailed testing status.

---

## Deployment

The production application is deployed using:


| Component          | Technology              |
| -------------------- | ------------------------- |
| Cloud Hosting      | AWS EC2                 |
| Operating System   | Amazon Linux 2023       |
| Web Server         | Nginx                   |
| Backend Runtime    | Node.js                 |
| Process Management | systemd                 |
| Database           | MongoDB Atlas           |
| DNS                | DuckDNS                 |
| SSL                | Let's Encrypt / Certbot |

**Live Application:** https://daanmanch.duckdns.org/

For complete deployment instructions, refer to `docs/DEPLOYMENT_GUIDE.md`.

---

## Project Documentation

Detailed project documentation is available in the `docs/` directory.


| Document                                                             | Description                                    |
| ---------------------------------------------------------------------- | ------------------------------------------------ |
| [Original SRS Reference](docs/SRS_Original_Reference.md)             | Original project requirements reference        |
| [Final SRS](docs/SRS_Final.md)                                       | Finalized software requirements                |
| [Database Schema](docs/DATABASE_SCHEMA.md)                           | Database design and relationships              |
| [Developer Documentation](docs/DEVELOPER_DOCUMENTATION.md)           | Technical architecture and development details |
| [Deployment Guide](docs/DEPLOYMENT_GUIDE.md)                         | Production deployment instructions             |
| [Testing & Verification Report](docs/TESTING_VERIFICATION_REPORT.md) | Testing activities and results                 |
| [User Guide](docs/USER_GUIDE.md)                                     | Instructions for platform users                |
| [Project Report](docs/PROJECT_REPORT.md)                             | Detailed project report                        |

---

## Project Limitations

The current project does not include:

- Online payments or payment gateways.
- Monetary fundraising.
- Auction or resale functionality.
- Native mobile applications.
- Separate pickup-agent accounts.
- Courier or transportation services.
- AI-based recipient matching.
- Advanced route optimization.
- SMS, WhatsApp, or push notifications.

The platform coordinates donations between donors and recipients. It does not provide transportation or handle monetary transactions.

---

## Future Enhancements

Potential future improvements may include:

- Expansion to additional cities.
- Enhanced reporting and analytics.
- Improved accessibility.
- Additional language support.
- More detailed operational insights.

These are possible future enhancements and are not part of the currently implemented scope.

---

## Acknowledgement

This project was developed as part of the internship program at **Unified Mentor**.

The project provided practical experience in full-stack web development, database design, API development, authentication, security implementation, testing, and cloud deployment.

---

## Author

**Project:** Daan Manch – Donation & Reuse Platform for Clothes and Household Items
**Organization:** Unified Mentor
**Technology:** MERN Stack
**Repository:** https://github.com/sejalmorghade/daan-manch
**Live Website:** https://daanmanch.duckdns.org/

---

_Give Again. Make a Difference._
