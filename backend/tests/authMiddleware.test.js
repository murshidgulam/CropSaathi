const { test } = require('node:test');
const assert = require('node:assert/strict');

const createAuthMiddleware = require('../middleware/authMiddleware');

// TEST 1: Missing token should be rejected
test('should reject requests without an authorization token', async () => {
  const middleware = createAuthMiddleware(async () => ({}));

  const req = { headers: {} };

  const res = {
    statusCode: 200,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(data) {
      this.body = data;
      return this;
    }
  };

  let nextCalled = false;

  await middleware(req, res, () => {
    nextCalled = true;
  });

  assert.equal(res.statusCode, 401);
  assert.equal(nextCalled, false);
});

// TEST 2: Invalid token should be rejected
test('should reject invalid Firebase tokens', async () => {
  const middleware = createAuthMiddleware(async () => {
    throw new Error('Invalid token');
  });

  const req = {
    headers: {
      authorization: 'Bearer invalid-token'
    }
  };

  const res = {
    statusCode: 200,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(data) {
      this.body = data;
      return this;
    }
  };

  let nextCalled = false;

  await middleware(req, res, () => {
    nextCalled = true;
  });

  assert.equal(res.statusCode, 401);
  assert.equal(nextCalled, false);
});

// TEST 3: Valid token should be accepted
test('should accept valid Firebase tokens', async () => {
  const decodedToken = {
    uid: 'test-firebase-123',
    phone_number: '+919876543210'
  };

  const middleware = createAuthMiddleware(async () => decodedToken);

  const req = {
    headers: {
      authorization: 'Bearer valid-token'
    }
  };

  const res = {
    statusCode: 200,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(data) {
      this.body = data;
      return this;
    }
  };

  let nextCalled = false;

  await middleware(req, res, () => {
    nextCalled = true;
  });

  assert.equal(nextCalled, true);
  assert.deepEqual(req.user, decodedToken);
});