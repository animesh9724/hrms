/**
 * Shared Lib: Session Storage
 * 
 * Type-safe sessionStorage wrapper with JSON serialization.
 */

/**
 * Set item in sessionStorage with JSON serialization
 */
export function setSessionStorage<T>(key: string, value: T): void {
  try {
    const serialized = JSON.stringify(value);
    sessionStorage.setItem(key, serialized);
  } catch (error) {
    console.error(`Error setting sessionStorage item "${key}":`, error);
  }
}

/**
 * Get item from sessionStorage with JSON deserialization
 */
export function getSessionStorage<T>(key: string): T | null;
export function getSessionStorage<T>(key: string, defaultValue: T): T;
export function getSessionStorage<T>(key: string, defaultValue?: T): T | null {
  try {
    const item = sessionStorage.getItem(key);
    if (item === null) {
      return defaultValue !== undefined ? defaultValue : null;
    }
    return JSON.parse(item) as T;
  } catch (error) {
    console.error(`Error getting sessionStorage item "${key}":`, error);
    return defaultValue !== undefined ? defaultValue : null;
  }
}

/**
 * Remove item from sessionStorage
 */
export function removeSessionStorage(key: string): void {
  try {
    sessionStorage.removeItem(key);
  } catch (error) {
    console.error(`Error removing sessionStorage item "${key}":`, error);
  }
}

/**
 * Clear all sessionStorage items
 */
export function clearSessionStorage(): void {
  try {
    sessionStorage.clear();
  } catch (error) {
    console.error('Error clearing sessionStorage:', error);
  }
}

/**
 * Check if key exists in sessionStorage
 */
export function hasSessionStorage(key: string): boolean {
  try {
    return sessionStorage.getItem(key) !== null;
  } catch (error) {
    console.error(`Error checking sessionStorage key "${key}":`, error);
    return false;
  }
}

/**
 * Get all keys from sessionStorage
 */
export function getSessionStorageKeys(): string[] {
  try {
    return Object.keys(sessionStorage);
  } catch (error) {
    console.error('Error getting sessionStorage keys:', error);
    return [];
  }
}

/**
 * Get sessionStorage size in bytes
 */
export function getSessionStorageSize(): number {
  try {
    let size = 0;
    for (const key in sessionStorage) {
      if (sessionStorage.hasOwnProperty(key)) {
        size += sessionStorage[key].length + key.length;
      }
    }
    return size;
  } catch (error) {
    console.error('Error calculating sessionStorage size:', error);
    return 0;
  }
}

/**
 * Check if sessionStorage is available
 */
export function isSessionStorageAvailable(): boolean {
  try {
    const test = '__sessionStorage_test__';
    sessionStorage.setItem(test, test);
    sessionStorage.removeItem(test);
    return true;
  } catch {
    return false;
  }
}

/**
 * Create a namespaced storage helper
 */
export function createNamespacedSessionStorage(namespace: string) {
  const prefix = `${namespace}:`;
  
  return {
    set<T>(key: string, value: T): void {
      setSessionStorage(`${prefix}${key}`, value);
    },
    get<T>(key: string, defaultValue?: T): T | null {
      return getSessionStorage(`${prefix}${key}`, defaultValue as T);
    },
    remove(key: string): void {
      removeSessionStorage(`${prefix}${key}`);
    },
    has(key: string): boolean {
      return hasSessionStorage(`${prefix}${key}`);
    },
    clear(): void {
      const keys = getSessionStorageKeys();
      keys.forEach(key => {
        if (key.startsWith(prefix)) {
          removeSessionStorage(key);
        }
      });
    },
  };
}

/**
 * Transfer data from sessionStorage to localStorage
 */
export function transferToLocalStorage(key: string): void {
  try {
    const value = sessionStorage.getItem(key);
    if (value !== null) {
      localStorage.setItem(key, value);
      sessionStorage.removeItem(key);
    }
  } catch (error) {
    console.error(`Error transferring to localStorage "${key}":`, error);
  }
}

/**
 * Transfer data from localStorage to sessionStorage
 */
export function transferToSessionStorage(key: string): void {
  try {
    const value = localStorage.getItem(key);
    if (value !== null) {
      sessionStorage.setItem(key, value);
      localStorage.removeItem(key);
    }
  } catch (error) {
    console.error(`Error transferring to sessionStorage "${key}":`, error);
  }
}
