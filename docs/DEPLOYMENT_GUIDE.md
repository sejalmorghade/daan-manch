
# Deployment Guide

## Daan Manch – Donation & Reuse Platform for Clothes and Household Items

**Project Name:** Daan Manch (दान मंच)
**Tagline:** Give Again. Make a Difference.
**Internship Organization:** Unified Mentor
**Deployment Type:** Cloud-based production deployment
**Hosting Provider:** Amazon Web Services (AWS)

---

## 1. Introduction

This document explains the deployment architecture, server configuration, environment setup, and operational procedures for deploying the Daan Manch web application.

Daan Manch is deployed as a full-stack MERN application. The React frontend is served through Nginx, while the Node.js and Express.js backend runs as a systemd-managed service. MongoDB Atlas is used as the cloud database.

The application is accessible through an HTTPS-enabled DuckDNS domain.

### 1.1 Production URL

**Live Application:**
https://daanmanch.duckdns.org/

**GitHub Repository:**
https://github.com/sejalmorghade/daan-manch

---

## 2. Deployment Architecture

The production environment uses the following architecture:

```text
                  Users / Web Browser
                          |
                          |
                  HTTPS (Port 443)
                          |
                          v
                    Nginx Server
                          |
              +-----------+-----------+
              |                       |
              v                       v
       React Frontend             /api/ Requests
       Static Files                    |
              |                        v
              |                 Express.js API
              |                 Node.js Backend
              |                    Port 5000
              |                        |
              |                        v
              |                 MongoDB Atlas
              |
              v
       Application Interface
```

### 2.1 Request Handling

- Nginx serves the React frontend from `/var/www/daan-manch`.
- Requests beginning with `/api/` are forwarded to the backend at `127.0.0.1:5000`.
- The backend processes API requests and communicates with MongoDB Atlas.
- HTTP requests on port 80 are redirected to HTTPS.
- HTTPS traffic is handled on port 443.

---

## 3. Deployment Environment

### 3.1 Cloud Infrastructure


| Component        | Configuration                             |
| ------------------ | ------------------------------------------- |
| Cloud Provider   | Amazon Web Services                       |
| Service          | Amazon EC2                                |
| Operating System | Amazon Linux 2023                         |
| AWS Region       | Asia Pacific (Sydney) – `ap-southeast-2` |
| Instance Type    | EC2 instance                              |
| Public Domain    | `daanmanch.duckdns.org`                   |
| Web Server       | Nginx                                     |
| Process Manager  | systemd                                   |
| Backend Port     | 5000                                      |
| HTTP Port        | 80                                        |
| HTTPS Port       | 443                                       |

### 3.2 Software Environment


| Software               | Version / Configuration |
| ------------------------ | ------------------------- |
| Node.js                | v24.24.0                |
| npm                    | 11.21.3                 |
| Backend Runtime        | Node.js                 |
| Frontend Build Tool    | Vite                    |
| Frontend Build Command | `vite build`            |
| Backend Start Command  | `node server.js`        |
| Web Server             | Nginx                   |

### 3.3 Database Hosting


| Property            | Configuration                                              |
| --------------------- | ------------------------------------------------------------ |
| Database Provider   | MongoDB Atlas                                              |
| Database Name       | `daan_manch`                                               |
| ODM                 | Mongoose                                                   |
| Database Connection | MongoDB connection URI stored in environment configuration |

The database is hosted separately from the EC2 application server using MongoDB Atlas.

---

## 4. Application Directory Structure

The production deployment uses separate directories for backend application files and frontend static files.

### 4.1 Backend Directory

```text
/home/ec2-user/daan-manch/
│
├── backend/
│   ├── app.js
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   │
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── validators/
│   ├── utils/
│   ├── scripts/
│   ├── tests/
│   └── uploads/
│
└── frontend/
    └── React application source
```

### 4.2 Frontend Production Directory

```text
/var/www/daan-manch/
```

