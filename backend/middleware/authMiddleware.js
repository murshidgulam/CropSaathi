const admin = require('firebase-admin');

async function verifyFirebaseToken(idToken) {
  return await admin.auth().verifyIdToken(idToken);
}

function createAuthMiddleware(verifyIdTokenFunction = verifyFirebaseToken) {
  return async function authMiddleware(req, res, next) {
    try {
      const authHeader = req.headers.authorization;

      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
          success: false,
          message: 'Authentication token is required.'
        });
      }

      const idToken = authHeader.substring(7).trim();

      if (!idToken) {
        return res.status(401).json({
          success: false,
          message: 'Authentication token is required.'
        });
      }

      const decodedToken = await verifyIdTokenFunction(idToken);

      req.user = decodedToken;

      return next();

    } catch (error) {
      console.error('Firebase token verification failed:', error.message);

      return res.status(401).json({
        success: false,
        message: 'Invalid or expired authentication token.'
      });
    }
  };
}

module.exports = createAuthMiddleware;