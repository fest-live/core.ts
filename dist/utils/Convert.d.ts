/**
 * Orientation-space transforms for grids and drag vectors.
 * Used by `GridItemUtils` / `resolveLocalPointToGridCell` and `fest/dom` launcher hit-testing.
 *
 * Convert position from client space to orientation space.
 * @param pos_in_cs - Position in client space [x, y]
 * @param size_in_cs - Size in client space [width, height]
 * @param or_i - Orientation index (0=normal, 1=90° swapped, 2=180°, 3=270° swapped)
 * @returns Position in orientation space [x, y]
 */
export declare const cvt_cs_to_os: (pos_in_cs: [number, number], size_in_cs: [number, number], or_i?: number) => [number, number];
export declare const cvt_os_to_cs: (pos_in_os: [number, number], size_in_cs: [number, number], or_i?: number) => [number, number];
export declare const cvt_rel_cs_to_os: (rel_in_cs: [number, number], or_i?: number) => [number, number];
export declare const cvt_rel_os_to_cs: (rel_in_os: [number, number], or_i?: number) => [number, number];
//# sourceMappingURL=Convert.d.ts.map