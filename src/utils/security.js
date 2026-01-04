/**
 * Security Utilities
 * Implements sanitization and validation logic according to OWASP guidelines.
 */

// Simple HTML entity encoding to prevent XSS
// For production, consider using a library like DOMPurify
export const sanitizeInput = (input) => {
    if (typeof input !== 'string') return input;
    return input
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#x27;')
        .replace(/\//g, '&#x2F;');
};

// Regex patterns for validation
export const PATTERNS = {
    EMAIL: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    PHONE: /^\+?[1-9]\d{9,14}$/,
    NAME: /^[a-zA-Z\s\-']{2,50}$/,
};

// Rate Limiting Simulation (Client-side)
// In a real app, this would be handled by the backend (Redis/Database)
const RATE_LIMITS = {
    BOOKING: { max: 50, window: 60 * 60 * 1000 }, // 50 per hour
    CONTACT: { max: 5, window: 15 * 60 * 1000 },  // 5 per 15 mins
};

export const checkRateLimit = (actionType) => {
    const now = Date.now();
    const storageKey = `rate_limit_${actionType}`;
    const record = JSON.parse(localStorage.getItem(storageKey) || '{"count": 0, "resetTime": 0}');

    if (now > record.resetTime) {
        // Reset window
        const newRecord = {
            count: 1,
            resetTime: now + RATE_LIMITS[actionType].window
        };
        localStorage.setItem(storageKey, JSON.stringify(newRecord));
        return true;
    }

    if (record.count >= RATE_LIMITS[actionType].max) {
        return false;
    }

    // Increment
    record.count++;
    localStorage.setItem(storageKey, JSON.stringify(record));
    return true;
};

export const validateField = (name, value, rules = {}) => {
    if (rules.required && !value) {
        return 'This field is required';
    }

    if (value) {
        if (rules.minLength && value.length < rules.minLength) {
            return `Must be at least ${rules.minLength} characters`;
        }

        if (rules.maxLength && value.length > rules.maxLength) {
            return `Must be at most ${rules.maxLength} characters`;
        }

        if (rules.pattern && !rules.pattern.test(value)) {
            return rules.patternError || 'Invalid format';
        }

        if (rules.type === 'email' && !PATTERNS.EMAIL.test(value)) {
            return 'Please enter a valid email address';
        }

        if (rules.type === 'phone' && !PATTERNS.PHONE.test(value)) {
            return 'Please enter a valid phone number (e.g., +1234567890)';
        }
    }

    return '';
};
