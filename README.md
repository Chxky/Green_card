# Green Card: National Digital Identity Platform 🇿🇼

**Green Card** is a secure, sovereign digital trust infrastructure that proves both identity ("who you are") and credentials ("what you are qualified for") for the citizens of Zimbabwe. It acts as a thin, privacy-preserving, interoperable layer over existing government databases.

---

## 🌍 Platform Overview & Impact

### The Problem
Citizens currently rely on physical documents (IDs, academic certificates, licences) that are easily forged, frequently lost, and inherently expose too much personal information. Verification is slow, manual, and disconnected. 

### The Solution: Green Card
By providing a biometric-anchored **Digital Identity Number (DIN)** alongside a cryptographically secure **Credential Vault**, Green Card solves identity fraud and streamlines verification across all sectors:
- **For Citizens:** Total control over their identity. They can prove they are over 18 without showing their actual date of birth, and prove they passed O-Levels without carrying fragile paper certificates. It works on smartphones (Flutter App) and basic feature phones (USSD).
- **For Government & Issuers:** Eliminates document forgery. Universities, hospitals, and ministries issue digital credentials that cannot be tampered with.
- **For Verifiers:** Instant, zero-knowledge verification offline or online via QR Code and USSD token scanning.

### Sovereign Security (The Six-Ring Model)
Green Card ensures Zimbabwe's data sovereignty. All biometric data is irreversibly hashed (raw data is never stored). It employs a zero-trust model with multi-party authorization for high-risk actions, all anchored by a lightweight blockchain-style hash ledger to guarantee immutability.

---

## 🚀 Pitch Brief: EduBridge Pilot

**Pilot Initiative:** The EduBridge "Digital Learner Passport"

**The Concept:** 
The best way to prove Green Card's efficacy is through the education sector. In this pilot, the Ministry of Primary and Secondary Education (MoPSE) and ZIMSEC will act as the first major "Issuers" on the platform.

**How it Works:**
1. **Enrolment:** Students are enroled onto the Green Card platform and assigned a Digital Identity Number (DIN) anchored by their biometrics.
2. **Issuance:** As students complete Grade 7, O-Levels, and A-Levels, ZIMSEC issues a secure digital certificate directly to the student's Green Card Vault.
3. **Verification:** When a student applies to a university (like UZ or NUST) or applies for a job, they share a secure QR code or USSD token. The university instantly verifies the authenticity of the academic credential. No more notarized copies, no more fake degrees.

**Why EduBridge?**
- It targets the youth, who are early adopters of digital technology.
- It solves an immediate, painful problem (academic credential verification).
- It creates a foundational pipeline: students carry this digital identity seamlessly into adulthood, using it later for driver's licences, banking, and professional registration.

---

## 🛠️ Technical Stack & Architecture

- **Mobile App:** Flutter (Dart) with `sqflite` offline caching and ML Kit for on-device biometric hashing.
- **Admin/Verifier Web Portal:** React (TypeScript-ready) with premium dark-mode UI.
- **Backend Infrastructure:** Firebase (Cloud Functions, Firestore, Auth).
- **USSD/SMS:** Africa's Talking integration for offline feature-phone access.
- **AI Anomaly Detection:** "FraudShield" scheduled tasks that detect duplicate biometrics and verification anomalies.

## 📦 Setup Instructions

### 1. Repository Structure
- `/dashboard`: The React Admin & Verifier Portal.
- `/mobile`: The Flutter Citizen Mobile App.
- `/firebase`: The Backend Cloud Functions and Firestore Security Rules.
- `/backend_legacy`: Deprecated MERN stack prototype.

### 2. Firebase Setup
1. Create a project in the [Firebase Console](https://console.firebase.google.com/).
2. Enable **Firestore**, **Firebase Authentication (Phone Provider)**, and **Cloud Functions**.
3. Deploy the backend rules and functions:
   ```bash
   cd firebase
   npm install --prefix functions
   firebase deploy
   ```
4. Copy your Firebase Configuration keys into `dashboard/src/firebase.js`.

### 3. Running the Dashboard
```bash
cd dashboard
npm install
npm run dev
```

### 4. Running the Flutter App
```bash
cd mobile
flutter pub get
flutter run
```

---
*Built for the future of Zimbabwe's Digital Trust Ecosystem.*
