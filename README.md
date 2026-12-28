# Sheikhpura Connect (शेख़पुरा कनेक्ट) 🚀
### Hyper-Local City Community, Bus Booking & Utility Platform (PWA)

A complete, mobile-first Progressive Web App (PWA) tailored for **Sheikhpura (Bihar)** and connecting regional hubs (**Patna, Bihar Sharif, Nawada, Jamui, Lakhisarai/Kiul, Gaya**). Built with **React (Vite) + Tailwind CSS** on the frontend and a reactive **Firebase (Firestore + Authentication)** dual-mode layer with smart offline local persistence.

---

## 🌟 Highlights & Key Features

### 1. User-Facing Mobile App (5 Bottom Navigation Tabs)
- **Home Dashboard:**
  - 🚨 **Emergency Quick-Dial SOS Cards:** 1-tap call for Police (112), Ambulance (102), Fire (101), Electricity Helpline (1912).
  - 🔍 **Instant Omnisearch Bar:** Real-time search across buses, trains, doctors, blood donors, and local news.
  - 📢 **Pinned City Alert Banner:** Dynamic notices (e.g. power cut announcements, administrative orders) with expandable details.
  - ⚡ **Popular Routes Hub:** Quick shortcuts to Patna, Bihar Sharif, Kiul, and Nawada.
  - 🎫 **Active Ticket Drawer:** Instant retrieval of recent bus tickets right on the home screen.

- **Bus Timing & Seat Booking Module (Crucial):**
  - Route filter pills (Patna, Bihar Sharif, Nawada, Jamui, Gaya, Lakhisarai).
  - Real-time seat availability indicator (`X / Total seats available`).
  - **Interactive 2x2 Visual Seat Layout:** Driver cabin, entry door, aisle, and color-coded seat statuses (Available, Selected, Booked).
  - **Booking Checkout:** Passenger details, mobile number, journey date, boarding point selector, and payment option.
  - **Digital Ticket & Receipt:**
    - Unique Booking ID (`SHK-BK-XXXX`).
    - Verification QR code for conductors.
    - Direct **UPI QR Code** (Google Pay / PhonePe / Paytm).
    - **WhatsApp Deep-Link (`wa.me`)** to instantly share ticket details and confirm seats with the bus operator.
    - Print / Save as PDF support.

- **Train Timetable Module (Sheikhpura Jn [SHK]):**
  - Station-to-station train schedules (Dhanbad-Patna Intercity, Kiul-Gaya MEMU, Purnea-Hatia Express, Gaya-Howrah Express).
  - Arrival/departure times, platforms, days of run, and intermediate station stops.
  - **"Check Live Running Status"** button opening live NTES / RailYatri tracking for that train number.

- **Local Directory & Emergency Blood Donors:**
  - Verified categorized listings:
    - 🩺 Doctors & Specialized Clinics (with consultation hours and fees).
    - 💊 24x7 Emergency Medical Stores (home delivery indicators).
    - 🔧 Plumbers, Electricians, Motor Rewinding & Mechanics.
    - 🛒 Local Shops & CSC Jan Seva Kendra.
  - **Emergency Blood Donors Bank:**
    - Filterable by Blood Group (**A+, B+, O+, AB+, A-, B-, O-, AB-**).
    - Area/Ward locations and last donated date.
    - One-tap "Call Now" and pre-filled "WhatsApp" buttons.
    - **"Register as Blood Donor"** form for local citizen registration.

- **Local News & Citizen Journalism:**
  - Feed of local news with headlines, categories, dates, images, and WhatsApp sharing.
  - **High-Resolution Photo Lightbox & Reader Modal:** Tap any news card or photo to open full-screen reader with reading time ("2 मिनट पढ़ें") and verified reporting badges.
  - **"Submit News / Report Issue"** form allowing citizens to report civic issues, road conditions, power cuts with photo upload/URL.
  - Automatic **Pending** status until approved by Admin.

