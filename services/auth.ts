
import { loginAPI } from '../api/auth';
import { AuthTokenPayload } from '../types';

const SESSION_KEY = 'syn_ogu_access_token';

/**
 * Utility to parse the JWT payload (Part 2 of the token)
 * Checks if the token is structurally valid and retrieves data.
 */
function parseToken(token: string): AuthTokenPayload | null {
    try {
        const parts = token.split('.');
        if (parts.length !== 3) return null;
        
        const base64Url = parts[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
            return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        }).join(''));

        return JSON.parse(jsonPayload);
    } catch (e) {
        return null;
    }
}

export const authService = {
  login: async (password: string): Promise<{ success: boolean; error?: string }> => {
    try {
        const response = await loginAPI(password);

        if (response.success && response.token) {
            sessionStorage.setItem(SESSION_KEY, response.token);
            return { success: true };
        }

        return { success: false, error: response.error };
    } catch (e) {
        return { success: false, error: 'Network error. Please try again.' };
    }
  },

  logout: () => {
    sessionStorage.removeItem(SESSION_KEY);
    window.location.reload();
  },

  /**
   * Checks if the user is authenticated AND if the token is still valid (not expired).
   */
  isAuthenticated: (): boolean => {
    const token = sessionStorage.getItem(SESSION_KEY);
    if (!token) return false;

    const payload = parseToken(token);
    
    // 1. Invalid Token Structure
    if (!payload) {
        sessionStorage.removeItem(SESSION_KEY);
        return false;
    }

    // 2. Check Expiration
    const nowInSeconds = Math.floor(Date.now() / 1000);
    if (payload.exp && payload.exp < nowInSeconds) {
        // Token Expired
        sessionStorage.removeItem(SESSION_KEY);
        return false;
    }

    return true;
  },

  /**
   * Get current user details from token
   */
  getUser: () => {
      const token = sessionStorage.getItem(SESSION_KEY);
      return token ? parseToken(token) : null;
  }
};