This directory is configured as the Nginx document root for serving the frontend application.

The frontend source project is maintained separately under the application repository. Its production build output is deployed to the Nginx document root.

---

## 5. Domain and DNS Configuration

The application uses DuckDNS for domain name configuration.

**Domain:** `daanmanch.duckdns.org`

The domain points to the public IP address of the EC2 instance.

DNS configuration allows users to access the application through a domain name instead of directly entering the server IP address.

The domain is configured in the Nginx server blocks for both HTTP and HTTPS traffic.

---

## 6. Nginx Configuration

Nginx acts as the production web server and reverse proxy.

The application configuration is maintained at:

```text
/etc/nginx/conf.d/daan-manch.conf
```

### 6.1 HTTPS Server Block

The HTTPS server listens on port 443.

Its responsibilities include:

- Serving frontend static files.
- Forwarding API requests to the backend.
- Supporting React client-side routing.
- Handling HTTPS connections through SSL certificates.

The configured frontend document root is:

```text
/var/www/daan-manch
```

The API reverse proxy forwards requests to:

```text
http://127.0.0.1:5000
```

### 6.2 React Routing

The following Nginx directive supports client-side routing:

```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

This ensures that React application routes can be loaded directly through the browser.

### 6.3 HTTP to HTTPS Redirection

The HTTP server listens on port 80 and redirects requests to HTTPS:

```nginx
return 301 https://$host$request_uri;
```

This ensures that visitors accessing the HTTP URL are redirected to the secure HTTPS version.

---

## 7. SSL Certificate Configuration

HTTPS is enabled using Let's Encrypt SSL certificates managed through Certbot.

### Certificate Information


| Property               | Configuration           |
| ------------------------ | ------------------------- |
| Certificate Authority  | Let's Encrypt           |
| Certificate Management | Certbot                 |
| Domain                 | `daanmanch.duckdns.org` |
| Certificate Type       | ECDSA                   |
| Certificate File       | `fullchain.pem`         |
| Private Key File       | `privkey.pem`           |
| Verified Expiry Date   | 27 March 2027           |

Certificate files are stored under:

```text
/etc/letsencrypt/live/daanmanch.duckdns.org/
```

The private key is not included in the project repository or documentation.

### Useful SSL Commands

Check installed certificates:

```bash
sudo certbot certificates
```

Test Nginx configuration:

```bash
sudo nginx -t
```

Reload Nginx after configuration changes:

```bash
sudo systemctl reload nginx
```

Certificate renewal should be monitored to ensure uninterrupted HTTPS availability.

---

## 8. Backend Deployment

The backend is deployed as a Node.js application and managed using systemd.

### 8.1 Backend Application Location

```text
/home/ec2-user/daan-manch/backend
```

### 8.2 Backend Package Scripts

The backend provides the following npm scripts:


| Command        | Purpose                                     |
| ---------------- | --------------------------------------------- |
| `npm start`    | Starts the production backend               |
| `npm run dev`  | Starts the development server using Nodemon |
| `npm run seed` | Executes the database seeding script        |
| `npm test`     | Runs backend automated tests                |

### 8.3 Production Start Command

The backend production process uses:

```bash
node server.js
```

The application runs on port 5000.

### 8.4 systemd Service

The backend is managed through the following service:

```text
daan-manch.service
```

Service file location:

```text
/etc/systemd/system/daan-manch.service
```

The verified service configuration is:

```ini
[Unit]
Description=Daan Manch Backend API
After=network.target

[Service]
Type=simple
User=ec2-user
WorkingDirectory=/home/ec2-user/daan-manch/backend
Environment=NODE_ENV=production
ExecStart=/usr/bin/node server.js
Restart=always
RestartSec=5

