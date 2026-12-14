import type { GridArgsType, GridItemType, GridLayoutLike } from "./Types";
/** Canonical `[columns, rows]` for launcher / speed-dial style grids. */
export declare const normalizeGridLayout: (layout: GridLayoutLike, fallback?: [number, number]) => [number, number];
/** Clamp cell indices to grid bounds (inclusive). */
export declare const clampGridCellTuple: (cell: [number, number], layout: GridLayoutLike) => [number, number];
/**
 * Point in grid **local** CSS pixels (origin top-left of grid content box), orientation index from `orientOf(grid)`.
 * Used by launcher hit-testing; DOM wrappers live in `fest/dom`.
 */
export declare const resolveLocalPointToGridCell: (localPx: [number, number], size: [number, number], layout: GridLayoutLike, orient: number, options?: {
    mode?: "floor" | "round";
    redirect?: Pick<GridArgsType, "items" | "item" | "list">;
}) => [number, number];
/** Normalize grid item collections for algorithms that expect an array (Orient desktop uses `Map`, SpeedDial uses arrays). */
export declare const gridItemsAsArray: (items: GridArgsType["items"] | null | undefined) => GridItemType[];
export declare const getSpan: (el: any, ax: any) => number;
/**
 * Find a non-busy cell near the preferred cell in a grid layout.
 * If the preferred cell is busy, searches nearby cells to find an available one.
 * @param $preCell - Preferred cell coordinates [column, row]
 * @param gridArgs - Grid arguments containing items, layout, and size information
 * @returns Cell coordinates [column, row] that are not busy
 */
export declare const redirectCell: ($preCell: [number, number], gridArgs: GridArgsType) => [number, number];
export declare const makeOrientInset: ($orientPx: [number, number], gridArgs: GridArgsType, orient?: number) => [number, number];
export declare const convertOrientPxToCX: ($orientPx: [number, number], gridArgs: GridArgsType, orient?: number) => [number, number];
export declare const floorInOrientPx: ($orientPx: [number, number], gridArgs: GridArgsType, orient?: number) => number[];
export declare const floorInCX: ($CX: [number, number], gridArgs: GridArgsType) => [number, number];
export declare const clientSpaceInOrientCX: ($clientPx: any, gridArgs: GridArgsType, orient?: number) => [number, number];
//# sourceMappingURL=GridItemUtils.d.ts.map