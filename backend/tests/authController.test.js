const { test } = require('node:test');
const assert = require('node:assert/strict');

const createAuthController = require('../controllers/authController');

// Fake response object
function createResponse() {
  return {
    statusCode: 200,
    body: null,

    status(code) {
      this.statusCode = code;
      return this;
    },

    json(data) {
      this.body = data;
      return this;
    }
  };
}

// TEST 1: Successful registration
test('should return 201 when registration succeeds', async () => {
  const authService = {
    async registerUser() {
      return {
        success: true,
        user: {
          id: 'user-123',
          fullName: 'Test Farmer',
          phoneNumber: '+919876543210'
        }
      };
    }
  };

  const controller = createAuthController(authService);
  const req = {
    body: { fullName: 'Test Farmer' },
    user: {
      uid: 'firebase-123',
      phone_number: '+919876543210'
    }
  };

  const res = createResponse();

  await controller.register(req, res);

  assert.equal(res.statusCode, 201);
  assert.equal(res.body.success, true);
  assert.equal(res.body.user.fullName, 'Test Farmer');
});

// TEST 2: Duplicate registration
test('should return 409 when user is already registered', async () => {
  const authService = {
    async registerUser() {
      const error = new Error('User already registered');
      error.code = 'USER_ALREADY_REGISTERED';
      throw error;
    }
  };

  const controller = createAuthController(authService);
  const req = {
    body: { fullName: 'Test Farmer' },
    user: {
      uid: 'firebase-123',
      phone_number: '+919876543210'
    }
  };

  const res = createResponse();

  await controller.register(req, res);

  assert.equal(res.statusCode, 409);
  assert.equal(res.body.success, false);
});

// TEST 3: Invalid registration details
test('should return 400 when registration details are invalid', async () => {
  const authService = {
    async registerUser() {
      const error = new Error('Invalid registration details');
      error.code = 'INVALID_REGISTRATION_DETAILS';
      throw error;
    }
  };

  const controller = createAuthController(authService);
  const req = {
    body: { fullName: '' },
    user: {
      uid: 'firebase-123',
      phone_number: '+919876543210'
    }
  };

  const res = createResponse();

  await controller.register(req, res);

  assert.equal(res.statusCode, 400);
  assert.equal(res.body.success, false);
});

// TEST 4: Unexpected registration server error
test('should return 500 when an unexpected registration error occurs', async () => {
  const authService = {
    async registerUser() {
      throw new Error('Database connection failed');
    }
  };

  const controller = createAuthController(authService);
  const req = {
    body: { fullName: 'Test Farmer' },
    user: {
      uid: 'firebase-123',
      phone_number: '+919876543210'
    }
  };

  const res = createResponse();

  await controller.register(req, res);

  assert.equal(res.statusCode, 500);
  assert.equal(res.body.success, false);
});

// TEST 5: Successful login
test('should return 200 when login succeeds', async () => {
  const authService = {
    async loginUser() {
      return {
        success: true,
        user: {
          id: 'user-123',
          fullName: 'Test Farmer',
          phoneNumber: '+919876543210'
        }
      };
    }
  };

  const controller = createAuthController(authService);

  const req = {
    user: {
      uid: 'firebase-123',
      phone_number: '+919876543210'
    }
  };

  const res = createResponse();

  await controller.login(req, res);

  assert.equal(res.statusCode, 200);
  assert.equal(res.body.success, true);
  assert.equal(res.body.user.fullName, 'Test Farmer');
});

// TEST 6: Reject unregistered user
test('should return 404 when user has no CropSaathi account', async () => {
  const authService = {
    async loginUser() {
      const error = new Error(
        'No CropSaathi account found. Please register first.'
      );

      error.code = 'ACCOUNT_NOT_REGISTERED';
      throw error;
    }
  };

  const controller = createAuthController(authService);

  const req = {
    user: {
      uid: 'unknown-user',
      phone_number: '+919876543210'
    }
  };

  const res = createResponse();

  await controller.login(req, res);

  assert.equal(res.statusCode, 404);
  assert.equal(res.body.success, false);
});

// TEST 7: Invalid login details
test('should return 400 when login details are invalid', async () => {
  const authService = {
    async loginUser() {
      const error = new Error('Invalid login details');
      error.code = 'INVALID_LOGIN_DETAILS';
      throw error;
    }
  };

  const controller = createAuthController(authService);

  const req = {
    user: {
      uid: '',
      phone_number: 'invalid-phone'
    }
  };

  const res = createResponse();

  await controller.login(req, res);

  assert.equal(res.statusCode, 400);
  assert.equal(res.body.success, false);
});

// TEST 8: Unexpected login server error
test('should return 500 when an unexpected login error occurs', async () => {
  const authService = {
    async loginUser() {
      throw new Error('Database connection failed');
    }
  };

  const controller = createAuthController(authService);

  const req = {
    user: {
      uid: 'firebase-123',
      phone_number: '+919876543210'
    }
  };

  const res = createResponse();

  await controller.login(req, res);

  assert.equal(res.statusCode, 500);
  assert.equal(res.body.success, false);
});