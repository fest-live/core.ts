export declare const isUserScopePath: (input: any) => boolean;
export declare const stripUserScopePrefix: (input: any) => string;
export declare const toUserRelativePath: (input: any) => string;
export declare const toUserScopePath: (input: any) => string;
export declare const userPathCandidates: (input: any) => string[];
export declare const isIdbScopePath: (input: any) => boolean;
export declare const stripIdbScopePrefix: (input: any) => string;
/** `/user/` and `/idb/` are the same virtual-storage shape; only the backend differs. */
export declare const isStorageScopePath: (input: any) => boolean;
export declare const stripStorageScopePrefix: (input: any) => string;
export declare const storagePathCandidates: (input: any) => string[];
//# sourceMappingURL=UserPath.d.ts.map