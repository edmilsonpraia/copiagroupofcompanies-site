// Admin authentication using PHP backend API
import { loginAPI, checkAuthAPI, logoutAPI, getSessionInfoAPI } from './apiClient';

/**
 * Attempt to login with password
 * @param {string} password - Password to validate
 * @returns {Promise<boolean>} True if login successful
 */
export const login = async (password) => {
  try {
    await loginAPI(password);
    return true;
  } catch (error) {
    console.error('Login error:', error);
    return false;
  }
};

/**
 * Check if admin is currently authenticated
 * @returns {Promise<boolean>} True if authenticated and session is valid
 */
export const isAuthenticated = async () => {
  try {
    return await checkAuthAPI();
  } catch (error) {
    console.error('Error checking authentication:', error);
    return false;
  }
};

/**
 * Logout and clear session
 * @returns {Promise<void>}
 */
export const logout = async () => {
  try {
    await logoutAPI();
  } catch (error) {
    console.error('Logout error:', error);
  }
};

/**
 * Get session info
 * @returns {Promise<Object|null>} Session info or null if not authenticated
 */
export const getSessionInfo = async () => {
  try {
    return await getSessionInfoAPI();
  } catch (error) {
    console.error('Error getting session info:', error);
    return null;
  }
};

/**
 * Extend session (handled automatically by backend on each request)
 */
export const extendSession = () => {
  // Session is automatically extended on each backend request
  // No action needed on frontend
  return Promise.resolve();
};
