const express = require('express');

function createAuthRoutes({ authController, requireAuth }) {
  const router = express.Router();

  // USER REGISTRATION
  router.post(
    '/register',
    requireAuth,
    authController.register
  );

  // USER LOGIN
  router.post(
    '/login',
    requireAuth,
    authController.login
  );

  return router;
}

module.exports = createAuthRoutes;