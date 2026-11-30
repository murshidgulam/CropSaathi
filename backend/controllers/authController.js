function createAuthController(authService) {

  // REGISTER NEW USER
  async function register(req, res) {
    try {
      const { fullName } = req.body;
      const decodedToken = req.user;

      const result = await authService.registerUser({
        fullName,
        decodedToken
      });

      return res.status(201).json(result);

    } catch (error) {
      console.error('Registration error:', error.message);

      if (
        error.code === 'USER_ALREADY_REGISTERED' ||
        error.code === 'PHONE_ALREADY_REGISTERED'
      ) {
        return res.status(409).json({
          success: false,
          message: error.message
        });
      }

      if (error.code === 'INVALID_REGISTRATION_DETAILS') {
        return res.status(400).json({
          success: false,
          message: error.message
        });
      }

      return res.status(500).json({
        success: false,
        message: 'Unable to complete registration.'
      });
    }
  }

  // LOGIN EXISTING USER
  async function login(req, res) {
    try {
      const decodedToken = req.user;

      const result = await authService.loginUser({
        decodedToken
      });

      return res.status(200).json(result);

    } catch (error) {
      console.error('Login error:', error.message);

      // Account not registered
      if (error.code === 'ACCOUNT_NOT_REGISTERED') {
        return res.status(404).json({
          success: false,
          message: error.message
        });
      }

      // Invalid login details
      if (error.code === 'INVALID_LOGIN_DETAILS') {
        return res.status(400).json({
          success: false,
          message: error.message
        });
      }

      // Unexpected server error
      return res.status(500).json({
        success: false,
        message: 'Unable to complete login.'
      });
    }
  }

  return {
    register,
    login
  };
}

module.exports = createAuthController;