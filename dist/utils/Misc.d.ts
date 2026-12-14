/**
 * Create a debounced function
 */
export declare function debounce<T extends (...args: any[]) => any>(fn: T, delay: number): (...args: Parameters<T>) => void;
/**
 * Create a throttled function
 */
export declare function throttle<T extends (...args: any[]) => any>(fn: T, limit: number): (...args: Parameters<T>) => void;
/**
 * Wait for a specific duration
 */
export declare function sleep(ms: number): Promise<void>;
/**
 * Generate a unique ID
 */
export declare function uniqueId(prefix?: string): string;
/**
 * Deep clone an object
 */
export declare function deepClone<T>(obj: T): T;
/**
 * Check if value is empty (null, undefined, empty string, empty array/object)
 */
export declare function isEmpty(value: unknown): boolean;
/**
 * Check if we're in a browser environment
 */
export declare function isBrowser(): boolean;
/**
 * Check if we're in a worker environment
 */
export declare function isWorker(): boolean;
//# sourceMappingURL=Misc.d.ts.map