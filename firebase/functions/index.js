const functions = require("firebase-functions");
const admin = require("firebase-admin");

admin.initializeApp();
const db = admin.firestore();

// 1. enrolCitizen - Officer registers a new citizen
exports.enrolCitizen = functions.https.onCall(async (data, context) => {
  // Authentication & RBAC Check
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'Endpoint requires authentication!');
  }
  
  // Verify user is an officer (RBAC)
  const caller = await db.collection('users').doc(context.auth.uid).get();
  if (!caller.exists || caller.data().role !== 'officer') {
    throw new functions.https.HttpsError('permission-denied', 'Only authorised officers can enrol citizens.');
  }

  const { nationalId, fullName, dateOfBirth, phoneNumber, biometricHash } = data;

  // Check uniqueness of national ID
  const existing = await db.collection('citizens').where('nationalId', '==', nationalId).get();
  if (!existing.empty) {
    throw new functions.https.HttpsError('already-exists', 'A citizen with this National ID is already enrolled.');
  }

  // Generate Digital Identity Number (DIN)
  const din = 'ZW' + Math.floor(Math.random() * 1000000000).toString().padStart(9, '0');

  const citizenData = {
    din,
    nationalId,
    fullName,
    dateOfBirth,
    phoneNumber,
    biometricHash,
    registrationDate: admin.firestore.FieldValue.serverTimestamp(),
    registeredBy: context.auth.uid,
    status: 'active'
  };

  const docRef = await db.collection('citizens').add(citizenData);

  return { success: true, citizenId: docRef.id, din };
});

// 2. issueCredential - Authorised issuer creates a new credential
exports.issueCredential = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'Endpoint requires authentication!');
  }

  const caller = await db.collection('users').doc(context.auth.uid).get();
  if (!caller.exists || caller.data().role !== 'issuer') {
    throw new functions.https.HttpsError('permission-denied', 'Only authorised issuers can issue credentials.');
  }

  const issuerId = caller.data().associatedEntityId;
  const { citizenId, credentialType, title, description, expiryDate, signedPayload } = data;

  // Generate verification token (short code)
  const verificationToken = Math.random().toString(36).substring(2, 8).toUpperCase();

  const credentialData = {
    citizenId,
    issuerId,
    credentialType,
    title,
    description,
    issueDate: admin.firestore.FieldValue.serverTimestamp(),
    expiryDate: expiryDate || null,
    signedPayload,
    verificationToken,
    status: 'active'
  };

  const docRef = await db.collection('credentials').add(credentialData);

  // TODO: Trigger SMS notification via Africa's Talking here

  return { success: true, credentialId: docRef.id, verificationToken };
});

// 3. verifyCredential - Verifier submits a verification token
exports.verifyCredential = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'Endpoint requires authentication!');
  }

  const { verificationToken, requestedAttribute } = data;

  const snapshot = await db.collection('credentials')
    .where('verificationToken', '==', verificationToken)
    .where('status', '==', 'active')
    .get();

  if (snapshot.empty) {
    throw new functions.https.HttpsError('not-found', 'Invalid or expired verification token.');
  }

  const credential = snapshot.docs[0].data();
  const credentialId = snapshot.docs[0].id;

  // Log the verification request
  await db.collection('verificationLogs').add({
    citizenId: credential.citizenId,
    verifierId: context.auth.uid,
    credentialId,
    timestamp: admin.firestore.FieldValue.serverTimestamp(),
    requestedAttribute,
    result: true, // Stub for attribute validation
    channel: 'app'
  });

  return {
    success: true,
    attribute: requestedAttribute,
    result: true // Stub: In full implementation, decode signedPayload and verify the attribute
  };
});

// 4. handleUSSD - Africa's Talking USSD Webhook
exports.handleUSSD = functions.https.onRequest((req, res) => {
  const { sessionId, serviceCode, phoneNumber, text } = req.body;

  let response = "";

  if (text === "") {
    // Initial request
    response = "CON Republic of Zimbabwe - ID Bridge\n";
    response += "1. Generate Verification Code\n";
    response += "2. View Digital Identity Number (DIN)";
  } else if (text === "1") {
    // Business logic to get credentials
    response = "CON Select Credential:\n";
    response += "1. National ID\n";
    response += "2. Driver's Licence\n";
    response += "3. Academic Certificate";
  } else if (text.startsWith("1*")) {
    const selection = text.split("*")[1];
    // Mock generating a verification token
    const token = Math.random().toString(36).substring(2, 8).toUpperCase();
    
    // In production, save this token to Firestore mapped to the selected credential
    
    response = `END Your Govt verification token: ${token}. Valid for 5 min. Present to any authorised verifier.`;
    
    // TODO: Trigger SMS fallback if needed
  } else if (text === "2") {
    // Mock DIN retrieval
    response = "END Your ID Bridge DIN: ZW123456789. (Republic of Zimbabwe)";
  } else {
    response = "END Invalid option. Please try again.";
  }

  // Send the response back to the API
  res.set("Content-Type", "text/plain");
  res.send(response);
});

// 5. runFraudCheck - FraudShield AI (Scheduled Anomaly Detection)
exports.runFraudCheck = functions.pubsub.schedule('every 24 hours').onRun(async (context) => {
  console.log("Running FraudShield AI Anomaly Detection...");

  const twentyFourHoursAgo = admin.firestore.Timestamp.fromDate(new Date(Date.now() - 24 * 60 * 60 * 1000));

  // 1. Detect Verification Spikes
  const recentLogsSnapshot = await db.collection('verificationLogs')
    .where('timestamp', '>=', twentyFourHoursAgo)
    .get();

  const verifyCounts = {};
  recentLogsSnapshot.forEach(doc => {
    const data = doc.data();
    verifyCounts[data.citizenId] = (verifyCounts[data.citizenId] || 0) + 1;
  });

  for (const [citizenId, count] of Object.entries(verifyCounts)) {
    if (count > 50) { // Arbitrary threshold for MVP
      await db.collection('fraudAlerts').add({
        citizenId,
        alertType: 'unusual_spike',
        description: `Citizen ID ${citizenId} verified ${count} times in 24 hours. Possible credential farming.`,
        severity: 'high',
        status: 'open',
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        resolvedAt: null
      });
      console.log(`Fraud Alert Generated: Spike detected for ${citizenId}`);
    }
  }

  // 2. Detect Duplicate Biometrics
  // In a full implementation, this uses Vector Search to find close biometric embeddings.
  // For MVP, we flag identical hashes linked to different National IDs.
  const recentCitizensSnapshot = await db.collection('citizens')
    .where('registrationDate', '>=', twentyFourHoursAgo)
    .get();

  for (const doc of recentCitizensSnapshot.docs) {
    const data = doc.data();
    const duplicates = await db.collection('citizens')
      .where('biometricHash', '==', data.biometricHash)
      .where('nationalId', '!=', data.nationalId)
      .get();

    if (!duplicates.empty) {
      await db.collection('fraudAlerts').add({
        citizenId: data.citizenId,
        alertType: 'duplicate_biometric',
        description: `Identical biometric hash found across different National IDs (e.g. ${data.nationalId}).`,
        severity: 'critical',
        status: 'open',
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        resolvedAt: null
      });
      console.log(`Fraud Alert Generated: Duplicate Biometrics detected.`);
    }
  }

  return null;
});