[Install]
WantedBy=multi-user.target
```

### 8.5 Service Management Commands

Check service status:

```bash
sudo systemctl status daan-manch --no-pager
```

Start the service:

```bash
sudo systemctl start daan-manch
```

Stop the service:

```bash
sudo systemctl stop daan-manch
```

Restart the service:

```bash
sudo systemctl restart daan-manch
```

Enable automatic startup during server boot:

```bash
sudo systemctl enable daan-manch
```

View application logs:

```bash
sudo journalctl -u daan-manch -f
```

View recent logs:

```bash
sudo journalctl -u daan-manch -n 100 --no-pager
```

The service was verified as active and running during the production configuration check.

---

## 9. Frontend Deployment

The frontend is developed using React.js and Vite.

### 9.1 Frontend Build

Navigate to the frontend project directory:

```bash
cd ~/daan-manch/frontend
```

Install dependencies:

```bash
npm install
```

Generate the production build:

```bash
npm run build
```

Vite generates the production build inside the `dist` directory.

### 9.2 Deploying Static Files

The generated frontend build is deployed to the Nginx document root:

```text
/var/www/daan-manch
```

The deployment process must ensure that the latest production build files are copied to this directory.

The directory is configured for Nginx access.

**Note:** The frontend source directory did not contain a `dist` directory during the final deployment configuration inspection. The production Nginx document root is a separate directory.

---

## 10. Environment Configuration

Sensitive application configuration is maintained in the backend `.env` file.

Location:

```text
/home/ec2-user/daan-manch/backend/.env
```

The environment file is not committed to the public GitHub repository.

### 10.1 Environment Variables

The production configuration uses the following environment variable names:


| Variable              | Purpose                             |
| ----------------------- | ------------------------------------- |
| `PORT`                | Backend server port                 |
| `NODE_ENV`            | Application environment             |
| `MONGODB_URI`         | MongoDB Atlas connection string     |
| `JWT_SECRET`          | Authentication token signing secret |
| `JWT_EXPIRES_IN`      | Authentication token expiration     |
| `FRONTEND_URL`        | Allowed frontend origin             |
| `COOKIE_SECURE`       | Secure cookie configuration         |
| `UPLOAD_STORAGE_PATH` | File upload storage location        |
| `EMAIL_HOST`          | SMTP server hostname                |
| `EMAIL_PORT`          | SMTP server port                    |
| `EMAIL_USER`          | SMTP authentication account         |
| `EMAIL_PASSWORD`      | SMTP authentication credential      |
| `EMAIL_FROM`          | Sender email address                |
| `ADMIN_EMAIL`         | Initial administrator email         |
| `ADMIN_PASSWORD`      | Initial administrator password      |
| `ADMIN_NAME`          | Initial administrator name          |
| `ADMIN_PHONE`         | Initial administrator phone number  |

The administrator configuration is used by the project's database seeding process.

### 10.2 Environment File Security

The `.env` file contains sensitive credentials and must remain private.

Recommended practices:

- Never commit `.env` to GitHub.
- Keep `.env` permissions restricted.
- Do not share database connection strings.
- Do not expose JWT secrets or administrator passwords.
- Do not publish SMTP passwords or application passwords.
- Use `.env.example` to document required variable names without including actual credentials.

The production environment file was configured with restricted file permissions.

---

## 11. Email Service Configuration

Daan Manch uses Nodemailer for email communication.

The production email service is configured using SMTP environment variables.

### SMTP Configuration


| Property       | Configuration              |
| ---------------- | ---------------------------- |
| Email Library  | Nodemailer                 |
| SMTP Account   | Configured Gmail account   |
| Authentication | SMTP authentication        |
| Credentials    | Stored privately in `.env` |

### Verification Performed

On 28 December 2026:

- SMTP connection verification was successful.
- SMTP authentication was successful.
- A test email was sent successfully.
- Test email delivery was confirmed.

This verifies the SMTP connection and test email delivery. It does not independently establish that every application notification workflow has been tested.

---

## 12. Database Configuration

MongoDB Atlas is used as the cloud database.

The backend connects to the database through Mongoose using the connection URI stored in:

```text
MONGODB_URI
```

The database name is:

```text
daan_manch
```

### Database Deployment Considerations

- The MongoDB connection URI must remain private.
- Database credentials should not be committed to source control.
- The EC2 server must have authorized network access to the Atlas cluster.
- The database user should have only the permissions required by the application.
- Database availability should be checked when diagnosing backend startup problems.

---

## 13. Production Verification

The following production configuration checks were performed on 28 December 2026.


| Verification                          | Result             |
| --------------------------------------- | -------------------- |
| EC2 operating system identification   | Verified           |
| Node.js and npm versions              | Verified           |
| Backend systemd service configuration | Verified           |
| Backend service status                | Active and running |
| Nginx configuration syntax            | Successful         |
| Nginx site configuration              | Verified           |
| Frontend document root configuration  | Verified           |
| Backend reverse proxy configuration   | Verified           |
| HTTP to HTTPS redirect configuration  | Verified           |
| SSL certificate validity              | Valid              |
| Backend listening port                | 5000               |
| Nginx HTTP port                       | 80                 |
| Nginx HTTPS port                      | 443                |
| SMTP connection and authentication    | Successful         |
| SMTP test email delivery              | Successful         |

### Listening Ports


| Port | Service | Purpose                    |
| ------ | --------- | ---------------------------- |
| 22   | SSH     | Server administration      |
| 80   | Nginx   | HTTP and HTTPS redirection |
| 443  | Nginx   | Secure HTTPS traffic       |
| 5000 | Node.js | Backend API                |

The backend is accessed through Nginx reverse proxy configuration. The application should not require public direct access to its backend port.

---

## 14. Deployment Maintenance

The following commands are useful for routine production maintenance.

### Check Backend Service

```bash
sudo systemctl status daan-manch --no-pager
```

### Check Nginx Service

```bash
sudo systemctl status nginx --no-pager
```

### Validate Nginx Configuration

```bash
sudo nginx -t
```

### Reload Nginx

```bash
sudo systemctl reload nginx
```

### Restart Backend

```bash
sudo systemctl restart daan-manch
```

### Inspect Backend Logs

```bash
sudo journalctl -u daan-manch -n 100 --no-pager
```

### Check Listening Ports

```bash
sudo ss -lntp
```

### Check SSL Certificate

```bash
sudo certbot certificates
```

---

## 15. Security Considerations

The production deployment follows these security practices:

1. HTTPS is enabled using a valid SSL certificate.
2. HTTP traffic is redirected to HTTPS.
3. Sensitive environment variables are stored outside the public repository.
4. Backend execution is managed through a dedicated systemd service.
5. Nginx acts as a reverse proxy for backend API requests.
6. Database credentials are maintained in environment configuration.
7. The backend uses its configured authentication and security middleware.
8. Production cookies and frontend origin are configured through environment variables.

Server and database credentials must never be included in public documentation or source control.

---

## 16. Deployment Limitations and Scope

The deployment supports the web-based Daan Manch application.

The deployment does not include:

- Native Android or iOS applications.
- Payment gateway integration.
- Online fundraising or payment processing.
- Separate courier or pickup-agent infrastructure.
- Advanced route optimization.
- Third-party retailer integration.

The platform coordinates donation requests and collection-related activities but does not itself provide transportation services.

---

## 17. Conclusion

Daan Manch has been deployed using AWS EC2, Nginx, Node.js, Express.js, React.js, and MongoDB Atlas.

The production environment uses a systemd-managed backend process, Nginx reverse proxy configuration, DuckDNS domain mapping, and Let's Encrypt SSL certificates for secure HTTPS access.

The deployment configuration and essential infrastructure components were verified on 28 December 2026.

The application is accessible through:

**https://daanmanch.duckdns.org/**

This deployment provides the cloud-hosted environment required to access and demonstrate the Daan Manch Donation & Reuse Platform.
