import { CheckResult } from "./checkLink";

const STORAGE_KEY = "linkguard_history";
const MAX_HISTORY_ITEMS = 50;

/**
 * Save a check result to localStorage
 */
export function saveToHistory(result: CheckResult): void {
    if (typeof window === "undefined") return;

    try {
        const history = getHistory();
        history.unshift(result);

        // Keep only the most recent items
        const trimmedHistory = history.slice(0, MAX_HISTORY_ITEMS);

        localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmedHistory));
    } catch (error) {
        console.error("Failed to save to history:", error);
    }
}

/**
 * Get all history items from localStorage
 */
export function getHistory(): CheckResult[] {
    if (typeof window === "undefined") return [];

    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (!stored) return [];

        return JSON.parse(stored) as CheckResult[];
    } catch (error) {
        console.error("Failed to load history:", error);
        return [];
    }
}

/**
 * Clear all history
 */
export function clearHistory(): void {
    if (typeof window === "undefined") return;

    try {
        localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
        console.error("Failed to clear history:", error);
    }
}
