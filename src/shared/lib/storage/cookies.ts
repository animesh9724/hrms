/**
 * Shared Lib: Cookies
 * 
 * Cookie management utilities.
 */

export interface CookieOptions {
  expires?: Date | number; // Date object or days from now
  path?: string;
  domain?: string;
  secure?: boolean;
  sameSite?: 'strict' | 'lax' | 'none';
  httpOnly?: boolean;
}

/**
 * Set a cookie
 */
export function setCookie(name: string, value: string, options: CookieOptions = {}): void {
  try {
    let cookieString = `${encodeURIComponent(name)}=${encodeURIComponent(value)}`;
    
    if (options.expires) {
      let expires: Date;
      if (typeof options.expires === 'number') {
        expires = new Date();
        expires.setTime(expires.getTime() + options.expires * 24 * 60 * 60 * 1000);
      } else {
        expires = options.expires;
      }
      cookieString += `; expires=${expires.toUTCString()}`;
    }
    
    if (options.path) {
      cookieString += `; path=${options.path}`;
    }
    
    if (options.domain) {
      cookieString += `; domain=${options.domain}`;
    }
    
    if (options.secure) {
      cookieString += '; secure';
    }
    
    if (options.sameSite) {
      cookieString += `; samesite=${options.sameSite}`;
    }
    
    if (options.httpOnly) {
      cookieString += '; httponly';
    }
    
    document.cookie = cookieString;
  } catch (error) {
    console.error(`Error setting cookie "${name}":`, error);
  }
}

/**
 * Get a cookie value
 */
export function getCookie(name: string): string | null {
  try {
    const nameEQ = encodeURIComponent(name) + '=';
    const cookies = document.cookie.split(';');
    
    for (let cookie of cookies) {
      cookie = cookie.trim();
      if (cookie.indexOf(nameEQ) === 0) {
        return decodeURIComponent(cookie.substring(nameEQ.length));
      }
    }
    
    return null;
  } catch (error) {
    console.error(`Error getting cookie "${name}":`, error);
    return null;
  }
}

/**
 * Remove a cookie
 */
export function removeCookie(name: string, options: Pick<CookieOptions, 'path' | 'domain'> = {}): void {
  try {
    setCookie(name, '', {
      ...options,
      expires: new Date(0),
    });
  } catch (error) {
    console.error(`Error removing cookie "${name}":`, error);
  }
}

/**
 * Check if a cookie exists
 */
export function hasCookie(name: string): boolean {
  return getCookie(name) !== null;
}

/**
 * Get all cookies as an object
 */
export function getAllCookies(): Record<string, string> {
  try {
    const cookies: Record<string, string> = {};
    const cookieStrings = document.cookie.split(';');
    
    for (let cookie of cookieStrings) {
      cookie = cookie.trim();
      const [name, ...valueParts] = cookie.split('=');
      if (name) {
        cookies[decodeURIComponent(name)] = decodeURIComponent(valueParts.join('='));
      }
    }
    
    return cookies;
  } catch (error) {
    console.error('Error getting all cookies:', error);
    return {};
  }
}

/**
 * Clear all cookies
 */
export function clearAllCookies(options: Pick<CookieOptions, 'path' | 'domain'> = {}): void {
  try {
    const cookies = getAllCookies();
    Object.keys(cookies).forEach(name => removeCookie(name, options));
  } catch (error) {
    console.error('Error clearing all cookies:', error);
  }
}

/**
 * Set a JSON cookie
 */
export function setJsonCookie<T>(name: string, value: T, options: CookieOptions = {}): void {
  try {
    const jsonString = JSON.stringify(value);
    setCookie(name, jsonString, options);
  } catch (error) {
    console.error(`Error setting JSON cookie "${name}":`, error);
  }
}

/**
 * Get a JSON cookie
 */
export function getJsonCookie<T>(name: string): T | null {
  try {
    const value = getCookie(name);
    if (value === null) return null;
    return JSON.parse(value) as T;
  } catch (error) {
    console.error(`Error getting JSON cookie "${name}":`, error);
    return null;
  }
}

/**
 * Check if cookies are enabled
 */
export function areCookiesEnabled(): boolean {
  try {
    const testCookie = '__cookie_test__';
    setCookie(testCookie, 'test');
    const enabled = hasCookie(testCookie);
    removeCookie(testCookie);
    return enabled;
  } catch {
    return false;
  }
}

/**
 * Create a namespaced cookie helper
 */
export function createNamespacedCookies(namespace: string) {
  const prefix = `${namespace}_`;
  
  return {
    set(name: string, value: string, options?: CookieOptions): void {
      setCookie(`${prefix}${name}`, value, options);
    },
    get(name: string): string | null {
      return getCookie(`${prefix}${name}`);
    },
    remove(name: string, options?: Pick<CookieOptions, 'path' | 'domain'>): void {
      removeCookie(`${prefix}${name}`, options);
    },
    has(name: string): boolean {
      return hasCookie(`${prefix}${name}`);
    },
    setJson<T>(name: string, value: T, options?: CookieOptions): void {
      setJsonCookie(`${prefix}${name}`, value, options);
    },
    getJson<T>(name: string): T | null {
      return getJsonCookie<T>(`${prefix}${name}`);
    },
  };
}
