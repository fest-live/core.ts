/**
 * Get current timezone
 */
export declare const getTimeZone: () => string;
export interface TimeType {
    date?: string;
    iso_date?: string;
    timestamp?: number;
}
/**
 * Check if string is pure HH:MM format
 */
export declare function isPureHHMM(str?: string | number | null | undefined): boolean;
/**
 * Parse date from various formats
 */
export declare function parseDateCorrectly(str?: Date | TimeType | string | number | null | undefined): Date | null;
/**
 * Parse and get time as number
 */
export declare function parseAndGetCorrectTime(str?: Date | TimeType | string | number | null | undefined): number;
/**
 * Get ISO week number
 */
export declare const getISOWeekNumber: (input: Date | null | undefined) => number | null;
/**
 * Normalize schedule to TimeType
 */
export declare const normalizeSchedule: (value: TimeType | string | number | null | undefined) => TimeType | null;
/**
 * Format as time string (HH:MM)
 */
export declare const formatAsTime: (time: TimeType | string | number | null | undefined) => string;
/**
 * Format as date string
 */
export declare const formatAsDate: (date: TimeType | string | number | null | undefined) => string;
/**
 * Format as date time string
 */
export declare const formatDateTime: (timestamp: number) => string;
/**
 * Get comparable time value from various formats
 */
export declare const getComparableTimeValue: (value?: TimeType | Date | string | number | null | undefined) => number;
/**
 * Check if value is a valid date
 */
export declare const isDate: (date: any) => boolean;
/**
 * Check if time is within range
 */
export declare const checkInTimeRange: (beginTime: Date, endTime: Date, currentTime: Date) => boolean;
/**
 * Check remaining time within max days
 */
export declare const checkRemainsTime: (beginTime: Date, endTime: Date, currentTime: Date, maxDays?: number) => boolean;
/**
 * Compute timeline order in general
 */
export declare const computeTimelineOrderInGeneral: (timeOfDay: TimeType | string | number | null | undefined, minTimestamp?: number) => number | null;
//# sourceMappingURL=Time.d.ts.map