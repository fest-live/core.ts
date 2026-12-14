/**
 * Promise utilities for advanced async operations
 */
import "./PromiseTry";
/**
 * Await a record of thenables as a same-shaped object (`Promise.allKeyed`).
 */
export declare function allKeyed<D extends Record<string | symbol, unknown>>(promises: D): Promise<{ [K in keyof D]: Awaited<D[K]>; }>;
/**
 * Settle a record of thenables as a same-shaped object (`Promise.allSettledKeyed`).
 */
export declare function allSettledKeyed<D extends Record<string | symbol, unknown>>(promises: D): Promise<{ [K in keyof D]: PromiseSettledResult<Awaited<D[K]>>; }>;
/**
 * Create a promised value that resolves when set
 */
export declare function createDeferred<T = any>(): {
    promise: Promise<T>;
    resolve: (value: T) => void;
    reject: (error: any) => void;
    isResolved: boolean;
    isRejected: boolean;
};
/**
 * Queue async operations and process them sequentially
 */
export declare class AsyncQueue {
    private queue;
    private processing;
    add<T>(operation: () => Promise<T>): Promise<T>;
    private process;
    get length(): number;
    get isProcessing(): boolean;
}
/**
 * Create a timeout promise that rejects after specified time.
 * A plain object of thenables is awaited via `Promise.allKeyed`.
 */
export declare function withTimeout<D extends Record<string | symbol, unknown>>(promises: D, timeoutMs: number, timeoutMessage?: string): Promise<{
    [K in keyof D]: Awaited<D[K]>;
}>;
export declare function withTimeout<T>(promise: Promise<T>, timeoutMs: number, timeoutMessage?: string): Promise<T>;
/**
 * Retry an async operation with exponential backoff
 */
export declare function retry<T>(operation: () => Promise<T>, maxRetries?: number, initialDelay?: number, backoffMultiplier?: number): Promise<T>;
/**
 * Execute operations concurrently with a limit
 */
export declare function concurrentLimit<T>(operations: Array<() => Promise<T>>, limit: number): Promise<T[]>;
//# sourceMappingURL=PromiseUtils.d.ts.map