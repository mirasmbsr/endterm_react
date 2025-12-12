import { describe, it, expect } from 'vitest';
import { validateEmail, validatePassword, validatePasswordMatch } from './validators';

describe('validators', () => {
  describe('validateEmail', () => {
    it('should return true for valid email', () => {
      expect(validateEmail('test@example.com')).toBe(true);
      expect(validateEmail('user.name+tag@domain.co.uk')).toBe(true);
    });

    it('should return false for invalid email', () => {
      expect(validateEmail('invalid')).toBe(false);
      expect(validateEmail('test@')).toBe(false);
      expect(validateEmail('@example.com')).toBe(false);
      expect(validateEmail('')).toBe(false);
    });
  });

  describe('validatePassword', () => {
    it('should return valid for password meeting all requirements', () => {
      const result = validatePassword('Password123!');
      expect(result.isValid).toBe(true);
      expect(result.error).toBeUndefined();
    });

    it('should return invalid for password too short', () => {
      const result = validatePassword('Pass1!');
      expect(result.isValid).toBe(false);
      expect(result.error).toBeDefined();
    });

    it('should return invalid for password without number', () => {
      const result = validatePassword('Password!');
      expect(result.isValid).toBe(false);
      expect(result.error).toContain('number');
    });

    it('should return invalid for password without special character', () => {
      const result = validatePassword('Password123');
      expect(result.isValid).toBe(false);
      expect(result.error).toContain('special');
    });
  });

  describe('validatePasswordMatch', () => {
    it('should return true when passwords match', () => {
      expect(validatePasswordMatch('password', 'password')).toBe(true);
    });

    it('should return false when passwords do not match', () => {
      expect(validatePasswordMatch('password', 'different')).toBe(false);
    });
  });
});
