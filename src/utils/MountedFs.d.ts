export declare const MOUNTED_FS_EVENT = "ssre:fs";
export declare const MOUNTED_FS_HTTP_PATH = "/ssre/fs";
export declare const MOUNTED_FS_WS_PATH = "/ssre/fs/ws";
export type MountedFsOp = "mounts" | "list" | "stat" | "read" | "write" | "mkdir" | "remove";
export type MountedFsKind = "file" | "directory";
export type MountedFsEntry = {
    name: string;
    kind: MountedFsKind;
    path: string;
    size?: number;
};
export type MountedFsFileBody = {
    name: string;
    type: string;
    encoding: "base64" | "utf8";
    body: string;
    lastModified?: number;
};
export type MountedFsRequest = {
    t: "fs";
    id: string;
    op: MountedFsOp;
    path?: string;
    file?: MountedFsFileBody;
    recursive?: boolean;
};
export type MountedFsResponse = {
    t: "fs-result";
    id: string;
    ok: boolean;
    op?: MountedFsOp;
    path?: string;
    entries?: MountedFsEntry[];
    mounts?: Array<{
        virtual: string;
        writable: boolean;
    }>;
    file?: MountedFsFileBody;
    stat?: {
        size: number;
        isFile: boolean;
        isDirectory: boolean;
    };
    error?: string;
    /** Host attached `/ssre/fs/ws`. Client must not dial WS unless this is true. */
    ws?: boolean;
    socketio?: boolean;
};
export declare const createMountedFsId: () => string;
export declare const isMountedFsRequest: (value: unknown) => value is MountedFsRequest;
export declare const isMountedFsResponse: (value: unknown) => value is MountedFsResponse;
export declare const parseMountedFsMessage: (raw: unknown) => MountedFsRequest | MountedFsResponse | null;
//# sourceMappingURL=MountedFs.d.ts.map