- **Citizen User Authentication & Role-Based Access Control (RBAC):**
  - **Citizen Login / Register Modal (`UserAuthModal`):** Name, 10-digit mobile number, locality and password.
  - **1-Click Demo Citizen Login:** राहुल कुमार (`9835123456` / `user123`).
  - **User Profile & Bookings Drawer (`UserProfileModal`):** View personal profile, verified citizen badge, and all past/active booked tickets with QR codes.
  - **Auto-Fill Bus Checkout:** Passenger details automatically populate from the logged-in profile.
  - **Tamper-Proof Data Security:** Regular citizens CANNOT modify bus fares, timetables, train schedules, or city alerts. All write operations are strictly locked behind Admin credentials.

---

### 2. Admin Panel (`/admin` Route)
Access the dedicated mobile/desktop management dashboard by clicking the **Shield** icon on the top navbar or navigating to the `/admin` tab.

- **Login Support:**
  - **Firebase Authentication** (Email & Password).
  - **Master Demo Passkey** (Works immediately even before plugging in Firebase keys):
    - **Email:** `admin@sheikhpura.in`
    - **Password:** `sheikhpura123`
- **Bus & Seat Manager:**
  - **Edit Bus Details (संशोधन):** Click "Edit (संशोधन)" on any bus to modify fares, departure/arrival times, boarding points, operator phone, bus number, or total seats.
  - Add new buses, delete buses, and **Reset Daily Seats (1-Click)**.
- **Automations & AI Hub (🤖 ऑटोमेशन सेंटर):**
  - ⚡ **Automated Local News Engine:** Automatically checks, fetches, and publishes fresh Sheikhpura & regional Bihar community updates in the background or on demand.
  - ⏰ **Automated Daily Midnight Seat Reset:** Automatically clears yesterday's booked seats at 00:00 AM every night when a new date starts, with an ON/OFF toggle.
  - ☀️ **Automated Live Weather & City Advisory:** Live Sheikhpura weather telemetry (via Open-Meteo). Auto-triggers weather advisory warnings during severe fog, rain, or heatwaves.
  - 💬 **WhatsApp Ticket Dispatcher:** Pre-formats PNR, QR code, and UPI payment deep links.
- **Bookings Manager:** View all passenger seat bookings, filter by status (Confirmed / Cancelled), call passengers, send WhatsApp messages, or cancel tickets (which automatically frees seats back on the bus).
- **News Moderation Queue:** Review pending citizen news submissions, view attached images, and **Approve & Publish** or **Reject**.
- **Train & Directory Manager:** Add/delete train timetable entries, doctor clinics, local shops, and blood donors.
- **City Alert Banner Manager:** Toggle active state, set urgency priority (High / Info), update notice text, issued authority, and timestamp.
- **Bulk Import Engine (CSV / JSON):**
  - Upload or paste raw CSV/JSON to import multiple buses, trains, or directory contacts in seconds.
  - Built-in sample format generator.
- **1-Click Firestore Sync:** Push all local sample/updated data to your live Firebase Firestore database with a single click.

---

### 3. PWA & Android Tablet Optimization
- **Optimized for Android Tablets & Phones:** Works in portrait and landscape (`orientation: any`), responsive layouts up to 1024px+ screens.
- **Installable on Android & iOS:** Features `manifest.json`, high-resolution icons (192px, 512px, Apple Touch Icon), and full `standalone` display mode.
- **Offline Shell & Data Cache:** `sw.js` caches static assets and provides network-first with offline fallback so users can always view saved tickets and emergency helplines without internet.
- **Physical Ticket Print & PDF Export:** Dedicated `@media print` clean layout to print tickets or save as PDF in 1 tap.

---

## 🛠️ Step-by-Step Setup Guide

### 1. Run Locally
```bash
# Clone or navigate to the project directory
cd sheikhpura-app

# Install dependencies
npm install

# Start development server
npm run dev
```
Open `http://localhost:5173` in your browser.

---

### 2. Connect Your Firebase (Firestore & Auth)

The app works **100% out-of-the-box in Local Demo Mode**. To connect your live Firebase project so data syncs dynamically across all user devices:

