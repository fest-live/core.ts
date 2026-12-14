export type WRef<T> = {
    [K in keyof T]: T[K] extends (...args: infer A) => infer R ? (...args: A) => WRef<R> | null : T[K] | null;
};
export type WR<T> = {
    [K in keyof T]: T[K] extends (...args: infer A) => infer R ? (...args: A) => WR<R> | null : T[K] | null;
};
/**
 * Create a WeakRef wrapper proxy that allows safe access to weakly referenced objects.
 * The proxy automatically dereferences WeakRefs when accessing properties and handles
 * function calls on weakly referenced objects.
 * @template T - The type of the target object (must be object or Function)
 * @param target - The target object or WeakRef to wrap
 * @returns A proxy that safely accesses the weakly referenced object
 */
export declare function WRef<T extends object | Function>(target: T | WeakRef<T>): WR<T>;
//# sourceMappingURL=WRef.d.ts.map