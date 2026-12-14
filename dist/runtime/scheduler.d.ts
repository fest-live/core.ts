/** Prioritized Task Scheduling priorities. */
export type TaskPriority = "user-blocking" | "user-visible" | "background";
export type TaskOptions = {
    /** Default `"user-visible"` — matches the platform default. */
    priority?: TaskPriority;
    /** Delay in ms before the task may run. */
    delay?: number;
    /** Abort the task before it runs. */
    signal?: AbortSignal;
};
/** Whether the platform exposes the Scheduler API. */
export declare const hasScheduler: () => boolean;
/** Whether the platform exposes `scheduler.yield()`. */
export declare const hasSchedulerYield: () => boolean;
/**
 * Yield control back to the main thread.
 *
 * Chain: `scheduler.yield()` → `MessageChannel` → `setTimeout(0)`.
 *
 * WHY MessageChannel before setTimeout: a `setTimeout(0)` is clamped to 4 ms
 * after nesting, which adds up when a render yields in a loop. A message task
 * is not clamped.
 */
export declare const yieldToMain: () => Promise<void>;
/**
 * Schedule a task with a priority.
 *
 * Chain: `scheduler.postTask()` → by priority — `user-blocking` runs on a
 * microtask, `user-visible` on a message/timer task, `background` on idle time
 * (`requestIdleCallback`) or a timer.
 */
export declare const postTask: <T>(cb: () => T | Promise<T>, options?: TaskOptions) => Promise<T>;
/** Fire-and-forget variant — never rejects into the caller. */
export declare const scheduleTask: (cb: () => void, options?: TaskOptions) => void;
/** Work the user is waiting on (input, a click response). */
export declare const postUserBlocking: <T>(cb: () => T | Promise<T>, signal?: AbortSignal) => Promise<T>;
/** Work the user will see soon (a render, a layout pass). */
export declare const postUserVisible: <T>(cb: () => T | Promise<T>, signal?: AbortSignal) => Promise<T>;
/** Work that can slip (prefetch, cache warm-up, analytics). */
export declare const postBackground: <T>(cb: () => T | Promise<T>, signal?: AbortSignal) => Promise<T>;
/**
 * Run `cb` after the current task yields — the shape the old call sites used
 * (`scheduler?.yield?.()?.then?.(cb)`).
 */
export declare const afterYield: (cb: () => void) => Promise<void>;
/** What the current platform actually provides. */
export declare const schedulerInfo: () => Record<string, unknown>;
//# sourceMappingURL=scheduler.d.ts.map