// Admin password - change this to your desired password
const ADMIN_PASSWORD = 'CGC@Admin2024';
const SESSION_KEY = 'cgc_admin_session';
const SESSION_DURATION = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

/**
 * Attempt to login with password
 * @param {string} password - Password to validate
 * @returns {boolean} True if login successful
 */
export const login = (password) => {
  if (password === ADMIN_PASSWORD) {
    const session = {
      authenticated: true,
      loginTime: new Date().toISOString(),
      expiresAt: new Date(Date.now() + SESSION_DURATION).toISOString()
    };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return true;
  }
  return false;
};

/**
 * Check if admin is currently authenticated
 * @returns {boolean} True if authenticated and session is valid
 */
export const isAuthenticated = () => {
  try {
    const data = localStorage.getItem(SESSION_KEY);
    if (!data) return false;

    const session = JSON.parse(data);

    // Check if session has expired
    if (new Date(session.expiresAt) < new Date()) {
      logout();
      return false;
    }

    return session.authenticated === true;
  } catch (error) {
    console.error('Error checking authentication:', error);
    return false;
  }
};

/**
 * Logout and clear session
 */
export const logout = () => {
  localStorage.removeItem(SESSION_KEY);
};

/**
 * Get session info
 * @returns {Object|null} Session info or null if not authenticated
 */
export const getSessionInfo = () => {
  try {
    const data = localStorage.getItem(SESSION_KEY);
    if (!data) return null;

    const session = JSON.parse(data);
    if (!isAuthenticated()) return null;

    return {
      loginTime: session.loginTime,
      expiresAt: session.expiresAt,
      remainingTime: new Date(session.expiresAt) - new Date()
    };
  } catch (error) {
    return null;
  }
};

/**
 * Extend session by another 24 hours
 */
export const extendSession = () => {
  if (isAuthenticated()) {
    const data = localStorage.getItem(SESSION_KEY);
    const session = JSON.parse(data);
    session.expiresAt = new Date(Date.now() + SESSION_DURATION).toISOString();
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  }
};
