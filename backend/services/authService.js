function createAuthService(userModel) {

  // REGISTER NEW USER
  async function registerUser({ fullName, decodedToken }) {

    if (
      typeof fullName !== 'string' ||
      !fullName.trim() ||
      fullName.trim().length > 100
    ) {
      const error = new Error('Please provide a valid full name.');
      error.code = 'INVALID_REGISTRATION_DETAILS';
      throw error;
    }

    if (
      !decodedToken ||
      typeof decodedToken.uid !== 'string' ||
      !decodedToken.uid ||
      typeof decodedToken.phone_number !== 'string' ||
      !/^\+[1-9]\d{7,14}$/.test(decodedToken.phone_number)
    ) {
      const error = new Error('Valid Firebase user details are required.');
      error.code = 'INVALID_REGISTRATION_DETAILS';
      throw error;
    }

    const firebaseUid = decodedToken.uid;
    const phoneNumber = decodedToken.phone_number;

    const existingUser = await userModel.findUserByFirebaseUid(firebaseUid);

    if (existingUser) {
      const error = new Error('This user is already registered.');
      error.code = 'USER_ALREADY_REGISTERED';
      throw error;
    }

    const existingPhone = await userModel.findUserByPhone(phoneNumber);

    if (existingPhone) {
      const error = new Error('This phone number is already registered.');
      error.code = 'PHONE_ALREADY_REGISTERED';
      throw error;
    }

    const result = await userModel.createUser({
      firebaseUid,
      fullName: fullName.trim(),
      phoneNumber
    });

    return {
      success: true,
      user: {
        id: result.insertedId,
        fullName: fullName.trim(),
        phoneNumber
      }
    };
  }

  // LOGIN EXISTING USER
  async function loginUser({ decodedToken }) {

    // VALIDATE FIREBASE DETAILS
    if (
      !decodedToken ||
      typeof decodedToken.uid !== 'string' ||
      !decodedToken.uid ||
      typeof decodedToken.phone_number !== 'string' ||
      !/^\+[1-9]\d{7,14}$/.test(decodedToken.phone_number)
    ) {
      const error = new Error('Valid Firebase user details are required.');
      error.code = 'INVALID_LOGIN_DETAILS';
      throw error;
    }

    // FIND USER IN MONGODB
    const existingUser = await userModel.findUserByFirebaseUid(
      decodedToken.uid
    );

    // REJECT UNREGISTERED USERS
    if (!existingUser) {
      const error = new Error(
        'No CropSaathi account found. Please register first.'
      );

      error.code = 'ACCOUNT_NOT_REGISTERED';
      throw error;
    }

    // RETURN REGISTERED USER DETAILS
    return {
      success: true,
      user: {
        id: existingUser._id,
        fullName: existingUser.fullName,
        phoneNumber: existingUser.phoneNumber
      }
    };
  }

  return {
    registerUser,
    loginUser
  };
}

module.exports = createAuthService;