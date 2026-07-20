// const { initializeApp, cert } = require("firebase-admin/app");
// const { getFirestore } = require("firebase-admin/firestore");
// const admin = require("firebase-admin");
// const serviceAccount = require("./ecommerce-26a37-firebase-adminsdk-fbsvc-b2645a907e.json");

// admin.initializeApp({
//   credential: admin.credential.cert(serviceAccount),
// });

// const db = admin.firestore();

// module.exports = { admin, db };


// config/db.js
const { initializeApp, cert } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");
const { getAuth } = require("firebase-admin/auth");
let serviceAccount;

if (process.env.FIREBASE_SERVICE_ACCOUNT) {
  // Use environment variable on Railway
  serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
} 
// else {
//   // Use local file for development
//   // serviceAccount = require("./new/ecommerce-26a37-firebase-adminsdk-fbsvc-3f71e72629.json");
// }

const app = initializeApp({
  credential: cert(serviceAccount),
});

const db = getFirestore();
const auth = getAuth();

module.exports = { db, auth };