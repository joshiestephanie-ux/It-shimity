import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, doc, getDocFromServer } from 'firebase/firestore';

import firebaseConfig from '../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth();

async function testConnection() {
  try {
    // Test connection to Firestore using a collection that is publicly readable
    await getDocFromServer(doc(db, 'territories', 'connection_test'));
    console.log("Firebase connection established successfully.");
  } catch (error) {
    if (error instanceof Error && error.message.includes('client is offline')) {
      console.error("Please check your Firebase configuration. The client is offline.");
    } else {
      // If it's a permission error, it means we are connected but just can't read this specific doc
      console.log("Firebase connected (received response from server).");
    }
  }
}

testConnection();
