/**
 * Feature: Role Switcher - Local Storage Management
 * 
 * Handles persisting user's preferred role selection
 */

const STORAGE_KEY = "hrms_preferred_role";
const STORAGE_EXPIRY_KEY = "hrms_preferred_role_expiry";
const EXPIRY_DAYS = 30; // Preference expires after 30 days

/**
 * Save user's preferred role to localStorage
 */
export function savePreferredRole(userId: string, role: string): void {
  try {
    const data = {
      userId,
      role,
      timestamp: Date.now(),
    };
    
    const expiry = Date.now() + EXPIRY_DAYS * 24 * 60 * 60 * 1000;
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    localStorage.setItem(STORAGE_EXPIRY_KEY, expiry.toString());
  } catch (error) {
    console.error("Failed to save preferred role:", error);
  }
}

/**
 * Get user's preferred role from localStorage
 */
export function getPreferredRole(userId: string): string | null {
  try {
    const expiryStr = localStorage.getItem(STORAGE_EXPIRY_KEY);
    
    // Check if preference has expired
    if (expiryStr) {
      const expiry = parseInt(expiryStr, 10);
      if (Date.now() > expiry) {
        clearPreferredRole();
        return null;
      }
    }
    
    const dataStr = localStorage.getItem(STORAGE_KEY);
    if (!dataStr) return null;
    
    const data = JSON.parse(dataStr);
    
    // Verify it's for the correct user
    if (data.userId !== userId) {
      clearPreferredRole();
      return null;
    }
    
    return data.role;
  } catch (error) {
    console.error("Failed to get preferred role:", error);
    return null;
  }
}

/**
 * Clear preferred role from localStorage
 */
export function clearPreferredRole(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(STORAGE_EXPIRY_KEY);
  } catch (error) {
    console.error("Failed to clear preferred role:", error);
  }
}

/**
 * Check if a preferred role exists
 */
export function hasPreferredRole(userId: string): boolean {
  return getPreferredRole(userId) !== null;
}
