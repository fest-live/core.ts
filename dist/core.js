function Se() {
  const e = globalThis;
  if (e?.HTMLElement == null || typeof e?.HTMLElement == "function") return;
  const t = class {
  }, r = (n) => {
    typeof e[n] != "function" && (e[n] = t);
  };
  r("EventTarget"), r("Node"), r("Element"), r("HTMLElement"), r("SVGElement"), r("Text"), r("Comment"), r("DocumentFragment"), r("ShadowRoot"), r("HTMLDocument"), r("Document"), r("HTMLBodyElement"), r("HTMLHeadElement"), r("HTMLCanvasElement"), r("HTMLInputElement"), r("HTMLLinkElement"), r("HTMLStyleElement"), r("HTMLPreElement"), r("HTMLDivElement"), r("CSSStyleRule"), r("CSSLayerBlockRule");
}
var ve = /* @__PURE__ */ Symbol.for("fest.diagnostics.registry"), Z = 500, y = globalThis[ve] ??= {
  diagnostics: /* @__PURE__ */ new Map(),
  listeners: /* @__PURE__ */ new Set(),
  events: []
}, ft = (e) => {
  if (!e?.package || typeof e.check != "function") throw new TypeError("registerDiagnostics requires { package, check() }");
  return y.diagnostics.set(e.package, e), () => {
    y.diagnostics.get(e.package) === e && y.diagnostics.delete(e.package);
  };
}, ct = () => [...y.diagnostics.keys()], lt = (e) => y.diagnostics.get(e), ut = (e) => {
  const t = {
    ...e,
    timestamp: e.timestamp ?? Date.now()
  };
  y.events.push(t), y.events.length > Z && y.events.splice(0, y.events.length - Z);
  for (const r of [...y.listeners]) try {
    r(t);
  } catch {
  }
}, yt = (e) => (y.listeners.add(e), () => y.listeners.delete(e)), ht = (e = 100) => y.events.slice(-Math.max(0, e)), dt = () => {
  y.events.length = 0;
}, j = async (e) => {
  try {
    const t = await e.check();
    return Array.isArray(t) ? t : [];
  } catch (t) {
    return [{
      code: "diagnostics.check-failed",
      severity: "error",
      message: `check() threw: ${t?.message ?? t}`
    }];
  }
}, be = async (e) => {
  if (typeof e.repair == "function")
    try {
      return await e.repair();
    } catch (t) {
      return {
        fixed: [],
        failed: [{
          code: "*",
          reason: String(t?.message ?? t)
        }]
      };
    }
}, se = async (e) => {
  if (typeof e.inspect == "function")
    try {
      return await e.inspect();
    } catch (t) {
      return { error: String(t?.message ?? t) };
    }
}, mt = async (e) => {
  const t = y.diagnostics.get(e);
  return t ? {
    package: t.package,
    version: t.version,
    issues: await j(t),
    inspect: await se(t)
  } : null;
}, pt = async (e = {}) => {
  const t = [];
  for (const r of y.diagnostics.values()) {
    const n = await j(r), s = e.repair ? await be(r) : void 0;
    t.push({
      package: r.package,
      version: r.version,
      issues: s ? await j(r) : n,
      repair: s,
      inspect: await se(r)
    });
  }
  return t;
}, Me = (e) => {
  const t = {
    info: 0,
    warning: 0,
    error: 0
  };
  for (const r of e) for (const n of r.issues) t[n.severity] = (t[n.severity] ?? 0) + 1;
  return t;
}, gt = (e) => {
  if (!e.length) return "no fest-lib package registered diagnostics";
  const t = [];
  for (const n of e) {
    const s = `${n.package}${n.version ? `@${n.version}` : ""}`;
    if (!n.issues.length) {
      t.push(`✔ ${s} — ok`);
      continue;
    }
    t.push(`✖ ${s} — ${n.issues.length} issue(s)`);
    for (const i of n.issues) t.push(`    [${i.severity}] ${i.code}: ${i.message}`);
    if (n.repair) {
      t.push(`    repaired: ${n.repair.fixed.join(", ") || "nothing"}`);
      for (const i of n.repair.failed) t.push(`    repair failed: ${i.code} — ${i.reason}`);
    }
  }
  const r = Me(e);
  return t.push(`— errors: ${r.error}, warnings: ${r.warning}, info: ${r.info}`), t.join(`
`);
}, U = () => {
  const e = globalThis.scheduler;
  return e && typeof e == "object" ? e : null;
}, Pe = () => typeof U()?.postTask == "function", Ae = () => typeof U()?.yield == "function", Q = null, ie = () => {
  const e = U();
  if (typeof e?.yield == "function") try {
    return Promise.resolve(e.yield());
  } catch {
  }
  return typeof MessageChannel == "function" ? new Promise((t) => {
    try {
      Q ??= new MessageChannel();
      const r = Q;
      r.port1.onmessage = () => t(), r.port2.postMessage(null);
    } catch {
      setTimeout(t, 0);
    }
  }) : new Promise((t) => setTimeout(t, 0));
}, z = () => {
  try {
    return new DOMException("The task was aborted", "AbortError");
  } catch {
    const e = /* @__PURE__ */ new Error("The task was aborted");
    return e.name = "AbortError", e;
  }
}, _ = (e, t) => t?.aborted ? Promise.reject(z()) : Promise.resolve().then(() => {
  if (t?.aborted) throw z();
  return e();
}), B = (e, t = {}) => {
  const { priority: r = "user-visible", delay: n = 0, signal: s } = t;
  if (s?.aborted) return Promise.reject(z());
  const i = U();
  if (typeof i?.postTask == "function") try {
    return Promise.resolve(i.postTask(e, {
      priority: r,
      delay: n,
      signal: s
    }));
  } catch {
  }
  if (n > 0) return new Promise((o, a) => {
    const f = setTimeout(() => {
      _(e, s).then(o, a);
    }, n);
    s?.addEventListener?.("abort", () => {
      clearTimeout(f), a(z());
    }, { once: !0 });
  });
  if (r === "user-blocking") return _(e, s);
  if (r === "background") {
    const o = globalThis.requestIdleCallback;
    if (typeof o == "function") return new Promise((a, f) => {
      o(() => {
        _(e, s).then(a, f);
      }, { timeout: 200 });
    });
  }
  return ie().then(() => _(e, s));
}, St = (e, t = {}) => {
  B(e, t).catch(() => {
  });
}, vt = (e, t) => B(e, {
  priority: "user-blocking",
  signal: t
}), bt = (e, t) => B(e, {
  priority: "user-visible",
  signal: t
}), Mt = (e, t) => B(e, {
  priority: "background",
  signal: t
}), Pt = (e) => ie().then(() => {
  e();
}), At = () => ({
  postTask: Pe(),
  yield: Ae(),
  messageChannel: typeof MessageChannel == "function",
  requestIdleCallback: typeof globalThis.requestIdleCallback == "function"
}), oe = /* @__PURE__ */ Symbol.for("@fix"), wt = (e) => e?.some?.(p), Tt = (e) => Array.isArray(e) || e instanceof Set || e instanceof Map, p = (e) => typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint" || typeof e > "u" || e == null, we = (e, t) => p(e) ? t == "number" ? Number(e) || 0 : t == "string" ? String(e) || "" : t == "boolean" ? !!e : e : null, q = (e, t = "value") => (typeof e == "object" || typeof e == "function") && e != null && (t in e || e?.[t] != null), ae = (e) => q(e, "value"), Te = (e) => p(e) ? e : ae(e) ? e?.value : e, l = (e, t) => e?.[oe] ?? e ?? t ?? t, H = (e) => e != null && (typeof e == "object" || typeof e == "function") && (e instanceof WeakRef || typeof e?.deref == "function") ? H(e?.deref?.()) : e, Ce = (e) => {
  if (typeof e == "function" || e == null) return e;
  const t = function() {
  };
  return t[oe] = e, t;
}, Ct = (e, t, r) => (e = H(e), e != null && (typeof e == "object" || typeof e == "function") ? e[t] = Te(r = H(r)) : e), ke = (e) => crypto?.getRandomValues ? crypto?.getRandomValues?.(e) : (() => {
  const t = new Uint8Array(e.length);
  for (let r = 0; r < e.length; r++) t[r] = Math.floor(Math.random() * 256);
  return t;
})();
function kt(e, t, r) {
  return Math.min(Math.max(e, t), r);
}
var Et = (e, t, r) => Math.max(e, Math.min(t, r)), xt = (e, t) => typeof t == "function" ? t?.bind?.(e) ?? t : t, Ot = () => crypto?.randomUUID ? crypto?.randomUUID?.() : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (e) => (+e ^ ke?.(/* @__PURE__ */ new Uint8Array(1))?.[0] & 15 >> +e / 4).toString(16)), Rt = (e) => e && e?.replace?.(/([a-z])([A-Z])/g, "$1-$2").toLowerCase(), Dt = (e) => e && e?.replace?.(/-([a-z])/g, (t, r) => r.toUpperCase()), It = (e, t = 0) => {
  const r = Number(e);
  return Number.isFinite(r) ? r : t;
}, _t = (e, t) => !Number.isFinite(t) || t <= 0 || !Number.isFinite(e) ? 0 : Math.min(Math.max(e, 0), t), b = (e, t = 1) => Math.round(e * t) / t, Nt = (e, t = 1) => Math.floor(e * t) / t, Wt = (e, t = 1) => Math.ceil(e * t) / t, $t = (e) => typeof CSSStyleValue < "u" && e instanceof CSSStyleValue, zt = (e) => e != null && (typeof e == "boolean" ? e !== !1 : !0) && typeof e != "object" && typeof e != "function", Ht = (e) => typeof e == "boolean" ? e ? "" : null : typeof e == "number" ? String(e) : e, L = /* @__PURE__ */ Symbol.for("@trigger-lock"), Lt = (e, t, r = "value") => {
  q(e, r) && (e[L] = !0);
  let n;
  try {
    n = t?.();
  } finally {
    q(e, r) && delete e[L];
  }
  return n;
}, Ft = (e) => {
  if (typeof e != "string") return null;
  const t = [...e?.matchAll?.(/^\d+(\.\d+)?$/g)];
  if (t?.length != 1) return null;
  const r = parseFloat(t[0][0]);
  return !Number.isNaN(r) && Number.isFinite(r) ? r : null;
}, Ee = /^\d+$/g, xe = (e) => {
  if (typeof e != "string" || (e = e?.trim?.(), e == "" || e == null)) return null;
  const t = [...e?.matchAll?.(Ee)];
  if (t?.length != 1) return null;
  const r = parseInt(t[0][0]);
  return !Number.isNaN(r) && Number.isInteger(r) ? r : null;
}, Ut = (e) => typeof e == "number" && !Number.isNaN(e), Bt = (e) => typeof e == "string" ? xe(e) != null : typeof e == "number" && Number.isInteger(e) && e >= 0, Vt = (e) => Array.isArray(e) || e != null && typeof e == "object" && typeof e[Symbol.iterator] == "function", Kt = (e, t, r) => {
  e = e instanceof WeakRef ? e.deref() : e;
  const n = [...Object.entries(r)].map?.(([s, i]) => e?.[t]?.call?.(e, s, i));
  return () => {
    n?.forEach?.((s) => s?.());
  };
}, fe = (e) => e instanceof WeakRef || typeof e?.deref == "function", jt = (e) => fe(e) ? H(e) : e, qt = (e) => e != null ? fe(e) ? e : typeof e == "function" || typeof e == "object" ? new WeakRef(e) : e : e, Gt = (e) => (typeof e == "object" || typeof e == "function") && (e?.value != null || e != null && "value" in e), Yt = (e) => e != null && (typeof e == "object" || typeof e == "function"), Jt = (e) => ae(e) ? e?.value : e, Xt = (e, t) => e instanceof Promise || typeof e?.then == "function" ? e?.then?.(t) : t?.(e), Zt = (e, t) => e instanceof Promise || typeof e?.then == "function" ? e?.then?.(t) : t?.(e), Qt = function(e) {
  return (t) => {
    e[L] = !0;
    let r;
    try {
      r = t?.();
    } finally {
      e[L] = !1;
    }
    return r;
  };
}, ce = (e) => Array.isArray(e) ? e?.flatMap?.((t) => Array.isArray(t) ? ce(t) : t) : e, Oe = (e) => ce(e)?.every?.(R), R = (e) => p(e) || typeof SharedArrayBuffer == "function" && e instanceof SharedArrayBuffer || Re(e) || Array.isArray(e) && Oe(e), Re = (e) => ArrayBuffer.isView(e) && !(e instanceof DataView), er = (e) => typeof e == "symbol" || typeof e == "object" && Object.prototype.toString.call(e) == "[object Symbol]", tr = (e) => e instanceof Promise || typeof e?.then == "function", rr = (e) => p(e) || typeof ArrayBuffer == "function" && e instanceof ArrayBuffer || typeof MessagePort == "function" && e instanceof MessagePort || typeof ReadableStream == "function" && e instanceof ReadableStream || typeof WritableStream == "function" && e instanceof WritableStream || typeof TransformStream == "function" && e instanceof TransformStream || typeof ImageBitmap == "function" && e instanceof ImageBitmap || typeof VideoFrame == "function" && e instanceof VideoFrame || typeof OffscreenCanvas == "function" && e instanceof OffscreenCanvas || typeof RTCDataChannel == "function" && e instanceof RTCDataChannel || typeof AudioData == "function" && e instanceof AudioData || typeof WebTransportReceiveStream == "function" && e instanceof WebTransportReceiveStream || typeof WebTransportSendStream == "function" && e instanceof WebTransportSendStream || typeof WebTransportReceiveStream == "function" && e instanceof WebTransportReceiveStream, nr = (e) => {
  switch (typeof e) {
    case "number":
      return 0;
    case "string":
      return "";
    case "boolean":
      return !1;
    case "object":
      return null;
    case "function":
      return null;
    case "symbol":
      return null;
    case "bigint":
      return 0n;
  }
}, Y = /* @__PURE__ */ Symbol.for("@promise"), De = /* @__PURE__ */ new Set([
  /* @__PURE__ */ Symbol.for("@extract"),
  /* @__PURE__ */ Symbol.for("@origin"),
  /* @__PURE__ */ Symbol.for("@registry"),
  /* @__PURE__ */ Symbol.for("@value"),
  /* @__PURE__ */ Symbol.for("@promise"),
  /* @__PURE__ */ Symbol.for("@behavior"),
  /* @__PURE__ */ Symbol.for("@trigger"),
  /* @__PURE__ */ Symbol.for("@subscribe"),
  /* @__PURE__ */ Symbol.for("@realProp"),
  /* @__PURE__ */ Symbol.for("@trigger-lock"),
  /* @__PURE__ */ Symbol.for("@trigger-less"),
  /* @__PURE__ */ Symbol.for("@trigger-control"),
  /* @__PURE__ */ Symbol.for("@isNotEqual"),
  /* @__PURE__ */ Symbol.for("@fix"),
  /* @__PURE__ */ Symbol.for("@target"),
  /* @__PURE__ */ Symbol.for("@resolved")
]), x = (e) => e instanceof Promise || typeof e?.then == "function", ee = (e) => Promise.resolve(e).then((t) => ({
  status: "fulfilled",
  value: t
}), (t) => ({
  status: "rejected",
  reason: t
})), le = (e) => Reflect.ownKeys(e).filter((t) => {
  if (De.has(t)) return !1;
  const r = Object.getOwnPropertyDescriptor(e, t);
  return r !== void 0 && r.enumerable;
}), k = (e, t) => {
  if (e == null || p(e)) return !1;
  if (x(e) || x(e?.[Y])) return !0;
  if (typeof e != "object" && typeof e != "function") return !1;
  const r = t ?? /* @__PURE__ */ new WeakSet();
  return r.has(e) ? !1 : (r.add(e), Array.isArray(e) ? e.some((n) => k(n, r)) : e instanceof Map ? [...e.values()].some((n) => k(n, r)) : e instanceof Set ? [...e.values()].some((n) => k(n, r)) : le(e).some((n) => k(e[n], r)));
};
function D(e, t, r) {
  if (e == null || p(e) || typeof e == "symbol" || x(e)) return e;
  const n = e?.[Y];
  if (x(n)) return n;
  if (typeof e != "object" && typeof e != "function" || r.has(e)) return e;
  if (r.add(e), Array.isArray(e)) {
    const i = e.map((o) => D(o, t, r));
    return t == "settled" ? Promise.allSettled(i) : Promise.all(i);
  }
  if (e instanceof Set) {
    const i = [...e.values()].map((o) => D(o, t, r));
    return t == "settled" ? Promise.allSettled(i) : Promise.all(i);
  }
  const s = {};
  if (e instanceof Map) for (const [i, o] of e.entries()) s[i] = D(o, t, r);
  else for (const i of le(e)) s[i] = D(e[i], t, r);
  return t == "settled" ? Promise.allSettledKeyed(s) : Promise.allKeyed(s);
}
function g(e, t = "all") {
  if (x(e)) return t == "settled" ? ee(e) : Promise.resolve(e);
  const r = e?.[Y];
  return x(r) ? t == "settled" ? ee(r) : Promise.resolve(r) : Promise.resolve(D(e, t, /* @__PURE__ */ new WeakSet()));
}
g.all = (e) => g(e, "all");
g.allSettled = (e) => g(e, "settled");
g.allKeyed = (e) => Promise.allKeyed(e);
g.allSettledKeyed = (e) => Promise.allSettledKeyed(e);
g.try = (e, ...t) => Promise.try(e, ...t).then((r) => g(r, "all"));
var Ie = (e) => e instanceof Promise || typeof e?.then == "function";
function sr(e) {
  return Promise.allKeyed(e);
}
function ir(e) {
  return Promise.allSettledKeyed(e);
}
function or() {
  let e, t, r = !1, n = !1;
  return {
    promise: new Promise((s, i) => {
      e = (o) => {
        !r && !n && (r = !0, s(o));
      }, t = (o) => {
        !r && !n && (n = !0, i(o));
      };
    }),
    resolve: e,
    reject: t,
    get isResolved() {
      return r;
    },
    get isRejected() {
      return n;
    }
  };
}
var ar = class {
  queue = [];
  processing = !1;
  async add(e) {
    return new Promise((t, r) => {
      this.queue.push(async () => {
        try {
          t(await e());
        } catch (n) {
          r(n);
        }
      }), this.process();
    });
  }
  async process() {
    if (!(this.processing || this.queue.length === 0)) {
      for (this.processing = !0; this.queue.length > 0; ) await this.queue.shift()();
      this.processing = !1;
    }
  }
  get length() {
    return this.queue.length;
  }
  get isProcessing() {
    return this.processing;
  }
};
function fr(e, t, r = "Operation timed out") {
  const n = Ie(e) ? e : g(e), s = new Promise((i, o) => {
    setTimeout(() => o(new Error(r)), t);
  });
  return Promise.race([n, s]);
}
async function cr(e, t = 3, r = 1e3, n = 2) {
  let s;
  for (let i = 0; i <= t; i++) try {
    return await e();
  } catch (o) {
    if (s = o, i < t) {
      const a = r * Math.pow(n, i);
      await new Promise((f) => setTimeout(f, a));
    }
  }
  throw s;
}
async function lr(e, t) {
  const r = [], n = [];
  for (let s = 0; s < e.length; s++) {
    const i = e[s], o = Promise.resolve().then(async () => {
      try {
        const a = await i();
        r[s] = a;
      } catch (a) {
        throw a;
      }
    });
    r[s] = void 0, n.push(o), n.length >= t && (await Promise.race(n), n.splice(n.findIndex((a) => a === o), 1));
  }
  return await Promise.all(n), r;
}
var _e = class {
  channels = /* @__PURE__ */ new Map();
  listeners = /* @__PURE__ */ new Map();
  register(e, t) {
    this.channels.set(e, t);
    const r = this.listeners.get(e);
    if (r) for (const n of r) try {
      n(t);
    } catch (s) {
      console.error(`[ChannelRegistry] Listener error for ${e}:`, s);
    }
    return t;
  }
  get(e) {
    return this.channels.get(e);
  }
  has(e) {
    return this.channels.has(e);
  }
  unregister(e) {
    const t = this.channels.delete(e);
    if (t) {
      const r = this.listeners.get(e);
      if (r) for (const n of r) try {
        n(null);
      } catch (s) {
        console.error(`[ChannelRegistry] Unregister listener error for ${e}:`, s);
      }
    }
    return t;
  }
  onChannelChange(e, t) {
    this.listeners.has(e) || this.listeners.set(e, /* @__PURE__ */ new Set());
    const r = this.listeners.get(e);
    if (r.add(t), this.channels.has(e)) try {
      t(this.channels.get(e));
    } catch (n) {
      console.error(`[ChannelRegistry] Initial listener error for ${e}:`, n);
    }
    return () => {
      r.delete(t), r.size === 0 && this.listeners.delete(e);
    };
  }
  getChannelNames() {
    return Array.from(this.channels.keys());
  }
  clear() {
    this.channels.clear(), this.listeners.clear();
  }
}, ur = new _e();
function yr(e, t) {
  const r = {};
  for (const n of t) r[n] = (...s) => e.request(n, s);
  return r;
}
var Ne = class {
  healthChecks = /* @__PURE__ */ new Map();
  intervals = /* @__PURE__ */ new Map();
  healthStatus = /* @__PURE__ */ new Map();
  registerHealthCheck(e, t, r = 3e4) {
    this.healthChecks.set(e, t);
    const n = this.intervals.get(e);
    n && clearInterval(n);
    const s = setInterval(async () => {
      try {
        const i = await t();
        this.healthStatus.set(e, i), i || console.warn(`[ChannelHealth] Channel '${e}' is unhealthy`);
      } catch (i) {
        console.error(`[ChannelHealth] Health check failed for '${e}':`, i), this.healthStatus.set(e, !1);
      }
    }, r);
    this.intervals.set(e, s), t().then((i) => {
      this.healthStatus.set(e, i);
    }).catch(() => {
      this.healthStatus.set(e, !1);
    });
  }
  isHealthy(e) {
    return this.healthStatus.get(e) ?? !1;
  }
  getAllHealthStatuses() {
    const e = {};
    for (const [t, r] of this.healthStatus) e[t] = r;
    return e;
  }
  stopMonitoring(e) {
    const t = this.intervals.get(e);
    t && (clearInterval(t), this.intervals.delete(e)), this.healthChecks.delete(e), this.healthStatus.delete(e);
  }
  stopAllMonitoring() {
    for (const e of this.intervals.values()) clearInterval(e);
    this.intervals.clear(), this.healthChecks.clear(), this.healthStatus.clear();
  }
}, hr = new Ne(), dr = (e, t, r = () => null) => e?.getOrInsertComputed?.(t, () => r?.()), mr = (e, t, r = () => null) => e?.getOrInsertComputed?.(t, r), E = (e) => typeof e?.[Symbol.iterator] == "function", pr = (e) => [
  "symbol",
  "string",
  "number"
].indexOf(typeof e) >= 0, gr = (e) => e != null && (typeof e == "function" || typeof e == "object") && !(e instanceof WeakRef), Sr = (e, t = "id") => {
  const r = Array.from(e?.values?.()).map((s) => [s?.[t], s]), n = new Map(r);
  return Array.from(n?.values?.() || []);
}, We = (e, t, r = null) => {
  const n = r != null && (typeof e == "object" || typeof e == "function") ? e?.[r] ?? e : e;
  let s = [];
  t instanceof Set || t instanceof Map || Array.isArray(t) || E(t) ? s = (n instanceof Set || n instanceof WeakSet ? t?.values?.() : t?.entries?.()) || (Array.isArray(t) || E(t) ? t : []) : (typeof t == "object" || typeof t == "function") && (s = n instanceof Set || n instanceof WeakSet ? Object.values(t) : Object.entries(t));
  let i = [];
  Array.isArray(n) ? i = n.entries() : n instanceof Map || n instanceof WeakMap ? i = n?.entries?.() : n instanceof Set || n instanceof WeakSet ? i = n?.values?.() : (typeof n == "object" || typeof n == "function") && (i = Object.entries(n));
  const o = new Set(Array.from(s).map((c) => c?.[0])), a = new Set(Array.from(i).map((c) => c?.[0])), f = o?.difference?.(a);
  if (Array.isArray(n)) {
    const c = n.filter((h, A) => !f.has(A));
    n.splice(0, n.length), n.push(...c);
  } else if (n instanceof Map || n instanceof Set || n instanceof WeakMap || n instanceof WeakSet) for (const c of f) n.delete(c);
  else if (typeof n == "function" || typeof n == "object") for (const c of f) delete n[c];
  return n;
}, $e = (e, t, r = null, n = !0, s = "id") => {
  const i = r != null && (typeof e == "object" || typeof e == "function") ? e?.[r] ?? e : e;
  let o = null;
  if (n && We(i, t), t instanceof Set || t instanceof Map || Array.isArray(t) || E(t) ? o = (i instanceof Set || i instanceof WeakSet ? t?.values?.() : t?.entries?.()) || (Array.isArray(t) || E(t) ? t : []) : (typeof t == "object" || typeof t == "function") && (o = i instanceof Set || i instanceof WeakSet ? Object.values(t) : Object.entries(t)), i && o && (typeof o == "object" || typeof o == "function")) {
    if (i instanceof Map || i instanceof WeakMap) {
      for (const a of o) i.set(...a);
      return i;
    }
    if (i instanceof Set || i instanceof WeakSet) {
      for (const a of o) {
        const f = a?.[s] ? Array.from(i?.values?.() || []).find((c) => !F?.(c?.[s], a?.[s])) : null;
        f != null ? $e(f, a, null, n, s) : i.add(a);
      }
      return i;
    }
    if (typeof i == "object" || typeof i == "function") {
      if (Array.isArray(i) || E(i)) {
        let a = 0;
        for (const f of o) a < i.length ? i[a++] = f?.[1] : i?.push?.(f?.[1]);
        return i;
      }
      return Object.assign(i, Object.fromEntries([...o || []].filter((a) => typeof a != "symbol")));
    }
  }
  return r != null ? (Reflect.set(e, r, t), e) : typeof t == "object" || typeof t == "function" ? Object.assign(e, t) : t;
}, ze = (e, t) => Le.getOrInsert(e, /* @__PURE__ */ new WeakMap()).getOrInsert(t, t?.bind?.(e)), vr = (e, t) => (typeof t == "function" ? ze(e, t) : t) ?? t, V = (e, t, r, n) => {
  if (t == Symbol.iterator) return He(e, r, n);
  if (t == null || typeof t == "symbol" || typeof t == "object" || typeof t == "function") return;
  const s = (i, ...o) => {
    if (i != null) return r?.(i, ...o);
  };
  if (e instanceof Map || e instanceof WeakMap) {
    if (e.has(t)) return s?.(e.get(t), t, null, "@set");
  } else if (e instanceof Set || e instanceof WeakSet) {
    if (e.has(t)) return s?.(t, t, null, "@add");
  } else if (Array.isArray(e) && typeof t == "string" && [...t?.matchAll?.(/^\d+$/g)].length == 1 && Number.isInteger(typeof t == "string" ? parseInt(t) : t)) {
    const i = typeof t == "string" ? parseInt(t) : t;
    return s?.(e?.[i], i, null, "@add");
  } else if (typeof e == "function" || typeof e == "object") return s?.(e?.[t], t, null, "@set");
}, br = (e, t = {}) => (Object.entries(t)?.forEach?.(([r, n]) => {
  F(n, e[r]) && (e[r] = n);
}), e), He = (e, t, r) => {
  if (e == null) return;
  let n = [];
  if (e instanceof Set || e instanceof Map || typeof e?.keys == "function") return [...e?.keys?.() || n].forEach?.((s) => V(e, s, t, r));
  if (Array.isArray(e) || E(e)) return [...e].forEach?.((s, i) => V(e, i, t, r));
  if (typeof e == "object" || typeof e == "function") return [...Object.keys(e) || n].forEach?.((s) => V(e, s, t, r));
}, Mr = (e, t) => e == null && t == null ? !1 : e == null || t == null ? !0 : e instanceof Map || e instanceof WeakMap ? e.size != t.size || Array.from(e.entries()).some(([r, n]) => !t.has(r) || !F(n, t.get(r))) : e instanceof Set || e instanceof WeakSet ? e.size != t.size || Array.from(e.values()).some((r) => !t.has(r)) : Array.isArray(e) || Array.isArray(t) ? e.length != t.length || e.some((r, n) => !F(r, t[n])) : typeof e == "object" || typeof t == "object" ? JSON.stringify(e) != JSON.stringify(t) : e != t, F = (e, t) => e == null && t == null ? !1 : e == null || t == null ? !0 : typeof e == "boolean" && typeof t == "boolean" ? e != t : typeof e == "number" && typeof t == "number" ? !(e == t || Math.abs(e - t) < 1e-9) : typeof e == "string" && typeof t == "string" ? e != "" && t != "" && e != t || e !== t : typeof e != typeof t ? e !== t : e && t && e != t || e !== t, ue = /* @__PURE__ */ Symbol.for("object.boundCtx");
globalThis[ue] ??= /* @__PURE__ */ new WeakMap();
var Le = globalThis[ue], Pr = (e, t) => {
  const r = e == null || e < 0 || typeof e != "number" || e == Symbol.iterator || (t != null ? e >= (t?.length || 0) : !1);
  return t != null ? Array.isArray(t) && r : !1;
}, Ar = /* @__PURE__ */ new WeakMap(), wr = (e, t) => typeof e?.[t] == "function" ? e?.[t]?.bind?.(e) : e?.[t], N = (e, t, r) => {
  if (Array.isArray(e))
    return e.every(R) ? e.map(t) : e.map((n, s) => N(n, t, [e, s]));
  if (e instanceof Map) {
    const n = Array.from(e.entries());
    return n.map(([s, i]) => i).every(R) ? new Map(n.map(([s, i]) => [s, t(i, s, e)])) : new Map(n.map(([s, i]) => [s, N(i, t, [e, s])]));
  }
  if (e instanceof Set) {
    const n = Array.from(e.entries()), s = n.map(([i, o]) => o);
    return n.every(R) ? new Set(s.map(t)) : new Set(s.map((i) => N(i, t, [e, i])));
  }
  if (typeof e == "object" && e?.constructor == Object && Object.prototype.toString.call(e) == "[object Object]") {
    const n = Array.from(Object.entries(e));
    return n.map(([s, i]) => i).every(R) ? Object.fromEntries(n.map(([s, i]) => [s, t(i, s, e)])) : Object.fromEntries(n.map(([s, i]) => [s, N(i, t, [e, s])]));
  }
  return t(e, r?.[1] ?? "", r?.[0] ?? null);
}, Tr = (e, t, r) => {
  if (e?.[t] != null) {
    const n = e[t];
    return Array.isArray(r) ? n.add(...r) : typeof r == "function" && n.add(r), e;
  }
  return e[t] ??= Array.isArray(r) ? new Set(r) : typeof r == "function" ? /* @__PURE__ */ new Set([r]) : r, e;
}, ye = /* @__PURE__ */ Symbol.for("@resolved-promise"), he = /* @__PURE__ */ Symbol.for("@handled-promise");
globalThis[ye] ??= /* @__PURE__ */ new WeakMap();
globalThis[he] ??= /* @__PURE__ */ new WeakMap();
var v = globalThis[ye], te = globalThis[he], Fe = /* @__PURE__ */ Symbol.for("@extract"), G = (e) => e instanceof Promise || typeof e?.then == "function", m = (e, t) => G(e) ? v?.has?.(e) ? t(v?.get?.(e)) : Promise.try?.(async () => {
  const r = await e;
  return v?.set?.(e, r), r;
})?.then?.(t) : t(e), Ue = class {
  #e;
  #t;
  constructor(e, t) {
    this.#e = e, this.#t = t;
  }
  defineProperty(e, t, r) {
    return l(e) instanceof Promise ? Reflect.defineProperty(e, t, r) : m(l(e), (n) => Reflect.defineProperty(n, t, r));
  }
  deleteProperty(e, t) {
    return l(e) instanceof Promise ? Reflect.deleteProperty(e, t) : m(l(e), (r) => Reflect.deleteProperty(r, t));
  }
  getPrototypeOf(e) {
    return l(e) instanceof Promise ? Reflect.getPrototypeOf(e) : m(l(e), (t) => Reflect.getPrototypeOf(t));
  }
  setPrototypeOf(e, t) {
    return l(e) instanceof Promise ? Reflect.setPrototypeOf(e, t) : m(l(e), (r) => Reflect.setPrototypeOf(r, t));
  }
  isExtensible(e) {
    return l(e) instanceof Promise ? Reflect.isExtensible(e) : m(l(e), (t) => Reflect.isExtensible(t));
  }
  preventExtensions(e) {
    return l(e) instanceof Promise ? Reflect.ownKeys(e) : m(l(e), (t) => Reflect.preventExtensions(t));
  }
  ownKeys(e) {
    const t = l(e);
    return t instanceof Promise ? Object.keys(t) : m(t, (r) => (typeof r == "object" || typeof r == "function") && r != null ? Object.keys(r) : []) ?? [];
  }
  getOwnPropertyDescriptor(e, t) {
    return l(e) instanceof Promise ? Reflect.getOwnPropertyDescriptor(e, t) : m(l(e), (r) => Reflect.getOwnPropertyDescriptor(r, t));
  }
  construct(e, t, r) {
    return m(l(e), (n) => Reflect.construct(n, t, r));
  }
  has(e, t) {
    return l(e) instanceof Promise ? Reflect.has(e, t) : m(l(e), (r) => Reflect.has(r, t));
  }
  get(e, t, r) {
    if (e = l(e), t == "promise") return e;
    if (t == "resolve" && this.#e) return (...s) => {
      const i = this.#e?.(...s);
      return this.#e = null, i;
    };
    if (t == "reject" && this.#t) return (...s) => {
      const i = this.#t?.(...s);
      return this.#t = null, i;
    };
    if (t == "then" || t == "catch" || t == "finally") {
      if (e instanceof Promise) return e?.[t]?.bind?.(e);
      {
        const s = Promise.try(() => e);
        return s?.[t]?.bind?.(s);
      }
    }
    let n;
    return v?.has?.(e) && (n = v?.get?.(e))?.[t] != null ? n = v?.get?.(e)?.[t] : n = T(m(e, async (s) => {
      if (l(s) instanceof Promise) return Reflect.get(s, t, r);
      if (p(s)) return t == Symbol.toPrimitive || t == Symbol.toStringTag ? s : void 0;
      let i;
      try {
        i = Reflect.get(s, t, r);
      } catch {
        i = e?.[t];
      }
      return typeof i == "function" ? i?.bind?.(s) : i;
    })), t == Symbol.toStringTag ? p(n) ? String(n ?? "") || "" : n?.[Symbol.toStringTag]?.() || String(n ?? "") || "" : t == Symbol.toPrimitive ? (s) => {
      if (p(n)) return we(n, s);
    } : n;
  }
  set(e, t, r) {
    return m(l(e), (n) => Reflect.set(n, t, r));
  }
  apply(e, t, r) {
    if (this.#e) {
      const n = this.#e?.(...r);
      return this.#e = null, n;
    }
    return m(l(e, this.#e), (n) => {
      if (typeof n == "function")
        return l(n) instanceof Promise, Reflect.apply(n, t, r);
    });
  }
};
function T(e, t, r) {
  return e != null && typeof e?.resolved == "function" && e[Fe] != null && k(e) ? T(e.resolved(), t, r) : !G(e) && k(e) ? T(g(e), t, r) : G(e) ? v?.has?.(e) ? v?.get?.(e) : (te?.has?.(e) || e?.then?.((n) => v?.set?.(e, n)), te.getOrInsertComputed(e, () => new Proxy(Ce(e), new Ue(t, r)))) : e;
}
T.allKeyed = function(e, t, r) {
  return T(Promise.allKeyed(e), t, r);
};
T.allSettledKeyed = function(e, t, r) {
  return T(Promise.allSettledKeyed(e), t, r);
};
var K = /* @__PURE__ */ new WeakMap(), Be = class {
  _deref(e) {
    return e instanceof WeakRef || typeof e?.deref == "function" ? e?.deref?.() : e;
  }
  get(e, t, r) {
    const n = this._deref(e), s = n?.[t];
    return (t == "element" || t == "value") && n && (s == null || !(t in n)) ? n : t == "deref" ? () => this._deref(e) : typeof s == "function" ? (...i) => this._deref(e)?.[t]?.(...i) : s;
  }
  set(e, t, r, n) {
    const s = this._deref(e);
    return s ? Reflect.set(s, t, r) : !0;
  }
  has(e, t) {
    const r = this._deref(e);
    return r ? t in r : !1;
  }
  ownKeys(e) {
    const t = this._deref(e);
    return t ? Reflect.ownKeys(t) : [];
  }
  getOwnPropertyDescriptor(e, t) {
    const r = this._deref(e);
    if (r)
      return Object.getOwnPropertyDescriptor(r, t);
  }
  deleteProperty(e, t) {
    const r = this._deref(e);
    return r ? Reflect.deleteProperty(r, t) : !0;
  }
  defineProperty(e, t, r) {
    const n = this._deref(e);
    return n ? Reflect.defineProperty(n, t, r) : !0;
  }
  getPrototypeOf(e) {
    const t = this._deref(e);
    return t ? Object.getPrototypeOf(t) : null;
  }
  setPrototypeOf(e, t) {
    const r = this._deref(e);
    return r ? Reflect.setPrototypeOf(r, t) : !0;
  }
  isExtensible(e) {
    const t = this._deref(e);
    return t ? Reflect.isExtensible(t) : !1;
  }
  preventExtensions(e) {
    const t = this._deref(e);
    return t ? Reflect.preventExtensions(t) : !0;
  }
};
function Cr(e) {
  if (!(typeof e == "object" || typeof e == "function") || typeof e == "symbol") return e;
  const t = e instanceof WeakRef || typeof e?.deref == "function";
  if (e = t ? e?.deref?.() : e, e != null && K.has(e)) return K.get(e);
  const r = new Be(), n = new Proxy(t ? e : new WeakRef(e), r);
  return K.set(e, n), n;
}
var de = (e, t, r = 0) => {
  const n = [...t], s = [...e];
  return r % 2 && (s.reverse(), n.reverse()), [(r == 0 || r == 3 ? s[0] : n[0] - s[0]) || 0, (r == 0 || r == 1 ? s[1] : n[1] - s[1]) || 0];
}, kr = (e, t, r = 0) => {
  const n = [...t], s = [...e];
  r % 2 && n.reverse();
  const i = [(r == 0 || r == 3 ? s[0] : n[0] - s[0]) || 0, (r == 0 || r == 1 ? s[1] : n[1] - s[1]) || 0];
  return r % 2 && i.reverse(), i;
}, Er = (e, t = 0) => {
  const r = [...e];
  return t % 2 && r.reverse(), [(t == 0 || t == 3 ? r[0] : -r[0]) || 0, (t == 0 || t == 1 ? r[1] : -r[1]) || 0];
}, xr = (e, t = 0) => {
  const r = [...e], n = [(t == 0 || t == 3 ? r[0] : -r[0]) || 0, (t == 0 || t == 1 ? r[1] : -r[1]) || 0];
  return t % 2 && n.reverse(), n;
}, M = (e, t = [4, 8]) => {
  if (Array.isArray(e) && e.length >= 2) return [Math.max(1, Math.floor(Number(e[0]) || t[0])), Math.max(1, Math.floor(Number(e[1]) || t[1]))];
  if (e && typeof e == "object") {
    const r = e;
    return [Math.max(1, Math.floor(Number(r.columns) || t[0])), Math.max(1, Math.floor(Number(r.rows) || t[1]))];
  }
  return [t[0], t[1]];
}, Ve = (e, t) => {
  const [r, n] = M(t);
  return [Math.max(0, Math.min(r - 1, Math.floor(Number(e[0]) || 0))), Math.max(0, Math.min(n - 1, Math.floor(Number(e[1]) || 0)))];
}, Or = (e, t, r, n, s) => {
  const i = M(r), o = Math.max(1, t[0] || 1), a = Math.max(1, t[1] || 1), f = de(e, [o, a], n), c = {
    item: s?.redirect?.item ?? { id: "" },
    list: s?.redirect?.list ?? [],
    items: s?.redirect?.items ?? /* @__PURE__ */ new Map(),
    layout: i,
    size: [o, a]
  }, h = qe(f, c, n), A = (s?.mode ?? "floor") === "round" ? [Math.round(h[0]), Math.round(h[1])] : [Math.floor(h[0]), Math.floor(h[1])], C = je(A, c);
  return Ve(C, i);
}, Ke = (e) => e == null ? [] : Array.isArray(e) ? e : e instanceof Map ? Array.from(e.values()) : e instanceof Set || typeof e[Symbol.iterator] == "function" ? Array.from(e) : [], Rr = (e, t) => {
  const r = e.style.getPropertyValue(["--ox-c-span", "--ox-r-span"][t]), n = (parseFloat(r || "1") || 1) - 1;
  return Math.min(Math.max(n - 1, 0), 1);
}, je = (e, t) => {
  const r = M(t?.layout ?? [4, 8]), n = {
    ...t,
    layout: r
  }, s = Ke(n?.items), i = n?.item, o = (S) => s.filter((O) => !(O == i || i != null && O?.id == i.id)).some((O) => (O?.cell?.[0] || 0) == (S[0] || 0) && (O?.cell?.[1] || 0) == (S[1] || 0)), a = [...e];
  if (!o(a)) return [...a];
  const f = r[0] || 4, c = r[1] || 8, h = ([
    [a[0] + 1, a[1]],
    [a[0] - 1, a[1]],
    [a[0], a[1] + 1],
    [a[0], a[1] - 1]
  ].filter((S) => S[0] >= 0 && S[0] < f && S[1] >= 0 && S[1] < c) || []).find((S) => !o(S));
  if (h) return [...h];
  let A = 0, C = !0, d = [...a];
  for (; C && A++ < f * c; ) {
    if (!(C = o(d))) return [...d];
    d[0]++, d[0] >= f && (d[0] = 0, d[1]++, d[1] >= c && (d[1] = 0));
  }
  return [...a];
}, Dr = (e, t, r = 0) => {
  const n = [...t.size], s = [...e], i = M(t.layout ?? [4, 8]);
  return r % 2 && n.reverse(), [b(s[0], n[0] / i[0]), b(s[1], n[1] / i[1])];
}, qe = (e, t, r = 0) => {
  const n = [...t.size], s = [...e], i = M(t.layout ?? [4, 8]);
  r % 2 && n.reverse();
  const o = [i[0] / n[0], i[1] / n[1]];
  return [s[0] * o[0], s[1] * o[1]];
}, Ir = (e, t, r = 0) => {
  const n = [...e], s = [...t.size], i = M(t.layout ?? [4, 8]);
  r % 2 && s.reverse();
  const o = [s[0] / i[0], s[1] / i[1]];
  return [b(n[0], o[0]), b(n[1], o[1])];
}, _r = (e, t) => {
  const r = M(t.layout ?? [4, 8]);
  return [Math.min(Math.max(b(e[0]), 0), r[0] - 1), Math.min(Math.max(b(e[1]), 0), r[1] - 1)];
}, Nr = (e, t, r = 0) => {
  const n = [...e], s = [...t.size], i = M(t.layout ?? [4, 8]), o = de(n, s, r), a = r % 2 ? [s[1], s[0]] : [s[0], s[1]];
  return [Math.min(Math.max(b(o[0] / a[0] * i[0], 1), 0), i[0] - 1), Math.min(Math.max(b(o[1] / a[1] * i[1], 1), 0), i[1] - 1)];
}, P = (e) => {
  const t = String(e ?? "").trim();
  return t ? (t.startsWith("/") ? t : `/${t}`).replace(/\/+/g, "/") : "/";
}, J = (e) => {
  const t = P(e);
  return t === "/user" || t.startsWith("/user/");
}, X = (e) => {
  const t = P(e);
  return t === "/user" ? "/" : t.startsWith("/user/") ? t.slice(5) || "/" : t;
}, Wr = (e) => X(e).replace(/^\/+/, ""), $r = (e) => {
  const t = P(e);
  return J(t) ? t : t === "/" ? "/user/" : `/user${t}`;
}, zr = (e) => {
  const t = P(e), r = X(t);
  return J(t) ? Array.from(/* @__PURE__ */ new Set([r, t])) : [r];
}, me = (e) => {
  const t = P(e);
  return t === "/idb" || t.startsWith("/idb/");
}, Ge = (e) => {
  const t = P(e);
  return t === "/idb" ? "/" : t.startsWith("/idb/") ? t.slice(4) || "/" : t;
}, Ye = (e) => J(e) || me(e), Je = (e) => {
  const t = P(e);
  return me(t) ? Ge(t) : X(t);
}, Hr = (e) => {
  const t = P(e), r = Je(t);
  return Ye(t) ? Array.from(/* @__PURE__ */ new Set([r, t])) : [r];
}, Lr = "ssre:fs", Fr = "/ssre/fs", Ur = "/ssre/fs/ws", Br = () => {
  try {
    if (typeof crypto < "u" && typeof crypto.randomUUID == "function") return crypto.randomUUID();
  } catch {
  }
  return `fs_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}, Xe = (e) => !!e && typeof e == "object" && e.t === "fs" && typeof e.op == "string" && typeof e.id == "string", Ze = (e) => !!e && typeof e == "object" && e.t === "fs-result" && typeof e.id == "string", Vr = (e) => {
  let t = e;
  if (typeof e == "string") try {
    t = JSON.parse(e);
  } catch {
    return null;
  }
  return Xe(t) || Ze(t) ? t : null;
}, Kr = (e) => e ? (e = e?.replace?.(/_/g, " ") || e, e = e?.charAt?.(0)?.toUpperCase?.() + e?.slice?.(1) || e, e) : "", jr = (e, t, r = -1, n = null) => {
  e?.indexOf?.(t) >= 0 ? e.splice(e.indexOf(t), 1) : r >= 0 && r < e?.length && e.splice(r, 1);
}, qr = (e, t) => {
  e?.indexOf?.(t) >= 0 && e.splice(e.indexOf(t), 1);
}, Qe = (e, t) => {
  e?.indexOf?.(t) < 0 && e.push(t);
}, Gr = (e, t, r = -1) => {
  typeof r != "number" || r < 0 || r >= e?.length ? Qe(e, t) : typeof r == "number" && e?.indexOf?.(t) < 0 && e.splice(r, 0, t);
}, W = /* @__PURE__ */ new WeakMap(), $ = /* @__PURE__ */ new Map(), et = async (e) => {
  let t = null;
  try {
    t = await e;
  } catch (s) {
    t = null, console.warn(s);
  }
  if (t == null) return null;
  if (W.has(t) || t.type != "application/json") return W.get(t);
  const r = await t.text?.()?.catch?.(console.warn.bind(console)) || "{}";
  let n = {};
  try {
    n = JSON.parse(r);
  } catch {
    try {
      n = JSON.parse(r);
    } catch (i) {
      console.warn(i);
    }
  }
  return W.set(t, n), n;
}, Yr = async (e, t) => {
  let r = null;
  try {
    r = await t;
  } catch (s) {
    r = null, console.warn(s);
  }
  if (e == null) return null;
  if ($.has(e)) return $.get(e);
  const n = r != null ? await et(r) : $?.get(e);
  return e && $.set(e, n), n;
}, Jr = (e, t) => {
  const r = /* @__PURE__ */ new Map();
  e.forEach((s, i) => {
    s?.name && r.set(s.name, {
      item: s,
      index: i
    });
  });
  const n = /* @__PURE__ */ new Map();
  t.forEach((s) => {
    s?.name && n.set(s.name, s);
  });
  for (const [s, { index: i }] of r) {
    const o = n.get(s);
    o && (e[i] = o);
  }
  for (const [s, i] of n) r.has(s) || e.push(i);
  for (let s = e.length - 1; s >= 0; s--) {
    const i = e[s];
    i?.name && !n.has(i.name) && e.splice(s, 1);
  }
  return e.sort((s, i) => s?.name?.localeCompare?.(i?.name ?? "")), e;
}, tt = /\+?\d[\d\s().\-]{4,}\d/g, rt = /(доб\.?|доп\.?|ext\.?|extension)\s*[:#\-x]*\s*\d+.*/i, pe = {
  defaultTrunk: "8",
  countryCode: "7",
  cityCode: null,
  stripExtensions: !0,
  minLocal: 5,
  maxLocal: 7
}, I = (e, t = {}) => {
  if (e == null) return null;
  const r = {
    ...pe,
    ...t
  };
  let n = String(e).trim();
  if (!n) return null;
  r.stripExtensions && (n = n.replace(rt, ""));
  const s = /^\+/.test(n);
  let i = n.replace(/\D/g, "");
  if (!i) return null;
  if (s && i.startsWith(r.countryCode)) i = r.defaultTrunk + i.slice(r.countryCode.length);
  else if (i.length === 11 && i.startsWith(r.countryCode)) i = r.defaultTrunk + i.slice(1);
  else if (i.length === 10) i = r.defaultTrunk + i;
  else if (r.cityCode && i.length >= r.minLocal && i.length <= r.maxLocal) i = r.defaultTrunk + r.cityCode + i;
  else if (!(i.length === 11 && i.startsWith(r.defaultTrunk)))
    if (r.cityCode && i.length === r.cityCode.length + 7) i = r.defaultTrunk + i;
    else return null;
  return /^\d{11}$/.test(i) ? i : null;
}, re = (e) => {
  if (e == null) return [];
  const t = String(e), r = t.match(tt);
  return r?.length ? r : t.split(/[;,/|]+/).map((n) => n.trim()).filter(Boolean);
}, nt = (e, t = {}) => {
  const r = /* @__PURE__ */ new Set();
  if (Array.isArray(e)) for (const n of e) if (typeof n == "string") for (const s of re(n)) {
    const i = I(s, t);
    i && r.add(i);
  }
  else {
    const s = I(n, t);
    s && r.add(s);
  }
  else if (typeof e == "string") for (const n of re(e)) {
    const s = I(n, t);
    s && r.add(s);
  }
  else {
    const n = I(e, t);
    n && r.add(n);
  }
  return [...r];
}, st = (e, t) => Array.isArray(e) && typeof e[1] == "number" ? e[1] : e && typeof e == "object" && typeof e.index == "number" ? e.index : t, it = (e) => {
  if (Array.isArray(e)) return e[0];
  if (e && typeof e == "object") {
    if ("phones" in e) return e.phones;
    if ("phone" in e) return e.phone;
  }
  return e;
};
function Xr(e, t = {}) {
  const r = {
    ...pe,
    ...t
  }, n = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  e.forEach((a, f) => {
    const c = st(a, f), h = it(a), A = nt(h, r);
    s.has(c) || s.set(c, /* @__PURE__ */ new Set());
    const C = s.get(c);
    for (const d of A)
      C.add(d), n.has(d) || n.set(d, /* @__PURE__ */ new Set()), n.get(d).add(c);
  });
  const i = {};
  for (const [a, f] of n.entries()) f.size > 1 && (i[a] = [...f].sort((c, h) => c - h));
  const o = {};
  for (const [a, f] of s.entries()) {
    const c = [...f].filter((h) => i[h]);
    c.length && (o[a] = c.sort());
  }
  return {
    duplicatesByNumber: i,
    pairs: Object.entries(o).map(([a, f]) => [Number(a), f]).sort((a, f) => a[0] - f[0]),
    duplicatesByIndex: o,
    normalize: (a) => I(a, r)
  };
}
var ge = () => Intl.DateTimeFormat().resolvedOptions().timeZone;
function ot(e) {
  return e ? /^([01]\d|2[0-3]):([0-5]\d)$/.test(String(e).trim()) : !1;
}
function w(e) {
  if (!e) return /* @__PURE__ */ new Date();
  if (e instanceof Date) return new Date(e);
  if (typeof e == "object" && e?.timestamp) return w(e.timestamp);
  if (typeof e == "object" && e?.iso_date) return w(e.iso_date);
  if (typeof e == "object" && e?.date) return w(e.date);
  if (typeof e == "number") {
    if (e >= 1e12) return new Date(e);
    const t = Math.pow(10, 11 - (String(e | 0)?.length || 11)) | 0;
    return new Date(e * t);
  }
  if (typeof e == "string" && ot(e)) {
    const t = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(e.trim());
    if (!t) return /* @__PURE__ */ new Date();
    const [, r, n] = t, s = /* @__PURE__ */ new Date();
    return new Date(s.getFullYear(), s.getMonth(), s.getDate(), Number(r), Number(n), 0, 0);
  }
  return new Date(String(e));
}
function Zr(e) {
  return e ? typeof e == "number" ? e >= 1e12 ? e : e * (Math.pow(10, 11 - (String(e | 0)?.length || 11)) | 0) : e instanceof Date ? e.getTime() : w(e)?.getTime?.() ?? Date.now() : Date.now();
}
var Qr = (e) => {
  if (!e) return null;
  const t = new Date(Date.UTC(e.getFullYear(), e.getMonth(), e.getDate())), r = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - r);
  const n = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  return Math.ceil(((t.getTime() - n.getTime()) / 864e5 + 1) / 7);
}, at = (e) => e ? typeof e == "object" && (e.date || e.iso_date || e.timestamp) ? e : { iso_date: String(e) } : null, en = (e) => {
  const t = at(e);
  return t && w(t)?.toLocaleTimeString?.("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: !1,
    timeZone: ge()
  }) || "";
}, tn = (e) => w(e)?.toLocaleDateString?.("en-GB", {
  day: "numeric",
  month: "long",
  weekday: "long",
  year: "numeric",
  timeZone: ge()
}) || "", rn = (e) => {
  const t = new Date(e);
  return Number.isNaN(t.getTime()) ? "" : t.toLocaleString(void 0, {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  });
}, u = (e) => {
  if (e == null) return NaN;
  if (typeof e == "number" && Number.isFinite(e)) return e;
  const t = w(e);
  if (t && !Number.isNaN(t?.getTime())) return t?.getTime() ?? 0;
  const r = String(e).match(/^(\d{1,2})(?::(\d{2}))?(?::(\d{2}))?/);
  if (r) {
    const s = Number(r[1]) || 0, i = Number(r[2]) || 0, o = Number(r[3]) || 0;
    return ((s * 60 + i) * 60 + o) * 1e3;
  }
  const n = Number(e);
  return Number.isFinite(n) ? n : NaN;
}, nn = (e) => {
  const t = e instanceof Date || typeof e == "string" && e.match(/^\d{4}-\d{2}-\d{2}$/);
  let r = !1;
  try {
    r = u(e) > 0;
  } catch {
    r = !1;
  }
  return !!((t && r) ?? !1);
}, sn = (e, t, r) => e && t ? u(e) < u(r) && u(r) < u(t) : e ? u(e) < u(r) : t ? u(r) < u(t) : !1, on = (e, t, r, n = 7) => {
  let s = !0;
  if (e && (s &&= u(r) <= u(e)), t && (s &&= u(r) < u(t)), n) {
    const i = u(r) + n * 24 * 60 * 60 * 1e3;
    s &&= u(e) < u(i);
  }
  return s;
}, an = (e, t) => {
  const r = u(e) || 0, n = (Number.isFinite(r) ? r : 0) - (t || 0);
  return Math.round(n / 864e5);
};
function fn(e, t) {
  let r;
  return (...n) => {
    clearTimeout(r), r = setTimeout(() => e(...n), t);
  };
}
function cn(e, t) {
  let r = !1;
  return (...n) => {
    r || (e(...n), r = !0, setTimeout(() => r = !1, t));
  };
}
function ln(e) {
  return new Promise((t) => setTimeout(t, e));
}
function un(e = "") {
  return `${e}${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 9)}`;
}
function ne(e) {
  if (e === null || typeof e != "object") return e;
  if (e instanceof Date) return new Date(e.getTime());
  if (e instanceof Array) return e.map((t) => ne(t));
  if (e instanceof Object) {
    const t = {};
    for (const r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = ne(e[r]));
    return t;
  }
  return e;
}
function yn(e) {
  return e == null ? !0 : typeof e == "string" ? e.trim().length === 0 : Array.isArray(e) ? e.length === 0 : typeof e == "object" ? Object.keys(e).length === 0 : !1;
}
function hn() {
  return typeof window < "u" && typeof document < "u";
}
function dn() {
  return typeof self < "u" && typeof window > "u";
}
Se();
export {
  Lt as $avoidTrigger,
  oe as $fxy,
  Te as $getValue,
  Ct as $set,
  L as $triggerLock,
  ar as AsyncQueue,
  Ne as ChannelHealthMonitor,
  _e as ChannelRegistry,
  rt as EXT_CUT_RE,
  et as GET_OR_CACHE,
  Yr as GET_OR_CACHE_BY_NAME,
  Ee as INTEGER_REGEXP,
  Lr as MOUNTED_FS_EVENT,
  Fr as MOUNTED_FS_HTTP_PATH,
  Ur as MOUNTED_FS_WS_PATH,
  tt as PHONE_CANDIDATE_RE,
  Qe as PUSH_ONCE,
  T as Promised,
  qr as REMOVE_IF_HAS,
  jr as REMOVE_IF_HAS_SIMILAR,
  Gr as SPLICE_INTO_ONCE,
  Ot as UUIDv4,
  Cr as WRef,
  Pt as afterYield,
  sr as allKeyed,
  ir as allSettledKeyed,
  vr as bindCtx,
  Tr as bindEvent,
  ze as bindFx,
  Le as boundCtx,
  W as cachedPerFile,
  $ as cachedPerFileName,
  He as callByAllProp,
  V as callByProp,
  Rt as camelToKebab,
  Bt as canBeInteger,
  Wt as ceilNearest,
  pt as checkAllDiagnostics,
  mt as checkDiagnostics,
  sn as checkInTimeRange,
  on as checkRemainsTime,
  Et as clamp,
  _t as clampDimension,
  Ve as clampGridCellTuple,
  dt as clearDiagnosticEvents,
  Nr as clientSpaceInOrientCX,
  an as computeTimelineOrderInGeneral,
  lr as concurrentLimit,
  wr as contextify,
  qe as convertOrientPxToCX,
  yr as createChannelProxy,
  or as createDeferred,
  Br as createMountedFsId,
  de as cvt_cs_to_os,
  kr as cvt_os_to_cs,
  Er as cvt_rel_cs_to_os,
  xr as cvt_rel_os_to_cs,
  fn as debounce,
  ne as deepClone,
  N as deepOperateAndClone,
  nr as defaultByType,
  H as deref,
  ht as diagnosticEvents,
  ut as emitDiagnosticEvent,
  Xr as findDuplicatePhones,
  Ce as fixFx,
  _r as floorInCX,
  Ir as floorInOrientPx,
  Nt as floorNearest,
  tn as formatAsDate,
  en as formatAsTime,
  rn as formatDateTime,
  gt as formatDiagnostics,
  u as getComparableTimeValue,
  lt as getDiagnostics,
  Qr as getISOWeekNumber,
  st as getIndexForRow,
  dr as getOrInsert,
  mr as getOrInsertComputed,
  it as getPhonesFromRow,
  ke as getRandomValues,
  Rr as getSpan,
  ge as getTimeZone,
  Jt as getValue,
  hr as globalChannelHealthMonitor,
  ur as globalChannelRegistry,
  Ke as gridItemsAsArray,
  Kt as handleListeners,
  k as hasPendingPromises,
  q as hasProperty,
  Pe as hasScheduler,
  Ae as hasSchedulerYield,
  ae as hasValue,
  Ar as inProxy,
  Pr as isArrayInvalidKey,
  Vt as isArrayOrIterable,
  hn as isBrowser,
  R as isCanJustReturn,
  rr as isCanTransfer,
  nn as isDate,
  yn as isEmpty,
  wt as isHasPrimitives,
  me as isIdbScopePath,
  E as isIterable,
  pr as isKeyType,
  Xe as isMountedFsRequest,
  Ze as isMountedFsResponse,
  Oe as isNotComplexArray,
  F as isNotEqual,
  Yt as isObject,
  Mr as isObjectNotEqual,
  Tt as isObservable,
  p as isPrimitive,
  tr as isPromise,
  ot as isPureHHMM,
  fe as isRef,
  Ye as isStorageScopePath,
  er as isSymbol,
  Re as isTypedArray,
  J as isUserScopePath,
  zt as isVal,
  Ut as isValidNumber,
  gr as isValidObj,
  Gt as isValueRef,
  $t as isValueUnit,
  dn as isWorker,
  Dt as kebabToCamel,
  ct as listDiagnostics,
  Dr as makeOrientInset,
  Qt as makeTriggerLess,
  Jr as mergeByExists,
  Sr as mergeByKey,
  M as normalizeGridLayout,
  I as normalizeOne,
  nt as normalizePhones,
  Ht as normalizePrimitive,
  at as normalizeSchedule,
  $e as objectAssign,
  br as objectAssignNotEqual,
  yt as onDiagnosticEvent,
  Zr as parseAndGetCorrectTime,
  w as parseDateCorrectly,
  Vr as parseMountedFsMessage,
  Mt as postBackground,
  B as postTask,
  vt as postUserBlocking,
  bt as postUserVisible,
  Xt as potentiallyAsync,
  Zt as potentiallyAsyncMap,
  je as redirectCell,
  ft as registerDiagnostics,
  We as removeExtra,
  Kr as renderTabName,
  Or as resolveLocalPointToGridCell,
  g as resolved,
  cr as retry,
  b as roundNearest,
  St as scheduleTask,
  At as schedulerInfo,
  ln as sleep,
  re as splitCandidates,
  Hr as storagePathCandidates,
  Ge as stripIdbScopePrefix,
  Je as stripStorageScopePrefix,
  X as stripUserScopePrefix,
  Me as summarizeDiagnostics,
  cn as throttle,
  It as toFiniteNumber,
  qt as toRef,
  Wr as toUserRelativePath,
  $r as toUserScopePath,
  we as tryParseByHint,
  xe as tryStringAsInteger,
  Ft as tryStringAsNumber,
  un as uniqueId,
  jt as unref,
  l as unwrap,
  ce as unwrapArray,
  zr as userPathCandidates,
  kt as valueClamp,
  xt as withCtx,
  fr as withTimeout,
  ie as yieldToMain
};

//# sourceMappingURL=core.js.map