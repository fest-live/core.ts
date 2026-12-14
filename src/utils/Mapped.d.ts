export declare const renderTabName: (tabName: string) => string;
export declare const REMOVE_IF_HAS_SIMILAR: (array: any[], old: any, idx?: number, srcObj?: any) => void;
export declare const REMOVE_IF_HAS: (array: any[], item: any) => void;
export declare const PUSH_ONCE: (array: any[], item: any) => void;
export declare const SPLICE_INTO_ONCE: (array: any[], item: any, index?: number | string | symbol) => void;
export declare const cachedPerFile: WeakMap<File | Blob, any>;
export declare const cachedPerFileName: Map<string, any>;
export declare const GET_OR_CACHE: (file: File | Blob | Promise<File | Blob> | null) => Promise<any>;
export declare const GET_OR_CACHE_BY_NAME: (fileName: string, file?: File | Blob | Promise<File | Blob> | null) => Promise<any>;
export declare const mergeByExists: <T extends {
    name: string;
}>(dataRef: T[], refs: T[]) => T[];
//# sourceMappingURL=Mapped.d.ts.map