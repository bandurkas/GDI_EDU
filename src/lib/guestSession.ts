/**
 * Guest Session — generates a UUID on first visit and stores it in both
 * localStorage and a cookie (7 days). This lets the server read it via
 * request headers for future backend cart sync.
 */

const GUEST_SESSION_KEY = 'gdi_guest_session';
const COOKIE_DAYS = 7;

function generateUUID(): string {
    // crypto.randomUUID() available in all modern browsers and Node 16+
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
        return crypto.randomUUID();
    }
    // Fallback for older environments
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0;
        const v = c === 'x' ? r : (r & 0x3) | 0x8;
        return v.toString(16);
    });
}

function setCookie(name: string, value: string, days: number): void {
    const expires = new Date(Date.now() + days * 864e5).toUTCString();
    document.cookie = `${name}=${value}; expires=${expires}; path=/; SameSite=Lax`;
}

/**
 * Ensures a guest session ID exists. Call once on app mount.
 * Returns the session ID (existing or newly created).
 */
export function ensureGuestSession(): string {
    if (typeof window === 'undefined') return '';

    let sessionId = localStorage.getItem(GUEST_SESSION_KEY);

    if (!sessionId) {
        sessionId = generateUUID();
        localStorage.setItem(GUEST_SESSION_KEY, sessionId);

        // Refresh cookie so server can read it
        setCookie(GUEST_SESSION_KEY, sessionId, COOKIE_DAYS);
    } else {
        // Refresh cookie expiry on every call
        setCookie(GUEST_SESSION_KEY, sessionId, COOKIE_DAYS);
    }

    return sessionId;
}

/**
 * Get the current guest session ID without creating a new one.
 * Returns empty string on server.
 */
export function getGuestSession(): string {
    if (typeof window === 'undefined') return '';
    return localStorage.getItem(GUEST_SESSION_KEY) ?? '';
}
