const { test } = require('node:test');
const assert = require('node:assert/strict');

const createAuthService = require('../services/authService');

// Fake user model for testing
function createFakeUserModel() {
  const users = [];

  return {
    async createUser(userData) {
      const user = {
        ...userData,
        _id: String(users.length + 1)
      };

      users.push(user);

      return {
        insertedId: user._id
      };
    },

    async findUserByFirebaseUid(firebaseUid) {
      return users.find(
        user => user.firebaseUid === firebaseUid
      ) || null;
    },

    async findUserByPhone(phoneNumber) {
      return users.find(
        user => user.phoneNumber === phoneNumber
      ) || null;
    }
  };
}

// TEST 1: Successfully register a new user
test('should register a new user successfully', async () => {
  const userModel = createFakeUserModel();
  const authService = createAuthService(userModel);

  const result = await authService.registerUser({
    fullName: 'Test Farmer',
    decodedToken: {
      uid: 'firebase-user-123',
      phone_number: '+919876543210'
    }
  });

  assert.equal(result.success, true);
  assert.equal(result.user.fullName, 'Test Farmer');
  assert.equal(result.user.phoneNumber, '+919876543210');
});

// TEST 2: Prevent duplicate Firebase UID
test('should reject an already registered Firebase user', async () => {
  const userModel = createFakeUserModel();
  const authService = createAuthService(userModel);

  const userData = {
    fullName: 'Test Farmer',
    decodedToken: {
      uid: 'firebase-user-123',
      phone_number: '+919876543210'
    }
  };

  await authService.registerUser(userData);

  await assert.rejects(
    () => authService.registerUser(userData),
    {
      code: 'USER_ALREADY_REGISTERED'
    }
  );
});

// TEST 3: Prevent duplicate phone number
test('should reject a phone number already registered to another account', async () => {
  const userModel = createFakeUserModel();
  const authService = createAuthService(userModel);

  await authService.registerUser({
    fullName: 'First Farmer',
    decodedToken: {
      uid: 'firebase-user-123',
      phone_number: '+919876543210'
    }
  });

  await assert.rejects(
    () => authService.registerUser({
      fullName: 'Second Farmer',
      decodedToken: {
        uid: 'firebase-user-456',
        phone_number: '+919876543210'
      }
    }),
    {
      code: 'PHONE_ALREADY_REGISTERED'
    }
  );
});

// TEST 4: Reject invalid registration details
test('should reject registration with missing user details', async () => {
  const userModel = createFakeUserModel();
  const authService = createAuthService(userModel);

  await assert.rejects(
    () => authService.registerUser({
      fullName: '',
      decodedToken: {
        uid: 'firebase-user-123',
        phone_number: '+919876543210'
      }
    }),
    {
      code: 'INVALID_REGISTRATION_DETAILS'
    }
  );
});

// TEST 5: Successfully login an already registered user
test('should login an already registered user successfully', async () => {
  const userModel = createFakeUserModel();
  const authService = createAuthService(userModel);

  await authService.registerUser({
    fullName: 'Test Farmer',
    decodedToken: {
      uid: 'firebase-user-123',
      phone_number: '+919876543210'
    }
  });

  const result = await authService.loginUser({
    decodedToken: {
      uid: 'firebase-user-123',
      phone_number: '+919876543210'
    }
  });

  assert.equal(result.success, true);
  assert.equal(result.user.fullName, 'Test Farmer');
  assert.equal(result.user.phoneNumber, '+919876543210');
});

// TEST 6: Reject login if user is not registered
test('should reject login from an unregistered Firebase user', async () => {
  const userModel = createFakeUserModel();
  const authService = createAuthService(userModel);

  await assert.rejects(
    () => authService.loginUser({
      decodedToken: {
        uid: 'unknown-firebase-user',
        phone_number: '+919876543210'
      }
    }),
    {
      code: 'ACCOUNT_NOT_REGISTERED'
    }
  );
});

// TEST 7: Reject login with invalid Firebase details
test('should reject login with invalid Firebase user details', async () => {
  const userModel = createFakeUserModel();
  const authService = createAuthService(userModel);

  await assert.rejects(
    () => authService.loginUser({
      decodedToken: {
        uid: '',
        phone_number: 'invalid-phone'
      }
    }),
    {
      code: 'INVALID_LOGIN_DETAILS'
    }
  );
});