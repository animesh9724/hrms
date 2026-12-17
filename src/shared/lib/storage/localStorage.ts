/**
 * Shared Lib: Local Storage
 * 
 * Type-safe localStorage wrapper with JSON serialization.
 */

/**
 * Set item in localStorage with JSON serialization
 */
export function setLocalStorage<T>(key: string, value: T): void {
  try {
    const serialized = JSON.stringify(value);
    localStorage.setItem(key, serialized);
  } catch (error) {
    console.error(`Error setting localStorage item "${key}":`, error);
  }
}

/**
 * Get item from localStorage with JSON deserialization
 */
export function getLocalStorage<T>(key: string): T | null;
export function getLocalStorage<T>(key: string, defaultValue: T): T;
export function getLocalStorage<T>(key: string, defaultValue?: T): T | null {
  try {
    const item = localStorage.getItem(key);
    if (item === null) {
      return defaultValue !== undefined ? defaultValue : null;
    }
    return JSON.parse(item) as T;
  } catch (error) {
    console.error(`Error getting localStorage item "${key}":`, error);
    return defaultValue !== undefined ? defaultValue : null;
  }
}

/**
 * Remove item from localStorage
 */
export function removeLocalStorage(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error(`Error removing localStorage item "${key}":`, error);
  }
}

/**
 * Clear all localStorage items
 */
export function clearLocalStorage(): void {
  try {
    localStorage.clear();
  } catch (error) {
    console.error('Error clearing localStorage:', error);
  }
}

/**
 * Check if key exists in localStorage
 */
export function hasLocalStorage(key: string): boolean {
  try {
    return localStorage.getItem(key) !== null;
  } catch (error) {
    console.error(`Error checking localStorage key "${key}":`, error);
    return false;
  }
}

/**
 * Get all keys from localStorage
 */
export function getLocalStorageKeys(): string[] {
  try {
    return Object.keys(localStorage);
  } catch (error) {
    console.error('Error getting localStorage keys:', error);
    return [];
  }
}

/**
 * Get localStorage size in bytes
 */
export function getLocalStorageSize(): number {
  try {
    let size = 0;
    for (const key in localStorage) {
      if (localStorage.hasOwnProperty(key)) {
        size += localStorage[key].length + key.length;
      }
    }
    return size;
  } catch (error) {
    console.error('Error calculating localStorage size:', error);
    return 0;
  }
}

/**
 * Set item with expiration time
 */
export function setLocalStorageWithExpiry<T>(key: string, value: T, ttlMs: number): void {
  try {
    const item = {
      value,
      expiry: Date.now() + ttlMs,
    };
    setLocalStorage(key, item);
  } catch (error) {
    console.error(`Error setting localStorage item with expiry "${key}":`, error);
  }
}

/**
 * Get item with expiration check
 */
export function getLocalStorageWithExpiry<T>(key: string): T | null {
  try {
    const item = getLocalStorage<{ value: T; expiry: number }>(key);
    if (!item) return null;
    
    if (Date.now() > item.expiry) {
      removeLocalStorage(key);
      return null;
    }
    
    return item.value;
  } catch (error) {
    console.error(`Error getting localStorage item with expiry "${key}":`, error);
    return null;
  }
}

/**
 * Check if localStorage is available
 */
export function isLocalStorageAvailable(): boolean {
  try {
    const test = '__localStorage_test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch {
    return false;
  }
}

/**
 * Create a namespaced storage helper
 */
export function createNamespacedStorage(namespace: string) {
  const prefix = `${namespace}:`;
  
  return {
    set<T>(key: string, value: T): void {
      setLocalStorage(`${prefix}${key}`, value);
    },
    get<T>(key: string, defaultValue?: T): T | null {
      return getLocalStorage(`${prefix}${key}`, defaultValue as T);
    },
    remove(key: string): void {
      removeLocalStorage(`${prefix}${key}`);
    },
    has(key: string): boolean {
      return hasLocalStorage(`${prefix}${key}`);
    },
    clear(): void {
      const keys = getLocalStorageKeys();
      keys.forEach(key => {
        if (key.startsWith(prefix)) {
          removeLocalStorage(key);
        }
      });
    },
  };
}
