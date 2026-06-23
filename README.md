# Republic of Zimbabwe — ID Bridge National Digital Identity Platform

**ID Bridge** is an official digital trust infrastructure of the Republic of Zimbabwe, providing biometric-anchored identity verification and cryptographically secure credential management for all citizens. It operates as a sovereign, privacy-preserving, interoperable layer over existing government databases.

---

## 1. Mandate & Strategic Objectives

### 1.1 The Challenge
Citizens currently depend on physical documents — national IDs, academic certificates, driver's licences — that are susceptible to forgery, loss, and unauthorised data exposure. Verification processes remain slow, manual, and fragmented across government departments.

### 1.2 The Solution: ID Bridge
By providing a biometric-anchored **Digital Identity Number (DIN)** alongside a cryptographically secure **Credential Vault**, ID Bridge eliminates identity fraud and streamlines verification across all sectors:
- **For Citizens:** Sovereign control over personal identity data. Citizens can prove they are over 18 without revealing their exact date of birth, and demonstrate academic qualifications without carrying physical certificates. Accessible via smartphone (Flutter App) and feature phone (USSD).
- **For Government & Issuers:** Complete elimination of document forgery. Ministries, universities, hospitals, and authorised agencies issue tamper-proof digital credentials.
- **For Verifiers:** Instant, zero-knowledge credential verification via QR Code or USSD token — online and offline.

### 1.3 Security Architecture
ID Bridge guarantees Zimbabwe's data sovereignty through a zero-trust, multi-party authorisation framework. All biometric data is irreversibly hashed at the point of capture; raw biometric data is never stored. A blockchain-anchored hash ledger ensures cryptographic immutability across the entire credential lifecycle.

---

## 2. Pilot Programme: EduBridge Digital Learner Passport

**Initiative:** EduBridge "Digital Learner Passport" — a partnership between the Ministry of Primary and Secondary Education (MoPSE) and ZIMSEC.

**Objective:** Demonstrate ID Bridge's capability through the education sector as the foundational use case for national digital identity.

**Operational Workflow:**
1. **Enrolment:** Students are registered on the ID Bridge platform and assigned a Digital Identity Number (DIN) anchored by biometric verification.
2. **Issuance:** Upon completion of Grade 7, O-Levels, and A-Levels, ZIMSEC issues tamper-proof digital certificates directly to each student's ID Bridge Vault.
3. **Verification:** Universities (including UZ and NUST) and employers verify credential authenticity instantly via QR Code or USSD token.

**Strategic Rationale:** Youth are early adopters of digital technology; academic credential fraud is a pressing national concern; and establishing digital identity at school age creates a lifelong trusted identity pipeline for driver's licences, banking, professional registration, and beyond.

---

## 3. Technology Architecture

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Mobile Application | Flutter / Dart | Citizen-facing credential vault with offline caching & on-device biometric hashing |
| Web Portal | React (Vite) | Admin, officer, issuer, and verifier dashboard |
| Backend Services | Firebase (Cloud Functions, Firestore, Auth) | Serverless API, identity management, access control |
| USSD Gateway | Africa's Talking API | Feature-phone access for offline citizens |
| Security Monitoring | FraudShield AI | Scheduled anomaly detection for duplicate biometrics and verification abuse |

---

## 4. Deployment Guide

### 4.1 Repository Structure
```
/dashboard    — Admin & Verifier Web Portal (React)
/mobile       — Citizen Mobile Application (Flutter)
/firebase     — Cloud Functions & Firestore Security Rules
/backend      — MERN-stack API services (MongoDB, Express, Node)
/wallet       — Shared library (card number generation, currency formatting)
```

### 4.2 Firebase Configuration
1. Create a project in the [Firebase Console](https://console.firebase.google.com/).
2. Enable **Firestore**, **Firebase Authentication (Phone Provider)**, and **Cloud Functions**.
3. Deploy cloud functions and security rules:
   ```bash
   cd firebase
   npm install --prefix functions
   firebase deploy
   ```
4. Copy your Firebase configuration into `dashboard/src/firebase.js`.

### 4.3 Web Portal Setup
```bash
cd dashboard
npm install
npm run dev
```

### 4.4 Mobile Application Setup
```bash
cd mobile
flutter pub get
flutter run
```

### 4.5 Docker Deployment
```bash
docker compose up --build
```

---

*Republic of Zimbabwe — Ministry of Information Communication Technology & Courier Services*
