function ae() {
  const e = globalThis;
  if (e?.HTMLElement == null || typeof e?.HTMLElement == "function") return;
  const t = class {
  }, r = (n) => {
    typeof e[n] != "function" && (e[n] = t);
  };
  r("EventTarget"), r("Node"), r("Element"), r("HTMLElement"), r("SVGElement"), r("Text"), r("Comment"), r("DocumentFragment"), r("ShadowRoot"), r("HTMLDocument"), r("Document"), r("HTMLBodyElement"), r("HTMLHeadElement"), r("HTMLCanvasElement"), r("HTMLInputElement"), r("HTMLLinkElement"), r("HTMLStyleElement"), r("HTMLPreElement"), r("HTMLDivElement"), r("CSSStyleRule"), r("CSSLayerBlockRule");
}
var X = /* @__PURE__ */ Symbol.for("@fix"), qe = (e) => e?.some?.(m), Ge = (e) => Array.isArray(e) || e instanceof Set || e instanceof Map, m = (e) => typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint" || typeof e > "u" || e == null, le = (e, t) => m(e) ? t == "number" ? Number(e) || 0 : t == "string" ? String(e) || "" : t == "boolean" ? !!e : e : null, U = (e, t = "value") => (typeof e == "object" || typeof e == "function") && e != null && (t in e || e?.[t] != null), Y = (e) => U(e, "value"), ce = (e) => m(e) ? e : Y(e) ? e?.value : e, c = (e, t) => e?.[X] ?? e ?? t ?? t, W = (e) => e != null && (typeof e == "object" || typeof e == "function") && (e instanceof WeakRef || typeof e?.deref == "function") ? W(e?.deref?.()) : e, ue = (e) => {
  if (typeof e == "function" || e == null) return e;
  const t = function() {
  };
  return t[X] = e, t;
}, Je = (e, t, r) => (e = W(e), e != null && (typeof e == "object" || typeof e == "function") ? e[t] = ce(r = W(r)) : e), ye = (e) => crypto?.getRandomValues ? crypto?.getRandomValues?.(e) : (() => {
  const t = new Uint8Array(e.length);
  for (let r = 0; r < e.length; r++) t[r] = Math.floor(Math.random() * 256);
  return t;
})();
function Xe(e, t, r) {
  return Math.min(Math.max(e, t), r);
}
var Ye = (e, t, r) => Math.max(e, Math.min(t, r)), Ze = (e, t) => typeof t == "function" ? t?.bind?.(e) ?? t : t, Qe = () => crypto?.randomUUID ? crypto?.randomUUID?.() : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (e) => (+e ^ ye?.(/* @__PURE__ */ new Uint8Array(1))?.[0] & 15 >> +e / 4).toString(16)), et = (e) => e && e?.replace?.(/([a-z])([A-Z])/g, "$1-$2").toLowerCase(), tt = (e) => e && e?.replace?.(/-([a-z])/g, (t, r) => r.toUpperCase()), rt = (e, t = 0) => {
  const r = Number(e);
  return Number.isFinite(r) ? r : t;
}, nt = (e, t) => !Number.isFinite(t) || t <= 0 || !Number.isFinite(e) ? 0 : Math.min(Math.max(e, 0), t), b = (e, t = 1) => Math.round(e * t) / t, it = (e, t = 1) => Math.floor(e * t) / t, st = (e, t = 1) => Math.ceil(e * t) / t, ot = (e) => typeof CSSStyleValue < "u" && e instanceof CSSStyleValue, ft = (e) => e != null && (typeof e == "boolean" ? e !== !1 : !0) && typeof e != "object" && typeof e != "function", at = (e) => typeof e == "boolean" ? e ? "" : null : typeof e == "number" ? String(e) : e, H = /* @__PURE__ */ Symbol.for("@trigger-lock"), lt = (e, t, r = "value") => {
  U(e, r) && (e[H] = !0);
  let n;
  try {
    n = t?.();
  } finally {
    U(e, r) && delete e[H];
  }
  return n;
}, ct = (e) => {
  if (typeof e != "string") return null;
  const t = [...e?.matchAll?.(/^\d+(\.\d+)?$/g)];
  if (t?.length != 1) return null;
  const r = parseFloat(t[0][0]);
  return !Number.isNaN(r) && Number.isFinite(r) ? r : null;
}, he = /^\d+$/g, de = (e) => {
  if (typeof e != "string" || (e = e?.trim?.(), e == "" || e == null)) return null;
  const t = [...e?.matchAll?.(he)];
  if (t?.length != 1) return null;
  const r = parseInt(t[0][0]);
  return !Number.isNaN(r) && Number.isInteger(r) ? r : null;
}, ut = (e) => typeof e == "number" && !Number.isNaN(e), yt = (e) => typeof e == "string" ? de(e) != null : typeof e == "number" && Number.isInteger(e) && e >= 0, ht = (e) => Array.isArray(e) || e != null && typeof e == "object" && typeof e[Symbol.iterator] == "function", dt = (e, t, r) => {
  e = e instanceof WeakRef ? e.deref() : e;
  const n = [...Object.entries(r)].map?.(([i, s]) => e?.[t]?.call?.(e, i, s));
  return () => {
    n?.forEach?.((i) => i?.());
  };
}, Z = (e) => e instanceof WeakRef || typeof e?.deref == "function", mt = (e) => Z(e) ? W(e) : e, pt = (e) => e != null ? Z(e) ? e : typeof e == "function" || typeof e == "object" ? new WeakRef(e) : e : e, St = (e) => (typeof e == "object" || typeof e == "function") && (e?.value != null || e != null && "value" in e), gt = (e) => e != null && (typeof e == "object" || typeof e == "function"), bt = (e) => Y(e) ? e?.value : e, Pt = (e, t) => e instanceof Promise || typeof e?.then == "function" ? e?.then?.(t) : t?.(e), Mt = (e, t) => e instanceof Promise || typeof e?.then == "function" ? e?.then?.(t) : t?.(e), vt = function(e) {
  return (t) => {
    e[H] = !0;
    let r;
    try {
      r = t?.();
    } finally {
      e[H] = !1;
    }
    return r;
  };
}, Q = (e) => Array.isArray(e) ? e?.flatMap?.((t) => Array.isArray(t) ? Q(t) : t) : e, me = (e) => Q(e)?.every?.(R), R = (e) => m(e) || typeof SharedArrayBuffer == "function" && e instanceof SharedArrayBuffer || pe(e) || Array.isArray(e) && me(e), pe = (e) => ArrayBuffer.isView(e) && !(e instanceof DataView), At = (e) => typeof e == "symbol" || typeof e == "object" && Object.prototype.toString.call(e) == "[object Symbol]", Tt = (e) => e instanceof Promise || typeof e?.then == "function", wt = (e) => m(e) || typeof ArrayBuffer == "function" && e instanceof ArrayBuffer || typeof MessagePort == "function" && e instanceof MessagePort || typeof ReadableStream == "function" && e instanceof ReadableStream || typeof WritableStream == "function" && e instanceof WritableStream || typeof TransformStream == "function" && e instanceof TransformStream || typeof ImageBitmap == "function" && e instanceof ImageBitmap || typeof VideoFrame == "function" && e instanceof VideoFrame || typeof OffscreenCanvas == "function" && e instanceof OffscreenCanvas || typeof RTCDataChannel == "function" && e instanceof RTCDataChannel || typeof AudioData == "function" && e instanceof AudioData || typeof WebTransportReceiveStream == "function" && e instanceof WebTransportReceiveStream || typeof WebTransportSendStream == "function" && e instanceof WebTransportSendStream || typeof WebTransportReceiveStream == "function" && e instanceof WebTransportReceiveStream, xt = (e) => {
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
}, $ = /* @__PURE__ */ Symbol.for("@promise"), Se = /* @__PURE__ */ new Set([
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
]), O = (e) => e instanceof Promise || typeof e?.then == "function", j = (e) => Promise.resolve(e).then((t) => ({
  status: "fulfilled",
  value: t
}), (t) => ({
  status: "rejected",
  reason: t
})), ee = (e) => Reflect.ownKeys(e).filter((t) => {
  if (Se.has(t)) return !1;
  const r = Object.getOwnPropertyDescriptor(e, t);
  return r !== void 0 && r.enumerable;
}), x = (e, t) => {
  if (e == null || m(e)) return !1;
  if (O(e) || O(e?.[$])) return !0;
  if (typeof e != "object" && typeof e != "function") return !1;
  const r = t ?? /* @__PURE__ */ new WeakSet();
  return r.has(e) ? !1 : (r.add(e), Array.isArray(e) ? e.some((n) => x(n, r)) : e instanceof Map ? [...e.values()].some((n) => x(n, r)) : e instanceof Set ? [...e.values()].some((n) => x(n, r)) : ee(e).some((n) => x(e[n], r)));
};
function _(e, t, r) {
  if (e == null || m(e) || typeof e == "symbol" || O(e)) return e;
  const n = e?.[$];
  if (O(n)) return n;
  if (typeof e != "object" && typeof e != "function" || r.has(e)) return e;
  if (r.add(e), Array.isArray(e)) {
    const s = e.map((o) => _(o, t, r));
    return t == "settled" ? Promise.allSettled(s) : Promise.all(s);
  }
  if (e instanceof Set) {
    const s = [...e.values()].map((o) => _(o, t, r));
    return t == "settled" ? Promise.allSettled(s) : Promise.all(s);
  }
  const i = {};
  if (e instanceof Map) for (const [s, o] of e.entries()) i[s] = _(o, t, r);
  else for (const s of ee(e)) i[s] = _(e[s], t, r);
  return t == "settled" ? Promise.allSettledKeyed(i) : Promise.allKeyed(i);
}
function p(e, t = "all") {
  if (O(e)) return t == "settled" ? j(e) : Promise.resolve(e);
  const r = e?.[$];
  return O(r) ? t == "settled" ? j(r) : Promise.resolve(r) : Promise.resolve(_(e, t, /* @__PURE__ */ new WeakSet()));
}
p.all = (e) => p(e, "all");
p.allSettled = (e) => p(e, "settled");
p.allKeyed = (e) => Promise.allKeyed(e);
p.allSettledKeyed = (e) => Promise.allSettledKeyed(e);
p.try = (e, ...t) => Promise.try(e, ...t).then((r) => p(r, "all"));
var ge = (e) => e instanceof Promise || typeof e?.then == "function";
function Ct(e) {
  return Promise.allKeyed(e);
}
function Ot(e) {
  return Promise.allSettledKeyed(e);
}
function Et() {
  let e, t, r = !1, n = !1;
  return {
    promise: new Promise((i, s) => {
      e = (o) => {
        !r && !n && (r = !0, i(o));
      }, t = (o) => {
        !r && !n && (n = !0, s(o));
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
var Rt = class {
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
function _t(e, t, r = "Operation timed out") {
  const n = ge(e) ? e : p(e), i = new Promise((s, o) => {
    setTimeout(() => o(new Error(r)), t);
  });
  return Promise.race([n, i]);
}
async function It(e, t = 3, r = 1e3, n = 2) {
  let i;
  for (let s = 0; s <= t; s++) try {
    return await e();
  } catch (o) {
    if (i = o, s < t) {
      const f = r * Math.pow(n, s);
      await new Promise((a) => setTimeout(a, f));
    }
  }
  throw i;
}
async function Dt(e, t) {
  const r = [], n = [];
  for (let i = 0; i < e.length; i++) {
    const s = e[i], o = Promise.resolve().then(async () => {
      try {
        const f = await s();
        r[i] = f;
      } catch (f) {
        throw f;
      }
    });
    r[i] = void 0, n.push(o), n.length >= t && (await Promise.race(n), n.splice(n.findIndex((f) => f === o), 1));
  }
  return await Promise.all(n), r;
}
var be = class {
  channels = /* @__PURE__ */ new Map();
  listeners = /* @__PURE__ */ new Map();
  register(e, t) {
    this.channels.set(e, t);
    const r = this.listeners.get(e);
    if (r) for (const n of r) try {
      n(t);
    } catch (i) {
      console.error(`[ChannelRegistry] Listener error for ${e}:`, i);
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
      } catch (i) {
        console.error(`[ChannelRegistry] Unregister listener error for ${e}:`, i);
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
}, kt = new be();
function Nt(e, t) {
  const r = {};
  for (const n of t) r[n] = (...i) => e.request(n, i);
  return r;
}
var Pe = class {
  healthChecks = /* @__PURE__ */ new Map();
  intervals = /* @__PURE__ */ new Map();
  healthStatus = /* @__PURE__ */ new Map();
  registerHealthCheck(e, t, r = 3e4) {
    this.healthChecks.set(e, t);
    const n = this.intervals.get(e);
    n && clearInterval(n);
    const i = setInterval(async () => {
      try {
        const s = await t();
        this.healthStatus.set(e, s), s || console.warn(`[ChannelHealth] Channel '${e}' is unhealthy`);
      } catch (s) {
        console.error(`[ChannelHealth] Health check failed for '${e}':`, s), this.healthStatus.set(e, !1);
      }
    }, r);
    this.intervals.set(e, i), t().then((s) => {
      this.healthStatus.set(e, s);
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
}, Wt = new Pe(), Ht = (e, t, r = () => null) => e?.getOrInsertComputed?.(t, () => r?.()), zt = (e, t, r = () => null) => e?.getOrInsertComputed?.(t, r), C = (e) => typeof e?.[Symbol.iterator] == "function", Ft = (e) => [
  "symbol",
  "string",
  "number"
].indexOf(typeof e) >= 0, Lt = (e) => e != null && (typeof e == "function" || typeof e == "object") && !(e instanceof WeakRef), Ut = (e, t = "id") => {
  const r = Array.from(e?.values?.()).map((i) => [i?.[t], i]), n = new Map(r);
  return Array.from(n?.values?.() || []);
}, Me = (e, t, r = null) => {
  const n = r != null && (typeof e == "object" || typeof e == "function") ? e?.[r] ?? e : e;
  let i = [];
  t instanceof Set || t instanceof Map || Array.isArray(t) || C(t) ? i = (n instanceof Set || n instanceof WeakSet ? t?.values?.() : t?.entries?.()) || (Array.isArray(t) || C(t) ? t : []) : (typeof t == "object" || typeof t == "function") && (i = n instanceof Set || n instanceof WeakSet ? Object.values(t) : Object.entries(t));
  let s = [];
  Array.isArray(n) ? s = n.entries() : n instanceof Map || n instanceof WeakMap ? s = n?.entries?.() : n instanceof Set || n instanceof WeakSet ? s = n?.values?.() : (typeof n == "object" || typeof n == "function") && (s = Object.entries(n));
  const o = new Set(Array.from(i).map((l) => l?.[0])), f = new Set(Array.from(s).map((l) => l?.[0])), a = o?.difference?.(f);
  if (Array.isArray(n)) {
    const l = n.filter((y, v) => !a.has(v));
    n.splice(0, n.length), n.push(...l);
  } else if (n instanceof Map || n instanceof Set || n instanceof WeakMap || n instanceof WeakSet) for (const l of a) n.delete(l);
  else if (typeof n == "function" || typeof n == "object") for (const l of a) delete n[l];
  return n;
}, ve = (e, t, r = null, n = !0, i = "id") => {
  const s = r != null && (typeof e == "object" || typeof e == "function") ? e?.[r] ?? e : e;
  let o = null;
  if (n && Me(s, t), t instanceof Set || t instanceof Map || Array.isArray(t) || C(t) ? o = (s instanceof Set || s instanceof WeakSet ? t?.values?.() : t?.entries?.()) || (Array.isArray(t) || C(t) ? t : []) : (typeof t == "object" || typeof t == "function") && (o = s instanceof Set || s instanceof WeakSet ? Object.values(t) : Object.entries(t)), s && o && (typeof o == "object" || typeof o == "function")) {
    if (s instanceof Map || s instanceof WeakMap) {
      for (const f of o) s.set(...f);
      return s;
    }
    if (s instanceof Set || s instanceof WeakSet) {
      for (const f of o) {
        const a = f?.[i] ? Array.from(s?.values?.() || []).find((l) => !z?.(l?.[i], f?.[i])) : null;
        a != null ? ve(a, f, null, n, i) : s.add(f);
      }
      return s;
    }
    if (typeof s == "object" || typeof s == "function") {
      if (Array.isArray(s) || C(s)) {
        let f = 0;
        for (const a of o) f < s.length ? s[f++] = a?.[1] : s?.push?.(a?.[1]);
        return s;
      }
      return Object.assign(s, Object.fromEntries([...o || []].filter((f) => typeof f != "symbol")));
    }
  }
  return r != null ? (Reflect.set(e, r, t), e) : typeof t == "object" || typeof t == "function" ? Object.assign(e, t) : t;
}, Ae = (e, t) => we.getOrInsert(e, /* @__PURE__ */ new WeakMap()).getOrInsert(t, t?.bind?.(e)), Bt = (e, t) => (typeof t == "function" ? Ae(e, t) : t) ?? t, F = (e, t, r, n) => {
  if (t == Symbol.iterator) return Te(e, r, n);
  if (t == null || typeof t == "symbol" || typeof t == "object" || typeof t == "function") return;
  const i = (s, ...o) => {
    if (s != null) return r?.(s, ...o);
  };
  if (e instanceof Map || e instanceof WeakMap) {
    if (e.has(t)) return i?.(e.get(t), t, null, "@set");
  } else if (e instanceof Set || e instanceof WeakSet) {
    if (e.has(t)) return i?.(t, t, null, "@add");
  } else if (Array.isArray(e) && typeof t == "string" && [...t?.matchAll?.(/^\d+$/g)].length == 1 && Number.isInteger(typeof t == "string" ? parseInt(t) : t)) {
    const s = typeof t == "string" ? parseInt(t) : t;
    return i?.(e?.[s], s, null, "@add");
  } else if (typeof e == "function" || typeof e == "object") return i?.(e?.[t], t, null, "@set");
}, $t = (e, t = {}) => (Object.entries(t)?.forEach?.(([r, n]) => {
  z(n, e[r]) && (e[r] = n);
}), e), Te = (e, t, r) => {
  if (e == null) return;
  let n = [];
  if (e instanceof Set || e instanceof Map || typeof e?.keys == "function") return [...e?.keys?.() || n].forEach?.((i) => F(e, i, t, r));
  if (Array.isArray(e) || C(e)) return [...e].forEach?.((i, s) => F(e, s, t, r));
  if (typeof e == "object" || typeof e == "function") return [...Object.keys(e) || n].forEach?.((i) => F(e, i, t, r));
}, Kt = (e, t) => e == null && t == null ? !1 : e == null || t == null ? !0 : e instanceof Map || e instanceof WeakMap ? e.size != t.size || Array.from(e.entries()).some(([r, n]) => !t.has(r) || !z(n, t.get(r))) : e instanceof Set || e instanceof WeakSet ? e.size != t.size || Array.from(e.values()).some((r) => !t.has(r)) : Array.isArray(e) || Array.isArray(t) ? e.length != t.length || e.some((r, n) => !z(r, t[n])) : typeof e == "object" || typeof t == "object" ? JSON.stringify(e) != JSON.stringify(t) : e != t, z = (e, t) => e == null && t == null ? !1 : e == null || t == null ? !0 : typeof e == "boolean" && typeof t == "boolean" ? e != t : typeof e == "number" && typeof t == "number" ? !(e == t || Math.abs(e - t) < 1e-9) : typeof e == "string" && typeof t == "string" ? e != "" && t != "" && e != t || e !== t : typeof e != typeof t ? e !== t : e && t && e != t || e !== t, te = /* @__PURE__ */ Symbol.for("object.boundCtx");
globalThis[te] ??= /* @__PURE__ */ new WeakMap();
var we = globalThis[te], Vt = (e, t) => {
  const r = e == null || e < 0 || typeof e != "number" || e == Symbol.iterator || (t != null ? e >= (t?.length || 0) : !1);
  return t != null ? Array.isArray(t) && r : !1;
}, jt = /* @__PURE__ */ new WeakMap(), qt = (e, t) => typeof e?.[t] == "function" ? e?.[t]?.bind?.(e) : e?.[t], D = (e, t, r) => {
  if (Array.isArray(e))
    return e.every(R) ? e.map(t) : e.map((n, i) => D(n, t, [e, i]));
  if (e instanceof Map) {
    const n = Array.from(e.entries());
    return n.map(([i, s]) => s).every(R) ? new Map(n.map(([i, s]) => [i, t(s, i, e)])) : new Map(n.map(([i, s]) => [i, D(s, t, [e, i])]));
  }
  if (e instanceof Set) {
    const n = Array.from(e.entries()), i = n.map(([s, o]) => o);
    return n.every(R) ? new Set(i.map(t)) : new Set(i.map((s) => D(s, t, [e, s])));
  }
  if (typeof e == "object" && e?.constructor == Object && Object.prototype.toString.call(e) == "[object Object]") {
    const n = Array.from(Object.entries(e));
    return n.map(([i, s]) => s).every(R) ? Object.fromEntries(n.map(([i, s]) => [i, t(s, i, e)])) : Object.fromEntries(n.map(([i, s]) => [i, D(s, t, [e, i])]));
  }
  return t(e, r?.[1] ?? "", r?.[0] ?? null);
}, Gt = (e, t, r) => {
  if (e?.[t] != null) {
    const n = e[t];
    return Array.isArray(r) ? n.add(...r) : typeof r == "function" && n.add(r), e;
  }
  return e[t] ??= Array.isArray(r) ? new Set(r) : typeof r == "function" ? /* @__PURE__ */ new Set([r]) : r, e;
}, re = /* @__PURE__ */ Symbol.for("@resolved-promise"), ne = /* @__PURE__ */ Symbol.for("@handled-promise");
globalThis[re] ??= /* @__PURE__ */ new WeakMap();
globalThis[ne] ??= /* @__PURE__ */ new WeakMap();
var g = globalThis[re], q = globalThis[ne], xe = /* @__PURE__ */ Symbol.for("@extract"), B = (e) => e instanceof Promise || typeof e?.then == "function", d = (e, t) => B(e) ? g?.has?.(e) ? t(g?.get?.(e)) : Promise.try?.(async () => {
  const r = await e;
  return g?.set?.(e, r), r;
})?.then?.(t) : t(e), Ce = class {
  #e;
  #t;
  constructor(e, t) {
    this.#e = e, this.#t = t;
  }
  defineProperty(e, t, r) {
    return c(e) instanceof Promise ? Reflect.defineProperty(e, t, r) : d(c(e), (n) => Reflect.defineProperty(n, t, r));
  }
  deleteProperty(e, t) {
    return c(e) instanceof Promise ? Reflect.deleteProperty(e, t) : d(c(e), (r) => Reflect.deleteProperty(r, t));
  }
  getPrototypeOf(e) {
    return c(e) instanceof Promise ? Reflect.getPrototypeOf(e) : d(c(e), (t) => Reflect.getPrototypeOf(t));
  }
  setPrototypeOf(e, t) {
    return c(e) instanceof Promise ? Reflect.setPrototypeOf(e, t) : d(c(e), (r) => Reflect.setPrototypeOf(r, t));
  }
  isExtensible(e) {
    return c(e) instanceof Promise ? Reflect.isExtensible(e) : d(c(e), (t) => Reflect.isExtensible(t));
  }
  preventExtensions(e) {
    return c(e) instanceof Promise ? Reflect.ownKeys(e) : d(c(e), (t) => Reflect.preventExtensions(t));
  }
  ownKeys(e) {
    const t = c(e);
    return t instanceof Promise ? Object.keys(t) : d(t, (r) => (typeof r == "object" || typeof r == "function") && r != null ? Object.keys(r) : []) ?? [];
  }
  getOwnPropertyDescriptor(e, t) {
    return c(e) instanceof Promise ? Reflect.getOwnPropertyDescriptor(e, t) : d(c(e), (r) => Reflect.getOwnPropertyDescriptor(r, t));
  }
  construct(e, t, r) {
    return d(c(e), (n) => Reflect.construct(n, t, r));
  }
  has(e, t) {
    return c(e) instanceof Promise ? Reflect.has(e, t) : d(c(e), (r) => Reflect.has(r, t));
  }
  get(e, t, r) {
    if (e = c(e), t == "promise") return e;
    if (t == "resolve" && this.#e) return (...i) => {
      const s = this.#e?.(...i);
      return this.#e = null, s;
    };
    if (t == "reject" && this.#t) return (...i) => {
      const s = this.#t?.(...i);
      return this.#t = null, s;
    };
    if (t == "then" || t == "catch" || t == "finally") {
      if (e instanceof Promise) return e?.[t]?.bind?.(e);
      {
        const i = Promise.try(() => e);
        return i?.[t]?.bind?.(i);
      }
    }
    let n;
    return g?.has?.(e) && (n = g?.get?.(e))?.[t] != null ? n = g?.get?.(e)?.[t] : n = T(d(e, async (i) => {
      if (c(i) instanceof Promise) return Reflect.get(i, t, r);
      if (m(i)) return t == Symbol.toPrimitive || t == Symbol.toStringTag ? i : void 0;
      let s;
      try {
        s = Reflect.get(i, t, r);
      } catch {
        s = e?.[t];
      }
      return typeof s == "function" ? s?.bind?.(i) : s;
    })), t == Symbol.toStringTag ? m(n) ? String(n ?? "") || "" : n?.[Symbol.toStringTag]?.() || String(n ?? "") || "" : t == Symbol.toPrimitive ? (i) => {
      if (m(n)) return le(n, i);
    } : n;
  }
  set(e, t, r) {
    return d(c(e), (n) => Reflect.set(n, t, r));
  }
  apply(e, t, r) {
    if (this.#e) {
      const n = this.#e?.(...r);
      return this.#e = null, n;
    }
    return d(c(e, this.#e), (n) => {
      if (typeof n == "function")
        return c(n) instanceof Promise, Reflect.apply(n, t, r);
    });
  }
};
function T(e, t, r) {
  return e != null && typeof e?.resolved == "function" && e[xe] != null && x(e) ? T(e.resolved(), t, r) : !B(e) && x(e) ? T(p(e), t, r) : B(e) ? g?.has?.(e) ? g?.get?.(e) : (q?.has?.(e) || e?.then?.((n) => g?.set?.(e, n)), q.getOrInsertComputed(e, () => new Proxy(ue(e), new Ce(t, r)))) : e;
}
T.allKeyed = function(e, t, r) {
  return T(Promise.allKeyed(e), t, r);
};
T.allSettledKeyed = function(e, t, r) {
  return T(Promise.allSettledKeyed(e), t, r);
};
var L = /* @__PURE__ */ new WeakMap(), Oe = class {
  _deref(e) {
    return e instanceof WeakRef || typeof e?.deref == "function" ? e?.deref?.() : e;
  }
  get(e, t, r) {
    const n = this._deref(e), i = n?.[t];
    return (t == "element" || t == "value") && n && (i == null || !(t in n)) ? n : t == "deref" ? () => this._deref(e) : typeof i == "function" ? (...s) => this._deref(e)?.[t]?.(...s) : i;
  }
  set(e, t, r, n) {
    const i = this._deref(e);
    return i ? Reflect.set(i, t, r) : !0;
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
function Jt(e) {
  if (!(typeof e == "object" || typeof e == "function") || typeof e == "symbol") return e;
  const t = e instanceof WeakRef || typeof e?.deref == "function";
  if (e = t ? e?.deref?.() : e, e != null && L.has(e)) return L.get(e);
  const r = new Oe(), n = new Proxy(t ? e : new WeakRef(e), r);
  return L.set(e, n), n;
}
var ie = (e, t, r = 0) => {
  const n = [...t], i = [...e];
  return r % 2 && (i.reverse(), n.reverse()), [(r == 0 || r == 3 ? i[0] : n[0] - i[0]) || 0, (r == 0 || r == 1 ? i[1] : n[1] - i[1]) || 0];
}, Xt = (e, t, r = 0) => {
  const n = [...t], i = [...e];
  r % 2 && n.reverse();
  const s = [(r == 0 || r == 3 ? i[0] : n[0] - i[0]) || 0, (r == 0 || r == 1 ? i[1] : n[1] - i[1]) || 0];
  return r % 2 && s.reverse(), s;
}, Yt = (e, t = 0) => {
  const r = [...e];
  return t % 2 && r.reverse(), [(t == 0 || t == 3 ? r[0] : -r[0]) || 0, (t == 0 || t == 1 ? r[1] : -r[1]) || 0];
}, Zt = (e, t = 0) => {
  const r = [...e], n = [(t == 0 || t == 3 ? r[0] : -r[0]) || 0, (t == 0 || t == 1 ? r[1] : -r[1]) || 0];
  return t % 2 && n.reverse(), n;
}, P = (e, t = [4, 8]) => {
  if (Array.isArray(e) && e.length >= 2) return [Math.max(1, Math.floor(Number(e[0]) || t[0])), Math.max(1, Math.floor(Number(e[1]) || t[1]))];
  if (e && typeof e == "object") {
    const r = e;
    return [Math.max(1, Math.floor(Number(r.columns) || t[0])), Math.max(1, Math.floor(Number(r.rows) || t[1]))];
  }
  return [t[0], t[1]];
}, Ee = (e, t) => {
  const [r, n] = P(t);
  return [Math.max(0, Math.min(r - 1, Math.floor(Number(e[0]) || 0))), Math.max(0, Math.min(n - 1, Math.floor(Number(e[1]) || 0)))];
}, Qt = (e, t, r, n, i) => {
  const s = P(r), o = Math.max(1, t[0] || 1), f = Math.max(1, t[1] || 1), a = ie(e, [o, f], n), l = {
    item: i?.redirect?.item ?? { id: "" },
    list: i?.redirect?.list ?? [],
    items: i?.redirect?.items ?? /* @__PURE__ */ new Map(),
    layout: s,
    size: [o, f]
  }, y = Ie(a, l, n), v = (i?.mode ?? "floor") === "round" ? [Math.round(y[0]), Math.round(y[1])] : [Math.floor(y[0]), Math.floor(y[1])], w = _e(v, l);
  return Ee(w, s);
}, Re = (e) => e == null ? [] : Array.isArray(e) ? e : e instanceof Map ? Array.from(e.values()) : e instanceof Set || typeof e[Symbol.iterator] == "function" ? Array.from(e) : [], er = (e, t) => {
  const r = e.style.getPropertyValue(["--ox-c-span", "--ox-r-span"][t]), n = (parseFloat(r || "1") || 1) - 1;
  return Math.min(Math.max(n - 1, 0), 1);
}, _e = (e, t) => {
  const r = P(t?.layout ?? [4, 8]), n = {
    ...t,
    layout: r
  }, i = Re(n?.items), s = n?.item, o = (S) => i.filter((E) => !(E == s || s != null && E?.id == s.id)).some((E) => (E?.cell?.[0] || 0) == (S[0] || 0) && (E?.cell?.[1] || 0) == (S[1] || 0)), f = [...e];
  if (!o(f)) return [...f];
  const a = r[0] || 4, l = r[1] || 8, y = ([
    [f[0] + 1, f[1]],
    [f[0] - 1, f[1]],
    [f[0], f[1] + 1],
    [f[0], f[1] - 1]
  ].filter((S) => S[0] >= 0 && S[0] < a && S[1] >= 0 && S[1] < l) || []).find((S) => !o(S));
  if (y) return [...y];
  let v = 0, w = !0, h = [...f];
  for (; w && v++ < a * l; ) {
    if (!(w = o(h))) return [...h];
    h[0]++, h[0] >= a && (h[0] = 0, h[1]++, h[1] >= l && (h[1] = 0));
  }
  return [...f];
}, tr = (e, t, r = 0) => {
  const n = [...t.size], i = [...e], s = P(t.layout ?? [4, 8]);
  return r % 2 && n.reverse(), [b(i[0], n[0] / s[0]), b(i[1], n[1] / s[1])];
}, Ie = (e, t, r = 0) => {
  const n = [...t.size], i = [...e], s = P(t.layout ?? [4, 8]);
  r % 2 && n.reverse();
  const o = [s[0] / n[0], s[1] / n[1]];
  return [i[0] * o[0], i[1] * o[1]];
}, rr = (e, t, r = 0) => {
  const n = [...e], i = [...t.size], s = P(t.layout ?? [4, 8]);
  r % 2 && i.reverse();
  const o = [i[0] / s[0], i[1] / s[1]];
  return [b(n[0], o[0]), b(n[1], o[1])];
}, nr = (e, t) => {
  const r = P(t.layout ?? [4, 8]);
  return [Math.min(Math.max(b(e[0]), 0), r[0] - 1), Math.min(Math.max(b(e[1]), 0), r[1] - 1)];
}, ir = (e, t, r = 0) => {
  const n = [...e], i = [...t.size], s = P(t.layout ?? [4, 8]), o = ie(n, i, r), f = r % 2 ? [i[1], i[0]] : [i[0], i[1]];
  return [Math.min(Math.max(b(o[0] / f[0] * s[0], 1), 0), s[0] - 1), Math.min(Math.max(b(o[1] / f[1] * s[1], 1), 0), s[1] - 1)];
}, M = (e) => {
  const t = String(e ?? "").trim();
  return t ? (t.startsWith("/") ? t : `/${t}`).replace(/\/+/g, "/") : "/";
}, K = (e) => {
  const t = M(e);
  return t === "/user" || t.startsWith("/user/");
}, V = (e) => {
  const t = M(e);
  return t === "/user" ? "/" : t.startsWith("/user/") ? t.slice(5) || "/" : t;
}, sr = (e) => V(e).replace(/^\/+/, ""), or = (e) => {
  const t = M(e);
  return K(t) ? t : t === "/" ? "/user/" : `/user${t}`;
}, fr = (e) => {
  const t = M(e), r = V(t);
  return K(t) ? Array.from(/* @__PURE__ */ new Set([r, t])) : [r];
}, se = (e) => {
  const t = M(e);
  return t === "/idb" || t.startsWith("/idb/");
}, De = (e) => {
  const t = M(e);
  return t === "/idb" ? "/" : t.startsWith("/idb/") ? t.slice(4) || "/" : t;
}, ke = (e) => K(e) || se(e), Ne = (e) => {
  const t = M(e);
  return se(t) ? De(t) : V(t);
}, ar = (e) => {
  const t = M(e), r = Ne(t);
  return ke(t) ? Array.from(/* @__PURE__ */ new Set([r, t])) : [r];
}, lr = "ssre:fs", cr = "/ssre/fs", ur = "/ssre/fs/ws", yr = () => {
  try {
    if (typeof crypto < "u" && typeof crypto.randomUUID == "function") return crypto.randomUUID();
  } catch {
  }
  return `fs_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}, We = (e) => !!e && typeof e == "object" && e.t === "fs" && typeof e.op == "string" && typeof e.id == "string", He = (e) => !!e && typeof e == "object" && e.t === "fs-result" && typeof e.id == "string", hr = (e) => {
  let t = e;
  if (typeof e == "string") try {
    t = JSON.parse(e);
  } catch {
    return null;
  }
  return We(t) || He(t) ? t : null;
}, dr = (e) => e ? (e = e?.replace?.(/_/g, " ") || e, e = e?.charAt?.(0)?.toUpperCase?.() + e?.slice?.(1) || e, e) : "", mr = (e, t, r = -1, n = null) => {
  e?.indexOf?.(t) >= 0 ? e.splice(e.indexOf(t), 1) : r >= 0 && r < e?.length && e.splice(r, 1);
}, pr = (e, t) => {
  e?.indexOf?.(t) >= 0 && e.splice(e.indexOf(t), 1);
}, ze = (e, t) => {
  e?.indexOf?.(t) < 0 && e.push(t);
}, Sr = (e, t, r = -1) => {
  typeof r != "number" || r < 0 || r >= e?.length ? ze(e, t) : typeof r == "number" && e?.indexOf?.(t) < 0 && e.splice(r, 0, t);
}, k = /* @__PURE__ */ new WeakMap(), N = /* @__PURE__ */ new Map(), Fe = async (e) => {
  let t = null;
  try {
    t = await e;
  } catch (i) {
    t = null, console.warn(i);
  }
  if (t == null) return null;
  if (k.has(t) || t.type != "application/json") return k.get(t);
  const r = await t.text?.()?.catch?.(console.warn.bind(console)) || "{}";
  let n = {};
  try {
    n = JSON.parse(r);
  } catch {
    try {
      n = JSON.parse(r);
    } catch (s) {
      console.warn(s);
    }
  }
  return k.set(t, n), n;
}, gr = async (e, t) => {
  let r = null;
  try {
    r = await t;
  } catch (i) {
    r = null, console.warn(i);
  }
  if (e == null) return null;
  if (N.has(e)) return N.get(e);
  const n = r != null ? await Fe(r) : N?.get(e);
  return e && N.set(e, n), n;
}, br = (e, t) => {
  const r = /* @__PURE__ */ new Map();
  e.forEach((i, s) => {
    i?.name && r.set(i.name, {
      item: i,
      index: s
    });
  });
  const n = /* @__PURE__ */ new Map();
  t.forEach((i) => {
    i?.name && n.set(i.name, i);
  });
  for (const [i, { index: s }] of r) {
    const o = n.get(i);
    o && (e[s] = o);
  }
  for (const [i, s] of n) r.has(i) || e.push(s);
  for (let i = e.length - 1; i >= 0; i--) {
    const s = e[i];
    s?.name && !n.has(s.name) && e.splice(i, 1);
  }
  return e.sort((i, s) => i?.name?.localeCompare?.(s?.name ?? "")), e;
}, Le = /\+?\d[\d\s().\-]{4,}\d/g, Ue = /(доб\.?|доп\.?|ext\.?|extension)\s*[:#\-x]*\s*\d+.*/i, oe = {
  defaultTrunk: "8",
  countryCode: "7",
  cityCode: null,
  stripExtensions: !0,
  minLocal: 5,
  maxLocal: 7
}, I = (e, t = {}) => {
  if (e == null) return null;
  const r = {
    ...oe,
    ...t
  };
  let n = String(e).trim();
  if (!n) return null;
  r.stripExtensions && (n = n.replace(Ue, ""));
  const i = /^\+/.test(n);
  let s = n.replace(/\D/g, "");
  if (!s) return null;
  if (i && s.startsWith(r.countryCode)) s = r.defaultTrunk + s.slice(r.countryCode.length);
  else if (s.length === 11 && s.startsWith(r.countryCode)) s = r.defaultTrunk + s.slice(1);
  else if (s.length === 10) s = r.defaultTrunk + s;
  else if (r.cityCode && s.length >= r.minLocal && s.length <= r.maxLocal) s = r.defaultTrunk + r.cityCode + s;
  else if (!(s.length === 11 && s.startsWith(r.defaultTrunk)))
    if (r.cityCode && s.length === r.cityCode.length + 7) s = r.defaultTrunk + s;
    else return null;
  return /^\d{11}$/.test(s) ? s : null;
}, G = (e) => {
  if (e == null) return [];
  const t = String(e), r = t.match(Le);
  return r?.length ? r : t.split(/[;,/|]+/).map((n) => n.trim()).filter(Boolean);
}, Be = (e, t = {}) => {
  const r = /* @__PURE__ */ new Set();
  if (Array.isArray(e)) for (const n of e) if (typeof n == "string") for (const i of G(n)) {
    const s = I(i, t);
    s && r.add(s);
  }
  else {
    const i = I(n, t);
    i && r.add(i);
  }
  else if (typeof e == "string") for (const n of G(e)) {
    const i = I(n, t);
    i && r.add(i);
  }
  else {
    const n = I(e, t);
    n && r.add(n);
  }
  return [...r];
}, $e = (e, t) => Array.isArray(e) && typeof e[1] == "number" ? e[1] : e && typeof e == "object" && typeof e.index == "number" ? e.index : t, Ke = (e) => {
  if (Array.isArray(e)) return e[0];
  if (e && typeof e == "object") {
    if ("phones" in e) return e.phones;
    if ("phone" in e) return e.phone;
  }
  return e;
};
function Pr(e, t = {}) {
  const r = {
    ...oe,
    ...t
  }, n = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
  e.forEach((f, a) => {
    const l = $e(f, a), y = Ke(f), v = Be(y, r);
    i.has(l) || i.set(l, /* @__PURE__ */ new Set());
    const w = i.get(l);
    for (const h of v)
      w.add(h), n.has(h) || n.set(h, /* @__PURE__ */ new Set()), n.get(h).add(l);
  });
  const s = {};
  for (const [f, a] of n.entries()) a.size > 1 && (s[f] = [...a].sort((l, y) => l - y));
  const o = {};
  for (const [f, a] of i.entries()) {
    const l = [...a].filter((y) => s[y]);
    l.length && (o[f] = l.sort());
  }
  return {
    duplicatesByNumber: s,
    pairs: Object.entries(o).map(([f, a]) => [Number(f), a]).sort((f, a) => f[0] - a[0]),
    duplicatesByIndex: o,
    normalize: (f) => I(f, r)
  };
}
var fe = () => Intl.DateTimeFormat().resolvedOptions().timeZone;
function Ve(e) {
  return e ? /^([01]\d|2[0-3]):([0-5]\d)$/.test(String(e).trim()) : !1;
}
function A(e) {
  if (!e) return /* @__PURE__ */ new Date();
  if (e instanceof Date) return new Date(e);
  if (typeof e == "object" && e?.timestamp) return A(e.timestamp);
  if (typeof e == "object" && e?.iso_date) return A(e.iso_date);
  if (typeof e == "object" && e?.date) return A(e.date);
  if (typeof e == "number") {
    if (e >= 1e12) return new Date(e);
    const t = Math.pow(10, 11 - (String(e | 0)?.length || 11)) | 0;
    return new Date(e * t);
  }
  if (typeof e == "string" && Ve(e)) {
    const t = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(e.trim());
    if (!t) return /* @__PURE__ */ new Date();
    const [, r, n] = t, i = /* @__PURE__ */ new Date();
    return new Date(i.getFullYear(), i.getMonth(), i.getDate(), Number(r), Number(n), 0, 0);
  }
  return new Date(String(e));
}
function Mr(e) {
  return e ? typeof e == "number" ? e >= 1e12 ? e : e * (Math.pow(10, 11 - (String(e | 0)?.length || 11)) | 0) : e instanceof Date ? e.getTime() : A(e)?.getTime?.() ?? Date.now() : Date.now();
}
var vr = (e) => {
  if (!e) return null;
  const t = new Date(Date.UTC(e.getFullYear(), e.getMonth(), e.getDate())), r = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - r);
  const n = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  return Math.ceil(((t.getTime() - n.getTime()) / 864e5 + 1) / 7);
}, je = (e) => e ? typeof e == "object" && (e.date || e.iso_date || e.timestamp) ? e : { iso_date: String(e) } : null, Ar = (e) => {
  const t = je(e);
  return t && A(t)?.toLocaleTimeString?.("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: !1,
    timeZone: fe()
  }) || "";
}, Tr = (e) => A(e)?.toLocaleDateString?.("en-GB", {
  day: "numeric",
  month: "long",
  weekday: "long",
  year: "numeric",
  timeZone: fe()
}) || "", wr = (e) => {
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
  const t = A(e);
  if (t && !Number.isNaN(t?.getTime())) return t?.getTime() ?? 0;
  const r = String(e).match(/^(\d{1,2})(?::(\d{2}))?(?::(\d{2}))?/);
  if (r) {
    const i = Number(r[1]) || 0, s = Number(r[2]) || 0, o = Number(r[3]) || 0;
    return ((i * 60 + s) * 60 + o) * 1e3;
  }
  const n = Number(e);
  return Number.isFinite(n) ? n : NaN;
}, xr = (e) => {
  const t = e instanceof Date || typeof e == "string" && e.match(/^\d{4}-\d{2}-\d{2}$/);
  let r = !1;
  try {
    r = u(e) > 0;
  } catch {
    r = !1;
  }
  return !!((t && r) ?? !1);
}, Cr = (e, t, r) => e && t ? u(e) < u(r) && u(r) < u(t) : e ? u(e) < u(r) : t ? u(r) < u(t) : !1, Or = (e, t, r, n = 7) => {
  let i = !0;
  if (e && (i &&= u(r) <= u(e)), t && (i &&= u(r) < u(t)), n) {
    const s = u(r) + n * 24 * 60 * 60 * 1e3;
    i &&= u(e) < u(s);
  }
  return i;
}, Er = (e, t) => {
  const r = u(e) || 0, n = (Number.isFinite(r) ? r : 0) - (t || 0);
  return Math.round(n / 864e5);
};
function Rr(e, t) {
  let r;
  return (...n) => {
    clearTimeout(r), r = setTimeout(() => e(...n), t);
  };
}
function _r(e, t) {
  let r = !1;
  return (...n) => {
    r || (e(...n), r = !0, setTimeout(() => r = !1, t));
  };
}
function Ir(e) {
  return new Promise((t) => setTimeout(t, e));
}
function Dr(e = "") {
  return `${e}${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 9)}`;
}
function J(e) {
  if (e === null || typeof e != "object") return e;
  if (e instanceof Date) return new Date(e.getTime());
  if (e instanceof Array) return e.map((t) => J(t));
  if (e instanceof Object) {
    const t = {};
    for (const r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = J(e[r]));
    return t;
  }
  return e;
}
function kr(e) {
  return e == null ? !0 : typeof e == "string" ? e.trim().length === 0 : Array.isArray(e) ? e.length === 0 : typeof e == "object" ? Object.keys(e).length === 0 : !1;
}
function Nr() {
  return typeof window < "u" && typeof document < "u";
}
function Wr() {
  return typeof self < "u" && typeof window > "u";
}
ae();
export {
  lt as $avoidTrigger,
  X as $fxy,
  ce as $getValue,
  Je as $set,
  H as $triggerLock,
  Rt as AsyncQueue,
  Pe as ChannelHealthMonitor,
  be as ChannelRegistry,
  Ue as EXT_CUT_RE,
  Fe as GET_OR_CACHE,
  gr as GET_OR_CACHE_BY_NAME,
  he as INTEGER_REGEXP,
  lr as MOUNTED_FS_EVENT,
  cr as MOUNTED_FS_HTTP_PATH,
  ur as MOUNTED_FS_WS_PATH,
  Le as PHONE_CANDIDATE_RE,
  ze as PUSH_ONCE,
  T as Promised,
  pr as REMOVE_IF_HAS,
  mr as REMOVE_IF_HAS_SIMILAR,
  Sr as SPLICE_INTO_ONCE,
  Qe as UUIDv4,
  Jt as WRef,
  Ct as allKeyed,
  Ot as allSettledKeyed,
  Bt as bindCtx,
  Gt as bindEvent,
  Ae as bindFx,
  we as boundCtx,
  k as cachedPerFile,
  N as cachedPerFileName,
  Te as callByAllProp,
  F as callByProp,
  et as camelToKebab,
  yt as canBeInteger,
  st as ceilNearest,
  Cr as checkInTimeRange,
  Or as checkRemainsTime,
  Ye as clamp,
  nt as clampDimension,
  Ee as clampGridCellTuple,
  ir as clientSpaceInOrientCX,
  Er as computeTimelineOrderInGeneral,
  Dt as concurrentLimit,
  qt as contextify,
  Ie as convertOrientPxToCX,
  Nt as createChannelProxy,
  Et as createDeferred,
  yr as createMountedFsId,
  ie as cvt_cs_to_os,
  Xt as cvt_os_to_cs,
  Yt as cvt_rel_cs_to_os,
  Zt as cvt_rel_os_to_cs,
  Rr as debounce,
  J as deepClone,
  D as deepOperateAndClone,
  xt as defaultByType,
  W as deref,
  Pr as findDuplicatePhones,
  ue as fixFx,
  nr as floorInCX,
  rr as floorInOrientPx,
  it as floorNearest,
  Tr as formatAsDate,
  Ar as formatAsTime,
  wr as formatDateTime,
  u as getComparableTimeValue,
  vr as getISOWeekNumber,
  $e as getIndexForRow,
  Ht as getOrInsert,
  zt as getOrInsertComputed,
  Ke as getPhonesFromRow,
  ye as getRandomValues,
  er as getSpan,
  fe as getTimeZone,
  bt as getValue,
  Wt as globalChannelHealthMonitor,
  kt as globalChannelRegistry,
  Re as gridItemsAsArray,
  dt as handleListeners,
  x as hasPendingPromises,
  U as hasProperty,
  Y as hasValue,
  jt as inProxy,
  Vt as isArrayInvalidKey,
  ht as isArrayOrIterable,
  Nr as isBrowser,
  R as isCanJustReturn,
  wt as isCanTransfer,
  xr as isDate,
  kr as isEmpty,
  qe as isHasPrimitives,
  se as isIdbScopePath,
  C as isIterable,
  Ft as isKeyType,
  We as isMountedFsRequest,
  He as isMountedFsResponse,
  me as isNotComplexArray,
  z as isNotEqual,
  gt as isObject,
  Kt as isObjectNotEqual,
  Ge as isObservable,
  m as isPrimitive,
  Tt as isPromise,
  Ve as isPureHHMM,
  Z as isRef,
  ke as isStorageScopePath,
  At as isSymbol,
  pe as isTypedArray,
  K as isUserScopePath,
  ft as isVal,
  ut as isValidNumber,
  Lt as isValidObj,
  St as isValueRef,
  ot as isValueUnit,
  Wr as isWorker,
  tt as kebabToCamel,
  tr as makeOrientInset,
  vt as makeTriggerLess,
  br as mergeByExists,
  Ut as mergeByKey,
  P as normalizeGridLayout,
  I as normalizeOne,
  Be as normalizePhones,
  at as normalizePrimitive,
  je as normalizeSchedule,
  ve as objectAssign,
  $t as objectAssignNotEqual,
  Mr as parseAndGetCorrectTime,
  A as parseDateCorrectly,
  hr as parseMountedFsMessage,
  Pt as potentiallyAsync,
  Mt as potentiallyAsyncMap,
  _e as redirectCell,
  Me as removeExtra,
  dr as renderTabName,
  Qt as resolveLocalPointToGridCell,
  p as resolved,
  It as retry,
  b as roundNearest,
  Ir as sleep,
  G as splitCandidates,
  ar as storagePathCandidates,
  De as stripIdbScopePrefix,
  Ne as stripStorageScopePrefix,
  V as stripUserScopePrefix,
  _r as throttle,
  rt as toFiniteNumber,
  pt as toRef,
  sr as toUserRelativePath,
  or as toUserScopePath,
  le as tryParseByHint,
  de as tryStringAsInteger,
  ct as tryStringAsNumber,
  Dr as uniqueId,
  mt as unref,
  c as unwrap,
  Q as unwrapArray,
  fr as userPathCandidates,
  Xe as valueClamp,
  Ze as withCtx,
  _t as withTimeout
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiY29yZS5qcyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiLy8gc3JjL3J1bnRpbWUvZG9tLWdsb2JhbHMtcG9seWZpbGwudHNcbmZ1bmN0aW9uIGluc3RhbGxEb21Db25zdHJ1Y3RvclBvbHlmaWxscygpIHtcblx0Y29uc3QgZyA9IGdsb2JhbFRoaXM7XG5cdGlmIChnPy5IVE1MRWxlbWVudCA9PSBudWxsIHx8IHR5cGVvZiBnPy5IVE1MRWxlbWVudCA9PT0gXCJmdW5jdGlvblwiKSByZXR1cm47XG5cdGNvbnN0IHN0dWIgPSBjbGFzcyB7fTtcblx0Y29uc3QgZW5zdXJlID0gKG5hbWUpID0+IHtcblx0XHRpZiAodHlwZW9mIGdbbmFtZV0gIT09IFwiZnVuY3Rpb25cIikgZ1tuYW1lXSA9IHN0dWI7XG5cdH07XG5cdGVuc3VyZShcIkV2ZW50VGFyZ2V0XCIpO1xuXHRlbnN1cmUoXCJOb2RlXCIpO1xuXHRlbnN1cmUoXCJFbGVtZW50XCIpO1xuXHRlbnN1cmUoXCJIVE1MRWxlbWVudFwiKTtcblx0ZW5zdXJlKFwiU1ZHRWxlbWVudFwiKTtcblx0ZW5zdXJlKFwiVGV4dFwiKTtcblx0ZW5zdXJlKFwiQ29tbWVudFwiKTtcblx0ZW5zdXJlKFwiRG9jdW1lbnRGcmFnbWVudFwiKTtcblx0ZW5zdXJlKFwiU2hhZG93Um9vdFwiKTtcblx0ZW5zdXJlKFwiSFRNTERvY3VtZW50XCIpO1xuXHRlbnN1cmUoXCJEb2N1bWVudFwiKTtcblx0ZW5zdXJlKFwiSFRNTEJvZHlFbGVtZW50XCIpO1xuXHRlbnN1cmUoXCJIVE1MSGVhZEVsZW1lbnRcIik7XG5cdGVuc3VyZShcIkhUTUxDYW52YXNFbGVtZW50XCIpO1xuXHRlbnN1cmUoXCJIVE1MSW5wdXRFbGVtZW50XCIpO1xuXHRlbnN1cmUoXCJIVE1MTGlua0VsZW1lbnRcIik7XG5cdGVuc3VyZShcIkhUTUxTdHlsZUVsZW1lbnRcIik7XG5cdGVuc3VyZShcIkhUTUxQcmVFbGVtZW50XCIpO1xuXHRlbnN1cmUoXCJIVE1MRGl2RWxlbWVudFwiKTtcblx0ZW5zdXJlKFwiQ1NTU3R5bGVSdWxlXCIpO1xuXHRlbnN1cmUoXCJDU1NMYXllckJsb2NrUnVsZVwiKTtcbn1cblxuLy8gc3JjL3V0aWxzL1ByaW1pdGl2ZS50c1xudmFyICRmeHkgPSBTeW1ib2wuZm9yKFwiQGZpeFwiKTtcbnZhciBpc0hhc1ByaW1pdGl2ZXMgPSAob2JzZXJ2YWJsZSkgPT4ge1xuXHRyZXR1cm4gb2JzZXJ2YWJsZT8uc29tZT8uKGlzUHJpbWl0aXZlKTtcbn07XG52YXIgaXNPYnNlcnZhYmxlID0gKG9ic2VydmFibGUpID0+IHtcblx0cmV0dXJuIEFycmF5LmlzQXJyYXkob2JzZXJ2YWJsZSkgfHwgb2JzZXJ2YWJsZSBpbnN0YW5jZW9mIFNldCB8fCBvYnNlcnZhYmxlIGluc3RhbmNlb2YgTWFwO1xufTtcbnZhciBpc1ByaW1pdGl2ZSA9IChvYmopID0+IHtcblx0cmV0dXJuIHR5cGVvZiBvYmogPT0gXCJzdHJpbmdcIiB8fCB0eXBlb2Ygb2JqID09IFwibnVtYmVyXCIgfHwgdHlwZW9mIG9iaiA9PSBcImJvb2xlYW5cIiB8fCB0eXBlb2Ygb2JqID09IFwiYmlnaW50XCIgfHwgdHlwZW9mIG9iaiA9PSBcInVuZGVmaW5lZFwiIHx8IG9iaiA9PSBudWxsO1xufTtcbnZhciB0cnlQYXJzZUJ5SGludCA9ICh2YWx1ZSwgaGludCkgPT4ge1xuXHRpZiAoIWlzUHJpbWl0aXZlKHZhbHVlKSkgcmV0dXJuIG51bGw7XG5cdGlmIChoaW50ID09IFwibnVtYmVyXCIpIHJldHVybiBOdW1iZXIodmFsdWUpIHx8IDA7XG5cdGlmIChoaW50ID09IFwic3RyaW5nXCIpIHJldHVybiBTdHJpbmcodmFsdWUpIHx8IFwiXCI7XG5cdGlmIChoaW50ID09IFwiYm9vbGVhblwiKSByZXR1cm4gISF2YWx1ZTtcblx0cmV0dXJuIHZhbHVlO1xufTtcbnZhciBoYXNQcm9wZXJ0eSA9ICh2LCBwcm9wID0gXCJ2YWx1ZVwiKSA9PiB7XG5cdHJldHVybiAodHlwZW9mIHYgPT0gXCJvYmplY3RcIiB8fCB0eXBlb2YgdiA9PSBcImZ1bmN0aW9uXCIpICYmIHYgIT0gbnVsbCAmJiAocHJvcCBpbiB2IHx8IHY/Lltwcm9wXSAhPSBudWxsKTtcbn07XG52YXIgaGFzVmFsdWUgPSAodikgPT4ge1xuXHRyZXR1cm4gaGFzUHJvcGVydHkodiwgXCJ2YWx1ZVwiKTtcbn07XG52YXIgJGdldFZhbHVlID0gKCRvYmpPclBsYWluKSA9PiB7XG5cdGlmIChpc1ByaW1pdGl2ZSgkb2JqT3JQbGFpbikpIHJldHVybiAkb2JqT3JQbGFpbjtcblx0cmV0dXJuIGhhc1ZhbHVlKCRvYmpPclBsYWluKSA/ICRvYmpPclBsYWluPy52YWx1ZSA6ICRvYmpPclBsYWluO1xufTtcbnZhciB1bndyYXAgPSAob2JqLCBmYWxsYmFjaykgPT4ge1xuXHRyZXR1cm4gb2JqPy5bJGZ4eV0gPz8gKG9iaiAhPSBudWxsID8gb2JqIDogZmFsbGJhY2spID8/IGZhbGxiYWNrO1xufTtcbnZhciBkZXJlZiA9IChvYmopID0+IHtcblx0aWYgKG9iaiAhPSBudWxsICYmICh0eXBlb2Ygb2JqID09IFwib2JqZWN0XCIgfHwgdHlwZW9mIG9iaiA9PSBcImZ1bmN0aW9uXCIpICYmIChvYmogaW5zdGFuY2VvZiBXZWFrUmVmIHx8IHR5cGVvZiBvYmo/LmRlcmVmID09IFwiZnVuY3Rpb25cIikpIHJldHVybiBkZXJlZihvYmo/LmRlcmVmPy4oKSk7XG5cdHJldHVybiBvYmo7XG59O1xudmFyIGZpeEZ4ID0gKG9iaikgPT4ge1xuXHRpZiAodHlwZW9mIG9iaiA9PSBcImZ1bmN0aW9uXCIgfHwgb2JqID09IG51bGwpIHJldHVybiBvYmo7XG5cdGNvbnN0IGZ4ID0gZnVuY3Rpb24oKSB7fTtcblx0ZnhbJGZ4eV0gPSBvYmo7XG5cdHJldHVybiBmeDtcbn07XG52YXIgJHNldCA9IChydiwga2V5LCB2YWwpID0+IHtcblx0cnYgPSBkZXJlZihydik7XG5cdGlmIChydiAhPSBudWxsICYmICh0eXBlb2YgcnYgPT0gXCJvYmplY3RcIiB8fCB0eXBlb2YgcnYgPT0gXCJmdW5jdGlvblwiKSkgcmV0dXJuIHJ2W2tleV0gPSAkZ2V0VmFsdWUodmFsID0gZGVyZWYodmFsKSk7XG5cdHJldHVybiBydjtcbn07XG52YXIgZ2V0UmFuZG9tVmFsdWVzID0gKGFycmF5KSA9PiB7XG5cdHJldHVybiBjcnlwdG8/LmdldFJhbmRvbVZhbHVlcyA/IGNyeXB0bz8uZ2V0UmFuZG9tVmFsdWVzPy4oYXJyYXkpIDogKCgpID0+IHtcblx0XHRjb25zdCB2YWx1ZXMgPSBuZXcgVWludDhBcnJheShhcnJheS5sZW5ndGgpO1xuXHRcdGZvciAobGV0IGkgPSAwOyBpIDwgYXJyYXkubGVuZ3RoOyBpKyspIHZhbHVlc1tpXSA9IE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIDI1Nik7XG5cdFx0cmV0dXJuIHZhbHVlcztcblx0fSkoKTtcbn07XG5mdW5jdGlvbiB2YWx1ZUNsYW1wKHZhbHVlLCBtaW4sIG1heCkge1xuXHRyZXR1cm4gTWF0aC5taW4oTWF0aC5tYXgodmFsdWUsIG1pbiksIG1heCk7XG59XG52YXIgY2xhbXAgPSAobWluLCB2YWwsIG1heCkgPT4gTWF0aC5tYXgobWluLCBNYXRoLm1pbih2YWwsIG1heCkpO1xudmFyIHdpdGhDdHggPSAodGFyZ2V0LCBnb3QpID0+IHtcblx0aWYgKHR5cGVvZiBnb3QgPT0gXCJmdW5jdGlvblwiKSByZXR1cm4gZ290Py5iaW5kPy4odGFyZ2V0KSA/PyBnb3Q7XG5cdHJldHVybiBnb3Q7XG59O1xudmFyIFVVSUR2NCA9ICgpID0+IGNyeXB0bz8ucmFuZG9tVVVJRCA/IGNyeXB0bz8ucmFuZG9tVVVJRD8uKCkgOiBcIjEwMDAwMDAwLTEwMDAtNDAwMC04MDAwLTEwMDAwMDAwMDAwMFwiLnJlcGxhY2UoL1swMThdL2csIChjKSA9PiAoK2MgXiBnZXRSYW5kb21WYWx1ZXM/LigvKiBAX19QVVJFX18gKi8gbmV3IFVpbnQ4QXJyYXkoMSkpPy5bMF0gJiAxNSA+PiArYyAvIDQpLnRvU3RyaW5nKDE2KSk7XG52YXIgY2FtZWxUb0tlYmFiID0gKHN0cikgPT4ge1xuXHRpZiAoIXN0cikgcmV0dXJuIHN0cjtcblx0cmV0dXJuIHN0cj8ucmVwbGFjZT8uKC8oW2Etel0pKFtBLVpdKS9nLCBcIiQxLSQyXCIpLnRvTG93ZXJDYXNlKCk7XG59O1xudmFyIGtlYmFiVG9DYW1lbCA9IChzdHIpID0+IHtcblx0aWYgKCFzdHIpIHJldHVybiBzdHI7XG5cdHJldHVybiBzdHI/LnJlcGxhY2U/LigvLShbYS16XSkvZywgKF8sIGNoYXIpID0+IGNoYXIudG9VcHBlckNhc2UoKSk7XG59O1xudmFyIHRvRmluaXRlTnVtYmVyID0gKHZhbHVlLCBmYWxsYmFjayA9IDApID0+IHtcblx0Y29uc3QgbnVtYmVyID0gTnVtYmVyKHZhbHVlKTtcblx0cmV0dXJuIE51bWJlci5pc0Zpbml0ZShudW1iZXIpID8gbnVtYmVyIDogZmFsbGJhY2s7XG59O1xudmFyIGNsYW1wRGltZW5zaW9uID0gKHZhbHVlLCBtYXgpID0+IHtcblx0aWYgKCFOdW1iZXIuaXNGaW5pdGUobWF4KSB8fCBtYXggPD0gMCkgcmV0dXJuIDA7XG5cdGlmICghTnVtYmVyLmlzRmluaXRlKHZhbHVlKSkgcmV0dXJuIDA7XG5cdHJldHVybiBNYXRoLm1pbihNYXRoLm1heCh2YWx1ZSwgMCksIG1heCk7XG59O1xudmFyIHJvdW5kTmVhcmVzdCA9IChudW1iZXIsIE4gPSAxKSA9PiBNYXRoLnJvdW5kKG51bWJlciAqIE4pIC8gTjtcbnZhciBmbG9vck5lYXJlc3QgPSAobnVtYmVyLCBOID0gMSkgPT4gTWF0aC5mbG9vcihudW1iZXIgKiBOKSAvIE47XG52YXIgY2VpbE5lYXJlc3QgPSAobnVtYmVyLCBOID0gMSkgPT4gTWF0aC5jZWlsKG51bWJlciAqIE4pIC8gTjtcbnZhciBpc1ZhbHVlVW5pdCA9ICh2YWwpID0+IHR5cGVvZiBDU1NTdHlsZVZhbHVlICE9PSBcInVuZGVmaW5lZFwiICYmIHZhbCBpbnN0YW5jZW9mIENTU1N0eWxlVmFsdWU7XG52YXIgaXNWYWwgPSAodikgPT4gdiAhPSBudWxsICYmICh0eXBlb2YgdiA9PSBcImJvb2xlYW5cIiA/IHYgIT09IGZhbHNlIDogdHJ1ZSkgJiYgdHlwZW9mIHYgIT0gXCJvYmplY3RcIiAmJiB0eXBlb2YgdiAhPSBcImZ1bmN0aW9uXCI7XG52YXIgbm9ybWFsaXplUHJpbWl0aXZlID0gKHZhbCkgPT4ge1xuXHRyZXR1cm4gdHlwZW9mIHZhbCA9PSBcImJvb2xlYW5cIiA/IHZhbCA/IFwiXCIgOiBudWxsIDogdHlwZW9mIHZhbCA9PSBcIm51bWJlclwiID8gU3RyaW5nKHZhbCkgOiB2YWw7XG59O1xudmFyICR0cmlnZ2VyTG9jayA9IFN5bWJvbC5mb3IoXCJAdHJpZ2dlci1sb2NrXCIpO1xudmFyICRhdm9pZFRyaWdnZXIgPSAocmVmLCBjYiwgJHByb3AgPSBcInZhbHVlXCIpID0+IHtcblx0aWYgKGhhc1Byb3BlcnR5KHJlZiwgJHByb3ApKSByZWZbJHRyaWdnZXJMb2NrXSA9IHRydWU7XG5cdGxldCByZXN1bHQ7XG5cdHRyeSB7XG5cdFx0cmVzdWx0ID0gY2I/LigpO1xuXHR9IGZpbmFsbHkge1xuXHRcdGlmIChoYXNQcm9wZXJ0eShyZWYsICRwcm9wKSkgZGVsZXRlIHJlZlskdHJpZ2dlckxvY2tdO1xuXHR9XG5cdHJldHVybiByZXN1bHQ7XG59O1xudmFyIHRyeVN0cmluZ0FzTnVtYmVyID0gKHZhbCkgPT4ge1xuXHRpZiAodHlwZW9mIHZhbCAhPSBcInN0cmluZ1wiKSByZXR1cm4gbnVsbDtcblx0Y29uc3QgbWF0Y2hlcyA9IFsuLi52YWw/Lm1hdGNoQWxsPy4oL15cXGQrKFxcLlxcZCspPyQvZyldO1xuXHRpZiAobWF0Y2hlcz8ubGVuZ3RoICE9IDEpIHJldHVybiBudWxsO1xuXHRjb25zdCB0cmllZFRvUGFyc2UgPSBwYXJzZUZsb2F0KG1hdGNoZXNbMF1bMF0pO1xuXHRpZiAoIU51bWJlci5pc05hTih0cmllZFRvUGFyc2UpICYmIE51bWJlci5pc0Zpbml0ZSh0cmllZFRvUGFyc2UpKSByZXR1cm4gdHJpZWRUb1BhcnNlO1xuXHRyZXR1cm4gbnVsbDtcbn07XG52YXIgSU5URUdFUl9SRUdFWFAgPSAvXlxcZCskL2c7XG52YXIgdHJ5U3RyaW5nQXNJbnRlZ2VyID0gKHZhbCkgPT4ge1xuXHRpZiAodHlwZW9mIHZhbCAhPSBcInN0cmluZ1wiKSByZXR1cm4gbnVsbDtcblx0dmFsID0gdmFsPy50cmltPy4oKTtcblx0aWYgKHZhbCA9PSBcIlwiIHx8IHZhbCA9PSBudWxsKSByZXR1cm4gbnVsbDtcblx0Y29uc3QgbWF0Y2hlcyA9IFsuLi52YWw/Lm1hdGNoQWxsPy4oSU5URUdFUl9SRUdFWFApXTtcblx0aWYgKG1hdGNoZXM/Lmxlbmd0aCAhPSAxKSByZXR1cm4gbnVsbDtcblx0Y29uc3QgdHJpZWRUb1BhcnNlID0gcGFyc2VJbnQobWF0Y2hlc1swXVswXSk7XG5cdGlmICghTnVtYmVyLmlzTmFOKHRyaWVkVG9QYXJzZSkgJiYgTnVtYmVyLmlzSW50ZWdlcih0cmllZFRvUGFyc2UpKSByZXR1cm4gdHJpZWRUb1BhcnNlO1xuXHRyZXR1cm4gbnVsbDtcbn07XG52YXIgaXNWYWxpZE51bWJlciA9ICh2YWwpID0+IHtcblx0cmV0dXJuIHR5cGVvZiB2YWwgPT0gXCJudW1iZXJcIiAmJiAhTnVtYmVyLmlzTmFOKHZhbCk7XG59O1xudmFyIGNhbkJlSW50ZWdlciA9ICh2YWx1ZSkgPT4ge1xuXHRpZiAodHlwZW9mIHZhbHVlID09IFwic3RyaW5nXCIpIHJldHVybiB0cnlTdHJpbmdBc0ludGVnZXIodmFsdWUpICE9IG51bGw7XG5cdGVsc2UgcmV0dXJuIHR5cGVvZiB2YWx1ZSA9PSBcIm51bWJlclwiICYmIE51bWJlci5pc0ludGVnZXIodmFsdWUpICYmIHZhbHVlID49IDA7XG59O1xudmFyIGlzQXJyYXlPckl0ZXJhYmxlID0gKG9iaikgPT4gQXJyYXkuaXNBcnJheShvYmopIHx8IG9iaiAhPSBudWxsICYmIHR5cGVvZiBvYmogPT0gXCJvYmplY3RcIiAmJiB0eXBlb2Ygb2JqW1N5bWJvbC5pdGVyYXRvcl0gPT0gXCJmdW5jdGlvblwiO1xudmFyIGhhbmRsZUxpc3RlbmVycyA9IChyb290LCBmbiwgaGFuZGxlcnMpID0+IHtcblx0cm9vdCA9IHJvb3QgaW5zdGFuY2VvZiBXZWFrUmVmID8gcm9vdC5kZXJlZigpIDogcm9vdDtcblx0Y29uc3QgdXN1YnMgPSBbLi4uT2JqZWN0LmVudHJpZXMoaGFuZGxlcnMpXS5tYXA/LigoW25hbWUsIGNiXSkgPT4gcm9vdD8uW2ZuXT8uY2FsbD8uKHJvb3QsIG5hbWUsIGNiKSk7XG5cdHJldHVybiAoKSA9PiB7XG5cdFx0dXN1YnM/LmZvckVhY2g/LigodW5zdWIpID0+IHVuc3ViPy4oKSk7XG5cdH07XG59O1xudmFyIGlzUmVmID0gKHJlZikgPT4ge1xuXHRyZXR1cm4gcmVmIGluc3RhbmNlb2YgV2Vha1JlZiB8fCB0eXBlb2YgcmVmPy5kZXJlZiA9PSBcImZ1bmN0aW9uXCI7XG59O1xudmFyIHVucmVmID0gKHJlZikgPT4ge1xuXHRyZXR1cm4gaXNSZWYocmVmKSA/IGRlcmVmKHJlZikgOiByZWY7XG59O1xudmFyIHRvUmVmID0gKHJlZikgPT4ge1xuXHRyZXR1cm4gcmVmICE9IG51bGwgPyBpc1JlZihyZWYpID8gcmVmIDogdHlwZW9mIHJlZiA9PSBcImZ1bmN0aW9uXCIgfHwgdHlwZW9mIHJlZiA9PSBcIm9iamVjdFwiID8gbmV3IFdlYWtSZWYocmVmKSA6IHJlZiA6IHJlZjtcbn07XG52YXIgaXNWYWx1ZVJlZiA9IChleGlzdHMpID0+IHtcblx0cmV0dXJuICh0eXBlb2YgZXhpc3RzID09IFwib2JqZWN0XCIgfHwgdHlwZW9mIGV4aXN0cyA9PSBcImZ1bmN0aW9uXCIpICYmIChleGlzdHM/LnZhbHVlICE9IG51bGwgfHwgZXhpc3RzICE9IG51bGwgJiYgXCJ2YWx1ZVwiIGluIGV4aXN0cyk7XG59O1xudmFyIGlzT2JqZWN0ID0gKGV4aXN0cykgPT4ge1xuXHRyZXR1cm4gZXhpc3RzICE9IG51bGwgJiYgKHR5cGVvZiBleGlzdHMgPT0gXCJvYmplY3RcIiB8fCB0eXBlb2YgZXhpc3RzID09IFwiZnVuY3Rpb25cIik7XG59O1xudmFyIGdldFZhbHVlID0gKHZhbCkgPT4ge1xuXHRyZXR1cm4gaGFzVmFsdWUodmFsKSA/IHZhbD8udmFsdWUgOiB2YWw7XG59O1xudmFyIHBvdGVudGlhbGx5QXN5bmMgPSAocHJvbWlzZSwgY2IpID0+IHtcblx0aWYgKHByb21pc2UgaW5zdGFuY2VvZiBQcm9taXNlIHx8IHR5cGVvZiBwcm9taXNlPy50aGVuID09IFwiZnVuY3Rpb25cIikgcmV0dXJuIHByb21pc2U/LnRoZW4/LihjYik7XG5cdGVsc2UgcmV0dXJuIGNiPy4ocHJvbWlzZSk7XG59O1xudmFyIHBvdGVudGlhbGx5QXN5bmNNYXAgPSAocHJvbWlzZSwgY2IpID0+IHtcblx0aWYgKHByb21pc2UgaW5zdGFuY2VvZiBQcm9taXNlIHx8IHR5cGVvZiBwcm9taXNlPy50aGVuID09IFwiZnVuY3Rpb25cIikgcmV0dXJuIHByb21pc2U/LnRoZW4/LihjYik7XG5cdGVsc2UgcmV0dXJuIGNiPy4ocHJvbWlzZSk7XG59O1xudmFyIG1ha2VUcmlnZ2VyTGVzcyA9IGZ1bmN0aW9uKHNlbGYpIHtcblx0cmV0dXJuIChjYikgPT4ge1xuXHRcdHNlbGZbJHRyaWdnZXJMb2NrXSA9IHRydWU7XG5cdFx0bGV0IHJlc3VsdDtcblx0XHR0cnkge1xuXHRcdFx0cmVzdWx0ID0gY2I/LigpO1xuXHRcdH0gZmluYWxseSB7XG5cdFx0XHRzZWxmWyR0cmlnZ2VyTG9ja10gPSBmYWxzZTtcblx0XHR9XG5cdFx0cmV0dXJuIHJlc3VsdDtcblx0fTtcbn07XG52YXIgdW53cmFwQXJyYXkgPSAoYXJyKSA9PiB7XG5cdGlmIChBcnJheS5pc0FycmF5KGFycikpIHJldHVybiBhcnI/LmZsYXRNYXA/LigoZWwpID0+IHtcblx0XHRpZiAoQXJyYXkuaXNBcnJheShlbCkpIHJldHVybiB1bndyYXBBcnJheShlbCk7XG5cdFx0cmV0dXJuIGVsO1xuXHR9KTtcblx0ZWxzZSByZXR1cm4gYXJyO1xufTtcbnZhciBpc05vdENvbXBsZXhBcnJheSA9IChhcnIpID0+IHtcblx0cmV0dXJuIHVud3JhcEFycmF5KGFycik/LmV2ZXJ5Py4oaXNDYW5KdXN0UmV0dXJuKTtcbn07XG52YXIgaXNDYW5KdXN0UmV0dXJuID0gKG9iaikgPT4ge1xuXHRyZXR1cm4gaXNQcmltaXRpdmUob2JqKSB8fCB0eXBlb2YgU2hhcmVkQXJyYXlCdWZmZXIgPT0gXCJmdW5jdGlvblwiICYmIG9iaiBpbnN0YW5jZW9mIFNoYXJlZEFycmF5QnVmZmVyIHx8IGlzVHlwZWRBcnJheShvYmopIHx8IEFycmF5LmlzQXJyYXkob2JqKSAmJiBpc05vdENvbXBsZXhBcnJheShvYmopO1xufTtcbnZhciBpc1R5cGVkQXJyYXkgPSAodmFsdWUpID0+IHtcblx0cmV0dXJuIEFycmF5QnVmZmVyLmlzVmlldyh2YWx1ZSkgJiYgISh2YWx1ZSBpbnN0YW5jZW9mIERhdGFWaWV3KTtcbn07XG52YXIgaXNTeW1ib2wgPSAoc3ltKSA9PiB0eXBlb2Ygc3ltID09PSBcInN5bWJvbFwiIHx8IHR5cGVvZiBzeW0gPT0gXCJvYmplY3RcIiAmJiBPYmplY3QucHJvdG90eXBlLnRvU3RyaW5nLmNhbGwoc3ltKSA9PSBcIltvYmplY3QgU3ltYm9sXVwiO1xudmFyIGlzUHJvbWlzZSA9ICh0YXJnZXQpID0+IHtcblx0cmV0dXJuIHRhcmdldCBpbnN0YW5jZW9mIFByb21pc2UgfHwgdHlwZW9mIHRhcmdldD8udGhlbiA9PSBcImZ1bmN0aW9uXCI7XG59O1xudmFyIGlzQ2FuVHJhbnNmZXIgPSAob2JqKSA9PiB7XG5cdHJldHVybiBpc1ByaW1pdGl2ZShvYmopIHx8IHR5cGVvZiBBcnJheUJ1ZmZlciA9PSBcImZ1bmN0aW9uXCIgJiYgb2JqIGluc3RhbmNlb2YgQXJyYXlCdWZmZXIgfHwgdHlwZW9mIE1lc3NhZ2VQb3J0ID09IFwiZnVuY3Rpb25cIiAmJiBvYmogaW5zdGFuY2VvZiBNZXNzYWdlUG9ydCB8fCB0eXBlb2YgUmVhZGFibGVTdHJlYW0gPT0gXCJmdW5jdGlvblwiICYmIG9iaiBpbnN0YW5jZW9mIFJlYWRhYmxlU3RyZWFtIHx8IHR5cGVvZiBXcml0YWJsZVN0cmVhbSA9PSBcImZ1bmN0aW9uXCIgJiYgb2JqIGluc3RhbmNlb2YgV3JpdGFibGVTdHJlYW0gfHwgdHlwZW9mIFRyYW5zZm9ybVN0cmVhbSA9PSBcImZ1bmN0aW9uXCIgJiYgb2JqIGluc3RhbmNlb2YgVHJhbnNmb3JtU3RyZWFtIHx8IHR5cGVvZiBJbWFnZUJpdG1hcCA9PSBcImZ1bmN0aW9uXCIgJiYgb2JqIGluc3RhbmNlb2YgSW1hZ2VCaXRtYXAgfHwgdHlwZW9mIFZpZGVvRnJhbWUgPT0gXCJmdW5jdGlvblwiICYmIG9iaiBpbnN0YW5jZW9mIFZpZGVvRnJhbWUgfHwgdHlwZW9mIE9mZnNjcmVlbkNhbnZhcyA9PSBcImZ1bmN0aW9uXCIgJiYgb2JqIGluc3RhbmNlb2YgT2Zmc2NyZWVuQ2FudmFzIHx8IHR5cGVvZiBSVENEYXRhQ2hhbm5lbCA9PSBcImZ1bmN0aW9uXCIgJiYgb2JqIGluc3RhbmNlb2YgUlRDRGF0YUNoYW5uZWwgfHwgdHlwZW9mIEF1ZGlvRGF0YSA9PSBcImZ1bmN0aW9uXCIgJiYgb2JqIGluc3RhbmNlb2YgQXVkaW9EYXRhIHx8IHR5cGVvZiBXZWJUcmFuc3BvcnRSZWNlaXZlU3RyZWFtID09IFwiZnVuY3Rpb25cIiAmJiBvYmogaW5zdGFuY2VvZiBXZWJUcmFuc3BvcnRSZWNlaXZlU3RyZWFtIHx8IHR5cGVvZiBXZWJUcmFuc3BvcnRTZW5kU3RyZWFtID09IFwiZnVuY3Rpb25cIiAmJiBvYmogaW5zdGFuY2VvZiBXZWJUcmFuc3BvcnRTZW5kU3RyZWFtIHx8IHR5cGVvZiBXZWJUcmFuc3BvcnRSZWNlaXZlU3RyZWFtID09IFwiZnVuY3Rpb25cIiAmJiBvYmogaW5zdGFuY2VvZiBXZWJUcmFuc3BvcnRSZWNlaXZlU3RyZWFtO1xufTtcbnZhciBkZWZhdWx0QnlUeXBlID0gKGEpID0+IHtcblx0c3dpdGNoICh0eXBlb2YgYSkge1xuXHRcdGNhc2UgXCJudW1iZXJcIjogcmV0dXJuIDA7XG5cdFx0Y2FzZSBcInN0cmluZ1wiOiByZXR1cm4gXCJcIjtcblx0XHRjYXNlIFwiYm9vbGVhblwiOiByZXR1cm4gZmFsc2U7XG5cdFx0Y2FzZSBcIm9iamVjdFwiOiByZXR1cm4gbnVsbDtcblx0XHRjYXNlIFwiZnVuY3Rpb25cIjogcmV0dXJuIG51bGw7XG5cdFx0Y2FzZSBcInN5bWJvbFwiOiByZXR1cm4gbnVsbDtcblx0XHRjYXNlIFwiYmlnaW50XCI6IHJldHVybiAwbjtcblx0fVxufTtcblxuLy8gc3JjL3V0aWxzL1Jlc29sdmVkLnRzXG52YXIgJHByb21pc2UgPSBTeW1ib2wuZm9yKFwiQHByb21pc2VcIik7XG52YXIgU0tJUF9LRVlTID0gLyogQF9fUFVSRV9fICovIG5ldyBTZXQoW1xuXHRTeW1ib2wuZm9yKFwiQGV4dHJhY3RcIiksXG5cdFN5bWJvbC5mb3IoXCJAb3JpZ2luXCIpLFxuXHRTeW1ib2wuZm9yKFwiQHJlZ2lzdHJ5XCIpLFxuXHRTeW1ib2wuZm9yKFwiQHZhbHVlXCIpLFxuXHRTeW1ib2wuZm9yKFwiQHByb21pc2VcIiksXG5cdFN5bWJvbC5mb3IoXCJAYmVoYXZpb3JcIiksXG5cdFN5bWJvbC5mb3IoXCJAdHJpZ2dlclwiKSxcblx0U3ltYm9sLmZvcihcIkBzdWJzY3JpYmVcIiksXG5cdFN5bWJvbC5mb3IoXCJAcmVhbFByb3BcIiksXG5cdFN5bWJvbC5mb3IoXCJAdHJpZ2dlci1sb2NrXCIpLFxuXHRTeW1ib2wuZm9yKFwiQHRyaWdnZXItbGVzc1wiKSxcblx0U3ltYm9sLmZvcihcIkB0cmlnZ2VyLWNvbnRyb2xcIiksXG5cdFN5bWJvbC5mb3IoXCJAaXNOb3RFcXVhbFwiKSxcblx0U3ltYm9sLmZvcihcIkBmaXhcIiksXG5cdFN5bWJvbC5mb3IoXCJAdGFyZ2V0XCIpLFxuXHRTeW1ib2wuZm9yKFwiQHJlc29sdmVkXCIpXG5dKTtcbnZhciBpc1RoZW5hYmxlJDIgPSAodmFsdWUpID0+IHZhbHVlIGluc3RhbmNlb2YgUHJvbWlzZSB8fCB0eXBlb2YgdmFsdWU/LnRoZW4gPT0gXCJmdW5jdGlvblwiO1xudmFyIHNldHRsZU9uZSA9ICh2YWx1ZSkgPT4gUHJvbWlzZS5yZXNvbHZlKHZhbHVlKS50aGVuKCh2KSA9PiAoe1xuXHRzdGF0dXM6IFwiZnVsZmlsbGVkXCIsXG5cdHZhbHVlOiB2XG59KSwgKHJlYXNvbikgPT4gKHtcblx0c3RhdHVzOiBcInJlamVjdGVkXCIsXG5cdHJlYXNvblxufSkpO1xudmFyIG93bkVudW1lcmFibGVLZXlzID0gKG9iaikgPT4gUmVmbGVjdC5vd25LZXlzKG9iaikuZmlsdGVyKChrZXkpID0+IHtcblx0aWYgKFNLSVBfS0VZUy5oYXMoa2V5KSkgcmV0dXJuIGZhbHNlO1xuXHRjb25zdCBkZXNjID0gT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcihvYmosIGtleSk7XG5cdHJldHVybiBkZXNjICE9PSB2b2lkIDAgJiYgZGVzYy5lbnVtZXJhYmxlO1xufSk7XG52YXIgaGFzUGVuZGluZ1Byb21pc2VzID0gKHZhbHVlLCBzZWVuKSA9PiB7XG5cdGlmICh2YWx1ZSA9PSBudWxsIHx8IGlzUHJpbWl0aXZlKHZhbHVlKSkgcmV0dXJuIGZhbHNlO1xuXHRpZiAoaXNUaGVuYWJsZSQyKHZhbHVlKSB8fCBpc1RoZW5hYmxlJDIodmFsdWU/LlskcHJvbWlzZV0pKSByZXR1cm4gdHJ1ZTtcblx0aWYgKHR5cGVvZiB2YWx1ZSAhPSBcIm9iamVjdFwiICYmIHR5cGVvZiB2YWx1ZSAhPSBcImZ1bmN0aW9uXCIpIHJldHVybiBmYWxzZTtcblx0Y29uc3Qgc2VlblNldCA9IHNlZW4gPz8gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrU2V0KCk7XG5cdGlmIChzZWVuU2V0Lmhhcyh2YWx1ZSkpIHJldHVybiBmYWxzZTtcblx0c2VlblNldC5hZGQodmFsdWUpO1xuXHRpZiAoQXJyYXkuaXNBcnJheSh2YWx1ZSkpIHJldHVybiB2YWx1ZS5zb21lKChpdGVtKSA9PiBoYXNQZW5kaW5nUHJvbWlzZXMoaXRlbSwgc2VlblNldCkpO1xuXHRpZiAodmFsdWUgaW5zdGFuY2VvZiBNYXApIHJldHVybiBbLi4udmFsdWUudmFsdWVzKCldLnNvbWUoKGl0ZW0pID0+IGhhc1BlbmRpbmdQcm9taXNlcyhpdGVtLCBzZWVuU2V0KSk7XG5cdGlmICh2YWx1ZSBpbnN0YW5jZW9mIFNldCkgcmV0dXJuIFsuLi52YWx1ZS52YWx1ZXMoKV0uc29tZSgoaXRlbSkgPT4gaGFzUGVuZGluZ1Byb21pc2VzKGl0ZW0sIHNlZW5TZXQpKTtcblx0cmV0dXJuIG93bkVudW1lcmFibGVLZXlzKHZhbHVlKS5zb21lKChrZXkpID0+IGhhc1BlbmRpbmdQcm9taXNlcyh2YWx1ZVtrZXldLCBzZWVuU2V0KSk7XG59O1xuZnVuY3Rpb24gcmVzb2x2ZWREZWVwKHZhbHVlLCBtb2RlLCBzZWVuKSB7XG5cdGlmICh2YWx1ZSA9PSBudWxsIHx8IGlzUHJpbWl0aXZlKHZhbHVlKSB8fCB0eXBlb2YgdmFsdWUgPT0gXCJzeW1ib2xcIikgcmV0dXJuIHZhbHVlO1xuXHRpZiAoaXNUaGVuYWJsZSQyKHZhbHVlKSkgcmV0dXJuIHZhbHVlO1xuXHRjb25zdCBzbG90ID0gdmFsdWU/LlskcHJvbWlzZV07XG5cdGlmIChpc1RoZW5hYmxlJDIoc2xvdCkpIHJldHVybiBzbG90O1xuXHRpZiAodHlwZW9mIHZhbHVlICE9IFwib2JqZWN0XCIgJiYgdHlwZW9mIHZhbHVlICE9IFwiZnVuY3Rpb25cIikgcmV0dXJuIHZhbHVlO1xuXHRpZiAoc2Vlbi5oYXModmFsdWUpKSByZXR1cm4gdmFsdWU7XG5cdHNlZW4uYWRkKHZhbHVlKTtcblx0aWYgKEFycmF5LmlzQXJyYXkodmFsdWUpKSB7XG5cdFx0Y29uc3QgaXRlbXMgPSB2YWx1ZS5tYXAoKGl0ZW0pID0+IHJlc29sdmVkRGVlcChpdGVtLCBtb2RlLCBzZWVuKSk7XG5cdFx0cmV0dXJuIG1vZGUgPT0gXCJzZXR0bGVkXCIgPyBQcm9taXNlLmFsbFNldHRsZWQoaXRlbXMpIDogUHJvbWlzZS5hbGwoaXRlbXMpO1xuXHR9XG5cdGlmICh2YWx1ZSBpbnN0YW5jZW9mIFNldCkge1xuXHRcdGNvbnN0IGl0ZW1zID0gWy4uLnZhbHVlLnZhbHVlcygpXS5tYXAoKGl0ZW0pID0+IHJlc29sdmVkRGVlcChpdGVtLCBtb2RlLCBzZWVuKSk7XG5cdFx0cmV0dXJuIG1vZGUgPT0gXCJzZXR0bGVkXCIgPyBQcm9taXNlLmFsbFNldHRsZWQoaXRlbXMpIDogUHJvbWlzZS5hbGwoaXRlbXMpO1xuXHR9XG5cdGNvbnN0IHJlY29yZCA9IHt9O1xuXHRpZiAodmFsdWUgaW5zdGFuY2VvZiBNYXApIGZvciAoY29uc3QgW2tleSwgaXRlbV0gb2YgdmFsdWUuZW50cmllcygpKSByZWNvcmRba2V5XSA9IHJlc29sdmVkRGVlcChpdGVtLCBtb2RlLCBzZWVuKTtcblx0ZWxzZSBmb3IgKGNvbnN0IGtleSBvZiBvd25FbnVtZXJhYmxlS2V5cyh2YWx1ZSkpIHJlY29yZFtrZXldID0gcmVzb2x2ZWREZWVwKHZhbHVlW2tleV0sIG1vZGUsIHNlZW4pO1xuXHRyZXR1cm4gbW9kZSA9PSBcInNldHRsZWRcIiA/IFByb21pc2UuYWxsU2V0dGxlZEtleWVkKHJlY29yZCkgOiBQcm9taXNlLmFsbEtleWVkKHJlY29yZCk7XG59XG5mdW5jdGlvbiByZXNvbHZlZCh2YWx1ZSwgbW9kZSA9IFwiYWxsXCIpIHtcblx0aWYgKGlzVGhlbmFibGUkMih2YWx1ZSkpIHJldHVybiBtb2RlID09IFwic2V0dGxlZFwiID8gc2V0dGxlT25lKHZhbHVlKSA6IFByb21pc2UucmVzb2x2ZSh2YWx1ZSk7XG5cdGNvbnN0IHNsb3QgPSB2YWx1ZT8uWyRwcm9taXNlXTtcblx0aWYgKGlzVGhlbmFibGUkMihzbG90KSkgcmV0dXJuIG1vZGUgPT0gXCJzZXR0bGVkXCIgPyBzZXR0bGVPbmUoc2xvdCkgOiBQcm9taXNlLnJlc29sdmUoc2xvdCk7XG5cdHJldHVybiBQcm9taXNlLnJlc29sdmUocmVzb2x2ZWREZWVwKHZhbHVlLCBtb2RlLCAvKiBAX19QVVJFX18gKi8gbmV3IFdlYWtTZXQoKSkpO1xufVxucmVzb2x2ZWQuYWxsID0gKHZhbHVlKSA9PiByZXNvbHZlZCh2YWx1ZSwgXCJhbGxcIik7XG5yZXNvbHZlZC5hbGxTZXR0bGVkID0gKHZhbHVlKSA9PiByZXNvbHZlZCh2YWx1ZSwgXCJzZXR0bGVkXCIpO1xucmVzb2x2ZWQuYWxsS2V5ZWQgPSAodmFsdWUpID0+IFByb21pc2UuYWxsS2V5ZWQodmFsdWUpO1xucmVzb2x2ZWQuYWxsU2V0dGxlZEtleWVkID0gKHZhbHVlKSA9PiBQcm9taXNlLmFsbFNldHRsZWRLZXllZCh2YWx1ZSk7XG5yZXNvbHZlZC50cnkgPSAoY2FsbGJhY2tPclZhbHVlLCAuLi5hcmdzKSA9PiBQcm9taXNlLnRyeShjYWxsYmFja09yVmFsdWUsIC4uLmFyZ3MpLnRoZW4oKHZhbHVlKSA9PiByZXNvbHZlZCh2YWx1ZSwgXCJhbGxcIikpO1xuXG4vLyBzcmMvdXRpbHMvUHJvbWlzZVV0aWxzLnRzXG52YXIgaXNUaGVuYWJsZSQxID0gKHZhbHVlKSA9PiB2YWx1ZSBpbnN0YW5jZW9mIFByb21pc2UgfHwgdHlwZW9mIHZhbHVlPy50aGVuID09IFwiZnVuY3Rpb25cIjtcbmZ1bmN0aW9uIGFsbEtleWVkKHByb21pc2VzKSB7XG5cdHJldHVybiBQcm9taXNlLmFsbEtleWVkKHByb21pc2VzKTtcbn1cbmZ1bmN0aW9uIGFsbFNldHRsZWRLZXllZChwcm9taXNlcykge1xuXHRyZXR1cm4gUHJvbWlzZS5hbGxTZXR0bGVkS2V5ZWQocHJvbWlzZXMpO1xufVxuZnVuY3Rpb24gY3JlYXRlRGVmZXJyZWQoKSB7XG5cdGxldCByZXNvbHZlO1xuXHRsZXQgcmVqZWN0O1xuXHRsZXQgaXNSZXNvbHZlZCA9IGZhbHNlO1xuXHRsZXQgaXNSZWplY3RlZCA9IGZhbHNlO1xuXHRyZXR1cm4ge1xuXHRcdHByb21pc2U6IG5ldyBQcm9taXNlKChyZXMsIHJlaikgPT4ge1xuXHRcdFx0cmVzb2x2ZSA9ICh2YWx1ZSkgPT4ge1xuXHRcdFx0XHRpZiAoIWlzUmVzb2x2ZWQgJiYgIWlzUmVqZWN0ZWQpIHtcblx0XHRcdFx0XHRpc1Jlc29sdmVkID0gdHJ1ZTtcblx0XHRcdFx0XHRyZXModmFsdWUpO1xuXHRcdFx0XHR9XG5cdFx0XHR9O1xuXHRcdFx0cmVqZWN0ID0gKGVycm9yKSA9PiB7XG5cdFx0XHRcdGlmICghaXNSZXNvbHZlZCAmJiAhaXNSZWplY3RlZCkge1xuXHRcdFx0XHRcdGlzUmVqZWN0ZWQgPSB0cnVlO1xuXHRcdFx0XHRcdHJlaihlcnJvcik7XG5cdFx0XHRcdH1cblx0XHRcdH07XG5cdFx0fSksXG5cdFx0cmVzb2x2ZSxcblx0XHRyZWplY3QsXG5cdFx0Z2V0IGlzUmVzb2x2ZWQoKSB7XG5cdFx0XHRyZXR1cm4gaXNSZXNvbHZlZDtcblx0XHR9LFxuXHRcdGdldCBpc1JlamVjdGVkKCkge1xuXHRcdFx0cmV0dXJuIGlzUmVqZWN0ZWQ7XG5cdFx0fVxuXHR9O1xufVxudmFyIEFzeW5jUXVldWUgPSBjbGFzcyB7XG5cdHF1ZXVlID0gW107XG5cdHByb2Nlc3NpbmcgPSBmYWxzZTtcblx0YXN5bmMgYWRkKG9wZXJhdGlvbikge1xuXHRcdHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG5cdFx0XHR0aGlzLnF1ZXVlLnB1c2goYXN5bmMgKCkgPT4ge1xuXHRcdFx0XHR0cnkge1xuXHRcdFx0XHRcdHJlc29sdmUoYXdhaXQgb3BlcmF0aW9uKCkpO1xuXHRcdFx0XHR9IGNhdGNoIChlcnJvcikge1xuXHRcdFx0XHRcdHJlamVjdChlcnJvcik7XG5cdFx0XHRcdH1cblx0XHRcdH0pO1xuXHRcdFx0dGhpcy5wcm9jZXNzKCk7XG5cdFx0fSk7XG5cdH1cblx0YXN5bmMgcHJvY2VzcygpIHtcblx0XHRpZiAodGhpcy5wcm9jZXNzaW5nIHx8IHRoaXMucXVldWUubGVuZ3RoID09PSAwKSByZXR1cm47XG5cdFx0dGhpcy5wcm9jZXNzaW5nID0gdHJ1ZTtcblx0XHR3aGlsZSAodGhpcy5xdWV1ZS5sZW5ndGggPiAwKSBhd2FpdCB0aGlzLnF1ZXVlLnNoaWZ0KCkoKTtcblx0XHR0aGlzLnByb2Nlc3NpbmcgPSBmYWxzZTtcblx0fVxuXHRnZXQgbGVuZ3RoKCkge1xuXHRcdHJldHVybiB0aGlzLnF1ZXVlLmxlbmd0aDtcblx0fVxuXHRnZXQgaXNQcm9jZXNzaW5nKCkge1xuXHRcdHJldHVybiB0aGlzLnByb2Nlc3Npbmc7XG5cdH1cbn07XG5mdW5jdGlvbiB3aXRoVGltZW91dChwcm9taXNlLCB0aW1lb3V0TXMsIHRpbWVvdXRNZXNzYWdlID0gXCJPcGVyYXRpb24gdGltZWQgb3V0XCIpIHtcblx0Y29uc3QgcGVuZGluZyA9IGlzVGhlbmFibGUkMShwcm9taXNlKSA/IHByb21pc2UgOiByZXNvbHZlZChwcm9taXNlKTtcblx0Y29uc3QgdGltZW91dFByb21pc2UgPSBuZXcgUHJvbWlzZSgoXywgcmVqZWN0KSA9PiB7XG5cdFx0c2V0VGltZW91dCgoKSA9PiByZWplY3QobmV3IEVycm9yKHRpbWVvdXRNZXNzYWdlKSksIHRpbWVvdXRNcyk7XG5cdH0pO1xuXHRyZXR1cm4gUHJvbWlzZS5yYWNlKFtwZW5kaW5nLCB0aW1lb3V0UHJvbWlzZV0pO1xufVxuYXN5bmMgZnVuY3Rpb24gcmV0cnkob3BlcmF0aW9uLCBtYXhSZXRyaWVzID0gMywgaW5pdGlhbERlbGF5ID0gMWUzLCBiYWNrb2ZmTXVsdGlwbGllciA9IDIpIHtcblx0bGV0IGxhc3RFcnJvcjtcblx0Zm9yIChsZXQgYXR0ZW1wdCA9IDA7IGF0dGVtcHQgPD0gbWF4UmV0cmllczsgYXR0ZW1wdCsrKSB0cnkge1xuXHRcdHJldHVybiBhd2FpdCBvcGVyYXRpb24oKTtcblx0fSBjYXRjaCAoZXJyb3IpIHtcblx0XHRsYXN0RXJyb3IgPSBlcnJvcjtcblx0XHRpZiAoYXR0ZW1wdCA8IG1heFJldHJpZXMpIHtcblx0XHRcdGNvbnN0IGRlbGF5ID0gaW5pdGlhbERlbGF5ICogTWF0aC5wb3coYmFja29mZk11bHRpcGxpZXIsIGF0dGVtcHQpO1xuXHRcdFx0YXdhaXQgbmV3IFByb21pc2UoKHJlc29sdmUpID0+IHNldFRpbWVvdXQocmVzb2x2ZSwgZGVsYXkpKTtcblx0XHR9XG5cdH1cblx0dGhyb3cgbGFzdEVycm9yO1xufVxuYXN5bmMgZnVuY3Rpb24gY29uY3VycmVudExpbWl0KG9wZXJhdGlvbnMsIGxpbWl0KSB7XG5cdGNvbnN0IHJlc3VsdHMgPSBbXTtcblx0Y29uc3QgZXhlY3V0aW5nID0gW107XG5cdGZvciAobGV0IGkgPSAwOyBpIDwgb3BlcmF0aW9ucy5sZW5ndGg7IGkrKykge1xuXHRcdGNvbnN0IG9wZXJhdGlvbiA9IG9wZXJhdGlvbnNbaV07XG5cdFx0Y29uc3QgcHJvbWlzZSA9IFByb21pc2UucmVzb2x2ZSgpLnRoZW4oYXN5bmMgKCkgPT4ge1xuXHRcdFx0dHJ5IHtcblx0XHRcdFx0Y29uc3QgcmVzdWx0ID0gYXdhaXQgb3BlcmF0aW9uKCk7XG5cdFx0XHRcdHJlc3VsdHNbaV0gPSByZXN1bHQ7XG5cdFx0XHR9IGNhdGNoIChlcnJvcikge1xuXHRcdFx0XHR0aHJvdyBlcnJvcjtcblx0XHRcdH1cblx0XHR9KTtcblx0XHRyZXN1bHRzW2ldID0gdm9pZCAwO1xuXHRcdGV4ZWN1dGluZy5wdXNoKHByb21pc2UpO1xuXHRcdGlmIChleGVjdXRpbmcubGVuZ3RoID49IGxpbWl0KSB7XG5cdFx0XHRhd2FpdCBQcm9taXNlLnJhY2UoZXhlY3V0aW5nKTtcblx0XHRcdGV4ZWN1dGluZy5zcGxpY2UoZXhlY3V0aW5nLmZpbmRJbmRleCgocCkgPT4gcCA9PT0gcHJvbWlzZSksIDEpO1xuXHRcdH1cblx0fVxuXHRhd2FpdCBQcm9taXNlLmFsbChleGVjdXRpbmcpO1xuXHRyZXR1cm4gcmVzdWx0cztcbn1cblxuLy8gc3JjL3V0aWxzL0NoYW5uZWxVdGlscy50c1xudmFyIENoYW5uZWxSZWdpc3RyeSA9IGNsYXNzIHtcblx0Y2hhbm5lbHMgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xuXHRsaXN0ZW5lcnMgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xuXHRyZWdpc3RlcihuYW1lLCBjaGFubmVsKSB7XG5cdFx0dGhpcy5jaGFubmVscy5zZXQobmFtZSwgY2hhbm5lbCk7XG5cdFx0Y29uc3QgbGlzdGVuZXJzID0gdGhpcy5saXN0ZW5lcnMuZ2V0KG5hbWUpO1xuXHRcdGlmIChsaXN0ZW5lcnMpIGZvciAoY29uc3QgbGlzdGVuZXIgb2YgbGlzdGVuZXJzKSB0cnkge1xuXHRcdFx0bGlzdGVuZXIoY2hhbm5lbCk7XG5cdFx0fSBjYXRjaCAoZXJyb3IpIHtcblx0XHRcdGNvbnNvbGUuZXJyb3IoYFtDaGFubmVsUmVnaXN0cnldIExpc3RlbmVyIGVycm9yIGZvciAke25hbWV9OmAsIGVycm9yKTtcblx0XHR9XG5cdFx0cmV0dXJuIGNoYW5uZWw7XG5cdH1cblx0Z2V0KG5hbWUpIHtcblx0XHRyZXR1cm4gdGhpcy5jaGFubmVscy5nZXQobmFtZSk7XG5cdH1cblx0aGFzKG5hbWUpIHtcblx0XHRyZXR1cm4gdGhpcy5jaGFubmVscy5oYXMobmFtZSk7XG5cdH1cblx0dW5yZWdpc3RlcihuYW1lKSB7XG5cdFx0Y29uc3QgZXhpc3RlZCA9IHRoaXMuY2hhbm5lbHMuZGVsZXRlKG5hbWUpO1xuXHRcdGlmIChleGlzdGVkKSB7XG5cdFx0XHRjb25zdCBsaXN0ZW5lcnMgPSB0aGlzLmxpc3RlbmVycy5nZXQobmFtZSk7XG5cdFx0XHRpZiAobGlzdGVuZXJzKSBmb3IgKGNvbnN0IGxpc3RlbmVyIG9mIGxpc3RlbmVycykgdHJ5IHtcblx0XHRcdFx0bGlzdGVuZXIobnVsbCk7XG5cdFx0XHR9IGNhdGNoIChlcnJvcikge1xuXHRcdFx0XHRjb25zb2xlLmVycm9yKGBbQ2hhbm5lbFJlZ2lzdHJ5XSBVbnJlZ2lzdGVyIGxpc3RlbmVyIGVycm9yIGZvciAke25hbWV9OmAsIGVycm9yKTtcblx0XHRcdH1cblx0XHR9XG5cdFx0cmV0dXJuIGV4aXN0ZWQ7XG5cdH1cblx0b25DaGFubmVsQ2hhbmdlKG5hbWUsIGxpc3RlbmVyKSB7XG5cdFx0aWYgKCF0aGlzLmxpc3RlbmVycy5oYXMobmFtZSkpIHRoaXMubGlzdGVuZXJzLnNldChuYW1lLCAvKiBAX19QVVJFX18gKi8gbmV3IFNldCgpKTtcblx0XHRjb25zdCBsaXN0ZW5lcnMgPSB0aGlzLmxpc3RlbmVycy5nZXQobmFtZSk7XG5cdFx0bGlzdGVuZXJzLmFkZChsaXN0ZW5lcik7XG5cdFx0aWYgKHRoaXMuY2hhbm5lbHMuaGFzKG5hbWUpKSB0cnkge1xuXHRcdFx0bGlzdGVuZXIodGhpcy5jaGFubmVscy5nZXQobmFtZSkpO1xuXHRcdH0gY2F0Y2ggKGVycm9yKSB7XG5cdFx0XHRjb25zb2xlLmVycm9yKGBbQ2hhbm5lbFJlZ2lzdHJ5XSBJbml0aWFsIGxpc3RlbmVyIGVycm9yIGZvciAke25hbWV9OmAsIGVycm9yKTtcblx0XHR9XG5cdFx0cmV0dXJuICgpID0+IHtcblx0XHRcdGxpc3RlbmVycy5kZWxldGUobGlzdGVuZXIpO1xuXHRcdFx0aWYgKGxpc3RlbmVycy5zaXplID09PSAwKSB0aGlzLmxpc3RlbmVycy5kZWxldGUobmFtZSk7XG5cdFx0fTtcblx0fVxuXHRnZXRDaGFubmVsTmFtZXMoKSB7XG5cdFx0cmV0dXJuIEFycmF5LmZyb20odGhpcy5jaGFubmVscy5rZXlzKCkpO1xuXHR9XG5cdGNsZWFyKCkge1xuXHRcdHRoaXMuY2hhbm5lbHMuY2xlYXIoKTtcblx0XHR0aGlzLmxpc3RlbmVycy5jbGVhcigpO1xuXHR9XG59O1xudmFyIGdsb2JhbENoYW5uZWxSZWdpc3RyeSA9IG5ldyBDaGFubmVsUmVnaXN0cnkoKTtcbmZ1bmN0aW9uIGNyZWF0ZUNoYW5uZWxQcm94eShjaGFubmVsLCBtZXRob2RzKSB7XG5cdGNvbnN0IHByb3h5ID0ge307XG5cdGZvciAoY29uc3QgbWV0aG9kIG9mIG1ldGhvZHMpIHByb3h5W21ldGhvZF0gPSAoLi4uYXJncykgPT4ge1xuXHRcdHJldHVybiBjaGFubmVsLnJlcXVlc3QobWV0aG9kLCBhcmdzKTtcblx0fTtcblx0cmV0dXJuIHByb3h5O1xufVxudmFyIENoYW5uZWxIZWFsdGhNb25pdG9yID0gY2xhc3Mge1xuXHRoZWFsdGhDaGVja3MgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xuXHRpbnRlcnZhbHMgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xuXHRoZWFsdGhTdGF0dXMgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xuXHRyZWdpc3RlckhlYWx0aENoZWNrKGNoYW5uZWxOYW1lLCBoZWFsdGhDaGVjaywgaW50ZXJ2YWxNcyA9IDNlNCkge1xuXHRcdHRoaXMuaGVhbHRoQ2hlY2tzLnNldChjaGFubmVsTmFtZSwgaGVhbHRoQ2hlY2spO1xuXHRcdGNvbnN0IGV4aXN0aW5nSW50ZXJ2YWwgPSB0aGlzLmludGVydmFscy5nZXQoY2hhbm5lbE5hbWUpO1xuXHRcdGlmIChleGlzdGluZ0ludGVydmFsKSBjbGVhckludGVydmFsKGV4aXN0aW5nSW50ZXJ2YWwpO1xuXHRcdGNvbnN0IGludGVydmFsID0gc2V0SW50ZXJ2YWwoYXN5bmMgKCkgPT4ge1xuXHRcdFx0dHJ5IHtcblx0XHRcdFx0Y29uc3QgaXNIZWFsdGh5ID0gYXdhaXQgaGVhbHRoQ2hlY2soKTtcblx0XHRcdFx0dGhpcy5oZWFsdGhTdGF0dXMuc2V0KGNoYW5uZWxOYW1lLCBpc0hlYWx0aHkpO1xuXHRcdFx0XHRpZiAoIWlzSGVhbHRoeSkgY29uc29sZS53YXJuKGBbQ2hhbm5lbEhlYWx0aF0gQ2hhbm5lbCAnJHtjaGFubmVsTmFtZX0nIGlzIHVuaGVhbHRoeWApO1xuXHRcdFx0fSBjYXRjaCAoZXJyb3IpIHtcblx0XHRcdFx0Y29uc29sZS5lcnJvcihgW0NoYW5uZWxIZWFsdGhdIEhlYWx0aCBjaGVjayBmYWlsZWQgZm9yICcke2NoYW5uZWxOYW1lfSc6YCwgZXJyb3IpO1xuXHRcdFx0XHR0aGlzLmhlYWx0aFN0YXR1cy5zZXQoY2hhbm5lbE5hbWUsIGZhbHNlKTtcblx0XHRcdH1cblx0XHR9LCBpbnRlcnZhbE1zKTtcblx0XHR0aGlzLmludGVydmFscy5zZXQoY2hhbm5lbE5hbWUsIGludGVydmFsKTtcblx0XHRoZWFsdGhDaGVjaygpLnRoZW4oKGlzSGVhbHRoeSkgPT4ge1xuXHRcdFx0dGhpcy5oZWFsdGhTdGF0dXMuc2V0KGNoYW5uZWxOYW1lLCBpc0hlYWx0aHkpO1xuXHRcdH0pLmNhdGNoKCgpID0+IHtcblx0XHRcdHRoaXMuaGVhbHRoU3RhdHVzLnNldChjaGFubmVsTmFtZSwgZmFsc2UpO1xuXHRcdH0pO1xuXHR9XG5cdGlzSGVhbHRoeShjaGFubmVsTmFtZSkge1xuXHRcdHJldHVybiB0aGlzLmhlYWx0aFN0YXR1cy5nZXQoY2hhbm5lbE5hbWUpID8/IGZhbHNlO1xuXHR9XG5cdGdldEFsbEhlYWx0aFN0YXR1c2VzKCkge1xuXHRcdGNvbnN0IHJlc3VsdCA9IHt9O1xuXHRcdGZvciAoY29uc3QgW25hbWUsIHN0YXR1c10gb2YgdGhpcy5oZWFsdGhTdGF0dXMpIHJlc3VsdFtuYW1lXSA9IHN0YXR1cztcblx0XHRyZXR1cm4gcmVzdWx0O1xuXHR9XG5cdHN0b3BNb25pdG9yaW5nKGNoYW5uZWxOYW1lKSB7XG5cdFx0Y29uc3QgaW50ZXJ2YWwgPSB0aGlzLmludGVydmFscy5nZXQoY2hhbm5lbE5hbWUpO1xuXHRcdGlmIChpbnRlcnZhbCkge1xuXHRcdFx0Y2xlYXJJbnRlcnZhbChpbnRlcnZhbCk7XG5cdFx0XHR0aGlzLmludGVydmFscy5kZWxldGUoY2hhbm5lbE5hbWUpO1xuXHRcdH1cblx0XHR0aGlzLmhlYWx0aENoZWNrcy5kZWxldGUoY2hhbm5lbE5hbWUpO1xuXHRcdHRoaXMuaGVhbHRoU3RhdHVzLmRlbGV0ZShjaGFubmVsTmFtZSk7XG5cdH1cblx0c3RvcEFsbE1vbml0b3JpbmcoKSB7XG5cdFx0Zm9yIChjb25zdCBpbnRlcnZhbCBvZiB0aGlzLmludGVydmFscy52YWx1ZXMoKSkgY2xlYXJJbnRlcnZhbChpbnRlcnZhbCk7XG5cdFx0dGhpcy5pbnRlcnZhbHMuY2xlYXIoKTtcblx0XHR0aGlzLmhlYWx0aENoZWNrcy5jbGVhcigpO1xuXHRcdHRoaXMuaGVhbHRoU3RhdHVzLmNsZWFyKCk7XG5cdH1cbn07XG52YXIgZ2xvYmFsQ2hhbm5lbEhlYWx0aE1vbml0b3IgPSBuZXcgQ2hhbm5lbEhlYWx0aE1vbml0b3IoKTtcblxuLy8gc3JjL3V0aWxzL1Vwc2VydC50c1xudmFyIGdldE9ySW5zZXJ0ID0gKG1hcCwga2V5LCBkZWZhdWx0VmFsdWUgPSAoKSA9PiBudWxsKSA9PiB7XG5cdHJldHVybiBtYXA/LmdldE9ySW5zZXJ0Q29tcHV0ZWQ/LihrZXksICgpID0+IGRlZmF1bHRWYWx1ZT8uKCkpO1xufTtcbnZhciBnZXRPckluc2VydENvbXB1dGVkID0gKG1hcCwga2V5LCBjYWxsYmFja0Z1bmN0aW9uID0gKCkgPT4gbnVsbCkgPT4ge1xuXHRyZXR1cm4gbWFwPy5nZXRPckluc2VydENvbXB1dGVkPy4oa2V5LCBjYWxsYmFja0Z1bmN0aW9uKTtcbn07XG5cbi8vIHNyYy91dGlscy9PYmplY3QudHNcbnZhciBpc0l0ZXJhYmxlID0gKG9iaikgPT4gdHlwZW9mIG9iaj8uW1N5bWJvbC5pdGVyYXRvcl0gPT0gXCJmdW5jdGlvblwiO1xudmFyIGlzS2V5VHlwZSA9IChwcm9wKSA9PiBbXG5cdFwic3ltYm9sXCIsXG5cdFwic3RyaW5nXCIsXG5cdFwibnVtYmVyXCJcbl0uaW5kZXhPZih0eXBlb2YgcHJvcCkgPj0gMDtcbnZhciBpc1ZhbGlkT2JqID0gKG9iaikgPT4ge1xuXHRyZXR1cm4gb2JqICE9IG51bGwgJiYgKHR5cGVvZiBvYmogPT0gXCJmdW5jdGlvblwiIHx8IHR5cGVvZiBvYmogPT0gXCJvYmplY3RcIikgJiYgIShvYmogaW5zdGFuY2VvZiBXZWFrUmVmKTtcbn07XG52YXIgbWVyZ2VCeUtleSA9IChpdGVtcywga2V5ID0gXCJpZFwiKSA9PiB7XG5cdGNvbnN0IGVudHJpZXMgPSBBcnJheS5mcm9tKGl0ZW1zPy52YWx1ZXM/LigpKS5tYXAoKEkpID0+IFtJPy5ba2V5XSwgSV0pO1xuXHRjb25zdCBtYXAgPSBuZXcgTWFwKGVudHJpZXMpO1xuXHRyZXR1cm4gQXJyYXkuZnJvbShtYXA/LnZhbHVlcz8uKCkgfHwgW10pO1xufTtcbnZhciByZW1vdmVFeHRyYSA9ICh0YXJnZXQsIHZhbHVlLCBuYW1lID0gbnVsbCkgPT4ge1xuXHRjb25zdCBleGlzdHMgPSBuYW1lICE9IG51bGwgJiYgKHR5cGVvZiB0YXJnZXQgPT0gXCJvYmplY3RcIiB8fCB0eXBlb2YgdGFyZ2V0ID09IFwiZnVuY3Rpb25cIikgPyB0YXJnZXQ/LltuYW1lXSA/PyB0YXJnZXQgOiB0YXJnZXQ7XG5cdGxldCBlbnRyaWVzID0gW107XG5cdGlmICh2YWx1ZSBpbnN0YW5jZW9mIFNldCB8fCB2YWx1ZSBpbnN0YW5jZW9mIE1hcCB8fCBBcnJheS5pc0FycmF5KHZhbHVlKSB8fCBpc0l0ZXJhYmxlKHZhbHVlKSkgZW50cmllcyA9IChleGlzdHMgaW5zdGFuY2VvZiBTZXQgfHwgZXhpc3RzIGluc3RhbmNlb2YgV2Vha1NldCA/IHZhbHVlPy52YWx1ZXM/LigpIDogdmFsdWU/LmVudHJpZXM/LigpKSB8fCAoQXJyYXkuaXNBcnJheSh2YWx1ZSkgfHwgaXNJdGVyYWJsZSh2YWx1ZSkgPyB2YWx1ZSA6IFtdKTtcblx0ZWxzZSBpZiAodHlwZW9mIHZhbHVlID09IFwib2JqZWN0XCIgfHwgdHlwZW9mIHZhbHVlID09IFwiZnVuY3Rpb25cIikgZW50cmllcyA9IGV4aXN0cyBpbnN0YW5jZW9mIFNldCB8fCBleGlzdHMgaW5zdGFuY2VvZiBXZWFrU2V0ID8gT2JqZWN0LnZhbHVlcyh2YWx1ZSkgOiBPYmplY3QuZW50cmllcyh2YWx1ZSk7XG5cdGxldCBleEVudHJpZXMgPSBbXTtcblx0aWYgKEFycmF5LmlzQXJyYXkoZXhpc3RzKSkgZXhFbnRyaWVzID0gZXhpc3RzLmVudHJpZXMoKTtcblx0ZWxzZSBpZiAoZXhpc3RzIGluc3RhbmNlb2YgTWFwIHx8IGV4aXN0cyBpbnN0YW5jZW9mIFdlYWtNYXApIGV4RW50cmllcyA9IGV4aXN0cz8uZW50cmllcz8uKCk7XG5cdGVsc2UgaWYgKGV4aXN0cyBpbnN0YW5jZW9mIFNldCB8fCBleGlzdHMgaW5zdGFuY2VvZiBXZWFrU2V0KSBleEVudHJpZXMgPSBleGlzdHM/LnZhbHVlcz8uKCk7XG5cdGVsc2UgaWYgKHR5cGVvZiBleGlzdHMgPT0gXCJvYmplY3RcIiB8fCB0eXBlb2YgZXhpc3RzID09IFwiZnVuY3Rpb25cIikgZXhFbnRyaWVzID0gT2JqZWN0LmVudHJpZXMoZXhpc3RzKTtcblx0Y29uc3Qga2V5cyA9IG5ldyBTZXQoQXJyYXkuZnJvbShlbnRyaWVzKS5tYXAoKGUpID0+IGU/LlswXSkpO1xuXHRjb25zdCBleGUgPSBuZXcgU2V0KEFycmF5LmZyb20oZXhFbnRyaWVzKS5tYXAoKGUpID0+IGU/LlswXSkpO1xuXHRjb25zdCBleGNsdWRlID0ga2V5cz8uZGlmZmVyZW5jZT8uKGV4ZSk7XG5cdGlmIChBcnJheS5pc0FycmF5KGV4aXN0cykpIHtcblx0XHRjb25zdCBudyA9IGV4aXN0cy5maWx0ZXIoKF8sIEkpID0+ICFleGNsdWRlLmhhcyhJKSk7XG5cdFx0ZXhpc3RzLnNwbGljZSgwLCBleGlzdHMubGVuZ3RoKTtcblx0XHRleGlzdHMucHVzaCguLi5udyk7XG5cdH0gZWxzZSBpZiAoZXhpc3RzIGluc3RhbmNlb2YgTWFwIHx8IGV4aXN0cyBpbnN0YW5jZW9mIFNldCB8fCBleGlzdHMgaW5zdGFuY2VvZiBXZWFrTWFwIHx8IGV4aXN0cyBpbnN0YW5jZW9mIFdlYWtTZXQpIGZvciAoY29uc3QgayBvZiBleGNsdWRlKSBleGlzdHMuZGVsZXRlKGspO1xuXHRlbHNlIGlmICh0eXBlb2YgZXhpc3RzID09IFwiZnVuY3Rpb25cIiB8fCB0eXBlb2YgZXhpc3RzID09IFwib2JqZWN0XCIpIGZvciAoY29uc3QgayBvZiBleGNsdWRlKSBkZWxldGUgZXhpc3RzW2tdO1xuXHRyZXR1cm4gZXhpc3RzO1xufTtcbnZhciBvYmplY3RBc3NpZ24gPSAodGFyZ2V0LCB2YWx1ZSwgbmFtZSA9IG51bGwsIHJlbW92ZU5vdEV4aXN0cyA9IHRydWUsIG1lcmdlS2V5ID0gXCJpZFwiKSA9PiB7XG5cdGNvbnN0IGV4aXN0cyA9IG5hbWUgIT0gbnVsbCAmJiAodHlwZW9mIHRhcmdldCA9PSBcIm9iamVjdFwiIHx8IHR5cGVvZiB0YXJnZXQgPT0gXCJmdW5jdGlvblwiKSA/IHRhcmdldD8uW25hbWVdID8/IHRhcmdldCA6IHRhcmdldDtcblx0bGV0IGVudHJpZXMgPSBudWxsO1xuXHRpZiAocmVtb3ZlTm90RXhpc3RzKSByZW1vdmVFeHRyYShleGlzdHMsIHZhbHVlKTtcblx0aWYgKHZhbHVlIGluc3RhbmNlb2YgU2V0IHx8IHZhbHVlIGluc3RhbmNlb2YgTWFwIHx8IEFycmF5LmlzQXJyYXkodmFsdWUpIHx8IGlzSXRlcmFibGUodmFsdWUpKSBlbnRyaWVzID0gKGV4aXN0cyBpbnN0YW5jZW9mIFNldCB8fCBleGlzdHMgaW5zdGFuY2VvZiBXZWFrU2V0ID8gdmFsdWU/LnZhbHVlcz8uKCkgOiB2YWx1ZT8uZW50cmllcz8uKCkpIHx8IChBcnJheS5pc0FycmF5KHZhbHVlKSB8fCBpc0l0ZXJhYmxlKHZhbHVlKSA/IHZhbHVlIDogW10pO1xuXHRlbHNlIGlmICh0eXBlb2YgdmFsdWUgPT0gXCJvYmplY3RcIiB8fCB0eXBlb2YgdmFsdWUgPT0gXCJmdW5jdGlvblwiKSBlbnRyaWVzID0gZXhpc3RzIGluc3RhbmNlb2YgU2V0IHx8IGV4aXN0cyBpbnN0YW5jZW9mIFdlYWtTZXQgPyBPYmplY3QudmFsdWVzKHZhbHVlKSA6IE9iamVjdC5lbnRyaWVzKHZhbHVlKTtcblx0aWYgKGV4aXN0cyAmJiBlbnRyaWVzICYmICh0eXBlb2YgZW50cmllcyA9PSBcIm9iamVjdFwiIHx8IHR5cGVvZiBlbnRyaWVzID09IFwiZnVuY3Rpb25cIikpIHtcblx0XHRpZiAoZXhpc3RzIGluc3RhbmNlb2YgTWFwIHx8IGV4aXN0cyBpbnN0YW5jZW9mIFdlYWtNYXApIHtcblx0XHRcdGZvciAoY29uc3QgRSBvZiBlbnRyaWVzKSBleGlzdHMuc2V0KC4uLkUpO1xuXHRcdFx0cmV0dXJuIGV4aXN0cztcblx0XHR9XG5cdFx0aWYgKGV4aXN0cyBpbnN0YW5jZW9mIFNldCB8fCBleGlzdHMgaW5zdGFuY2VvZiBXZWFrU2V0KSB7XG5cdFx0XHRmb3IgKGNvbnN0IEUgb2YgZW50cmllcykge1xuXHRcdFx0XHRjb25zdCBtZXJnZU9iaiA9IEU/LlttZXJnZUtleV0gPyBBcnJheS5mcm9tKGV4aXN0cz8udmFsdWVzPy4oKSB8fCBbXSkuZmluZCgoSSkgPT4gIWlzTm90RXF1YWw/LihJPy5bbWVyZ2VLZXldLCBFPy5bbWVyZ2VLZXldKSkgOiBudWxsO1xuXHRcdFx0XHRpZiAobWVyZ2VPYmogIT0gbnVsbCkgb2JqZWN0QXNzaWduKG1lcmdlT2JqLCBFLCBudWxsLCByZW1vdmVOb3RFeGlzdHMsIG1lcmdlS2V5KTtcblx0XHRcdFx0ZWxzZSBleGlzdHMuYWRkKEUpO1xuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIGV4aXN0cztcblx0XHR9XG5cdFx0aWYgKHR5cGVvZiBleGlzdHMgPT0gXCJvYmplY3RcIiB8fCB0eXBlb2YgZXhpc3RzID09IFwiZnVuY3Rpb25cIikge1xuXHRcdFx0aWYgKEFycmF5LmlzQXJyYXkoZXhpc3RzKSB8fCBpc0l0ZXJhYmxlKGV4aXN0cykpIHtcblx0XHRcdFx0bGV0IEkgPSAwO1xuXHRcdFx0XHRmb3IgKGNvbnN0IEUgb2YgZW50cmllcykgaWYgKEkgPCBleGlzdHMubGVuZ3RoKSBleGlzdHNbSSsrXSA9IEU/LlsxXTtcblx0XHRcdFx0ZWxzZSBleGlzdHM/LnB1c2g/LihFPy5bMV0pO1xuXHRcdFx0XHRyZXR1cm4gZXhpc3RzO1xuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIE9iamVjdC5hc3NpZ24oZXhpc3RzLCBPYmplY3QuZnJvbUVudHJpZXMoWy4uLmVudHJpZXMgfHwgW11dLmZpbHRlcigoSykgPT4gdHlwZW9mIEsgIT0gXCJzeW1ib2xcIikpKTtcblx0XHR9XG5cdH1cblx0aWYgKG5hbWUgIT0gbnVsbCkge1xuXHRcdFJlZmxlY3Quc2V0KHRhcmdldCwgbmFtZSwgdmFsdWUpO1xuXHRcdHJldHVybiB0YXJnZXQ7XG5cdH0gZWxzZSBpZiAodHlwZW9mIHZhbHVlID09IFwib2JqZWN0XCIgfHwgdHlwZW9mIHZhbHVlID09IFwiZnVuY3Rpb25cIikgcmV0dXJuIE9iamVjdC5hc3NpZ24odGFyZ2V0LCB2YWx1ZSk7XG5cdHJldHVybiB2YWx1ZTtcbn07XG52YXIgYmluZEZ4ID0gKHRhcmdldCwgZngpID0+IHtcblx0cmV0dXJuIGJvdW5kQ3R4LmdldE9ySW5zZXJ0KHRhcmdldCwgLyogQF9fUFVSRV9fICovIG5ldyBXZWFrTWFwKCkpLmdldE9ySW5zZXJ0KGZ4LCBmeD8uYmluZD8uKHRhcmdldCkpO1xufTtcbnZhciBiaW5kQ3R4ID0gKHRhcmdldCwgZngpID0+ICh0eXBlb2YgZnggPT0gXCJmdW5jdGlvblwiID8gYmluZEZ4KHRhcmdldCwgZngpIDogZngpID8/IGZ4O1xudmFyIGNhbGxCeVByb3AgPSAodW53cmFwLCBwcm9wLCBjYiwgY3R4KSA9PiB7XG5cdGlmIChwcm9wID09IFN5bWJvbC5pdGVyYXRvcikgcmV0dXJuIGNhbGxCeUFsbFByb3AodW53cmFwLCBjYiwgY3R4KTtcblx0aWYgKHByb3AgPT0gbnVsbCB8fCB0eXBlb2YgcHJvcCA9PSBcInN5bWJvbFwiIHx8IHR5cGVvZiBwcm9wID09IFwib2JqZWN0XCIgfHwgdHlwZW9mIHByb3AgPT0gXCJmdW5jdGlvblwiKSByZXR1cm47XG5cdGNvbnN0IGNhbGxJZk5vdE51bGwgPSAodiwgLi4uYXJncykgPT4ge1xuXHRcdGlmICh2ICE9IG51bGwpIHJldHVybiBjYj8uKHYsIC4uLmFyZ3MpO1xuXHR9O1xuXHRpZiAodW53cmFwIGluc3RhbmNlb2YgTWFwIHx8IHVud3JhcCBpbnN0YW5jZW9mIFdlYWtNYXApIHtcblx0XHRpZiAodW53cmFwLmhhcyhwcm9wKSkgcmV0dXJuIGNhbGxJZk5vdE51bGw/Lih1bndyYXAuZ2V0KHByb3ApLCBwcm9wLCBudWxsLCBcIkBzZXRcIik7XG5cdH0gZWxzZSBpZiAodW53cmFwIGluc3RhbmNlb2YgU2V0IHx8IHVud3JhcCBpbnN0YW5jZW9mIFdlYWtTZXQpIHtcblx0XHRpZiAodW53cmFwLmhhcyhwcm9wKSkgcmV0dXJuIGNhbGxJZk5vdE51bGw/Lihwcm9wLCBwcm9wLCBudWxsLCBcIkBhZGRcIik7XG5cdH0gZWxzZSBpZiAoQXJyYXkuaXNBcnJheSh1bndyYXApICYmIHR5cGVvZiBwcm9wID09IFwic3RyaW5nXCIgJiYgWy4uLnByb3A/Lm1hdGNoQWxsPy4oL15cXGQrJC9nKV0ubGVuZ3RoID09IDEgJiYgTnVtYmVyLmlzSW50ZWdlcih0eXBlb2YgcHJvcCA9PSBcInN0cmluZ1wiID8gcGFyc2VJbnQocHJvcCkgOiBwcm9wKSkge1xuXHRcdGNvbnN0IGluZGV4ID0gdHlwZW9mIHByb3AgPT0gXCJzdHJpbmdcIiA/IHBhcnNlSW50KHByb3ApIDogcHJvcDtcblx0XHRyZXR1cm4gY2FsbElmTm90TnVsbD8uKHVud3JhcD8uW2luZGV4XSwgaW5kZXgsIG51bGwsIFwiQGFkZFwiKTtcblx0fSBlbHNlIGlmICh0eXBlb2YgdW53cmFwID09IFwiZnVuY3Rpb25cIiB8fCB0eXBlb2YgdW53cmFwID09IFwib2JqZWN0XCIpIHJldHVybiBjYWxsSWZOb3ROdWxsPy4odW53cmFwPy5bcHJvcF0sIHByb3AsIG51bGwsIFwiQHNldFwiKTtcbn07XG52YXIgb2JqZWN0QXNzaWduTm90RXF1YWwgPSAoZHN0LCBzcmMgPSB7fSkgPT4ge1xuXHRPYmplY3QuZW50cmllcyhzcmMpPy5mb3JFYWNoPy4oKFtrLCB2XSkgPT4ge1xuXHRcdGlmIChpc05vdEVxdWFsKHYsIGRzdFtrXSkpIGRzdFtrXSA9IHY7XG5cdH0pO1xuXHRyZXR1cm4gZHN0O1xufTtcbnZhciBjYWxsQnlBbGxQcm9wID0gKHVud3JhcCwgY2IsIGN0eCkgPT4ge1xuXHRpZiAodW53cmFwID09IG51bGwpIHJldHVybjtcblx0bGV0IGtleXMgPSBbXTtcblx0aWYgKHVud3JhcCBpbnN0YW5jZW9mIFNldCB8fCB1bndyYXAgaW5zdGFuY2VvZiBNYXAgfHwgdHlwZW9mIHVud3JhcD8ua2V5cyA9PSBcImZ1bmN0aW9uXCIpIHJldHVybiBbLi4udW53cmFwPy5rZXlzPy4oKSB8fCBrZXlzXS5mb3JFYWNoPy4oKHByb3ApID0+IGNhbGxCeVByb3AodW53cmFwLCBwcm9wLCBjYiwgY3R4KSk7XG5cdGlmIChBcnJheS5pc0FycmF5KHVud3JhcCkgfHwgaXNJdGVyYWJsZSh1bndyYXApKSByZXR1cm4gWy4uLnVud3JhcF0uZm9yRWFjaD8uKCh2LCBJKSA9PiBjYWxsQnlQcm9wKHVud3JhcCwgSSwgY2IsIGN0eCkpO1xuXHRpZiAodHlwZW9mIHVud3JhcCA9PSBcIm9iamVjdFwiIHx8IHR5cGVvZiB1bndyYXAgPT0gXCJmdW5jdGlvblwiKSByZXR1cm4gWy4uLk9iamVjdC5rZXlzKHVud3JhcCkgfHwga2V5c10uZm9yRWFjaD8uKChwcm9wKSA9PiBjYWxsQnlQcm9wKHVud3JhcCwgcHJvcCwgY2IsIGN0eCkpO1xufTtcbnZhciBpc09iamVjdE5vdEVxdWFsID0gKGEsIGIpID0+IHtcblx0aWYgKGEgPT0gbnVsbCAmJiBiID09IG51bGwpIHJldHVybiBmYWxzZTtcblx0aWYgKGEgPT0gbnVsbCB8fCBiID09IG51bGwpIHJldHVybiB0cnVlO1xuXHRpZiAoYSBpbnN0YW5jZW9mIE1hcCB8fCBhIGluc3RhbmNlb2YgV2Vha01hcCkgcmV0dXJuIGEuc2l6ZSAhPSBiLnNpemUgfHwgQXJyYXkuZnJvbShhLmVudHJpZXMoKSkuc29tZSgoW2ssIHZdKSA9PiAhYi5oYXMoaykgfHwgIWlzTm90RXF1YWwodiwgYi5nZXQoaykpKTtcblx0aWYgKGEgaW5zdGFuY2VvZiBTZXQgfHwgYSBpbnN0YW5jZW9mIFdlYWtTZXQpIHJldHVybiBhLnNpemUgIT0gYi5zaXplIHx8IEFycmF5LmZyb20oYS52YWx1ZXMoKSkuc29tZSgodikgPT4gIWIuaGFzKHYpKTtcblx0aWYgKEFycmF5LmlzQXJyYXkoYSkgfHwgQXJyYXkuaXNBcnJheShiKSkgcmV0dXJuIGEubGVuZ3RoICE9IGIubGVuZ3RoIHx8IGEuc29tZSgodiwgaSkgPT4gIWlzTm90RXF1YWwodiwgYltpXSkpO1xuXHRpZiAodHlwZW9mIGEgPT0gXCJvYmplY3RcIiB8fCB0eXBlb2YgYiA9PSBcIm9iamVjdFwiKSByZXR1cm4gSlNPTi5zdHJpbmdpZnkoYSkgIT0gSlNPTi5zdHJpbmdpZnkoYik7XG5cdHJldHVybiBhICE9IGI7XG59O1xudmFyIGlzTm90RXF1YWwgPSAoYSwgYikgPT4ge1xuXHRpZiAoYSA9PSBudWxsICYmIGIgPT0gbnVsbCkgcmV0dXJuIGZhbHNlO1xuXHRpZiAoYSA9PSBudWxsIHx8IGIgPT0gbnVsbCkgcmV0dXJuIHRydWU7XG5cdGlmICh0eXBlb2YgYSA9PSBcImJvb2xlYW5cIiAmJiB0eXBlb2YgYiA9PSBcImJvb2xlYW5cIikgcmV0dXJuIGEgIT0gYjtcblx0aWYgKHR5cGVvZiBhID09IFwibnVtYmVyXCIgJiYgdHlwZW9mIGIgPT0gXCJudW1iZXJcIikgcmV0dXJuICEoYSA9PSBiIHx8IE1hdGguYWJzKGEgLSBiKSA8IDFlLTkpO1xuXHRpZiAodHlwZW9mIGEgPT0gXCJzdHJpbmdcIiAmJiB0eXBlb2YgYiA9PSBcInN0cmluZ1wiKSByZXR1cm4gYSAhPSBcIlwiICYmIGIgIT0gXCJcIiAmJiBhICE9IGIgfHwgYSAhPT0gYjtcblx0aWYgKHR5cGVvZiBhICE9IHR5cGVvZiBiKSByZXR1cm4gYSAhPT0gYjtcblx0cmV0dXJuIGEgJiYgYiAmJiBhICE9IGIgfHwgYSAhPT0gYjtcbn07XG52YXIgYm91bmRDdHhTeW1ib2wgPSBTeW1ib2wuZm9yKFwib2JqZWN0LmJvdW5kQ3R4XCIpO1xuZ2xvYmFsVGhpc1tib3VuZEN0eFN5bWJvbF0gPz89IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpO1xudmFyIGJvdW5kQ3R4ID0gZ2xvYmFsVGhpc1tib3VuZEN0eFN5bWJvbF07XG52YXIgaXNBcnJheUludmFsaWRLZXkgPSAoa2V5LCBzcmMpID0+IHtcblx0Y29uc3QgaW52YWxpZEZvckFycmF5ID0ga2V5ID09IG51bGwgfHwga2V5IDwgMCB8fCB0eXBlb2Yga2V5ICE9IFwibnVtYmVyXCIgfHwga2V5ID09IFN5bWJvbC5pdGVyYXRvciB8fCAoc3JjICE9IG51bGwgPyBrZXkgPj0gKHNyYz8ubGVuZ3RoIHx8IDApIDogZmFsc2UpO1xuXHRyZXR1cm4gc3JjICE9IG51bGwgPyBBcnJheS5pc0FycmF5KHNyYykgJiYgaW52YWxpZEZvckFycmF5IDogZmFsc2U7XG59O1xudmFyIGluUHJveHkgPSAvKiBAX19QVVJFX18gKi8gbmV3IFdlYWtNYXAoKTtcbnZhciBjb250ZXh0aWZ5ID0gKHBjLCBuYW1lKSA9PiB7XG5cdHJldHVybiB0eXBlb2YgcGM/LltuYW1lXSA9PSBcImZ1bmN0aW9uXCIgPyBwYz8uW25hbWVdPy5iaW5kPy4ocGMpIDogcGM/LltuYW1lXTtcbn07XG52YXIgZGVlcE9wZXJhdGVBbmRDbG9uZSA9IChvYmosIG9wZXJhdGlvbiwgJHByZXYpID0+IHtcblx0aWYgKEFycmF5LmlzQXJyYXkob2JqKSkge1xuXHRcdGlmIChvYmouZXZlcnkoaXNDYW5KdXN0UmV0dXJuKSkgcmV0dXJuIG9iai5tYXAob3BlcmF0aW9uKTtcblx0XHRyZXR1cm4gb2JqLm1hcCgodmFsdWUsIGluZGV4KSA9PiBkZWVwT3BlcmF0ZUFuZENsb25lKHZhbHVlLCBvcGVyYXRpb24sIFtvYmosIGluZGV4XSkpO1xuXHR9XG5cdGlmIChvYmogaW5zdGFuY2VvZiBNYXApIHtcblx0XHRjb25zdCBlbnRyaWVzID0gQXJyYXkuZnJvbShvYmouZW50cmllcygpKTtcblx0XHRpZiAoZW50cmllcy5tYXAoKFtrZXksIHZhbHVlXSkgPT4gdmFsdWUpLmV2ZXJ5KGlzQ2FuSnVzdFJldHVybikpIHJldHVybiBuZXcgTWFwKGVudHJpZXMubWFwKChba2V5LCB2YWx1ZV0pID0+IFtrZXksIG9wZXJhdGlvbih2YWx1ZSwga2V5LCBvYmopXSkpO1xuXHRcdHJldHVybiBuZXcgTWFwKGVudHJpZXMubWFwKChba2V5LCB2YWx1ZV0pID0+IFtrZXksIGRlZXBPcGVyYXRlQW5kQ2xvbmUodmFsdWUsIG9wZXJhdGlvbiwgW29iaiwga2V5XSldKSk7XG5cdH1cblx0aWYgKG9iaiBpbnN0YW5jZW9mIFNldCkge1xuXHRcdGNvbnN0IGVudHJpZXMgPSBBcnJheS5mcm9tKG9iai5lbnRyaWVzKCkpO1xuXHRcdGNvbnN0IHZhbHVlcyA9IGVudHJpZXMubWFwKChba2V5LCB2YWx1ZV0pID0+IHZhbHVlKTtcblx0XHRpZiAoZW50cmllcy5ldmVyeShpc0Nhbkp1c3RSZXR1cm4pKSByZXR1cm4gbmV3IFNldCh2YWx1ZXMubWFwKG9wZXJhdGlvbikpO1xuXHRcdHJldHVybiBuZXcgU2V0KHZhbHVlcy5tYXAoKHZhbHVlKSA9PiBkZWVwT3BlcmF0ZUFuZENsb25lKHZhbHVlLCBvcGVyYXRpb24sIFtvYmosIHZhbHVlXSkpKTtcblx0fVxuXHRpZiAodHlwZW9mIG9iaiA9PSBcIm9iamVjdFwiICYmIG9iaj8uY29uc3RydWN0b3IgPT0gT2JqZWN0ICYmIE9iamVjdC5wcm90b3R5cGUudG9TdHJpbmcuY2FsbChvYmopID09IFwiW29iamVjdCBPYmplY3RdXCIpIHtcblx0XHRjb25zdCBlbnRyaWVzID0gQXJyYXkuZnJvbShPYmplY3QuZW50cmllcyhvYmopKTtcblx0XHRpZiAoZW50cmllcy5tYXAoKFtrZXksIHZhbHVlXSkgPT4gdmFsdWUpLmV2ZXJ5KGlzQ2FuSnVzdFJldHVybikpIHJldHVybiBPYmplY3QuZnJvbUVudHJpZXMoZW50cmllcy5tYXAoKFtrZXksIHZhbHVlXSkgPT4gW2tleSwgb3BlcmF0aW9uKHZhbHVlLCBrZXksIG9iaildKSk7XG5cdFx0cmV0dXJuIE9iamVjdC5mcm9tRW50cmllcyhlbnRyaWVzLm1hcCgoW2tleSwgdmFsdWVdKSA9PiBba2V5LCBkZWVwT3BlcmF0ZUFuZENsb25lKHZhbHVlLCBvcGVyYXRpb24sIFtvYmosIGtleV0pXSkpO1xuXHR9XG5cdHJldHVybiBvcGVyYXRpb24ob2JqLCAkcHJldj8uWzFdID8/IFwiXCIsICRwcmV2Py5bMF0gPz8gbnVsbCk7XG59O1xudmFyIGJpbmRFdmVudCA9IChvbiwga2V5LCB2YWx1ZSkgPT4ge1xuXHRpZiAob24/LltrZXldICE9IG51bGwpIHtcblx0XHRjb25zdCBleGlzdHMgPSBvbltrZXldO1xuXHRcdGlmIChBcnJheS5pc0FycmF5KHZhbHVlKSkgZXhpc3RzLmFkZCguLi52YWx1ZSk7XG5cdFx0ZWxzZSBpZiAodHlwZW9mIHZhbHVlID09IFwiZnVuY3Rpb25cIikgZXhpc3RzLmFkZCh2YWx1ZSk7XG5cdFx0cmV0dXJuIG9uO1xuXHR9XG5cdG9uW2tleV0gPz89IEFycmF5LmlzQXJyYXkodmFsdWUpID8gbmV3IFNldCh2YWx1ZSkgOiB0eXBlb2YgdmFsdWUgPT0gXCJmdW5jdGlvblwiID8gLyogQF9fUFVSRV9fICovIG5ldyBTZXQoW3ZhbHVlXSkgOiB2YWx1ZTtcblx0cmV0dXJuIG9uO1xufTtcblxuLy8gc3JjL3V0aWxzL1Byb21pc2VkLnRzXG52YXIgcmVzb2x2ZWRTeW1ib2wgPSBTeW1ib2wuZm9yKFwiQHJlc29sdmVkLXByb21pc2VcIik7XG52YXIgaGFuZGxlZFN5bWJvbCA9IFN5bWJvbC5mb3IoXCJAaGFuZGxlZC1wcm9taXNlXCIpO1xuZ2xvYmFsVGhpc1tyZXNvbHZlZFN5bWJvbF0gPz89IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpO1xuZ2xvYmFsVGhpc1toYW5kbGVkU3ltYm9sXSA/Pz0gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrTWFwKCk7XG52YXIgcmVzb2x2ZWRNYXAgPSBnbG9iYWxUaGlzW3Jlc29sdmVkU3ltYm9sXTtcbnZhciBoYW5kbGVkTWFwID0gZ2xvYmFsVGhpc1toYW5kbGVkU3ltYm9sXTtcbnZhciAkZXh0cmFjdEtleSQgPSBTeW1ib2wuZm9yKFwiQGV4dHJhY3RcIik7XG52YXIgaXNUaGVuYWJsZSA9ICh2YWx1ZSkgPT4gdmFsdWUgaW5zdGFuY2VvZiBQcm9taXNlIHx8IHR5cGVvZiB2YWx1ZT8udGhlbiA9PSBcImZ1bmN0aW9uXCI7XG52YXIgYWN0V2l0aCA9IChwcm9taXNlT3JQbGFpbiwgY2IpID0+IHtcblx0aWYgKGlzVGhlbmFibGUocHJvbWlzZU9yUGxhaW4pKSB7XG5cdFx0aWYgKHJlc29sdmVkTWFwPy5oYXM/Lihwcm9taXNlT3JQbGFpbikpIHJldHVybiBjYihyZXNvbHZlZE1hcD8uZ2V0Py4ocHJvbWlzZU9yUGxhaW4pKTtcblx0XHRyZXR1cm4gUHJvbWlzZS50cnk/Lihhc3luYyAoKSA9PiB7XG5cdFx0XHRjb25zdCBpdGVtID0gYXdhaXQgcHJvbWlzZU9yUGxhaW47XG5cdFx0XHRyZXNvbHZlZE1hcD8uc2V0Py4ocHJvbWlzZU9yUGxhaW4sIGl0ZW0pO1xuXHRcdFx0cmV0dXJuIGl0ZW07XG5cdFx0fSk/LnRoZW4/LihjYik7XG5cdH1cblx0cmV0dXJuIGNiKHByb21pc2VPclBsYWluKTtcbn07XG52YXIgUHJvbWlzZUhhbmRsZXIgPSBjbGFzcyB7XG5cdCNyZXNvbHZlO1xuXHQjcmVqZWN0O1xuXHRjb25zdHJ1Y3RvcihyZXNvbHZlLCByZWplY3QpIHtcblx0XHR0aGlzLiNyZXNvbHZlID0gcmVzb2x2ZTtcblx0XHR0aGlzLiNyZWplY3QgPSByZWplY3Q7XG5cdH1cblx0ZGVmaW5lUHJvcGVydHkodGFyZ2V0LCBwcm9wLCBkZXNjcmlwdG9yKSB7XG5cdFx0aWYgKHVud3JhcCh0YXJnZXQpIGluc3RhbmNlb2YgUHJvbWlzZSkgcmV0dXJuIFJlZmxlY3QuZGVmaW5lUHJvcGVydHkodGFyZ2V0LCBwcm9wLCBkZXNjcmlwdG9yKTtcblx0XHRyZXR1cm4gYWN0V2l0aCh1bndyYXAodGFyZ2V0KSwgKG9iaikgPT4gUmVmbGVjdC5kZWZpbmVQcm9wZXJ0eShvYmosIHByb3AsIGRlc2NyaXB0b3IpKTtcblx0fVxuXHRkZWxldGVQcm9wZXJ0eSh0YXJnZXQsIHByb3ApIHtcblx0XHRpZiAodW53cmFwKHRhcmdldCkgaW5zdGFuY2VvZiBQcm9taXNlKSByZXR1cm4gUmVmbGVjdC5kZWxldGVQcm9wZXJ0eSh0YXJnZXQsIHByb3ApO1xuXHRcdHJldHVybiBhY3RXaXRoKHVud3JhcCh0YXJnZXQpLCAob2JqKSA9PiBSZWZsZWN0LmRlbGV0ZVByb3BlcnR5KG9iaiwgcHJvcCkpO1xuXHR9XG5cdGdldFByb3RvdHlwZU9mKHRhcmdldCkge1xuXHRcdGlmICh1bndyYXAodGFyZ2V0KSBpbnN0YW5jZW9mIFByb21pc2UpIHJldHVybiBSZWZsZWN0LmdldFByb3RvdHlwZU9mKHRhcmdldCk7XG5cdFx0cmV0dXJuIGFjdFdpdGgodW53cmFwKHRhcmdldCksIChvYmopID0+IFJlZmxlY3QuZ2V0UHJvdG90eXBlT2Yob2JqKSk7XG5cdH1cblx0c2V0UHJvdG90eXBlT2YodGFyZ2V0LCBwcm90bykge1xuXHRcdGlmICh1bndyYXAodGFyZ2V0KSBpbnN0YW5jZW9mIFByb21pc2UpIHJldHVybiBSZWZsZWN0LnNldFByb3RvdHlwZU9mKHRhcmdldCwgcHJvdG8pO1xuXHRcdHJldHVybiBhY3RXaXRoKHVud3JhcCh0YXJnZXQpLCAob2JqKSA9PiBSZWZsZWN0LnNldFByb3RvdHlwZU9mKG9iaiwgcHJvdG8pKTtcblx0fVxuXHRpc0V4dGVuc2libGUodGFyZ2V0KSB7XG5cdFx0aWYgKHVud3JhcCh0YXJnZXQpIGluc3RhbmNlb2YgUHJvbWlzZSkgcmV0dXJuIFJlZmxlY3QuaXNFeHRlbnNpYmxlKHRhcmdldCk7XG5cdFx0cmV0dXJuIGFjdFdpdGgodW53cmFwKHRhcmdldCksIChvYmopID0+IFJlZmxlY3QuaXNFeHRlbnNpYmxlKG9iaikpO1xuXHR9XG5cdHByZXZlbnRFeHRlbnNpb25zKHRhcmdldCkge1xuXHRcdGlmICh1bndyYXAodGFyZ2V0KSBpbnN0YW5jZW9mIFByb21pc2UpIHJldHVybiBSZWZsZWN0Lm93bktleXModGFyZ2V0KTtcblx0XHRyZXR1cm4gYWN0V2l0aCh1bndyYXAodGFyZ2V0KSwgKG9iaikgPT4gUmVmbGVjdC5wcmV2ZW50RXh0ZW5zaW9ucyhvYmopKTtcblx0fVxuXHRvd25LZXlzKHRhcmdldCkge1xuXHRcdGNvbnN0IHV3cCA9IHVud3JhcCh0YXJnZXQpO1xuXHRcdGlmICh1d3AgaW5zdGFuY2VvZiBQcm9taXNlKSByZXR1cm4gT2JqZWN0LmtleXModXdwKTtcblx0XHRyZXR1cm4gYWN0V2l0aCh1d3AsIChvYmopID0+IHtcblx0XHRcdHJldHVybiAodHlwZW9mIG9iaiA9PSBcIm9iamVjdFwiIHx8IHR5cGVvZiBvYmogPT0gXCJmdW5jdGlvblwiKSAmJiBvYmogIT0gbnVsbCA/IE9iamVjdC5rZXlzKG9iaikgOiBbXTtcblx0XHR9KSA/PyBbXTtcblx0fVxuXHRnZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IodGFyZ2V0LCBwcm9wKSB7XG5cdFx0aWYgKHVud3JhcCh0YXJnZXQpIGluc3RhbmNlb2YgUHJvbWlzZSkgcmV0dXJuIFJlZmxlY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yKHRhcmdldCwgcHJvcCk7XG5cdFx0cmV0dXJuIGFjdFdpdGgodW53cmFwKHRhcmdldCksIChvYmopID0+IFJlZmxlY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yKG9iaiwgcHJvcCkpO1xuXHR9XG5cdGNvbnN0cnVjdCh0YXJnZXQsIGFyZ3MsIG5ld1RhcmdldCkge1xuXHRcdHJldHVybiBhY3RXaXRoKHVud3JhcCh0YXJnZXQpLCAoY3QpID0+IFJlZmxlY3QuY29uc3RydWN0KGN0LCBhcmdzLCBuZXdUYXJnZXQpKTtcblx0fVxuXHRoYXModGFyZ2V0LCBwcm9wKSB7XG5cdFx0aWYgKHVud3JhcCh0YXJnZXQpIGluc3RhbmNlb2YgUHJvbWlzZSkgcmV0dXJuIFJlZmxlY3QuaGFzKHRhcmdldCwgcHJvcCk7XG5cdFx0cmV0dXJuIGFjdFdpdGgodW53cmFwKHRhcmdldCksIChvYmopID0+IFJlZmxlY3QuaGFzKG9iaiwgcHJvcCkpO1xuXHR9XG5cdGdldCh0YXJnZXQsIHByb3AsIHJlY2VpdmVyKSB7XG5cdFx0dGFyZ2V0ID0gdW53cmFwKHRhcmdldCk7XG5cdFx0aWYgKHByb3AgPT0gXCJwcm9taXNlXCIpIHJldHVybiB0YXJnZXQ7XG5cdFx0aWYgKHByb3AgPT0gXCJyZXNvbHZlXCIgJiYgdGhpcy4jcmVzb2x2ZSkgcmV0dXJuICguLi5hcmdzKSA9PiB7XG5cdFx0XHRjb25zdCByZXN1bHQgPSB0aGlzLiNyZXNvbHZlPy4oLi4uYXJncyk7XG5cdFx0XHR0aGlzLiNyZXNvbHZlID0gbnVsbDtcblx0XHRcdHJldHVybiByZXN1bHQ7XG5cdFx0fTtcblx0XHRpZiAocHJvcCA9PSBcInJlamVjdFwiICYmIHRoaXMuI3JlamVjdCkgcmV0dXJuICguLi5hcmdzKSA9PiB7XG5cdFx0XHRjb25zdCByZXN1bHQgPSB0aGlzLiNyZWplY3Q/LiguLi5hcmdzKTtcblx0XHRcdHRoaXMuI3JlamVjdCA9IG51bGw7XG5cdFx0XHRyZXR1cm4gcmVzdWx0O1xuXHRcdH07XG5cdFx0aWYgKHByb3AgPT0gXCJ0aGVuXCIgfHwgcHJvcCA9PSBcImNhdGNoXCIgfHwgcHJvcCA9PSBcImZpbmFsbHlcIikge1xuXHRcdFx0aWYgKHRhcmdldCBpbnN0YW5jZW9mIFByb21pc2UpIHJldHVybiB0YXJnZXQ/Lltwcm9wXT8uYmluZD8uKHRhcmdldCk7XG5cdFx0XHRlbHNlIHtcblx0XHRcdFx0Y29uc3QgJHRtcCA9IFByb21pc2UudHJ5KCgpID0+IHRhcmdldCk7XG5cdFx0XHRcdHJldHVybiAkdG1wPy5bcHJvcF0/LmJpbmQ/LigkdG1wKTtcblx0XHRcdH1cblx0XHR9XG5cdFx0bGV0IHJlc3VsdCA9IHZvaWQgMDtcblx0XHRpZiAocmVzb2x2ZWRNYXA/Lmhhcz8uKHRhcmdldCkgJiYgKHJlc3VsdCA9IHJlc29sdmVkTWFwPy5nZXQ/Lih0YXJnZXQpKT8uW3Byb3BdICE9IG51bGwpIHJlc3VsdCA9IHJlc29sdmVkTWFwPy5nZXQ/Lih0YXJnZXQpPy5bcHJvcF07XG5cdFx0ZWxzZSByZXN1bHQgPSBQcm9taXNlZChhY3RXaXRoKHRhcmdldCwgYXN5bmMgKG9iaikgPT4ge1xuXHRcdFx0aWYgKHVud3JhcChvYmopIGluc3RhbmNlb2YgUHJvbWlzZSkgcmV0dXJuIFJlZmxlY3QuZ2V0KG9iaiwgcHJvcCwgcmVjZWl2ZXIpO1xuXHRcdFx0aWYgKGlzUHJpbWl0aXZlKG9iaikpIHJldHVybiBwcm9wID09IFN5bWJvbC50b1ByaW1pdGl2ZSB8fCBwcm9wID09IFN5bWJvbC50b1N0cmluZ1RhZyA/IG9iaiA6IHZvaWQgMDtcblx0XHRcdGxldCB2YWx1ZSA9IHZvaWQgMDtcblx0XHRcdHRyeSB7XG5cdFx0XHRcdHZhbHVlID0gUmVmbGVjdC5nZXQob2JqLCBwcm9wLCByZWNlaXZlcik7XG5cdFx0XHR9IGNhdGNoIChlKSB7XG5cdFx0XHRcdHZhbHVlID0gdGFyZ2V0Py5bcHJvcF07XG5cdFx0XHR9XG5cdFx0XHRpZiAodHlwZW9mIHZhbHVlID09IFwiZnVuY3Rpb25cIikgcmV0dXJuIHZhbHVlPy5iaW5kPy4ob2JqKTtcblx0XHRcdHJldHVybiB2YWx1ZTtcblx0XHR9KSk7XG5cdFx0aWYgKHByb3AgPT0gU3ltYm9sLnRvU3RyaW5nVGFnKSB7XG5cdFx0XHRpZiAoaXNQcmltaXRpdmUocmVzdWx0KSkgcmV0dXJuIFN0cmluZyhyZXN1bHQgPz8gXCJcIikgfHwgXCJcIjtcblx0XHRcdHJldHVybiByZXN1bHQ/LltTeW1ib2wudG9TdHJpbmdUYWddPy4oKSB8fCBTdHJpbmcocmVzdWx0ID8/IFwiXCIpIHx8IFwiXCI7XG5cdFx0fVxuXHRcdGlmIChwcm9wID09IFN5bWJvbC50b1ByaW1pdGl2ZSkgcmV0dXJuIChoaW50KSA9PiB7XG5cdFx0XHRpZiAoaXNQcmltaXRpdmUocmVzdWx0KSkgcmV0dXJuIHRyeVBhcnNlQnlIaW50KHJlc3VsdCwgaGludCk7XG5cdFx0fTtcblx0XHRyZXR1cm4gcmVzdWx0O1xuXHR9XG5cdHNldCh0YXJnZXQsIHByb3AsIHZhbHVlKSB7XG5cdFx0cmV0dXJuIGFjdFdpdGgodW53cmFwKHRhcmdldCksIChvYmopID0+IFJlZmxlY3Quc2V0KG9iaiwgcHJvcCwgdmFsdWUpKTtcblx0fVxuXHRhcHBseSh0YXJnZXQsIHRoaXNBcmcsIGFyZ3MpIHtcblx0XHRpZiAodGhpcy4jcmVzb2x2ZSkge1xuXHRcdFx0Y29uc3QgcmVzdWx0ID0gdGhpcy4jcmVzb2x2ZT8uKC4uLmFyZ3MpO1xuXHRcdFx0dGhpcy4jcmVzb2x2ZSA9IG51bGw7XG5cdFx0XHRyZXR1cm4gcmVzdWx0O1xuXHRcdH1cblx0XHRyZXR1cm4gYWN0V2l0aCh1bndyYXAodGFyZ2V0LCB0aGlzLiNyZXNvbHZlKSwgKG9iaikgPT4ge1xuXHRcdFx0aWYgKHR5cGVvZiBvYmogPT0gXCJmdW5jdGlvblwiKSB7XG5cdFx0XHRcdGlmICh1bndyYXAob2JqKSBpbnN0YW5jZW9mIFByb21pc2UpIHJldHVybiBSZWZsZWN0LmFwcGx5KG9iaiwgdGhpc0FyZywgYXJncyk7XG5cdFx0XHRcdHJldHVybiBSZWZsZWN0LmFwcGx5KG9iaiwgdGhpc0FyZywgYXJncyk7XG5cdFx0XHR9XG5cdFx0fSk7XG5cdH1cbn07XG5mdW5jdGlvbiBQcm9taXNlZChwcm9taXNlLCByZXNvbHZlLCByZWplY3QpIHtcblx0aWYgKHByb21pc2UgIT0gbnVsbCAmJiB0eXBlb2YgcHJvbWlzZT8ucmVzb2x2ZWQgPT0gXCJmdW5jdGlvblwiICYmIHByb21pc2VbJGV4dHJhY3RLZXkkXSAhPSBudWxsICYmIGhhc1BlbmRpbmdQcm9taXNlcyhwcm9taXNlKSkgcmV0dXJuIFByb21pc2VkKHByb21pc2UucmVzb2x2ZWQoKSwgcmVzb2x2ZSwgcmVqZWN0KTtcblx0aWYgKCFpc1RoZW5hYmxlKHByb21pc2UpICYmIGhhc1BlbmRpbmdQcm9taXNlcyhwcm9taXNlKSkgcmV0dXJuIFByb21pc2VkKHJlc29sdmVkKHByb21pc2UpLCByZXNvbHZlLCByZWplY3QpO1xuXHRpZiAoIWlzVGhlbmFibGUocHJvbWlzZSkpIHJldHVybiBwcm9taXNlO1xuXHRpZiAocmVzb2x2ZWRNYXA/Lmhhcz8uKHByb21pc2UpKSByZXR1cm4gcmVzb2x2ZWRNYXA/LmdldD8uKHByb21pc2UpO1xuXHRpZiAoIWhhbmRsZWRNYXA/Lmhhcz8uKHByb21pc2UpKSBwcm9taXNlPy50aGVuPy4oKGl0ZW0pID0+IHJlc29sdmVkTWFwPy5zZXQ/Lihwcm9taXNlLCBpdGVtKSk7XG5cdHJldHVybiBoYW5kbGVkTWFwLmdldE9ySW5zZXJ0Q29tcHV0ZWQocHJvbWlzZSwgKCkgPT4gbmV3IFByb3h5KGZpeEZ4KHByb21pc2UpLCBuZXcgUHJvbWlzZUhhbmRsZXIocmVzb2x2ZSwgcmVqZWN0KSkpO1xufVxuUHJvbWlzZWQuYWxsS2V5ZWQgPSBmdW5jdGlvbihwcm9taXNlcywgcmVzb2x2ZSwgcmVqZWN0KSB7XG5cdHJldHVybiBQcm9taXNlZChQcm9taXNlLmFsbEtleWVkKHByb21pc2VzKSwgcmVzb2x2ZSwgcmVqZWN0KTtcbn07XG5Qcm9taXNlZC5hbGxTZXR0bGVkS2V5ZWQgPSBmdW5jdGlvbihwcm9taXNlcywgcmVzb2x2ZSwgcmVqZWN0KSB7XG5cdHJldHVybiBQcm9taXNlZChQcm9taXNlLmFsbFNldHRsZWRLZXllZChwcm9taXNlcyksIHJlc29sdmUsIHJlamVjdCk7XG59O1xuXG4vLyBzcmMvdXRpbHMvV1JlZi50c1xudmFyIGV4aXN0c01hcCA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpO1xudmFyIFdlYWtSZWZQcm94eUhhbmRsZXIgPSBjbGFzcyB7XG5cdF9kZXJlZih0YXJnZXQpIHtcblx0XHRyZXR1cm4gdGFyZ2V0IGluc3RhbmNlb2YgV2Vha1JlZiB8fCB0eXBlb2YgdGFyZ2V0Py5kZXJlZiA9PSBcImZ1bmN0aW9uXCIgPyB0YXJnZXQ/LmRlcmVmPy4oKSA6IHRhcmdldDtcblx0fVxuXHRnZXQodGcsIHByb3AsIF9yZWNlaXZlcikge1xuXHRcdGNvbnN0IG9iaiA9IHRoaXMuX2RlcmVmKHRnKSwgdmFsdWUgPSBvYmo/Lltwcm9wXTtcblx0XHRpZiAoKHByb3AgPT0gXCJlbGVtZW50XCIgfHwgcHJvcCA9PSBcInZhbHVlXCIpICYmIG9iaiAmJiAodmFsdWUgPT0gbnVsbCB8fCAhKHByb3AgaW4gb2JqKSkpIHJldHVybiBvYmo7XG5cdFx0aWYgKHByb3AgPT0gXCJkZXJlZlwiKSByZXR1cm4gKCkgPT4gdGhpcy5fZGVyZWYodGcpO1xuXHRcdGlmICh0eXBlb2YgdmFsdWUgPT0gXCJmdW5jdGlvblwiKSByZXR1cm4gKC4uLmFyZ3MpID0+IHtcblx0XHRcdHJldHVybiB0aGlzLl9kZXJlZih0Zyk/Lltwcm9wXT8uKC4uLmFyZ3MpO1xuXHRcdH07XG5cdFx0cmV0dXJuIHZhbHVlO1xuXHR9XG5cdHNldCh0ZywgcHJvcCwgdmFsdWUsIF9yZWNlaXZlcikge1xuXHRcdGNvbnN0IG9iaiA9IHRoaXMuX2RlcmVmKHRnKTtcblx0XHRpZiAob2JqKSByZXR1cm4gUmVmbGVjdC5zZXQob2JqLCBwcm9wLCB2YWx1ZSk7XG5cdFx0cmV0dXJuIHRydWU7XG5cdH1cblx0aGFzKHRnLCBwcm9wKSB7XG5cdFx0Y29uc3Qgb2JqID0gdGhpcy5fZGVyZWYodGcpO1xuXHRcdGlmICghb2JqKSByZXR1cm4gZmFsc2U7XG5cdFx0cmV0dXJuIHByb3AgaW4gb2JqO1xuXHR9XG5cdG93bktleXModGcpIHtcblx0XHRjb25zdCBvYmogPSB0aGlzLl9kZXJlZih0Zyk7XG5cdFx0aWYgKCFvYmopIHJldHVybiBbXTtcblx0XHRyZXR1cm4gUmVmbGVjdC5vd25LZXlzKG9iaik7XG5cdH1cblx0Z2V0T3duUHJvcGVydHlEZXNjcmlwdG9yKHRnLCBwcm9wKSB7XG5cdFx0Y29uc3Qgb2JqID0gdGhpcy5fZGVyZWYodGcpO1xuXHRcdGlmICghb2JqKSByZXR1cm4gdm9pZCAwO1xuXHRcdHJldHVybiBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yKG9iaiwgcHJvcCk7XG5cdH1cblx0ZGVsZXRlUHJvcGVydHkodGcsIHByb3ApIHtcblx0XHRjb25zdCBvYmogPSB0aGlzLl9kZXJlZih0Zyk7XG5cdFx0aWYgKCFvYmopIHJldHVybiB0cnVlO1xuXHRcdHJldHVybiBSZWZsZWN0LmRlbGV0ZVByb3BlcnR5KG9iaiwgcHJvcCk7XG5cdH1cblx0ZGVmaW5lUHJvcGVydHkodGcsIHByb3AsIGRlc2NyaXB0b3IpIHtcblx0XHRjb25zdCBvYmogPSB0aGlzLl9kZXJlZih0Zyk7XG5cdFx0aWYgKCFvYmopIHJldHVybiB0cnVlO1xuXHRcdHJldHVybiBSZWZsZWN0LmRlZmluZVByb3BlcnR5KG9iaiwgcHJvcCwgZGVzY3JpcHRvcik7XG5cdH1cblx0Z2V0UHJvdG90eXBlT2YodGcpIHtcblx0XHRjb25zdCBvYmogPSB0aGlzLl9kZXJlZih0Zyk7XG5cdFx0aWYgKCFvYmopIHJldHVybiBudWxsO1xuXHRcdHJldHVybiBPYmplY3QuZ2V0UHJvdG90eXBlT2Yob2JqKTtcblx0fVxuXHRzZXRQcm90b3R5cGVPZih0ZywgcHJvdG8pIHtcblx0XHRjb25zdCBvYmogPSB0aGlzLl9kZXJlZih0Zyk7XG5cdFx0aWYgKCFvYmopIHJldHVybiB0cnVlO1xuXHRcdHJldHVybiBSZWZsZWN0LnNldFByb3RvdHlwZU9mKG9iaiwgcHJvdG8pO1xuXHR9XG5cdGlzRXh0ZW5zaWJsZSh0Zykge1xuXHRcdGNvbnN0IG9iaiA9IHRoaXMuX2RlcmVmKHRnKTtcblx0XHRpZiAoIW9iaikgcmV0dXJuIGZhbHNlO1xuXHRcdHJldHVybiBSZWZsZWN0LmlzRXh0ZW5zaWJsZShvYmopO1xuXHR9XG5cdHByZXZlbnRFeHRlbnNpb25zKHRnKSB7XG5cdFx0Y29uc3Qgb2JqID0gdGhpcy5fZGVyZWYodGcpO1xuXHRcdGlmICghb2JqKSByZXR1cm4gdHJ1ZTtcblx0XHRyZXR1cm4gUmVmbGVjdC5wcmV2ZW50RXh0ZW5zaW9ucyhvYmopO1xuXHR9XG59O1xuZnVuY3Rpb24gV1JlZih0YXJnZXQpIHtcblx0aWYgKCEodHlwZW9mIHRhcmdldCA9PSBcIm9iamVjdFwiIHx8IHR5cGVvZiB0YXJnZXQgPT0gXCJmdW5jdGlvblwiKSB8fCB0eXBlb2YgdGFyZ2V0ID09IFwic3ltYm9sXCIpIHJldHVybiB0YXJnZXQ7XG5cdGNvbnN0IGlzV2Vha1JlZiA9IHRhcmdldCBpbnN0YW5jZW9mIFdlYWtSZWYgfHwgdHlwZW9mIHRhcmdldD8uZGVyZWYgPT0gXCJmdW5jdGlvblwiO1xuXHR0YXJnZXQgPSBpc1dlYWtSZWYgPyB0YXJnZXQ/LmRlcmVmPy4oKSA6IHRhcmdldDtcblx0aWYgKHRhcmdldCAhPSBudWxsICYmIGV4aXN0c01hcC5oYXModGFyZ2V0KSkgcmV0dXJuIGV4aXN0c01hcC5nZXQodGFyZ2V0KTtcblx0Y29uc3QgaGFuZGxlciA9IG5ldyBXZWFrUmVmUHJveHlIYW5kbGVyKCk7XG5cdGNvbnN0IHBtID0gbmV3IFByb3h5KGlzV2Vha1JlZiA/IHRhcmdldCA6IG5ldyBXZWFrUmVmKHRhcmdldCksIGhhbmRsZXIpO1xuXHRleGlzdHNNYXAuc2V0KHRhcmdldCwgcG0pO1xuXHRyZXR1cm4gcG07XG59XG5cbi8vIHNyYy91dGlscy9Db252ZXJ0LnRzXG52YXIgY3Z0X2NzX3RvX29zID0gKHBvc19pbl9jcywgc2l6ZV9pbl9jcywgb3JfaSA9IDApID0+IHtcblx0Y29uc3Qgc2l6ZV9pbl9vcyA9IFsuLi5zaXplX2luX2NzXTtcblx0Y29uc3QgcG9zX2luX3N3YXAgPSBbLi4ucG9zX2luX2NzXTtcblx0aWYgKG9yX2kgJSAyKSB7XG5cdFx0cG9zX2luX3N3YXAucmV2ZXJzZSgpO1xuXHRcdHNpemVfaW5fb3MucmV2ZXJzZSgpO1xuXHR9XG5cdHJldHVybiBbKG9yX2kgPT0gMCB8fCBvcl9pID09IDMgPyBwb3NfaW5fc3dhcFswXSA6IHNpemVfaW5fb3NbMF0gLSBwb3NfaW5fc3dhcFswXSkgfHwgMCwgKG9yX2kgPT0gMCB8fCBvcl9pID09IDEgPyBwb3NfaW5fc3dhcFsxXSA6IHNpemVfaW5fb3NbMV0gLSBwb3NfaW5fc3dhcFsxXSkgfHwgMF07XG59O1xudmFyIGN2dF9vc190b19jcyA9IChwb3NfaW5fb3MsIHNpemVfaW5fY3MsIG9yX2kgPSAwKSA9PiB7XG5cdGNvbnN0IHNpemVfaW5fb3MgPSBbLi4uc2l6ZV9pbl9jc107XG5cdGNvbnN0IHBvc19pbl9jcCA9IFsuLi5wb3NfaW5fb3NdO1xuXHRpZiAob3JfaSAlIDIpIHNpemVfaW5fb3MucmV2ZXJzZSgpO1xuXHRjb25zdCBwb3NfaW5fY3MgPSBbKG9yX2kgPT0gMCB8fCBvcl9pID09IDMgPyBwb3NfaW5fY3BbMF0gOiBzaXplX2luX29zWzBdIC0gcG9zX2luX2NwWzBdKSB8fCAwLCAob3JfaSA9PSAwIHx8IG9yX2kgPT0gMSA/IHBvc19pbl9jcFsxXSA6IHNpemVfaW5fb3NbMV0gLSBwb3NfaW5fY3BbMV0pIHx8IDBdO1xuXHRpZiAob3JfaSAlIDIpIHBvc19pbl9jcy5yZXZlcnNlKCk7XG5cdHJldHVybiBwb3NfaW5fY3M7XG59O1xudmFyIGN2dF9yZWxfY3NfdG9fb3MgPSAocmVsX2luX2NzLCBvcl9pID0gMCkgPT4ge1xuXHRjb25zdCByZWxfaW5fc3dhcCA9IFsuLi5yZWxfaW5fY3NdO1xuXHRpZiAob3JfaSAlIDIpIHJlbF9pbl9zd2FwLnJldmVyc2UoKTtcblx0cmV0dXJuIFsob3JfaSA9PSAwIHx8IG9yX2kgPT0gMyA/IHJlbF9pbl9zd2FwWzBdIDogLXJlbF9pbl9zd2FwWzBdKSB8fCAwLCAob3JfaSA9PSAwIHx8IG9yX2kgPT0gMSA/IHJlbF9pbl9zd2FwWzFdIDogLXJlbF9pbl9zd2FwWzFdKSB8fCAwXTtcbn07XG52YXIgY3Z0X3JlbF9vc190b19jcyA9IChyZWxfaW5fb3MsIG9yX2kgPSAwKSA9PiB7XG5cdGNvbnN0IHJlbF9pbl9jcCA9IFsuLi5yZWxfaW5fb3NdO1xuXHRjb25zdCBwb3NfaW5fY3MgPSBbKG9yX2kgPT0gMCB8fCBvcl9pID09IDMgPyByZWxfaW5fY3BbMF0gOiAtcmVsX2luX2NwWzBdKSB8fCAwLCAob3JfaSA9PSAwIHx8IG9yX2kgPT0gMSA/IHJlbF9pbl9jcFsxXSA6IC1yZWxfaW5fY3BbMV0pIHx8IDBdO1xuXHRpZiAob3JfaSAlIDIpIHBvc19pbl9jcy5yZXZlcnNlKCk7XG5cdHJldHVybiBwb3NfaW5fY3M7XG59O1xuXG4vLyBzcmMvdXRpbHMvR3JpZEl0ZW1VdGlscy50c1xudmFyIG5vcm1hbGl6ZUdyaWRMYXlvdXQgPSAobGF5b3V0LCBmYWxsYmFjayA9IFs0LCA4XSkgPT4ge1xuXHRpZiAoQXJyYXkuaXNBcnJheShsYXlvdXQpICYmIGxheW91dC5sZW5ndGggPj0gMikgcmV0dXJuIFtNYXRoLm1heCgxLCBNYXRoLmZsb29yKE51bWJlcihsYXlvdXRbMF0pIHx8IGZhbGxiYWNrWzBdKSksIE1hdGgubWF4KDEsIE1hdGguZmxvb3IoTnVtYmVyKGxheW91dFsxXSkgfHwgZmFsbGJhY2tbMV0pKV07XG5cdGlmIChsYXlvdXQgJiYgdHlwZW9mIGxheW91dCA9PT0gXCJvYmplY3RcIikge1xuXHRcdGNvbnN0IG8gPSBsYXlvdXQ7XG5cdFx0cmV0dXJuIFtNYXRoLm1heCgxLCBNYXRoLmZsb29yKE51bWJlcihvLmNvbHVtbnMpIHx8IGZhbGxiYWNrWzBdKSksIE1hdGgubWF4KDEsIE1hdGguZmxvb3IoTnVtYmVyKG8ucm93cykgfHwgZmFsbGJhY2tbMV0pKV07XG5cdH1cblx0cmV0dXJuIFtmYWxsYmFja1swXSwgZmFsbGJhY2tbMV1dO1xufTtcbnZhciBjbGFtcEdyaWRDZWxsVHVwbGUgPSAoY2VsbCwgbGF5b3V0KSA9PiB7XG5cdGNvbnN0IFtjb2xzLCByb3dzXSA9IG5vcm1hbGl6ZUdyaWRMYXlvdXQobGF5b3V0KTtcblx0cmV0dXJuIFtNYXRoLm1heCgwLCBNYXRoLm1pbihjb2xzIC0gMSwgTWF0aC5mbG9vcihOdW1iZXIoY2VsbFswXSkgfHwgMCkpKSwgTWF0aC5tYXgoMCwgTWF0aC5taW4ocm93cyAtIDEsIE1hdGguZmxvb3IoTnVtYmVyKGNlbGxbMV0pIHx8IDApKSldO1xufTtcbnZhciByZXNvbHZlTG9jYWxQb2ludFRvR3JpZENlbGwgPSAobG9jYWxQeCwgc2l6ZSwgbGF5b3V0LCBvcmllbnQsIG9wdGlvbnMpID0+IHtcblx0Y29uc3QgTCA9IG5vcm1hbGl6ZUdyaWRMYXlvdXQobGF5b3V0KTtcblx0Y29uc3QgdyA9IE1hdGgubWF4KDEsIHNpemVbMF0gfHwgMSk7XG5cdGNvbnN0IGggPSBNYXRoLm1heCgxLCBzaXplWzFdIHx8IDEpO1xuXHRjb25zdCBvc0Nvb3JkID0gY3Z0X2NzX3RvX29zKGxvY2FsUHgsIFt3LCBoXSwgb3JpZW50KTtcblx0Y29uc3Qgbm9ybWFsaXplZEFyZ3MgPSB7XG5cdFx0aXRlbTogb3B0aW9ucz8ucmVkaXJlY3Q/Lml0ZW0gPz8geyBpZDogXCJcIiB9LFxuXHRcdGxpc3Q6IG9wdGlvbnM/LnJlZGlyZWN0Py5saXN0ID8/IFtdLFxuXHRcdGl0ZW1zOiBvcHRpb25zPy5yZWRpcmVjdD8uaXRlbXMgPz8gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKSxcblx0XHRsYXlvdXQ6IEwsXG5cdFx0c2l6ZTogW3csIGhdXG5cdH07XG5cdGNvbnN0IHByb2plY3RlZCA9IGNvbnZlcnRPcmllbnRQeFRvQ1gob3NDb29yZCwgbm9ybWFsaXplZEFyZ3MsIG9yaWVudCk7XG5cdGNvbnN0IG5vcm1hbGl6ZWRDZWxsID0gKG9wdGlvbnM/Lm1vZGUgPz8gXCJmbG9vclwiKSA9PT0gXCJyb3VuZFwiID8gW01hdGgucm91bmQocHJvamVjdGVkWzBdKSwgTWF0aC5yb3VuZChwcm9qZWN0ZWRbMV0pXSA6IFtNYXRoLmZsb29yKHByb2plY3RlZFswXSksIE1hdGguZmxvb3IocHJvamVjdGVkWzFdKV07XG5cdGNvbnN0IHJlZGlyZWN0ZWQgPSByZWRpcmVjdENlbGwobm9ybWFsaXplZENlbGwsIG5vcm1hbGl6ZWRBcmdzKTtcblx0cmV0dXJuIGNsYW1wR3JpZENlbGxUdXBsZShyZWRpcmVjdGVkLCBMKTtcbn07XG52YXIgZ3JpZEl0ZW1zQXNBcnJheSA9IChpdGVtcykgPT4ge1xuXHRpZiAoaXRlbXMgPT0gbnVsbCkgcmV0dXJuIFtdO1xuXHRpZiAoQXJyYXkuaXNBcnJheShpdGVtcykpIHJldHVybiBpdGVtcztcblx0aWYgKGl0ZW1zIGluc3RhbmNlb2YgTWFwKSByZXR1cm4gQXJyYXkuZnJvbShpdGVtcy52YWx1ZXMoKSk7XG5cdGlmIChpdGVtcyBpbnN0YW5jZW9mIFNldCkgcmV0dXJuIEFycmF5LmZyb20oaXRlbXMpO1xuXHRpZiAodHlwZW9mIGl0ZW1zW1N5bWJvbC5pdGVyYXRvcl0gPT09IFwiZnVuY3Rpb25cIikgcmV0dXJuIEFycmF5LmZyb20oaXRlbXMpO1xuXHRyZXR1cm4gW107XG59O1xudmFyIGdldFNwYW4gPSAoZWwsIGF4KSA9PiB7XG5cdGNvbnN0IHByb3AgPSBlbC5zdHlsZS5nZXRQcm9wZXJ0eVZhbHVlKFtcIi0tb3gtYy1zcGFuXCIsIFwiLS1veC1yLXNwYW5cIl1bYXhdKSwgZmFjdG9yID0gKHBhcnNlRmxvYXQocHJvcCB8fCBcIjFcIikgfHwgMSkgLSAxO1xuXHRyZXR1cm4gTWF0aC5taW4oTWF0aC5tYXgoZmFjdG9yIC0gMSwgMCksIDEpO1xufTtcbnZhciByZWRpcmVjdENlbGwgPSAoJHByZUNlbGwsIGdyaWRBcmdzKSA9PiB7XG5cdGNvbnN0IGxheW91dCA9IG5vcm1hbGl6ZUdyaWRMYXlvdXQoZ3JpZEFyZ3M/LmxheW91dCA/PyBbNCwgOF0pO1xuXHRjb25zdCBub3JtYWxpemVkQXJncyA9IHtcblx0XHQuLi5ncmlkQXJncyxcblx0XHRsYXlvdXRcblx0fTtcblx0Y29uc3QgaWNvbnMgPSBncmlkSXRlbXNBc0FycmF5KG5vcm1hbGl6ZWRBcmdzPy5pdGVtcyk7XG5cdGNvbnN0IGl0ZW0gPSBub3JtYWxpemVkQXJncz8uaXRlbTtcblx0Y29uc3QgY2hlY2tCdXN5ID0gKGNlbGwpID0+IHtcblx0XHRyZXR1cm4gaWNvbnMuZmlsdGVyKChlKSA9PiAhKGUgPT0gaXRlbSB8fCBpdGVtICE9IG51bGwgJiYgZT8uaWQgPT0gaXRlbS5pZCkpLnNvbWUoKG9uZSkgPT4gKG9uZT8uY2VsbD8uWzBdIHx8IDApID09IChjZWxsWzBdIHx8IDApICYmIChvbmU/LmNlbGw/LlsxXSB8fCAwKSA9PSAoY2VsbFsxXSB8fCAwKSk7XG5cdH07XG5cdGNvbnN0IHByZUNlbGwgPSBbLi4uJHByZUNlbGxdO1xuXHRpZiAoIWNoZWNrQnVzeShwcmVDZWxsKSkgcmV0dXJuIFsuLi5wcmVDZWxsXTtcblx0Y29uc3QgY29sdW1ucyA9IGxheW91dFswXSB8fCA0O1xuXHRjb25zdCByb3dzID0gbGF5b3V0WzFdIHx8IDg7XG5cdGNvbnN0IHN1aXRhYmxlID0gKFtcblx0XHRbcHJlQ2VsbFswXSArIDEsIHByZUNlbGxbMV1dLFxuXHRcdFtwcmVDZWxsWzBdIC0gMSwgcHJlQ2VsbFsxXV0sXG5cdFx0W3ByZUNlbGxbMF0sIHByZUNlbGxbMV0gKyAxXSxcblx0XHRbcHJlQ2VsbFswXSwgcHJlQ2VsbFsxXSAtIDFdXG5cdF0uZmlsdGVyKCh2KSA9PiB7XG5cdFx0cmV0dXJuIHZbMF0gPj0gMCAmJiB2WzBdIDwgY29sdW1ucyAmJiB2WzFdID49IDAgJiYgdlsxXSA8IHJvd3M7XG5cdH0pIHx8IFtdKS5maW5kKCh2KSA9PiAhY2hlY2tCdXN5KHYpKTtcblx0aWYgKHN1aXRhYmxlKSByZXR1cm4gWy4uLnN1aXRhYmxlXTtcblx0bGV0IGV4Y2VlZCA9IDAsIGJ1c3kgPSB0cnVlLCBjb21wID0gWy4uLnByZUNlbGxdO1xuXHR3aGlsZSAoYnVzeSAmJiBleGNlZWQrKyA8IGNvbHVtbnMgKiByb3dzKSB7XG5cdFx0aWYgKCEoYnVzeSA9IGNoZWNrQnVzeShjb21wKSkpIHJldHVybiBbLi4uY29tcF07XG5cdFx0Y29tcFswXSsrO1xuXHRcdGlmIChjb21wWzBdID49IGNvbHVtbnMpIHtcblx0XHRcdGNvbXBbMF0gPSAwO1xuXHRcdFx0Y29tcFsxXSsrO1xuXHRcdFx0aWYgKGNvbXBbMV0gPj0gcm93cykgY29tcFsxXSA9IDA7XG5cdFx0fVxuXHR9XG5cdHJldHVybiBbLi4ucHJlQ2VsbF07XG59O1xudmFyIG1ha2VPcmllbnRJbnNldCA9ICgkb3JpZW50UHgsIGdyaWRBcmdzLCBvcmllbnQgPSAwKSA9PiB7XG5cdGNvbnN0IGJveEluUHggPSBbLi4uZ3JpZEFyZ3Muc2l6ZV07XG5cdGNvbnN0IG9yaWVudFB4ID0gWy4uLiRvcmllbnRQeF07XG5cdGNvbnN0IGxheW91dCA9IG5vcm1hbGl6ZUdyaWRMYXlvdXQoZ3JpZEFyZ3MubGF5b3V0ID8/IFs0LCA4XSk7XG5cdGlmIChvcmllbnQgJSAyKSBib3hJblB4LnJldmVyc2UoKTtcblx0cmV0dXJuIFtyb3VuZE5lYXJlc3Qob3JpZW50UHhbMF0sIGJveEluUHhbMF0gLyBsYXlvdXRbMF0pLCByb3VuZE5lYXJlc3Qob3JpZW50UHhbMV0sIGJveEluUHhbMV0gLyBsYXlvdXRbMV0pXTtcbn07XG52YXIgY29udmVydE9yaWVudFB4VG9DWCA9ICgkb3JpZW50UHgsIGdyaWRBcmdzLCBvcmllbnQgPSAwKSA9PiB7XG5cdGNvbnN0IGJveEluUHggPSBbLi4uZ3JpZEFyZ3Muc2l6ZV07XG5cdGNvbnN0IG9yaWVudFB4ID0gWy4uLiRvcmllbnRQeF07XG5cdGNvbnN0IGxheW91dCA9IG5vcm1hbGl6ZUdyaWRMYXlvdXQoZ3JpZEFyZ3MubGF5b3V0ID8/IFs0LCA4XSk7XG5cdGlmIChvcmllbnQgJSAyKSBib3hJblB4LnJldmVyc2UoKTtcblx0Y29uc3QgZ3JpZFB4VG9DWCA9IFtsYXlvdXRbMF0gLyBib3hJblB4WzBdLCBsYXlvdXRbMV0gLyBib3hJblB4WzFdXTtcblx0cmV0dXJuIFtvcmllbnRQeFswXSAqIGdyaWRQeFRvQ1hbMF0sIG9yaWVudFB4WzFdICogZ3JpZFB4VG9DWFsxXV07XG59O1xudmFyIGZsb29ySW5PcmllbnRQeCA9ICgkb3JpZW50UHgsIGdyaWRBcmdzLCBvcmllbnQgPSAwKSA9PiB7XG5cdGNvbnN0IG9yaWVudFB4ID0gWy4uLiRvcmllbnRQeF07XG5cdGNvbnN0IGJveEluUHggPSBbLi4uZ3JpZEFyZ3Muc2l6ZV07XG5cdGNvbnN0IGxheW91dCA9IG5vcm1hbGl6ZUdyaWRMYXlvdXQoZ3JpZEFyZ3MubGF5b3V0ID8/IFs0LCA4XSk7XG5cdGlmIChvcmllbnQgJSAyKSBib3hJblB4LnJldmVyc2UoKTtcblx0Y29uc3QgaW5Cb3ggPSBbYm94SW5QeFswXSAvIGxheW91dFswXSwgYm94SW5QeFsxXSAvIGxheW91dFsxXV07XG5cdHJldHVybiBbcm91bmROZWFyZXN0KG9yaWVudFB4WzBdLCBpbkJveFswXSksIHJvdW5kTmVhcmVzdChvcmllbnRQeFsxXSwgaW5Cb3hbMV0pXTtcbn07XG52YXIgZmxvb3JJbkNYID0gKCRDWCwgZ3JpZEFyZ3MpID0+IHtcblx0Y29uc3QgbGF5b3V0ID0gbm9ybWFsaXplR3JpZExheW91dChncmlkQXJncy5sYXlvdXQgPz8gWzQsIDhdKTtcblx0cmV0dXJuIFtNYXRoLm1pbihNYXRoLm1heChyb3VuZE5lYXJlc3QoJENYWzBdKSwgMCksIGxheW91dFswXSAtIDEpLCBNYXRoLm1pbihNYXRoLm1heChyb3VuZE5lYXJlc3QoJENYWzFdKSwgMCksIGxheW91dFsxXSAtIDEpXTtcbn07XG52YXIgY2xpZW50U3BhY2VJbk9yaWVudENYID0gKCRjbGllbnRQeCwgZ3JpZEFyZ3MsIG9yaWVudCA9IDApID0+IHtcblx0Y29uc3QgY2xpZW50UHggPSBbLi4uJGNsaWVudFB4XTtcblx0Y29uc3Qgc2l6ZSA9IFsuLi5ncmlkQXJncy5zaXplXTtcblx0Y29uc3QgbGF5b3V0ID0gbm9ybWFsaXplR3JpZExheW91dChncmlkQXJncy5sYXlvdXQgPz8gWzQsIDhdKTtcblx0Y29uc3Qgb3JpZW50UHggPSBjdnRfY3NfdG9fb3MoY2xpZW50UHgsIHNpemUsIG9yaWVudCk7XG5cdGNvbnN0IG9zU2l6ZSA9IG9yaWVudCAlIDIgPyBbc2l6ZVsxXSwgc2l6ZVswXV0gOiBbc2l6ZVswXSwgc2l6ZVsxXV07XG5cdHJldHVybiBbTWF0aC5taW4oTWF0aC5tYXgocm91bmROZWFyZXN0KG9yaWVudFB4WzBdIC8gb3NTaXplWzBdICogbGF5b3V0WzBdLCAxKSwgMCksIGxheW91dFswXSAtIDEpLCBNYXRoLm1pbihNYXRoLm1heChyb3VuZE5lYXJlc3Qob3JpZW50UHhbMV0gLyBvc1NpemVbMV0gKiBsYXlvdXRbMV0sIDEpLCAwKSwgbGF5b3V0WzFdIC0gMSldO1xufTtcblxuLy8gc3JjL3V0aWxzL1VzZXJQYXRoLnRzXG52YXIgbm9ybWFsaXplU2xhc2hlcyA9IChpbnB1dCkgPT4ge1xuXHRjb25zdCB2YWx1ZSA9IFN0cmluZyhpbnB1dCA/PyBcIlwiKS50cmltKCk7XG5cdGlmICghdmFsdWUpIHJldHVybiBcIi9cIjtcblx0cmV0dXJuICh2YWx1ZS5zdGFydHNXaXRoKFwiL1wiKSA/IHZhbHVlIDogYC8ke3ZhbHVlfWApLnJlcGxhY2UoL1xcLysvZywgXCIvXCIpO1xufTtcbnZhciBpc1VzZXJTY29wZVBhdGggPSAoaW5wdXQpID0+IHtcblx0Y29uc3Qgbm9ybWFsaXplZCA9IG5vcm1hbGl6ZVNsYXNoZXMoaW5wdXQpO1xuXHRyZXR1cm4gbm9ybWFsaXplZCA9PT0gXCIvdXNlclwiIHx8IG5vcm1hbGl6ZWQuc3RhcnRzV2l0aChcIi91c2VyL1wiKTtcbn07XG52YXIgc3RyaXBVc2VyU2NvcGVQcmVmaXggPSAoaW5wdXQpID0+IHtcblx0Y29uc3Qgbm9ybWFsaXplZCA9IG5vcm1hbGl6ZVNsYXNoZXMoaW5wdXQpO1xuXHRpZiAobm9ybWFsaXplZCA9PT0gXCIvdXNlclwiKSByZXR1cm4gXCIvXCI7XG5cdGlmIChub3JtYWxpemVkLnN0YXJ0c1dpdGgoXCIvdXNlci9cIikpIHJldHVybiBub3JtYWxpemVkLnNsaWNlKDUpIHx8IFwiL1wiO1xuXHRyZXR1cm4gbm9ybWFsaXplZDtcbn07XG52YXIgdG9Vc2VyUmVsYXRpdmVQYXRoID0gKGlucHV0KSA9PiB7XG5cdHJldHVybiBzdHJpcFVzZXJTY29wZVByZWZpeChpbnB1dCkucmVwbGFjZSgvXlxcLysvLCBcIlwiKTtcbn07XG52YXIgdG9Vc2VyU2NvcGVQYXRoID0gKGlucHV0KSA9PiB7XG5cdGNvbnN0IG5vcm1hbGl6ZWQgPSBub3JtYWxpemVTbGFzaGVzKGlucHV0KTtcblx0aWYgKGlzVXNlclNjb3BlUGF0aChub3JtYWxpemVkKSkgcmV0dXJuIG5vcm1hbGl6ZWQ7XG5cdGlmIChub3JtYWxpemVkID09PSBcIi9cIikgcmV0dXJuIFwiL3VzZXIvXCI7XG5cdHJldHVybiBgL3VzZXIke25vcm1hbGl6ZWR9YDtcbn07XG52YXIgdXNlclBhdGhDYW5kaWRhdGVzID0gKGlucHV0KSA9PiB7XG5cdGNvbnN0IG5vcm1hbGl6ZWQgPSBub3JtYWxpemVTbGFzaGVzKGlucHV0KTtcblx0Y29uc3Qgc3RyaXBwZWQgPSBzdHJpcFVzZXJTY29wZVByZWZpeChub3JtYWxpemVkKTtcblx0aWYgKGlzVXNlclNjb3BlUGF0aChub3JtYWxpemVkKSkgcmV0dXJuIEFycmF5LmZyb20oLyogQF9fUFVSRV9fICovIG5ldyBTZXQoW3N0cmlwcGVkLCBub3JtYWxpemVkXSkpO1xuXHRyZXR1cm4gW3N0cmlwcGVkXTtcbn07XG52YXIgaXNJZGJTY29wZVBhdGggPSAoaW5wdXQpID0+IHtcblx0Y29uc3Qgbm9ybWFsaXplZCA9IG5vcm1hbGl6ZVNsYXNoZXMoaW5wdXQpO1xuXHRyZXR1cm4gbm9ybWFsaXplZCA9PT0gXCIvaWRiXCIgfHwgbm9ybWFsaXplZC5zdGFydHNXaXRoKFwiL2lkYi9cIik7XG59O1xudmFyIHN0cmlwSWRiU2NvcGVQcmVmaXggPSAoaW5wdXQpID0+IHtcblx0Y29uc3Qgbm9ybWFsaXplZCA9IG5vcm1hbGl6ZVNsYXNoZXMoaW5wdXQpO1xuXHRpZiAobm9ybWFsaXplZCA9PT0gXCIvaWRiXCIpIHJldHVybiBcIi9cIjtcblx0aWYgKG5vcm1hbGl6ZWQuc3RhcnRzV2l0aChcIi9pZGIvXCIpKSByZXR1cm4gbm9ybWFsaXplZC5zbGljZSg0KSB8fCBcIi9cIjtcblx0cmV0dXJuIG5vcm1hbGl6ZWQ7XG59O1xudmFyIGlzU3RvcmFnZVNjb3BlUGF0aCA9IChpbnB1dCkgPT4gaXNVc2VyU2NvcGVQYXRoKGlucHV0KSB8fCBpc0lkYlNjb3BlUGF0aChpbnB1dCk7XG52YXIgc3RyaXBTdG9yYWdlU2NvcGVQcmVmaXggPSAoaW5wdXQpID0+IHtcblx0Y29uc3Qgbm9ybWFsaXplZCA9IG5vcm1hbGl6ZVNsYXNoZXMoaW5wdXQpO1xuXHRpZiAoaXNJZGJTY29wZVBhdGgobm9ybWFsaXplZCkpIHJldHVybiBzdHJpcElkYlNjb3BlUHJlZml4KG5vcm1hbGl6ZWQpO1xuXHRyZXR1cm4gc3RyaXBVc2VyU2NvcGVQcmVmaXgobm9ybWFsaXplZCk7XG59O1xudmFyIHN0b3JhZ2VQYXRoQ2FuZGlkYXRlcyA9IChpbnB1dCkgPT4ge1xuXHRjb25zdCBub3JtYWxpemVkID0gbm9ybWFsaXplU2xhc2hlcyhpbnB1dCk7XG5cdGNvbnN0IHN0cmlwcGVkID0gc3RyaXBTdG9yYWdlU2NvcGVQcmVmaXgobm9ybWFsaXplZCk7XG5cdGlmIChpc1N0b3JhZ2VTY29wZVBhdGgobm9ybWFsaXplZCkpIHJldHVybiBBcnJheS5mcm9tKC8qIEBfX1BVUkVfXyAqLyBuZXcgU2V0KFtzdHJpcHBlZCwgbm9ybWFsaXplZF0pKTtcblx0cmV0dXJuIFtzdHJpcHBlZF07XG59O1xuXG4vLyBzcmMvdXRpbHMvTW91bnRlZEZzLnRzXG52YXIgTU9VTlRFRF9GU19FVkVOVCA9IFwic3NyZTpmc1wiO1xudmFyIE1PVU5URURfRlNfSFRUUF9QQVRIID0gXCIvc3NyZS9mc1wiO1xudmFyIE1PVU5URURfRlNfV1NfUEFUSCA9IFwiL3NzcmUvZnMvd3NcIjtcbnZhciBjcmVhdGVNb3VudGVkRnNJZCA9ICgpID0+IHtcblx0dHJ5IHtcblx0XHRpZiAodHlwZW9mIGNyeXB0byAhPT0gXCJ1bmRlZmluZWRcIiAmJiB0eXBlb2YgY3J5cHRvLnJhbmRvbVVVSUQgPT09IFwiZnVuY3Rpb25cIikgcmV0dXJuIGNyeXB0by5yYW5kb21VVUlEKCk7XG5cdH0gY2F0Y2gge31cblx0cmV0dXJuIGBmc18ke0RhdGUubm93KCkudG9TdHJpbmcoMzYpfV8ke01hdGgucmFuZG9tKCkudG9TdHJpbmcoMzYpLnNsaWNlKDIsIDEwKX1gO1xufTtcbnZhciBpc01vdW50ZWRGc1JlcXVlc3QgPSAodmFsdWUpID0+ICEhdmFsdWUgJiYgdHlwZW9mIHZhbHVlID09PSBcIm9iamVjdFwiICYmIHZhbHVlLnQgPT09IFwiZnNcIiAmJiB0eXBlb2YgdmFsdWUub3AgPT09IFwic3RyaW5nXCIgJiYgdHlwZW9mIHZhbHVlLmlkID09PSBcInN0cmluZ1wiO1xudmFyIGlzTW91bnRlZEZzUmVzcG9uc2UgPSAodmFsdWUpID0+ICEhdmFsdWUgJiYgdHlwZW9mIHZhbHVlID09PSBcIm9iamVjdFwiICYmIHZhbHVlLnQgPT09IFwiZnMtcmVzdWx0XCIgJiYgdHlwZW9mIHZhbHVlLmlkID09PSBcInN0cmluZ1wiO1xudmFyIHBhcnNlTW91bnRlZEZzTWVzc2FnZSA9IChyYXcpID0+IHtcblx0bGV0IHZhbHVlID0gcmF3O1xuXHRpZiAodHlwZW9mIHJhdyA9PT0gXCJzdHJpbmdcIikgdHJ5IHtcblx0XHR2YWx1ZSA9IEpTT04ucGFyc2UocmF3KTtcblx0fSBjYXRjaCB7XG5cdFx0cmV0dXJuIG51bGw7XG5cdH1cblx0aWYgKGlzTW91bnRlZEZzUmVxdWVzdCh2YWx1ZSkgfHwgaXNNb3VudGVkRnNSZXNwb25zZSh2YWx1ZSkpIHJldHVybiB2YWx1ZTtcblx0cmV0dXJuIG51bGw7XG59O1xuXG4vLyBzcmMvdXRpbHMvTWFwcGVkLnRzXG52YXIgcmVuZGVyVGFiTmFtZSA9ICh0YWJOYW1lKSA9PiB7XG5cdGlmICghdGFiTmFtZSkgcmV0dXJuIFwiXCI7XG5cdHRhYk5hbWUgPSB0YWJOYW1lPy5yZXBsYWNlPy4oL18vZywgXCIgXCIpIHx8IHRhYk5hbWU7XG5cdHRhYk5hbWUgPSB0YWJOYW1lPy5jaGFyQXQ/LigwKT8udG9VcHBlckNhc2U/LigpICsgdGFiTmFtZT8uc2xpY2U/LigxKSB8fCB0YWJOYW1lO1xuXHRyZXR1cm4gdGFiTmFtZTtcbn07XG52YXIgUkVNT1ZFX0lGX0hBU19TSU1JTEFSID0gKGFycmF5LCBvbGQsIGlkeCA9IC0xLCBzcmNPYmogPSBudWxsKSA9PiB7XG5cdGlmIChhcnJheT8uaW5kZXhPZj8uKG9sZCkgPj0gMCkgYXJyYXkuc3BsaWNlKGFycmF5LmluZGV4T2Yob2xkKSwgMSk7XG5cdGVsc2UgaWYgKGlkeCA+PSAwICYmIGlkeCA8IGFycmF5Py5sZW5ndGgpIGFycmF5LnNwbGljZShpZHgsIDEpO1xufTtcbnZhciBSRU1PVkVfSUZfSEFTID0gKGFycmF5LCBpdGVtKSA9PiB7XG5cdGlmIChhcnJheT8uaW5kZXhPZj8uKGl0ZW0pID49IDApIGFycmF5LnNwbGljZShhcnJheS5pbmRleE9mKGl0ZW0pLCAxKTtcbn07XG52YXIgUFVTSF9PTkNFID0gKGFycmF5LCBpdGVtKSA9PiB7XG5cdGlmIChhcnJheT8uaW5kZXhPZj8uKGl0ZW0pIDwgMCkgYXJyYXkucHVzaChpdGVtKTtcbn07XG52YXIgU1BMSUNFX0lOVE9fT05DRSA9IChhcnJheSwgaXRlbSwgaW5kZXggPSAtMSkgPT4ge1xuXHRpZiAodHlwZW9mIGluZGV4ICE9IFwibnVtYmVyXCIgfHwgaW5kZXggPCAwIHx8IGluZGV4ID49IGFycmF5Py5sZW5ndGgpIFBVU0hfT05DRShhcnJheSwgaXRlbSk7XG5cdGVsc2UgaWYgKHR5cGVvZiBpbmRleCA9PSBcIm51bWJlclwiICYmIGFycmF5Py5pbmRleE9mPy4oaXRlbSkgPCAwKSBhcnJheS5zcGxpY2UoaW5kZXgsIDAsIGl0ZW0pO1xufTtcbnZhciBjYWNoZWRQZXJGaWxlID0gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrTWFwKCk7XG52YXIgY2FjaGVkUGVyRmlsZU5hbWUgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xudmFyIEdFVF9PUl9DQUNIRSA9IGFzeW5jIChmaWxlKSA9PiB7XG5cdGxldCBibG9iID0gbnVsbDtcblx0dHJ5IHtcblx0XHRibG9iID0gYXdhaXQgZmlsZTtcblx0fSBjYXRjaCAoZSkge1xuXHRcdGJsb2IgPSBudWxsO1xuXHRcdGNvbnNvbGUud2FybihlKTtcblx0fVxuXHRpZiAoYmxvYiA9PSBudWxsKSByZXR1cm4gbnVsbDtcblx0aWYgKGNhY2hlZFBlckZpbGUuaGFzKGJsb2IpKSByZXR1cm4gY2FjaGVkUGVyRmlsZS5nZXQoYmxvYik7XG5cdGlmIChibG9iLnR5cGUgIT0gXCJhcHBsaWNhdGlvbi9qc29uXCIpIHJldHVybiBjYWNoZWRQZXJGaWxlLmdldChibG9iKTtcblx0Y29uc3QgcmF3ID0gYXdhaXQgYmxvYi50ZXh0Py4oKT8uY2F0Y2g/Lihjb25zb2xlLndhcm4uYmluZChjb25zb2xlKSkgfHwgXCJ7fVwiO1xuXHRsZXQgb2JqID0ge307XG5cdHRyeSB7XG5cdFx0b2JqID0gSlNPTi5wYXJzZShyYXcpO1xuXHR9IGNhdGNoIChfKSB7XG5cdFx0dHJ5IHtcblx0XHRcdG9iaiA9IEpTT04ucGFyc2UocmF3KTtcblx0XHR9IGNhdGNoIChlKSB7XG5cdFx0XHRjb25zb2xlLndhcm4oZSk7XG5cdFx0fVxuXHR9XG5cdGNhY2hlZFBlckZpbGUuc2V0KGJsb2IsIG9iaik7XG5cdHJldHVybiBvYmo7XG59O1xudmFyIEdFVF9PUl9DQUNIRV9CWV9OQU1FID0gYXN5bmMgKGZpbGVOYW1lLCBmaWxlKSA9PiB7XG5cdGxldCBibG9iID0gbnVsbDtcblx0dHJ5IHtcblx0XHRibG9iID0gYXdhaXQgZmlsZTtcblx0fSBjYXRjaCAoZSkge1xuXHRcdGJsb2IgPSBudWxsO1xuXHRcdGNvbnNvbGUud2FybihlKTtcblx0fVxuXHRpZiAoZmlsZU5hbWUgPT0gbnVsbCkgcmV0dXJuIG51bGw7XG5cdGlmIChjYWNoZWRQZXJGaWxlTmFtZS5oYXMoZmlsZU5hbWUpKSByZXR1cm4gY2FjaGVkUGVyRmlsZU5hbWUuZ2V0KGZpbGVOYW1lKTtcblx0Y29uc3Qgb2JqID0gYmxvYiAhPSBudWxsID8gYXdhaXQgR0VUX09SX0NBQ0hFKGJsb2IpIDogY2FjaGVkUGVyRmlsZU5hbWU/LmdldChmaWxlTmFtZSk7XG5cdGlmIChmaWxlTmFtZSkgY2FjaGVkUGVyRmlsZU5hbWUuc2V0KGZpbGVOYW1lLCBvYmopO1xuXHRyZXR1cm4gb2JqO1xufTtcbnZhciBtZXJnZUJ5RXhpc3RzID0gKGRhdGFSZWYsIHJlZnMpID0+IHtcblx0Y29uc3QgZGF0YU1hcCA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdGRhdGFSZWYuZm9yRWFjaCgoaXRlbSwgaW5kZXgpID0+IHtcblx0XHRpZiAoaXRlbT8ubmFtZSkgZGF0YU1hcC5zZXQoaXRlbS5uYW1lLCB7XG5cdFx0XHRpdGVtLFxuXHRcdFx0aW5kZXhcblx0XHR9KTtcblx0fSk7XG5cdGNvbnN0IHJlZnNNYXAgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xuXHRyZWZzLmZvckVhY2goKHJlZikgPT4ge1xuXHRcdGlmIChyZWY/Lm5hbWUpIHJlZnNNYXAuc2V0KHJlZi5uYW1lLCByZWYpO1xuXHR9KTtcblx0Zm9yIChjb25zdCBbbmFtZSwgeyBpbmRleCB9XSBvZiBkYXRhTWFwKSB7XG5cdFx0Y29uc3QgcmVmID0gcmVmc01hcC5nZXQobmFtZSk7XG5cdFx0aWYgKHJlZikgZGF0YVJlZltpbmRleF0gPSByZWY7XG5cdH1cblx0Zm9yIChjb25zdCBbbmFtZSwgcmVmXSBvZiByZWZzTWFwKSBpZiAoIWRhdGFNYXAuaGFzKG5hbWUpKSBkYXRhUmVmLnB1c2gocmVmKTtcblx0Zm9yIChsZXQgaSA9IGRhdGFSZWYubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcblx0XHRjb25zdCBpdGVtID0gZGF0YVJlZltpXTtcblx0XHRpZiAoaXRlbT8ubmFtZSAmJiAhcmVmc01hcC5oYXMoaXRlbS5uYW1lKSkgZGF0YVJlZi5zcGxpY2UoaSwgMSk7XG5cdH1cblx0ZGF0YVJlZi5zb3J0KChhLCBiKSA9PiBhPy5uYW1lPy5sb2NhbGVDb21wYXJlPy4oYj8ubmFtZSA/PyBcIlwiKSk7XG5cdHJldHVybiBkYXRhUmVmO1xufTtcblxuLy8gc3JjL3V0aWxzL1Bob25lLnRzXG52YXIgUEhPTkVfQ0FORElEQVRFX1JFID0gL1xcKz9cXGRbXFxkXFxzKCkuXFwtXXs0LH1cXGQvZztcbnZhciBFWFRfQ1VUX1JFID0gLyjQtNC+0LFcXC4/fNC00L7Qv1xcLj98ZXh0XFwuP3xleHRlbnNpb24pXFxzKls6I1xcLXhdKlxccypcXGQrLiovaTtcbnZhciBERUZBVUxUX09QVElPTlMgPSB7XG5cdGRlZmF1bHRUcnVuazogXCI4XCIsXG5cdGNvdW50cnlDb2RlOiBcIjdcIixcblx0Y2l0eUNvZGU6IG51bGwsXG5cdHN0cmlwRXh0ZW5zaW9uczogdHJ1ZSxcblx0bWluTG9jYWw6IDUsXG5cdG1heExvY2FsOiA3XG59O1xudmFyIG5vcm1hbGl6ZU9uZSA9IChpbnB1dCwgb3B0aW9ucyA9IHt9KSA9PiB7XG5cdGlmIChpbnB1dCA9PSBudWxsKSByZXR1cm4gbnVsbDtcblx0Y29uc3Qgb3B0cyA9IHtcblx0XHQuLi5ERUZBVUxUX09QVElPTlMsXG5cdFx0Li4ub3B0aW9uc1xuXHR9O1xuXHRsZXQgcyA9IFN0cmluZyhpbnB1dCkudHJpbSgpO1xuXHRpZiAoIXMpIHJldHVybiBudWxsO1xuXHRpZiAob3B0cy5zdHJpcEV4dGVuc2lvbnMpIHMgPSBzLnJlcGxhY2UoRVhUX0NVVF9SRSwgXCJcIik7XG5cdGNvbnN0IGhhc1BsdXNJblN0YXJ0ID0gL15cXCsvLnRlc3Qocyk7XG5cdGxldCBkaWdpdHMgPSBzLnJlcGxhY2UoL1xcRC9nLCBcIlwiKTtcblx0aWYgKCFkaWdpdHMpIHJldHVybiBudWxsO1xuXHRpZiAoaGFzUGx1c0luU3RhcnQgJiYgZGlnaXRzLnN0YXJ0c1dpdGgob3B0cy5jb3VudHJ5Q29kZSkpIGRpZ2l0cyA9IG9wdHMuZGVmYXVsdFRydW5rICsgZGlnaXRzLnNsaWNlKG9wdHMuY291bnRyeUNvZGUubGVuZ3RoKTtcblx0ZWxzZSBpZiAoZGlnaXRzLmxlbmd0aCA9PT0gMTEgJiYgZGlnaXRzLnN0YXJ0c1dpdGgob3B0cy5jb3VudHJ5Q29kZSkpIGRpZ2l0cyA9IG9wdHMuZGVmYXVsdFRydW5rICsgZGlnaXRzLnNsaWNlKDEpO1xuXHRlbHNlIGlmIChkaWdpdHMubGVuZ3RoID09PSAxMCkgZGlnaXRzID0gb3B0cy5kZWZhdWx0VHJ1bmsgKyBkaWdpdHM7XG5cdGVsc2UgaWYgKG9wdHMuY2l0eUNvZGUgJiYgZGlnaXRzLmxlbmd0aCA+PSBvcHRzLm1pbkxvY2FsICYmIGRpZ2l0cy5sZW5ndGggPD0gb3B0cy5tYXhMb2NhbCkgZGlnaXRzID0gb3B0cy5kZWZhdWx0VHJ1bmsgKyBvcHRzLmNpdHlDb2RlICsgZGlnaXRzO1xuXHRlbHNlIGlmIChkaWdpdHMubGVuZ3RoID09PSAxMSAmJiBkaWdpdHMuc3RhcnRzV2l0aChvcHRzLmRlZmF1bHRUcnVuaykpIHt9IGVsc2UgaWYgKG9wdHMuY2l0eUNvZGUgJiYgZGlnaXRzLmxlbmd0aCA9PT0gb3B0cy5jaXR5Q29kZS5sZW5ndGggKyA3KSBkaWdpdHMgPSBvcHRzLmRlZmF1bHRUcnVuayArIGRpZ2l0cztcblx0ZWxzZSByZXR1cm4gbnVsbDtcblx0cmV0dXJuIC9eXFxkezExfSQvLnRlc3QoZGlnaXRzKSA/IGRpZ2l0cyA6IG51bGw7XG59O1xudmFyIHNwbGl0Q2FuZGlkYXRlcyA9ICh2YWx1ZSkgPT4ge1xuXHRpZiAodmFsdWUgPT0gbnVsbCkgcmV0dXJuIFtdO1xuXHRjb25zdCBzID0gU3RyaW5nKHZhbHVlKTtcblx0Y29uc3QgbWF0Y2hlcyA9IHMubWF0Y2goUEhPTkVfQ0FORElEQVRFX1JFKTtcblx0aWYgKG1hdGNoZXM/Lmxlbmd0aCkgcmV0dXJuIG1hdGNoZXM7XG5cdHJldHVybiBzLnNwbGl0KC9bOywvfF0rLykubWFwKCh4KSA9PiB4LnRyaW0oKSkuZmlsdGVyKEJvb2xlYW4pO1xufTtcbnZhciBub3JtYWxpemVQaG9uZXMgPSAodmFsdWUsIG9wdGlvbnMgPSB7fSkgPT4ge1xuXHRjb25zdCBvdXQgPSAvKiBAX19QVVJFX18gKi8gbmV3IFNldCgpO1xuXHRpZiAoQXJyYXkuaXNBcnJheSh2YWx1ZSkpIGZvciAoY29uc3QgdiBvZiB2YWx1ZSkgaWYgKHR5cGVvZiB2ID09PSBcInN0cmluZ1wiKSBmb3IgKGNvbnN0IGNhbmQgb2Ygc3BsaXRDYW5kaWRhdGVzKHYpKSB7XG5cdFx0Y29uc3QgbiA9IG5vcm1hbGl6ZU9uZShjYW5kLCBvcHRpb25zKTtcblx0XHRpZiAobikgb3V0LmFkZChuKTtcblx0fVxuXHRlbHNlIHtcblx0XHRjb25zdCBuID0gbm9ybWFsaXplT25lKHYsIG9wdGlvbnMpO1xuXHRcdGlmIChuKSBvdXQuYWRkKG4pO1xuXHR9XG5cdGVsc2UgaWYgKHR5cGVvZiB2YWx1ZSA9PT0gXCJzdHJpbmdcIikgZm9yIChjb25zdCBjIG9mIHNwbGl0Q2FuZGlkYXRlcyh2YWx1ZSkpIHtcblx0XHRjb25zdCBuID0gbm9ybWFsaXplT25lKGMsIG9wdGlvbnMpO1xuXHRcdGlmIChuKSBvdXQuYWRkKG4pO1xuXHR9XG5cdGVsc2Uge1xuXHRcdGNvbnN0IG4gPSBub3JtYWxpemVPbmUodmFsdWUsIG9wdGlvbnMpO1xuXHRcdGlmIChuKSBvdXQuYWRkKG4pO1xuXHR9XG5cdHJldHVybiBbLi4ub3V0XTtcbn07XG52YXIgZ2V0SW5kZXhGb3JSb3cgPSAocm93LCBwb3MpID0+IHtcblx0aWYgKEFycmF5LmlzQXJyYXkocm93KSAmJiB0eXBlb2Ygcm93WzFdID09PSBcIm51bWJlclwiKSByZXR1cm4gcm93WzFdO1xuXHRpZiAocm93ICYmIHR5cGVvZiByb3cgPT09IFwib2JqZWN0XCIgJiYgdHlwZW9mIHJvdy5pbmRleCA9PT0gXCJudW1iZXJcIikgcmV0dXJuIHJvdy5pbmRleDtcblx0cmV0dXJuIHBvcztcbn07XG52YXIgZ2V0UGhvbmVzRnJvbVJvdyA9IChyb3cpID0+IHtcblx0aWYgKEFycmF5LmlzQXJyYXkocm93KSkgcmV0dXJuIHJvd1swXTtcblx0aWYgKHJvdyAmJiB0eXBlb2Ygcm93ID09PSBcIm9iamVjdFwiKSB7XG5cdFx0aWYgKFwicGhvbmVzXCIgaW4gcm93KSByZXR1cm4gcm93LnBob25lcztcblx0XHRpZiAoXCJwaG9uZVwiIGluIHJvdykgcmV0dXJuIHJvdy5waG9uZTtcblx0fVxuXHRyZXR1cm4gcm93O1xufTtcbmZ1bmN0aW9uIGZpbmREdXBsaWNhdGVQaG9uZXMocm93cywgdXNlck9wdGlvbnMgPSB7fSkge1xuXHRjb25zdCBvcHRpb25zID0ge1xuXHRcdC4uLkRFRkFVTFRfT1BUSU9OUyxcblx0XHQuLi51c2VyT3B0aW9uc1xuXHR9O1xuXHRjb25zdCBudW1iZXJUb0luZGljZXMgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xuXHRjb25zdCBpbmRleFRvTnVtYmVyc0FsbCA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdHJvd3MuZm9yRWFjaCgocm93LCBwb3MpID0+IHtcblx0XHRjb25zdCBpZHggPSBnZXRJbmRleEZvclJvdyhyb3csIHBvcyk7XG5cdFx0Y29uc3QgcGhvbmVzUmF3ID0gZ2V0UGhvbmVzRnJvbVJvdyhyb3cpO1xuXHRcdGNvbnN0IHBob25lcyA9IG5vcm1hbGl6ZVBob25lcyhwaG9uZXNSYXcsIG9wdGlvbnMpO1xuXHRcdGlmICghaW5kZXhUb051bWJlcnNBbGwuaGFzKGlkeCkpIGluZGV4VG9OdW1iZXJzQWxsLnNldChpZHgsIC8qIEBfX1BVUkVfXyAqLyBuZXcgU2V0KCkpO1xuXHRcdGNvbnN0IHNldEZvckluZGV4ID0gaW5kZXhUb051bWJlcnNBbGwuZ2V0KGlkeCk7XG5cdFx0Zm9yIChjb25zdCBwIG9mIHBob25lcykge1xuXHRcdFx0c2V0Rm9ySW5kZXguYWRkKHApO1xuXHRcdFx0aWYgKCFudW1iZXJUb0luZGljZXMuaGFzKHApKSBudW1iZXJUb0luZGljZXMuc2V0KHAsIC8qIEBfX1BVUkVfXyAqLyBuZXcgU2V0KCkpO1xuXHRcdFx0bnVtYmVyVG9JbmRpY2VzLmdldChwKS5hZGQoaWR4KTtcblx0XHR9XG5cdH0pO1xuXHRjb25zdCBkdXBsaWNhdGVzQnlOdW1iZXIgPSB7fTtcblx0Zm9yIChjb25zdCBbbnVtLCBzZXRdIG9mIG51bWJlclRvSW5kaWNlcy5lbnRyaWVzKCkpIGlmIChzZXQuc2l6ZSA+IDEpIGR1cGxpY2F0ZXNCeU51bWJlcltudW1dID0gWy4uLnNldF0uc29ydCgoYSwgYikgPT4gYSAtIGIpO1xuXHRjb25zdCBkdXBsaWNhdGVzQnlJbmRleCA9IHt9O1xuXHRmb3IgKGNvbnN0IFtpZHgsIHNldF0gb2YgaW5kZXhUb051bWJlcnNBbGwuZW50cmllcygpKSB7XG5cdFx0Y29uc3QgZHVwcyA9IFsuLi5zZXRdLmZpbHRlcigobikgPT4gZHVwbGljYXRlc0J5TnVtYmVyW25dKTtcblx0XHRpZiAoZHVwcy5sZW5ndGgpIGR1cGxpY2F0ZXNCeUluZGV4W2lkeF0gPSBkdXBzLnNvcnQoKTtcblx0fVxuXHRyZXR1cm4ge1xuXHRcdGR1cGxpY2F0ZXNCeU51bWJlcixcblx0XHRwYWlyczogT2JqZWN0LmVudHJpZXMoZHVwbGljYXRlc0J5SW5kZXgpLm1hcCgoW2lkeCwgbnVtc10pID0+IFtOdW1iZXIoaWR4KSwgbnVtc10pLnNvcnQoKGEsIGIpID0+IGFbMF0gLSBiWzBdKSxcblx0XHRkdXBsaWNhdGVzQnlJbmRleCxcblx0XHRub3JtYWxpemU6IChzKSA9PiBub3JtYWxpemVPbmUocywgb3B0aW9ucylcblx0fTtcbn1cblxuLy8gc3JjL3V0aWxzL1RpbWUudHNcbnZhciBnZXRUaW1lWm9uZSA9ICgpID0+IHtcblx0cmV0dXJuIEludGwuRGF0ZVRpbWVGb3JtYXQoKS5yZXNvbHZlZE9wdGlvbnMoKS50aW1lWm9uZTtcbn07XG5mdW5jdGlvbiBpc1B1cmVISE1NKHN0cikge1xuXHRpZiAoIXN0cikgcmV0dXJuIGZhbHNlO1xuXHRyZXR1cm4gL14oWzAxXVxcZHwyWzAtM10pOihbMC01XVxcZCkkLy50ZXN0KFN0cmluZyhzdHIpLnRyaW0oKSk7XG59XG5mdW5jdGlvbiBwYXJzZURhdGVDb3JyZWN0bHkoc3RyKSB7XG5cdGlmICghc3RyKSByZXR1cm4gLyogQF9fUFVSRV9fICovIG5ldyBEYXRlKCk7XG5cdGlmIChzdHIgaW5zdGFuY2VvZiBEYXRlKSByZXR1cm4gbmV3IERhdGUoc3RyKTtcblx0aWYgKHR5cGVvZiBzdHIgPT0gXCJvYmplY3RcIiAmJiBzdHI/LnRpbWVzdGFtcCkgcmV0dXJuIHBhcnNlRGF0ZUNvcnJlY3RseShzdHIudGltZXN0YW1wKTtcblx0aWYgKHR5cGVvZiBzdHIgPT0gXCJvYmplY3RcIiAmJiBzdHI/Lmlzb19kYXRlKSByZXR1cm4gcGFyc2VEYXRlQ29ycmVjdGx5KHN0ci5pc29fZGF0ZSk7XG5cdGlmICh0eXBlb2Ygc3RyID09IFwib2JqZWN0XCIgJiYgc3RyPy5kYXRlKSByZXR1cm4gcGFyc2VEYXRlQ29ycmVjdGx5KHN0ci5kYXRlKTtcblx0aWYgKHR5cGVvZiBzdHIgPT0gXCJudW1iZXJcIikge1xuXHRcdGlmIChzdHIgPj0gMHhlOGQ0YTUxMDAwKSByZXR1cm4gbmV3IERhdGUoc3RyKTtcblx0XHRjb25zdCBtdWx0aXBsaWVyID0gTWF0aC5wb3coMTAsIDExIC0gKFN0cmluZyhzdHIgfCAwKT8ubGVuZ3RoIHx8IDExKSkgfCAwO1xuXHRcdHJldHVybiBuZXcgRGF0ZShzdHIgKiBtdWx0aXBsaWVyKTtcblx0fVxuXHRpZiAodHlwZW9mIHN0ciA9PSBcInN0cmluZ1wiICYmIGlzUHVyZUhITU0oc3RyKSkge1xuXHRcdGNvbnN0IG0gPSAvXihbMDFdXFxkfDJbMC0zXSk6KFswLTVdXFxkKSQvLmV4ZWMoc3RyLnRyaW0oKSk7XG5cdFx0aWYgKCFtKSByZXR1cm4gLyogQF9fUFVSRV9fICovIG5ldyBEYXRlKCk7XG5cdFx0Y29uc3QgWywgaGgsIG1tXSA9IG07XG5cdFx0Y29uc3Qgbm93ID0gLyogQF9fUFVSRV9fICovIG5ldyBEYXRlKCk7XG5cdFx0cmV0dXJuIG5ldyBEYXRlKG5vdy5nZXRGdWxsWWVhcigpLCBub3cuZ2V0TW9udGgoKSwgbm93LmdldERhdGUoKSwgTnVtYmVyKGhoKSwgTnVtYmVyKG1tKSwgMCwgMCk7XG5cdH1cblx0cmV0dXJuIG5ldyBEYXRlKFN0cmluZyhzdHIpKTtcbn1cbmZ1bmN0aW9uIHBhcnNlQW5kR2V0Q29ycmVjdFRpbWUoc3RyKSB7XG5cdGlmICghc3RyKSByZXR1cm4gRGF0ZS5ub3coKTtcblx0aWYgKHR5cGVvZiBzdHIgPT0gXCJudW1iZXJcIikge1xuXHRcdGlmIChzdHIgPj0gMHhlOGQ0YTUxMDAwKSByZXR1cm4gc3RyO1xuXHRcdHJldHVybiBzdHIgKiAoTWF0aC5wb3coMTAsIDExIC0gKFN0cmluZyhzdHIgfCAwKT8ubGVuZ3RoIHx8IDExKSkgfCAwKTtcblx0fVxuXHRpZiAoc3RyIGluc3RhbmNlb2YgRGF0ZSkgcmV0dXJuIHN0ci5nZXRUaW1lKCk7XG5cdHJldHVybiBwYXJzZURhdGVDb3JyZWN0bHkoc3RyKT8uZ2V0VGltZT8uKCkgPz8gRGF0ZS5ub3coKTtcbn1cbnZhciBnZXRJU09XZWVrTnVtYmVyID0gKGlucHV0KSA9PiB7XG5cdGlmICghaW5wdXQpIHJldHVybiBudWxsO1xuXHRjb25zdCB0YXJnZXQgPSBuZXcgRGF0ZShEYXRlLlVUQyhpbnB1dC5nZXRGdWxsWWVhcigpLCBpbnB1dC5nZXRNb250aCgpLCBpbnB1dC5nZXREYXRlKCkpKTtcblx0Y29uc3QgZGF5TnVtYmVyID0gdGFyZ2V0LmdldFVUQ0RheSgpIHx8IDc7XG5cdHRhcmdldC5zZXRVVENEYXRlKHRhcmdldC5nZXRVVENEYXRlKCkgKyA0IC0gZGF5TnVtYmVyKTtcblx0Y29uc3QgeWVhclN0YXJ0ID0gbmV3IERhdGUoRGF0ZS5VVEModGFyZ2V0LmdldFVUQ0Z1bGxZZWFyKCksIDAsIDEpKTtcblx0cmV0dXJuIE1hdGguY2VpbCgoKHRhcmdldC5nZXRUaW1lKCkgLSB5ZWFyU3RhcnQuZ2V0VGltZSgpKSAvIDg2NGU1ICsgMSkgLyA3KTtcbn07XG52YXIgbm9ybWFsaXplU2NoZWR1bGUgPSAodmFsdWUpID0+IHtcblx0aWYgKCF2YWx1ZSkgcmV0dXJuIG51bGw7XG5cdGlmICh0eXBlb2YgdmFsdWUgPT09IFwib2JqZWN0XCIgJiYgKHZhbHVlLmRhdGUgfHwgdmFsdWUuaXNvX2RhdGUgfHwgdmFsdWUudGltZXN0YW1wKSkgcmV0dXJuIHZhbHVlO1xuXHRyZXR1cm4geyBpc29fZGF0ZTogU3RyaW5nKHZhbHVlKSB9O1xufTtcbnZhciBmb3JtYXRBc1RpbWUgPSAodGltZSkgPT4ge1xuXHRjb25zdCBub3JtYWxpemVkID0gbm9ybWFsaXplU2NoZWR1bGUodGltZSk7XG5cdGlmICghbm9ybWFsaXplZCkgcmV0dXJuIFwiXCI7XG5cdHJldHVybiBwYXJzZURhdGVDb3JyZWN0bHkobm9ybWFsaXplZCk/LnRvTG9jYWxlVGltZVN0cmluZz8uKFwiZW4tR0JcIiwge1xuXHRcdGhvdXI6IFwiMi1kaWdpdFwiLFxuXHRcdG1pbnV0ZTogXCIyLWRpZ2l0XCIsXG5cdFx0aG91cjEyOiBmYWxzZSxcblx0XHR0aW1lWm9uZTogZ2V0VGltZVpvbmUoKVxuXHR9KSB8fCBcIlwiO1xufTtcbnZhciBmb3JtYXRBc0RhdGUgPSAoZGF0ZSkgPT4ge1xuXHRyZXR1cm4gcGFyc2VEYXRlQ29ycmVjdGx5KGRhdGUpPy50b0xvY2FsZURhdGVTdHJpbmc/LihcImVuLUdCXCIsIHtcblx0XHRkYXk6IFwibnVtZXJpY1wiLFxuXHRcdG1vbnRoOiBcImxvbmdcIixcblx0XHR3ZWVrZGF5OiBcImxvbmdcIixcblx0XHR5ZWFyOiBcIm51bWVyaWNcIixcblx0XHR0aW1lWm9uZTogZ2V0VGltZVpvbmUoKVxuXHR9KSB8fCBcIlwiO1xufTtcbnZhciBmb3JtYXREYXRlVGltZSA9ICh0aW1lc3RhbXApID0+IHtcblx0Y29uc3QgZGF0ZSA9IG5ldyBEYXRlKHRpbWVzdGFtcCk7XG5cdGlmIChOdW1iZXIuaXNOYU4oZGF0ZS5nZXRUaW1lKCkpKSByZXR1cm4gXCJcIjtcblx0cmV0dXJuIGRhdGUudG9Mb2NhbGVTdHJpbmcodm9pZCAwLCB7XG5cdFx0eWVhcjogXCJudW1lcmljXCIsXG5cdFx0bW9udGg6IFwic2hvcnRcIixcblx0XHRkYXk6IFwiMi1kaWdpdFwiLFxuXHRcdGhvdXI6IFwiMi1kaWdpdFwiLFxuXHRcdG1pbnV0ZTogXCIyLWRpZ2l0XCJcblx0fSk7XG59O1xudmFyIGdldENvbXBhcmFibGVUaW1lVmFsdWUgPSAodmFsdWUpID0+IHtcblx0aWYgKHZhbHVlID09IG51bGwpIHJldHVybiBOYU47XG5cdGlmICh0eXBlb2YgdmFsdWUgPT09IFwibnVtYmVyXCIgJiYgTnVtYmVyLmlzRmluaXRlKHZhbHVlKSkgcmV0dXJuIHZhbHVlO1xuXHRjb25zdCBkYXRlID0gcGFyc2VEYXRlQ29ycmVjdGx5KHZhbHVlKTtcblx0aWYgKGRhdGUgJiYgIU51bWJlci5pc05hTihkYXRlPy5nZXRUaW1lKCkpKSByZXR1cm4gZGF0ZT8uZ2V0VGltZSgpID8/IDA7XG5cdGNvbnN0IG1hdGNoID0gU3RyaW5nKHZhbHVlKS5tYXRjaCgvXihcXGR7MSwyfSkoPzo6KFxcZHsyfSkpPyg/OjooXFxkezJ9KSk/Lyk7XG5cdGlmIChtYXRjaCkge1xuXHRcdGNvbnN0IGhvdXJzID0gTnVtYmVyKG1hdGNoWzFdKSB8fCAwO1xuXHRcdGNvbnN0IG1pbnV0ZXMgPSBOdW1iZXIobWF0Y2hbMl0pIHx8IDA7XG5cdFx0Y29uc3Qgc2Vjb25kcyA9IE51bWJlcihtYXRjaFszXSkgfHwgMDtcblx0XHRyZXR1cm4gKChob3VycyAqIDYwICsgbWludXRlcykgKiA2MCArIHNlY29uZHMpICogMWUzO1xuXHR9XG5cdGNvbnN0IG51bWVyaWMgPSBOdW1iZXIodmFsdWUpO1xuXHRyZXR1cm4gTnVtYmVyLmlzRmluaXRlKG51bWVyaWMpID8gbnVtZXJpYyA6IE5hTjtcbn07XG52YXIgaXNEYXRlID0gKGRhdGUpID0+IHtcblx0Y29uc3QgZmlyc3RTdGVwID0gZGF0ZSBpbnN0YW5jZW9mIERhdGUgfHwgdHlwZW9mIGRhdGUgPT0gXCJzdHJpbmdcIiAmJiBkYXRlLm1hdGNoKC9eXFxkezR9LVxcZHsyfS1cXGR7Mn0kLyk7XG5cdGxldCBzZWNvbmRTdGVwID0gZmFsc2U7XG5cdHRyeSB7XG5cdFx0c2Vjb25kU3RlcCA9IGdldENvbXBhcmFibGVUaW1lVmFsdWUoZGF0ZSkgPiAwO1xuXHR9IGNhdGNoIHtcblx0XHRzZWNvbmRTdGVwID0gZmFsc2U7XG5cdH1cblx0cmV0dXJuIEJvb2xlYW4oKGZpcnN0U3RlcCAmJiBzZWNvbmRTdGVwKSA/PyBmYWxzZSk7XG59O1xudmFyIGNoZWNrSW5UaW1lUmFuZ2UgPSAoYmVnaW5UaW1lLCBlbmRUaW1lLCBjdXJyZW50VGltZSkgPT4ge1xuXHRpZiAoYmVnaW5UaW1lICYmIGVuZFRpbWUpIHJldHVybiBnZXRDb21wYXJhYmxlVGltZVZhbHVlKGJlZ2luVGltZSkgPCBnZXRDb21wYXJhYmxlVGltZVZhbHVlKGN1cnJlbnRUaW1lKSAmJiBnZXRDb21wYXJhYmxlVGltZVZhbHVlKGN1cnJlbnRUaW1lKSA8IGdldENvbXBhcmFibGVUaW1lVmFsdWUoZW5kVGltZSk7XG5cdGlmIChiZWdpblRpbWUpIHJldHVybiBnZXRDb21wYXJhYmxlVGltZVZhbHVlKGJlZ2luVGltZSkgPCBnZXRDb21wYXJhYmxlVGltZVZhbHVlKGN1cnJlbnRUaW1lKTtcblx0aWYgKGVuZFRpbWUpIHJldHVybiBnZXRDb21wYXJhYmxlVGltZVZhbHVlKGN1cnJlbnRUaW1lKSA8IGdldENvbXBhcmFibGVUaW1lVmFsdWUoZW5kVGltZSk7XG5cdHJldHVybiBmYWxzZTtcbn07XG52YXIgY2hlY2tSZW1haW5zVGltZSA9IChiZWdpblRpbWUsIGVuZFRpbWUsIGN1cnJlbnRUaW1lLCBtYXhEYXlzID0gNykgPT4ge1xuXHRsZXQgZmFjdG9yTWFza2VkID0gdHJ1ZTtcblx0aWYgKGJlZ2luVGltZSkgZmFjdG9yTWFza2VkICYmPSBnZXRDb21wYXJhYmxlVGltZVZhbHVlKGN1cnJlbnRUaW1lKSA8PSBnZXRDb21wYXJhYmxlVGltZVZhbHVlKGJlZ2luVGltZSk7XG5cdGlmIChlbmRUaW1lKSBmYWN0b3JNYXNrZWQgJiY9IGdldENvbXBhcmFibGVUaW1lVmFsdWUoY3VycmVudFRpbWUpIDwgZ2V0Q29tcGFyYWJsZVRpbWVWYWx1ZShlbmRUaW1lKTtcblx0aWYgKG1heERheXMpIHtcblx0XHRjb25zdCBkYXRlTGltaXQgPSBnZXRDb21wYXJhYmxlVGltZVZhbHVlKGN1cnJlbnRUaW1lKSArIG1heERheXMgKiAyNCAqIDYwICogNjAgKiAxZTM7XG5cdFx0ZmFjdG9yTWFza2VkICYmPSBnZXRDb21wYXJhYmxlVGltZVZhbHVlKGJlZ2luVGltZSkgPCBnZXRDb21wYXJhYmxlVGltZVZhbHVlKGRhdGVMaW1pdCk7XG5cdH1cblx0cmV0dXJuIGZhY3Rvck1hc2tlZDtcbn07XG52YXIgY29tcHV0ZVRpbWVsaW5lT3JkZXJJbkdlbmVyYWwgPSAodGltZU9mRGF5LCBtaW5UaW1lc3RhbXApID0+IHtcblx0Y29uc3QgZGF5U3RhcnQgPSBnZXRDb21wYXJhYmxlVGltZVZhbHVlKHRpbWVPZkRheSkgfHwgMDtcblx0Y29uc3Qgbm9ybWFsaXplZCA9IChOdW1iZXIuaXNGaW5pdGUoZGF5U3RhcnQpID8gZGF5U3RhcnQgOiAwKSAtIChtaW5UaW1lc3RhbXAgfHwgMCk7XG5cdHJldHVybiBNYXRoLnJvdW5kKG5vcm1hbGl6ZWQgLyA4NjRlNSk7XG59O1xuXG4vLyBzcmMvdXRpbHMvTWlzYy50c1xuZnVuY3Rpb24gZGVib3VuY2UoZm4sIGRlbGF5KSB7XG5cdGxldCB0aW1lb3V0SWQ7XG5cdHJldHVybiAoLi4uYXJncykgPT4ge1xuXHRcdGNsZWFyVGltZW91dCh0aW1lb3V0SWQpO1xuXHRcdHRpbWVvdXRJZCA9IHNldFRpbWVvdXQoKCkgPT4gZm4oLi4uYXJncyksIGRlbGF5KTtcblx0fTtcbn1cbmZ1bmN0aW9uIHRocm90dGxlKGZuLCBsaW1pdCkge1xuXHRsZXQgaW5UaHJvdHRsZSA9IGZhbHNlO1xuXHRyZXR1cm4gKC4uLmFyZ3MpID0+IHtcblx0XHRpZiAoIWluVGhyb3R0bGUpIHtcblx0XHRcdGZuKC4uLmFyZ3MpO1xuXHRcdFx0aW5UaHJvdHRsZSA9IHRydWU7XG5cdFx0XHRzZXRUaW1lb3V0KCgpID0+IGluVGhyb3R0bGUgPSBmYWxzZSwgbGltaXQpO1xuXHRcdH1cblx0fTtcbn1cbmZ1bmN0aW9uIHNsZWVwKG1zKSB7XG5cdHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSkgPT4gc2V0VGltZW91dChyZXNvbHZlLCBtcykpO1xufVxuZnVuY3Rpb24gdW5pcXVlSWQocHJlZml4ID0gXCJcIikge1xuXHRyZXR1cm4gYCR7cHJlZml4fSR7RGF0ZS5ub3coKS50b1N0cmluZygzNil9XyR7TWF0aC5yYW5kb20oKS50b1N0cmluZygzNikuc2xpY2UoMiwgOSl9YDtcbn1cbmZ1bmN0aW9uIGRlZXBDbG9uZShvYmopIHtcblx0aWYgKG9iaiA9PT0gbnVsbCB8fCB0eXBlb2Ygb2JqICE9PSBcIm9iamVjdFwiKSByZXR1cm4gb2JqO1xuXHRpZiAob2JqIGluc3RhbmNlb2YgRGF0ZSkgcmV0dXJuIG5ldyBEYXRlKG9iai5nZXRUaW1lKCkpO1xuXHRpZiAob2JqIGluc3RhbmNlb2YgQXJyYXkpIHJldHVybiBvYmoubWFwKChpdGVtKSA9PiBkZWVwQ2xvbmUoaXRlbSkpO1xuXHRpZiAob2JqIGluc3RhbmNlb2YgT2JqZWN0KSB7XG5cdFx0Y29uc3QgY2xvbmVkID0ge307XG5cdFx0Zm9yIChjb25zdCBrZXkgaW4gb2JqKSBpZiAoT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKG9iaiwga2V5KSkgY2xvbmVkW2tleV0gPSBkZWVwQ2xvbmUob2JqW2tleV0pO1xuXHRcdHJldHVybiBjbG9uZWQ7XG5cdH1cblx0cmV0dXJuIG9iajtcbn1cbmZ1bmN0aW9uIGlzRW1wdHkodmFsdWUpIHtcblx0aWYgKHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB2b2lkIDApIHJldHVybiB0cnVlO1xuXHRpZiAodHlwZW9mIHZhbHVlID09PSBcInN0cmluZ1wiKSByZXR1cm4gdmFsdWUudHJpbSgpLmxlbmd0aCA9PT0gMDtcblx0aWYgKEFycmF5LmlzQXJyYXkodmFsdWUpKSByZXR1cm4gdmFsdWUubGVuZ3RoID09PSAwO1xuXHRpZiAodHlwZW9mIHZhbHVlID09PSBcIm9iamVjdFwiKSByZXR1cm4gT2JqZWN0LmtleXModmFsdWUpLmxlbmd0aCA9PT0gMDtcblx0cmV0dXJuIGZhbHNlO1xufVxuZnVuY3Rpb24gaXNCcm93c2VyKCkge1xuXHRyZXR1cm4gdHlwZW9mIHdpbmRvdyAhPT0gXCJ1bmRlZmluZWRcIiAmJiB0eXBlb2YgZG9jdW1lbnQgIT09IFwidW5kZWZpbmVkXCI7XG59XG5mdW5jdGlvbiBpc1dvcmtlcigpIHtcblx0cmV0dXJuIHR5cGVvZiBzZWxmICE9PSBcInVuZGVmaW5lZFwiICYmIHR5cGVvZiB3aW5kb3cgPT09IFwidW5kZWZpbmVkXCI7XG59XG5cbi8vIHNyYy9pbmRleC50c1xuaW5zdGFsbERvbUNvbnN0cnVjdG9yUG9seWZpbGxzKCk7XG5cbmV4cG9ydCB7ICRhdm9pZFRyaWdnZXIsICRmeHksICRnZXRWYWx1ZSwgJHNldCwgJHRyaWdnZXJMb2NrLCBBc3luY1F1ZXVlLCBDaGFubmVsSGVhbHRoTW9uaXRvciwgQ2hhbm5lbFJlZ2lzdHJ5LCBFWFRfQ1VUX1JFLCBHRVRfT1JfQ0FDSEUsIEdFVF9PUl9DQUNIRV9CWV9OQU1FLCBJTlRFR0VSX1JFR0VYUCwgTU9VTlRFRF9GU19FVkVOVCwgTU9VTlRFRF9GU19IVFRQX1BBVEgsIE1PVU5URURfRlNfV1NfUEFUSCwgUEhPTkVfQ0FORElEQVRFX1JFLCBQVVNIX09OQ0UsIFByb21pc2VkLCBSRU1PVkVfSUZfSEFTLCBSRU1PVkVfSUZfSEFTX1NJTUlMQVIsIFNQTElDRV9JTlRPX09OQ0UsIFVVSUR2NCwgV1JlZiwgYWxsS2V5ZWQsIGFsbFNldHRsZWRLZXllZCwgYmluZEN0eCwgYmluZEV2ZW50LCBiaW5kRngsIGJvdW5kQ3R4LCBjYWNoZWRQZXJGaWxlLCBjYWNoZWRQZXJGaWxlTmFtZSwgY2FsbEJ5QWxsUHJvcCwgY2FsbEJ5UHJvcCwgY2FtZWxUb0tlYmFiLCBjYW5CZUludGVnZXIsIGNlaWxOZWFyZXN0LCBjaGVja0luVGltZVJhbmdlLCBjaGVja1JlbWFpbnNUaW1lLCBjbGFtcCwgY2xhbXBEaW1lbnNpb24sIGNsYW1wR3JpZENlbGxUdXBsZSwgY2xpZW50U3BhY2VJbk9yaWVudENYLCBjb21wdXRlVGltZWxpbmVPcmRlckluR2VuZXJhbCwgY29uY3VycmVudExpbWl0LCBjb250ZXh0aWZ5LCBjb252ZXJ0T3JpZW50UHhUb0NYLCBjcmVhdGVDaGFubmVsUHJveHksIGNyZWF0ZURlZmVycmVkLCBjcmVhdGVNb3VudGVkRnNJZCwgY3Z0X2NzX3RvX29zLCBjdnRfb3NfdG9fY3MsIGN2dF9yZWxfY3NfdG9fb3MsIGN2dF9yZWxfb3NfdG9fY3MsIGRlYm91bmNlLCBkZWVwQ2xvbmUsIGRlZXBPcGVyYXRlQW5kQ2xvbmUsIGRlZmF1bHRCeVR5cGUsIGRlcmVmLCBmaW5kRHVwbGljYXRlUGhvbmVzLCBmaXhGeCwgZmxvb3JJbkNYLCBmbG9vckluT3JpZW50UHgsIGZsb29yTmVhcmVzdCwgZm9ybWF0QXNEYXRlLCBmb3JtYXRBc1RpbWUsIGZvcm1hdERhdGVUaW1lLCBnZXRDb21wYXJhYmxlVGltZVZhbHVlLCBnZXRJU09XZWVrTnVtYmVyLCBnZXRJbmRleEZvclJvdywgZ2V0T3JJbnNlcnQsIGdldE9ySW5zZXJ0Q29tcHV0ZWQsIGdldFBob25lc0Zyb21Sb3csIGdldFJhbmRvbVZhbHVlcywgZ2V0U3BhbiwgZ2V0VGltZVpvbmUsIGdldFZhbHVlLCBnbG9iYWxDaGFubmVsSGVhbHRoTW9uaXRvciwgZ2xvYmFsQ2hhbm5lbFJlZ2lzdHJ5LCBncmlkSXRlbXNBc0FycmF5LCBoYW5kbGVMaXN0ZW5lcnMsIGhhc1BlbmRpbmdQcm9taXNlcywgaGFzUHJvcGVydHksIGhhc1ZhbHVlLCBpblByb3h5LCBpc0FycmF5SW52YWxpZEtleSwgaXNBcnJheU9ySXRlcmFibGUsIGlzQnJvd3NlciwgaXNDYW5KdXN0UmV0dXJuLCBpc0NhblRyYW5zZmVyLCBpc0RhdGUsIGlzRW1wdHksIGlzSGFzUHJpbWl0aXZlcywgaXNJZGJTY29wZVBhdGgsIGlzSXRlcmFibGUsIGlzS2V5VHlwZSwgaXNNb3VudGVkRnNSZXF1ZXN0LCBpc01vdW50ZWRGc1Jlc3BvbnNlLCBpc05vdENvbXBsZXhBcnJheSwgaXNOb3RFcXVhbCwgaXNPYmplY3QsIGlzT2JqZWN0Tm90RXF1YWwsIGlzT2JzZXJ2YWJsZSwgaXNQcmltaXRpdmUsIGlzUHJvbWlzZSwgaXNQdXJlSEhNTSwgaXNSZWYsIGlzU3RvcmFnZVNjb3BlUGF0aCwgaXNTeW1ib2wsIGlzVHlwZWRBcnJheSwgaXNVc2VyU2NvcGVQYXRoLCBpc1ZhbCwgaXNWYWxpZE51bWJlciwgaXNWYWxpZE9iaiwgaXNWYWx1ZVJlZiwgaXNWYWx1ZVVuaXQsIGlzV29ya2VyLCBrZWJhYlRvQ2FtZWwsIG1ha2VPcmllbnRJbnNldCwgbWFrZVRyaWdnZXJMZXNzLCBtZXJnZUJ5RXhpc3RzLCBtZXJnZUJ5S2V5LCBub3JtYWxpemVHcmlkTGF5b3V0LCBub3JtYWxpemVPbmUsIG5vcm1hbGl6ZVBob25lcywgbm9ybWFsaXplUHJpbWl0aXZlLCBub3JtYWxpemVTY2hlZHVsZSwgb2JqZWN0QXNzaWduLCBvYmplY3RBc3NpZ25Ob3RFcXVhbCwgcGFyc2VBbmRHZXRDb3JyZWN0VGltZSwgcGFyc2VEYXRlQ29ycmVjdGx5LCBwYXJzZU1vdW50ZWRGc01lc3NhZ2UsIHBvdGVudGlhbGx5QXN5bmMsIHBvdGVudGlhbGx5QXN5bmNNYXAsIHJlZGlyZWN0Q2VsbCwgcmVtb3ZlRXh0cmEsIHJlbmRlclRhYk5hbWUsIHJlc29sdmVMb2NhbFBvaW50VG9HcmlkQ2VsbCwgcmVzb2x2ZWQsIHJldHJ5LCByb3VuZE5lYXJlc3QsIHNsZWVwLCBzcGxpdENhbmRpZGF0ZXMsIHN0b3JhZ2VQYXRoQ2FuZGlkYXRlcywgc3RyaXBJZGJTY29wZVByZWZpeCwgc3RyaXBTdG9yYWdlU2NvcGVQcmVmaXgsIHN0cmlwVXNlclNjb3BlUHJlZml4LCB0aHJvdHRsZSwgdG9GaW5pdGVOdW1iZXIsIHRvUmVmLCB0b1VzZXJSZWxhdGl2ZVBhdGgsIHRvVXNlclNjb3BlUGF0aCwgdHJ5UGFyc2VCeUhpbnQsIHRyeVN0cmluZ0FzSW50ZWdlciwgdHJ5U3RyaW5nQXNOdW1iZXIsIHVuaXF1ZUlkLCB1bnJlZiwgdW53cmFwLCB1bndyYXBBcnJheSwgdXNlclBhdGhDYW5kaWRhdGVzLCB2YWx1ZUNsYW1wLCB3aXRoQ3R4LCB3aXRoVGltZW91dCB9OyJdLAogICJtYXBwaW5ncyI6ICJBQUNBLFNBQVNBLEtBQWlDO0FBQ3pDLFFBQU1DLElBQUk7QUFDVixNQUFJQSxHQUFHLGVBQWUsUUFBUSxPQUFPQSxHQUFHLGVBQWdCLFdBQVk7QUFDcEUsUUFBTUMsSUFBTyxNQUFNO0FBQUEsRUFBQyxHQUNkQyxJQUFTLENBQUNDLE1BQVM7QUFDeEIsSUFBSSxPQUFPSCxFQUFFRyxDQUFJLEtBQU0sZUFBWUgsRUFBRUcsQ0FBSSxJQUFJRjtBQUFBLEVBQzlDO0FBQ0EsRUFBQUMsRUFBTyxhQUFhLEdBQ3BCQSxFQUFPLE1BQU0sR0FDYkEsRUFBTyxTQUFTLEdBQ2hCQSxFQUFPLGFBQWEsR0FDcEJBLEVBQU8sWUFBWSxHQUNuQkEsRUFBTyxNQUFNLEdBQ2JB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TSxXQUFXLElBQzlDLE9BQU9BLEtBQVUsV0FBaUIsT0FBTyxLQUFLQSxDQUFLLEVBQUUsV0FBVyxJQUM3RDtBQUNSO0FBQ0EsU0FBUzBhLEtBQVk7QUFDcEIsU0FBTyxPQUFPLFNBQVcsT0FBZSxPQUFPLFdBQWE7QUFDN0Q7QUFDQSxTQUFTQyxLQUFXO0FBQ25CLFNBQU8sT0FBTyxPQUFTLE9BQWUsT0FBTyxTQUFXO0FBQ3pEO0FBR0F2YixHQUErQjsiLAogICJuYW1lcyI6IFsiaW5zdGFsbERvbUNvbnN0cnVjdG9yUG9seWZpbGxzIiwgImciLCAic3R1YiIsICJlbnN1cmUiLCAibmFtZSIsICIkZnh5IiwgImlzSGFzUHJpbWl0aXZlcyIsICJvYnNlcnZhYmxlIiwgImlzUHJpbWl0aXZlIiwgImlzT2JzZXJ2YWJsZSIsICJvYmoiLCAidHJ5UGFyc2VCeUhpbnQiLCAidmFsdWUiLCAiaGludCIsICJoYXNQcm9wZXJ0eSIsICJ2IiwgInByb3AiLCAiaGFzVmFsdWUiLCAiJGdldFZhbHVlIiwgIiRvYmpPclBsYWluIiwgInVud3JhcCIsICJmYWxsYmFjayIsICJkZXJlZiIsICJmaXhGeCIsICJmeCIsICIkc2V0IiwgInJ2IiwgImtleSIsICJ2YWwiLCAiZ2V0UmFuZG9tVmFsdWVzIiwgImFycmF5IiwgInZhbHVlcyIsICJpIiwgInZhbHVlQ2xhbXAiLCAibWluIiwgIm1heCIsICJjbGFtcCIsICJ3aXRoQ3R4IiwgInRhcmdldCIsICJnb3QiLCAiVVVJRHY0IiwgImMiLCAiY2FtZWxUb0tlYmFiIiwgInN0ciIsICJrZWJhYlRvQ2FtZWwiLCAiXyIsICJjaGFyIiwgInRvRmluaXRlTnVtYmVyIiwgIm51bWJlciIsICJjbGFtcERpbWVuc2lvbiIsICJyb3VuZE5lYXJlc3QiLCAiTiIsICJmbG9vck5lYXJlc3QiLCAiY2VpbE5lYXJlc3QiLCAiaXNWYWx1ZVVuaXQiLCAiaXNWYWwiLCAibm9ybWFsaXplUHJpbWl0aXZlIiwgIiR0cmlnZ2VyTG9jayIsICIkYXZvaWRUcmlnZ2VyIiwgInJlZiIsICJjYiIsICIkcHJvcCIsICJyZXN1bHQiLCAidHJ5U3RyaW5nQXNOdW1iZXIiLCAibWF0Y2hlcyIsICJ0cmllZFRvUGFyc2UiLCAiSU5URUdFUl9SRUdFWFAiLCAidHJ5U3RyaW5nQXNJbnRlZ2VyIiwgImlzVmFsaWROdW1iZXIiLCAiY2FuQmVJbnRlZ2VyIiwgImlzQXJyYXlPckl0ZXJhYmxlIiwgImhhbmRsZUxpc3RlbmVycyIsICJyb290IiwgImZuIiwgImhhbmRsZXJzIiwgInVzdWJzIiwgInVuc3ViIiwgImlzUmVmIiwgInVucmVmIiwgInRvUmVmIiwgImlzVmFsdWVSZWYiLCAiZXhpc3RzIiwgImlzT2JqZWN0IiwgImdldFZhbHVlIiwgInBvdGVudGlhbGx5QXN5bmMiLCAicHJvbWlzZSIsICJwb3RlbnRpYWxseUFzeW5jTWFwIiwgIm1ha2VUcmlnZ2VyTGVzcyIsICJzZWxmIiwgInVud3JhcEFycmF5IiwgImFyciIsICJlbCIsICJpc05vdENvbXBsZXhBcnJheSIsICJpc0Nhbkp1c3RSZXR1cm4iLCAiaXNUeXBlZEFycmF5IiwgImlzU3ltYm9sIiwgInN5bSIsICJpc1Byb21pc2UiLCAiaXNDYW5UcmFuc2ZlciIsICJkZWZhdWx0QnlUeXBlIiwgImEiLCAiJHByb21pc2UiLCAiU0tJUF9LRVlTIiwgImlzVGhlbmFibGUkMiIsICJzZXR0bGVPbmUiLCAicmVhc29uIiwgIm93bkVudW1lcmFibGVLZXlzIiwgImRlc2MiLCAiaGFzUGVuZGluZ1Byb21pc2VzIiwgInNlZW4iLCAic2VlblNldCIsICJpdGVtIiwgInJlc29sdmVkRGVlcCIsICJtb2RlIiwgInNsb3QiLCAiaXRlbXMiLCAicmVjb3JkIiwgInJlc29sdmVkIiwgImNhbGxiYWNrT3JWYWx1ZSIsICJhcmdzIiwgImlzVGhlbmFibGUkMSIsICJhbGxLZXllZCIsICJwcm9taXNlcyIsICJhbGxTZXR0bGVkS2V5ZWQiLCAiY3JlYXRlRGVmZXJyZWQiLCAicmVzb2x2ZSIsICJyZWplY3QiLCAiaXNSZXNvbHZlZCIsICJpc1JlamVjdGVkIiwgInJlcyIsICJyZWoiLCAiZXJyb3IiLCAiQXN5bmNRdWV1ZSIsICJvcGVyYXRpb24iLCAid2l0aFRpbWVvdXQiLCAidGltZW91dE1zIiwgInRpbWVvdXRNZXNzYWdlIiwgInBlbmRpbmciLCAidGltZW91dFByb21pc2UiLCAicmV0cnkiLCAibWF4UmV0cmllcyIsICJpbml0aWFsRGVsYXkiLCAiYmFja29mZk11bHRpcGxpZXIiLCAibGFzdEVycm9yIiwgImF0dGVtcHQiLCAiZGVsYXkiLCAiY29uY3VycmVudExpbWl0IiwgIm9wZXJhdGlvbnMiLCAibGltaXQiLCAicmVzdWx0cyIsICJleGVjdXRpbmciLCAicCIsICJDaGFubmVsUmVnaXN0cnkiLCAiY2hhbm5lbCIsICJsaXN0ZW5lcnMiLCAibGlzdGVuZXIiLCAiZXhpc3RlZCIsICJnbG9iYWxDaGFubmVsUmVnaXN0cnkiLCAiY3JlYXRlQ2hhbm5lbFByb3h5IiwgIm1ldGhvZHMiLCAicHJveHkiLCAibWV0aG9kIiwgIkNoYW5uZWxIZWFsdGhNb25pdG9yIiwgImNoYW5uZWxOYW1lIiwgImhlYWx0aENoZWNrIiwgImludGVydmFsTXMiLCAiZXhpc3RpbmdJbnRlcnZhbCIsICJpbnRlcnZhbCIsICJpc0hlYWx0aHkiLCAic3RhdHVzIiwgImdsb2JhbENoYW5uZWxIZWFsdGhNb25pdG9yIiwgImdldE9ySW5zZXJ0IiwgIm1hcCIsICJkZWZhdWx0VmFsdWUiLCAiZ2V0T3JJbnNlcnRDb21wdXRlZCIsICJjYWxsYmFja0Z1bmN0aW9uIiwgImlzSXRlcmFibGUiLCAiaXNLZXlUeXBlIiwgImlzVmFsaWRPYmoiLCAibWVyZ2VCeUtleSIsICJlbnRyaWVzIiwgIkkiLCAicmVtb3ZlRXh0cmEiLCAiZXhFbnRyaWVzIiwgImtleXMiLCAiZSIsICJleGUiLCAiZXhjbHVkZSIsICJudyIsICJrIiwgIm9iamVjdEFzc2lnbiIsICJyZW1vdmVOb3RFeGlzdHMiLCAibWVyZ2VLZXkiLCAiRSIsICJtZXJnZU9iaiIsICJpc05vdEVxdWFsIiwgIksiLCAiYmluZEZ4IiwgImJvdW5kQ3R4IiwgImJpbmRDdHgiLCAiY2FsbEJ5UHJvcCIsICJjdHgiLCAiY2FsbEJ5QWxsUHJvcCIsICJjYWxsSWZOb3ROdWxsIiwgImluZGV4IiwgIm9iamVjdEFzc2lnbk5vdEVxdWFsIiwgImRzdCIsICJzcmMiLCAiaXNPYmplY3ROb3RFcXVhbCIsICJiIiwgImJvdW5kQ3R4U3ltYm9sIiwgImlzQXJyYXlJbnZhbGlkS2V5IiwgImludmFsaWRGb3JBcnJheSIsICJpblByb3h5IiwgImNvbnRleHRpZnkiLCAicGMiLCAiZGVlcE9wZXJhdGVBbmRDbG9uZSIsICIkcHJldiIsICJiaW5kRXZlbnQiLCAib24iLCAicmVzb2x2ZWRTeW1ib2wiLCAiaGFuZGxlZFN5bWJvbCIsICJyZXNvbHZlZE1hcCIsICJoYW5kbGVkTWFwIiwgIiRleHRyYWN0S2V5JCIsICJpc1RoZW5hYmxlIiwgImFjdFdpdGgiLCAicHJvbWlzZU9yUGxhaW4iLCAiUHJvbWlzZUhhbmRsZXIiLCAiI3Jlc29sdmUiLCAiI3JlamVjdCIsICJkZXNjcmlwdG9yIiwgInByb3RvIiwgInV3cCIsICJuZXdUYXJnZXQiLCAiY3QiLCAicmVjZWl2ZXIiLCAiJHRtcCIsICJQcm9taXNlZCIsICJ0aGlzQXJnIiwgImV4aXN0c01hcCIsICJXZWFrUmVmUHJveHlIYW5kbGVyIiwgInRnIiwgIl9yZWNlaXZlciIsICJXUmVmIiwgImlzV2Vha1JlZiIsICJoYW5kbGVyIiwgInBtIiwgImN2dF9jc190b19vcyIsICJwb3NfaW5fY3MiLCAic2l6ZV9pbl9jcyIsICJvcl9pIiwgInNpemVfaW5fb3MiLCAicG9zX2luX3N3YXAiLCAiY3Z0X29zX3RvX2NzIiwgInBvc19pbl9vcyIsICJwb3NfaW5fY3AiLCAiY3Z0X3JlbF9jc190b19vcyIsICJyZWxfaW5fY3MiLCAicmVsX2luX3N3YXAiLCAiY3Z0X3JlbF9vc190b19jcyIsICJyZWxfaW5fb3MiLCAicmVsX2luX2NwIiwgIm5vcm1hbGl6ZUdyaWRMYXlvdXQiLCAibGF5b3V0IiwgIm8iLCAiY2xhbXBHcmlkQ2VsbFR1cGxlIiwgImNlbGwiLCAiY29scyIsICJyb3dzIiwgInJlc29sdmVMb2NhbFBvaW50VG9HcmlkQ2VsbCIsICJsb2NhbFB4IiwgInNpemUiLCAib3JpZW50IiwgIm9wdGlvbnMiLCAiTCIsICJ3IiwgImgiLCAib3NDb29yZCIsICJub3JtYWxpemVkQXJncyIsICJwcm9qZWN0ZWQiLCAiY29udmVydE9yaWVudFB4VG9DWCIsICJub3JtYWxpemVkQ2VsbCIsICJyZWRpcmVjdGVkIiwgInJlZGlyZWN0Q2VsbCIsICJncmlkSXRlbXNBc0FycmF5IiwgImdldFNwYW4iLCAiYXgiLCAiZmFjdG9yIiwgIiRwcmVDZWxsIiwgImdyaWRBcmdzIiwgImljb25zIiwgImNoZWNrQnVzeSIsICJvbmUiLCAicHJlQ2VsbCIsICJjb2x1bW5zIiwgInN1aXRhYmxlIiwgImV4Y2VlZCIsICJidXN5IiwgImNvbXAiLCAibWFrZU9yaWVudEluc2V0IiwgIiRvcmllbnRQeCIsICJib3hJblB4IiwgIm9yaWVudFB4IiwgImdyaWRQeFRvQ1giLCAiZmxvb3JJbk9yaWVudFB4IiwgImluQm94IiwgImZsb29ySW5DWCIsICIkQ1giLCAiY2xpZW50U3BhY2VJbk9yaWVudENYIiwgIiRjbGllbnRQeCIsICJjbGllbnRQeCIsICJvc1NpemUiLCAibm9ybWFsaXplU2xhc2hlcyIsICJpbnB1dCIsICJpc1VzZXJTY29wZVBhdGgiLCAibm9ybWFsaXplZCIsICJzdHJpcFVzZXJTY29wZVByZWZpeCIsICJ0b1VzZXJSZWxhdGl2ZVBhdGgiLCAidG9Vc2VyU2NvcGVQYXRoIiwgInVzZXJQYXRoQ2FuZGlkYXRlcyIsICJzdHJpcHBlZCIsICJpc0lkYlNjb3BlUGF0aCIsICJzdHJpcElkYlNjb3BlUHJlZml4IiwgImlzU3RvcmFnZVNjb3BlUGF0aCIsICJzdHJpcFN0b3JhZ2VTY29wZVByZWZpeCIsICJzdG9yYWdlUGF0aENhbmRpZGF0ZXMiLCAiTU9VTlRFRF9GU19FVkVOVCIsICJNT1VOVEVEX0ZTX0hUVFBfUEFUSCIsICJNT1VOVEVEX0ZTX1dTX1BBVEgiLCAiY3JlYXRlTW91bnRlZEZzSWQiLCAiaXNNb3VudGVkRnNSZXF1ZXN0IiwgImlzTW91bnRlZEZzUmVzcG9uc2UiLCAicGFyc2VNb3VudGVkRnNNZXNzYWdlIiwgInJhdyIsICJyZW5kZXJUYWJOYW1lIiwgInRhYk5hbWUiLCAiUkVNT1ZFX0lGX0hBU19TSU1JTEFSIiwgIm9sZCIsICJpZHgiLCAic3JjT2JqIiwgIlJFTU9WRV9JRl9IQVMiLCAiUFVTSF9PTkNFIiwgIlNQTElDRV9JTlRPX09OQ0UiLCAiY2FjaGVkUGVyRmlsZSIsICJjYWNoZWRQZXJGaWxlTmFtZSIsICJHRVRfT1JfQ0FDSEUiLCAiZmlsZSIsICJibG9iIiwgIkdFVF9PUl9DQUNIRV9CWV9OQU1FIiwgImZpbGVOYW1lIiwgIm1lcmdlQnlFeGlzdHMiLCAiZGF0YVJlZiIsICJyZWZzIiwgImRhdGFNYXAiLCAicmVmc01hcCIsICJQSE9ORV9DQU5ESURBVEVfUkUiLCAiRVhUX0NVVF9SRSIsICJERUZBVUxUX09QVElPTlMiLCAibm9ybWFsaXplT25lIiwgIm9wdHMiLCAicyIsICJoYXNQbHVzSW5TdGFydCIsICJkaWdpdHMiLCAic3BsaXRDYW5kaWRhdGVzIiwgIngiLCAibm9ybWFsaXplUGhvbmVzIiwgIm91dCIsICJjYW5kIiwgIm4iLCAiZ2V0SW5kZXhGb3JSb3ciLCAicm93IiwgInBvcyIsICJnZXRQaG9uZXNGcm9tUm93IiwgImZpbmREdXBsaWNhdGVQaG9uZXMiLCAidXNlck9wdGlvbnMiLCAibnVtYmVyVG9JbmRpY2VzIiwgImluZGV4VG9OdW1iZXJzQWxsIiwgInBob25lc1JhdyIsICJwaG9uZXMiLCAic2V0Rm9ySW5kZXgiLCAiZHVwbGljYXRlc0J5TnVtYmVyIiwgIm51bSIsICJzZXQiLCAiZHVwbGljYXRlc0J5SW5kZXgiLCAiZHVwcyIsICJudW1zIiwgImdldFRpbWVab25lIiwgImlzUHVyZUhITU0iLCAicGFyc2VEYXRlQ29ycmVjdGx5IiwgIm11bHRpcGxpZXIiLCAibSIsICJoaCIsICJtbSIsICJub3ciLCAicGFyc2VBbmRHZXRDb3JyZWN0VGltZSIsICJnZXRJU09XZWVrTnVtYmVyIiwgImRheU51bWJlciIsICJ5ZWFyU3RhcnQiLCAibm9ybWFsaXplU2NoZWR1bGUiLCAiZm9ybWF0QXNUaW1lIiwgInRpbWUiLCAiZm9ybWF0QXNEYXRlIiwgImRhdGUiLCAiZm9ybWF0RGF0ZVRpbWUiLCAidGltZXN0YW1wIiwgImdldENvbXBhcmFibGVUaW1lVmFsdWUiLCAibWF0Y2giLCAiaG91cnMiLCAibWludXRlcyIsICJzZWNvbmRzIiwgIm51bWVyaWMiLCAiaXNEYXRlIiwgImZpcnN0U3RlcCIsICJzZWNvbmRTdGVwIiwgImNoZWNrSW5UaW1lUmFuZ2UiLCAiYmVnaW5UaW1lIiwgImVuZFRpbWUiLCAiY3VycmVudFRpbWUiLCAiY2hlY2tSZW1haW5zVGltZSIsICJtYXhEYXlzIiwgImZhY3Rvck1hc2tlZCIsICJkYXRlTGltaXQiLCAiY29tcHV0ZVRpbWVsaW5lT3JkZXJJbkdlbmVyYWwiLCAidGltZU9mRGF5IiwgIm1pblRpbWVzdGFtcCIsICJkYXlTdGFydCIsICJkZWJvdW5jZSIsICJ0aW1lb3V0SWQiLCAidGhyb3R0bGUiLCAiaW5UaHJvdHRsZSIsICJzbGVlcCIsICJtcyIsICJ1bmlxdWVJZCIsICJwcmVmaXgiLCAiZGVlcENsb25lIiwgImNsb25lZCIsICJpc0VtcHR5IiwgImlzQnJvd3NlciIsICJpc1dvcmtlciJdCn0K