#### Step 1: Create a Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/) and click **"Add project"**.
2. Name it (e.g. `sheikhpura-connect`) and finish project creation.

#### Step 2: Enable Authentication
1. In the Firebase console sidebar, go to **Build ➔ Authentication**.
2. Click **Get Started**, choose **Email/Password**, and toggle **Enable**.
3. Under the **Users** tab, click **Add User** and create your admin account (e.g. `admin@sheikhpura.in` with your secure password).

#### Step 3: Enable Firestore Database
1. Go to **Build ➔ Firestore Database**.
2. Click **Create database**, choose your preferred location (e.g. `asia-south1` for Mumbai / India).
3. Start in **Production mode** or **Test mode**.
4. In the **Rules** tab, paste the following rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Anyone can read buses, trains, directory, news and alerts
    match /buses/{busId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /trains/{trainId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /directory/{itemId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /bloodDonors/{donorId} {
      allow read: if true;
      allow create: if true; // citizens can register as donors
      allow update, delete: if request.auth != null;
    }
    match /news/{newsId} {
      allow read: if true;
      allow create: if true; // citizens can submit news (pending status)
      allow update, delete: if request.auth != null;
    }
    match /bookings/{bookingId} {
      allow read, create: if true; // passengers can book seats
      allow update, delete: if request.auth != null;
    }
    match /settings/{docId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /emergency/{docId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

#### Step 4: Add Web App and Copy Keys
1. In Project Settings (gear icon), under **Your apps**, click the Web icon (`</>`).
2. Register app name (e.g. `Sheikhpura Connect Web`).
3. Copy your `firebaseConfig` keys.
4. In the project root, create a `.env` file (copied from `.env.example`):

```env
VITE_FIREBASE_API_KEY=AIzaSy...YourKey...
VITE_FIREBASE_AUTH_DOMAIN=sheikhpura-connect.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=sheikhpura-connect
VITE_FIREBASE_STORAGE_BUCKET=sheikhpura-connect.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abcdef...
```

#### Step 5: Seed Sample Sheikhpura Data to Firestore
You can populate Firestore in either of two ways:
- **Method A (Easiest - 1-Click UI):** Log in to `/admin` using your admin credentials, and click the **"Sync to Firestore"** button at the top right!
- **Method B (CLI):**
  ```bash
  npm run seed
  ```

---

## 🚀 Free Deployment Guide

### Option 1: Free Deployment on Vercel (Recommended)
1. Push your code to a GitHub repository.
2. Go to [Vercel](https://vercel.com) and log in.
3. Click **"Add New Project"** and import your repository.
4. Framework Preset will auto-detect as **Vite**.
5. Under **Environment Variables**, add the `VITE_FIREBASE_*` variables from your `.env` file.
6. Click **Deploy**. Your PWA will be live on an HTTPS domain (e.g. `https://sheikhpura-connect.vercel.app`) with full PWA installation support!

---

### Option 2: Free Deployment on Firebase Hosting
1. Install Firebase CLI:
   ```bash
   npm install -g firebase-tools
   ```
2. Log in and initialize:
   ```bash
   firebase login
   firebase init hosting
   ```
   - Select your Firebase project.
   - Set public directory to: `dist`
   - Configure as a single-page app (rewrite all urls to /index.html): **Yes**
   - Set up automatic builds: **No**
3. Build and deploy:
   ```bash
   npm run build
   firebase deploy --only hosting
   ```
Your app will be live at `https://<your-project-id>.web.app`!

---

## 📱 Adding to Home Screen (PWA Usage)
- **On Android Chrome:** Visit the live URL. A banner or the top "Install App" button will appear. Tap **"Install"** or **"Add to Home Screen"**.
- **On iOS Safari:** Tap the **Share** button (box with upward arrow) at the bottom, scroll down, and tap **"Add to Home Screen"**.

---

## 📄 License & Credits
Crafted for the citizens and travellers of Sheikhpura, Barbigha, and surrounding districts in Bihar. Open source under the MIT License.
