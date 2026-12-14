/**
 * FIND:promise-keyed
 * Await thenables, `$promise` slots, and same-shaped records/arrays via Promise combinators.
 */
import "./PromiseTry";
export type ResolvedMode = "all" | "settled";
/** True when a value (or a nested enumerable field) still needs a Promise combinator. */
export declare const hasPendingPromises: (value: any, seen?: WeakSet<object>) => boolean;
/**
 * Await a value with the matching Promise combinator (`all` / `allKeyed` / settled variants).
 * Nested records, arrays, maps, sets, and `@promise` slots are walked once.
 */
export declare function resolved<T = any>(value: T, mode?: ResolvedMode): Promise<any>;
export declare namespace resolved {
    export var all: <T = any>(value: T) => Promise<any>;
    export var allSettled: <T = any>(value: T) => Promise<any>;
    export var allKeyed: <T extends Record<string | symbol, unknown>>(value: T) => Promise<{ [K in keyof T]: Awaited<T[K]>; }>;
    export var allSettledKeyed: <T extends Record<string | symbol, unknown>>(value: T) => Promise<{ [K in keyof T]: PromiseSettledResult<Awaited<T[K]>>; }>;
    var _a: <T = any>(callbackOrValue: ((...args: any[]) => T) | T, ...args: any[]) => Promise<any>;
    export { _a as try };
}
//# sourceMappingURL=Resolved.d.ts.map