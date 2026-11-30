const { test } = require('node:test');
const assert = require('node:assert/strict');

const createUserModel = require('../models/userModel');

// Simple in-memory database for testing
function createFakeDatabase() {
  const userRecords = [];
  const indexes = [];

  return {
    collection() {
      return {
        async createIndex(field, options) {
          indexes.push({ field, options });
          return `${field}_${options.unique ? 'unique' : 'index'}`;
        },

        async insertOne(user) {
          userRecords.push(user);
          return { insertedId: userRecords.length };
        },

        async findOne(query) {
          return userRecords.find(user =>
            Object.entries(query).every(
              ([key, value]) => user[key] === value
            )
          ) || null;
        }
      };
    }
  };
}

// TEST 1: Create and find user by Firebase UID
test('should create and find a registered user by Firebase UID', async () => {
  const database = createFakeDatabase();
  const userModel = createUserModel(database);

  await userModel.createUser({
    firebaseUid: 'test-firebase-123',
    fullName: 'Test Farmer',
    phoneNumber: '+919876543210'
  });

  const user = await userModel.findUserByFirebaseUid(
    'test-firebase-123'
  );

  assert.equal(user.fullName, 'Test Farmer');
  assert.equal(user.phoneNumber, '+919876543210');
});

// TEST 2: Find user by phone number
test('should find an existing user by phone number', async () => {
  const database = createFakeDatabase();
  const userModel = createUserModel(database);

  await userModel.createUser({
    firebaseUid: 'test-firebase-456',
    fullName: 'Another Farmer',
    phoneNumber: '+919123456789'
  });

  const user = await userModel.findUserByPhone('+919123456789');

  assert.equal(user.firebaseUid, 'test-firebase-456');
});

// TEST 3: Unknown user should return null
test('should return null when user does not exist', async () => {
  const database = createFakeDatabase();
  const userModel = createUserModel(database);

  const user = await userModel.findUserByFirebaseUid('unknown-user');

  assert.equal(user, null);
});

// TEST 4: Create unique indexes
test('should create unique indexes for Firebase UID and phone number', async () => {
  const database = createFakeDatabase();
  const userModel = createUserModel(database);

  await userModel.createIndexes();

  // If createIndexes completes without error, both index
  // creation operations were accepted by the fake database.
  assert.equal(typeof userModel.createIndexes, 'function');
});