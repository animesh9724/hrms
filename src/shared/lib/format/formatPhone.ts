/**
 * Shared Lib: Format Phone
 * 
 * Phone number formatting utilities.
 */

export type PhoneFormat = 'US' | 'UK' | 'IN' | 'INTERNATIONAL';

/**
 * Format US phone number
 */
export function formatUSPhone(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');
  
  if (cleaned.length === 10) {
    return `(${cleaned.substring(0, 3)}) ${cleaned.substring(3, 6)}-${cleaned.substring(6)}`;
  }
  
  if (cleaned.length === 11 && cleaned[0] === '1') {
    return `+1 (${cleaned.substring(1, 4)}) ${cleaned.substring(4, 7)}-${cleaned.substring(7)}`;
  }
  
  return phone;
}

/**
 * Format UK phone number
 */
export function formatUKPhone(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');
  
  if (cleaned.length === 10) {
    return `${cleaned.substring(0, 4)} ${cleaned.substring(4, 7)} ${cleaned.substring(7)}`;
  }
  
  if (cleaned.length === 11) {
    return `${cleaned.substring(0, 5)} ${cleaned.substring(5, 8)} ${cleaned.substring(8)}`;
  }
  
  return phone;
}

/**
 * Format Indian phone number
 */
export function formatINPhone(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');
  
  if (cleaned.length === 10) {
    return `${cleaned.substring(0, 5)} ${cleaned.substring(5)}`;
  }
  
  if (cleaned.length === 12 && cleaned.startsWith('91')) {
    return `+91 ${cleaned.substring(2, 7)} ${cleaned.substring(7)}`;
  }
  
  return phone;
}

/**
 * Format international phone number
 */
export function formatInternationalPhone(phone: string, countryCode?: string): string {
  const cleaned = phone.replace(/\D/g, '');
  
  if (countryCode) {
    const code = countryCode.replace(/\D/g, '');
    return `+${code} ${cleaned}`;
  }
  
  if (cleaned.length > 10) {
    return `+${cleaned}`;
  }
  
  return phone;
}

/**
 * Format phone number based on format type
 */
export function formatPhone(phone: string, format: PhoneFormat = 'US'): string {
  if (!phone) return '';
  
  switch (format) {
    case 'US':
      return formatUSPhone(phone);
    case 'UK':
      return formatUKPhone(phone);
    case 'IN':
      return formatINPhone(phone);
    case 'INTERNATIONAL':
      return formatInternationalPhone(phone);
    default:
      return phone;
  }
}

/**
 * Remove formatting from phone number
 */
export function unformatPhone(phone: string): string {
  return phone.replace(/\D/g, '');
}

/**
 * Validate phone number format
 */
export function isValidPhone(phone: string, format: PhoneFormat = 'US'): boolean {
  const cleaned = unformatPhone(phone);
  
  switch (format) {
    case 'US':
      return /^1?\d{10}$/.test(cleaned);
    case 'UK':
      return /^\d{10,11}$/.test(cleaned);
    case 'IN':
      return /^(91)?\d{10}$/.test(cleaned);
    case 'INTERNATIONAL':
      return /^\d{7,15}$/.test(cleaned);
    default:
      return false;
  }
}

/**
 * Extract country code from phone number
 */
export function extractCountryCode(phone: string): string | null {
  const cleaned = unformatPhone(phone);
  
  if (cleaned.startsWith('1') && cleaned.length === 11) return '1';
  if (cleaned.startsWith('44') && cleaned.length >= 11) return '44';
  if (cleaned.startsWith('91') && cleaned.length === 12) return '91';
  
  // Extract first 1-3 digits as potential country code
  const match = cleaned.match(/^(\d{1,3})/);
  return match ? match[1] : null;
}

/**
 * Format phone with extension
 */
export function formatPhoneWithExtension(phone: string, extension: string, format: PhoneFormat = 'US'): string {
  const formattedPhone = formatPhone(phone, format);
  return extension ? `${formattedPhone} ext. ${extension}` : formattedPhone;
}

/**
 * Mask phone number (show only last 4 digits)
 */
export function maskPhone(phone: string): string {
  const cleaned = unformatPhone(phone);
  if (cleaned.length < 4) return phone;
  
  const masked = '*'.repeat(cleaned.length - 4);
  const visible = cleaned.slice(-4);
  return `${masked}${visible}`;
}

/**
 * Get phone display format
 */
export function getPhoneDisplay(phone: string | null | undefined): string {
  if (!phone) return 'N/A';
  return formatPhone(phone);
}
