function createUserModel(database) {
  const users = database.collection('users');

  // Prevent duplicate user accounts
  async function createIndexes() {
    await users.createIndex(
      { firebaseUid: 1 },
      { unique: true }
    );

    await users.createIndex(
      { phoneNumber: 1 },
      { unique: true }
    );
  }

  async function createUser(userData) {
    return await users.insertOne({
      firebaseUid: userData.firebaseUid,
      fullName: userData.fullName,
      phoneNumber: userData.phoneNumber,
      createdAt: new Date(),
      updatedAt: new Date()
    });
  }

  async function findUserByFirebaseUid(firebaseUid) {
    return await users.findOne({ firebaseUid });
  }

  async function findUserByPhone(phoneNumber) {
    return await users.findOne({ phoneNumber });
  }

  return {
    createIndexes,
    createUser,
    findUserByFirebaseUid,
    findUserByPhone
  };
}

module.exports = createUserModel;