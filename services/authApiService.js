const API_BASE_URL = 'http://10.0.2.2:3000';

// REGISTER USER IN MONGODB
export async function registerUserOnBackend(fullName, idToken) {
  if (!fullName || !fullName.trim()) {
    throw new Error('Full name is required.');
  }

  if (!idToken) {
    throw new Error('Firebase authentication token is missing.');
  }

  const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${idToken}`,
    },
    body: JSON.stringify({
      fullName: fullName.trim()
    }),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Unable to register your account.');
  }

  console.log('CropSaathi registration successful.');

  return result.user;
}

// LOGIN EXISTING USER
export async function loginUserOnBackend(idToken) {
  if (!idToken) {
    throw new Error('Firebase authentication token is missing.');
  }

  const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${idToken}`,
    },
  });

  const result = await response.json();

  if (!response.ok) {
    const error = new Error(
      result.message || 'Unable to login.'
    );

    error.status = response.status;
    throw error;
  }

  console.log('CropSaathi login successful.');

  return result.user;
}