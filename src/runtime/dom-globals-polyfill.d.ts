/**
 * Chrome MV3 service workers (and some workers) do not expose DOM interface
 * constructors on `globalThis`. Shared app bundles that include custom elements
 * and `fest/dom` still load in the SW, so `class X extends HTMLElement` and
 * `instanceof HTMLElement` would otherwise throw ReferenceError during evaluation.
 *
 * Browser / extension pages already have these globals; this is a no-op there.
 */
export declare function installDomConstructorPolyfills(): void;
//# sourceMappingURL=dom-globals-polyfill.d.ts.map