const { test } = require('node:test');
const assert = require('node:assert/strict');

const { connectDB } = require('../config/database');

test('MongoDB connection should fail when MONGODB_URI is missing', async () => {
  const originalUri = process.env.MONGODB_URI;

  try {
    delete process.env.MONGODB_URI;

    await assert.rejects(
      connectDB(),
      {
        message: 'MONGODB_URI is missing from .env file',
      }
    );
  } finally {
    if (originalUri === undefined) {
      delete process.env.MONGODB_URI;
    } else {
      process.env.MONGODB_URI = originalUri;
    }
  }
});