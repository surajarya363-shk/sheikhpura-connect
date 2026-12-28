/**
 * Standalone Firebase Firestore Seeder Script
 * Run with: node scripts/seedFirestore.js
 */

import { initializeApp } from 'firebase/app';
import { getFirestore, doc, setDoc } from 'firebase/firestore';
import { 
  initialBuses, 
  initialTrains, 
  initialDirectory, 
  initialBloodDonors, 
  initialNews, 
  initialEmergencyContacts, 
  initialCityAlert 
} from '../src/data/initialData.js';

const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY || process.env.FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN || process.env.FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID || process.env.FIREBASE_PROJECT_ID,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET || process.env.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID || process.env.FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_FIREBASE_APP_ID || process.env.FIREBASE_APP_ID
};

async function seed() {
  if (!firebaseConfig.apiKey || !firebaseConfig.projectId) {
    console.error("❌ Error: Missing Firebase configuration. Please set VITE_FIREBASE_* environment variables before running this script.");
    process.exit(1);
  }

  console.log(`🚀 Connecting to Firebase project: ${firebaseConfig.projectId}...`);
  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app);

  try {
    console.log("📌 Seeding City Alert banner...");
    await setDoc(doc(db, "settings", "cityAlert"), initialCityAlert);

    console.log(`🚌 Seeding ${initialBuses.length} Buses for Sheikhpura routes...`);
    for (const bus of initialBuses) {
      await setDoc(doc(db, "buses", bus.id), bus);
    }

    console.log(`🚆 Seeding ${initialTrains.length} Train Schedules for Sheikhpura Jn...`);
    for (const train of initialTrains) {
      await setDoc(doc(db, "trains", train.id), train);
    }

    console.log(`📖 Seeding ${initialDirectory.length} Local Directory Contacts...`);
    for (const item of initialDirectory) {
      await setDoc(doc(db, "directory", item.id), item);
    }

    console.log(`🩸 Seeding ${initialBloodDonors.length} Emergency Blood Donors...`);
    for (const donor of initialBloodDonors) {
      await setDoc(doc(db, "bloodDonors", donor.id), donor);
    }

    console.log(`📰 Seeding ${initialNews.length} Local News Bulletins...`);
    for (const item of initialNews) {
      await setDoc(doc(db, "news", item.id), item);
    }

    console.log(`🚨 Seeding ${initialEmergencyContacts.length} Emergency Helplines...`);
    for (const contact of initialEmergencyContacts) {
      await setDoc(doc(db, "emergency", contact.id), contact);
    }

    console.log("\n🎉 All Sheikhpura sample data successfully seeded to Firebase Firestore!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  }
}

seed();
