/**
 * FIND:promise-keyed
 * COMPAT: Promise.try stays for older runtimes; allKeyed / allSettledKeyed until browsers ship them.
 */
declare global {
    interface PromiseConstructor {
        /**
         * Executes the provided callback and wraps its result in a resolved promise.
         * If the callback throws, the returned promise is rejected with that error.
         * When a non-function value is provided, it is wrapped in Promise.resolve.
         */
        try<T>(callback: (...args: any[]) => T | PromiseLike<T>, ...args: any[]): Promise<T>;
        try<T>(value: T): Promise<T>;
        allKeyed<D extends Record<string | symbol, unknown>>(promises: D): Promise<{
            [K in keyof D]: Awaited<D[K]>;
        }>;
        allSettledKeyed<D extends Record<string | symbol, unknown>>(promises: D): Promise<{
            [K in keyof D]: PromiseSettledResult<Awaited<D[K]>>;
        }>;
    }
}
export {};
//# sourceMappingURL=PromiseTry.d.ts.map