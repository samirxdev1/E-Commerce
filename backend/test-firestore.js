require('dotenv').config();
const { db } = require('./config/db');

async function test() {
  try {
    console.log("Testing Firestore Write...");
    await db.collection("users").doc("test_id_123").set({
      test: true,
      time: new Date()
    });
    console.log("Write Successful!");
    
    console.log("Testing Firestore Read...");
    const doc = await db.collection("users").doc("test_id_123").get();
    console.log("Read Successful!", doc.data());
  } catch (err) {
    console.error("Firestore Test Failed:");
    console.error(err);
  }
}

test();
