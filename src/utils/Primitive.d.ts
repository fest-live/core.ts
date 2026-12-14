export declare const $fxy: unique symbol;
export declare const isHasPrimitives: (observable: any) => any;
export declare const isObservable: (observable: any) => observable is any[] | Set<any> | Map<any, any>;
/**
 * Check if a value is a primitive type (null, string, number, boolean, bigint, or undefined).
 * @param obj - The value to check
 * @returns True if the value is a primitive type, false otherwise
 */
export declare const isPrimitive: (obj: any) => boolean;
export declare const tryParseByHint: (value: any, hint?: any) => any;
export declare const hasProperty: (v: any, prop?: string) => boolean;
export declare const hasValue: (v: any) => boolean;
export declare const $getValue: ($objOrPlain: any) => any;
export declare const unwrap: (obj: any, fallback?: null | undefined | ((...args: any[]) => any)) => any;
export declare const deref: (obj: any) => any;
export declare const fixFx: (obj: any) => any;
export declare const $set: (rv: any, key: any, val: any) => any;
export declare const getRandomValues: (array: Uint8Array) => any;
/**
 * Clamp a number between min and max
 */
export declare function valueClamp(value: number, min: number, max: number): number;
export declare const clamp: (min: any, val: any, max: any) => number;
export declare const withCtx: (target: any, got: any) => any;
export declare const UUIDv4: () => string;
export declare const camelToKebab: (str: string) => string;
export declare const kebabToCamel: (str: string) => string;
export declare const toFiniteNumber: (value: any, fallback?: number) => number;
export declare const clampDimension: (value: number, max: number) => number;
export declare const roundNearest: (number: number, N?: number) => number;
export declare const floorNearest: (number: number, N?: number) => number;
export declare const ceilNearest: (number: number, N?: number) => number;
export declare const isValueUnit: (val: any) => boolean;
export declare const isVal: (v: any) => boolean;
export type DatasetValue = string | number | boolean | null | undefined | {
    value?: string | number | boolean | null | undefined;
};
export declare const normalizePrimitive: (val: any) => any;
export declare const $triggerLock: unique symbol;
export declare const $avoidTrigger: (ref: any, cb: () => any, $prop?: string) => any;
export declare const tryStringAsNumber: (val: string) => number | null;
export declare const INTEGER_REGEXP: RegExp;
export declare const tryStringAsInteger: (val: string) => number | null;
export declare const isValidNumber: (val: any) => boolean;
export declare const canBeInteger: (value: any) => boolean;
export declare const isArrayOrIterable: (obj: any) => boolean;
export declare const handleListeners: (root: any, fn: string, handlers: any) => () => void;
export declare const isRef: (ref: any) => boolean;
export declare const unref: (ref: any) => any;
export declare const toRef: (ref: any) => any;
export declare const isValueRef: (exists: any) => boolean;
export declare const isObject: (exists: any) => boolean;
/**
 * Get the value from a value reference or return the value itself.
 * @param val - The value or value reference to extract from
 * @returns The extracted value
 */
export declare const getValue: (val: any) => any;
export declare const potentiallyAsync: (promise: any, cb: any) => any;
export declare const potentiallyAsyncMap: (promise: any, cb: any) => any;
export declare const makeTriggerLess: (self: any) => (cb: any) => any;
export declare const unwrapArray: (arr: any[]) => any;
export declare const isNotComplexArray: (arr: any[]) => any;
export declare const isCanJustReturn: (obj: any) => any;
export declare const isTypedArray: (value: any) => boolean;
export declare const isSymbol: (sym: unknown) => boolean;
export declare const isPromise: <T extends object | Function | unknown>(target: T | Promise<T>) => boolean;
export declare const isCanTransfer: (obj: any) => boolean;
export declare const defaultByType: (a: any) => false | "" | 0 | 0n | null | undefined;
//# sourceMappingURL=Primitive.d.ts.map