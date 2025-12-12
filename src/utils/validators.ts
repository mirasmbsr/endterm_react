/**
 * Validates email format
 * @param email - Email address to validate
 * @returns true if email is valid, false otherwise
 */
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validates password complexity
 * Requirements: 8+ characters, at least 1 number, at least 1 special character
 * @param password - Password to validate
 * @returns Object with isValid flag and error message if invalid
 */
export const validatePassword = (password: string): { isValid: boolean; error?: string } => {
  if (password.length < 8) {
    return { isValid: false, error: 'Password must be at least 8 characters long' };
  }

  if (!/\d/.test(password)) {
    return { isValid: false, error: 'Password must contain at least 1 number' };
  }

  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    return { isValid: false, error: 'Password must contain at least 1 special character' };
  }

  return { isValid: true };
};

/**
 * Validates if two passwords match
 * @param password - Original password
 * @param repeatPassword - Password confirmation
 * @returns true if passwords match, false otherwise
 */
export const validatePasswordMatch = (password: string, repeatPassword: string): boolean => {
  return password === repeatPassword;
};
