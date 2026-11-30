const { initializeApp, getApps, cert } = require('firebase-admin/app');
const path = require('path');
const fs = require('fs');

function initializeFirebaseAdmin() {
  try {
    // Check if Firebase is already initialized
    if (getApps().length > 0) {
      return getApps()[0];
    }

    // Get service account file path
    const credentialPath = path.resolve(
      process.env.GOOGLE_APPLICATION_CREDENTIALS ||
      './serviceAccountKey.json'
    );

    // Check credentials file
    if (!fs.existsSync(credentialPath)) {
      throw new Error(
        'Firebase service account file was not found.'
      );
    }

    // Load service account
    const serviceAccount = require(credentialPath);

    // Initialize Firebase Admin
    const app = initializeApp({
      credential: cert(serviceAccount)
    });

    console.log('Firebase Admin SDK Initialized Successfully!');

    return app;

  } catch (error) {
    console.error(
      'Firebase Admin Initialization Failed:',
      error.message
    );

    throw error;
  }
}

module.exports = {
  initializeFirebaseAdmin
};