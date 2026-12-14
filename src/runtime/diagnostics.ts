/*
 * Filename: diagnostics.ts
 * FullPath: modules/projects/core.ts/src/runtime/diagnostics.ts
 * FIND:fest-diagnostics
 * TAG:fest,diagnostics,debug,repair
 * WHY: one shared registry every fest-lib package reports into, so an app (or
 *      an AI agent) can inspect, check and repair the whole library stack at
 *      runtime from a single place.
 * INVARIANT: the registry lives on `globalThis` under a `Symbol.for` key —
 *            several copies of a package share ONE registry, and a package
 *            can be diagnosed even when it was loaded twice.
 * INVARIANT: `check()` and `repair()` never throw — a broken package must not
 *            take the diagnostics of the others down with it.
 */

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
    failed: { code: string; reason: string }[];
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

type Registry = {
    diagnostics: Map<string, FestDiagnostic>;
    listeners: Set<(event: FestEvent) => void>;
    /** Bounded ring buffer of the most recent events. */
    events: FestEvent[];
};

const REGISTRY_SYMBOL = Symbol.for("fest.diagnostics.registry");
const MAX_EVENTS = 500;

const registry: Registry =
    (globalThis as any)[REGISTRY_SYMBOL] ??= {
        diagnostics: new Map<string, FestDiagnostic>(),
        listeners: new Set<(event: FestEvent) => void>(),
        events: [],
    };

/* ------------------------------------------------------------------------- *
 * Registration
 * ------------------------------------------------------------------------- */

/**
 * Register a package's diagnostics.
 *
 * INVARIANT: re-registering the same package name REPLACES the entry — a
 * hot-reloaded copy must not leave a stale diagnostic behind.
 */
export const registerDiagnostics = (diagnostic: FestDiagnostic): (() => void) => {
    if (!diagnostic?.package || typeof diagnostic.check !== "function") {
        throw new TypeError("registerDiagnostics requires { package, check() }");
    }
    registry.diagnostics.set(diagnostic.package, diagnostic);
    return () => {
        if (registry.diagnostics.get(diagnostic.package) === diagnostic) {
            registry.diagnostics.delete(diagnostic.package);
        }
    };
};

/** Every registered package name. */
export const listDiagnostics = (): string[] => [...registry.diagnostics.keys()];

/** One package's diagnostic entry. */
export const getDiagnostics = (packageName: string): FestDiagnostic | undefined =>
    registry.diagnostics.get(packageName);

/* ------------------------------------------------------------------------- *
 * Events
 * ------------------------------------------------------------------------- */

/** Emit a runtime event from a package. */
export const emitDiagnosticEvent = (
    event: Omit<FestEvent, "timestamp"> & { timestamp?: number },
): void => {
    const full: FestEvent = { ...event, timestamp: event.timestamp ?? Date.now() };
    registry.events.push(full);
    if (registry.events.length > MAX_EVENTS) registry.events.splice(0, registry.events.length - MAX_EVENTS);
    for (const listener of [...registry.listeners]) {
        try {
            listener(full);
        } catch {
            /* a broken listener must not break the emitter */
        }
    }
};

/** Subscribe to runtime events from every package. */
export const onDiagnosticEvent = (listener: (event: FestEvent) => void): (() => void) => {
    registry.listeners.add(listener);
    return () => registry.listeners.delete(listener);
};

/** The recent event log (bounded). */
export const diagnosticEvents = (limit = 100): FestEvent[] =>
    registry.events.slice(-Math.max(0, limit));

/** Drop the event log. */
export const clearDiagnosticEvents = (): void => {
    registry.events.length = 0;
};

/* ------------------------------------------------------------------------- *
 * Check / repair
 * ------------------------------------------------------------------------- */

const runCheck = async (diagnostic: FestDiagnostic): Promise<FestIssue[]> => {
    try {
        const issues = await diagnostic.check();
        return Array.isArray(issues) ? issues : [];
    } catch (error) {
        return [{
            code: "diagnostics.check-failed",
            severity: "error",
            message: `check() threw: ${(error as Error)?.message ?? error}`,
        }];
    }
};

const runRepair = async (diagnostic: FestDiagnostic): Promise<FestRepairResult | undefined> => {
    if (typeof diagnostic.repair !== "function") return undefined;
    try {
        return await diagnostic.repair();
    } catch (error) {
        return { fixed: [], failed: [{ code: "*", reason: String((error as Error)?.message ?? error) }] };
    }
};

const runInspect = async (diagnostic: FestDiagnostic): Promise<Record<string, unknown> | undefined> => {
    if (typeof diagnostic.inspect !== "function") return undefined;
    try {
        return await diagnostic.inspect();
    } catch (error) {
        return { error: String((error as Error)?.message ?? error) };
    }
};

/** Run one package's self-check. */
export const checkDiagnostics = async (packageName: string): Promise<FestDiagnosticReport | null> => {
    const diagnostic = registry.diagnostics.get(packageName);
    if (!diagnostic) return null;
    return {
        package: diagnostic.package,
        version: diagnostic.version,
        issues: await runCheck(diagnostic),
        inspect: await runInspect(diagnostic),
    };
};

/**
 * Check every registered package.
 *
 * `repair: true` also runs `repair()` where a package provides one, and
 * re-checks afterwards so the report shows the state AFTER the repair.
 */
export const checkAllDiagnostics = async (
    options: { repair?: boolean } = {},
): Promise<FestDiagnosticReport[]> => {
    const reports: FestDiagnosticReport[] = [];
    for (const diagnostic of registry.diagnostics.values()) {
        const before = await runCheck(diagnostic);
        const repair = options.repair ? await runRepair(diagnostic) : undefined;
        reports.push({
            package: diagnostic.package,
            version: diagnostic.version,
            issues: repair ? await runCheck(diagnostic) : before,
            repair,
            inspect: await runInspect(diagnostic),
        });
    }
    return reports;
};

/** Total issue count by severity across every package. */
export const summarizeDiagnostics = (
    reports: FestDiagnosticReport[],
): Record<FestIssueSeverity, number> => {
    const summary: Record<FestIssueSeverity, number> = { info: 0, warning: 0, error: 0 };
    for (const report of reports) {
        for (const issue of report.issues) summary[issue.severity] = (summary[issue.severity] ?? 0) + 1;
    }
    return summary;
};

/** Compact, agent-friendly text report. */
export const formatDiagnostics = (reports: FestDiagnosticReport[]): string => {
    if (!reports.length) return "no fest-lib package registered diagnostics";
    const lines: string[] = [];
    for (const report of reports) {
        const head = `${report.package}${report.version ? `@${report.version}` : ""}`;
        if (!report.issues.length) {
            lines.push(`✔ ${head} — ok`);
            continue;
        }
        lines.push(`✖ ${head} — ${report.issues.length} issue(s)`);
        for (const issue of report.issues) {
            lines.push(`    [${issue.severity}] ${issue.code}: ${issue.message}`);
        }
        if (report.repair) {
            lines.push(`    repaired: ${report.repair.fixed.join(", ") || "nothing"}`);
            for (const failure of report.repair.failed) {
                lines.push(`    repair failed: ${failure.code} — ${failure.reason}`);
            }
        }
    }
    const summary = summarizeDiagnostics(reports);
    lines.push(`— errors: ${summary.error}, warnings: ${summary.warning}, info: ${summary.info}`);
    return lines.join("\n");
};
