# CLOUDVAULT X 🚀

> **Enterprise Cloud Storage Platform Powered by AWS S3 & Node.js**

CLOUDVAULT X is a production-ready, enterprise-grade cloud storage SaaS application built with a modern React 19 + TypeScript frontend, Node.js + Express backend, MongoDB ODM, AWS SDK v3 integration, Chart.js analytics suite, and complete Docker orchestration.

---

## ⚡ Tech Stack Overview

### Frontend
- **Framework**: React 19 + Vite + TypeScript
- **Styling**: TailwindCSS + Glassmorphism & Neumorphism tokens
- **Animations**: Framer Motion (Apple-level smooth micro-interactions & floating navbar)
- **State Management**: Zustand
- **Charts**: Chart.js + `react-chartjs-2`
- **Routing**: React Router v7
- **Icons**: Lucide Icons
- **HTTP Client**: Axios with JWT Interceptors

### Backend
- **Runtime**: Node.js + Express.js in TypeScript
- **Database**: MongoDB + Mongoose ODM (Users, Files, Folders, SharedLinks, AuditLogs, Activities, Roles, Permissions)
- **AWS Integration**: AWS SDK v3 (`@aws-sdk/client-s3`, `@aws-sdk/s3-request-presigner`)
- **Security**: Helmet, Express Rate Limiter, CORS, JWT Auth with Refresh Tokens, bcrypt
- **Logging**: Winston Logger

### DevOps & Infrastructure
- **Containers**: Docker & `docker-compose`
- **Web Server & Reverse Proxy**: Nginx (gzip compression, proxy headers, SSL readiness)
- **CI/CD**: GitHub Actions (`deploy.yml`)

---

## 🎨 Key Features & Architectural Modules

### 1. Landing Page & Design System
- Interactive 3D Floating Cloud graphic with ambient particle mesh.
- Animated counters for storage metrics (14.8 PB+ managed, 99.999% SLA).
- Enterprise Pricing calculator (Developer, Pro Vault, Scale Dedicated).
- Dynamic Testimonials carousel & collapsible FAQ accordion.

### 2. Authentication & Security
- JWT Access Tokens & Refresh Tokens in secure HTTP headers.
- Social OAuth integration (Google & GitHub SSO).
- Two-Factor Authentication (2FA) enforcement.
- Role-Based Access Control (RBAC) middleware (`super_admin`, `admin`, `user`).

### 3. File Explorer & Management
- Direct AWS S3 presigned URL ingestion eliminating server proxy limits.
- Drag-and-Drop quick upload dropzone with real-time feedback.
- Folder hierarchy tree with tag filtering and search (`Ctrl+K` Command Palette).
- Multi-format In-App Media Viewer (Images, 4K Video, PDF documents, Code files).
- Starred Vault, Trash Bin with restore/permanent deletion, and download counts.

### 4. Share Links & QR Code Generator
- Share URL builder with password protection (`bcrypt` hashed).
- Custom expiration dates (1 Day, 7 Days, 30 Days, Never) & hard download limits.
- Live SVG QR Code generation for mobile direct downloads.

### 5. Enterprise Admin Panel & Real-Time Analytics
- User directory with live storage quota management & account status toggles.
- System Audit Log streaming for compliance and security events.
- Interactive Chart.js visualizations for monthly bandwidth, file type breakdown, and geo-distribution.

---

## ⚙️ Quick Start & Local Run Guide

### Option 1: Running Frontend Locally with Vite
```bash
cd frontend
npm install
npm run dev
# App will launch on http://localhost:3000
```

### Option 2: Running Fullstack with Docker Compose
```bash
docker-compose up --build -d
# Frontend: http://localhost
# Backend API: http://localhost:5000/api/v1/health
```

---

## 📄 License

Distributed under the Enterprise Commercial License. Built for high-scale enterprise cloud operations.
