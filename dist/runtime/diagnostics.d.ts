/** Severity of a reported issue. */
export type FestIssueSeverity = "info" | "warning" | "error";
/** One problem found by a package self-check. */
export type FestIssue = {
    /** Machine-readable code, e.g. `dom.patch-leaked`. */
    code: string;
    severity: FestIssueSeverity;
    /** Human/agent readable explanation. */
    message: string;
    /** Whether `repair()` can fix it. */
    repairable?: boolean;
    /** Free-form context. */
    detail?: Record<string, unknown>;
};
/** Outcome of a repair attempt. */
export type FestRepairResult = {
    /** Issue codes that were fixed. */
    fixed: string[];
    /** Issue codes that could not be fixed, with the reason. */
    failed: {
        code: string;
        reason: string;
    }[];
};
/** A runtime event emitted by a package. */
export type FestEvent = {
    package: string;
    type: string;
    severity: FestIssueSeverity;
    message?: string;
    detail?: Record<string, unknown>;
    timestamp: number;
};
/** What a package contributes to the registry. */
export type FestDiagnostic = {
    /** Package name, e.g. `@fest-lib/dom`. */
    package: string;
    /** Package version, when known. */
    version?: string;
    /**
     * Self-check — reports problems without changing anything.
     * May be async: a real check often needs I/O (OPFS, IDB, a transport).
     */
    check(): FestIssue[] | Promise<FestIssue[]>;
    /** Attempt to fix the repairable issues `check()` reports. */
    repair?(): FestRepairResult | Promise<FestRepairResult>;
    /** Runtime introspection — caches, registries, patch state. */
    inspect?(): Record<string, unknown> | Promise<Record<string, unknown>>;
};
export type FestDiagnosticReport = {
    package: string;
    version?: string;
    issues: FestIssue[];
    repair?: FestRepairResult;
    inspect?: Record<string, unknown>;
    /** Set when `check()` itself threw. */
    error?: string;
};
/**
 * Register a package's diagnostics.
 *
 * INVARIANT: re-registering the same package name REPLACES the entry — a
 * hot-reloaded copy must not leave a stale diagnostic behind.
 */
export declare const registerDiagnostics: (diagnostic: FestDiagnostic) => (() => void);
/** Every registered package name. */
export declare const listDiagnostics: () => string[];
/** One package's diagnostic entry. */
export declare const getDiagnostics: (packageName: string) => FestDiagnostic | undefined;
/** Emit a runtime event from a package. */
export declare const emitDiagnosticEvent: (event: Omit<FestEvent, "timestamp"> & {
    timestamp?: number;
}) => void;
/** Subscribe to runtime events from every package. */
export declare const onDiagnosticEvent: (listener: (event: FestEvent) => void) => (() => void);
/** The recent event log (bounded). */
export declare const diagnosticEvents: (limit?: number) => FestEvent[];
/** Drop the event log. */
export declare const clearDiagnosticEvents: () => void;
/** Run one package's self-check. */
export declare const checkDiagnostics: (packageName: string) => Promise<FestDiagnosticReport | null>;
/**
 * Check every registered package.
 *
 * `repair: true` also runs `repair()` where a package provides one, and
 * re-checks afterwards so the report shows the state AFTER the repair.
 */
export declare const checkAllDiagnostics: (options?: {
    repair?: boolean;
}) => Promise<FestDiagnosticReport[]>;
/** Total issue count by severity across every package. */
export declare const summarizeDiagnostics: (reports: FestDiagnosticReport[]) => Record<FestIssueSeverity, number>;
/** Compact, agent-friendly text report. */
export declare const formatDiagnostics: (reports: FestDiagnosticReport[]) => string;
//# sourceMappingURL=diagnostics.d.ts.map