/**
 * Normalizes an Indian mobile number by stripping non-digits and leading +91/91/0.
 * @param {string|number} raw
 * @returns {string}
 */
export function normalizeIndianPhone(raw) {
  const digits = (raw ?? "").toString().replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

/**
 * Validates that the normalized phone number is a 10-digit Indian mobile number.
 * @param {string|number} raw
 * @returns {boolean}
 */
export function isValidIndianPhone(raw) {
  return /^[6-9][0-9]{9}$/.test(normalizeIndianPhone(raw));
}

/**
 * Validates an email address when provided.
 * @param {string} email
 * @returns {boolean}
 */
export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((email ?? "").trim());
}
