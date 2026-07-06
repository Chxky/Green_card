const functions = require("firebase-functions");
const admin = require("firebase-admin");
const crypto = require("crypto");

admin.initializeApp();
const db = admin.firestore();

const ISSUER_SECRET = process.env.ISSUER_SIGNING_SECRET || "id-bridge-dev-secret-change-in-production";

function verifySignedPayload(payload, signature) {
  const expectedSig = crypto.createHmac("sha256", ISSUER_SECRET).update(payload).digest("hex");
  const providedSig = signature || "";
  if (providedSig.length !== 64) return false;
  return crypto.timingSafeEqual(Buffer.from(expectedSig), Buffer.from(providedSig));
}

function extractAttributeFromPayload(payload, attribute) {
  try {
    const decoded = JSON.parse(payload);
    if (attribute === "all") return decoded;
    return decoded[attribute] !== undefined ? decoded[attribute] : null;
  } catch {
    return null;
  }
}

// 1. enrolCitizen - Officer registers a new citizen
exports.enrolCitizen = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'Endpoint requires authentication!');
  }
  
  const caller = await db.collection('users').doc(context.auth.uid).get();
  if (!caller.exists || caller.data().role !== 'officer') {
    throw new functions.https.HttpsError('permission-denied', 'Only authorised officers can enrol citizens.');
  }

  const { nationalId, fullName, dateOfBirth, phoneNumber, biometricHash } = data;

  const existing = await db.collection('citizens').where('nationalId', '==', nationalId).get();
  if (!existing.empty) {
    throw new functions.https.HttpsError('already-exists', 'A citizen with this National ID is already enrolled.');
  }

  const din = 'ZW' + crypto.randomInt(100000000, 999999999).toString();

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

  const verificationToken = crypto.randomBytes(4).toString('hex').toUpperCase();

  const signature = crypto.createHmac("sha256", ISSUER_SECRET).update(signedPayload || "").digest("hex");

  const credentialData = {
    citizenId,
    issuerId,
    credentialType,
    title,
    description,
    issueDate: admin.firestore.FieldValue.serverTimestamp(),
    expiryDate: expiryDate || null,
    signedPayload,
    payloadSignature: signature,
    verificationToken,
    status: 'active'
  };

  const docRef = await db.collection('credentials').add(credentialData);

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

  const isSignatureValid = verifySignedPayload(credential.signedPayload || "", credential.payloadSignature);

  let attributeValue = null;
  if (isSignatureValid && credential.signedPayload) {
    attributeValue = extractAttributeFromPayload(credential.signedPayload, requestedAttribute || "all");
  }

  await db.collection('verificationLogs').add({
    citizenId: credential.citizenId,
    verifierId: context.auth.uid,
    credentialId,
    timestamp: admin.firestore.FieldValue.serverTimestamp(),
    requestedAttribute: requestedAttribute || "all",
    result: isSignatureValid,
    channel: 'app'
  });

  return {
    success: isSignatureValid,
    attribute: requestedAttribute || "all",
    result: isSignatureValid,
    data: isSignatureValid ? attributeValue : null,
    issuerId: credential.issuerId,
    credentialType: credential.credentialType,
    issuedAt: credential.issueDate
  };
});

// 4. handleUSSD - Africa's Talking USSD Webhook
exports.handleUSSD = functions.https.onRequest(async (req, res) => {
  const { sessionId, serviceCode, phoneNumber, text } = req.body;

  let response = "";

  if (text === "") {
    response = "CON Republic of Zimbabwe - ID Bridge\n";
    response += "1. Generate Verification Code\n";
    response += "2. View Digital Identity Number (DIN)";
  } else if (text === "1") {
    response = "CON Select Credential:\n";
    response += "1. National ID\n";
    response += "2. Driver's Licence\n";
    response += "3. Academic Certificate";
  } else if (text.startsWith("1*")) {
    const selection = text.split("*")[1];
    const token = crypto.randomBytes(4).toString('hex').toUpperCase();
    response = `END Your Govt verification token: ${token}. Valid for 5 min. Present to any authorised verifier.`;
  } else if (text === "2") {
    try {
      const citizens = await db.collection('citizens')
        .where('phoneNumber', '==', phoneNumber)
        .where('status', '==', 'active')
        .limit(1)
        .get();

      if (!citizens.empty) {
        const citizen = citizens.docs[0].data();
        response = `END Your ID Bridge DIN: ${citizen.din}. (Republic of Zimbabwe)`;
      } else {
        response = `END No record found for ${phoneNumber}. Visit your nearest registration centre.`;
      }
    } catch (err) {
      console.error("USSD DIN lookup failed:", err);
      response = "END Service unavailable. Please try again later.";
    }
  } else {
    response = "END Invalid option. Please try again.";
  }

  res.set("Content-Type", "text/plain");
  res.send(response);
});

// 5. runFraudCheck - FraudShield AI (Scheduled Anomaly Detection)
exports.runFraudCheck = functions.pubsub.schedule('every 24 hours').onRun(async (context) => {
  console.log("Running FraudShield AI Anomaly Detection...");

  const twentyFourHoursAgo = admin.firestore.Timestamp.fromDate(new Date(Date.now() - 24 * 60 * 60 * 1000));

  const recentLogsSnapshot = await db.collection('verificationLogs')
    .where('timestamp', '>=', twentyFourHoursAgo)
    .get();

  const verifyCounts = {};
  recentLogsSnapshot.forEach(doc => {
    const data = doc.data();
    verifyCounts[data.citizenId] = (verifyCounts[data.citizenId] || 0) + 1;
  });

  for (const [citizenId, count] of Object.entries(verifyCounts)) {
    if (count > 50) {
      await db.collection('fraudAlerts').add({
        citizenId,
        alertType: 'unusual_spike',
        description: `Citizen ID ${citizenId} verified ${count} times in 24 hours. Possible credential farming.`,
        severity: 'high',
        status: 'open',
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        resolvedAt: null
      });
      console.log(`Fraud Alert: Spike detected for ${citizenId}`);
    }
  }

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
        description: `Identical biometric hash across different National IDs (e.g. ${data.nationalId}).`,
        severity: 'critical',
        status: 'open',
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        resolvedAt: null
      });
      console.log(`Fraud Alert: Duplicate Biometrics detected.`);
    }
  }

  return null;
});
