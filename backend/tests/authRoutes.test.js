const { test } = require('node:test');
const assert = require('node:assert/strict');
const express = require('express');

const createAuthRoutes = require('../routes/authRoutes');

// Create test server
async function createTestServer(requireAuth, authController) {
  const app = express();

  app.use(express.json());

  app.use(
    '/api/auth',
    createAuthRoutes({
      authController,
      requireAuth
    })
  );

  const server = await new Promise((resolve) => {
    const instance = app.listen(0, () => resolve(instance));
  });

  const address = server.address();

  return {
    url: `http://127.0.0.1:${address.port}`,
    close: () => new Promise((resolve, reject) => {
      server.close(error => error ? reject(error) : resolve());
    })
  };
}

// TEST 1: Authenticated user can access registration route
test('should allow authenticated users to access registration route', async (t) => {
  let controllerCalled = false;

  const requireAuth = (req, res, next) => {
    req.user = {
      uid: 'firebase-123',
      phone_number: '+919876543210'
    };
    next();
  };

  const authController = {
    async register(req, res) {
      controllerCalled = true;
      return res.status(201).json({ success: true });
    },
    async login(req, res) {
      return res.status(200).json({ success: true });
    }
  };

  const server = await createTestServer(requireAuth, authController);
  t.after(() => server.close());

  const response = await fetch(`${server.url}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fullName: 'Test Farmer' })
  });

  const data = await response.json();

  assert.equal(response.status, 201);
  assert.equal(data.success, true);
  assert.equal(controllerCalled, true);
});

// TEST 2: Unauthenticated user cannot access registration route
test('should reject unauthenticated users before reaching registration controller', async (t) => {
  let controllerCalled = false;

  const requireAuth = (req, res) => {
    return res.status(401).json({
      success: false,
      message: 'Authentication token is required.'
    });
  };

  const authController = {
    async register(req, res) {
      controllerCalled = true;
      return res.status(201).json({ success: true });
    },
    async login(req, res) {
      return res.status(200).json({ success: true });
    }
  };

  const server = await createTestServer(requireAuth, authController);
  t.after(() => server.close());

  const response = await fetch(`${server.url}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fullName: 'Test Farmer' })
  });

  const data = await response.json();

  assert.equal(response.status, 401);
  assert.equal(data.success, false);
  assert.equal(controllerCalled, false);
});

// TEST 3: Authenticated user can access login route
test('should allow authenticated users to access login route', async (t) => {
  let controllerCalled = false;

  const requireAuth = (req, res, next) => {
    req.user = {
      uid: 'firebase-123',
      phone_number: '+919876543210'
    };
    next();
  };

  const authController = {
    async register(req, res) {
      return res.status(201).json({ success: true });
    },
    async login(req, res) {
      controllerCalled = true;
      return res.status(200).json({ success: true });
    }
  };

  const server = await createTestServer(requireAuth, authController);
  t.after(() => server.close());

  const response = await fetch(`${server.url}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  });

  const data = await response.json();

  assert.equal(response.status, 200);
  assert.equal(data.success, true);
  assert.equal(controllerCalled, true);
});

// TEST 4: Unauthenticated user cannot access login route
test('should reject unauthenticated users before reaching login controller', async (t) => {
  let controllerCalled = false;

  const requireAuth = (req, res) => {
    return res.status(401).json({
      success: false,
      message: 'Authentication token is required.'
    });
  };

  const authController = {
    async register(req, res) {
      return res.status(201).json({ success: true });
    },
    async login(req, res) {
      controllerCalled = true;
      return res.status(200).json({ success: true });
    }
  };

  const server = await createTestServer(requireAuth, authController);
  t.after(() => server.close());

  const response = await fetch(`${server.url}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  });

  const data = await response.json();

  assert.equal(response.status, 401);
  assert.equal(data.success, false);
  assert.equal(controllerCalled, false);
});