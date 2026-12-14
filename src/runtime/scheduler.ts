/*
 * Filename: scheduler.ts
 * FullPath: modules/projects/core.ts/src/runtime/scheduler.ts
 * FIND:fest-scheduler
 * TAG:fest,scheduler,performance,ssr
 * WHY: one Scheduler API surface for the whole stack.
 *
 * The packages used to read the bare global `scheduler` directly. That global
 * does not exist in Node (SSR / Astro / tests) — `scheduler?.yield?.()` threw
 * a ReferenceError before the optional chaining could help, because optional
 * chaining does NOT guard an undeclared identifier.
 *
 * INVARIANT: every entry point is SSR-safe and falls back, so a caller never
 * has to feature-detect.
 * INVARIANT: `yieldToMain()` always returns a Promise — the call sites chain
 * `.then(cb)` on it.
 *
 * Reference: https://developer.mozilla.org/en-US/docs/Web/API/Scheduler
 */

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

type NativeScheduler = {
    postTask?: <T>(cb: () => T | Promise<T>, opts?: TaskOptions) => Promise<T>;
    yield?: () => Promise<void>;
};

/** The native Scheduler, or null when the platform has none. */
const nativeScheduler = (): NativeScheduler | null => {
    const candidate = (globalThis as any).scheduler;
    return candidate && typeof candidate === "object" ? (candidate as NativeScheduler) : null;
};

/** Whether the platform exposes the Scheduler API. */
export const hasScheduler = (): boolean => {
    const scheduler = nativeScheduler();
    return typeof scheduler?.postTask === "function";
};

/** Whether the platform exposes `scheduler.yield()`. */
export const hasSchedulerYield = (): boolean => typeof nativeScheduler()?.yield === "function";

/* ------------------------------------------------------------------------- *
 * yield
 * ------------------------------------------------------------------------- */

let yieldChannel: MessageChannel | null = null;

/**
 * Yield control back to the main thread.
 *
 * Chain: `scheduler.yield()` → `MessageChannel` → `setTimeout(0)`.
 *
 * WHY MessageChannel before setTimeout: a `setTimeout(0)` is clamped to 4 ms
 * after nesting, which adds up when a render yields in a loop. A message task
 * is not clamped.
 */
export const yieldToMain = (): Promise<void> => {
    const scheduler = nativeScheduler();
    if (typeof scheduler?.yield === "function") {
        try {
            return Promise.resolve(scheduler.yield());
        } catch {
            /* fall through to the manual path */
        }
    }

    if (typeof MessageChannel === "function") {
        return new Promise<void>((resolve) => {
            try {
                yieldChannel ??= new MessageChannel();
                const channel = yieldChannel;
                channel.port1.onmessage = () => resolve();
                channel.port2.postMessage(null);
            } catch {
                setTimeout(resolve, 0);
            }
        });
    }

    return new Promise<void>((resolve) => setTimeout(resolve, 0));
};

/* ------------------------------------------------------------------------- *
 * postTask
 * ------------------------------------------------------------------------- */

const abortError = (): Error => {
    try {
        return new DOMException("The task was aborted", "AbortError");
    } catch {
        const error = new Error("The task was aborted");
        error.name = "AbortError";
        return error;
    }
};

const runAbortable = <T>(cb: () => T | Promise<T>, signal?: AbortSignal): Promise<T> => {
    if (signal?.aborted) return Promise.reject(abortError());
    return Promise.resolve().then(() => {
        if (signal?.aborted) throw abortError();
        return cb();
    });
};

/**
 * Schedule a task with a priority.
 *
 * Chain: `scheduler.postTask()` → by priority — `user-blocking` runs on a
 * microtask, `user-visible` on a message/timer task, `background` on idle time
 * (`requestIdleCallback`) or a timer.
 */
export const postTask = <T>(cb: () => T | Promise<T>, options: TaskOptions = {}): Promise<T> => {
    const { priority = "user-visible", delay = 0, signal } = options;

    if (signal?.aborted) return Promise.reject(abortError());

    const scheduler = nativeScheduler();
    if (typeof scheduler?.postTask === "function") {
        try {
            return Promise.resolve(scheduler.postTask(cb, { priority, delay, signal }));
        } catch {
            /* fall through to the manual path */
        }
    }

    if (delay > 0) {
        return new Promise<T>((resolve, reject) => {
            const timer = setTimeout(() => {
                runAbortable(cb, signal).then(resolve, reject);
            }, delay);
            signal?.addEventListener?.("abort", () => {
                clearTimeout(timer);
                reject(abortError());
            }, { once: true });
        });
    }

    if (priority === "user-blocking") {
        return runAbortable(cb, signal);
    }

    if (priority === "background") {
        const ric = (globalThis as any).requestIdleCallback;
        if (typeof ric === "function") {
            return new Promise<T>((resolve, reject) => {
                ric(() => { runAbortable(cb, signal).then(resolve, reject); }, { timeout: 200 });
            });
        }
    }

    return yieldToMain().then(() => runAbortable(cb, signal));
};

/** Fire-and-forget variant — never rejects into the caller. */
export const scheduleTask = (cb: () => void, options: TaskOptions = {}): void => {
    postTask(cb, options).catch(() => {
        /* a background task must never surface as an unhandled rejection */
    });
};

/* ------------------------------------------------------------------------- *
 * Named shortcuts
 * ------------------------------------------------------------------------- */

/** Work the user is waiting on (input, a click response). */
export const postUserBlocking = <T>(cb: () => T | Promise<T>, signal?: AbortSignal): Promise<T> =>
    postTask(cb, { priority: "user-blocking", signal });

/** Work the user will see soon (a render, a layout pass). */
export const postUserVisible = <T>(cb: () => T | Promise<T>, signal?: AbortSignal): Promise<T> =>
    postTask(cb, { priority: "user-visible", signal });

/** Work that can slip (prefetch, cache warm-up, analytics). */
export const postBackground = <T>(cb: () => T | Promise<T>, signal?: AbortSignal): Promise<T> =>
    postTask(cb, { priority: "background", signal });

/**
 * Run `cb` after the current task yields — the shape the old call sites used
 * (`scheduler?.yield?.()?.then?.(cb)`).
 */
export const afterYield = (cb: () => void): Promise<void> =>
    yieldToMain().then(() => { cb(); });

/* ------------------------------------------------------------------------- *
 * Diagnostics
 * ------------------------------------------------------------------------- */

/** What the current platform actually provides. */
export const schedulerInfo = (): Record<string, unknown> => ({
    postTask: hasScheduler(),
    yield: hasSchedulerYield(),
    messageChannel: typeof MessageChannel === "function",
    requestIdleCallback: typeof (globalThis as any).requestIdleCallback === "function",
});
