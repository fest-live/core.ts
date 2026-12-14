/**
 * Phone Utilities
 *
 * Phone number normalization and duplicate detection.
 * Primarily designed for Russian (RF) phone numbers.
 */
export declare const PHONE_CANDIDATE_RE: RegExp;
export declare const EXT_CUT_RE: RegExp;
export interface NormalizeOptions {
    defaultTrunk?: string;
    countryCode?: string;
    cityCode?: string | null;
    stripExtensions?: boolean;
    minLocal?: number;
    maxLocal?: number;
}
/**
 * Normalize a single phone number
 * Returns null if cannot be normalized to valid format
 */
export declare const normalizeOne: (input: string, options?: NormalizeOptions) => string | null;
/**
 * Split string into phone candidates
 */
export declare const splitCandidates: (value: string) => string[];
/**
 * Normalize multiple phone numbers
 */
export declare const normalizePhones: (value: string | string[], options?: NormalizeOptions) => string[];
/**
 * Get index for row
 */
export declare const getIndexForRow: (row: any, pos: number) => number;
/**
 * Get phones from row
 */
export declare const getPhonesFromRow: (row: any) => any;
export interface DuplicateResult {
    duplicatesByNumber: Record<string, number[]>;
    pairs: [number, string[]][];
    duplicatesByIndex: Record<string, string[]>;
    normalize: (s: string) => string | null;
}
/**
 * Find duplicate phone numbers in rows
 */
export declare function findDuplicatePhones(rows: any[], userOptions?: NormalizeOptions): DuplicateResult;
//# sourceMappingURL=Phone.d.ts.map