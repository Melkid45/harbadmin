function Mp(n, e) {
    return function () {
        return n.apply(e, arguments)
    }
}

const {toString: tm} = Object.prototype, {getPrototypeOf: Ic} = Object, {iterator: Fu, toStringTag: Lp} = Symbol,
    Bu = (n => e => {
        const t = tm.call(e);
        return n[t] || (n[t] = t.slice(8, -1).toLowerCase())
    })(Object.create(null)), Cn = n => (n = n.toLowerCase(), e => Bu(e) === n),
    Hu = n => e => typeof e === n, {isArray: oa} = Array, $o = Hu("undefined");

function fs(n) {
    return n !== null && !$o(n) && n.constructor !== null && !$o(n.constructor) && Lr(n.constructor.isBuffer) && n.constructor.isBuffer(n)
}

const Np = Cn("ArrayBuffer");

function rm(n) {
    let e;
    return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? e = ArrayBuffer.isView(n) : e = n && n.buffer && Np(n.buffer), e
}

const nm = Hu("string"), Lr = Hu("function"), Ip = Hu("number"), ds = n => n !== null && typeof n == "object",
    im = n => n === !0 || n === !1, Zs = n => {
        if (Bu(n) !== "object") return !1;
        const e = Ic(n);
        return (e === null || e === Object.prototype || Object.getPrototypeOf(e) === null) && !(Lp in n) && !(Fu in n)
    }, om = n => {
        if (!ds(n) || fs(n)) return !1;
        try {
            return Object.keys(n).length === 0 && Object.getPrototypeOf(n) === Object.prototype
        } catch {
            return !1
        }
    }, am = Cn("Date"), sm = Cn("File"), um = Cn("Blob"), lm = Cn("FileList"), cm = n => ds(n) && Lr(n.pipe), fm = n => {
        let e;
        return n && (typeof FormData == "function" && n instanceof FormData || Lr(n.append) && ((e = Bu(n)) === "formdata" || e === "object" && Lr(n.toString) && n.toString() === "[object FormData]"))
    }, dm = Cn("URLSearchParams"), [pm, hm, gm, vm] = ["ReadableStream", "Request", "Response", "Headers"].map(Cn),
    mm = n => n.trim ? n.trim() : n.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");

function ps(n, e, {allOwnKeys: t = !1} = {}) {
    if (n === null || typeof n > "u") return;
    let r, i;
    if (typeof n != "object" && (n = [n]), oa(n)) for (r = 0, i = n.length; r < i; r++) e.call(null, n[r], r, n); else {
        if (fs(n)) return;
        const a = t ? Object.getOwnPropertyNames(n) : Object.keys(n), u = a.length;
        let l;
        for (r = 0; r < u; r++) l = a[r], e.call(null, n[l], l, n)
    }
}

function jp(n, e) {
    if (fs(n)) return null;
    e = e.toLowerCase();
    const t = Object.keys(n);
    let r = t.length, i;
    for (; r-- > 0;) if (i = t[r], e === i.toLowerCase()) return i;
    return null
}

const Ji = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global,
    Fp = n => !$o(n) && n !== Ji;

function Yl() {
    const {caseless: n, skipUndefined: e} = Fp(this) && this || {}, t = {}, r = (i, a) => {
        const u = n && jp(t, a) || a;
        Zs(t[u]) && Zs(i) ? t[u] = Yl(t[u], i) : Zs(i) ? t[u] = Yl({}, i) : oa(i) ? t[u] = i.slice() : (!e || !$o(i)) && (t[u] = i)
    };
    for (let i = 0, a = arguments.length; i < a; i++) arguments[i] && ps(arguments[i], r);
    return t
}

const ym = (n, e, t, {allOwnKeys: r} = {}) => (ps(e, (i, a) => {
    t && Lr(i) ? n[a] = Mp(i, t) : n[a] = i
}, {allOwnKeys: r}), n), _m = n => (n.charCodeAt(0) === 65279 && (n = n.slice(1)), n), bm = (n, e, t, r) => {
    n.prototype = Object.create(e.prototype, r), n.prototype.constructor = n, Object.defineProperty(n, "super", {value: e.prototype}), t && Object.assign(n.prototype, t)
}, wm = (n, e, t, r) => {
    let i, a, u;
    const l = {};
    if (e = e || {}, n == null) return e;
    do {
        for (i = Object.getOwnPropertyNames(n), a = i.length; a-- > 0;) u = i[a], (!r || r(u, n, e)) && !l[u] && (e[u] = n[u], l[u] = !0);
        n = t !== !1 && Ic(n)
    } while (n && (!t || t(n, e)) && n !== Object.prototype);
    return e
}, xm = (n, e, t) => {
    n = String(n), (t === void 0 || t > n.length) && (t = n.length), t -= e.length;
    const r = n.indexOf(e, t);
    return r !== -1 && r === t
}, Sm = n => {
    if (!n) return null;
    if (oa(n)) return n;
    let e = n.length;
    if (!Ip(e)) return null;
    const t = new Array(e);
    for (; e-- > 0;) t[e] = n[e];
    return t
}, km = (n => e => n && e instanceof n)(typeof Uint8Array < "u" && Ic(Uint8Array)), Tm = (n, e) => {
    const r = (n && n[Fu]).call(n);
    let i;
    for (; (i = r.next()) && !i.done;) {
        const a = i.value;
        e.call(n, a[0], a[1])
    }
}, Em = (n, e) => {
    let t;
    const r = [];
    for (; (t = n.exec(e)) !== null;) r.push(t);
    return r
}, Om = Cn("HTMLFormElement"), Cm = n => n.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function (t, r, i) {
    return r.toUpperCase() + i
}), Kf = (({hasOwnProperty: n}) => (e, t) => n.call(e, t))(Object.prototype), Am = Cn("RegExp"), Bp = (n, e) => {
    const t = Object.getOwnPropertyDescriptors(n), r = {};
    ps(t, (i, a) => {
        let u;
        (u = e(i, a, n)) !== !1 && (r[a] = u || i)
    }), Object.defineProperties(n, r)
}, Pm = n => {
    Bp(n, (e, t) => {
        if (Lr(n) && ["arguments", "caller", "callee"].indexOf(t) !== -1) return !1;
        const r = n[t];
        if (Lr(r)) {
            if (e.enumerable = !1, "writable" in e) {
                e.writable = !1;
                return
            }
            e.set || (e.set = () => {
                throw Error("Can not rewrite read-only method '" + t + "'")
            })
        }
    })
}, Dm = (n, e) => {
    const t = {}, r = i => {
        i.forEach(a => {
            t[a] = !0
        })
    };
    return oa(n) ? r(n) : r(String(n).split(e)), t
}, Rm = () => {
}, Mm = (n, e) => n != null && Number.isFinite(n = +n) ? n : e;

function Lm(n) {
    return !!(n && Lr(n.append) && n[Lp] === "FormData" && n[Fu])
}

const Nm = n => {
        const e = new Array(10), t = (r, i) => {
            if (ds(r)) {
                if (e.indexOf(r) >= 0) return;
                if (fs(r)) return r;
                if (!("toJSON" in r)) {
                    e[i] = r;
                    const a = oa(r) ? [] : {};
                    return ps(r, (u, l) => {
                        const f = t(u, i + 1);
                        !$o(f) && (a[l] = f)
                    }), e[i] = void 0, a
                }
            }
            return r
        };
        return t(n, 0)
    }, Im = Cn("AsyncFunction"), jm = n => n && (ds(n) || Lr(n)) && Lr(n.then) && Lr(n.catch),
    Hp = ((n, e) => n ? setImmediate : e ? ((t, r) => (Ji.addEventListener("message", ({source: i, data: a}) => {
        i === Ji && a === t && r.length && r.shift()()
    }, !1), i => {
        r.push(i), Ji.postMessage(t, "*")
    }))(`axios@${Math.random()}`, []) : t => setTimeout(t))(typeof setImmediate == "function", Lr(Ji.postMessage)),
    Fm = typeof queueMicrotask < "u" ? queueMicrotask.bind(Ji) : typeof process < "u" && process.nextTick || Hp,
    Bm = n => n != null && Lr(n[Fu]), he = {
        isArray: oa,
        isArrayBuffer: Np,
        isBuffer: fs,
        isFormData: fm,
        isArrayBufferView: rm,
        isString: nm,
        isNumber: Ip,
        isBoolean: im,
        isObject: ds,
        isPlainObject: Zs,
        isEmptyObject: om,
        isReadableStream: pm,
        isRequest: hm,
        isResponse: gm,
        isHeaders: vm,
        isUndefined: $o,
        isDate: am,
        isFile: sm,
        isBlob: um,
        isRegExp: Am,
        isFunction: Lr,
        isStream: cm,
        isURLSearchParams: dm,
        isTypedArray: km,
        isFileList: lm,
        forEach: ps,
        merge: Yl,
        extend: ym,
        trim: mm,
        stripBOM: _m,
        inherits: bm,
        toFlatObject: wm,
        kindOf: Bu,
        kindOfTest: Cn,
        endsWith: xm,
        toArray: Sm,
        forEachEntry: Tm,
        matchAll: Em,
        isHTMLForm: Om,
        hasOwnProperty: Kf,
        hasOwnProp: Kf,
        reduceDescriptors: Bp,
        freezeMethods: Pm,
        toObjectSet: Dm,
        toCamelCase: Cm,
        noop: Rm,
        toFiniteNumber: Mm,
        findKey: jp,
        global: Ji,
        isContextDefined: Fp,
        isSpecCompliantForm: Lm,
        toJSONObject: Nm,
        isAsyncFn: Im,
        isThenable: jm,
        setImmediate: Hp,
        asap: Fm,
        isIterable: Bm
    };

function et(n, e, t, r, i) {
    Error.call(this), Error.captureStackTrace ? Error.captureStackTrace(this, this.constructor) : this.stack = new Error().stack, this.message = n, this.name = "AxiosError", e && (this.code = e), t && (this.config = t), r && (this.request = r), i && (this.response = i, this.status = i.status ? i.status : null)
}

he.inherits(et, Error, {
    toJSON: function () {
        return {
            message: this.message,
            name: this.name,
            description: this.description,
            number: this.number,
            fileName: this.fileName,
            lineNumber: this.lineNumber,
            columnNumber: this.columnNumber,
            stack: this.stack,
            config: he.toJSONObject(this.config),
            code: this.code,
            status: this.status
        }
    }
});
const Vp = et.prototype, zp = {};
["ERR_BAD_OPTION_VALUE", "ERR_BAD_OPTION", "ECONNABORTED", "ETIMEDOUT", "ERR_NETWORK", "ERR_FR_TOO_MANY_REDIRECTS", "ERR_DEPRECATED", "ERR_BAD_RESPONSE", "ERR_BAD_REQUEST", "ERR_CANCELED", "ERR_NOT_SUPPORT", "ERR_INVALID_URL"].forEach(n => {
    zp[n] = {value: n}
});
Object.defineProperties(et, zp);
Object.defineProperty(Vp, "isAxiosError", {value: !0});
et.from = (n, e, t, r, i, a) => {
    const u = Object.create(Vp);
    he.toFlatObject(n, u, function (h) {
        return h !== Error.prototype
    }, p => p !== "isAxiosError");
    const l = n && n.message ? n.message : "Error", f = e == null && n ? n.code : e;
    return et.call(u, l, f, t, r, i), n && u.cause == null && Object.defineProperty(u, "cause", {
        value: n,
        configurable: !0
    }), u.name = n && n.name || "Error", a && Object.assign(u, a), u
};
const Hm = null;

function Xl(n) {
    return he.isPlainObject(n) || he.isArray(n)
}

function qp(n) {
    return he.endsWith(n, "[]") ? n.slice(0, -2) : n
}

function Jf(n, e, t) {
    return n ? n.concat(e).map(function (i, a) {
        return i = qp(i), !t && a ? "[" + i + "]" : i
    }).join(t ? "." : "") : e
}

function Vm(n) {
    return he.isArray(n) && !n.some(Xl)
}

const zm = he.toFlatObject(he, {}, null, function (e) {
    return /^is[A-Z]/.test(e)
});

function Vu(n, e, t) {
    if (!he.isObject(n)) throw new TypeError("target must be an object");
    e = e || new FormData, t = he.toFlatObject(t, {metaTokens: !0, dots: !1, indexes: !1}, !1, function (v, k) {
        return !he.isUndefined(k[v])
    });
    const r = t.metaTokens, i = t.visitor || h, a = t.dots, u = t.indexes,
        f = (t.Blob || typeof Blob < "u" && Blob) && he.isSpecCompliantForm(e);
    if (!he.isFunction(i)) throw new TypeError("visitor must be a function");

    function p(x) {
        if (x === null) return "";
        if (he.isDate(x)) return x.toISOString();
        if (he.isBoolean(x)) return x.toString();
        if (!f && he.isBlob(x)) throw new et("Blob is not supported. Use a Buffer instead.");
        return he.isArrayBuffer(x) || he.isTypedArray(x) ? f && typeof Blob == "function" ? new Blob([x]) : Buffer.from(x) : x
    }

    function h(x, v, k) {
        let P = x;
        if (x && !k && typeof x == "object") {
            if (he.endsWith(v, "{}")) v = r ? v : v.slice(0, -2), x = JSON.stringify(x); else if (he.isArray(x) && Vm(x) || (he.isFileList(x) || he.endsWith(v, "[]")) && (P = he.toArray(x))) return v = qp(v), P.forEach(function (M, d) {
                !(he.isUndefined(M) || M === null) && e.append(u === !0 ? Jf([v], d, a) : u === null ? v : v + "[]", p(M))
            }), !1
        }
        return Xl(x) ? !0 : (e.append(Jf(k, v, a), p(x)), !1)
    }

    const T = [], A = Object.assign(zm, {defaultVisitor: h, convertValue: p, isVisitable: Xl});

    function C(x, v) {
        if (!he.isUndefined(x)) {
            if (T.indexOf(x) !== -1) throw Error("Circular reference detected in " + v.join("."));
            T.push(x), he.forEach(x, function (P, E) {
                (!(he.isUndefined(P) || P === null) && i.call(e, P, he.isString(E) ? E.trim() : E, v, A)) === !0 && C(P, v ? v.concat(E) : [E])
            }), T.pop()
        }
    }

    if (!he.isObject(n)) throw new TypeError("data must be an object");
    return C(n), e
}

function Qf(n) {
    const e = {"!": "%21", "'": "%27", "(": "%28", ")": "%29", "~": "%7E", "%20": "+", "%00": "\0"};
    return encodeURIComponent(n).replace(/[!'()~]|%20|%00/g, function (r) {
        return e[r]
    })
}

function jc(n, e) {
    this._pairs = [], n && Vu(n, this, e)
}

const Up = jc.prototype;
Up.append = function (e, t) {
    this._pairs.push([e, t])
};
Up.toString = function (e) {
    const t = e ? function (r) {
        return e.call(this, r, Qf)
    } : Qf;
    return this._pairs.map(function (i) {
        return t(i[0]) + "=" + t(i[1])
    }, "").join("&")
};

function qm(n) {
    return encodeURIComponent(n).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+")
}

function $p(n, e, t) {
    if (!e) return n;
    const r = t && t.encode || qm;
    he.isFunction(t) && (t = {serialize: t});
    const i = t && t.serialize;
    let a;
    if (i ? a = i(e, t) : a = he.isURLSearchParams(e) ? e.toString() : new jc(e, t).toString(r), a) {
        const u = n.indexOf("#");
        u !== -1 && (n = n.slice(0, u)), n += (n.indexOf("?") === -1 ? "?" : "&") + a
    }
    return n
}

class Zf {
    constructor() {
        this.handlers = []
    }

    use(e, t, r) {
        return this.handlers.push({
            fulfilled: e,
            rejected: t,
            synchronous: r ? r.synchronous : !1,
            runWhen: r ? r.runWhen : null
        }), this.handlers.length - 1
    }

    eject(e) {
        this.handlers[e] && (this.handlers[e] = null)
    }

    clear() {
        this.handlers && (this.handlers = [])
    }

    forEach(e) {
        he.forEach(this.handlers, function (r) {
            r !== null && e(r)
        })
    }
}

const Wp = {silentJSONParsing: !0, forcedJSONParsing: !0, clarifyTimeoutError: !1},
    Um = typeof URLSearchParams < "u" ? URLSearchParams : jc, $m = typeof FormData < "u" ? FormData : null,
    Wm = typeof Blob < "u" ? Blob : null, Gm = {
        isBrowser: !0,
        classes: {URLSearchParams: Um, FormData: $m, Blob: Wm},
        protocols: ["http", "https", "file", "blob", "url", "data"]
    }, Fc = typeof window < "u" && typeof document < "u", Kl = typeof navigator == "object" && navigator || void 0,
    Ym = Fc && (!Kl || ["ReactNative", "NativeScript", "NS"].indexOf(Kl.product) < 0),
    Xm = typeof WorkerGlobalScope < "u" && self instanceof WorkerGlobalScope && typeof self.importScripts == "function",
    Km = Fc && window.location.href || "http://localhost", Jm = Object.freeze(Object.defineProperty({
        __proto__: null,
        hasBrowserEnv: Fc,
        hasStandardBrowserEnv: Ym,
        hasStandardBrowserWebWorkerEnv: Xm,
        navigator: Kl,
        origin: Km
    }, Symbol.toStringTag, {value: "Module"})), mr = {...Jm, ...Gm};

function Qm(n, e) {
    return Vu(n, new mr.classes.URLSearchParams, {
        visitor: function (t, r, i, a) {
            return mr.isNode && he.isBuffer(t) ? (this.append(r, t.toString("base64")), !1) : a.defaultVisitor.apply(this, arguments)
        }, ...e
    })
}

function Zm(n) {
    return he.matchAll(/\w+|\[(\w*)]/g, n).map(e => e[0] === "[]" ? "" : e[1] || e[0])
}

function e0(n) {
    const e = {}, t = Object.keys(n);
    let r;
    const i = t.length;
    let a;
    for (r = 0; r < i; r++) a = t[r], e[a] = n[a];
    return e
}

function Gp(n) {
    function e(t, r, i, a) {
        let u = t[a++];
        if (u === "__proto__") return !0;
        const l = Number.isFinite(+u), f = a >= t.length;
        return u = !u && he.isArray(i) ? i.length : u, f ? (he.hasOwnProp(i, u) ? i[u] = [i[u], r] : i[u] = r, !l) : ((!i[u] || !he.isObject(i[u])) && (i[u] = []), e(t, r, i[u], a) && he.isArray(i[u]) && (i[u] = e0(i[u])), !l)
    }

    if (he.isFormData(n) && he.isFunction(n.entries)) {
        const t = {};
        return he.forEachEntry(n, (r, i) => {
            e(Zm(r), i, t, 0)
        }), t
    }
    return null
}

function t0(n, e, t) {
    if (he.isString(n)) try {
        return (e || JSON.parse)(n), he.trim(n)
    } catch (r) {
        if (r.name !== "SyntaxError") throw r
    }
    return (t || JSON.stringify)(n)
}

const hs = {
    transitional: Wp,
    adapter: ["xhr", "http", "fetch"],
    transformRequest: [function (e, t) {
        const r = t.getContentType() || "", i = r.indexOf("application/json") > -1, a = he.isObject(e);
        if (a && he.isHTMLForm(e) && (e = new FormData(e)), he.isFormData(e)) return i ? JSON.stringify(Gp(e)) : e;
        if (he.isArrayBuffer(e) || he.isBuffer(e) || he.isStream(e) || he.isFile(e) || he.isBlob(e) || he.isReadableStream(e)) return e;
        if (he.isArrayBufferView(e)) return e.buffer;
        if (he.isURLSearchParams(e)) return t.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), e.toString();
        let l;
        if (a) {
            if (r.indexOf("application/x-www-form-urlencoded") > -1) return Qm(e, this.formSerializer).toString();
            if ((l = he.isFileList(e)) || r.indexOf("multipart/form-data") > -1) {
                const f = this.env && this.env.FormData;
                return Vu(l ? {"files[]": e} : e, f && new f, this.formSerializer)
            }
        }
        return a || i ? (t.setContentType("application/json", !1), t0(e)) : e
    }],
    transformResponse: [function (e) {
        const t = this.transitional || hs.transitional, r = t && t.forcedJSONParsing, i = this.responseType === "json";
        if (he.isResponse(e) || he.isReadableStream(e)) return e;
        if (e && he.isString(e) && (r && !this.responseType || i)) {
            const u = !(t && t.silentJSONParsing) && i;
            try {
                return JSON.parse(e, this.parseReviver)
            } catch (l) {
                if (u) throw l.name === "SyntaxError" ? et.from(l, et.ERR_BAD_RESPONSE, this, null, this.response) : l
            }
        }
        return e
    }],
    timeout: 0,
    xsrfCookieName: "XSRF-TOKEN",
    xsrfHeaderName: "X-XSRF-TOKEN",
    maxContentLength: -1,
    maxBodyLength: -1,
    env: {FormData: mr.classes.FormData, Blob: mr.classes.Blob},
    validateStatus: function (e) {
        return e >= 200 && e < 300
    },
    headers: {common: {Accept: "application/json, text/plain, */*", "Content-Type": void 0}}
};
he.forEach(["delete", "get", "head", "post", "put", "patch"], n => {
    hs.headers[n] = {}
});
const r0 = he.toObjectSet(["age", "authorization", "content-length", "content-type", "etag", "expires", "from", "host", "if-modified-since", "if-unmodified-since", "last-modified", "location", "max-forwards", "proxy-authorization", "referer", "retry-after", "user-agent"]),
    n0 = n => {
        const e = {};
        let t, r, i;
        return n && n.split(`
`).forEach(function (u) {
            i = u.indexOf(":"), t = u.substring(0, i).trim().toLowerCase(), r = u.substring(i + 1).trim(), !(!t || e[t] && r0[t]) && (t === "set-cookie" ? e[t] ? e[t].push(r) : e[t] = [r] : e[t] = e[t] ? e[t] + ", " + r : r)
        }), e
    }, ed = Symbol("internals");

function va(n) {
    return n && String(n).trim().toLowerCase()
}

function eu(n) {
    return n === !1 || n == null ? n : he.isArray(n) ? n.map(eu) : String(n)
}

function i0(n) {
    const e = Object.create(null), t = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
    let r;
    for (; r = t.exec(n);) e[r[1]] = r[2];
    return e
}

const o0 = n => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(n.trim());

function bl(n, e, t, r, i) {
    if (he.isFunction(r)) return r.call(this, e, t);
    if (i && (e = t), !!he.isString(e)) {
        if (he.isString(r)) return e.indexOf(r) !== -1;
        if (he.isRegExp(r)) return r.test(e)
    }
}

function a0(n) {
    return n.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (e, t, r) => t.toUpperCase() + r)
}

function s0(n, e) {
    const t = he.toCamelCase(" " + e);
    ["get", "set", "has"].forEach(r => {
        Object.defineProperty(n, r + t, {
            value: function (i, a, u) {
                return this[r].call(this, e, i, a, u)
            }, configurable: !0
        })
    })
}

let Nr = class {
    constructor(e) {
        e && this.set(e)
    }

    set(e, t, r) {
        const i = this;

        function a(l, f, p) {
            const h = va(f);
            if (!h) throw new Error("header name must be a non-empty string");
            const T = he.findKey(i, h);
            (!T || i[T] === void 0 || p === !0 || p === void 0 && i[T] !== !1) && (i[T || f] = eu(l))
        }

        const u = (l, f) => he.forEach(l, (p, h) => a(p, h, f));
        if (he.isPlainObject(e) || e instanceof this.constructor) u(e, t); else if (he.isString(e) && (e = e.trim()) && !o0(e)) u(n0(e), t); else if (he.isObject(e) && he.isIterable(e)) {
            let l = {}, f, p;
            for (const h of e) {
                if (!he.isArray(h)) throw TypeError("Object iterator must return a key-value pair");
                l[p = h[0]] = (f = l[p]) ? he.isArray(f) ? [...f, h[1]] : [f, h[1]] : h[1]
            }
            u(l, t)
        } else e != null && a(t, e, r);
        return this
    }

    get(e, t) {
        if (e = va(e), e) {
            const r = he.findKey(this, e);
            if (r) {
                const i = this[r];
                if (!t) return i;
                if (t === !0) return i0(i);
                if (he.isFunction(t)) return t.call(this, i, r);
                if (he.isRegExp(t)) return t.exec(i);
                throw new TypeError("parser must be boolean|regexp|function")
            }
        }
    }

    has(e, t) {
        if (e = va(e), e) {
            const r = he.findKey(this, e);
            return !!(r && this[r] !== void 0 && (!t || bl(this, this[r], r, t)))
        }
        return !1
    }

    delete(e, t) {
        const r = this;
        let i = !1;

        function a(u) {
            if (u = va(u), u) {
                const l = he.findKey(r, u);
                l && (!t || bl(r, r[l], l, t)) && (delete r[l], i = !0)
            }
        }

        return he.isArray(e) ? e.forEach(a) : a(e), i
    }

    clear(e) {
        const t = Object.keys(this);
        let r = t.length, i = !1;
        for (; r--;) {
            const a = t[r];
            (!e || bl(this, this[a], a, e, !0)) && (delete this[a], i = !0)
        }
        return i
    }

    normalize(e) {
        const t = this, r = {};
        return he.forEach(this, (i, a) => {
            const u = he.findKey(r, a);
            if (u) {
                t[u] = eu(i), delete t[a];
                return
            }
            const l = e ? a0(a) : String(a).trim();
            l !== a && delete t[a], t[l] = eu(i), r[l] = !0
        }), this
    }

    concat(...e) {
        return this.constructor.concat(this, ...e)
    }

    toJSON(e) {
        const t = Object.create(null);
        return he.forEach(this, (r, i) => {
            r != null && r !== !1 && (t[i] = e && he.isArray(r) ? r.join(", ") : r)
        }), t
    }

    [Symbol.iterator]() {
        return Object.entries(this.toJSON())[Symbol.iterator]()
    }

    toString() {
        return Object.entries(this.toJSON()).map(([e, t]) => e + ": " + t).join(`
`)
    }

    getSetCookie() {
        return this.get("set-cookie") || []
    }

    get [Symbol.toStringTag]() {
        return "AxiosHeaders"
    }

    static from(e) {
        return e instanceof this ? e : new this(e)
    }

    static concat(e, ...t) {
        const r = new this(e);
        return t.forEach(i => r.set(i)), r
    }

    static accessor(e) {
        const r = (this[ed] = this[ed] = {accessors: {}}).accessors, i = this.prototype;

        function a(u) {
            const l = va(u);
            r[l] || (s0(i, u), r[l] = !0)
        }

        return he.isArray(e) ? e.forEach(a) : a(e), this
    }
};
Nr.accessor(["Content-Type", "Content-Length", "Accept", "Accept-Encoding", "User-Agent", "Authorization"]);
he.reduceDescriptors(Nr.prototype, ({value: n}, e) => {
    let t = e[0].toUpperCase() + e.slice(1);
    return {
        get: () => n, set(r) {
            this[t] = r
        }
    }
});
he.freezeMethods(Nr);

function wl(n, e) {
    const t = this || hs, r = e || t, i = Nr.from(r.headers);
    let a = r.data;
    return he.forEach(n, function (l) {
        a = l.call(t, a, i.normalize(), e ? e.status : void 0)
    }), i.normalize(), a
}

function Yp(n) {
    return !!(n && n.__CANCEL__)
}

function aa(n, e, t) {
    et.call(this, n ?? "canceled", et.ERR_CANCELED, e, t), this.name = "CanceledError"
}

he.inherits(aa, et, {__CANCEL__: !0});

function Xp(n, e, t) {
    const r = t.config.validateStatus;
    !t.status || !r || r(t.status) ? n(t) : e(new et("Request failed with status code " + t.status, [et.ERR_BAD_REQUEST, et.ERR_BAD_RESPONSE][Math.floor(t.status / 100) - 4], t.config, t.request, t))
}

function u0(n) {
    const e = /^([-+\w]{1,25})(:?\/\/|:)/.exec(n);
    return e && e[1] || ""
}

function l0(n, e) {
    n = n || 10;
    const t = new Array(n), r = new Array(n);
    let i = 0, a = 0, u;
    return e = e !== void 0 ? e : 1e3, function (f) {
        const p = Date.now(), h = r[a];
        u || (u = p), t[i] = f, r[i] = p;
        let T = a, A = 0;
        for (; T !== i;) A += t[T++], T = T % n;
        if (i = (i + 1) % n, i === a && (a = (a + 1) % n), p - u < e) return;
        const C = h && p - h;
        return C ? Math.round(A * 1e3 / C) : void 0
    }
}

function c0(n, e) {
    let t = 0, r = 1e3 / e, i, a;
    const u = (p, h = Date.now()) => {
        t = h, i = null, a && (clearTimeout(a), a = null), n(...p)
    };
    return [(...p) => {
        const h = Date.now(), T = h - t;
        T >= r ? u(p, h) : (i = p, a || (a = setTimeout(() => {
            a = null, u(i)
        }, r - T)))
    }, () => i && u(i)]
}

const yu = (n, e, t = 3) => {
        let r = 0;
        const i = l0(50, 250);
        return c0(a => {
            const u = a.loaded, l = a.lengthComputable ? a.total : void 0, f = u - r, p = i(f), h = u <= l;
            r = u;
            const T = {
                loaded: u,
                total: l,
                progress: l ? u / l : void 0,
                bytes: f,
                rate: p || void 0,
                estimated: p && l && h ? (l - u) / p : void 0,
                event: a,
                lengthComputable: l != null,
                [e ? "download" : "upload"]: !0
            };
            n(T)
        }, t)
    }, td = (n, e) => {
        const t = n != null;
        return [r => e[0]({lengthComputable: t, total: n, loaded: r}), e[1]]
    }, rd = n => (...e) => he.asap(() => n(...e)),
    f0 = mr.hasStandardBrowserEnv ? ((n, e) => t => (t = new URL(t, mr.origin), n.protocol === t.protocol && n.host === t.host && (e || n.port === t.port)))(new URL(mr.origin), mr.navigator && /(msie|trident)/i.test(mr.navigator.userAgent)) : () => !0,
    d0 = mr.hasStandardBrowserEnv ? {
        write(n, e, t, r, i, a) {
            const u = [n + "=" + encodeURIComponent(e)];
            he.isNumber(t) && u.push("expires=" + new Date(t).toGMTString()), he.isString(r) && u.push("path=" + r), he.isString(i) && u.push("domain=" + i), a === !0 && u.push("secure"), document.cookie = u.join("; ")
        }, read(n) {
            const e = document.cookie.match(new RegExp("(^|;\\s*)(" + n + ")=([^;]*)"));
            return e ? decodeURIComponent(e[3]) : null
        }, remove(n) {
            this.write(n, "", Date.now() - 864e5)
        }
    } : {
        write() {
        }, read() {
            return null
        }, remove() {
        }
    };

function p0(n) {
    return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(n)
}

function h0(n, e) {
    return e ? n.replace(/\/?\/$/, "") + "/" + e.replace(/^\/+/, "") : n
}

function Kp(n, e, t) {
    let r = !p0(e);
    return n && (r || t == !1) ? h0(n, e) : e
}

const nd = n => n instanceof Nr ? {...n} : n;

function co(n, e) {
    e = e || {};
    const t = {};

    function r(p, h, T, A) {
        return he.isPlainObject(p) && he.isPlainObject(h) ? he.merge.call({caseless: A}, p, h) : he.isPlainObject(h) ? he.merge({}, h) : he.isArray(h) ? h.slice() : h
    }

    function i(p, h, T, A) {
        if (he.isUndefined(h)) {
            if (!he.isUndefined(p)) return r(void 0, p, T, A)
        } else return r(p, h, T, A)
    }

    function a(p, h) {
        if (!he.isUndefined(h)) return r(void 0, h)
    }

    function u(p, h) {
        if (he.isUndefined(h)) {
            if (!he.isUndefined(p)) return r(void 0, p)
        } else return r(void 0, h)
    }

    function l(p, h, T) {
        if (T in e) return r(p, h);
        if (T in n) return r(void 0, p)
    }

    const f = {
        url: a,
        method: a,
        data: a,
        baseURL: u,
        transformRequest: u,
        transformResponse: u,
        paramsSerializer: u,
        timeout: u,
        timeoutMessage: u,
        withCredentials: u,
        withXSRFToken: u,
        adapter: u,
        responseType: u,
        xsrfCookieName: u,
        xsrfHeaderName: u,
        onUploadProgress: u,
        onDownloadProgress: u,
        decompress: u,
        maxContentLength: u,
        maxBodyLength: u,
        beforeRedirect: u,
        transport: u,
        httpAgent: u,
        httpsAgent: u,
        cancelToken: u,
        socketPath: u,
        responseEncoding: u,
        validateStatus: l,
        headers: (p, h, T) => i(nd(p), nd(h), T, !0)
    };
    return he.forEach(Object.keys({...n, ...e}), function (h) {
        const T = f[h] || i, A = T(n[h], e[h], h);
        he.isUndefined(A) && T !== l || (t[h] = A)
    }), t
}

const Jp = n => {
        const e = co({}, n);
        let {data: t, withXSRFToken: r, xsrfHeaderName: i, xsrfCookieName: a, headers: u, auth: l} = e;
        if (e.headers = u = Nr.from(u), e.url = $p(Kp(e.baseURL, e.url, e.allowAbsoluteUrls), n.params, n.paramsSerializer), l && u.set("Authorization", "Basic " + btoa((l.username || "") + ":" + (l.password ? unescape(encodeURIComponent(l.password)) : ""))), he.isFormData(t)) {
            if (mr.hasStandardBrowserEnv || mr.hasStandardBrowserWebWorkerEnv) u.setContentType(void 0); else if (he.isFunction(t.getHeaders)) {
                const f = t.getHeaders(), p = ["content-type", "content-length"];
                Object.entries(f).forEach(([h, T]) => {
                    p.includes(h.toLowerCase()) && u.set(h, T)
                })
            }
        }
        if (mr.hasStandardBrowserEnv && (r && he.isFunction(r) && (r = r(e)), r || r !== !1 && f0(e.url))) {
            const f = i && a && d0.read(a);
            f && u.set(i, f)
        }
        return e
    }, g0 = typeof XMLHttpRequest < "u", v0 = g0 && function (n) {
        return new Promise(function (t, r) {
            const i = Jp(n);
            let a = i.data;
            const u = Nr.from(i.headers).normalize();
            let {responseType: l, onUploadProgress: f, onDownloadProgress: p} = i, h, T, A, C, x;

            function v() {
                C && C(), x && x(), i.cancelToken && i.cancelToken.unsubscribe(h), i.signal && i.signal.removeEventListener("abort", h)
            }

            let k = new XMLHttpRequest;
            k.open(i.method.toUpperCase(), i.url, !0), k.timeout = i.timeout;

            function P() {
                if (!k) return;
                const M = Nr.from("getAllResponseHeaders" in k && k.getAllResponseHeaders()), O = {
                    data: !l || l === "text" || l === "json" ? k.responseText : k.response,
                    status: k.status,
                    statusText: k.statusText,
                    headers: M,
                    config: n,
                    request: k
                };
                Xp(function (s) {
                    t(s), v()
                }, function (s) {
                    r(s), v()
                }, O), k = null
            }

            "onloadend" in k ? k.onloadend = P : k.onreadystatechange = function () {
                !k || k.readyState !== 4 || k.status === 0 && !(k.responseURL && k.responseURL.indexOf("file:") === 0) || setTimeout(P)
            }, k.onabort = function () {
                k && (r(new et("Request aborted", et.ECONNABORTED, n, k)), k = null)
            }, k.onerror = function (d) {
                const O = d && d.message ? d.message : "Network Error", m = new et(O, et.ERR_NETWORK, n, k);
                m.event = d || null, r(m), k = null
            }, k.ontimeout = function () {
                let d = i.timeout ? "timeout of " + i.timeout + "ms exceeded" : "timeout exceeded";
                const O = i.transitional || Wp;
                i.timeoutErrorMessage && (d = i.timeoutErrorMessage), r(new et(d, O.clarifyTimeoutError ? et.ETIMEDOUT : et.ECONNABORTED, n, k)), k = null
            }, a === void 0 && u.setContentType(null), "setRequestHeader" in k && he.forEach(u.toJSON(), function (d, O) {
                k.setRequestHeader(O, d)
            }), he.isUndefined(i.withCredentials) || (k.withCredentials = !!i.withCredentials), l && l !== "json" && (k.responseType = i.responseType), p && ([A, x] = yu(p, !0), k.addEventListener("progress", A)), f && k.upload && ([T, C] = yu(f), k.upload.addEventListener("progress", T), k.upload.addEventListener("loadend", C)), (i.cancelToken || i.signal) && (h = M => {
                k && (r(!M || M.type ? new aa(null, n, k) : M), k.abort(), k = null)
            }, i.cancelToken && i.cancelToken.subscribe(h), i.signal && (i.signal.aborted ? h() : i.signal.addEventListener("abort", h)));
            const E = u0(i.url);
            if (E && mr.protocols.indexOf(E) === -1) {
                r(new et("Unsupported protocol " + E + ":", et.ERR_BAD_REQUEST, n));
                return
            }
            k.send(a || null)
        })
    }, m0 = (n, e) => {
        const {length: t} = n = n ? n.filter(Boolean) : [];
        if (e || t) {
            let r = new AbortController, i;
            const a = function (p) {
                if (!i) {
                    i = !0, l();
                    const h = p instanceof Error ? p : this.reason;
                    r.abort(h instanceof et ? h : new aa(h instanceof Error ? h.message : h))
                }
            };
            let u = e && setTimeout(() => {
                u = null, a(new et(`timeout ${e} of ms exceeded`, et.ETIMEDOUT))
            }, e);
            const l = () => {
                n && (u && clearTimeout(u), u = null, n.forEach(p => {
                    p.unsubscribe ? p.unsubscribe(a) : p.removeEventListener("abort", a)
                }), n = null)
            };
            n.forEach(p => p.addEventListener("abort", a));
            const {signal: f} = r;
            return f.unsubscribe = () => he.asap(l), f
        }
    }, y0 = function* (n, e) {
        let t = n.byteLength;
        if (t < e) {
            yield n;
            return
        }
        let r = 0, i;
        for (; r < t;) i = r + e, yield n.slice(r, i), r = i
    }, _0 = async function* (n, e) {
        for await(const t of b0(n)) yield* y0(t, e)
    }, b0 = async function* (n) {
        if (n[Symbol.asyncIterator]) {
            yield* n;
            return
        }
        const e = n.getReader();
        try {
            for (; ;) {
                const {done: t, value: r} = await e.read();
                if (t) break;
                yield r
            }
        } finally {
            await e.cancel()
        }
    }, id = (n, e, t, r) => {
        const i = _0(n, e);
        let a = 0, u, l = f => {
            u || (u = !0, r && r(f))
        };
        return new ReadableStream({
            async pull(f) {
                try {
                    const {done: p, value: h} = await i.next();
                    if (p) {
                        l(), f.close();
                        return
                    }
                    let T = h.byteLength;
                    if (t) {
                        let A = a += T;
                        t(A)
                    }
                    f.enqueue(new Uint8Array(h))
                } catch (p) {
                    throw l(p), p
                }
            }, cancel(f) {
                return l(f), i.return()
            }
        }, {highWaterMark: 2})
    }, od = 64 * 1024, {isFunction: Ns} = he,
    w0 = (({Request: n, Response: e}) => ({Request: n, Response: e}))(he.global), {
        ReadableStream: ad,
        TextEncoder: sd
    } = he.global, ud = (n, ...e) => {
        try {
            return !!n(...e)
        } catch {
            return !1
        }
    }, x0 = n => {
        n = he.merge.call({skipUndefined: !0}, w0, n);
        const {fetch: e, Request: t, Response: r} = n, i = e ? Ns(e) : typeof fetch == "function", a = Ns(t), u = Ns(r);
        if (!i) return !1;
        const l = i && Ns(ad),
            f = i && (typeof sd == "function" ? (x => v => x.encode(v))(new sd) : async x => new Uint8Array(await new t(x).arrayBuffer())),
            p = a && l && ud(() => {
                let x = !1;
                const v = new t(mr.origin, {
                    body: new ad, method: "POST", get duplex() {
                        return x = !0, "half"
                    }
                }).headers.has("Content-Type");
                return x && !v
            }), h = u && l && ud(() => he.isReadableStream(new r("").body)), T = {stream: h && (x => x.body)};
        i && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach(x => {
            !T[x] && (T[x] = (v, k) => {
                let P = v && v[x];
                if (P) return P.call(v);
                throw new et(`Response type '${x}' is not supported`, et.ERR_NOT_SUPPORT, k)
            })
        });
        const A = async x => {
            if (x == null) return 0;
            if (he.isBlob(x)) return x.size;
            if (he.isSpecCompliantForm(x)) return (await new t(mr.origin, {
                method: "POST",
                body: x
            }).arrayBuffer()).byteLength;
            if (he.isArrayBufferView(x) || he.isArrayBuffer(x)) return x.byteLength;
            if (he.isURLSearchParams(x) && (x = x + ""), he.isString(x)) return (await f(x)).byteLength
        }, C = async (x, v) => {
            const k = he.toFiniteNumber(x.getContentLength());
            return k ?? A(v)
        };
        return async x => {
            let {
                url: v,
                method: k,
                data: P,
                signal: E,
                cancelToken: M,
                timeout: d,
                onDownloadProgress: O,
                onUploadProgress: m,
                responseType: s,
                headers: S,
                withCredentials: _ = "same-origin",
                fetchOptions: y
            } = Jp(x), D = e || fetch;
            s = s ? (s + "").toLowerCase() : "text";
            let R = m0([E, M && M.toAbortSignal()], d), L = null;
            const B = R && R.unsubscribe && (() => {
                R.unsubscribe()
            });
            let q;
            try {
                if (m && p && k !== "get" && k !== "head" && (q = await C(S, P)) !== 0) {
                    let F = new t(v, {method: "POST", body: P, duplex: "half"}), X;
                    if (he.isFormData(P) && (X = F.headers.get("content-type")) && S.setContentType(X), F.body) {
                        const [W, Q] = td(q, yu(rd(m)));
                        P = id(F.body, od, W, Q)
                    }
                }
                he.isString(_) || (_ = _ ? "include" : "omit");
                const $ = a && "credentials" in t.prototype, H = {
                    ...y,
                    signal: R,
                    method: k.toUpperCase(),
                    headers: S.normalize().toJSON(),
                    body: P,
                    duplex: "half",
                    credentials: $ ? _ : void 0
                };
                L = a && new t(v, H);
                let z = await (a ? D(L, y) : D(v, H));
                const G = h && (s === "stream" || s === "response");
                if (h && (O || G && B)) {
                    const F = {};
                    ["status", "statusText", "headers"].forEach(ae => {
                        F[ae] = z[ae]
                    });
                    const X = he.toFiniteNumber(z.headers.get("content-length")), [W, Q] = O && td(X, yu(rd(O), !0)) || [];
                    z = new r(id(z.body, od, W, () => {
                        Q && Q(), B && B()
                    }), F)
                }
                s = s || "text";
                let w = await T[he.findKey(T, s) || "text"](z, x);
                return !G && B && B(), await new Promise((F, X) => {
                    Xp(F, X, {
                        data: w,
                        headers: Nr.from(z.headers),
                        status: z.status,
                        statusText: z.statusText,
                        config: x,
                        request: L
                    })
                })
            } catch ($) {
                throw B && B(), $ && $.name === "TypeError" && /Load failed|fetch/i.test($.message) ? Object.assign(new et("Network Error", et.ERR_NETWORK, x, L), {cause: $.cause || $}) : et.from($, $ && $.code, x, L)
            }
        }
    }, S0 = new Map, Qp = n => {
        let e = n ? n.env : {};
        const {fetch: t, Request: r, Response: i} = e, a = [r, i, t];
        let u = a.length, l = u, f, p, h = S0;
        for (; l--;) f = a[l], p = h.get(f), p === void 0 && h.set(f, p = l ? new Map : x0(e)), h = p;
        return p
    };
Qp();
const Jl = {http: Hm, xhr: v0, fetch: {get: Qp}};
he.forEach(Jl, (n, e) => {
    if (n) {
        try {
            Object.defineProperty(n, "name", {value: e})
        } catch {
        }
        Object.defineProperty(n, "adapterName", {value: e})
    }
});
const ld = n => `- ${n}`, k0 = n => he.isFunction(n) || n === null || n === !1, Zp = {
    getAdapter: (n, e) => {
        n = he.isArray(n) ? n : [n];
        const {length: t} = n;
        let r, i;
        const a = {};
        for (let u = 0; u < t; u++) {
            r = n[u];
            let l;
            if (i = r, !k0(r) && (i = Jl[(l = String(r)).toLowerCase()], i === void 0)) throw new et(`Unknown adapter '${l}'`);
            if (i && (he.isFunction(i) || (i = i.get(e)))) break;
            a[l || "#" + u] = i
        }
        if (!i) {
            const u = Object.entries(a).map(([f, p]) => `adapter ${f} ` + (p === !1 ? "is not supported by the environment" : "is not available in the build"));
            let l = t ? u.length > 1 ? `since :
` + u.map(ld).join(`
`) : " " + ld(u[0]) : "as no adapter specified";
            throw new et("There is no suitable adapter to dispatch the request " + l, "ERR_NOT_SUPPORT")
        }
        return i
    }, adapters: Jl
};

function xl(n) {
    if (n.cancelToken && n.cancelToken.throwIfRequested(), n.signal && n.signal.aborted) throw new aa(null, n)
}

function cd(n) {
    return xl(n), n.headers = Nr.from(n.headers), n.data = wl.call(n, n.transformRequest), ["post", "put", "patch"].indexOf(n.method) !== -1 && n.headers.setContentType("application/x-www-form-urlencoded", !1), Zp.getAdapter(n.adapter || hs.adapter, n)(n).then(function (r) {
        return xl(n), r.data = wl.call(n, n.transformResponse, r), r.headers = Nr.from(r.headers), r
    }, function (r) {
        return Yp(r) || (xl(n), r && r.response && (r.response.data = wl.call(n, n.transformResponse, r.response), r.response.headers = Nr.from(r.response.headers))), Promise.reject(r)
    })
}

const eh = "1.12.2", zu = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((n, e) => {
    zu[n] = function (r) {
        return typeof r === n || "a" + (e < 1 ? "n " : " ") + n
    }
});
const fd = {};
zu.transitional = function (e, t, r) {
    function i(a, u) {
        return "[Axios v" + eh + "] Transitional option '" + a + "'" + u + (r ? ". " + r : "")
    }

    return (a, u, l) => {
        if (e === !1) throw new et(i(u, " has been removed" + (t ? " in " + t : "")), et.ERR_DEPRECATED);
        return t && !fd[u] && (fd[u] = !0, console.warn(i(u, " has been deprecated since v" + t + " and will be removed in the near future"))), e ? e(a, u, l) : !0
    }
};
zu.spelling = function (e) {
    return (t, r) => (console.warn(`${r} is likely a misspelling of ${e}`), !0)
};

function T0(n, e, t) {
    if (typeof n != "object") throw new et("options must be an object", et.ERR_BAD_OPTION_VALUE);
    const r = Object.keys(n);
    let i = r.length;
    for (; i-- > 0;) {
        const a = r[i], u = e[a];
        if (u) {
            const l = n[a], f = l === void 0 || u(l, a, n);
            if (f !== !0) throw new et("option " + a + " must be " + f, et.ERR_BAD_OPTION_VALUE);
            continue
        }
        if (t !== !0) throw new et("Unknown option " + a, et.ERR_BAD_OPTION)
    }
}

const tu = {assertOptions: T0, validators: zu}, In = tu.validators;
let eo = class {
    constructor(e) {
        this.defaults = e || {}, this.interceptors = {request: new Zf, response: new Zf}
    }

    async request(e, t) {
        try {
            return await this._request(e, t)
        } catch (r) {
            if (r instanceof Error) {
                let i = {};
                Error.captureStackTrace ? Error.captureStackTrace(i) : i = new Error;
                const a = i.stack ? i.stack.replace(/^.+\n/, "") : "";
                try {
                    r.stack ? a && !String(r.stack).endsWith(a.replace(/^.+\n.+\n/, "")) && (r.stack += `
` + a) : r.stack = a
                } catch {
                }
            }
            throw r
        }
    }

    _request(e, t) {
        typeof e == "string" ? (t = t || {}, t.url = e) : t = e || {}, t = co(this.defaults, t);
        const {transitional: r, paramsSerializer: i, headers: a} = t;
        r !== void 0 && tu.assertOptions(r, {
            silentJSONParsing: In.transitional(In.boolean),
            forcedJSONParsing: In.transitional(In.boolean),
            clarifyTimeoutError: In.transitional(In.boolean)
        }, !1), i != null && (he.isFunction(i) ? t.paramsSerializer = {serialize: i} : tu.assertOptions(i, {
            encode: In.function,
            serialize: In.function
        }, !0)), t.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? t.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : t.allowAbsoluteUrls = !0), tu.assertOptions(t, {
            baseUrl: In.spelling("baseURL"),
            withXsrfToken: In.spelling("withXSRFToken")
        }, !0), t.method = (t.method || this.defaults.method || "get").toLowerCase();
        let u = a && he.merge(a.common, a[t.method]);
        a && he.forEach(["delete", "get", "head", "post", "put", "patch", "common"], x => {
            delete a[x]
        }), t.headers = Nr.concat(u, a);
        const l = [];
        let f = !0;
        this.interceptors.request.forEach(function (v) {
            typeof v.runWhen == "function" && v.runWhen(t) === !1 || (f = f && v.synchronous, l.unshift(v.fulfilled, v.rejected))
        });
        const p = [];
        this.interceptors.response.forEach(function (v) {
            p.push(v.fulfilled, v.rejected)
        });
        let h, T = 0, A;
        if (!f) {
            const x = [cd.bind(this), void 0];
            for (x.unshift(...l), x.push(...p), A = x.length, h = Promise.resolve(t); T < A;) h = h.then(x[T++], x[T++]);
            return h
        }
        A = l.length;
        let C = t;
        for (; T < A;) {
            const x = l[T++], v = l[T++];
            try {
                C = x(C)
            } catch (k) {
                v.call(this, k);
                break
            }
        }
        try {
            h = cd.call(this, C)
        } catch (x) {
            return Promise.reject(x)
        }
        for (T = 0, A = p.length; T < A;) h = h.then(p[T++], p[T++]);
        return h
    }

    getUri(e) {
        e = co(this.defaults, e);
        const t = Kp(e.baseURL, e.url, e.allowAbsoluteUrls);
        return $p(t, e.params, e.paramsSerializer)
    }
};
he.forEach(["delete", "get", "head", "options"], function (e) {
    eo.prototype[e] = function (t, r) {
        return this.request(co(r || {}, {method: e, url: t, data: (r || {}).data}))
    }
});
he.forEach(["post", "put", "patch"], function (e) {
    function t(r) {
        return function (a, u, l) {
            return this.request(co(l || {}, {
                method: e,
                headers: r ? {"Content-Type": "multipart/form-data"} : {},
                url: a,
                data: u
            }))
        }
    }

    eo.prototype[e] = t(), eo.prototype[e + "Form"] = t(!0)
});
let E0 = class th {
    constructor(e) {
        if (typeof e != "function") throw new TypeError("executor must be a function.");
        let t;
        this.promise = new Promise(function (a) {
            t = a
        });
        const r = this;
        this.promise.then(i => {
            if (!r._listeners) return;
            let a = r._listeners.length;
            for (; a-- > 0;) r._listeners[a](i);
            r._listeners = null
        }), this.promise.then = i => {
            let a;
            const u = new Promise(l => {
                r.subscribe(l), a = l
            }).then(i);
            return u.cancel = function () {
                r.unsubscribe(a)
            }, u
        }, e(function (a, u, l) {
            r.reason || (r.reason = new aa(a, u, l), t(r.reason))
        })
    }

    throwIfRequested() {
        if (this.reason) throw this.reason
    }

    subscribe(e) {
        if (this.reason) {
            e(this.reason);
            return
        }
        this._listeners ? this._listeners.push(e) : this._listeners = [e]
    }

    unsubscribe(e) {
        if (!this._listeners) return;
        const t = this._listeners.indexOf(e);
        t !== -1 && this._listeners.splice(t, 1)
    }

    toAbortSignal() {
        const e = new AbortController, t = r => {
            e.abort(r)
        };
        return this.subscribe(t), e.signal.unsubscribe = () => this.unsubscribe(t), e.signal
    }

    static source() {
        let e;
        return {
            token: new th(function (i) {
                e = i
            }), cancel: e
        }
    }
};

function O0(n) {
    return function (t) {
        return n.apply(null, t)
    }
}

function C0(n) {
    return he.isObject(n) && n.isAxiosError === !0
}

const Ql = {
    Continue: 100,
    SwitchingProtocols: 101,
    Processing: 102,
    EarlyHints: 103,
    Ok: 200,
    Created: 201,
    Accepted: 202,
    NonAuthoritativeInformation: 203,
    NoContent: 204,
    ResetContent: 205,
    PartialContent: 206,
    MultiStatus: 207,
    AlreadyReported: 208,
    ImUsed: 226,
    MultipleChoices: 300,
    MovedPermanently: 301,
    Found: 302,
    SeeOther: 303,
    NotModified: 304,
    UseProxy: 305,
    Unused: 306,
    TemporaryRedirect: 307,
    PermanentRedirect: 308,
    BadRequest: 400,
    Unauthorized: 401,
    PaymentRequired: 402,
    Forbidden: 403,
    NotFound: 404,
    MethodNotAllowed: 405,
    NotAcceptable: 406,
    ProxyAuthenticationRequired: 407,
    RequestTimeout: 408,
    Conflict: 409,
    Gone: 410,
    LengthRequired: 411,
    PreconditionFailed: 412,
    PayloadTooLarge: 413,
    UriTooLong: 414,
    UnsupportedMediaType: 415,
    RangeNotSatisfiable: 416,
    ExpectationFailed: 417,
    ImATeapot: 418,
    MisdirectedRequest: 421,
    UnprocessableEntity: 422,
    Locked: 423,
    FailedDependency: 424,
    TooEarly: 425,
    UpgradeRequired: 426,
    PreconditionRequired: 428,
    TooManyRequests: 429,
    RequestHeaderFieldsTooLarge: 431,
    UnavailableForLegalReasons: 451,
    InternalServerError: 500,
    NotImplemented: 501,
    BadGateway: 502,
    ServiceUnavailable: 503,
    GatewayTimeout: 504,
    HttpVersionNotSupported: 505,
    VariantAlsoNegotiates: 506,
    InsufficientStorage: 507,
    LoopDetected: 508,
    NotExtended: 510,
    NetworkAuthenticationRequired: 511
};
Object.entries(Ql).forEach(([n, e]) => {
    Ql[e] = n
});

function rh(n) {
    const e = new eo(n), t = Mp(eo.prototype.request, e);
    return he.extend(t, eo.prototype, e, {allOwnKeys: !0}), he.extend(t, e, null, {allOwnKeys: !0}), t.create = function (i) {
        return rh(co(n, i))
    }, t
}

const Gt = rh(hs);
Gt.Axios = eo;
Gt.CanceledError = aa;
Gt.CancelToken = E0;
Gt.isCancel = Yp;
Gt.VERSION = eh;
Gt.toFormData = Vu;
Gt.AxiosError = et;
Gt.Cancel = Gt.CanceledError;
Gt.all = function (e) {
    return Promise.all(e)
};
Gt.spread = O0;
Gt.isAxiosError = C0;
Gt.mergeConfig = co;
Gt.AxiosHeaders = Nr;
Gt.formToJSON = n => Gp(he.isHTMLForm(n) ? new FormData(n) : n);
Gt.getAdapter = Zp.getAdapter;
Gt.HttpStatusCode = Ql;
Gt.default = Gt;
const {
    Axios: Rw,
    AxiosError: Mw,
    CanceledError: Lw,
    isCancel: Nw,
    CancelToken: Iw,
    VERSION: jw,
    all: Fw,
    Cancel: Bw,
    isAxiosError: Hw,
    spread: Vw,
    toFormData: zw,
    AxiosHeaders: qw,
    HttpStatusCode: Uw,
    formToJSON: $w,
    getAdapter: Ww,
    mergeConfig: Gw
} = Gt;
window.axios = Gt;
window.axios.defaults.headers.common["X-Requested-With"] = "XMLHttpRequest";

function nh(n) {
    return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n
}

var ru = {exports: {}};/*!
 * jQuery JavaScript Library v3.7.1
 * https://jquery.com/
 *
 * Copyright OpenJS Foundation and other contributors
 * Released under the MIT license
 * https://jquery.org/license
 *
 * Date: 2023-08-28T13:37Z
 */
var A0 = ru.exports, dd;

function P0() {
    return dd || (dd = 1, (function (n) {
        (function (e, t) {
            n.exports = e.document ? t(e, !0) : function (r) {
                if (!r.document) throw new Error("jQuery requires a window with a document");
                return t(r)
            }
        })(typeof window < "u" ? window : A0, function (e, t) {
            var r = [], i = Object.getPrototypeOf, a = r.slice, u = r.flat ? function (o) {
                    return r.flat.call(o)
                } : function (o) {
                    return r.concat.apply([], o)
                }, l = r.push, f = r.indexOf, p = {}, h = p.toString, T = p.hasOwnProperty, A = T.toString,
                C = A.call(Object), x = {}, v = function (c) {
                    return typeof c == "function" && typeof c.nodeType != "number" && typeof c.item != "function"
                }, k = function (c) {
                    return c != null && c === c.window
                }, P = e.document, E = {type: !0, src: !0, nonce: !0, noModule: !0};

            function M(o, c, g) {
                g = g || P;
                var b, N, I = g.createElement("script");
                if (I.text = o, c) for (b in E) N = c[b] || c.getAttribute && c.getAttribute(b), N && I.setAttribute(b, N);
                g.head.appendChild(I).parentNode.removeChild(I)
            }

            function d(o) {
                return o == null ? o + "" : typeof o == "object" || typeof o == "function" ? p[h.call(o)] || "object" : typeof o
            }

            var O = "3.7.1", m = /HTML$/i, s = function (o, c) {
                return new s.fn.init(o, c)
            };
            s.fn = s.prototype = {
                jquery: O, constructor: s, length: 0, toArray: function () {
                    return a.call(this)
                }, get: function (o) {
                    return o == null ? a.call(this) : o < 0 ? this[o + this.length] : this[o]
                }, pushStack: function (o) {
                    var c = s.merge(this.constructor(), o);
                    return c.prevObject = this, c
                }, each: function (o) {
                    return s.each(this, o)
                }, map: function (o) {
                    return this.pushStack(s.map(this, function (c, g) {
                        return o.call(c, g, c)
                    }))
                }, slice: function () {
                    return this.pushStack(a.apply(this, arguments))
                }, first: function () {
                    return this.eq(0)
                }, last: function () {
                    return this.eq(-1)
                }, even: function () {
                    return this.pushStack(s.grep(this, function (o, c) {
                        return (c + 1) % 2
                    }))
                }, odd: function () {
                    return this.pushStack(s.grep(this, function (o, c) {
                        return c % 2
                    }))
                }, eq: function (o) {
                    var c = this.length, g = +o + (o < 0 ? c : 0);
                    return this.pushStack(g >= 0 && g < c ? [this[g]] : [])
                }, end: function () {
                    return this.prevObject || this.constructor()
                }, push: l, sort: r.sort, splice: r.splice
            }, s.extend = s.fn.extend = function () {
                var o, c, g, b, N, I, j = arguments[0] || {}, Y = 1, U = arguments.length, ee = !1;
                for (typeof j == "boolean" && (ee = j, j = arguments[Y] || {}, Y++), typeof j != "object" && !v(j) && (j = {}), Y === U && (j = this, Y--); Y < U; Y++) if ((o = arguments[Y]) != null) for (c in o) b = o[c], !(c === "__proto__" || j === b) && (ee && b && (s.isPlainObject(b) || (N = Array.isArray(b))) ? (g = j[c], N && !Array.isArray(g) ? I = [] : !N && !s.isPlainObject(g) ? I = {} : I = g, N = !1, j[c] = s.extend(ee, I, b)) : b !== void 0 && (j[c] = b));
                return j
            }, s.extend({
                expando: "jQuery" + (O + Math.random()).replace(/\D/g, ""), isReady: !0, error: function (o) {
                    throw new Error(o)
                }, noop: function () {
                }, isPlainObject: function (o) {
                    var c, g;
                    return !o || h.call(o) !== "[object Object]" ? !1 : (c = i(o), c ? (g = T.call(c, "constructor") && c.constructor, typeof g == "function" && A.call(g) === C) : !0)
                }, isEmptyObject: function (o) {
                    var c;
                    for (c in o) return !1;
                    return !0
                }, globalEval: function (o, c, g) {
                    M(o, {nonce: c && c.nonce}, g)
                }, each: function (o, c) {
                    var g, b = 0;
                    if (S(o)) for (g = o.length; b < g && c.call(o[b], b, o[b]) !== !1; b++) ; else for (b in o) if (c.call(o[b], b, o[b]) === !1) break;
                    return o
                }, text: function (o) {
                    var c, g = "", b = 0, N = o.nodeType;
                    if (!N) for (; c = o[b++];) g += s.text(c);
                    return N === 1 || N === 11 ? o.textContent : N === 9 ? o.documentElement.textContent : N === 3 || N === 4 ? o.nodeValue : g
                }, makeArray: function (o, c) {
                    var g = c || [];
                    return o != null && (S(Object(o)) ? s.merge(g, typeof o == "string" ? [o] : o) : l.call(g, o)), g
                }, inArray: function (o, c, g) {
                    return c == null ? -1 : f.call(c, o, g)
                }, isXMLDoc: function (o) {
                    var c = o && o.namespaceURI, g = o && (o.ownerDocument || o).documentElement;
                    return !m.test(c || g && g.nodeName || "HTML")
                }, merge: function (o, c) {
                    for (var g = +c.length, b = 0, N = o.length; b < g; b++) o[N++] = c[b];
                    return o.length = N, o
                }, grep: function (o, c, g) {
                    for (var b, N = [], I = 0, j = o.length, Y = !g; I < j; I++) b = !c(o[I], I), b !== Y && N.push(o[I]);
                    return N
                }, map: function (o, c, g) {
                    var b, N, I = 0, j = [];
                    if (S(o)) for (b = o.length; I < b; I++) N = c(o[I], I, g), N != null && j.push(N); else for (I in o) N = c(o[I], I, g), N != null && j.push(N);
                    return u(j)
                }, guid: 1, support: x
            }), typeof Symbol == "function" && (s.fn[Symbol.iterator] = r[Symbol.iterator]), s.each("Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "), function (o, c) {
                p["[object " + c + "]"] = c.toLowerCase()
            });

            function S(o) {
                var c = !!o && "length" in o && o.length, g = d(o);
                return v(o) || k(o) ? !1 : g === "array" || c === 0 || typeof c == "number" && c > 0 && c - 1 in o
            }

            function _(o, c) {
                return o.nodeName && o.nodeName.toLowerCase() === c.toLowerCase()
            }

            var y = r.pop, D = r.sort, R = r.splice, L = "[\\x20\\t\\r\\n\\f]",
                B = new RegExp("^" + L + "+|((?:^|[^\\\\])(?:\\\\.)*)" + L + "+$", "g");
            s.contains = function (o, c) {
                var g = c && c.parentNode;
                return o === g || !!(g && g.nodeType === 1 && (o.contains ? o.contains(g) : o.compareDocumentPosition && o.compareDocumentPosition(g) & 16))
            };
            var q = /([\0-\x1f\x7f]|^-?\d)|^-$|[^\x80-\uFFFF\w-]/g;

            function $(o, c) {
                return c ? o === "\0" ? "�" : o.slice(0, -1) + "\\" + o.charCodeAt(o.length - 1).toString(16) + " " : "\\" + o
            }

            s.escapeSelector = function (o) {
                return (o + "").replace(q, $)
            };
            var H = P, z = l;
            (function () {
                var o, c, g, b, N, I = z, j, Y, U, ee, ve, be = s.expando, ue = 0, Se = 0, Ke = Ds(), mt = Ds(),
                    nt = Ds(), lr = Ds(), tr = function (V, J) {
                        return V === J && (N = !0), 0
                    },
                    Dn = "checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped",
                    Rn = "(?:\\\\[\\da-fA-F]{1,6}" + L + "?|\\\\[^\\r\\n\\f]|[\\w-]|[^\0-\\x7f])+",
                    pt = "\\[" + L + "*(" + Rn + ")(?:" + L + "*([*^$|!~]?=)" + L + `*(?:'((?:\\\\.|[^\\\\'])*)'|"((?:\\\\.|[^\\\\"])*)"|(` + Rn + "))|)" + L + "*\\]",
                    zi = ":(" + Rn + `)(?:\\((('((?:\\\\.|[^\\\\'])*)'|"((?:\\\\.|[^\\\\"])*)")|((?:\\\\.|[^\\\\()[\\]]|` + pt + ")*)|.*)\\)|)",
                    yt = new RegExp(L + "+", "g"), zt = new RegExp("^" + L + "*," + L + "*"),
                    pa = new RegExp("^" + L + "*([>+~]|" + L + ")" + L + "*"), pl = new RegExp(L + "|>"),
                    Mn = new RegExp(zi), ha = new RegExp("^" + Rn + "$"), Ln = {
                        ID: new RegExp("^#(" + Rn + ")"),
                        CLASS: new RegExp("^\\.(" + Rn + ")"),
                        TAG: new RegExp("^(" + Rn + "|[*])"),
                        ATTR: new RegExp("^" + pt),
                        PSEUDO: new RegExp("^" + zi),
                        CHILD: new RegExp("^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\(" + L + "*(even|odd|(([+-]|)(\\d*)n|)" + L + "*(?:([+-]|)" + L + "*(\\d+)|))" + L + "*\\)|)", "i"),
                        bool: new RegExp("^(?:" + Dn + ")$", "i"),
                        needsContext: new RegExp("^" + L + "*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\(" + L + "*((?:-\\d)?\\d*)" + L + "*\\)|)(?=[^-]|$)", "i")
                    }, pi = /^(?:input|select|textarea|button)$/i, hi = /^h\d$/i, an = /^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,
                    hl = /[+~]/, Qn = new RegExp("\\\\[\\da-fA-F]{1,6}" + L + "?|\\\\([^\\r\\n\\f])", "g"),
                    Zn = function (V, J) {
                        var se = "0x" + V.slice(1) - 65536;
                        return J || (se < 0 ? String.fromCharCode(se + 65536) : String.fromCharCode(se >> 10 | 55296, se & 1023 | 56320))
                    }, Yv = function () {
                        gi()
                    }, Xv = Ms(function (V) {
                        return V.disabled === !0 && _(V, "fieldset")
                    }, {dir: "parentNode", next: "legend"});

                function Kv() {
                    try {
                        return j.activeElement
                    } catch {
                    }
                }

                try {
                    I.apply(r = a.call(H.childNodes), H.childNodes), r[H.childNodes.length].nodeType
                } catch {
                    I = {
                        apply: function (J, se) {
                            z.apply(J, a.call(se))
                        }, call: function (J) {
                            z.apply(J, a.call(arguments, 1))
                        }
                    }
                }

                function St(V, J, se, de) {
                    var _e, ke, Pe, Ie, De, ct, Xe, Je = J && J.ownerDocument, ft = J ? J.nodeType : 9;
                    if (se = se || [], typeof V != "string" || !V || ft !== 1 && ft !== 9 && ft !== 11) return se;
                    if (!de && (gi(J), J = J || j, U)) {
                        if (ft !== 11 && (De = an.exec(V))) if (_e = De[1]) {
                            if (ft === 9) if (Pe = J.getElementById(_e)) {
                                if (Pe.id === _e) return I.call(se, Pe), se
                            } else return se; else if (Je && (Pe = Je.getElementById(_e)) && St.contains(J, Pe) && Pe.id === _e) return I.call(se, Pe), se
                        } else {
                            if (De[2]) return I.apply(se, J.getElementsByTagName(V)), se;
                            if ((_e = De[3]) && J.getElementsByClassName) return I.apply(se, J.getElementsByClassName(_e)), se
                        }
                        if (!lr[V + " "] && (!ee || !ee.test(V))) {
                            if (Xe = V, Je = J, ft === 1 && (pl.test(V) || pa.test(V))) {
                                for (Je = hl.test(V) && gl(J.parentNode) || J, (Je != J || !x.scope) && ((Ie = J.getAttribute("id")) ? Ie = s.escapeSelector(Ie) : J.setAttribute("id", Ie = be)), ct = ga(V), ke = ct.length; ke--;) ct[ke] = (Ie ? "#" + Ie : ":scope") + " " + Rs(ct[ke]);
                                Xe = ct.join(",")
                            }
                            try {
                                return I.apply(se, Je.querySelectorAll(Xe)), se
                            } catch {
                                lr(V, !0)
                            } finally {
                                Ie === be && J.removeAttribute("id")
                            }
                        }
                    }
                    return Xf(V.replace(B, "$1"), J, se, de)
                }

                function Ds() {
                    var V = [];

                    function J(se, de) {
                        return V.push(se + " ") > c.cacheLength && delete J[V.shift()], J[se + " "] = de
                    }

                    return J
                }

                function Sn(V) {
                    return V[be] = !0, V
                }

                function So(V) {
                    var J = j.createElement("fieldset");
                    try {
                        return !!V(J)
                    } catch {
                        return !1
                    } finally {
                        J.parentNode && J.parentNode.removeChild(J), J = null
                    }
                }

                function Jv(V) {
                    return function (J) {
                        return _(J, "input") && J.type === V
                    }
                }

                function Qv(V) {
                    return function (J) {
                        return (_(J, "input") || _(J, "button")) && J.type === V
                    }
                }

                function Gf(V) {
                    return function (J) {
                        return "form" in J ? J.parentNode && J.disabled === !1 ? "label" in J ? "label" in J.parentNode ? J.parentNode.disabled === V : J.disabled === V : J.isDisabled === V || J.isDisabled !== !V && Xv(J) === V : J.disabled === V : "label" in J ? J.disabled === V : !1
                    }
                }

                function qi(V) {
                    return Sn(function (J) {
                        return J = +J, Sn(function (se, de) {
                            for (var _e, ke = V([], se.length, J), Pe = ke.length; Pe--;) se[_e = ke[Pe]] && (se[_e] = !(de[_e] = se[_e]))
                        })
                    })
                }

                function gl(V) {
                    return V && typeof V.getElementsByTagName < "u" && V
                }

                function gi(V) {
                    var J, se = V ? V.ownerDocument || V : H;
                    return se == j || se.nodeType !== 9 || !se.documentElement || (j = se, Y = j.documentElement, U = !s.isXMLDoc(j), ve = Y.matches || Y.webkitMatchesSelector || Y.msMatchesSelector, Y.msMatchesSelector && H != j && (J = j.defaultView) && J.top !== J && J.addEventListener("unload", Yv), x.getById = So(function (de) {
                        return Y.appendChild(de).id = s.expando, !j.getElementsByName || !j.getElementsByName(s.expando).length
                    }), x.disconnectedMatch = So(function (de) {
                        return ve.call(de, "*")
                    }), x.scope = So(function () {
                        return j.querySelectorAll(":scope")
                    }), x.cssHas = So(function () {
                        try {
                            return j.querySelector(":has(*,:jqfake)"), !1
                        } catch {
                            return !0
                        }
                    }), x.getById ? (c.filter.ID = function (de) {
                        var _e = de.replace(Qn, Zn);
                        return function (ke) {
                            return ke.getAttribute("id") === _e
                        }
                    }, c.find.ID = function (de, _e) {
                        if (typeof _e.getElementById < "u" && U) {
                            var ke = _e.getElementById(de);
                            return ke ? [ke] : []
                        }
                    }) : (c.filter.ID = function (de) {
                        var _e = de.replace(Qn, Zn);
                        return function (ke) {
                            var Pe = typeof ke.getAttributeNode < "u" && ke.getAttributeNode("id");
                            return Pe && Pe.value === _e
                        }
                    }, c.find.ID = function (de, _e) {
                        if (typeof _e.getElementById < "u" && U) {
                            var ke, Pe, Ie, De = _e.getElementById(de);
                            if (De) {
                                if (ke = De.getAttributeNode("id"), ke && ke.value === de) return [De];
                                for (Ie = _e.getElementsByName(de), Pe = 0; De = Ie[Pe++];) if (ke = De.getAttributeNode("id"), ke && ke.value === de) return [De]
                            }
                            return []
                        }
                    }), c.find.TAG = function (de, _e) {
                        return typeof _e.getElementsByTagName < "u" ? _e.getElementsByTagName(de) : _e.querySelectorAll(de)
                    }, c.find.CLASS = function (de, _e) {
                        if (typeof _e.getElementsByClassName < "u" && U) return _e.getElementsByClassName(de)
                    }, ee = [], So(function (de) {
                        var _e;
                        Y.appendChild(de).innerHTML = "<a id='" + be + "' href='' disabled='disabled'></a><select id='" + be + "-\r\\' disabled='disabled'><option selected=''></option></select>", de.querySelectorAll("[selected]").length || ee.push("\\[" + L + "*(?:value|" + Dn + ")"), de.querySelectorAll("[id~=" + be + "-]").length || ee.push("~="), de.querySelectorAll("a#" + be + "+*").length || ee.push(".#.+[+~]"), de.querySelectorAll(":checked").length || ee.push(":checked"), _e = j.createElement("input"), _e.setAttribute("type", "hidden"), de.appendChild(_e).setAttribute("name", "D"), Y.appendChild(de).disabled = !0, de.querySelectorAll(":disabled").length !== 2 && ee.push(":enabled", ":disabled"), _e = j.createElement("input"), _e.setAttribute("name", ""), de.appendChild(_e), de.querySelectorAll("[name='']").length || ee.push("\\[" + L + "*name" + L + "*=" + L + `*(?:''|"")`)
                    }), x.cssHas || ee.push(":has"), ee = ee.length && new RegExp(ee.join("|")), tr = function (de, _e) {
                        if (de === _e) return N = !0, 0;
                        var ke = !de.compareDocumentPosition - !_e.compareDocumentPosition;
                        return ke || (ke = (de.ownerDocument || de) == (_e.ownerDocument || _e) ? de.compareDocumentPosition(_e) : 1, ke & 1 || !x.sortDetached && _e.compareDocumentPosition(de) === ke ? de === j || de.ownerDocument == H && St.contains(H, de) ? -1 : _e === j || _e.ownerDocument == H && St.contains(H, _e) ? 1 : b ? f.call(b, de) - f.call(b, _e) : 0 : ke & 4 ? -1 : 1)
                    }), j
                }

                St.matches = function (V, J) {
                    return St(V, null, null, J)
                }, St.matchesSelector = function (V, J) {
                    if (gi(V), U && !lr[J + " "] && (!ee || !ee.test(J))) try {
                        var se = ve.call(V, J);
                        if (se || x.disconnectedMatch || V.document && V.document.nodeType !== 11) return se
                    } catch {
                        lr(J, !0)
                    }
                    return St(J, j, null, [V]).length > 0
                }, St.contains = function (V, J) {
                    return (V.ownerDocument || V) != j && gi(V), s.contains(V, J)
                }, St.attr = function (V, J) {
                    (V.ownerDocument || V) != j && gi(V);
                    var se = c.attrHandle[J.toLowerCase()],
                        de = se && T.call(c.attrHandle, J.toLowerCase()) ? se(V, J, !U) : void 0;
                    return de !== void 0 ? de : V.getAttribute(J)
                }, St.error = function (V) {
                    throw new Error("Syntax error, unrecognized expression: " + V)
                }, s.uniqueSort = function (V) {
                    var J, se = [], de = 0, _e = 0;
                    if (N = !x.sortStable, b = !x.sortStable && a.call(V, 0), D.call(V, tr), N) {
                        for (; J = V[_e++];) J === V[_e] && (de = se.push(_e));
                        for (; de--;) R.call(V, se[de], 1)
                    }
                    return b = null, V
                }, s.fn.uniqueSort = function () {
                    return this.pushStack(s.uniqueSort(a.apply(this)))
                }, c = s.expr = {
                    cacheLength: 50,
                    createPseudo: Sn,
                    match: Ln,
                    attrHandle: {},
                    find: {},
                    relative: {
                        ">": {dir: "parentNode", first: !0},
                        " ": {dir: "parentNode"},
                        "+": {dir: "previousSibling", first: !0},
                        "~": {dir: "previousSibling"}
                    },
                    preFilter: {
                        ATTR: function (V) {
                            return V[1] = V[1].replace(Qn, Zn), V[3] = (V[3] || V[4] || V[5] || "").replace(Qn, Zn), V[2] === "~=" && (V[3] = " " + V[3] + " "), V.slice(0, 4)
                        }, CHILD: function (V) {
                            return V[1] = V[1].toLowerCase(), V[1].slice(0, 3) === "nth" ? (V[3] || St.error(V[0]), V[4] = +(V[4] ? V[5] + (V[6] || 1) : 2 * (V[3] === "even" || V[3] === "odd")), V[5] = +(V[7] + V[8] || V[3] === "odd")) : V[3] && St.error(V[0]), V
                        }, PSEUDO: function (V) {
                            var J, se = !V[6] && V[2];
                            return Ln.CHILD.test(V[0]) ? null : (V[3] ? V[2] = V[4] || V[5] || "" : se && Mn.test(se) && (J = ga(se, !0)) && (J = se.indexOf(")", se.length - J) - se.length) && (V[0] = V[0].slice(0, J), V[2] = se.slice(0, J)), V.slice(0, 3))
                        }
                    },
                    filter: {
                        TAG: function (V) {
                            var J = V.replace(Qn, Zn).toLowerCase();
                            return V === "*" ? function () {
                                return !0
                            } : function (se) {
                                return _(se, J)
                            }
                        }, CLASS: function (V) {
                            var J = Ke[V + " "];
                            return J || (J = new RegExp("(^|" + L + ")" + V + "(" + L + "|$)")) && Ke(V, function (se) {
                                return J.test(typeof se.className == "string" && se.className || typeof se.getAttribute < "u" && se.getAttribute("class") || "")
                            })
                        }, ATTR: function (V, J, se) {
                            return function (de) {
                                var _e = St.attr(de, V);
                                return _e == null ? J === "!=" : J ? (_e += "", J === "=" ? _e === se : J === "!=" ? _e !== se : J === "^=" ? se && _e.indexOf(se) === 0 : J === "*=" ? se && _e.indexOf(se) > -1 : J === "$=" ? se && _e.slice(-se.length) === se : J === "~=" ? (" " + _e.replace(yt, " ") + " ").indexOf(se) > -1 : J === "|=" ? _e === se || _e.slice(0, se.length + 1) === se + "-" : !1) : !0
                            }
                        }, CHILD: function (V, J, se, de, _e) {
                            var ke = V.slice(0, 3) !== "nth", Pe = V.slice(-4) !== "last", Ie = J === "of-type";
                            return de === 1 && _e === 0 ? function (De) {
                                return !!De.parentNode
                            } : function (De, ct, Xe) {
                                var Je, ft, ze, Ct, Dr, hr = ke !== Pe ? "nextSibling" : "previousSibling",
                                    sn = De.parentNode, Nn = Ie && De.nodeName.toLowerCase(), ko = !Xe && !Ie, wr = !1;
                                if (sn) {
                                    if (ke) {
                                        for (; hr;) {
                                            for (ze = De; ze = ze[hr];) if (Ie ? _(ze, Nn) : ze.nodeType === 1) return !1;
                                            Dr = hr = V === "only" && !Dr && "nextSibling"
                                        }
                                        return !0
                                    }
                                    if (Dr = [Pe ? sn.firstChild : sn.lastChild], Pe && ko) {
                                        for (ft = sn[be] || (sn[be] = {}), Je = ft[V] || [], Ct = Je[0] === ue && Je[1], wr = Ct && Je[2], ze = Ct && sn.childNodes[Ct]; ze = ++Ct && ze && ze[hr] || (wr = Ct = 0) || Dr.pop();) if (ze.nodeType === 1 && ++wr && ze === De) {
                                            ft[V] = [ue, Ct, wr];
                                            break
                                        }
                                    } else if (ko && (ft = De[be] || (De[be] = {}), Je = ft[V] || [], Ct = Je[0] === ue && Je[1], wr = Ct), wr === !1) for (; (ze = ++Ct && ze && ze[hr] || (wr = Ct = 0) || Dr.pop()) && !((Ie ? _(ze, Nn) : ze.nodeType === 1) && ++wr && (ko && (ft = ze[be] || (ze[be] = {}), ft[V] = [ue, wr]), ze === De));) ;
                                    return wr -= _e, wr === de || wr % de === 0 && wr / de >= 0
                                }
                            }
                        }, PSEUDO: function (V, J) {
                            var se,
                                de = c.pseudos[V] || c.setFilters[V.toLowerCase()] || St.error("unsupported pseudo: " + V);
                            return de[be] ? de(J) : de.length > 1 ? (se = [V, V, "", J], c.setFilters.hasOwnProperty(V.toLowerCase()) ? Sn(function (_e, ke) {
                                for (var Pe, Ie = de(_e, J), De = Ie.length; De--;) Pe = f.call(_e, Ie[De]), _e[Pe] = !(ke[Pe] = Ie[De])
                            }) : function (_e) {
                                return de(_e, 0, se)
                            }) : de
                        }
                    },
                    pseudos: {
                        not: Sn(function (V) {
                            var J = [], se = [], de = _l(V.replace(B, "$1"));
                            return de[be] ? Sn(function (_e, ke, Pe, Ie) {
                                for (var De, ct = de(_e, null, Ie, []), Xe = _e.length; Xe--;) (De = ct[Xe]) && (_e[Xe] = !(ke[Xe] = De))
                            }) : function (_e, ke, Pe) {
                                return J[0] = _e, de(J, null, Pe, se), J[0] = null, !se.pop()
                            }
                        }), has: Sn(function (V) {
                            return function (J) {
                                return St(V, J).length > 0
                            }
                        }), contains: Sn(function (V) {
                            return V = V.replace(Qn, Zn), function (J) {
                                return (J.textContent || s.text(J)).indexOf(V) > -1
                            }
                        }), lang: Sn(function (V) {
                            return ha.test(V || "") || St.error("unsupported lang: " + V), V = V.replace(Qn, Zn).toLowerCase(), function (J) {
                                var se;
                                do if (se = U ? J.lang : J.getAttribute("xml:lang") || J.getAttribute("lang")) return se = se.toLowerCase(), se === V || se.indexOf(V + "-") === 0; while ((J = J.parentNode) && J.nodeType === 1);
                                return !1
                            }
                        }), target: function (V) {
                            var J = e.location && e.location.hash;
                            return J && J.slice(1) === V.id
                        }, root: function (V) {
                            return V === Y
                        }, focus: function (V) {
                            return V === Kv() && j.hasFocus() && !!(V.type || V.href || ~V.tabIndex)
                        }, enabled: Gf(!1), disabled: Gf(!0), checked: function (V) {
                            return _(V, "input") && !!V.checked || _(V, "option") && !!V.selected
                        }, selected: function (V) {
                            return V.parentNode && V.parentNode.selectedIndex, V.selected === !0
                        }, empty: function (V) {
                            for (V = V.firstChild; V; V = V.nextSibling) if (V.nodeType < 6) return !1;
                            return !0
                        }, parent: function (V) {
                            return !c.pseudos.empty(V)
                        }, header: function (V) {
                            return hi.test(V.nodeName)
                        }, input: function (V) {
                            return pi.test(V.nodeName)
                        }, button: function (V) {
                            return _(V, "input") && V.type === "button" || _(V, "button")
                        }, text: function (V) {
                            var J;
                            return _(V, "input") && V.type === "text" && ((J = V.getAttribute("type")) == null || J.toLowerCase() === "text")
                        }, first: qi(function () {
                            return [0]
                        }), last: qi(function (V, J) {
                            return [J - 1]
                        }), eq: qi(function (V, J, se) {
                            return [se < 0 ? se + J : se]
                        }), even: qi(function (V, J) {
                            for (var se = 0; se < J; se += 2) V.push(se);
                            return V
                        }), odd: qi(function (V, J) {
                            for (var se = 1; se < J; se += 2) V.push(se);
                            return V
                        }), lt: qi(function (V, J, se) {
                            var de;
                            for (se < 0 ? de = se + J : se > J ? de = J : de = se; --de >= 0;) V.push(de);
                            return V
                        }), gt: qi(function (V, J, se) {
                            for (var de = se < 0 ? se + J : se; ++de < J;) V.push(de);
                            return V
                        })
                    }
                }, c.pseudos.nth = c.pseudos.eq;
                for (o in {radio: !0, checkbox: !0, file: !0, password: !0, image: !0}) c.pseudos[o] = Jv(o);
                for (o in {submit: !0, reset: !0}) c.pseudos[o] = Qv(o);

                function Yf() {
                }

                Yf.prototype = c.filters = c.pseudos, c.setFilters = new Yf;

                function ga(V, J) {
                    var se, de, _e, ke, Pe, Ie, De, ct = mt[V + " "];
                    if (ct) return J ? 0 : ct.slice(0);
                    for (Pe = V, Ie = [], De = c.preFilter; Pe;) {
                        (!se || (de = zt.exec(Pe))) && (de && (Pe = Pe.slice(de[0].length) || Pe), Ie.push(_e = [])), se = !1, (de = pa.exec(Pe)) && (se = de.shift(), _e.push({
                            value: se,
                            type: de[0].replace(B, " ")
                        }), Pe = Pe.slice(se.length));
                        for (ke in c.filter) (de = Ln[ke].exec(Pe)) && (!De[ke] || (de = De[ke](de))) && (se = de.shift(), _e.push({
                            value: se,
                            type: ke,
                            matches: de
                        }), Pe = Pe.slice(se.length));
                        if (!se) break
                    }
                    return J ? Pe.length : Pe ? St.error(V) : mt(V, Ie).slice(0)
                }

                function Rs(V) {
                    for (var J = 0, se = V.length, de = ""; J < se; J++) de += V[J].value;
                    return de
                }

                function Ms(V, J, se) {
                    var de = J.dir, _e = J.next, ke = _e || de, Pe = se && ke === "parentNode", Ie = Se++;
                    return J.first ? function (De, ct, Xe) {
                        for (; De = De[de];) if (De.nodeType === 1 || Pe) return V(De, ct, Xe);
                        return !1
                    } : function (De, ct, Xe) {
                        var Je, ft, ze = [ue, Ie];
                        if (Xe) {
                            for (; De = De[de];) if ((De.nodeType === 1 || Pe) && V(De, ct, Xe)) return !0
                        } else for (; De = De[de];) if (De.nodeType === 1 || Pe) if (ft = De[be] || (De[be] = {}), _e && _(De, _e)) De = De[de] || De; else {
                            if ((Je = ft[ke]) && Je[0] === ue && Je[1] === Ie) return ze[2] = Je[2];
                            if (ft[ke] = ze, ze[2] = V(De, ct, Xe)) return !0
                        }
                        return !1
                    }
                }

                function vl(V) {
                    return V.length > 1 ? function (J, se, de) {
                        for (var _e = V.length; _e--;) if (!V[_e](J, se, de)) return !1;
                        return !0
                    } : V[0]
                }

                function Zv(V, J, se) {
                    for (var de = 0, _e = J.length; de < _e; de++) St(V, J[de], se);
                    return se
                }

                function Ls(V, J, se, de, _e) {
                    for (var ke, Pe = [], Ie = 0, De = V.length, ct = J != null; Ie < De; Ie++) (ke = V[Ie]) && (!se || se(ke, de, _e)) && (Pe.push(ke), ct && J.push(Ie));
                    return Pe
                }

                function ml(V, J, se, de, _e, ke) {
                    return de && !de[be] && (de = ml(de)), _e && !_e[be] && (_e = ml(_e, ke)), Sn(function (Pe, Ie, De, ct) {
                        var Xe, Je, ft, ze, Ct = [], Dr = [], hr = Ie.length,
                            sn = Pe || Zv(J || "*", De.nodeType ? [De] : De, []),
                            Nn = V && (Pe || !J) ? Ls(sn, Ct, V, De, ct) : sn;
                        if (se ? (ze = _e || (Pe ? V : hr || de) ? [] : Ie, se(Nn, ze, De, ct)) : ze = Nn, de) for (Xe = Ls(ze, Dr), de(Xe, [], De, ct), Je = Xe.length; Je--;) (ft = Xe[Je]) && (ze[Dr[Je]] = !(Nn[Dr[Je]] = ft));
                        if (Pe) {
                            if (_e || V) {
                                if (_e) {
                                    for (Xe = [], Je = ze.length; Je--;) (ft = ze[Je]) && Xe.push(Nn[Je] = ft);
                                    _e(null, ze = [], Xe, ct)
                                }
                                for (Je = ze.length; Je--;) (ft = ze[Je]) && (Xe = _e ? f.call(Pe, ft) : Ct[Je]) > -1 && (Pe[Xe] = !(Ie[Xe] = ft))
                            }
                        } else ze = Ls(ze === Ie ? ze.splice(hr, ze.length) : ze), _e ? _e(null, Ie, ze, ct) : I.apply(Ie, ze)
                    })
                }

                function yl(V) {
                    for (var J, se, de, _e = V.length, ke = c.relative[V[0].type], Pe = ke || c.relative[" "], Ie = ke ? 1 : 0, De = Ms(function (Je) {
                        return Je === J
                    }, Pe, !0), ct = Ms(function (Je) {
                        return f.call(J, Je) > -1
                    }, Pe, !0), Xe = [function (Je, ft, ze) {
                        var Ct = !ke && (ze || ft != g) || ((J = ft).nodeType ? De(Je, ft, ze) : ct(Je, ft, ze));
                        return J = null, Ct
                    }]; Ie < _e; Ie++) if (se = c.relative[V[Ie].type]) Xe = [Ms(vl(Xe), se)]; else {
                        if (se = c.filter[V[Ie].type].apply(null, V[Ie].matches), se[be]) {
                            for (de = ++Ie; de < _e && !c.relative[V[de].type]; de++) ;
                            return ml(Ie > 1 && vl(Xe), Ie > 1 && Rs(V.slice(0, Ie - 1).concat({value: V[Ie - 2].type === " " ? "*" : ""})).replace(B, "$1"), se, Ie < de && yl(V.slice(Ie, de)), de < _e && yl(V = V.slice(de)), de < _e && Rs(V))
                        }
                        Xe.push(se)
                    }
                    return vl(Xe)
                }

                function em(V, J) {
                    var se = J.length > 0, de = V.length > 0, _e = function (ke, Pe, Ie, De, ct) {
                        var Xe, Je, ft, ze = 0, Ct = "0", Dr = ke && [], hr = [], sn = g,
                            Nn = ke || de && c.find.TAG("*", ct), ko = ue += sn == null ? 1 : Math.random() || .1,
                            wr = Nn.length;
                        for (ct && (g = Pe == j || Pe || ct); Ct !== wr && (Xe = Nn[Ct]) != null; Ct++) {
                            if (de && Xe) {
                                for (Je = 0, !Pe && Xe.ownerDocument != j && (gi(Xe), Ie = !U); ft = V[Je++];) if (ft(Xe, Pe || j, Ie)) {
                                    I.call(De, Xe);
                                    break
                                }
                                ct && (ue = ko)
                            }
                            se && ((Xe = !ft && Xe) && ze--, ke && Dr.push(Xe))
                        }
                        if (ze += Ct, se && Ct !== ze) {
                            for (Je = 0; ft = J[Je++];) ft(Dr, hr, Pe, Ie);
                            if (ke) {
                                if (ze > 0) for (; Ct--;) Dr[Ct] || hr[Ct] || (hr[Ct] = y.call(De));
                                hr = Ls(hr)
                            }
                            I.apply(De, hr), ct && !ke && hr.length > 0 && ze + J.length > 1 && s.uniqueSort(De)
                        }
                        return ct && (ue = ko, g = sn), Dr
                    };
                    return se ? Sn(_e) : _e
                }

                function _l(V, J) {
                    var se, de = [], _e = [], ke = nt[V + " "];
                    if (!ke) {
                        for (J || (J = ga(V)), se = J.length; se--;) ke = yl(J[se]), ke[be] ? de.push(ke) : _e.push(ke);
                        ke = nt(V, em(_e, de)), ke.selector = V
                    }
                    return ke
                }

                function Xf(V, J, se, de) {
                    var _e, ke, Pe, Ie, De, ct = typeof V == "function" && V, Xe = !de && ga(V = ct.selector || V);
                    if (se = se || [], Xe.length === 1) {
                        if (ke = Xe[0] = Xe[0].slice(0), ke.length > 2 && (Pe = ke[0]).type === "ID" && J.nodeType === 9 && U && c.relative[ke[1].type]) {
                            if (J = (c.find.ID(Pe.matches[0].replace(Qn, Zn), J) || [])[0], J) ct && (J = J.parentNode); else return se;
                            V = V.slice(ke.shift().value.length)
                        }
                        for (_e = Ln.needsContext.test(V) ? 0 : ke.length; _e-- && (Pe = ke[_e], !c.relative[Ie = Pe.type]);) if ((De = c.find[Ie]) && (de = De(Pe.matches[0].replace(Qn, Zn), hl.test(ke[0].type) && gl(J.parentNode) || J))) {
                            if (ke.splice(_e, 1), V = de.length && Rs(ke), !V) return I.apply(se, de), se;
                            break
                        }
                    }
                    return (ct || _l(V, Xe))(de, J, !U, se, !J || hl.test(V) && gl(J.parentNode) || J), se
                }

                x.sortStable = be.split("").sort(tr).join("") === be, gi(), x.sortDetached = So(function (V) {
                    return V.compareDocumentPosition(j.createElement("fieldset")) & 1
                }), s.find = St, s.expr[":"] = s.expr.pseudos, s.unique = s.uniqueSort, St.compile = _l, St.select = Xf, St.setDocument = gi, St.tokenize = ga, St.escape = s.escapeSelector, St.getText = s.text, St.isXML = s.isXMLDoc, St.selectors = s.expr, St.support = s.support, St.uniqueSort = s.uniqueSort
            })();
            var G = function (o, c, g) {
                for (var b = [], N = g !== void 0; (o = o[c]) && o.nodeType !== 9;) if (o.nodeType === 1) {
                    if (N && s(o).is(g)) break;
                    b.push(o)
                }
                return b
            }, w = function (o, c) {
                for (var g = []; o; o = o.nextSibling) o.nodeType === 1 && o !== c && g.push(o);
                return g
            }, F = s.expr.match.needsContext, X = /^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i;

            function W(o, c, g) {
                return v(c) ? s.grep(o, function (b, N) {
                    return !!c.call(b, N, b) !== g
                }) : c.nodeType ? s.grep(o, function (b) {
                    return b === c !== g
                }) : typeof c != "string" ? s.grep(o, function (b) {
                    return f.call(c, b) > -1 !== g
                }) : s.filter(c, o, g)
            }

            s.filter = function (o, c, g) {
                var b = c[0];
                return g && (o = ":not(" + o + ")"), c.length === 1 && b.nodeType === 1 ? s.find.matchesSelector(b, o) ? [b] : [] : s.find.matches(o, s.grep(c, function (N) {
                    return N.nodeType === 1
                }))
            }, s.fn.extend({
                find: function (o) {
                    var c, g, b = this.length, N = this;
                    if (typeof o != "string") return this.pushStack(s(o).filter(function () {
                        for (c = 0; c < b; c++) if (s.contains(N[c], this)) return !0
                    }));
                    for (g = this.pushStack([]), c = 0; c < b; c++) s.find(o, N[c], g);
                    return b > 1 ? s.uniqueSort(g) : g
                }, filter: function (o) {
                    return this.pushStack(W(this, o || [], !1))
                }, not: function (o) {
                    return this.pushStack(W(this, o || [], !0))
                }, is: function (o) {
                    return !!W(this, typeof o == "string" && F.test(o) ? s(o) : o || [], !1).length
                }
            });
            var Q, ae = /^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/, K = s.fn.init = function (o, c, g) {
                var b, N;
                if (!o) return this;
                if (g = g || Q, typeof o == "string") if (o[0] === "<" && o[o.length - 1] === ">" && o.length >= 3 ? b = [null, o, null] : b = ae.exec(o), b && (b[1] || !c)) if (b[1]) {
                    if (c = c instanceof s ? c[0] : c, s.merge(this, s.parseHTML(b[1], c && c.nodeType ? c.ownerDocument || c : P, !0)), X.test(b[1]) && s.isPlainObject(c)) for (b in c) v(this[b]) ? this[b](c[b]) : this.attr(b, c[b]);
                    return this
                } else return N = P.getElementById(b[2]), N && (this[0] = N, this.length = 1), this; else return !c || c.jquery ? (c || g).find(o) : this.constructor(c).find(o); else {
                    if (o.nodeType) return this[0] = o, this.length = 1, this;
                    if (v(o)) return g.ready !== void 0 ? g.ready(o) : o(s)
                }
                return s.makeArray(o, this)
            };
            K.prototype = s.fn, Q = s(P);
            var le = /^(?:parents|prev(?:Until|All))/, Z = {children: !0, contents: !0, next: !0, prev: !0};
            s.fn.extend({
                has: function (o) {
                    var c = s(o, this), g = c.length;
                    return this.filter(function () {
                        for (var b = 0; b < g; b++) if (s.contains(this, c[b])) return !0
                    })
                }, closest: function (o, c) {
                    var g, b = 0, N = this.length, I = [], j = typeof o != "string" && s(o);
                    if (!F.test(o)) {
                        for (; b < N; b++) for (g = this[b]; g && g !== c; g = g.parentNode) if (g.nodeType < 11 && (j ? j.index(g) > -1 : g.nodeType === 1 && s.find.matchesSelector(g, o))) {
                            I.push(g);
                            break
                        }
                    }
                    return this.pushStack(I.length > 1 ? s.uniqueSort(I) : I)
                }, index: function (o) {
                    return o ? typeof o == "string" ? f.call(s(o), this[0]) : f.call(this, o.jquery ? o[0] : o) : this[0] && this[0].parentNode ? this.first().prevAll().length : -1
                }, add: function (o, c) {
                    return this.pushStack(s.uniqueSort(s.merge(this.get(), s(o, c))))
                }, addBack: function (o) {
                    return this.add(o == null ? this.prevObject : this.prevObject.filter(o))
                }
            });

            function oe(o, c) {
                for (; (o = o[c]) && o.nodeType !== 1;) ;
                return o
            }

            s.each({
                parent: function (o) {
                    var c = o.parentNode;
                    return c && c.nodeType !== 11 ? c : null
                }, parents: function (o) {
                    return G(o, "parentNode")
                }, parentsUntil: function (o, c, g) {
                    return G(o, "parentNode", g)
                }, next: function (o) {
                    return oe(o, "nextSibling")
                }, prev: function (o) {
                    return oe(o, "previousSibling")
                }, nextAll: function (o) {
                    return G(o, "nextSibling")
                }, prevAll: function (o) {
                    return G(o, "previousSibling")
                }, nextUntil: function (o, c, g) {
                    return G(o, "nextSibling", g)
                }, prevUntil: function (o, c, g) {
                    return G(o, "previousSibling", g)
                }, siblings: function (o) {
                    return w((o.parentNode || {}).firstChild, o)
                }, children: function (o) {
                    return w(o.firstChild)
                }, contents: function (o) {
                    return o.contentDocument != null && i(o.contentDocument) ? o.contentDocument : (_(o, "template") && (o = o.content || o), s.merge([], o.childNodes))
                }
            }, function (o, c) {
                s.fn[o] = function (g, b) {
                    var N = s.map(this, c, g);
                    return o.slice(-5) !== "Until" && (b = g), b && typeof b == "string" && (N = s.filter(b, N)), this.length > 1 && (Z[o] || s.uniqueSort(N), le.test(o) && N.reverse()), this.pushStack(N)
                }
            });
            var we = /[^\x20\t\r\n\f]+/g;

            function me(o) {
                var c = {};
                return s.each(o.match(we) || [], function (g, b) {
                    c[b] = !0
                }), c
            }

            s.Callbacks = function (o) {
                o = typeof o == "string" ? me(o) : s.extend({}, o);
                var c, g, b, N, I = [], j = [], Y = -1, U = function () {
                    for (N = N || o.once, b = c = !0; j.length; Y = -1) for (g = j.shift(); ++Y < I.length;) I[Y].apply(g[0], g[1]) === !1 && o.stopOnFalse && (Y = I.length, g = !1);
                    o.memory || (g = !1), c = !1, N && (g ? I = [] : I = "")
                }, ee = {
                    add: function () {
                        return I && (g && !c && (Y = I.length - 1, j.push(g)), (function ve(be) {
                            s.each(be, function (ue, Se) {
                                v(Se) ? (!o.unique || !ee.has(Se)) && I.push(Se) : Se && Se.length && d(Se) !== "string" && ve(Se)
                            })
                        })(arguments), g && !c && U()), this
                    }, remove: function () {
                        return s.each(arguments, function (ve, be) {
                            for (var ue; (ue = s.inArray(be, I, ue)) > -1;) I.splice(ue, 1), ue <= Y && Y--
                        }), this
                    }, has: function (ve) {
                        return ve ? s.inArray(ve, I) > -1 : I.length > 0
                    }, empty: function () {
                        return I && (I = []), this
                    }, disable: function () {
                        return N = j = [], I = g = "", this
                    }, disabled: function () {
                        return !I
                    }, lock: function () {
                        return N = j = [], !g && !c && (I = g = ""), this
                    }, locked: function () {
                        return !!N
                    }, fireWith: function (ve, be) {
                        return N || (be = be || [], be = [ve, be.slice ? be.slice() : be], j.push(be), c || U()), this
                    }, fire: function () {
                        return ee.fireWith(this, arguments), this
                    }, fired: function () {
                        return !!b
                    }
                };
                return ee
            };

            function ce(o) {
                return o
            }

            function ne(o) {
                throw o
            }

            function ge(o, c, g, b) {
                var N;
                try {
                    o && v(N = o.promise) ? N.call(o).done(c).fail(g) : o && v(N = o.then) ? N.call(o, c, g) : c.apply(void 0, [o].slice(b))
                } catch (I) {
                    g.apply(void 0, [I])
                }
            }

            s.extend({
                Deferred: function (o) {
                    var c = [["notify", "progress", s.Callbacks("memory"), s.Callbacks("memory"), 2], ["resolve", "done", s.Callbacks("once memory"), s.Callbacks("once memory"), 0, "resolved"], ["reject", "fail", s.Callbacks("once memory"), s.Callbacks("once memory"), 1, "rejected"]],
                        g = "pending", b = {
                            state: function () {
                                return g
                            }, always: function () {
                                return N.done(arguments).fail(arguments), this
                            }, catch: function (I) {
                                return b.then(null, I)
                            }, pipe: function () {
                                var I = arguments;
                                return s.Deferred(function (j) {
                                    s.each(c, function (Y, U) {
                                        var ee = v(I[U[4]]) && I[U[4]];
                                        N[U[1]](function () {
                                            var ve = ee && ee.apply(this, arguments);
                                            ve && v(ve.promise) ? ve.promise().progress(j.notify).done(j.resolve).fail(j.reject) : j[U[0] + "With"](this, ee ? [ve] : arguments)
                                        })
                                    }), I = null
                                }).promise()
                            }, then: function (I, j, Y) {
                                var U = 0;

                                function ee(ve, be, ue, Se) {
                                    return function () {
                                        var Ke = this, mt = arguments, nt = function () {
                                            var tr, Dn;
                                            if (!(ve < U)) {
                                                if (tr = ue.apply(Ke, mt), tr === be.promise()) throw new TypeError("Thenable self-resolution");
                                                Dn = tr && (typeof tr == "object" || typeof tr == "function") && tr.then, v(Dn) ? Se ? Dn.call(tr, ee(U, be, ce, Se), ee(U, be, ne, Se)) : (U++, Dn.call(tr, ee(U, be, ce, Se), ee(U, be, ne, Se), ee(U, be, ce, be.notifyWith))) : (ue !== ce && (Ke = void 0, mt = [tr]), (Se || be.resolveWith)(Ke, mt))
                                            }
                                        }, lr = Se ? nt : function () {
                                            try {
                                                nt()
                                            } catch (tr) {
                                                s.Deferred.exceptionHook && s.Deferred.exceptionHook(tr, lr.error), ve + 1 >= U && (ue !== ne && (Ke = void 0, mt = [tr]), be.rejectWith(Ke, mt))
                                            }
                                        };
                                        ve ? lr() : (s.Deferred.getErrorHook ? lr.error = s.Deferred.getErrorHook() : s.Deferred.getStackHook && (lr.error = s.Deferred.getStackHook()), e.setTimeout(lr))
                                    }
                                }

                                return s.Deferred(function (ve) {
                                    c[0][3].add(ee(0, ve, v(Y) ? Y : ce, ve.notifyWith)), c[1][3].add(ee(0, ve, v(I) ? I : ce)), c[2][3].add(ee(0, ve, v(j) ? j : ne))
                                }).promise()
                            }, promise: function (I) {
                                return I != null ? s.extend(I, b) : b
                            }
                        }, N = {};
                    return s.each(c, function (I, j) {
                        var Y = j[2], U = j[5];
                        b[j[1]] = Y.add, U && Y.add(function () {
                            g = U
                        }, c[3 - I][2].disable, c[3 - I][3].disable, c[0][2].lock, c[0][3].lock), Y.add(j[3].fire), N[j[0]] = function () {
                            return N[j[0] + "With"](this === N ? void 0 : this, arguments), this
                        }, N[j[0] + "With"] = Y.fireWith
                    }), b.promise(N), o && o.call(N, N), N
                }, when: function (o) {
                    var c = arguments.length, g = c, b = Array(g), N = a.call(arguments), I = s.Deferred(),
                        j = function (Y) {
                            return function (U) {
                                b[Y] = this, N[Y] = arguments.length > 1 ? a.call(arguments) : U, --c || I.resolveWith(b, N)
                            }
                        };
                    if (c <= 1 && (ge(o, I.done(j(g)).resolve, I.reject, !c), I.state() === "pending" || v(N[g] && N[g].then))) return I.then();
                    for (; g--;) ge(N[g], j(g), I.reject);
                    return I.promise()
                }
            });
            var Te = /^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
            s.Deferred.exceptionHook = function (o, c) {
                e.console && e.console.warn && o && Te.test(o.name) && e.console.warn("jQuery.Deferred exception: " + o.message, o.stack, c)
            }, s.readyException = function (o) {
                e.setTimeout(function () {
                    throw o
                })
            };
            var Ce = s.Deferred();
            s.fn.ready = function (o) {
                return Ce.then(o).catch(function (c) {
                    s.readyException(c)
                }), this
            }, s.extend({
                isReady: !1, readyWait: 1, ready: function (o) {
                    (o === !0 ? --s.readyWait : s.isReady) || (s.isReady = !0, !(o !== !0 && --s.readyWait > 0) && Ce.resolveWith(P, [s]))
                }
            }), s.ready.then = Ce.then;

            function te() {
                P.removeEventListener("DOMContentLoaded", te), e.removeEventListener("load", te), s.ready()
            }

            P.readyState === "complete" || P.readyState !== "loading" && !P.documentElement.doScroll ? e.setTimeout(s.ready) : (P.addEventListener("DOMContentLoaded", te), e.addEventListener("load", te));
            var $e = function (o, c, g, b, N, I, j) {
                var Y = 0, U = o.length, ee = g == null;
                if (d(g) === "object") {
                    N = !0;
                    for (Y in g) $e(o, c, Y, g[Y], !0, I, j)
                } else if (b !== void 0 && (N = !0, v(b) || (j = !0), ee && (j ? (c.call(o, b), c = null) : (ee = c, c = function (ve, be, ue) {
                    return ee.call(s(ve), ue)
                })), c)) for (; Y < U; Y++) c(o[Y], g, j ? b : b.call(o[Y], Y, c(o[Y], g)));
                return N ? o : ee ? c.call(o) : U ? c(o[0], g) : I
            }, rt = /^-ms-/, ut = /-([a-z])/g;

            function ye(o, c) {
                return c.toUpperCase()
            }

            function ie(o) {
                return o.replace(rt, "ms-").replace(ut, ye)
            }

            var fe = function (o) {
                return o.nodeType === 1 || o.nodeType === 9 || !+o.nodeType
            };

            function xe() {
                this.expando = s.expando + xe.uid++
            }

            xe.uid = 1, xe.prototype = {
                cache: function (o) {
                    var c = o[this.expando];
                    return c || (c = {}, fe(o) && (o.nodeType ? o[this.expando] = c : Object.defineProperty(o, this.expando, {
                        value: c,
                        configurable: !0
                    }))), c
                }, set: function (o, c, g) {
                    var b, N = this.cache(o);
                    if (typeof c == "string") N[ie(c)] = g; else for (b in c) N[ie(b)] = c[b];
                    return N
                }, get: function (o, c) {
                    return c === void 0 ? this.cache(o) : o[this.expando] && o[this.expando][ie(c)]
                }, access: function (o, c, g) {
                    return c === void 0 || c && typeof c == "string" && g === void 0 ? this.get(o, c) : (this.set(o, c, g), g !== void 0 ? g : c)
                }, remove: function (o, c) {
                    var g, b = o[this.expando];
                    if (b !== void 0) {
                        if (c !== void 0) for (Array.isArray(c) ? c = c.map(ie) : (c = ie(c), c = c in b ? [c] : c.match(we) || []), g = c.length; g--;) delete b[c[g]];
                        (c === void 0 || s.isEmptyObject(b)) && (o.nodeType ? o[this.expando] = void 0 : delete o[this.expando])
                    }
                }, hasData: function (o) {
                    var c = o[this.expando];
                    return c !== void 0 && !s.isEmptyObject(c)
                }
            };
            var re = new xe, Ee = new xe, Me = /^(?:\{[\w\W]*\}|\[[\w\W]*\])$/, Le = /[A-Z]/g;

            function Fe(o) {
                return o === "true" ? !0 : o === "false" ? !1 : o === "null" ? null : o === +o + "" ? +o : Me.test(o) ? JSON.parse(o) : o
            }

            function Qe(o, c, g) {
                var b;
                if (g === void 0 && o.nodeType === 1) if (b = "data-" + c.replace(Le, "-$&").toLowerCase(), g = o.getAttribute(b), typeof g == "string") {
                    try {
                        g = Fe(g)
                    } catch {
                    }
                    Ee.set(o, c, g)
                } else g = void 0;
                return g
            }

            s.extend({
                hasData: function (o) {
                    return Ee.hasData(o) || re.hasData(o)
                }, data: function (o, c, g) {
                    return Ee.access(o, c, g)
                }, removeData: function (o, c) {
                    Ee.remove(o, c)
                }, _data: function (o, c, g) {
                    return re.access(o, c, g)
                }, _removeData: function (o, c) {
                    re.remove(o, c)
                }
            }), s.fn.extend({
                data: function (o, c) {
                    var g, b, N, I = this[0], j = I && I.attributes;
                    if (o === void 0) {
                        if (this.length && (N = Ee.get(I), I.nodeType === 1 && !re.get(I, "hasDataAttrs"))) {
                            for (g = j.length; g--;) j[g] && (b = j[g].name, b.indexOf("data-") === 0 && (b = ie(b.slice(5)), Qe(I, b, N[b])));
                            re.set(I, "hasDataAttrs", !0)
                        }
                        return N
                    }
                    return typeof o == "object" ? this.each(function () {
                        Ee.set(this, o)
                    }) : $e(this, function (Y) {
                        var U;
                        if (I && Y === void 0) return U = Ee.get(I, o), U !== void 0 || (U = Qe(I, o), U !== void 0) ? U : void 0;
                        this.each(function () {
                            Ee.set(this, o, Y)
                        })
                    }, null, c, arguments.length > 1, null, !0)
                }, removeData: function (o) {
                    return this.each(function () {
                        Ee.remove(this, o)
                    })
                }
            }), s.extend({
                queue: function (o, c, g) {
                    var b;
                    if (o) return c = (c || "fx") + "queue", b = re.get(o, c), g && (!b || Array.isArray(g) ? b = re.access(o, c, s.makeArray(g)) : b.push(g)), b || []
                }, dequeue: function (o, c) {
                    c = c || "fx";
                    var g = s.queue(o, c), b = g.length, N = g.shift(), I = s._queueHooks(o, c), j = function () {
                        s.dequeue(o, c)
                    };
                    N === "inprogress" && (N = g.shift(), b--), N && (c === "fx" && g.unshift("inprogress"), delete I.stop, N.call(o, j, I)), !b && I && I.empty.fire()
                }, _queueHooks: function (o, c) {
                    var g = c + "queueHooks";
                    return re.get(o, g) || re.access(o, g, {
                        empty: s.Callbacks("once memory").add(function () {
                            re.remove(o, [c + "queue", g])
                        })
                    })
                }
            }), s.fn.extend({
                queue: function (o, c) {
                    var g = 2;
                    return typeof o != "string" && (c = o, o = "fx", g--), arguments.length < g ? s.queue(this[0], o) : c === void 0 ? this : this.each(function () {
                        var b = s.queue(this, o, c);
                        s._queueHooks(this, o), o === "fx" && b[0] !== "inprogress" && s.dequeue(this, o)
                    })
                }, dequeue: function (o) {
                    return this.each(function () {
                        s.dequeue(this, o)
                    })
                }, clearQueue: function (o) {
                    return this.queue(o || "fx", [])
                }, promise: function (o, c) {
                    var g, b = 1, N = s.Deferred(), I = this, j = this.length, Y = function () {
                        --b || N.resolveWith(I, [I])
                    };
                    for (typeof o != "string" && (c = o, o = void 0), o = o || "fx"; j--;) g = re.get(I[j], o + "queueHooks"), g && g.empty && (b++, g.empty.add(Y));
                    return Y(), N.promise(c)
                }
            });
            var Ft = /[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source,
                Ve = new RegExp("^(?:([+-])=|)(" + Ft + ")([a-z%]*)$", "i"), or = ["Top", "Right", "Bottom", "Left"],
                pe = P.documentElement, Ae = function (o) {
                    return s.contains(o.ownerDocument, o)
                }, je = {composed: !0};
            pe.getRootNode && (Ae = function (o) {
                return s.contains(o.ownerDocument, o) || o.getRootNode(je) === o.ownerDocument
            });
            var We = function (o, c) {
                return o = c || o, o.style.display === "none" || o.style.display === "" && Ae(o) && s.css(o, "display") === "none"
            };

            function qe(o, c, g, b) {
                var N, I, j = 20, Y = b ? function () {
                        return b.cur()
                    } : function () {
                        return s.css(o, c, "")
                    }, U = Y(), ee = g && g[3] || (s.cssNumber[c] ? "" : "px"),
                    ve = o.nodeType && (s.cssNumber[c] || ee !== "px" && +U) && Ve.exec(s.css(o, c));
                if (ve && ve[3] !== ee) {
                    for (U = U / 2, ee = ee || ve[3], ve = +U || 1; j--;) s.style(o, c, ve + ee), (1 - I) * (1 - (I = Y() / U || .5)) <= 0 && (j = 0), ve = ve / I;
                    ve = ve * 2, s.style(o, c, ve + ee), g = g || []
                }
                return g && (ve = +ve || +U || 0, N = g[1] ? ve + (g[1] + 1) * g[2] : +g[2], b && (b.unit = ee, b.start = ve, b.end = N)), N
            }

            var Ne = {};

            function Ze(o) {
                var c, g = o.ownerDocument, b = o.nodeName, N = Ne[b];
                return N || (c = g.body.appendChild(g.createElement(b)), N = s.css(c, "display"), c.parentNode.removeChild(c), N === "none" && (N = "block"), Ne[b] = N, N)
            }

            function _t(o, c) {
                for (var g, b, N = [], I = 0, j = o.length; I < j; I++) b = o[I], b.style && (g = b.style.display, c ? (g === "none" && (N[I] = re.get(b, "display") || null, N[I] || (b.style.display = "")), b.style.display === "" && We(b) && (N[I] = Ze(b))) : g !== "none" && (N[I] = "none", re.set(b, "display", g)));
                for (I = 0; I < j; I++) N[I] != null && (o[I].style.display = N[I]);
                return o
            }

            s.fn.extend({
                show: function () {
                    return _t(this, !0)
                }, hide: function () {
                    return _t(this)
                }, toggle: function (o) {
                    return typeof o == "boolean" ? o ? this.show() : this.hide() : this.each(function () {
                        We(this) ? s(this).show() : s(this).hide()
                    })
                }
            });
            var Dt = /^(?:checkbox|radio)$/i, dt = /<([a-z][^\/\0>\x20\t\r\n\f]*)/i,
                Bt = /^$|^module$|\/(?:java|ecma)script/i;
            (function () {
                var o = P.createDocumentFragment(), c = o.appendChild(P.createElement("div")),
                    g = P.createElement("input");
                g.setAttribute("type", "radio"), g.setAttribute("checked", "checked"), g.setAttribute("name", "t"), c.appendChild(g), x.checkClone = c.cloneNode(!0).cloneNode(!0).lastChild.checked, c.innerHTML = "<textarea>x</textarea>", x.noCloneChecked = !!c.cloneNode(!0).lastChild.defaultValue, c.innerHTML = "<option></option>", x.option = !!c.lastChild
            })();
            var kt = {
                thead: [1, "<table>", "</table>"],
                col: [2, "<table><colgroup>", "</colgroup></table>"],
                tr: [2, "<table><tbody>", "</tbody></table>"],
                td: [3, "<table><tbody><tr>", "</tr></tbody></table>"],
                _default: [0, "", ""]
            };
            kt.tbody = kt.tfoot = kt.colgroup = kt.caption = kt.thead, kt.th = kt.td, x.option || (kt.optgroup = kt.option = [1, "<select multiple='multiple'>", "</select>"]);

            function gt(o, c) {
                var g;
                return typeof o.getElementsByTagName < "u" ? g = o.getElementsByTagName(c || "*") : typeof o.querySelectorAll < "u" ? g = o.querySelectorAll(c || "*") : g = [], c === void 0 || c && _(o, c) ? s.merge([o], g) : g
            }

            function dr(o, c) {
                for (var g = 0, b = o.length; g < b; g++) re.set(o[g], "globalEval", !c || re.get(c[g], "globalEval"))
            }

            var Ge = /<|&#?\w+;/;

            function Be(o, c, g, b, N) {
                for (var I, j, Y, U, ee, ve, be = c.createDocumentFragment(), ue = [], Se = 0, Ke = o.length; Se < Ke; Se++) if (I = o[Se], I || I === 0) if (d(I) === "object") s.merge(ue, I.nodeType ? [I] : I); else if (!Ge.test(I)) ue.push(c.createTextNode(I)); else {
                    for (j = j || be.appendChild(c.createElement("div")), Y = (dt.exec(I) || ["", ""])[1].toLowerCase(), U = kt[Y] || kt._default, j.innerHTML = U[1] + s.htmlPrefilter(I) + U[2], ve = U[0]; ve--;) j = j.lastChild;
                    s.merge(ue, j.childNodes), j = be.firstChild, j.textContent = ""
                }
                for (be.textContent = "", Se = 0; I = ue[Se++];) {
                    if (b && s.inArray(I, b) > -1) {
                        N && N.push(I);
                        continue
                    }
                    if (ee = Ae(I), j = gt(be.appendChild(I), "script"), ee && dr(j), g) for (ve = 0; I = j[ve++];) Bt.test(I.type || "") && g.push(I)
                }
                return be
            }

            var vt = /^([^.]*)(?:\.(.+)|)/;

            function Oe() {
                return !0
            }

            function Ue() {
                return !1
            }

            function He(o, c, g, b, N, I) {
                var j, Y;
                if (typeof c == "object") {
                    typeof g != "string" && (b = b || g, g = void 0);
                    for (Y in c) He(o, Y, g, b, c[Y], I);
                    return o
                }
                if (b == null && N == null ? (N = g, b = g = void 0) : N == null && (typeof g == "string" ? (N = b, b = void 0) : (N = b, b = g, g = void 0)), N === !1) N = Ue; else if (!N) return o;
                return I === 1 && (j = N, N = function (U) {
                    return s().off(U), j.apply(this, arguments)
                }, N.guid = j.guid || (j.guid = s.guid++)), o.each(function () {
                    s.event.add(this, c, N, b, g)
                })
            }

            s.event = {
                global: {}, add: function (o, c, g, b, N) {
                    var I, j, Y, U, ee, ve, be, ue, Se, Ke, mt, nt = re.get(o);
                    if (fe(o)) for (g.handler && (I = g, g = I.handler, N = I.selector), N && s.find.matchesSelector(pe, N), g.guid || (g.guid = s.guid++), (U = nt.events) || (U = nt.events = Object.create(null)), (j = nt.handle) || (j = nt.handle = function (lr) {
                        return typeof s < "u" && s.event.triggered !== lr.type ? s.event.dispatch.apply(o, arguments) : void 0
                    }), c = (c || "").match(we) || [""], ee = c.length; ee--;) Y = vt.exec(c[ee]) || [], Se = mt = Y[1], Ke = (Y[2] || "").split(".").sort(), Se && (be = s.event.special[Se] || {}, Se = (N ? be.delegateType : be.bindType) || Se, be = s.event.special[Se] || {}, ve = s.extend({
                        type: Se,
                        origType: mt,
                        data: b,
                        handler: g,
                        guid: g.guid,
                        selector: N,
                        needsContext: N && s.expr.match.needsContext.test(N),
                        namespace: Ke.join(".")
                    }, I), (ue = U[Se]) || (ue = U[Se] = [], ue.delegateCount = 0, (!be.setup || be.setup.call(o, b, Ke, j) === !1) && o.addEventListener && o.addEventListener(Se, j)), be.add && (be.add.call(o, ve), ve.handler.guid || (ve.handler.guid = g.guid)), N ? ue.splice(ue.delegateCount++, 0, ve) : ue.push(ve), s.event.global[Se] = !0)
                }, remove: function (o, c, g, b, N) {
                    var I, j, Y, U, ee, ve, be, ue, Se, Ke, mt, nt = re.hasData(o) && re.get(o);
                    if (!(!nt || !(U = nt.events))) {
                        for (c = (c || "").match(we) || [""], ee = c.length; ee--;) {
                            if (Y = vt.exec(c[ee]) || [], Se = mt = Y[1], Ke = (Y[2] || "").split(".").sort(), !Se) {
                                for (Se in U) s.event.remove(o, Se + c[ee], g, b, !0);
                                continue
                            }
                            for (be = s.event.special[Se] || {}, Se = (b ? be.delegateType : be.bindType) || Se, ue = U[Se] || [], Y = Y[2] && new RegExp("(^|\\.)" + Ke.join("\\.(?:.*\\.|)") + "(\\.|$)"), j = I = ue.length; I--;) ve = ue[I], (N || mt === ve.origType) && (!g || g.guid === ve.guid) && (!Y || Y.test(ve.namespace)) && (!b || b === ve.selector || b === "**" && ve.selector) && (ue.splice(I, 1), ve.selector && ue.delegateCount--, be.remove && be.remove.call(o, ve));
                            j && !ue.length && ((!be.teardown || be.teardown.call(o, Ke, nt.handle) === !1) && s.removeEvent(o, Se, nt.handle), delete U[Se])
                        }
                        s.isEmptyObject(U) && re.remove(o, "handle events")
                    }
                }, dispatch: function (o) {
                    var c, g, b, N, I, j, Y = new Array(arguments.length), U = s.event.fix(o),
                        ee = (re.get(this, "events") || Object.create(null))[U.type] || [],
                        ve = s.event.special[U.type] || {};
                    for (Y[0] = U, c = 1; c < arguments.length; c++) Y[c] = arguments[c];
                    if (U.delegateTarget = this, !(ve.preDispatch && ve.preDispatch.call(this, U) === !1)) {
                        for (j = s.event.handlers.call(this, U, ee), c = 0; (N = j[c++]) && !U.isPropagationStopped();) for (U.currentTarget = N.elem, g = 0; (I = N.handlers[g++]) && !U.isImmediatePropagationStopped();) (!U.rnamespace || I.namespace === !1 || U.rnamespace.test(I.namespace)) && (U.handleObj = I, U.data = I.data, b = ((s.event.special[I.origType] || {}).handle || I.handler).apply(N.elem, Y), b !== void 0 && (U.result = b) === !1 && (U.preventDefault(), U.stopPropagation()));
                        return ve.postDispatch && ve.postDispatch.call(this, U), U.result
                    }
                }, handlers: function (o, c) {
                    var g, b, N, I, j, Y = [], U = c.delegateCount, ee = o.target;
                    if (U && ee.nodeType && !(o.type === "click" && o.button >= 1)) {
                        for (; ee !== this; ee = ee.parentNode || this) if (ee.nodeType === 1 && !(o.type === "click" && ee.disabled === !0)) {
                            for (I = [], j = {}, g = 0; g < U; g++) b = c[g], N = b.selector + " ", j[N] === void 0 && (j[N] = b.needsContext ? s(N, this).index(ee) > -1 : s.find(N, this, null, [ee]).length), j[N] && I.push(b);
                            I.length && Y.push({elem: ee, handlers: I})
                        }
                    }
                    return ee = this, U < c.length && Y.push({elem: ee, handlers: c.slice(U)}), Y
                }, addProp: function (o, c) {
                    Object.defineProperty(s.Event.prototype, o, {
                        enumerable: !0,
                        configurable: !0,
                        get: v(c) ? function () {
                            if (this.originalEvent) return c(this.originalEvent)
                        } : function () {
                            if (this.originalEvent) return this.originalEvent[o]
                        },
                        set: function (g) {
                            Object.defineProperty(this, o, {enumerable: !0, configurable: !0, writable: !0, value: g})
                        }
                    })
                }, fix: function (o) {
                    return o[s.expando] ? o : new s.Event(o)
                }, special: {
                    load: {noBubble: !0}, click: {
                        setup: function (o) {
                            var c = this || o;
                            return Dt.test(c.type) && c.click && _(c, "input") && Ye(c, "click", !0), !1
                        }, trigger: function (o) {
                            var c = this || o;
                            return Dt.test(c.type) && c.click && _(c, "input") && Ye(c, "click"), !0
                        }, _default: function (o) {
                            var c = o.target;
                            return Dt.test(c.type) && c.click && _(c, "input") && re.get(c, "click") || _(c, "a")
                        }
                    }, beforeunload: {
                        postDispatch: function (o) {
                            o.result !== void 0 && o.originalEvent && (o.originalEvent.returnValue = o.result)
                        }
                    }
                }
            };

            function Ye(o, c, g) {
                if (!g) {
                    re.get(o, c) === void 0 && s.event.add(o, c, Oe);
                    return
                }
                re.set(o, c, !1), s.event.add(o, c, {
                    namespace: !1, handler: function (b) {
                        var N, I = re.get(this, c);
                        if (b.isTrigger & 1 && this[c]) {
                            if (I) (s.event.special[c] || {}).delegateType && b.stopPropagation(); else if (I = a.call(arguments), re.set(this, c, I), this[c](), N = re.get(this, c), re.set(this, c, !1), I !== N) return b.stopImmediatePropagation(), b.preventDefault(), N
                        } else I && (re.set(this, c, s.event.trigger(I[0], I.slice(1), this)), b.stopPropagation(), b.isImmediatePropagationStopped = Oe)
                    }
                })
            }

            s.removeEvent = function (o, c, g) {
                o.removeEventListener && o.removeEventListener(c, g)
            }, s.Event = function (o, c) {
                if (!(this instanceof s.Event)) return new s.Event(o, c);
                o && o.type ? (this.originalEvent = o, this.type = o.type, this.isDefaultPrevented = o.defaultPrevented || o.defaultPrevented === void 0 && o.returnValue === !1 ? Oe : Ue, this.target = o.target && o.target.nodeType === 3 ? o.target.parentNode : o.target, this.currentTarget = o.currentTarget, this.relatedTarget = o.relatedTarget) : this.type = o, c && s.extend(this, c), this.timeStamp = o && o.timeStamp || Date.now(), this[s.expando] = !0
            }, s.Event.prototype = {
                constructor: s.Event,
                isDefaultPrevented: Ue,
                isPropagationStopped: Ue,
                isImmediatePropagationStopped: Ue,
                isSimulated: !1,
                preventDefault: function () {
                    var o = this.originalEvent;
                    this.isDefaultPrevented = Oe, o && !this.isSimulated && o.preventDefault()
                },
                stopPropagation: function () {
                    var o = this.originalEvent;
                    this.isPropagationStopped = Oe, o && !this.isSimulated && o.stopPropagation()
                },
                stopImmediatePropagation: function () {
                    var o = this.originalEvent;
                    this.isImmediatePropagationStopped = Oe, o && !this.isSimulated && o.stopImmediatePropagation(), this.stopPropagation()
                }
            }, s.each({
                altKey: !0,
                bubbles: !0,
                cancelable: !0,
                changedTouches: !0,
                ctrlKey: !0,
                detail: !0,
                eventPhase: !0,
                metaKey: !0,
                pageX: !0,
                pageY: !0,
                shiftKey: !0,
                view: !0,
                char: !0,
                code: !0,
                charCode: !0,
                key: !0,
                keyCode: !0,
                button: !0,
                buttons: !0,
                clientX: !0,
                clientY: !0,
                offsetX: !0,
                offsetY: !0,
                pointerId: !0,
                pointerType: !0,
                screenX: !0,
                screenY: !0,
                targetTouches: !0,
                toElement: !0,
                touches: !0,
                which: !0
            }, s.event.addProp), s.each({focus: "focusin", blur: "focusout"}, function (o, c) {
                function g(b) {
                    if (P.documentMode) {
                        var N = re.get(this, "handle"), I = s.event.fix(b);
                        I.type = b.type === "focusin" ? "focus" : "blur", I.isSimulated = !0, N(b), I.target === I.currentTarget && N(I)
                    } else s.event.simulate(c, b.target, s.event.fix(b))
                }

                s.event.special[o] = {
                    setup: function () {
                        var b;
                        if (Ye(this, o, !0), P.documentMode) b = re.get(this, c), b || this.addEventListener(c, g), re.set(this, c, (b || 0) + 1); else return !1
                    }, trigger: function () {
                        return Ye(this, o), !0
                    }, teardown: function () {
                        var b;
                        if (P.documentMode) b = re.get(this, c) - 1, b ? re.set(this, c, b) : (this.removeEventListener(c, g), re.remove(this, c)); else return !1
                    }, _default: function (b) {
                        return re.get(b.target, o)
                    }, delegateType: c
                }, s.event.special[c] = {
                    setup: function () {
                        var b = this.ownerDocument || this.document || this, N = P.documentMode ? this : b,
                            I = re.get(N, c);
                        I || (P.documentMode ? this.addEventListener(c, g) : b.addEventListener(o, g, !0)), re.set(N, c, (I || 0) + 1)
                    }, teardown: function () {
                        var b = this.ownerDocument || this.document || this, N = P.documentMode ? this : b,
                            I = re.get(N, c) - 1;
                        I ? re.set(N, c, I) : (P.documentMode ? this.removeEventListener(c, g) : b.removeEventListener(o, g, !0), re.remove(N, c))
                    }
                }
            }), s.each({
                mouseenter: "mouseover",
                mouseleave: "mouseout",
                pointerenter: "pointerover",
                pointerleave: "pointerout"
            }, function (o, c) {
                s.event.special[o] = {
                    delegateType: c, bindType: c, handle: function (g) {
                        var b, N = this, I = g.relatedTarget, j = g.handleObj;
                        return (!I || I !== N && !s.contains(N, I)) && (g.type = j.origType, b = j.handler.apply(this, arguments), g.type = c), b
                    }
                }
            }), s.fn.extend({
                on: function (o, c, g, b) {
                    return He(this, o, c, g, b)
                }, one: function (o, c, g, b) {
                    return He(this, o, c, g, b, 1)
                }, off: function (o, c, g) {
                    var b, N;
                    if (o && o.preventDefault && o.handleObj) return b = o.handleObj, s(o.delegateTarget).off(b.namespace ? b.origType + "." + b.namespace : b.origType, b.selector, b.handler), this;
                    if (typeof o == "object") {
                        for (N in o) this.off(N, c, o[N]);
                        return this
                    }
                    return (c === !1 || typeof c == "function") && (g = c, c = void 0), g === !1 && (g = Ue), this.each(function () {
                        s.event.remove(this, o, g, c)
                    })
                }
            });
            var Yt = /<script|<style|<link/i, lt = /checked\s*(?:[^=]|=\s*.checked.)/i,
                Lt = /^\s*<!\[CDATA\[|\]\]>\s*$/g;

            function Qt(o, c) {
                return _(o, "table") && _(c.nodeType !== 11 ? c : c.firstChild, "tr") && s(o).children("tbody")[0] || o
            }

            function Rt(o) {
                return o.type = (o.getAttribute("type") !== null) + "/" + o.type, o
            }

            function Ot(o) {
                return (o.type || "").slice(0, 5) === "true/" ? o.type = o.type.slice(5) : o.removeAttribute("type"), o
            }

            function bt(o, c) {
                var g, b, N, I, j, Y, U;
                if (c.nodeType === 1) {
                    if (re.hasData(o) && (I = re.get(o), U = I.events, U)) {
                        re.remove(c, "handle events");
                        for (N in U) for (g = 0, b = U[N].length; g < b; g++) s.event.add(c, N, U[N][g])
                    }
                    Ee.hasData(o) && (j = Ee.access(o), Y = s.extend({}, j), Ee.set(c, Y))
                }
            }

            function Ur(o, c) {
                var g = c.nodeName.toLowerCase();
                g === "input" && Dt.test(o.type) ? c.checked = o.checked : (g === "input" || g === "textarea") && (c.defaultValue = o.defaultValue)
            }

            function wt(o, c, g, b) {
                c = u(c);
                var N, I, j, Y, U, ee, ve = 0, be = o.length, ue = be - 1, Se = c[0], Ke = v(Se);
                if (Ke || be > 1 && typeof Se == "string" && !x.checkClone && lt.test(Se)) return o.each(function (mt) {
                    var nt = o.eq(mt);
                    Ke && (c[0] = Se.call(this, mt, nt.html())), wt(nt, c, g, b)
                });
                if (be && (N = Be(c, o[0].ownerDocument, !1, o, b), I = N.firstChild, N.childNodes.length === 1 && (N = I), I || b)) {
                    for (j = s.map(gt(N, "script"), Rt), Y = j.length; ve < be; ve++) U = N, ve !== ue && (U = s.clone(U, !0, !0), Y && s.merge(j, gt(U, "script"))), g.call(o[ve], U, ve);
                    if (Y) for (ee = j[j.length - 1].ownerDocument, s.map(j, Ot), ve = 0; ve < Y; ve++) U = j[ve], Bt.test(U.type || "") && !re.access(U, "globalEval") && s.contains(ee, U) && (U.src && (U.type || "").toLowerCase() !== "module" ? s._evalUrl && !U.noModule && s._evalUrl(U.src, {nonce: U.nonce || U.getAttribute("nonce")}, ee) : M(U.textContent.replace(Lt, ""), U, ee))
                }
                return o
            }

            function pr(o, c, g) {
                for (var b, N = c ? s.filter(c, o) : o, I = 0; (b = N[I]) != null; I++) !g && b.nodeType === 1 && s.cleanData(gt(b)), b.parentNode && (g && Ae(b) && dr(gt(b, "script")), b.parentNode.removeChild(b));
                return o
            }

            s.extend({
                htmlPrefilter: function (o) {
                    return o
                }, clone: function (o, c, g) {
                    var b, N, I, j, Y = o.cloneNode(!0), U = Ae(o);
                    if (!x.noCloneChecked && (o.nodeType === 1 || o.nodeType === 11) && !s.isXMLDoc(o)) for (j = gt(Y), I = gt(o), b = 0, N = I.length; b < N; b++) Ur(I[b], j[b]);
                    if (c) if (g) for (I = I || gt(o), j = j || gt(Y), b = 0, N = I.length; b < N; b++) bt(I[b], j[b]); else bt(o, Y);
                    return j = gt(Y, "script"), j.length > 0 && dr(j, !U && gt(o, "script")), Y
                }, cleanData: function (o) {
                    for (var c, g, b, N = s.event.special, I = 0; (g = o[I]) !== void 0; I++) if (fe(g)) {
                        if (c = g[re.expando]) {
                            if (c.events) for (b in c.events) N[b] ? s.event.remove(g, b) : s.removeEvent(g, b, c.handle);
                            g[re.expando] = void 0
                        }
                        g[Ee.expando] && (g[Ee.expando] = void 0)
                    }
                }
            }), s.fn.extend({
                detach: function (o) {
                    return pr(this, o, !0)
                }, remove: function (o) {
                    return pr(this, o)
                }, text: function (o) {
                    return $e(this, function (c) {
                        return c === void 0 ? s.text(this) : this.empty().each(function () {
                            (this.nodeType === 1 || this.nodeType === 11 || this.nodeType === 9) && (this.textContent = c)
                        })
                    }, null, o, arguments.length)
                }, append: function () {
                    return wt(this, arguments, function (o) {
                        if (this.nodeType === 1 || this.nodeType === 11 || this.nodeType === 9) {
                            var c = Qt(this, o);
                            c.appendChild(o)
                        }
                    })
                }, prepend: function () {
                    return wt(this, arguments, function (o) {
                        if (this.nodeType === 1 || this.nodeType === 11 || this.nodeType === 9) {
                            var c = Qt(this, o);
                            c.insertBefore(o, c.firstChild)
                        }
                    })
                }, before: function () {
                    return wt(this, arguments, function (o) {
                        this.parentNode && this.parentNode.insertBefore(o, this)
                    })
                }, after: function () {
                    return wt(this, arguments, function (o) {
                        this.parentNode && this.parentNode.insertBefore(o, this.nextSibling)
                    })
                }, empty: function () {
                    for (var o, c = 0; (o = this[c]) != null; c++) o.nodeType === 1 && (s.cleanData(gt(o, !1)), o.textContent = "");
                    return this
                }, clone: function (o, c) {
                    return o = o ?? !1, c = c ?? o, this.map(function () {
                        return s.clone(this, o, c)
                    })
                }, html: function (o) {
                    return $e(this, function (c) {
                        var g = this[0] || {}, b = 0, N = this.length;
                        if (c === void 0 && g.nodeType === 1) return g.innerHTML;
                        if (typeof c == "string" && !Yt.test(c) && !kt[(dt.exec(c) || ["", ""])[1].toLowerCase()]) {
                            c = s.htmlPrefilter(c);
                            try {
                                for (; b < N; b++) g = this[b] || {}, g.nodeType === 1 && (s.cleanData(gt(g, !1)), g.innerHTML = c);
                                g = 0
                            } catch {
                            }
                        }
                        g && this.empty().append(c)
                    }, null, o, arguments.length)
                }, replaceWith: function () {
                    var o = [];
                    return wt(this, arguments, function (c) {
                        var g = this.parentNode;
                        s.inArray(this, o) < 0 && (s.cleanData(gt(this)), g && g.replaceChild(c, this))
                    }, o)
                }
            }), s.each({
                appendTo: "append",
                prependTo: "prepend",
                insertBefore: "before",
                insertAfter: "after",
                replaceAll: "replaceWith"
            }, function (o, c) {
                s.fn[o] = function (g) {
                    for (var b, N = [], I = s(g), j = I.length - 1, Y = 0; Y <= j; Y++) b = Y === j ? this : this.clone(!0), s(I[Y])[c](b), l.apply(N, b.get());
                    return this.pushStack(N)
                }
            });
            var Ar = new RegExp("^(" + Ft + ")(?!px)[a-z%]+$", "i"), Ut = /^--/, Ht = function (o) {
                var c = o.ownerDocument.defaultView;
                return (!c || !c.opener) && (c = e), c.getComputedStyle(o)
            }, Zt = function (o, c, g) {
                var b, N, I = {};
                for (N in c) I[N] = o.style[N], o.style[N] = c[N];
                b = g.call(o);
                for (N in c) o.style[N] = I[N];
                return b
            }, Kn = new RegExp(or.join("|"), "i");
            (function () {
                function o() {
                    if (ee) {
                        U.style.cssText = "position:absolute;left:-11111px;width:60px;margin-top:1px;padding:0;border:0", ee.style.cssText = "position:relative;display:block;box-sizing:border-box;overflow:scroll;margin:auto;border:1px;padding:1px;width:60%;top:1%", pe.appendChild(U).appendChild(ee);
                        var ve = e.getComputedStyle(ee);
                        g = ve.top !== "1%", Y = c(ve.marginLeft) === 12, ee.style.right = "60%", I = c(ve.right) === 36, b = c(ve.width) === 36, ee.style.position = "absolute", N = c(ee.offsetWidth / 3) === 12, pe.removeChild(U), ee = null
                    }
                }

                function c(ve) {
                    return Math.round(parseFloat(ve))
                }

                var g, b, N, I, j, Y, U = P.createElement("div"), ee = P.createElement("div");
                ee.style && (ee.style.backgroundClip = "content-box", ee.cloneNode(!0).style.backgroundClip = "", x.clearCloneStyle = ee.style.backgroundClip === "content-box", s.extend(x, {
                    boxSizingReliable: function () {
                        return o(), b
                    }, pixelBoxStyles: function () {
                        return o(), I
                    }, pixelPosition: function () {
                        return o(), g
                    }, reliableMarginLeft: function () {
                        return o(), Y
                    }, scrollboxSize: function () {
                        return o(), N
                    }, reliableTrDimensions: function () {
                        var ve, be, ue, Se;
                        return j == null && (ve = P.createElement("table"), be = P.createElement("tr"), ue = P.createElement("div"), ve.style.cssText = "position:absolute;left:-11111px;border-collapse:separate", be.style.cssText = "box-sizing:content-box;border:1px solid", be.style.height = "1px", ue.style.height = "9px", ue.style.display = "block", pe.appendChild(ve).appendChild(be).appendChild(ue), Se = e.getComputedStyle(be), j = parseInt(Se.height, 10) + parseInt(Se.borderTopWidth, 10) + parseInt(Se.borderBottomWidth, 10) === be.offsetHeight, pe.removeChild(ve)), j
                    }
                }))
            })();

            function Pn(o, c, g) {
                var b, N, I, j, Y = Ut.test(c), U = o.style;
                return g = g || Ht(o), g && (j = g.getPropertyValue(c) || g[c], Y && j && (j = j.replace(B, "$1") || void 0), j === "" && !Ae(o) && (j = s.style(o, c)), !x.pixelBoxStyles() && Ar.test(j) && Kn.test(c) && (b = U.width, N = U.minWidth, I = U.maxWidth, U.minWidth = U.maxWidth = U.width = j, j = g.width, U.width = b, U.minWidth = N, U.maxWidth = I)), j !== void 0 ? j + "" : j
            }

            function er(o, c) {
                return {
                    get: function () {
                        if (o()) {
                            delete this.get;
                            return
                        }
                        return (this.get = c).apply(this, arguments)
                    }
                }
            }

            var Vt = ["Webkit", "Moz", "ms"], $r = P.createElement("div").style, wo = {};

            function Cs(o) {
                for (var c = o[0].toUpperCase() + o.slice(1), g = Vt.length; g--;) if (o = Vt[g] + c, o in $r) return o
            }

            function Jn(o) {
                var c = s.cssProps[o] || wo[o];
                return c || (o in $r ? o : wo[o] = Cs(o) || o)
            }

            var on = /^(none|table(?!-c[ea]).+)/, Fi = {position: "absolute", visibility: "hidden", display: "block"},
                Bi = {letterSpacing: "0", fontWeight: "400"};

            function wn(o, c, g) {
                var b = Ve.exec(c);
                return b ? Math.max(0, b[2] - (g || 0)) + (b[3] || "px") : c
            }

            function il(o, c, g, b, N, I) {
                var j = c === "width" ? 1 : 0, Y = 0, U = 0, ee = 0;
                if (g === (b ? "border" : "content")) return 0;
                for (; j < 4; j += 2) g === "margin" && (ee += s.css(o, g + or[j], !0, N)), b ? (g === "content" && (U -= s.css(o, "padding" + or[j], !0, N)), g !== "margin" && (U -= s.css(o, "border" + or[j] + "Width", !0, N))) : (U += s.css(o, "padding" + or[j], !0, N), g !== "padding" ? U += s.css(o, "border" + or[j] + "Width", !0, N) : Y += s.css(o, "border" + or[j] + "Width", !0, N));
                return !b && I >= 0 && (U += Math.max(0, Math.ceil(o["offset" + c[0].toUpperCase() + c.slice(1)] - I - U - Y - .5)) || 0), U + ee
            }

            function Lf(o, c, g) {
                var b = Ht(o), N = !x.boxSizingReliable() || g, I = N && s.css(o, "boxSizing", !1, b) === "border-box",
                    j = I, Y = Pn(o, c, b), U = "offset" + c[0].toUpperCase() + c.slice(1);
                if (Ar.test(Y)) {
                    if (!g) return Y;
                    Y = "auto"
                }
                return (!x.boxSizingReliable() && I || !x.reliableTrDimensions() && _(o, "tr") || Y === "auto" || !parseFloat(Y) && s.css(o, "display", !1, b) === "inline") && o.getClientRects().length && (I = s.css(o, "boxSizing", !1, b) === "border-box", j = U in o, j && (Y = o[U])), Y = parseFloat(Y) || 0, Y + il(o, c, g || (I ? "border" : "content"), j, b, Y) + "px"
            }

            s.extend({
                cssHooks: {
                    opacity: {
                        get: function (o, c) {
                            if (c) {
                                var g = Pn(o, "opacity");
                                return g === "" ? "1" : g
                            }
                        }
                    }
                },
                cssNumber: {
                    animationIterationCount: !0,
                    aspectRatio: !0,
                    borderImageSlice: !0,
                    columnCount: !0,
                    flexGrow: !0,
                    flexShrink: !0,
                    fontWeight: !0,
                    gridArea: !0,
                    gridColumn: !0,
                    gridColumnEnd: !0,
                    gridColumnStart: !0,
                    gridRow: !0,
                    gridRowEnd: !0,
                    gridRowStart: !0,
                    lineHeight: !0,
                    opacity: !0,
                    order: !0,
                    orphans: !0,
                    scale: !0,
                    widows: !0,
                    zIndex: !0,
                    zoom: !0,
                    fillOpacity: !0,
                    floodOpacity: !0,
                    stopOpacity: !0,
                    strokeMiterlimit: !0,
                    strokeOpacity: !0
                },
                cssProps: {},
                style: function (o, c, g, b) {
                    if (!(!o || o.nodeType === 3 || o.nodeType === 8 || !o.style)) {
                        var N, I, j, Y = ie(c), U = Ut.test(c), ee = o.style;
                        if (U || (c = Jn(Y)), j = s.cssHooks[c] || s.cssHooks[Y], g !== void 0) {
                            if (I = typeof g, I === "string" && (N = Ve.exec(g)) && N[1] && (g = qe(o, c, N), I = "number"), g == null || g !== g) return;
                            I === "number" && !U && (g += N && N[3] || (s.cssNumber[Y] ? "" : "px")), !x.clearCloneStyle && g === "" && c.indexOf("background") === 0 && (ee[c] = "inherit"), (!j || !("set" in j) || (g = j.set(o, g, b)) !== void 0) && (U ? ee.setProperty(c, g) : ee[c] = g)
                        } else return j && "get" in j && (N = j.get(o, !1, b)) !== void 0 ? N : ee[c]
                    }
                },
                css: function (o, c, g, b) {
                    var N, I, j, Y = ie(c), U = Ut.test(c);
                    return U || (c = Jn(Y)), j = s.cssHooks[c] || s.cssHooks[Y], j && "get" in j && (N = j.get(o, !0, g)), N === void 0 && (N = Pn(o, c, b)), N === "normal" && c in Bi && (N = Bi[c]), g === "" || g ? (I = parseFloat(N), g === !0 || isFinite(I) ? I || 0 : N) : N
                }
            }), s.each(["height", "width"], function (o, c) {
                s.cssHooks[c] = {
                    get: function (g, b, N) {
                        if (b) return on.test(s.css(g, "display")) && (!g.getClientRects().length || !g.getBoundingClientRect().width) ? Zt(g, Fi, function () {
                            return Lf(g, c, N)
                        }) : Lf(g, c, N)
                    }, set: function (g, b, N) {
                        var I, j = Ht(g), Y = !x.scrollboxSize() && j.position === "absolute", U = Y || N,
                            ee = U && s.css(g, "boxSizing", !1, j) === "border-box", ve = N ? il(g, c, N, ee, j) : 0;
                        return ee && Y && (ve -= Math.ceil(g["offset" + c[0].toUpperCase() + c.slice(1)] - parseFloat(j[c]) - il(g, c, "border", !1, j) - .5)), ve && (I = Ve.exec(b)) && (I[3] || "px") !== "px" && (g.style[c] = b, b = s.css(g, c)), wn(g, b, ve)
                    }
                }
            }), s.cssHooks.marginLeft = er(x.reliableMarginLeft, function (o, c) {
                if (c) return (parseFloat(Pn(o, "marginLeft")) || o.getBoundingClientRect().left - Zt(o, {marginLeft: 0}, function () {
                    return o.getBoundingClientRect().left
                })) + "px"
            }), s.each({margin: "", padding: "", border: "Width"}, function (o, c) {
                s.cssHooks[o + c] = {
                    expand: function (g) {
                        for (var b = 0, N = {}, I = typeof g == "string" ? g.split(" ") : [g]; b < 4; b++) N[o + or[b] + c] = I[b] || I[b - 2] || I[0];
                        return N
                    }
                }, o !== "margin" && (s.cssHooks[o + c].set = wn)
            }), s.fn.extend({
                css: function (o, c) {
                    return $e(this, function (g, b, N) {
                        var I, j, Y = {}, U = 0;
                        if (Array.isArray(b)) {
                            for (I = Ht(g), j = b.length; U < j; U++) Y[b[U]] = s.css(g, b[U], !1, I);
                            return Y
                        }
                        return N !== void 0 ? s.style(g, b, N) : s.css(g, b)
                    }, o, c, arguments.length > 1)
                }
            });

            function Pr(o, c, g, b, N) {
                return new Pr.prototype.init(o, c, g, b, N)
            }

            s.Tween = Pr, Pr.prototype = {
                constructor: Pr, init: function (o, c, g, b, N, I) {
                    this.elem = o, this.prop = g, this.easing = N || s.easing._default, this.options = c, this.start = this.now = this.cur(), this.end = b, this.unit = I || (s.cssNumber[g] ? "" : "px")
                }, cur: function () {
                    var o = Pr.propHooks[this.prop];
                    return o && o.get ? o.get(this) : Pr.propHooks._default.get(this)
                }, run: function (o) {
                    var c, g = Pr.propHooks[this.prop];
                    return this.options.duration ? this.pos = c = s.easing[this.easing](o, this.options.duration * o, 0, 1, this.options.duration) : this.pos = c = o, this.now = (this.end - this.start) * c + this.start, this.options.step && this.options.step.call(this.elem, this.now, this), g && g.set ? g.set(this) : Pr.propHooks._default.set(this), this
                }
            }, Pr.prototype.init.prototype = Pr.prototype, Pr.propHooks = {
                _default: {
                    get: function (o) {
                        var c;
                        return o.elem.nodeType !== 1 || o.elem[o.prop] != null && o.elem.style[o.prop] == null ? o.elem[o.prop] : (c = s.css(o.elem, o.prop, ""), !c || c === "auto" ? 0 : c)
                    }, set: function (o) {
                        s.fx.step[o.prop] ? s.fx.step[o.prop](o) : o.elem.nodeType === 1 && (s.cssHooks[o.prop] || o.elem.style[Jn(o.prop)] != null) ? s.style(o.elem, o.prop, o.now + o.unit) : o.elem[o.prop] = o.now
                    }
                }
            }, Pr.propHooks.scrollTop = Pr.propHooks.scrollLeft = {
                set: function (o) {
                    o.elem.nodeType && o.elem.parentNode && (o.elem[o.prop] = o.now)
                }
            }, s.easing = {
                linear: function (o) {
                    return o
                }, swing: function (o) {
                    return .5 - Math.cos(o * Math.PI) / 2
                }, _default: "swing"
            }, s.fx = Pr.prototype.init, s.fx.step = {};
            var xo, As, Tv = /^(?:toggle|show|hide)$/, Ev = /queueHooks$/;

            function ol() {
                As && (P.hidden === !1 && e.requestAnimationFrame ? e.requestAnimationFrame(ol) : e.setTimeout(ol, s.fx.interval), s.fx.tick())
            }

            function Nf() {
                return e.setTimeout(function () {
                    xo = void 0
                }), xo = Date.now()
            }

            function Ps(o, c) {
                var g, b = 0, N = {height: o};
                for (c = c ? 1 : 0; b < 4; b += 2 - c) g = or[b], N["margin" + g] = N["padding" + g] = o;
                return c && (N.opacity = N.width = o), N
            }

            function If(o, c, g) {
                for (var b, N = (xn.tweeners[c] || []).concat(xn.tweeners["*"]), I = 0, j = N.length; I < j; I++) if (b = N[I].call(g, c, o)) return b
            }

            function Ov(o, c, g) {
                var b, N, I, j, Y, U, ee, ve, be = "width" in c || "height" in c, ue = this, Se = {}, Ke = o.style,
                    mt = o.nodeType && We(o), nt = re.get(o, "fxshow");
                g.queue || (j = s._queueHooks(o, "fx"), j.unqueued == null && (j.unqueued = 0, Y = j.empty.fire, j.empty.fire = function () {
                    j.unqueued || Y()
                }), j.unqueued++, ue.always(function () {
                    ue.always(function () {
                        j.unqueued--, s.queue(o, "fx").length || j.empty.fire()
                    })
                }));
                for (b in c) if (N = c[b], Tv.test(N)) {
                    if (delete c[b], I = I || N === "toggle", N === (mt ? "hide" : "show")) if (N === "show" && nt && nt[b] !== void 0) mt = !0; else continue;
                    Se[b] = nt && nt[b] || s.style(o, b)
                }
                if (U = !s.isEmptyObject(c), !(!U && s.isEmptyObject(Se))) {
                    be && o.nodeType === 1 && (g.overflow = [Ke.overflow, Ke.overflowX, Ke.overflowY], ee = nt && nt.display, ee == null && (ee = re.get(o, "display")), ve = s.css(o, "display"), ve === "none" && (ee ? ve = ee : (_t([o], !0), ee = o.style.display || ee, ve = s.css(o, "display"), _t([o]))), (ve === "inline" || ve === "inline-block" && ee != null) && s.css(o, "float") === "none" && (U || (ue.done(function () {
                        Ke.display = ee
                    }), ee == null && (ve = Ke.display, ee = ve === "none" ? "" : ve)), Ke.display = "inline-block")), g.overflow && (Ke.overflow = "hidden", ue.always(function () {
                        Ke.overflow = g.overflow[0], Ke.overflowX = g.overflow[1], Ke.overflowY = g.overflow[2]
                    })), U = !1;
                    for (b in Se) U || (nt ? "hidden" in nt && (mt = nt.hidden) : nt = re.access(o, "fxshow", {display: ee}), I && (nt.hidden = !mt), mt && _t([o], !0), ue.done(function () {
                        mt || _t([o]), re.remove(o, "fxshow");
                        for (b in Se) s.style(o, b, Se[b])
                    })), U = If(mt ? nt[b] : 0, b, ue), b in nt || (nt[b] = U.start, mt && (U.end = U.start, U.start = 0))
                }
            }

            function Cv(o, c) {
                var g, b, N, I, j;
                for (g in o) if (b = ie(g), N = c[b], I = o[g], Array.isArray(I) && (N = I[1], I = o[g] = I[0]), g !== b && (o[b] = I, delete o[g]), j = s.cssHooks[b], j && "expand" in j) {
                    I = j.expand(I), delete o[b];
                    for (g in I) g in o || (o[g] = I[g], c[g] = N)
                } else c[b] = N
            }

            function xn(o, c, g) {
                var b, N, I = 0, j = xn.prefilters.length, Y = s.Deferred().always(function () {
                    delete U.elem
                }), U = function () {
                    if (N) return !1;
                    for (var be = xo || Nf(), ue = Math.max(0, ee.startTime + ee.duration - be), Se = ue / ee.duration || 0, Ke = 1 - Se, mt = 0, nt = ee.tweens.length; mt < nt; mt++) ee.tweens[mt].run(Ke);
                    return Y.notifyWith(o, [ee, Ke, ue]), Ke < 1 && nt ? ue : (nt || Y.notifyWith(o, [ee, 1, 0]), Y.resolveWith(o, [ee]), !1)
                }, ee = Y.promise({
                    elem: o,
                    props: s.extend({}, c),
                    opts: s.extend(!0, {specialEasing: {}, easing: s.easing._default}, g),
                    originalProperties: c,
                    originalOptions: g,
                    startTime: xo || Nf(),
                    duration: g.duration,
                    tweens: [],
                    createTween: function (be, ue) {
                        var Se = s.Tween(o, ee.opts, be, ue, ee.opts.specialEasing[be] || ee.opts.easing);
                        return ee.tweens.push(Se), Se
                    },
                    stop: function (be) {
                        var ue = 0, Se = be ? ee.tweens.length : 0;
                        if (N) return this;
                        for (N = !0; ue < Se; ue++) ee.tweens[ue].run(1);
                        return be ? (Y.notifyWith(o, [ee, 1, 0]), Y.resolveWith(o, [ee, be])) : Y.rejectWith(o, [ee, be]), this
                    }
                }), ve = ee.props;
                for (Cv(ve, ee.opts.specialEasing); I < j; I++) if (b = xn.prefilters[I].call(ee, o, ve, ee.opts), b) return v(b.stop) && (s._queueHooks(ee.elem, ee.opts.queue).stop = b.stop.bind(b)), b;
                return s.map(ve, If, ee), v(ee.opts.start) && ee.opts.start.call(o, ee), ee.progress(ee.opts.progress).done(ee.opts.done, ee.opts.complete).fail(ee.opts.fail).always(ee.opts.always), s.fx.timer(s.extend(U, {
                    elem: o,
                    anim: ee,
                    queue: ee.opts.queue
                })), ee
            }

            s.Animation = s.extend(xn, {
                tweeners: {
                    "*": [function (o, c) {
                        var g = this.createTween(o, c);
                        return qe(g.elem, o, Ve.exec(c), g), g
                    }]
                }, tweener: function (o, c) {
                    v(o) ? (c = o, o = ["*"]) : o = o.match(we);
                    for (var g, b = 0, N = o.length; b < N; b++) g = o[b], xn.tweeners[g] = xn.tweeners[g] || [], xn.tweeners[g].unshift(c)
                }, prefilters: [Ov], prefilter: function (o, c) {
                    c ? xn.prefilters.unshift(o) : xn.prefilters.push(o)
                }
            }), s.speed = function (o, c, g) {
                var b = o && typeof o == "object" ? s.extend({}, o) : {
                    complete: g || !g && c || v(o) && o,
                    duration: o,
                    easing: g && c || c && !v(c) && c
                };
                return s.fx.off ? b.duration = 0 : typeof b.duration != "number" && (b.duration in s.fx.speeds ? b.duration = s.fx.speeds[b.duration] : b.duration = s.fx.speeds._default), (b.queue == null || b.queue === !0) && (b.queue = "fx"), b.old = b.complete, b.complete = function () {
                    v(b.old) && b.old.call(this), b.queue && s.dequeue(this, b.queue)
                }, b
            }, s.fn.extend({
                fadeTo: function (o, c, g, b) {
                    return this.filter(We).css("opacity", 0).show().end().animate({opacity: c}, o, g, b)
                }, animate: function (o, c, g, b) {
                    var N = s.isEmptyObject(o), I = s.speed(c, g, b), j = function () {
                        var Y = xn(this, s.extend({}, o), I);
                        (N || re.get(this, "finish")) && Y.stop(!0)
                    };
                    return j.finish = j, N || I.queue === !1 ? this.each(j) : this.queue(I.queue, j)
                }, stop: function (o, c, g) {
                    var b = function (N) {
                        var I = N.stop;
                        delete N.stop, I(g)
                    };
                    return typeof o != "string" && (g = c, c = o, o = void 0), c && this.queue(o || "fx", []), this.each(function () {
                        var N = !0, I = o != null && o + "queueHooks", j = s.timers, Y = re.get(this);
                        if (I) Y[I] && Y[I].stop && b(Y[I]); else for (I in Y) Y[I] && Y[I].stop && Ev.test(I) && b(Y[I]);
                        for (I = j.length; I--;) j[I].elem === this && (o == null || j[I].queue === o) && (j[I].anim.stop(g), N = !1, j.splice(I, 1));
                        (N || !g) && s.dequeue(this, o)
                    })
                }, finish: function (o) {
                    return o !== !1 && (o = o || "fx"), this.each(function () {
                        var c, g = re.get(this), b = g[o + "queue"], N = g[o + "queueHooks"], I = s.timers,
                            j = b ? b.length : 0;
                        for (g.finish = !0, s.queue(this, o, []), N && N.stop && N.stop.call(this, !0), c = I.length; c--;) I[c].elem === this && I[c].queue === o && (I[c].anim.stop(!0), I.splice(c, 1));
                        for (c = 0; c < j; c++) b[c] && b[c].finish && b[c].finish.call(this);
                        delete g.finish
                    })
                }
            }), s.each(["toggle", "show", "hide"], function (o, c) {
                var g = s.fn[c];
                s.fn[c] = function (b, N, I) {
                    return b == null || typeof b == "boolean" ? g.apply(this, arguments) : this.animate(Ps(c, !0), b, N, I)
                }
            }), s.each({
                slideDown: Ps("show"),
                slideUp: Ps("hide"),
                slideToggle: Ps("toggle"),
                fadeIn: {opacity: "show"},
                fadeOut: {opacity: "hide"},
                fadeToggle: {opacity: "toggle"}
            }, function (o, c) {
                s.fn[o] = function (g, b, N) {
                    return this.animate(c, g, b, N)
                }
            }), s.timers = [], s.fx.tick = function () {
                var o, c = 0, g = s.timers;
                for (xo = Date.now(); c < g.length; c++) o = g[c], !o() && g[c] === o && g.splice(c--, 1);
                g.length || s.fx.stop(), xo = void 0
            }, s.fx.timer = function (o) {
                s.timers.push(o), s.fx.start()
            }, s.fx.interval = 13, s.fx.start = function () {
                As || (As = !0, ol())
            }, s.fx.stop = function () {
                As = null
            }, s.fx.speeds = {slow: 600, fast: 200, _default: 400}, s.fn.delay = function (o, c) {
                return o = s.fx && s.fx.speeds[o] || o, c = c || "fx", this.queue(c, function (g, b) {
                    var N = e.setTimeout(g, o);
                    b.stop = function () {
                        e.clearTimeout(N)
                    }
                })
            }, (function () {
                var o = P.createElement("input"), c = P.createElement("select"),
                    g = c.appendChild(P.createElement("option"));
                o.type = "checkbox", x.checkOn = o.value !== "", x.optSelected = g.selected, o = P.createElement("input"), o.value = "t", o.type = "radio", x.radioValue = o.value === "t"
            })();
            var jf, ca = s.expr.attrHandle;
            s.fn.extend({
                attr: function (o, c) {
                    return $e(this, s.attr, o, c, arguments.length > 1)
                }, removeAttr: function (o) {
                    return this.each(function () {
                        s.removeAttr(this, o)
                    })
                }
            }), s.extend({
                attr: function (o, c, g) {
                    var b, N, I = o.nodeType;
                    if (!(I === 3 || I === 8 || I === 2)) {
                        if (typeof o.getAttribute > "u") return s.prop(o, c, g);
                        if ((I !== 1 || !s.isXMLDoc(o)) && (N = s.attrHooks[c.toLowerCase()] || (s.expr.match.bool.test(c) ? jf : void 0)), g !== void 0) {
                            if (g === null) {
                                s.removeAttr(o, c);
                                return
                            }
                            return N && "set" in N && (b = N.set(o, g, c)) !== void 0 ? b : (o.setAttribute(c, g + ""), g)
                        }
                        return N && "get" in N && (b = N.get(o, c)) !== null ? b : (b = s.find.attr(o, c), b ?? void 0)
                    }
                }, attrHooks: {
                    type: {
                        set: function (o, c) {
                            if (!x.radioValue && c === "radio" && _(o, "input")) {
                                var g = o.value;
                                return o.setAttribute("type", c), g && (o.value = g), c
                            }
                        }
                    }
                }, removeAttr: function (o, c) {
                    var g, b = 0, N = c && c.match(we);
                    if (N && o.nodeType === 1) for (; g = N[b++];) o.removeAttribute(g)
                }
            }), jf = {
                set: function (o, c, g) {
                    return c === !1 ? s.removeAttr(o, g) : o.setAttribute(g, g), g
                }
            }, s.each(s.expr.match.bool.source.match(/\w+/g), function (o, c) {
                var g = ca[c] || s.find.attr;
                ca[c] = function (b, N, I) {
                    var j, Y, U = N.toLowerCase();
                    return I || (Y = ca[U], ca[U] = j, j = g(b, N, I) != null ? U : null, ca[U] = Y), j
                }
            });
            var Av = /^(?:input|select|textarea|button)$/i, Pv = /^(?:a|area)$/i;
            s.fn.extend({
                prop: function (o, c) {
                    return $e(this, s.prop, o, c, arguments.length > 1)
                }, removeProp: function (o) {
                    return this.each(function () {
                        delete this[s.propFix[o] || o]
                    })
                }
            }), s.extend({
                prop: function (o, c, g) {
                    var b, N, I = o.nodeType;
                    if (!(I === 3 || I === 8 || I === 2)) return (I !== 1 || !s.isXMLDoc(o)) && (c = s.propFix[c] || c, N = s.propHooks[c]), g !== void 0 ? N && "set" in N && (b = N.set(o, g, c)) !== void 0 ? b : o[c] = g : N && "get" in N && (b = N.get(o, c)) !== null ? b : o[c]
                }, propHooks: {
                    tabIndex: {
                        get: function (o) {
                            var c = s.find.attr(o, "tabindex");
                            return c ? parseInt(c, 10) : Av.test(o.nodeName) || Pv.test(o.nodeName) && o.href ? 0 : -1
                        }
                    }
                }, propFix: {for: "htmlFor", class: "className"}
            }), x.optSelected || (s.propHooks.selected = {
                get: function (o) {
                    var c = o.parentNode;
                    return c && c.parentNode && c.parentNode.selectedIndex, null
                }, set: function (o) {
                    var c = o.parentNode;
                    c && (c.selectedIndex, c.parentNode && c.parentNode.selectedIndex)
                }
            }), s.each(["tabIndex", "readOnly", "maxLength", "cellSpacing", "cellPadding", "rowSpan", "colSpan", "useMap", "frameBorder", "contentEditable"], function () {
                s.propFix[this.toLowerCase()] = this
            });

            function Hi(o) {
                var c = o.match(we) || [];
                return c.join(" ")
            }

            function Vi(o) {
                return o.getAttribute && o.getAttribute("class") || ""
            }

            function al(o) {
                return Array.isArray(o) ? o : typeof o == "string" ? o.match(we) || [] : []
            }

            s.fn.extend({
                addClass: function (o) {
                    var c, g, b, N, I, j;
                    return v(o) ? this.each(function (Y) {
                        s(this).addClass(o.call(this, Y, Vi(this)))
                    }) : (c = al(o), c.length ? this.each(function () {
                        if (b = Vi(this), g = this.nodeType === 1 && " " + Hi(b) + " ", g) {
                            for (I = 0; I < c.length; I++) N = c[I], g.indexOf(" " + N + " ") < 0 && (g += N + " ");
                            j = Hi(g), b !== j && this.setAttribute("class", j)
                        }
                    }) : this)
                }, removeClass: function (o) {
                    var c, g, b, N, I, j;
                    return v(o) ? this.each(function (Y) {
                        s(this).removeClass(o.call(this, Y, Vi(this)))
                    }) : arguments.length ? (c = al(o), c.length ? this.each(function () {
                        if (b = Vi(this), g = this.nodeType === 1 && " " + Hi(b) + " ", g) {
                            for (I = 0; I < c.length; I++) for (N = c[I]; g.indexOf(" " + N + " ") > -1;) g = g.replace(" " + N + " ", " ");
                            j = Hi(g), b !== j && this.setAttribute("class", j)
                        }
                    }) : this) : this.attr("class", "")
                }, toggleClass: function (o, c) {
                    var g, b, N, I, j = typeof o, Y = j === "string" || Array.isArray(o);
                    return v(o) ? this.each(function (U) {
                        s(this).toggleClass(o.call(this, U, Vi(this), c), c)
                    }) : typeof c == "boolean" && Y ? c ? this.addClass(o) : this.removeClass(o) : (g = al(o), this.each(function () {
                        if (Y) for (I = s(this), N = 0; N < g.length; N++) b = g[N], I.hasClass(b) ? I.removeClass(b) : I.addClass(b); else (o === void 0 || j === "boolean") && (b = Vi(this), b && re.set(this, "__className__", b), this.setAttribute && this.setAttribute("class", b || o === !1 ? "" : re.get(this, "__className__") || ""))
                    }))
                }, hasClass: function (o) {
                    var c, g, b = 0;
                    for (c = " " + o + " "; g = this[b++];) if (g.nodeType === 1 && (" " + Hi(Vi(g)) + " ").indexOf(c) > -1) return !0;
                    return !1
                }
            });
            var Dv = /\r/g;
            s.fn.extend({
                val: function (o) {
                    var c, g, b, N = this[0];
                    return arguments.length ? (b = v(o), this.each(function (I) {
                        var j;
                        this.nodeType === 1 && (b ? j = o.call(this, I, s(this).val()) : j = o, j == null ? j = "" : typeof j == "number" ? j += "" : Array.isArray(j) && (j = s.map(j, function (Y) {
                            return Y == null ? "" : Y + ""
                        })), c = s.valHooks[this.type] || s.valHooks[this.nodeName.toLowerCase()], (!c || !("set" in c) || c.set(this, j, "value") === void 0) && (this.value = j))
                    })) : N ? (c = s.valHooks[N.type] || s.valHooks[N.nodeName.toLowerCase()], c && "get" in c && (g = c.get(N, "value")) !== void 0 ? g : (g = N.value, typeof g == "string" ? g.replace(Dv, "") : g ?? "")) : void 0
                }
            }), s.extend({
                valHooks: {
                    option: {
                        get: function (o) {
                            var c = s.find.attr(o, "value");
                            return c ?? Hi(s.text(o))
                        }
                    }, select: {
                        get: function (o) {
                            var c, g, b, N = o.options, I = o.selectedIndex, j = o.type === "select-one",
                                Y = j ? null : [], U = j ? I + 1 : N.length;
                            for (I < 0 ? b = U : b = j ? I : 0; b < U; b++) if (g = N[b], (g.selected || b === I) && !g.disabled && (!g.parentNode.disabled || !_(g.parentNode, "optgroup"))) {
                                if (c = s(g).val(), j) return c;
                                Y.push(c)
                            }
                            return Y
                        }, set: function (o, c) {
                            for (var g, b, N = o.options, I = s.makeArray(c), j = N.length; j--;) b = N[j], (b.selected = s.inArray(s.valHooks.option.get(b), I) > -1) && (g = !0);
                            return g || (o.selectedIndex = -1), I
                        }
                    }
                }
            }), s.each(["radio", "checkbox"], function () {
                s.valHooks[this] = {
                    set: function (o, c) {
                        if (Array.isArray(c)) return o.checked = s.inArray(s(o).val(), c) > -1
                    }
                }, x.checkOn || (s.valHooks[this].get = function (o) {
                    return o.getAttribute("value") === null ? "on" : o.value
                })
            });
            var fa = e.location, Ff = {guid: Date.now()}, sl = /\?/;
            s.parseXML = function (o) {
                var c, g;
                if (!o || typeof o != "string") return null;
                try {
                    c = new e.DOMParser().parseFromString(o, "text/xml")
                } catch {
                }
                return g = c && c.getElementsByTagName("parsererror")[0], (!c || g) && s.error("Invalid XML: " + (g ? s.map(g.childNodes, function (b) {
                    return b.textContent
                }).join(`
`) : o)), c
            };
            var Bf = /^(?:focusinfocus|focusoutblur)$/, Hf = function (o) {
                o.stopPropagation()
            };
            s.extend(s.event, {
                trigger: function (o, c, g, b) {
                    var N, I, j, Y, U, ee, ve, be, ue = [g || P], Se = T.call(o, "type") ? o.type : o,
                        Ke = T.call(o, "namespace") ? o.namespace.split(".") : [];
                    if (I = be = j = g = g || P, !(g.nodeType === 3 || g.nodeType === 8) && !Bf.test(Se + s.event.triggered) && (Se.indexOf(".") > -1 && (Ke = Se.split("."), Se = Ke.shift(), Ke.sort()), U = Se.indexOf(":") < 0 && "on" + Se, o = o[s.expando] ? o : new s.Event(Se, typeof o == "object" && o), o.isTrigger = b ? 2 : 3, o.namespace = Ke.join("."), o.rnamespace = o.namespace ? new RegExp("(^|\\.)" + Ke.join("\\.(?:.*\\.|)") + "(\\.|$)") : null, o.result = void 0, o.target || (o.target = g), c = c == null ? [o] : s.makeArray(c, [o]), ve = s.event.special[Se] || {}, !(!b && ve.trigger && ve.trigger.apply(g, c) === !1))) {
                        if (!b && !ve.noBubble && !k(g)) {
                            for (Y = ve.delegateType || Se, Bf.test(Y + Se) || (I = I.parentNode); I; I = I.parentNode) ue.push(I), j = I;
                            j === (g.ownerDocument || P) && ue.push(j.defaultView || j.parentWindow || e)
                        }
                        for (N = 0; (I = ue[N++]) && !o.isPropagationStopped();) be = I, o.type = N > 1 ? Y : ve.bindType || Se, ee = (re.get(I, "events") || Object.create(null))[o.type] && re.get(I, "handle"), ee && ee.apply(I, c), ee = U && I[U], ee && ee.apply && fe(I) && (o.result = ee.apply(I, c), o.result === !1 && o.preventDefault());
                        return o.type = Se, !b && !o.isDefaultPrevented() && (!ve._default || ve._default.apply(ue.pop(), c) === !1) && fe(g) && U && v(g[Se]) && !k(g) && (j = g[U], j && (g[U] = null), s.event.triggered = Se, o.isPropagationStopped() && be.addEventListener(Se, Hf), g[Se](), o.isPropagationStopped() && be.removeEventListener(Se, Hf), s.event.triggered = void 0, j && (g[U] = j)), o.result
                    }
                }, simulate: function (o, c, g) {
                    var b = s.extend(new s.Event, g, {type: o, isSimulated: !0});
                    s.event.trigger(b, null, c)
                }
            }), s.fn.extend({
                trigger: function (o, c) {
                    return this.each(function () {
                        s.event.trigger(o, c, this)
                    })
                }, triggerHandler: function (o, c) {
                    var g = this[0];
                    if (g) return s.event.trigger(o, c, g, !0)
                }
            });
            var Rv = /\[\]$/, Vf = /\r?\n/g, Mv = /^(?:submit|button|image|reset|file)$/i,
                Lv = /^(?:input|select|textarea|keygen)/i;

            function ul(o, c, g, b) {
                var N;
                if (Array.isArray(c)) s.each(c, function (I, j) {
                    g || Rv.test(o) ? b(o, j) : ul(o + "[" + (typeof j == "object" && j != null ? I : "") + "]", j, g, b)
                }); else if (!g && d(c) === "object") for (N in c) ul(o + "[" + N + "]", c[N], g, b); else b(o, c)
            }

            s.param = function (o, c) {
                var g, b = [], N = function (I, j) {
                    var Y = v(j) ? j() : j;
                    b[b.length] = encodeURIComponent(I) + "=" + encodeURIComponent(Y ?? "")
                };
                if (o == null) return "";
                if (Array.isArray(o) || o.jquery && !s.isPlainObject(o)) s.each(o, function () {
                    N(this.name, this.value)
                }); else for (g in o) ul(g, o[g], c, N);
                return b.join("&")
            }, s.fn.extend({
                serialize: function () {
                    return s.param(this.serializeArray())
                }, serializeArray: function () {
                    return this.map(function () {
                        var o = s.prop(this, "elements");
                        return o ? s.makeArray(o) : this
                    }).filter(function () {
                        var o = this.type;
                        return this.name && !s(this).is(":disabled") && Lv.test(this.nodeName) && !Mv.test(o) && (this.checked || !Dt.test(o))
                    }).map(function (o, c) {
                        var g = s(this).val();
                        return g == null ? null : Array.isArray(g) ? s.map(g, function (b) {
                            return {
                                name: c.name, value: b.replace(Vf, `\r
`)
                            }
                        }) : {
                            name: c.name, value: g.replace(Vf, `\r
`)
                        }
                    }).get()
                }
            });
            var Nv = /%20/g, Iv = /#.*$/, jv = /([?&])_=[^&]*/, Fv = /^(.*?):[ \t]*([^\r\n]*)$/mg,
                Bv = /^(?:about|app|app-storage|.+-extension|file|res|widget):$/, Hv = /^(?:GET|HEAD)$/, Vv = /^\/\//,
                zf = {}, ll = {}, qf = "*/".concat("*"), cl = P.createElement("a");
            cl.href = fa.href;

            function Uf(o) {
                return function (c, g) {
                    typeof c != "string" && (g = c, c = "*");
                    var b, N = 0, I = c.toLowerCase().match(we) || [];
                    if (v(g)) for (; b = I[N++];) b[0] === "+" ? (b = b.slice(1) || "*", (o[b] = o[b] || []).unshift(g)) : (o[b] = o[b] || []).push(g)
                }
            }

            function $f(o, c, g, b) {
                var N = {}, I = o === ll;

                function j(Y) {
                    var U;
                    return N[Y] = !0, s.each(o[Y] || [], function (ee, ve) {
                        var be = ve(c, g, b);
                        if (typeof be == "string" && !I && !N[be]) return c.dataTypes.unshift(be), j(be), !1;
                        if (I) return !(U = be)
                    }), U
                }

                return j(c.dataTypes[0]) || !N["*"] && j("*")
            }

            function fl(o, c) {
                var g, b, N = s.ajaxSettings.flatOptions || {};
                for (g in c) c[g] !== void 0 && ((N[g] ? o : b || (b = {}))[g] = c[g]);
                return b && s.extend(!0, o, b), o
            }

            function zv(o, c, g) {
                for (var b, N, I, j, Y = o.contents, U = o.dataTypes; U[0] === "*";) U.shift(), b === void 0 && (b = o.mimeType || c.getResponseHeader("Content-Type"));
                if (b) {
                    for (N in Y) if (Y[N] && Y[N].test(b)) {
                        U.unshift(N);
                        break
                    }
                }
                if (U[0] in g) I = U[0]; else {
                    for (N in g) {
                        if (!U[0] || o.converters[N + " " + U[0]]) {
                            I = N;
                            break
                        }
                        j || (j = N)
                    }
                    I = I || j
                }
                if (I) return I !== U[0] && U.unshift(I), g[I]
            }

            function qv(o, c, g, b) {
                var N, I, j, Y, U, ee = {}, ve = o.dataTypes.slice();
                if (ve[1]) for (j in o.converters) ee[j.toLowerCase()] = o.converters[j];
                for (I = ve.shift(); I;) if (o.responseFields[I] && (g[o.responseFields[I]] = c), !U && b && o.dataFilter && (c = o.dataFilter(c, o.dataType)), U = I, I = ve.shift(), I) {
                    if (I === "*") I = U; else if (U !== "*" && U !== I) {
                        if (j = ee[U + " " + I] || ee["* " + I], !j) {
                            for (N in ee) if (Y = N.split(" "), Y[1] === I && (j = ee[U + " " + Y[0]] || ee["* " + Y[0]], j)) {
                                j === !0 ? j = ee[N] : ee[N] !== !0 && (I = Y[0], ve.unshift(Y[1]));
                                break
                            }
                        }
                        if (j !== !0) if (j && o.throws) c = j(c); else try {
                            c = j(c)
                        } catch (be) {
                            return {state: "parsererror", error: j ? be : "No conversion from " + U + " to " + I}
                        }
                    }
                }
                return {state: "success", data: c}
            }

            s.extend({
                active: 0,
                lastModified: {},
                etag: {},
                ajaxSettings: {
                    url: fa.href,
                    type: "GET",
                    isLocal: Bv.test(fa.protocol),
                    global: !0,
                    processData: !0,
                    async: !0,
                    contentType: "application/x-www-form-urlencoded; charset=UTF-8",
                    accepts: {
                        "*": qf,
                        text: "text/plain",
                        html: "text/html",
                        xml: "application/xml, text/xml",
                        json: "application/json, text/javascript"
                    },
                    contents: {xml: /\bxml\b/, html: /\bhtml/, json: /\bjson\b/},
                    responseFields: {xml: "responseXML", text: "responseText", json: "responseJSON"},
                    converters: {"* text": String, "text html": !0, "text json": JSON.parse, "text xml": s.parseXML},
                    flatOptions: {url: !0, context: !0}
                },
                ajaxSetup: function (o, c) {
                    return c ? fl(fl(o, s.ajaxSettings), c) : fl(s.ajaxSettings, o)
                },
                ajaxPrefilter: Uf(zf),
                ajaxTransport: Uf(ll),
                ajax: function (o, c) {
                    typeof o == "object" && (c = o, o = void 0), c = c || {};
                    var g, b, N, I, j, Y, U, ee, ve, be, ue = s.ajaxSetup({}, c), Se = ue.context || ue,
                        Ke = ue.context && (Se.nodeType || Se.jquery) ? s(Se) : s.event, mt = s.Deferred(),
                        nt = s.Callbacks("once memory"), lr = ue.statusCode || {}, tr = {}, Dn = {}, Rn = "canceled",
                        pt = {
                            readyState: 0, getResponseHeader: function (yt) {
                                var zt;
                                if (U) {
                                    if (!I) for (I = {}; zt = Fv.exec(N);) I[zt[1].toLowerCase() + " "] = (I[zt[1].toLowerCase() + " "] || []).concat(zt[2]);
                                    zt = I[yt.toLowerCase() + " "]
                                }
                                return zt == null ? null : zt.join(", ")
                            }, getAllResponseHeaders: function () {
                                return U ? N : null
                            }, setRequestHeader: function (yt, zt) {
                                return U == null && (yt = Dn[yt.toLowerCase()] = Dn[yt.toLowerCase()] || yt, tr[yt] = zt), this
                            }, overrideMimeType: function (yt) {
                                return U == null && (ue.mimeType = yt), this
                            }, statusCode: function (yt) {
                                var zt;
                                if (yt) if (U) pt.always(yt[pt.status]); else for (zt in yt) lr[zt] = [lr[zt], yt[zt]];
                                return this
                            }, abort: function (yt) {
                                var zt = yt || Rn;
                                return g && g.abort(zt), zi(0, zt), this
                            }
                        };
                    if (mt.promise(pt), ue.url = ((o || ue.url || fa.href) + "").replace(Vv, fa.protocol + "//"), ue.type = c.method || c.type || ue.method || ue.type, ue.dataTypes = (ue.dataType || "*").toLowerCase().match(we) || [""], ue.crossDomain == null) {
                        Y = P.createElement("a");
                        try {
                            Y.href = ue.url, Y.href = Y.href, ue.crossDomain = cl.protocol + "//" + cl.host != Y.protocol + "//" + Y.host
                        } catch {
                            ue.crossDomain = !0
                        }
                    }
                    if (ue.data && ue.processData && typeof ue.data != "string" && (ue.data = s.param(ue.data, ue.traditional)), $f(zf, ue, c, pt), U) return pt;
                    ee = s.event && ue.global, ee && s.active++ === 0 && s.event.trigger("ajaxStart"), ue.type = ue.type.toUpperCase(), ue.hasContent = !Hv.test(ue.type), b = ue.url.replace(Iv, ""), ue.hasContent ? ue.data && ue.processData && (ue.contentType || "").indexOf("application/x-www-form-urlencoded") === 0 && (ue.data = ue.data.replace(Nv, "+")) : (be = ue.url.slice(b.length), ue.data && (ue.processData || typeof ue.data == "string") && (b += (sl.test(b) ? "&" : "?") + ue.data, delete ue.data), ue.cache === !1 && (b = b.replace(jv, "$1"), be = (sl.test(b) ? "&" : "?") + "_=" + Ff.guid++ + be), ue.url = b + be), ue.ifModified && (s.lastModified[b] && pt.setRequestHeader("If-Modified-Since", s.lastModified[b]), s.etag[b] && pt.setRequestHeader("If-None-Match", s.etag[b])), (ue.data && ue.hasContent && ue.contentType !== !1 || c.contentType) && pt.setRequestHeader("Content-Type", ue.contentType), pt.setRequestHeader("Accept", ue.dataTypes[0] && ue.accepts[ue.dataTypes[0]] ? ue.accepts[ue.dataTypes[0]] + (ue.dataTypes[0] !== "*" ? ", " + qf + "; q=0.01" : "") : ue.accepts["*"]);
                    for (ve in ue.headers) pt.setRequestHeader(ve, ue.headers[ve]);
                    if (ue.beforeSend && (ue.beforeSend.call(Se, pt, ue) === !1 || U)) return pt.abort();
                    if (Rn = "abort", nt.add(ue.complete), pt.done(ue.success), pt.fail(ue.error), g = $f(ll, ue, c, pt), !g) zi(-1, "No Transport"); else {
                        if (pt.readyState = 1, ee && Ke.trigger("ajaxSend", [pt, ue]), U) return pt;
                        ue.async && ue.timeout > 0 && (j = e.setTimeout(function () {
                            pt.abort("timeout")
                        }, ue.timeout));
                        try {
                            U = !1, g.send(tr, zi)
                        } catch (yt) {
                            if (U) throw yt;
                            zi(-1, yt)
                        }
                    }

                    function zi(yt, zt, pa, pl) {
                        var Mn, ha, Ln, pi, hi, an = zt;
                        U || (U = !0, j && e.clearTimeout(j), g = void 0, N = pl || "", pt.readyState = yt > 0 ? 4 : 0, Mn = yt >= 200 && yt < 300 || yt === 304, pa && (pi = zv(ue, pt, pa)), !Mn && s.inArray("script", ue.dataTypes) > -1 && s.inArray("json", ue.dataTypes) < 0 && (ue.converters["text script"] = function () {
                        }), pi = qv(ue, pi, pt, Mn), Mn ? (ue.ifModified && (hi = pt.getResponseHeader("Last-Modified"), hi && (s.lastModified[b] = hi), hi = pt.getResponseHeader("etag"), hi && (s.etag[b] = hi)), yt === 204 || ue.type === "HEAD" ? an = "nocontent" : yt === 304 ? an = "notmodified" : (an = pi.state, ha = pi.data, Ln = pi.error, Mn = !Ln)) : (Ln = an, (yt || !an) && (an = "error", yt < 0 && (yt = 0))), pt.status = yt, pt.statusText = (zt || an) + "", Mn ? mt.resolveWith(Se, [ha, an, pt]) : mt.rejectWith(Se, [pt, an, Ln]), pt.statusCode(lr), lr = void 0, ee && Ke.trigger(Mn ? "ajaxSuccess" : "ajaxError", [pt, ue, Mn ? ha : Ln]), nt.fireWith(Se, [pt, an]), ee && (Ke.trigger("ajaxComplete", [pt, ue]), --s.active || s.event.trigger("ajaxStop")))
                    }

                    return pt
                },
                getJSON: function (o, c, g) {
                    return s.get(o, c, g, "json")
                },
                getScript: function (o, c) {
                    return s.get(o, void 0, c, "script")
                }
            }), s.each(["get", "post"], function (o, c) {
                s[c] = function (g, b, N, I) {
                    return v(b) && (I = I || N, N = b, b = void 0), s.ajax(s.extend({
                        url: g,
                        type: c,
                        dataType: I,
                        data: b,
                        success: N
                    }, s.isPlainObject(g) && g))
                }
            }), s.ajaxPrefilter(function (o) {
                var c;
                for (c in o.headers) c.toLowerCase() === "content-type" && (o.contentType = o.headers[c] || "")
            }), s._evalUrl = function (o, c, g) {
                return s.ajax({
                    url: o,
                    type: "GET",
                    dataType: "script",
                    cache: !0,
                    async: !1,
                    global: !1,
                    converters: {
                        "text script": function () {
                        }
                    },
                    dataFilter: function (b) {
                        s.globalEval(b, c, g)
                    }
                })
            }, s.fn.extend({
                wrapAll: function (o) {
                    var c;
                    return this[0] && (v(o) && (o = o.call(this[0])), c = s(o, this[0].ownerDocument).eq(0).clone(!0), this[0].parentNode && c.insertBefore(this[0]), c.map(function () {
                        for (var g = this; g.firstElementChild;) g = g.firstElementChild;
                        return g
                    }).append(this)), this
                }, wrapInner: function (o) {
                    return v(o) ? this.each(function (c) {
                        s(this).wrapInner(o.call(this, c))
                    }) : this.each(function () {
                        var c = s(this), g = c.contents();
                        g.length ? g.wrapAll(o) : c.append(o)
                    })
                }, wrap: function (o) {
                    var c = v(o);
                    return this.each(function (g) {
                        s(this).wrapAll(c ? o.call(this, g) : o)
                    })
                }, unwrap: function (o) {
                    return this.parent(o).not("body").each(function () {
                        s(this).replaceWith(this.childNodes)
                    }), this
                }
            }), s.expr.pseudos.hidden = function (o) {
                return !s.expr.pseudos.visible(o)
            }, s.expr.pseudos.visible = function (o) {
                return !!(o.offsetWidth || o.offsetHeight || o.getClientRects().length)
            }, s.ajaxSettings.xhr = function () {
                try {
                    return new e.XMLHttpRequest
                } catch {
                }
            };
            var Uv = {0: 200, 1223: 204}, da = s.ajaxSettings.xhr();
            x.cors = !!da && "withCredentials" in da, x.ajax = da = !!da, s.ajaxTransport(function (o) {
                var c, g;
                if (x.cors || da && !o.crossDomain) return {
                    send: function (b, N) {
                        var I, j = o.xhr();
                        if (j.open(o.type, o.url, o.async, o.username, o.password), o.xhrFields) for (I in o.xhrFields) j[I] = o.xhrFields[I];
                        o.mimeType && j.overrideMimeType && j.overrideMimeType(o.mimeType), !o.crossDomain && !b["X-Requested-With"] && (b["X-Requested-With"] = "XMLHttpRequest");
                        for (I in b) j.setRequestHeader(I, b[I]);
                        c = function (Y) {
                            return function () {
                                c && (c = g = j.onload = j.onerror = j.onabort = j.ontimeout = j.onreadystatechange = null, Y === "abort" ? j.abort() : Y === "error" ? typeof j.status != "number" ? N(0, "error") : N(j.status, j.statusText) : N(Uv[j.status] || j.status, j.statusText, (j.responseType || "text") !== "text" || typeof j.responseText != "string" ? {binary: j.response} : {text: j.responseText}, j.getAllResponseHeaders()))
                            }
                        }, j.onload = c(), g = j.onerror = j.ontimeout = c("error"), j.onabort !== void 0 ? j.onabort = g : j.onreadystatechange = function () {
                            j.readyState === 4 && e.setTimeout(function () {
                                c && g()
                            })
                        }, c = c("abort");
                        try {
                            j.send(o.hasContent && o.data || null)
                        } catch (Y) {
                            if (c) throw Y
                        }
                    }, abort: function () {
                        c && c()
                    }
                }
            }), s.ajaxPrefilter(function (o) {
                o.crossDomain && (o.contents.script = !1)
            }), s.ajaxSetup({
                accepts: {script: "text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"},
                contents: {script: /\b(?:java|ecma)script\b/},
                converters: {
                    "text script": function (o) {
                        return s.globalEval(o), o
                    }
                }
            }), s.ajaxPrefilter("script", function (o) {
                o.cache === void 0 && (o.cache = !1), o.crossDomain && (o.type = "GET")
            }), s.ajaxTransport("script", function (o) {
                if (o.crossDomain || o.scriptAttrs) {
                    var c, g;
                    return {
                        send: function (b, N) {
                            c = s("<script>").attr(o.scriptAttrs || {}).prop({
                                charset: o.scriptCharset,
                                src: o.url
                            }).on("load error", g = function (I) {
                                c.remove(), g = null, I && N(I.type === "error" ? 404 : 200, I.type)
                            }), P.head.appendChild(c[0])
                        }, abort: function () {
                            g && g()
                        }
                    }
                }
            });
            var Wf = [], dl = /(=)\?(?=&|$)|\?\?/;
            s.ajaxSetup({
                jsonp: "callback", jsonpCallback: function () {
                    var o = Wf.pop() || s.expando + "_" + Ff.guid++;
                    return this[o] = !0, o
                }
            }), s.ajaxPrefilter("json jsonp", function (o, c, g) {
                var b, N, I,
                    j = o.jsonp !== !1 && (dl.test(o.url) ? "url" : typeof o.data == "string" && (o.contentType || "").indexOf("application/x-www-form-urlencoded") === 0 && dl.test(o.data) && "data");
                if (j || o.dataTypes[0] === "jsonp") return b = o.jsonpCallback = v(o.jsonpCallback) ? o.jsonpCallback() : o.jsonpCallback, j ? o[j] = o[j].replace(dl, "$1" + b) : o.jsonp !== !1 && (o.url += (sl.test(o.url) ? "&" : "?") + o.jsonp + "=" + b), o.converters["script json"] = function () {
                    return I || s.error(b + " was not called"), I[0]
                }, o.dataTypes[0] = "json", N = e[b], e[b] = function () {
                    I = arguments
                }, g.always(function () {
                    N === void 0 ? s(e).removeProp(b) : e[b] = N, o[b] && (o.jsonpCallback = c.jsonpCallback, Wf.push(b)), I && v(N) && N(I[0]), I = N = void 0
                }), "script"
            }), x.createHTMLDocument = (function () {
                var o = P.implementation.createHTMLDocument("").body;
                return o.innerHTML = "<form></form><form></form>", o.childNodes.length === 2
            })(), s.parseHTML = function (o, c, g) {
                if (typeof o != "string") return [];
                typeof c == "boolean" && (g = c, c = !1);
                var b, N, I;
                return c || (x.createHTMLDocument ? (c = P.implementation.createHTMLDocument(""), b = c.createElement("base"), b.href = P.location.href, c.head.appendChild(b)) : c = P), N = X.exec(o), I = !g && [], N ? [c.createElement(N[1])] : (N = Be([o], c, I), I && I.length && s(I).remove(), s.merge([], N.childNodes))
            }, s.fn.load = function (o, c, g) {
                var b, N, I, j = this, Y = o.indexOf(" ");
                return Y > -1 && (b = Hi(o.slice(Y)), o = o.slice(0, Y)), v(c) ? (g = c, c = void 0) : c && typeof c == "object" && (N = "POST"), j.length > 0 && s.ajax({
                    url: o,
                    type: N || "GET",
                    dataType: "html",
                    data: c
                }).done(function (U) {
                    I = arguments, j.html(b ? s("<div>").append(s.parseHTML(U)).find(b) : U)
                }).always(g && function (U, ee) {
                    j.each(function () {
                        g.apply(this, I || [U.responseText, ee, U])
                    })
                }), this
            }, s.expr.pseudos.animated = function (o) {
                return s.grep(s.timers, function (c) {
                    return o === c.elem
                }).length
            }, s.offset = {
                setOffset: function (o, c, g) {
                    var b, N, I, j, Y, U, ee, ve = s.css(o, "position"), be = s(o), ue = {};
                    ve === "static" && (o.style.position = "relative"), Y = be.offset(), I = s.css(o, "top"), U = s.css(o, "left"), ee = (ve === "absolute" || ve === "fixed") && (I + U).indexOf("auto") > -1, ee ? (b = be.position(), j = b.top, N = b.left) : (j = parseFloat(I) || 0, N = parseFloat(U) || 0), v(c) && (c = c.call(o, g, s.extend({}, Y))), c.top != null && (ue.top = c.top - Y.top + j), c.left != null && (ue.left = c.left - Y.left + N), "using" in c ? c.using.call(o, ue) : be.css(ue)
                }
            }, s.fn.extend({
                offset: function (o) {
                    if (arguments.length) return o === void 0 ? this : this.each(function (N) {
                        s.offset.setOffset(this, o, N)
                    });
                    var c, g, b = this[0];
                    if (b) return b.getClientRects().length ? (c = b.getBoundingClientRect(), g = b.ownerDocument.defaultView, {
                        top: c.top + g.pageYOffset,
                        left: c.left + g.pageXOffset
                    }) : {top: 0, left: 0}
                }, position: function () {
                    if (this[0]) {
                        var o, c, g, b = this[0], N = {top: 0, left: 0};
                        if (s.css(b, "position") === "fixed") c = b.getBoundingClientRect(); else {
                            for (c = this.offset(), g = b.ownerDocument, o = b.offsetParent || g.documentElement; o && (o === g.body || o === g.documentElement) && s.css(o, "position") === "static";) o = o.parentNode;
                            o && o !== b && o.nodeType === 1 && (N = s(o).offset(), N.top += s.css(o, "borderTopWidth", !0), N.left += s.css(o, "borderLeftWidth", !0))
                        }
                        return {
                            top: c.top - N.top - s.css(b, "marginTop", !0),
                            left: c.left - N.left - s.css(b, "marginLeft", !0)
                        }
                    }
                }, offsetParent: function () {
                    return this.map(function () {
                        for (var o = this.offsetParent; o && s.css(o, "position") === "static";) o = o.offsetParent;
                        return o || pe
                    })
                }
            }), s.each({scrollLeft: "pageXOffset", scrollTop: "pageYOffset"}, function (o, c) {
                var g = c === "pageYOffset";
                s.fn[o] = function (b) {
                    return $e(this, function (N, I, j) {
                        var Y;
                        if (k(N) ? Y = N : N.nodeType === 9 && (Y = N.defaultView), j === void 0) return Y ? Y[c] : N[I];
                        Y ? Y.scrollTo(g ? Y.pageXOffset : j, g ? j : Y.pageYOffset) : N[I] = j
                    }, o, b, arguments.length)
                }
            }), s.each(["top", "left"], function (o, c) {
                s.cssHooks[c] = er(x.pixelPosition, function (g, b) {
                    if (b) return b = Pn(g, c), Ar.test(b) ? s(g).position()[c] + "px" : b
                })
            }), s.each({Height: "height", Width: "width"}, function (o, c) {
                s.each({padding: "inner" + o, content: c, "": "outer" + o}, function (g, b) {
                    s.fn[b] = function (N, I) {
                        var j = arguments.length && (g || typeof N != "boolean"),
                            Y = g || (N === !0 || I === !0 ? "margin" : "border");
                        return $e(this, function (U, ee, ve) {
                            var be;
                            return k(U) ? b.indexOf("outer") === 0 ? U["inner" + o] : U.document.documentElement["client" + o] : U.nodeType === 9 ? (be = U.documentElement, Math.max(U.body["scroll" + o], be["scroll" + o], U.body["offset" + o], be["offset" + o], be["client" + o])) : ve === void 0 ? s.css(U, ee, Y) : s.style(U, ee, ve, Y)
                        }, c, j ? N : void 0, j)
                    }
                })
            }), s.each(["ajaxStart", "ajaxStop", "ajaxComplete", "ajaxError", "ajaxSuccess", "ajaxSend"], function (o, c) {
                s.fn[c] = function (g) {
                    return this.on(c, g)
                }
            }), s.fn.extend({
                bind: function (o, c, g) {
                    return this.on(o, null, c, g)
                }, unbind: function (o, c) {
                    return this.off(o, null, c)
                }, delegate: function (o, c, g, b) {
                    return this.on(c, o, g, b)
                }, undelegate: function (o, c, g) {
                    return arguments.length === 1 ? this.off(o, "**") : this.off(c, o || "**", g)
                }, hover: function (o, c) {
                    return this.on("mouseenter", o).on("mouseleave", c || o)
                }
            }), s.each("blur focus focusin focusout resize scroll click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup contextmenu".split(" "), function (o, c) {
                s.fn[c] = function (g, b) {
                    return arguments.length > 0 ? this.on(c, null, g, b) : this.trigger(c)
                }
            });
            var $v = /^[\s\uFEFF\xA0]+|([^\s\uFEFF\xA0])[\s\uFEFF\xA0]+$/g;
            s.proxy = function (o, c) {
                var g, b, N;
                if (typeof c == "string" && (g = o[c], c = o, o = g), !!v(o)) return b = a.call(arguments, 2), N = function () {
                    return o.apply(c || this, b.concat(a.call(arguments)))
                }, N.guid = o.guid = o.guid || s.guid++, N
            }, s.holdReady = function (o) {
                o ? s.readyWait++ : s.ready(!0)
            }, s.isArray = Array.isArray, s.parseJSON = JSON.parse, s.nodeName = _, s.isFunction = v, s.isWindow = k, s.camelCase = ie, s.type = d, s.now = Date.now, s.isNumeric = function (o) {
                var c = s.type(o);
                return (c === "number" || c === "string") && !isNaN(o - parseFloat(o))
            }, s.trim = function (o) {
                return o == null ? "" : (o + "").replace($v, "$1")
            };
            var Wv = e.jQuery, Gv = e.$;
            return s.noConflict = function (o) {
                return e.$ === s && (e.$ = Gv), o && e.jQuery === s && (e.jQuery = Wv), s
            }, typeof t > "u" && (e.jQuery = e.$ = s), s
        })
    })(ru)), ru.exports
}

var D0 = P0();
const Yr = nh(D0);

function ei(n) {
    if (n === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return n
}

function ih(n, e) {
    n.prototype = Object.create(e.prototype), n.prototype.constructor = n, n.__proto__ = e
}/*!
 * GSAP 3.13.0
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var en = {autoSleep: 120, force3D: "auto", nullTargetWarn: 1, units: {lineHeight: ""}},
    Wo = {duration: .5, overwrite: !1, delay: 0}, Bc, fr, Mt, dn = 1e8, Et = 1 / dn, Zl = Math.PI * 2, R0 = Zl / 4,
    M0 = 0, oh = Math.sqrt, L0 = Math.cos, N0 = Math.sin, ur = function (e) {
        return typeof e == "string"
    }, qt = function (e) {
        return typeof e == "function"
    }, li = function (e) {
        return typeof e == "number"
    }, Hc = function (e) {
        return typeof e > "u"
    }, $n = function (e) {
        return typeof e == "object"
    }, Ir = function (e) {
        return e !== !1
    }, Vc = function () {
        return typeof window < "u"
    }, Is = function (e) {
        return qt(e) || ur(e)
    }, ah = typeof ArrayBuffer == "function" && ArrayBuffer.isView || function () {
    }, br = Array.isArray, ec = /(?:-?\.?\d|\.)+/gi, sh = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,
    Mo = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g, Sl = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi, uh = /[+-]=-?[.\d]+/,
    lh = /[^,'"\[\]\s]+/gi, I0 = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i, Nt, jn, tc, zc, tn = {}, _u = {}, ch,
    fh = function (e) {
        return (_u = Go(e, tn)) && zr
    }, qc = function (e, t) {
        return console.warn("Invalid property", e, "set to", t, "Missing plugin? gsap.registerPlugin()")
    }, Wa = function (e, t) {
        return !t && console.warn(e)
    }, dh = function (e, t) {
        return e && (tn[e] = t) && _u && (_u[e] = t) || tn
    }, Ga = function () {
        return 0
    }, j0 = {suppressEvents: !0, isStart: !0, kill: !1}, nu = {suppressEvents: !0, kill: !1}, F0 = {suppressEvents: !0},
    Uc = {}, ki = [], rc = {}, ph, Xr = {}, kl = {}, pd = 30, iu = [], $c = "", Wc = function (e) {
        var t = e[0], r, i;
        if ($n(t) || qt(t) || (e = [e]), !(r = (t._gsap || {}).harness)) {
            for (i = iu.length; i-- && !iu[i].targetTest(t);) ;
            r = iu[i]
        }
        for (i = e.length; i--;) e[i] && (e[i]._gsap || (e[i]._gsap = new jh(e[i], r))) || e.splice(i, 1);
        return e
    }, to = function (e) {
        return e._gsap || Wc(pn(e))[0]._gsap
    }, hh = function (e, t, r) {
        return (r = e[t]) && qt(r) ? e[t]() : Hc(r) && e.getAttribute && e.getAttribute(t) || r
    }, jr = function (e, t) {
        return (e = e.split(",")).forEach(t) || e
    }, $t = function (e) {
        return Math.round(e * 1e5) / 1e5 || 0
    }, Jt = function (e) {
        return Math.round(e * 1e7) / 1e7 || 0
    }, jo = function (e, t) {
        var r = t.charAt(0), i = parseFloat(t.substr(2));
        return e = parseFloat(e), r === "+" ? e + i : r === "-" ? e - i : r === "*" ? e * i : e / i
    }, B0 = function (e, t) {
        for (var r = t.length, i = 0; e.indexOf(t[i]) < 0 && ++i < r;) ;
        return i < r
    }, bu = function () {
        var e = ki.length, t = ki.slice(0), r, i;
        for (rc = {}, ki.length = 0, r = 0; r < e; r++) i = t[r], i && i._lazy && (i.render(i._lazy[0], i._lazy[1], !0)._lazy = 0)
    }, Gc = function (e) {
        return !!(e._initted || e._startAt || e.add)
    }, gh = function (e, t, r, i) {
        ki.length && !fr && bu(), e.render(t, r, !!(fr && t < 0 && Gc(e))), ki.length && !fr && bu()
    }, vh = function (e) {
        var t = parseFloat(e);
        return (t || t === 0) && (e + "").match(lh).length < 2 ? t : ur(e) ? e.trim() : e
    }, mh = function (e) {
        return e
    }, rn = function (e, t) {
        for (var r in t) r in e || (e[r] = t[r]);
        return e
    }, H0 = function (e) {
        return function (t, r) {
            for (var i in r) i in t || i === "duration" && e || i === "ease" || (t[i] = r[i])
        }
    }, Go = function (e, t) {
        for (var r in t) e[r] = t[r];
        return e
    }, hd = function n(e, t) {
        for (var r in t) r !== "__proto__" && r !== "constructor" && r !== "prototype" && (e[r] = $n(t[r]) ? n(e[r] || (e[r] = {}), t[r]) : t[r]);
        return e
    }, wu = function (e, t) {
        var r = {}, i;
        for (i in e) i in t || (r[i] = e[i]);
        return r
    }, Ca = function (e) {
        var t = e.parent || Nt, r = e.keyframes ? H0(br(e.keyframes)) : rn;
        if (Ir(e.inherit)) for (; t;) r(e, t.vars.defaults), t = t.parent || t._dp;
        return e
    }, V0 = function (e, t) {
        for (var r = e.length, i = r === t.length; i && r-- && e[r] === t[r];) ;
        return r < 0
    }, yh = function (e, t, r, i, a) {
        var u = e[i], l;
        if (a) for (l = t[a]; u && u[a] > l;) u = u._prev;
        return u ? (t._next = u._next, u._next = t) : (t._next = e[r], e[r] = t), t._next ? t._next._prev = t : e[i] = t, t._prev = u, t.parent = t._dp = e, t
    }, qu = function (e, t, r, i) {
        r === void 0 && (r = "_first"), i === void 0 && (i = "_last");
        var a = t._prev, u = t._next;
        a ? a._next = u : e[r] === t && (e[r] = u), u ? u._prev = a : e[i] === t && (e[i] = a), t._next = t._prev = t.parent = null
    }, Ci = function (e, t) {
        e.parent && (!t || e.parent.autoRemoveChildren) && e.parent.remove && e.parent.remove(e), e._act = 0
    }, ro = function (e, t) {
        if (e && (!t || t._end > e._dur || t._start < 0)) for (var r = e; r;) r._dirty = 1, r = r.parent;
        return e
    }, z0 = function (e) {
        for (var t = e.parent; t && t.parent;) t._dirty = 1, t.totalDuration(), t = t.parent;
        return e
    }, nc = function (e, t, r, i) {
        return e._startAt && (fr ? e._startAt.revert(nu) : e.vars.immediateRender && !e.vars.autoRevert || e._startAt.render(t, !0, i))
    }, q0 = function n(e) {
        return !e || e._ts && n(e.parent)
    }, gd = function (e) {
        return e._repeat ? Yo(e._tTime, e = e.duration() + e._rDelay) * e : 0
    }, Yo = function (e, t) {
        var r = Math.floor(e = Jt(e / t));
        return e && r === e ? r - 1 : r
    }, xu = function (e, t) {
        return (e - t._start) * t._ts + (t._ts >= 0 ? 0 : t._dirty ? t.totalDuration() : t._tDur)
    }, Uu = function (e) {
        return e._end = Jt(e._start + (e._tDur / Math.abs(e._ts || e._rts || Et) || 0))
    }, $u = function (e, t) {
        var r = e._dp;
        return r && r.smoothChildTiming && e._ts && (e._start = Jt(r._time - (e._ts > 0 ? t / e._ts : ((e._dirty ? e.totalDuration() : e._tDur) - t) / -e._ts)), Uu(e), r._dirty || ro(r, e)), e
    }, _h = function (e, t) {
        var r;
        if ((t._time || !t._dur && t._initted || t._start < e._time && (t._dur || !t.add)) && (r = xu(e.rawTime(), t), (!t._dur || gs(0, t.totalDuration(), r) - t._tTime > Et) && t.render(r, !0)), ro(e, t)._dp && e._initted && e._time >= e._dur && e._ts) {
            if (e._dur < e.duration()) for (r = e; r._dp;) r.rawTime() >= 0 && r.totalTime(r._tTime), r = r._dp;
            e._zTime = -Et
        }
    }, Hn = function (e, t, r, i) {
        return t.parent && Ci(t), t._start = Jt((li(r) ? r : r || e !== Nt ? un(e, r, t) : e._time) + t._delay), t._end = Jt(t._start + (t.totalDuration() / Math.abs(t.timeScale()) || 0)), yh(e, t, "_first", "_last", e._sort ? "_start" : 0), ic(t) || (e._recent = t), i || _h(e, t), e._ts < 0 && $u(e, e._tTime), e
    }, bh = function (e, t) {
        return (tn.ScrollTrigger || qc("scrollTrigger", t)) && tn.ScrollTrigger.create(t, e)
    }, wh = function (e, t, r, i, a) {
        if (Xc(e, t, a), !e._initted) return 1;
        if (!r && e._pt && !fr && (e._dur && e.vars.lazy !== !1 || !e._dur && e.vars.lazy) && ph !== Jr.frame) return ki.push(e), e._lazy = [a, i], 1
    }, U0 = function n(e) {
        var t = e.parent;
        return t && t._ts && t._initted && !t._lock && (t.rawTime() < 0 || n(t))
    }, ic = function (e) {
        var t = e.data;
        return t === "isFromStart" || t === "isStart"
    }, $0 = function (e, t, r, i) {
        var a = e.ratio,
            u = t < 0 || !t && (!e._start && U0(e) && !(!e._initted && ic(e)) || (e._ts < 0 || e._dp._ts < 0) && !ic(e)) ? 0 : 1,
            l = e._rDelay, f = 0, p, h, T;
        if (l && e._repeat && (f = gs(0, e._tDur, t), h = Yo(f, l), e._yoyo && h & 1 && (u = 1 - u), h !== Yo(e._tTime, l) && (a = 1 - u, e.vars.repeatRefresh && e._initted && e.invalidate())), u !== a || fr || i || e._zTime === Et || !t && e._zTime) {
            if (!e._initted && wh(e, t, i, r, f)) return;
            for (T = e._zTime, e._zTime = t || (r ? Et : 0), r || (r = t && !T), e.ratio = u, e._from && (u = 1 - u), e._time = 0, e._tTime = f, p = e._pt; p;) p.r(u, p.d), p = p._next;
            t < 0 && nc(e, t, r, !0), e._onUpdate && !r && Zr(e, "onUpdate"), f && e._repeat && !r && e.parent && Zr(e, "onRepeat"), (t >= e._tDur || t < 0) && e.ratio === u && (u && Ci(e, 1), !r && !fr && (Zr(e, u ? "onComplete" : "onReverseComplete", !0), e._prom && e._prom()))
        } else e._zTime || (e._zTime = t)
    }, W0 = function (e, t, r) {
        var i;
        if (r > t) for (i = e._first; i && i._start <= r;) {
            if (i.data === "isPause" && i._start > t) return i;
            i = i._next
        } else for (i = e._last; i && i._start >= r;) {
            if (i.data === "isPause" && i._start < t) return i;
            i = i._prev
        }
    }, Xo = function (e, t, r, i) {
        var a = e._repeat, u = Jt(t) || 0, l = e._tTime / e._tDur;
        return l && !i && (e._time *= u / e._dur), e._dur = u, e._tDur = a ? a < 0 ? 1e10 : Jt(u * (a + 1) + e._rDelay * a) : u, l > 0 && !i && $u(e, e._tTime = e._tDur * l), e.parent && Uu(e), r || ro(e.parent, e), e
    }, vd = function (e) {
        return e instanceof Or ? ro(e) : Xo(e, e._dur)
    }, G0 = {_start: 0, endTime: Ga, totalDuration: Ga}, un = function n(e, t, r) {
        var i = e.labels, a = e._recent || G0, u = e.duration() >= dn ? a.endTime(!1) : e._dur, l, f, p;
        return ur(t) && (isNaN(t) || t in i) ? (f = t.charAt(0), p = t.substr(-1) === "%", l = t.indexOf("="), f === "<" || f === ">" ? (l >= 0 && (t = t.replace(/=/, "")), (f === "<" ? a._start : a.endTime(a._repeat >= 0)) + (parseFloat(t.substr(1)) || 0) * (p ? (l < 0 ? a : r).totalDuration() / 100 : 1)) : l < 0 ? (t in i || (i[t] = u), i[t]) : (f = parseFloat(t.charAt(l - 1) + t.substr(l + 1)), p && r && (f = f / 100 * (br(r) ? r[0] : r).totalDuration()), l > 1 ? n(e, t.substr(0, l - 1), r) + f : u + f)) : t == null ? u : +t
    }, Aa = function (e, t, r) {
        var i = li(t[1]), a = (i ? 2 : 1) + (e < 2 ? 0 : 1), u = t[a], l, f;
        if (i && (u.duration = t[1]), u.parent = r, e) {
            for (l = u, f = r; f && !("immediateRender" in l);) l = f.vars.defaults || {}, f = Ir(f.vars.inherit) && f.parent;
            u.immediateRender = Ir(l.immediateRender), e < 2 ? u.runBackwards = 1 : u.startAt = t[a - 1]
        }
        return new Kt(t[0], u, t[a + 1])
    }, Li = function (e, t) {
        return e || e === 0 ? t(e) : t
    }, gs = function (e, t, r) {
        return r < e ? e : r > t ? t : r
    }, yr = function (e, t) {
        return !ur(e) || !(t = I0.exec(e)) ? "" : t[1]
    }, Y0 = function (e, t, r) {
        return Li(r, function (i) {
            return gs(e, t, i)
        })
    }, oc = [].slice, xh = function (e, t) {
        return e && $n(e) && "length" in e && (!t && !e.length || e.length - 1 in e && $n(e[0])) && !e.nodeType && e !== jn
    }, X0 = function (e, t, r) {
        return r === void 0 && (r = []), e.forEach(function (i) {
            var a;
            return ur(i) && !t || xh(i, 1) ? (a = r).push.apply(a, pn(i)) : r.push(i)
        }) || r
    }, pn = function (e, t, r) {
        return Mt && !t && Mt.selector ? Mt.selector(e) : ur(e) && !r && (tc || !Ko()) ? oc.call((t || zc).querySelectorAll(e), 0) : br(e) ? X0(e, r) : xh(e) ? oc.call(e, 0) : e ? [e] : []
    }, ac = function (e) {
        return e = pn(e)[0] || Wa("Invalid scope") || {}, function (t) {
            var r = e.current || e.nativeElement || e;
            return pn(t, r.querySelectorAll ? r : r === e ? Wa("Invalid scope") || zc.createElement("div") : e)
        }
    }, Sh = function (e) {
        return e.sort(function () {
            return .5 - Math.random()
        })
    }, kh = function (e) {
        if (qt(e)) return e;
        var t = $n(e) ? e : {each: e}, r = no(t.ease), i = t.from || 0, a = parseFloat(t.base) || 0, u = {},
            l = i > 0 && i < 1, f = isNaN(i) || l, p = t.axis, h = i, T = i;
        return ur(i) ? h = T = {
            center: .5,
            edges: .5,
            end: 1
        }[i] || 0 : !l && f && (h = i[0], T = i[1]), function (A, C, x) {
            var v = (x || t).length, k = u[v], P, E, M, d, O, m, s, S, _;
            if (!k) {
                if (_ = t.grid === "auto" ? 0 : (t.grid || [1, dn])[1], !_) {
                    for (s = -dn; s < (s = x[_++].getBoundingClientRect().left) && _ < v;) ;
                    _ < v && _--
                }
                for (k = u[v] = [], P = f ? Math.min(_, v) * h - .5 : i % _, E = _ === dn ? 0 : f ? v * T / _ - .5 : i / _ | 0, s = 0, S = dn, m = 0; m < v; m++) M = m % _ - P, d = E - (m / _ | 0), k[m] = O = p ? Math.abs(p === "y" ? d : M) : oh(M * M + d * d), O > s && (s = O), O < S && (S = O);
                i === "random" && Sh(k), k.max = s - S, k.min = S, k.v = v = (parseFloat(t.amount) || parseFloat(t.each) * (_ > v ? v - 1 : p ? p === "y" ? v / _ : _ : Math.max(_, v / _)) || 0) * (i === "edges" ? -1 : 1), k.b = v < 0 ? a - v : a, k.u = yr(t.amount || t.each) || 0, r = r && v < 0 ? Lh(r) : r
            }
            return v = (k[A] - k.min) / k.max || 0, Jt(k.b + (r ? r(v) : v) * k.v) + k.u
        }
    }, sc = function (e) {
        var t = Math.pow(10, ((e + "").split(".")[1] || "").length);
        return function (r) {
            var i = Jt(Math.round(parseFloat(r) / e) * e * t);
            return (i - i % 1) / t + (li(r) ? 0 : yr(r))
        }
    }, Th = function (e, t) {
        var r = br(e), i, a;
        return !r && $n(e) && (i = r = e.radius || dn, e.values ? (e = pn(e.values), (a = !li(e[0])) && (i *= i)) : e = sc(e.increment)), Li(t, r ? qt(e) ? function (u) {
            return a = e(u), Math.abs(a - u) <= i ? a : u
        } : function (u) {
            for (var l = parseFloat(a ? u.x : u), f = parseFloat(a ? u.y : 0), p = dn, h = 0, T = e.length, A, C; T--;) a ? (A = e[T].x - l, C = e[T].y - f, A = A * A + C * C) : A = Math.abs(e[T] - l), A < p && (p = A, h = T);
            return h = !i || p <= i ? e[h] : u, a || h === u || li(u) ? h : h + yr(u)
        } : sc(e))
    }, Eh = function (e, t, r, i) {
        return Li(br(e) ? !t : r === !0 ? !!(r = 0) : !i, function () {
            return br(e) ? e[~~(Math.random() * e.length)] : (r = r || 1e-5) && (i = r < 1 ? Math.pow(10, (r + "").length - 2) : 1) && Math.floor(Math.round((e - r / 2 + Math.random() * (t - e + r * .99)) / r) * r * i) / i
        })
    }, K0 = function () {
        for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++) t[r] = arguments[r];
        return function (i) {
            return t.reduce(function (a, u) {
                return u(a)
            }, i)
        }
    }, J0 = function (e, t) {
        return function (r) {
            return e(parseFloat(r)) + (t || yr(r))
        }
    }, Q0 = function (e, t, r) {
        return Ch(e, t, 0, 1, r)
    }, Oh = function (e, t, r) {
        return Li(r, function (i) {
            return e[~~t(i)]
        })
    }, Z0 = function n(e, t, r) {
        var i = t - e;
        return br(e) ? Oh(e, n(0, e.length), t) : Li(r, function (a) {
            return (i + (a - e) % i) % i + e
        })
    }, ey = function n(e, t, r) {
        var i = t - e, a = i * 2;
        return br(e) ? Oh(e, n(0, e.length - 1), t) : Li(r, function (u) {
            return u = (a + (u - e) % a) % a || 0, e + (u > i ? a - u : u)
        })
    }, Ya = function (e) {
        for (var t = 0, r = "", i, a, u, l; ~(i = e.indexOf("random(", t));) u = e.indexOf(")", i), l = e.charAt(i + 7) === "[", a = e.substr(i + 7, u - i - 7).match(l ? lh : ec), r += e.substr(t, i - t) + Eh(l ? a : +a[0], l ? 0 : +a[1], +a[2] || 1e-5), t = u + 1;
        return r + e.substr(t, e.length - t)
    }, Ch = function (e, t, r, i, a) {
        var u = t - e, l = i - r;
        return Li(a, function (f) {
            return r + ((f - e) / u * l || 0)
        })
    }, ty = function n(e, t, r, i) {
        var a = isNaN(e + t) ? 0 : function (C) {
            return (1 - C) * e + C * t
        };
        if (!a) {
            var u = ur(e), l = {}, f, p, h, T, A;
            if (r === !0 && (i = 1) && (r = null), u) e = {p: e}, t = {p: t}; else if (br(e) && !br(t)) {
                for (h = [], T = e.length, A = T - 2, p = 1; p < T; p++) h.push(n(e[p - 1], e[p]));
                T--, a = function (x) {
                    x *= T;
                    var v = Math.min(A, ~~x);
                    return h[v](x - v)
                }, r = t
            } else i || (e = Go(br(e) ? [] : {}, e));
            if (!h) {
                for (f in t) Yc.call(l, e, f, "get", t[f]);
                a = function (x) {
                    return Qc(x, l) || (u ? e.p : e)
                }
            }
        }
        return Li(r, a)
    }, md = function (e, t, r) {
        var i = e.labels, a = dn, u, l, f;
        for (u in i) l = i[u] - t, l < 0 == !!r && l && a > (l = Math.abs(l)) && (f = u, a = l);
        return f
    }, Zr = function (e, t, r) {
        var i = e.vars, a = i[t], u = Mt, l = e._ctx, f, p, h;
        if (a) return f = i[t + "Params"], p = i.callbackScope || e, r && ki.length && bu(), l && (Mt = l), h = f ? a.apply(p, f) : a.call(p), Mt = u, h
    }, wa = function (e) {
        return Ci(e), e.scrollTrigger && e.scrollTrigger.kill(!!fr), e.progress() < 1 && Zr(e, "onInterrupt"), e
    }, Lo, Ah = [], Ph = function (e) {
        if (e) if (e = !e.name && e.default || e, Vc() || e.headless) {
            var t = e.name, r = qt(e), i = t && !r && e.init ? function () {
                    this._props = []
                } : e, a = {init: Ga, render: Qc, add: Yc, kill: my, modifier: vy, rawVars: 0},
                u = {targetTest: 0, get: 0, getSetter: Jc, aliases: {}, register: 0};
            if (Ko(), e !== i) {
                if (Xr[t]) return;
                rn(i, rn(wu(e, a), u)), Go(i.prototype, Go(a, wu(e, u))), Xr[i.prop = t] = i, e.targetTest && (iu.push(i), Uc[t] = 1), t = (t === "css" ? "CSS" : t.charAt(0).toUpperCase() + t.substr(1)) + "Plugin"
            }
            dh(t, i), e.register && e.register(zr, i, Fr)
        } else Ah.push(e)
    }, Tt = 255, xa = {
        aqua: [0, Tt, Tt],
        lime: [0, Tt, 0],
        silver: [192, 192, 192],
        black: [0, 0, 0],
        maroon: [128, 0, 0],
        teal: [0, 128, 128],
        blue: [0, 0, Tt],
        navy: [0, 0, 128],
        white: [Tt, Tt, Tt],
        olive: [128, 128, 0],
        yellow: [Tt, Tt, 0],
        orange: [Tt, 165, 0],
        gray: [128, 128, 128],
        purple: [128, 0, 128],
        green: [0, 128, 0],
        red: [Tt, 0, 0],
        pink: [Tt, 192, 203],
        cyan: [0, Tt, Tt],
        transparent: [Tt, Tt, Tt, 0]
    }, Tl = function (e, t, r) {
        return e += e < 0 ? 1 : e > 1 ? -1 : 0, (e * 6 < 1 ? t + (r - t) * e * 6 : e < .5 ? r : e * 3 < 2 ? t + (r - t) * (2 / 3 - e) * 6 : t) * Tt + .5 | 0
    }, Dh = function (e, t, r) {
        var i = e ? li(e) ? [e >> 16, e >> 8 & Tt, e & Tt] : 0 : xa.black, a, u, l, f, p, h, T, A, C, x;
        if (!i) {
            if (e.substr(-1) === "," && (e = e.substr(0, e.length - 1)), xa[e]) i = xa[e]; else if (e.charAt(0) === "#") {
                if (e.length < 6 && (a = e.charAt(1), u = e.charAt(2), l = e.charAt(3), e = "#" + a + a + u + u + l + l + (e.length === 5 ? e.charAt(4) + e.charAt(4) : "")), e.length === 9) return i = parseInt(e.substr(1, 6), 16), [i >> 16, i >> 8 & Tt, i & Tt, parseInt(e.substr(7), 16) / 255];
                e = parseInt(e.substr(1), 16), i = [e >> 16, e >> 8 & Tt, e & Tt]
            } else if (e.substr(0, 3) === "hsl") {
                if (i = x = e.match(ec), !t) f = +i[0] % 360 / 360, p = +i[1] / 100, h = +i[2] / 100, u = h <= .5 ? h * (p + 1) : h + p - h * p, a = h * 2 - u, i.length > 3 && (i[3] *= 1), i[0] = Tl(f + 1 / 3, a, u), i[1] = Tl(f, a, u), i[2] = Tl(f - 1 / 3, a, u); else if (~e.indexOf("=")) return i = e.match(sh), r && i.length < 4 && (i[3] = 1), i
            } else i = e.match(ec) || xa.transparent;
            i = i.map(Number)
        }
        return t && !x && (a = i[0] / Tt, u = i[1] / Tt, l = i[2] / Tt, T = Math.max(a, u, l), A = Math.min(a, u, l), h = (T + A) / 2, T === A ? f = p = 0 : (C = T - A, p = h > .5 ? C / (2 - T - A) : C / (T + A), f = T === a ? (u - l) / C + (u < l ? 6 : 0) : T === u ? (l - a) / C + 2 : (a - u) / C + 4, f *= 60), i[0] = ~~(f + .5), i[1] = ~~(p * 100 + .5), i[2] = ~~(h * 100 + .5)), r && i.length < 4 && (i[3] = 1), i
    }, Rh = function (e) {
        var t = [], r = [], i = -1;
        return e.split(Ti).forEach(function (a) {
            var u = a.match(Mo) || [];
            t.push.apply(t, u), r.push(i += u.length + 1)
        }), t.c = r, t
    }, yd = function (e, t, r) {
        var i = "", a = (e + i).match(Ti), u = t ? "hsla(" : "rgba(", l = 0, f, p, h, T;
        if (!a) return e;
        if (a = a.map(function (A) {
            return (A = Dh(A, t, 1)) && u + (t ? A[0] + "," + A[1] + "%," + A[2] + "%," + A[3] : A.join(",")) + ")"
        }), r && (h = Rh(e), f = r.c, f.join(i) !== h.c.join(i))) for (p = e.replace(Ti, "1").split(Mo), T = p.length - 1; l < T; l++) i += p[l] + (~f.indexOf(l) ? a.shift() || u + "0,0,0,0)" : (h.length ? h : a.length ? a : r).shift());
        if (!p) for (p = e.split(Ti), T = p.length - 1; l < T; l++) i += p[l] + a[l];
        return i + p[T]
    }, Ti = (function () {
        var n = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b", e;
        for (e in xa) n += "|" + e + "\\b";
        return new RegExp(n + ")", "gi")
    })(), ry = /hsl[a]?\(/, Mh = function (e) {
        var t = e.join(" "), r;
        if (Ti.lastIndex = 0, Ti.test(t)) return r = ry.test(t), e[1] = yd(e[1], r), e[0] = yd(e[0], r, Rh(e[1])), !0
    }, Xa, Jr = (function () {
        var n = Date.now, e = 500, t = 33, r = n(), i = r, a = 1e3 / 240, u = a, l = [], f, p, h, T, A, C,
            x = function v(k) {
                var P = n() - i, E = k === !0, M, d, O, m;
                if ((P > e || P < 0) && (r += P - t), i += P, O = i - r, M = O - u, (M > 0 || E) && (m = ++T.frame, A = O - T.time * 1e3, T.time = O = O / 1e3, u += M + (M >= a ? 4 : a - M), d = 1), E || (f = p(v)), d) for (C = 0; C < l.length; C++) l[C](O, A, m, k)
            };
        return T = {
            time: 0, frame: 0, tick: function () {
                x(!0)
            }, deltaRatio: function (k) {
                return A / (1e3 / (k || 60))
            }, wake: function () {
                ch && (!tc && Vc() && (jn = tc = window, zc = jn.document || {}, tn.gsap = zr, (jn.gsapVersions || (jn.gsapVersions = [])).push(zr.version), fh(_u || jn.GreenSockGlobals || !jn.gsap && jn || {}), Ah.forEach(Ph)), h = typeof requestAnimationFrame < "u" && requestAnimationFrame, f && T.sleep(), p = h || function (k) {
                    return setTimeout(k, u - T.time * 1e3 + 1 | 0)
                }, Xa = 1, x(2))
            }, sleep: function () {
                (h ? cancelAnimationFrame : clearTimeout)(f), Xa = 0, p = Ga
            }, lagSmoothing: function (k, P) {
                e = k || 1 / 0, t = Math.min(P || 33, e)
            }, fps: function (k) {
                a = 1e3 / (k || 240), u = T.time * 1e3 + a
            }, add: function (k, P, E) {
                var M = P ? function (d, O, m, s) {
                    k(d, O, m, s), T.remove(M)
                } : k;
                return T.remove(k), l[E ? "unshift" : "push"](M), Ko(), M
            }, remove: function (k, P) {
                ~(P = l.indexOf(k)) && l.splice(P, 1) && C >= P && C--
            }, _listeners: l
        }, T
    })(), Ko = function () {
        return !Xa && Jr.wake()
    }, ht = {}, ny = /^[\d.\-M][\d.\-,\s]/, iy = /["']/g, oy = function (e) {
        for (var t = {}, r = e.substr(1, e.length - 3).split(":"), i = r[0], a = 1, u = r.length, l, f, p; a < u; a++) f = r[a], l = a !== u - 1 ? f.lastIndexOf(",") : f.length, p = f.substr(0, l), t[i] = isNaN(p) ? p.replace(iy, "").trim() : +p, i = f.substr(l + 1).trim();
        return t
    }, ay = function (e) {
        var t = e.indexOf("(") + 1, r = e.indexOf(")"), i = e.indexOf("(", t);
        return e.substring(t, ~i && i < r ? e.indexOf(")", r + 1) : r)
    }, sy = function (e) {
        var t = (e + "").split("("), r = ht[t[0]];
        return r && t.length > 1 && r.config ? r.config.apply(null, ~e.indexOf("{") ? [oy(t[1])] : ay(e).split(",").map(vh)) : ht._CE && ny.test(e) ? ht._CE("", e) : r
    }, Lh = function (e) {
        return function (t) {
            return 1 - e(1 - t)
        }
    }, Nh = function n(e, t) {
        for (var r = e._first, i; r;) r instanceof Or ? n(r, t) : r.vars.yoyoEase && (!r._yoyo || !r._repeat) && r._yoyo !== t && (r.timeline ? n(r.timeline, t) : (i = r._ease, r._ease = r._yEase, r._yEase = i, r._yoyo = t)), r = r._next
    }, no = function (e, t) {
        return e && (qt(e) ? e : ht[e] || sy(e)) || t
    }, _o = function (e, t, r, i) {
        r === void 0 && (r = function (f) {
            return 1 - t(1 - f)
        }), i === void 0 && (i = function (f) {
            return f < .5 ? t(f * 2) / 2 : 1 - t((1 - f) * 2) / 2
        });
        var a = {easeIn: t, easeOut: r, easeInOut: i}, u;
        return jr(e, function (l) {
            ht[l] = tn[l] = a, ht[u = l.toLowerCase()] = r;
            for (var f in a) ht[u + (f === "easeIn" ? ".in" : f === "easeOut" ? ".out" : ".inOut")] = ht[l + "." + f] = a[f]
        }), a
    }, Ih = function (e) {
        return function (t) {
            return t < .5 ? (1 - e(1 - t * 2)) / 2 : .5 + e((t - .5) * 2) / 2
        }
    }, El = function n(e, t, r) {
        var i = t >= 1 ? t : 1, a = (r || (e ? .3 : .45)) / (t < 1 ? t : 1), u = a / Zl * (Math.asin(1 / i) || 0),
            l = function (h) {
                return h === 1 ? 1 : i * Math.pow(2, -10 * h) * N0((h - u) * a) + 1
            }, f = e === "out" ? l : e === "in" ? function (p) {
                return 1 - l(1 - p)
            } : Ih(l);
        return a = Zl / a, f.config = function (p, h) {
            return n(e, p, h)
        }, f
    }, Ol = function n(e, t) {
        t === void 0 && (t = 1.70158);
        var r = function (u) {
            return u ? --u * u * ((t + 1) * u + t) + 1 : 0
        }, i = e === "out" ? r : e === "in" ? function (a) {
            return 1 - r(1 - a)
        } : Ih(r);
        return i.config = function (a) {
            return n(e, a)
        }, i
    };
jr("Linear,Quad,Cubic,Quart,Quint,Strong", function (n, e) {
    var t = e < 5 ? e + 1 : e;
    _o(n + ",Power" + (t - 1), e ? function (r) {
        return Math.pow(r, t)
    } : function (r) {
        return r
    }, function (r) {
        return 1 - Math.pow(1 - r, t)
    }, function (r) {
        return r < .5 ? Math.pow(r * 2, t) / 2 : 1 - Math.pow((1 - r) * 2, t) / 2
    })
});
ht.Linear.easeNone = ht.none = ht.Linear.easeIn;
_o("Elastic", El("in"), El("out"), El());
(function (n, e) {
    var t = 1 / e, r = 2 * t, i = 2.5 * t, a = function (l) {
        return l < t ? n * l * l : l < r ? n * Math.pow(l - 1.5 / e, 2) + .75 : l < i ? n * (l -= 2.25 / e) * l + .9375 : n * Math.pow(l - 2.625 / e, 2) + .984375
    };
    _o("Bounce", function (u) {
        return 1 - a(1 - u)
    }, a)
})(7.5625, 2.75);
_o("Expo", function (n) {
    return Math.pow(2, 10 * (n - 1)) * n + n * n * n * n * n * n * (1 - n)
});
_o("Circ", function (n) {
    return -(oh(1 - n * n) - 1)
});
_o("Sine", function (n) {
    return n === 1 ? 1 : -L0(n * R0) + 1
});
_o("Back", Ol("in"), Ol("out"), Ol());
ht.SteppedEase = ht.steps = tn.SteppedEase = {
    config: function (e, t) {
        e === void 0 && (e = 1);
        var r = 1 / e, i = e + (t ? 0 : 1), a = t ? 1 : 0, u = 1 - Et;
        return function (l) {
            return ((i * gs(0, u, l) | 0) + a) * r
        }
    }
};
Wo.ease = ht["quad.out"];
jr("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function (n) {
    return $c += n + "," + n + "Params,"
});
var jh = function (e, t) {
    this.id = M0++, e._gsap = this, this.target = e, this.harness = t, this.get = t ? t.get : hh, this.set = t ? t.getSetter : Jc
}, Ka = (function () {
    function n(t) {
        this.vars = t, this._delay = +t.delay || 0, (this._repeat = t.repeat === 1 / 0 ? -2 : t.repeat || 0) && (this._rDelay = t.repeatDelay || 0, this._yoyo = !!t.yoyo || !!t.yoyoEase), this._ts = 1, Xo(this, +t.duration, 1, 1), this.data = t.data, Mt && (this._ctx = Mt, Mt.data.push(this)), Xa || Jr.wake()
    }

    var e = n.prototype;
    return e.delay = function (r) {
        return r || r === 0 ? (this.parent && this.parent.smoothChildTiming && this.startTime(this._start + r - this._delay), this._delay = r, this) : this._delay
    }, e.duration = function (r) {
        return arguments.length ? this.totalDuration(this._repeat > 0 ? r + (r + this._rDelay) * this._repeat : r) : this.totalDuration() && this._dur
    }, e.totalDuration = function (r) {
        return arguments.length ? (this._dirty = 0, Xo(this, this._repeat < 0 ? r : (r - this._repeat * this._rDelay) / (this._repeat + 1))) : this._tDur
    }, e.totalTime = function (r, i) {
        if (Ko(), !arguments.length) return this._tTime;
        var a = this._dp;
        if (a && a.smoothChildTiming && this._ts) {
            for ($u(this, r), !a._dp || a.parent || _h(a, this); a && a.parent;) a.parent._time !== a._start + (a._ts >= 0 ? a._tTime / a._ts : (a.totalDuration() - a._tTime) / -a._ts) && a.totalTime(a._tTime, !0), a = a.parent;
            !this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && r < this._tDur || this._ts < 0 && r > 0 || !this._tDur && !r) && Hn(this._dp, this, this._start - this._delay)
        }
        return (this._tTime !== r || !this._dur && !i || this._initted && Math.abs(this._zTime) === Et || !r && !this._initted && (this.add || this._ptLookup)) && (this._ts || (this._pTime = r), gh(this, r, i)), this
    }, e.time = function (r, i) {
        return arguments.length ? this.totalTime(Math.min(this.totalDuration(), r + gd(this)) % (this._dur + this._rDelay) || (r ? this._dur : 0), i) : this._time
    }, e.totalProgress = function (r, i) {
        return arguments.length ? this.totalTime(this.totalDuration() * r, i) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0
    }, e.progress = function (r, i) {
        return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - r : r) + gd(this), i) : this.duration() ? Math.min(1, this._time / this._dur) : this.rawTime() > 0 ? 1 : 0
    }, e.iteration = function (r, i) {
        var a = this.duration() + this._rDelay;
        return arguments.length ? this.totalTime(this._time + (r - 1) * a, i) : this._repeat ? Yo(this._tTime, a) + 1 : 1
    }, e.timeScale = function (r, i) {
        if (!arguments.length) return this._rts === -Et ? 0 : this._rts;
        if (this._rts === r) return this;
        var a = this.parent && this._ts ? xu(this.parent._time, this) : this._tTime;
        return this._rts = +r || 0, this._ts = this._ps || r === -Et ? 0 : this._rts, this.totalTime(gs(-Math.abs(this._delay), this.totalDuration(), a), i !== !1), Uu(this), z0(this)
    }, e.paused = function (r) {
        return arguments.length ? (this._ps !== r && (this._ps = r, r ? (this._pTime = this._tTime || Math.max(-this._delay, this.rawTime()), this._ts = this._act = 0) : (Ko(), this._ts = this._rts, this.totalTime(this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, this.progress() === 1 && Math.abs(this._zTime) !== Et && (this._tTime -= Et)))), this) : this._ps
    }, e.startTime = function (r) {
        if (arguments.length) {
            this._start = r;
            var i = this.parent || this._dp;
            return i && (i._sort || !this.parent) && Hn(i, this, r - this._delay), this
        }
        return this._start
    }, e.endTime = function (r) {
        return this._start + (Ir(r) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1)
    }, e.rawTime = function (r) {
        var i = this.parent || this._dp;
        return i ? r && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : this._ts ? xu(i.rawTime(r), this) : this._tTime : this._tTime
    }, e.revert = function (r) {
        r === void 0 && (r = F0);
        var i = fr;
        return fr = r, Gc(this) && (this.timeline && this.timeline.revert(r), this.totalTime(-.01, r.suppressEvents)), this.data !== "nested" && r.kill !== !1 && this.kill(), fr = i, this
    }, e.globalTime = function (r) {
        for (var i = this, a = arguments.length ? r : i.rawTime(); i;) a = i._start + a / (Math.abs(i._ts) || 1), i = i._dp;
        return !this.parent && this._sat ? this._sat.globalTime(r) : a
    }, e.repeat = function (r) {
        return arguments.length ? (this._repeat = r === 1 / 0 ? -2 : r, vd(this)) : this._repeat === -2 ? 1 / 0 : this._repeat
    }, e.repeatDelay = function (r) {
        if (arguments.length) {
            var i = this._time;
            return this._rDelay = r, vd(this), i ? this.time(i) : this
        }
        return this._rDelay
    }, e.yoyo = function (r) {
        return arguments.length ? (this._yoyo = r, this) : this._yoyo
    }, e.seek = function (r, i) {
        return this.totalTime(un(this, r), Ir(i))
    }, e.restart = function (r, i) {
        return this.play().totalTime(r ? -this._delay : 0, Ir(i)), this._dur || (this._zTime = -Et), this
    }, e.play = function (r, i) {
        return r != null && this.seek(r, i), this.reversed(!1).paused(!1)
    }, e.reverse = function (r, i) {
        return r != null && this.seek(r || this.totalDuration(), i), this.reversed(!0).paused(!1)
    }, e.pause = function (r, i) {
        return r != null && this.seek(r, i), this.paused(!0)
    }, e.resume = function () {
        return this.paused(!1)
    }, e.reversed = function (r) {
        return arguments.length ? (!!r !== this.reversed() && this.timeScale(-this._rts || (r ? -Et : 0)), this) : this._rts < 0
    }, e.invalidate = function () {
        return this._initted = this._act = 0, this._zTime = -Et, this
    }, e.isActive = function () {
        var r = this.parent || this._dp, i = this._start, a;
        return !!(!r || this._ts && this._initted && r.isActive() && (a = r.rawTime(!0)) >= i && a < this.endTime(!0) - Et)
    }, e.eventCallback = function (r, i, a) {
        var u = this.vars;
        return arguments.length > 1 ? (i ? (u[r] = i, a && (u[r + "Params"] = a), r === "onUpdate" && (this._onUpdate = i)) : delete u[r], this) : u[r]
    }, e.then = function (r) {
        var i = this;
        return new Promise(function (a) {
            var u = qt(r) ? r : mh, l = function () {
                var p = i.then;
                i.then = null, qt(u) && (u = u(i)) && (u.then || u === i) && (i.then = p), a(u), i.then = p
            };
            i._initted && i.totalProgress() === 1 && i._ts >= 0 || !i._tTime && i._ts < 0 ? l() : i._prom = l
        })
    }, e.kill = function () {
        wa(this)
    }, n
})();
rn(Ka.prototype, {
    _time: 0,
    _start: 0,
    _end: 0,
    _tTime: 0,
    _tDur: 0,
    _dirty: 0,
    _repeat: 0,
    _yoyo: !1,
    parent: null,
    _initted: !1,
    _rDelay: 0,
    _ts: 1,
    _dp: 0,
    ratio: 0,
    _zTime: -Et,
    _prom: 0,
    _ps: !1,
    _rts: 1
});
var Or = (function (n) {
    ih(e, n);

    function e(r, i) {
        var a;
        return r === void 0 && (r = {}), a = n.call(this, r) || this, a.labels = {}, a.smoothChildTiming = !!r.smoothChildTiming, a.autoRemoveChildren = !!r.autoRemoveChildren, a._sort = Ir(r.sortChildren), Nt && Hn(r.parent || Nt, ei(a), i), r.reversed && a.reverse(), r.paused && a.paused(!0), r.scrollTrigger && bh(ei(a), r.scrollTrigger), a
    }

    var t = e.prototype;
    return t.to = function (i, a, u) {
        return Aa(0, arguments, this), this
    }, t.from = function (i, a, u) {
        return Aa(1, arguments, this), this
    }, t.fromTo = function (i, a, u, l) {
        return Aa(2, arguments, this), this
    }, t.set = function (i, a, u) {
        return a.duration = 0, a.parent = this, Ca(a).repeatDelay || (a.repeat = 0), a.immediateRender = !!a.immediateRender, new Kt(i, a, un(this, u), 1), this
    }, t.call = function (i, a, u) {
        return Hn(this, Kt.delayedCall(0, i, a), u)
    }, t.staggerTo = function (i, a, u, l, f, p, h) {
        return u.duration = a, u.stagger = u.stagger || l, u.onComplete = p, u.onCompleteParams = h, u.parent = this, new Kt(i, u, un(this, f)), this
    }, t.staggerFrom = function (i, a, u, l, f, p, h) {
        return u.runBackwards = 1, Ca(u).immediateRender = Ir(u.immediateRender), this.staggerTo(i, a, u, l, f, p, h)
    }, t.staggerFromTo = function (i, a, u, l, f, p, h, T) {
        return l.startAt = u, Ca(l).immediateRender = Ir(l.immediateRender), this.staggerTo(i, a, l, f, p, h, T)
    }, t.render = function (i, a, u) {
        var l = this._time, f = this._dirty ? this.totalDuration() : this._tDur, p = this._dur, h = i <= 0 ? 0 : Jt(i),
            T = this._zTime < 0 != i < 0 && (this._initted || !p), A, C, x, v, k, P, E, M, d, O, m, s;
        if (this !== Nt && h > f && i >= 0 && (h = f), h !== this._tTime || u || T) {
            if (l !== this._time && p && (h += this._time - l, i += this._time - l), A = h, d = this._start, M = this._ts, P = !M, T && (p || (l = this._zTime), (i || !a) && (this._zTime = i)), this._repeat) {
                if (m = this._yoyo, k = p + this._rDelay, this._repeat < -1 && i < 0) return this.totalTime(k * 100 + i, a, u);
                if (A = Jt(h % k), h === f ? (v = this._repeat, A = p) : (O = Jt(h / k), v = ~~O, v && v === O && (A = p, v--), A > p && (A = p)), O = Yo(this._tTime, k), !l && this._tTime && O !== v && this._tTime - O * k - this._dur <= 0 && (O = v), m && v & 1 && (A = p - A, s = 1), v !== O && !this._lock) {
                    var S = m && O & 1, _ = S === (m && v & 1);
                    if (v < O && (S = !S), l = S ? 0 : h % p ? p : h, this._lock = 1, this.render(l || (s ? 0 : Jt(v * k)), a, !p)._lock = 0, this._tTime = h, !a && this.parent && Zr(this, "onRepeat"), this.vars.repeatRefresh && !s && (this.invalidate()._lock = 1), l && l !== this._time || P !== !this._ts || this.vars.onRepeat && !this.parent && !this._act) return this;
                    if (p = this._dur, f = this._tDur, _ && (this._lock = 2, l = S ? p : -1e-4, this.render(l, !0), this.vars.repeatRefresh && !s && this.invalidate()), this._lock = 0, !this._ts && !P) return this;
                    Nh(this, s)
                }
            }
            if (this._hasPause && !this._forcing && this._lock < 2 && (E = W0(this, Jt(l), Jt(A)), E && (h -= A - (A = E._start))), this._tTime = h, this._time = A, this._act = !M, this._initted || (this._onUpdate = this.vars.onUpdate, this._initted = 1, this._zTime = i, l = 0), !l && h && !a && !O && (Zr(this, "onStart"), this._tTime !== h)) return this;
            if (A >= l && i >= 0) for (C = this._first; C;) {
                if (x = C._next, (C._act || A >= C._start) && C._ts && E !== C) {
                    if (C.parent !== this) return this.render(i, a, u);
                    if (C.render(C._ts > 0 ? (A - C._start) * C._ts : (C._dirty ? C.totalDuration() : C._tDur) + (A - C._start) * C._ts, a, u), A !== this._time || !this._ts && !P) {
                        E = 0, x && (h += this._zTime = -Et);
                        break
                    }
                }
                C = x
            } else {
                C = this._last;
                for (var y = i < 0 ? i : A; C;) {
                    if (x = C._prev, (C._act || y <= C._end) && C._ts && E !== C) {
                        if (C.parent !== this) return this.render(i, a, u);
                        if (C.render(C._ts > 0 ? (y - C._start) * C._ts : (C._dirty ? C.totalDuration() : C._tDur) + (y - C._start) * C._ts, a, u || fr && Gc(C)), A !== this._time || !this._ts && !P) {
                            E = 0, x && (h += this._zTime = y ? -Et : Et);
                            break
                        }
                    }
                    C = x
                }
            }
            if (E && !a && (this.pause(), E.render(A >= l ? 0 : -Et)._zTime = A >= l ? 1 : -1, this._ts)) return this._start = d, Uu(this), this.render(i, a, u);
            this._onUpdate && !a && Zr(this, "onUpdate", !0), (h === f && this._tTime >= this.totalDuration() || !h && l) && (d === this._start || Math.abs(M) !== Math.abs(this._ts)) && (this._lock || ((i || !p) && (h === f && this._ts > 0 || !h && this._ts < 0) && Ci(this, 1), !a && !(i < 0 && !l) && (h || l || !f) && (Zr(this, h === f && i >= 0 ? "onComplete" : "onReverseComplete", !0), this._prom && !(h < f && this.timeScale() > 0) && this._prom())))
        }
        return this
    }, t.add = function (i, a) {
        var u = this;
        if (li(a) || (a = un(this, a, i)), !(i instanceof Ka)) {
            if (br(i)) return i.forEach(function (l) {
                return u.add(l, a)
            }), this;
            if (ur(i)) return this.addLabel(i, a);
            if (qt(i)) i = Kt.delayedCall(0, i); else return this
        }
        return this !== i ? Hn(this, i, a) : this
    }, t.getChildren = function (i, a, u, l) {
        i === void 0 && (i = !0), a === void 0 && (a = !0), u === void 0 && (u = !0), l === void 0 && (l = -dn);
        for (var f = [], p = this._first; p;) p._start >= l && (p instanceof Kt ? a && f.push(p) : (u && f.push(p), i && f.push.apply(f, p.getChildren(!0, a, u)))), p = p._next;
        return f
    }, t.getById = function (i) {
        for (var a = this.getChildren(1, 1, 1), u = a.length; u--;) if (a[u].vars.id === i) return a[u]
    }, t.remove = function (i) {
        return ur(i) ? this.removeLabel(i) : qt(i) ? this.killTweensOf(i) : (i.parent === this && qu(this, i), i === this._recent && (this._recent = this._last), ro(this))
    }, t.totalTime = function (i, a) {
        return arguments.length ? (this._forcing = 1, !this._dp && this._ts && (this._start = Jt(Jr.time - (this._ts > 0 ? i / this._ts : (this.totalDuration() - i) / -this._ts))), n.prototype.totalTime.call(this, i, a), this._forcing = 0, this) : this._tTime
    }, t.addLabel = function (i, a) {
        return this.labels[i] = un(this, a), this
    }, t.removeLabel = function (i) {
        return delete this.labels[i], this
    }, t.addPause = function (i, a, u) {
        var l = Kt.delayedCall(0, a || Ga, u);
        return l.data = "isPause", this._hasPause = 1, Hn(this, l, un(this, i))
    }, t.removePause = function (i) {
        var a = this._first;
        for (i = un(this, i); a;) a._start === i && a.data === "isPause" && Ci(a), a = a._next
    }, t.killTweensOf = function (i, a, u) {
        for (var l = this.getTweensOf(i, u), f = l.length; f--;) yi !== l[f] && l[f].kill(i, a);
        return this
    }, t.getTweensOf = function (i, a) {
        for (var u = [], l = pn(i), f = this._first, p = li(a), h; f;) f instanceof Kt ? B0(f._targets, l) && (p ? (!yi || f._initted && f._ts) && f.globalTime(0) <= a && f.globalTime(f.totalDuration()) > a : !a || f.isActive()) && u.push(f) : (h = f.getTweensOf(l, a)).length && u.push.apply(u, h), f = f._next;
        return u
    }, t.tweenTo = function (i, a) {
        a = a || {};
        var u = this, l = un(u, i), f = a, p = f.startAt, h = f.onStart, T = f.onStartParams, A = f.immediateRender, C,
            x = Kt.to(u, rn({
                ease: a.ease || "none",
                lazy: !1,
                immediateRender: !1,
                time: l,
                overwrite: "auto",
                duration: a.duration || Math.abs((l - (p && "time" in p ? p.time : u._time)) / u.timeScale()) || Et,
                onStart: function () {
                    if (u.pause(), !C) {
                        var k = a.duration || Math.abs((l - (p && "time" in p ? p.time : u._time)) / u.timeScale());
                        x._dur !== k && Xo(x, k, 0, 1).render(x._time, !0, !0), C = 1
                    }
                    h && h.apply(x, T || [])
                }
            }, a));
        return A ? x.render(0) : x
    }, t.tweenFromTo = function (i, a, u) {
        return this.tweenTo(a, rn({startAt: {time: un(this, i)}}, u))
    }, t.recent = function () {
        return this._recent
    }, t.nextLabel = function (i) {
        return i === void 0 && (i = this._time), md(this, un(this, i))
    }, t.previousLabel = function (i) {
        return i === void 0 && (i = this._time), md(this, un(this, i), 1)
    }, t.currentLabel = function (i) {
        return arguments.length ? this.seek(i, !0) : this.previousLabel(this._time + Et)
    }, t.shiftChildren = function (i, a, u) {
        u === void 0 && (u = 0);
        for (var l = this._first, f = this.labels, p; l;) l._start >= u && (l._start += i, l._end += i), l = l._next;
        if (a) for (p in f) f[p] >= u && (f[p] += i);
        return ro(this)
    }, t.invalidate = function (i) {
        var a = this._first;
        for (this._lock = 0; a;) a.invalidate(i), a = a._next;
        return n.prototype.invalidate.call(this, i)
    }, t.clear = function (i) {
        i === void 0 && (i = !0);
        for (var a = this._first, u; a;) u = a._next, this.remove(a), a = u;
        return this._dp && (this._time = this._tTime = this._pTime = 0), i && (this.labels = {}), ro(this)
    }, t.totalDuration = function (i) {
        var a = 0, u = this, l = u._last, f = dn, p, h, T;
        if (arguments.length) return u.timeScale((u._repeat < 0 ? u.duration() : u.totalDuration()) / (u.reversed() ? -i : i));
        if (u._dirty) {
            for (T = u.parent; l;) p = l._prev, l._dirty && l.totalDuration(), h = l._start, h > f && u._sort && l._ts && !u._lock ? (u._lock = 1, Hn(u, l, h - l._delay, 1)._lock = 0) : f = h, h < 0 && l._ts && (a -= h, (!T && !u._dp || T && T.smoothChildTiming) && (u._start += h / u._ts, u._time -= h, u._tTime -= h), u.shiftChildren(-h, !1, -1 / 0), f = 0), l._end > a && l._ts && (a = l._end), l = p;
            Xo(u, u === Nt && u._time > a ? u._time : a, 1, 1), u._dirty = 0
        }
        return u._tDur
    }, e.updateRoot = function (i) {
        if (Nt._ts && (gh(Nt, xu(i, Nt)), ph = Jr.frame), Jr.frame >= pd) {
            pd += en.autoSleep || 120;
            var a = Nt._first;
            if ((!a || !a._ts) && en.autoSleep && Jr._listeners.length < 2) {
                for (; a && !a._ts;) a = a._next;
                a || Jr.sleep()
            }
        }
    }, e
})(Ka);
rn(Or.prototype, {_lock: 0, _hasPause: 0, _forcing: 0});
var uy = function (e, t, r, i, a, u, l) {
    var f = new Fr(this._pt, e, t, 0, 1, qh, null, a), p = 0, h = 0, T, A, C, x, v, k, P, E;
    for (f.b = r, f.e = i, r += "", i += "", (P = ~i.indexOf("random(")) && (i = Ya(i)), u && (E = [r, i], u(E, e, t), r = E[0], i = E[1]), A = r.match(Sl) || []; T = Sl.exec(i);) x = T[0], v = i.substring(p, T.index), C ? C = (C + 1) % 5 : v.substr(-5) === "rgba(" && (C = 1), x !== A[h++] && (k = parseFloat(A[h - 1]) || 0, f._pt = {
        _next: f._pt,
        p: v || h === 1 ? v : ",",
        s: k,
        c: x.charAt(1) === "=" ? jo(k, x) - k : parseFloat(x) - k,
        m: C && C < 4 ? Math.round : 0
    }, p = Sl.lastIndex);
    return f.c = p < i.length ? i.substring(p, i.length) : "", f.fp = l, (uh.test(i) || P) && (f.e = 0), this._pt = f, f
}, Yc = function (e, t, r, i, a, u, l, f, p, h) {
    qt(i) && (i = i(a || 0, e, u));
    var T = e[t],
        A = r !== "get" ? r : qt(T) ? p ? e[t.indexOf("set") || !qt(e["get" + t.substr(3)]) ? t : "get" + t.substr(3)](p) : e[t]() : T,
        C = qt(T) ? p ? py : Vh : Kc, x;
    if (ur(i) && (~i.indexOf("random(") && (i = Ya(i)), i.charAt(1) === "=" && (x = jo(A, i) + (yr(A) || 0), (x || x === 0) && (i = x))), !h || A !== i || uc) return !isNaN(A * i) && i !== "" ? (x = new Fr(this._pt, e, t, +A || 0, i - (A || 0), typeof T == "boolean" ? gy : zh, 0, C), p && (x.fp = p), l && x.modifier(l, this, e), this._pt = x) : (!T && !(t in e) && qc(t, i), uy.call(this, e, t, A, i, C, f || en.stringFilter, p))
}, ly = function (e, t, r, i, a) {
    if (qt(e) && (e = Pa(e, a, t, r, i)), !$n(e) || e.style && e.nodeType || br(e) || ah(e)) return ur(e) ? Pa(e, a, t, r, i) : e;
    var u = {}, l;
    for (l in e) u[l] = Pa(e[l], a, t, r, i);
    return u
}, Fh = function (e, t, r, i, a, u) {
    var l, f, p, h;
    if (Xr[e] && (l = new Xr[e]).init(a, l.rawVars ? t[e] : ly(t[e], i, a, u, r), r, i, u) !== !1 && (r._pt = f = new Fr(r._pt, a, e, 0, 1, l.render, l, 0, l.priority), r !== Lo)) for (p = r._ptLookup[r._targets.indexOf(a)], h = l._props.length; h--;) p[l._props[h]] = f;
    return l
}, yi, uc, Xc = function n(e, t, r) {
    var i = e.vars, a = i.ease, u = i.startAt, l = i.immediateRender, f = i.lazy, p = i.onUpdate, h = i.runBackwards,
        T = i.yoyoEase, A = i.keyframes, C = i.autoRevert, x = e._dur, v = e._startAt, k = e._targets, P = e.parent,
        E = P && P.data === "nested" ? P.vars.targets : k, M = e._overwrite === "auto" && !Bc, d = e.timeline, O, m, s,
        S, _, y, D, R, L, B, q, $, H;
    if (d && (!A || !a) && (a = "none"), e._ease = no(a, Wo.ease), e._yEase = T ? Lh(no(T === !0 ? a : T, Wo.ease)) : 0, T && e._yoyo && !e._repeat && (T = e._yEase, e._yEase = e._ease, e._ease = T), e._from = !d && !!i.runBackwards, !d || A && !i.stagger) {
        if (R = k[0] ? to(k[0]).harness : 0, $ = R && i[R.prop], O = wu(i, Uc), v && (v._zTime < 0 && v.progress(1), t < 0 && h && l && !C ? v.render(-1, !0) : v.revert(h && x ? nu : j0), v._lazy = 0), u) {
            if (Ci(e._startAt = Kt.set(k, rn({
                data: "isStart",
                overwrite: !1,
                parent: P,
                immediateRender: !0,
                lazy: !v && Ir(f),
                startAt: null,
                delay: 0,
                onUpdate: p && function () {
                    return Zr(e, "onUpdate")
                },
                stagger: 0
            }, u))), e._startAt._dp = 0, e._startAt._sat = e, t < 0 && (fr || !l && !C) && e._startAt.revert(nu), l && x && t <= 0 && r <= 0) {
                t && (e._zTime = t);
                return
            }
        } else if (h && x && !v) {
            if (t && (l = !1), s = rn({
                overwrite: !1,
                data: "isFromStart",
                lazy: l && !v && Ir(f),
                immediateRender: l,
                stagger: 0,
                parent: P
            }, O), $ && (s[R.prop] = $), Ci(e._startAt = Kt.set(k, s)), e._startAt._dp = 0, e._startAt._sat = e, t < 0 && (fr ? e._startAt.revert(nu) : e._startAt.render(-1, !0)), e._zTime = t, !l) n(e._startAt, Et, Et); else if (!t) return
        }
        for (e._pt = e._ptCache = 0, f = x && Ir(f) || f && !x, m = 0; m < k.length; m++) {
            if (_ = k[m], D = _._gsap || Wc(k)[m]._gsap, e._ptLookup[m] = B = {}, rc[D.id] && ki.length && bu(), q = E === k ? m : E.indexOf(_), R && (L = new R).init(_, $ || O, e, q, E) !== !1 && (e._pt = S = new Fr(e._pt, _, L.name, 0, 1, L.render, L, 0, L.priority), L._props.forEach(function (z) {
                B[z] = S
            }), L.priority && (y = 1)), !R || $) for (s in O) Xr[s] && (L = Fh(s, O, e, q, _, E)) ? L.priority && (y = 1) : B[s] = S = Yc.call(e, _, s, "get", O[s], q, E, 0, i.stringFilter);
            e._op && e._op[m] && e.kill(_, e._op[m]), M && e._pt && (yi = e, Nt.killTweensOf(_, B, e.globalTime(t)), H = !e.parent, yi = 0), e._pt && f && (rc[D.id] = 1)
        }
        y && Uh(e), e._onInit && e._onInit(e)
    }
    e._onUpdate = p, e._initted = (!e._op || e._pt) && !H, A && t <= 0 && d.render(dn, !0, !0)
}, cy = function (e, t, r, i, a, u, l, f) {
    var p = (e._pt && e._ptCache || (e._ptCache = {}))[t], h, T, A, C;
    if (!p) for (p = e._ptCache[t] = [], A = e._ptLookup, C = e._targets.length; C--;) {
        if (h = A[C][t], h && h.d && h.d._pt) for (h = h.d._pt; h && h.p !== t && h.fp !== t;) h = h._next;
        if (!h) return uc = 1, e.vars[t] = "+=0", Xc(e, l), uc = 0, f ? Wa(t + " not eligible for reset") : 1;
        p.push(h)
    }
    for (C = p.length; C--;) T = p[C], h = T._pt || T, h.s = (i || i === 0) && !a ? i : h.s + (i || 0) + u * h.c, h.c = r - h.s, T.e && (T.e = $t(r) + yr(T.e)), T.b && (T.b = h.s + yr(T.b))
}, fy = function (e, t) {
    var r = e[0] ? to(e[0]).harness : 0, i = r && r.aliases, a, u, l, f;
    if (!i) return t;
    a = Go({}, t);
    for (u in i) if (u in a) for (f = i[u].split(","), l = f.length; l--;) a[f[l]] = a[u];
    return a
}, dy = function (e, t, r, i) {
    var a = t.ease || i || "power1.inOut", u, l;
    if (br(t)) l = r[e] || (r[e] = []), t.forEach(function (f, p) {
        return l.push({t: p / (t.length - 1) * 100, v: f, e: a})
    }); else for (u in t) l = r[u] || (r[u] = []), u === "ease" || l.push({t: parseFloat(e), v: t[u], e: a})
}, Pa = function (e, t, r, i, a) {
    return qt(e) ? e.call(t, r, i, a) : ur(e) && ~e.indexOf("random(") ? Ya(e) : e
}, Bh = $c + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert", Hh = {};
jr(Bh + ",id,stagger,delay,duration,paused,scrollTrigger", function (n) {
    return Hh[n] = 1
});
var Kt = (function (n) {
    ih(e, n);

    function e(r, i, a, u) {
        var l;
        typeof i == "number" && (a.duration = i, i = a, a = null), l = n.call(this, u ? i : Ca(i)) || this;
        var f = l.vars, p = f.duration, h = f.delay, T = f.immediateRender, A = f.stagger, C = f.overwrite,
            x = f.keyframes, v = f.defaults, k = f.scrollTrigger, P = f.yoyoEase, E = i.parent || Nt,
            M = (br(r) || ah(r) ? li(r[0]) : "length" in i) ? [r] : pn(r), d, O, m, s, S, _, y, D;
        if (l._targets = M.length ? Wc(M) : Wa("GSAP target " + r + " not found. https://gsap.com", !en.nullTargetWarn) || [], l._ptLookup = [], l._overwrite = C, x || A || Is(p) || Is(h)) {
            if (i = l.vars, d = l.timeline = new Or({
                data: "nested",
                defaults: v || {},
                targets: E && E.data === "nested" ? E.vars.targets : M
            }), d.kill(), d.parent = d._dp = ei(l), d._start = 0, A || Is(p) || Is(h)) {
                if (s = M.length, y = A && kh(A), $n(A)) for (S in A) ~Bh.indexOf(S) && (D || (D = {}), D[S] = A[S]);
                for (O = 0; O < s; O++) m = wu(i, Hh), m.stagger = 0, P && (m.yoyoEase = P), D && Go(m, D), _ = M[O], m.duration = +Pa(p, ei(l), O, _, M), m.delay = (+Pa(h, ei(l), O, _, M) || 0) - l._delay, !A && s === 1 && m.delay && (l._delay = h = m.delay, l._start += h, m.delay = 0), d.to(_, m, y ? y(O, _, M) : 0), d._ease = ht.none;
                d.duration() ? p = h = 0 : l.timeline = 0
            } else if (x) {
                Ca(rn(d.vars.defaults, {ease: "none"})), d._ease = no(x.ease || i.ease || "none");
                var R = 0, L, B, q;
                if (br(x)) x.forEach(function ($) {
                    return d.to(M, $, ">")
                }), d.duration(); else {
                    m = {};
                    for (S in x) S === "ease" || S === "easeEach" || dy(S, x[S], m, x.easeEach);
                    for (S in m) for (L = m[S].sort(function ($, H) {
                        return $.t - H.t
                    }), R = 0, O = 0; O < L.length; O++) B = L[O], q = {
                        ease: B.e,
                        duration: (B.t - (O ? L[O - 1].t : 0)) / 100 * p
                    }, q[S] = B.v, d.to(M, q, R), R += q.duration;
                    d.duration() < p && d.to({}, {duration: p - d.duration()})
                }
            }
            p || l.duration(p = d.duration())
        } else l.timeline = 0;
        return C === !0 && !Bc && (yi = ei(l), Nt.killTweensOf(M), yi = 0), Hn(E, ei(l), a), i.reversed && l.reverse(), i.paused && l.paused(!0), (T || !p && !x && l._start === Jt(E._time) && Ir(T) && q0(ei(l)) && E.data !== "nested") && (l._tTime = -Et, l.render(Math.max(0, -h) || 0)), k && bh(ei(l), k), l
    }

    var t = e.prototype;
    return t.render = function (i, a, u) {
        var l = this._time, f = this._tDur, p = this._dur, h = i < 0, T = i > f - Et && !h ? f : i < Et ? 0 : i, A, C,
            x, v, k, P, E, M, d;
        if (!p) $0(this, i, a, u); else if (T !== this._tTime || !i || u || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== h || this._lazy) {
            if (A = T, M = this.timeline, this._repeat) {
                if (v = p + this._rDelay, this._repeat < -1 && h) return this.totalTime(v * 100 + i, a, u);
                if (A = Jt(T % v), T === f ? (x = this._repeat, A = p) : (k = Jt(T / v), x = ~~k, x && x === k ? (A = p, x--) : A > p && (A = p)), P = this._yoyo && x & 1, P && (d = this._yEase, A = p - A), k = Yo(this._tTime, v), A === l && !u && this._initted && x === k) return this._tTime = T, this;
                x !== k && (M && this._yEase && Nh(M, P), this.vars.repeatRefresh && !P && !this._lock && A !== v && this._initted && (this._lock = u = 1, this.render(Jt(v * x), !0).invalidate()._lock = 0))
            }
            if (!this._initted) {
                if (wh(this, h ? i : A, u, a, T)) return this._tTime = 0, this;
                if (l !== this._time && !(u && this.vars.repeatRefresh && x !== k)) return this;
                if (p !== this._dur) return this.render(i, a, u)
            }
            if (this._tTime = T, this._time = A, !this._act && this._ts && (this._act = 1, this._lazy = 0), this.ratio = E = (d || this._ease)(A / p), this._from && (this.ratio = E = 1 - E), !l && T && !a && !k && (Zr(this, "onStart"), this._tTime !== T)) return this;
            for (C = this._pt; C;) C.r(E, C.d), C = C._next;
            M && M.render(i < 0 ? i : M._dur * M._ease(A / this._dur), a, u) || this._startAt && (this._zTime = i), this._onUpdate && !a && (h && nc(this, i, a, u), Zr(this, "onUpdate")), this._repeat && x !== k && this.vars.onRepeat && !a && this.parent && Zr(this, "onRepeat"), (T === this._tDur || !T) && this._tTime === T && (h && !this._onUpdate && nc(this, i, !0, !0), (i || !p) && (T === this._tDur && this._ts > 0 || !T && this._ts < 0) && Ci(this, 1), !a && !(h && !l) && (T || l || P) && (Zr(this, T === f ? "onComplete" : "onReverseComplete", !0), this._prom && !(T < f && this.timeScale() > 0) && this._prom()))
        }
        return this
    }, t.targets = function () {
        return this._targets
    }, t.invalidate = function (i) {
        return (!i || !this.vars.runBackwards) && (this._startAt = 0), this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0, this._ptLookup = [], this.timeline && this.timeline.invalidate(i), n.prototype.invalidate.call(this, i)
    }, t.resetTo = function (i, a, u, l, f) {
        Xa || Jr.wake(), this._ts || this.play();
        var p = Math.min(this._dur, (this._dp._time - this._start) * this._ts), h;
        return this._initted || Xc(this, p), h = this._ease(p / this._dur), cy(this, i, a, u, l, h, p, f) ? this.resetTo(i, a, u, l, 1) : ($u(this, 0), this.parent || yh(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0), this.render(0))
    }, t.kill = function (i, a) {
        if (a === void 0 && (a = "all"), !i && (!a || a === "all")) return this._lazy = this._pt = 0, this.parent ? wa(this) : this.scrollTrigger && this.scrollTrigger.kill(!!fr), this;
        if (this.timeline) {
            var u = this.timeline.totalDuration();
            return this.timeline.killTweensOf(i, a, yi && yi.vars.overwrite !== !0)._first || wa(this), this.parent && u !== this.timeline.totalDuration() && Xo(this, this._dur * this.timeline._tDur / u, 0, 1), this
        }
        var l = this._targets, f = i ? pn(i) : l, p = this._ptLookup, h = this._pt, T, A, C, x, v, k, P;
        if ((!a || a === "all") && V0(l, f)) return a === "all" && (this._pt = 0), wa(this);
        for (T = this._op = this._op || [], a !== "all" && (ur(a) && (v = {}, jr(a, function (E) {
            return v[E] = 1
        }), a = v), a = fy(l, a)), P = l.length; P--;) if (~f.indexOf(l[P])) {
            A = p[P], a === "all" ? (T[P] = a, x = A, C = {}) : (C = T[P] = T[P] || {}, x = a);
            for (v in x) k = A && A[v], k && ((!("kill" in k.d) || k.d.kill(v) === !0) && qu(this, k, "_pt"), delete A[v]), C !== "all" && (C[v] = 1)
        }
        return this._initted && !this._pt && h && wa(this), this
    }, e.to = function (i, a) {
        return new e(i, a, arguments[2])
    }, e.from = function (i, a) {
        return Aa(1, arguments)
    }, e.delayedCall = function (i, a, u, l) {
        return new e(a, 0, {
            immediateRender: !1,
            lazy: !1,
            overwrite: !1,
            delay: i,
            onComplete: a,
            onReverseComplete: a,
            onCompleteParams: u,
            onReverseCompleteParams: u,
            callbackScope: l
        })
    }, e.fromTo = function (i, a, u) {
        return Aa(2, arguments)
    }, e.set = function (i, a) {
        return a.duration = 0, a.repeatDelay || (a.repeat = 0), new e(i, a)
    }, e.killTweensOf = function (i, a, u) {
        return Nt.killTweensOf(i, a, u)
    }, e
})(Ka);
rn(Kt.prototype, {_targets: [], _lazy: 0, _startAt: 0, _op: 0, _onInit: 0});
jr("staggerTo,staggerFrom,staggerFromTo", function (n) {
    Kt[n] = function () {
        var e = new Or, t = oc.call(arguments, 0);
        return t.splice(n === "staggerFromTo" ? 5 : 4, 0, 0), e[n].apply(e, t)
    }
});
var Kc = function (e, t, r) {
    return e[t] = r
}, Vh = function (e, t, r) {
    return e[t](r)
}, py = function (e, t, r, i) {
    return e[t](i.fp, r)
}, hy = function (e, t, r) {
    return e.setAttribute(t, r)
}, Jc = function (e, t) {
    return qt(e[t]) ? Vh : Hc(e[t]) && e.setAttribute ? hy : Kc
}, zh = function (e, t) {
    return t.set(t.t, t.p, Math.round((t.s + t.c * e) * 1e6) / 1e6, t)
}, gy = function (e, t) {
    return t.set(t.t, t.p, !!(t.s + t.c * e), t)
}, qh = function (e, t) {
    var r = t._pt, i = "";
    if (!e && t.b) i = t.b; else if (e === 1 && t.e) i = t.e; else {
        for (; r;) i = r.p + (r.m ? r.m(r.s + r.c * e) : Math.round((r.s + r.c * e) * 1e4) / 1e4) + i, r = r._next;
        i += t.c
    }
    t.set(t.t, t.p, i, t)
}, Qc = function (e, t) {
    for (var r = t._pt; r;) r.r(e, r.d), r = r._next
}, vy = function (e, t, r, i) {
    for (var a = this._pt, u; a;) u = a._next, a.p === i && a.modifier(e, t, r), a = u
}, my = function (e) {
    for (var t = this._pt, r, i; t;) i = t._next, t.p === e && !t.op || t.op === e ? qu(this, t, "_pt") : t.dep || (r = 1), t = i;
    return !r
}, yy = function (e, t, r, i) {
    i.mSet(e, t, i.m.call(i.tween, r, i.mt), i)
}, Uh = function (e) {
    for (var t = e._pt, r, i, a, u; t;) {
        for (r = t._next, i = a; i && i.pr > t.pr;) i = i._next;
        (t._prev = i ? i._prev : u) ? t._prev._next = t : a = t, (t._next = i) ? i._prev = t : u = t, t = r
    }
    e._pt = a
}, Fr = (function () {
    function n(t, r, i, a, u, l, f, p, h) {
        this.t = r, this.s = a, this.c = u, this.p = i, this.r = l || zh, this.d = f || this, this.set = p || Kc, this.pr = h || 0, this._next = t, t && (t._prev = this)
    }

    var e = n.prototype;
    return e.modifier = function (r, i, a) {
        this.mSet = this.mSet || this.set, this.set = yy, this.m = r, this.mt = a, this.tween = i
    }, n
})();
jr($c + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger", function (n) {
    return Uc[n] = 1
});
tn.TweenMax = tn.TweenLite = Kt;
tn.TimelineLite = tn.TimelineMax = Or;
Nt = new Or({sortChildren: !1, defaults: Wo, autoRemoveChildren: !0, id: "root", smoothChildTiming: !0});
en.stringFilter = Mh;
var io = [], ou = {}, _y = [], _d = 0, by = 0, Cl = function (e) {
    return (ou[e] || _y).map(function (t) {
        return t()
    })
}, lc = function () {
    var e = Date.now(), t = [];
    e - _d > 2 && (Cl("matchMediaInit"), io.forEach(function (r) {
        var i = r.queries, a = r.conditions, u, l, f, p;
        for (l in i) u = jn.matchMedia(i[l]).matches, u && (f = 1), u !== a[l] && (a[l] = u, p = 1);
        p && (r.revert(), f && t.push(r))
    }), Cl("matchMediaRevert"), t.forEach(function (r) {
        return r.onMatch(r, function (i) {
            return r.add(null, i)
        })
    }), _d = e, Cl("matchMedia"))
}, $h = (function () {
    function n(t, r) {
        this.selector = r && ac(r), this.data = [], this._r = [], this.isReverted = !1, this.id = by++, t && this.add(t)
    }

    var e = n.prototype;
    return e.add = function (r, i, a) {
        qt(r) && (a = i, i = r, r = qt);
        var u = this, l = function () {
            var p = Mt, h = u.selector, T;
            return p && p !== u && p.data.push(u), a && (u.selector = ac(a)), Mt = u, T = i.apply(u, arguments), qt(T) && u._r.push(T), Mt = p, u.selector = h, u.isReverted = !1, T
        };
        return u.last = l, r === qt ? l(u, function (f) {
            return u.add(null, f)
        }) : r ? u[r] = l : l
    }, e.ignore = function (r) {
        var i = Mt;
        Mt = null, r(this), Mt = i
    }, e.getTweens = function () {
        var r = [];
        return this.data.forEach(function (i) {
            return i instanceof n ? r.push.apply(r, i.getTweens()) : i instanceof Kt && !(i.parent && i.parent.data === "nested") && r.push(i)
        }), r
    }, e.clear = function () {
        this._r.length = this.data.length = 0
    }, e.kill = function (r, i) {
        var a = this;
        if (r ? (function () {
            for (var l = a.getTweens(), f = a.data.length, p; f--;) p = a.data[f], p.data === "isFlip" && (p.revert(), p.getChildren(!0, !0, !1).forEach(function (h) {
                return l.splice(l.indexOf(h), 1)
            }));
            for (l.map(function (h) {
                return {
                    g: h._dur || h._delay || h._sat && !h._sat.vars.immediateRender ? h.globalTime(0) : -1 / 0,
                    t: h
                }
            }).sort(function (h, T) {
                return T.g - h.g || -1 / 0
            }).forEach(function (h) {
                return h.t.revert(r)
            }), f = a.data.length; f--;) p = a.data[f], p instanceof Or ? p.data !== "nested" && (p.scrollTrigger && p.scrollTrigger.revert(), p.kill()) : !(p instanceof Kt) && p.revert && p.revert(r);
            a._r.forEach(function (h) {
                return h(r, a)
            }), a.isReverted = !0
        })() : this.data.forEach(function (l) {
            return l.kill && l.kill()
        }), this.clear(), i) for (var u = io.length; u--;) io[u].id === this.id && io.splice(u, 1)
    }, e.revert = function (r) {
        this.kill(r || {})
    }, n
})(), wy = (function () {
    function n(t) {
        this.contexts = [], this.scope = t, Mt && Mt.data.push(this)
    }

    var e = n.prototype;
    return e.add = function (r, i, a) {
        $n(r) || (r = {matches: r});
        var u = new $h(0, a || this.scope), l = u.conditions = {}, f, p, h;
        Mt && !u.selector && (u.selector = Mt.selector), this.contexts.push(u), i = u.add("onMatch", i), u.queries = r;
        for (p in r) p === "all" ? h = 1 : (f = jn.matchMedia(r[p]), f && (io.indexOf(u) < 0 && io.push(u), (l[p] = f.matches) && (h = 1), f.addListener ? f.addListener(lc) : f.addEventListener("change", lc)));
        return h && i(u, function (T) {
            return u.add(null, T)
        }), this
    }, e.revert = function (r) {
        this.kill(r || {})
    }, e.kill = function (r) {
        this.contexts.forEach(function (i) {
            return i.kill(r, !0)
        })
    }, n
})(), Su = {
    registerPlugin: function () {
        for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++) t[r] = arguments[r];
        t.forEach(function (i) {
            return Ph(i)
        })
    },
    timeline: function (e) {
        return new Or(e)
    },
    getTweensOf: function (e, t) {
        return Nt.getTweensOf(e, t)
    },
    getProperty: function (e, t, r, i) {
        ur(e) && (e = pn(e)[0]);
        var a = to(e || {}).get, u = r ? mh : vh;
        return r === "native" && (r = ""), e && (t ? u((Xr[t] && Xr[t].get || a)(e, t, r, i)) : function (l, f, p) {
            return u((Xr[l] && Xr[l].get || a)(e, l, f, p))
        })
    },
    quickSetter: function (e, t, r) {
        if (e = pn(e), e.length > 1) {
            var i = e.map(function (h) {
                return zr.quickSetter(h, t, r)
            }), a = i.length;
            return function (h) {
                for (var T = a; T--;) i[T](h)
            }
        }
        e = e[0] || {};
        var u = Xr[t], l = to(e), f = l.harness && (l.harness.aliases || {})[t] || t, p = u ? function (h) {
            var T = new u;
            Lo._pt = 0, T.init(e, r ? h + r : h, Lo, 0, [e]), T.render(1, T), Lo._pt && Qc(1, Lo)
        } : l.set(e, f);
        return u ? p : function (h) {
            return p(e, f, r ? h + r : h, l, 1)
        }
    },
    quickTo: function (e, t, r) {
        var i, a = zr.to(e, rn((i = {}, i[t] = "+=0.1", i.paused = !0, i.stagger = 0, i), r || {})),
            u = function (f, p, h) {
                return a.resetTo(t, f, p, h)
            };
        return u.tween = a, u
    },
    isTweening: function (e) {
        return Nt.getTweensOf(e, !0).length > 0
    },
    defaults: function (e) {
        return e && e.ease && (e.ease = no(e.ease, Wo.ease)), hd(Wo, e || {})
    },
    config: function (e) {
        return hd(en, e || {})
    },
    registerEffect: function (e) {
        var t = e.name, r = e.effect, i = e.plugins, a = e.defaults, u = e.extendTimeline;
        (i || "").split(",").forEach(function (l) {
            return l && !Xr[l] && !tn[l] && Wa(t + " effect requires " + l + " plugin.")
        }), kl[t] = function (l, f, p) {
            return r(pn(l), rn(f || {}, a), p)
        }, u && (Or.prototype[t] = function (l, f, p) {
            return this.add(kl[t](l, $n(f) ? f : (p = f) && {}, this), p)
        })
    },
    registerEase: function (e, t) {
        ht[e] = no(t)
    },
    parseEase: function (e, t) {
        return arguments.length ? no(e, t) : ht
    },
    getById: function (e) {
        return Nt.getById(e)
    },
    exportRoot: function (e, t) {
        e === void 0 && (e = {});
        var r = new Or(e), i, a;
        for (r.smoothChildTiming = Ir(e.smoothChildTiming), Nt.remove(r), r._dp = 0, r._time = r._tTime = Nt._time, i = Nt._first; i;) a = i._next, (t || !(!i._dur && i instanceof Kt && i.vars.onComplete === i._targets[0])) && Hn(r, i, i._start - i._delay), i = a;
        return Hn(Nt, r, 0), r
    },
    context: function (e, t) {
        return e ? new $h(e, t) : Mt
    },
    matchMedia: function (e) {
        return new wy(e)
    },
    matchMediaRefresh: function () {
        return io.forEach(function (e) {
            var t = e.conditions, r, i;
            for (i in t) t[i] && (t[i] = !1, r = 1);
            r && e.revert()
        }) || lc()
    },
    addEventListener: function (e, t) {
        var r = ou[e] || (ou[e] = []);
        ~r.indexOf(t) || r.push(t)
    },
    removeEventListener: function (e, t) {
        var r = ou[e], i = r && r.indexOf(t);
        i >= 0 && r.splice(i, 1)
    },
    utils: {
        wrap: Z0,
        wrapYoyo: ey,
        distribute: kh,
        random: Eh,
        snap: Th,
        normalize: Q0,
        getUnit: yr,
        clamp: Y0,
        splitColor: Dh,
        toArray: pn,
        selector: ac,
        mapRange: Ch,
        pipe: K0,
        unitize: J0,
        interpolate: ty,
        shuffle: Sh
    },
    install: fh,
    effects: kl,
    ticker: Jr,
    updateRoot: Or.updateRoot,
    plugins: Xr,
    globalTimeline: Nt,
    core: {
        PropTween: Fr,
        globals: dh,
        Tween: Kt,
        Timeline: Or,
        Animation: Ka,
        getCache: to,
        _removeLinkedListItem: qu,
        reverting: function () {
            return fr
        },
        context: function (e) {
            return e && Mt && (Mt.data.push(e), e._ctx = Mt), Mt
        },
        suppressOverwrites: function (e) {
            return Bc = e
        }
    }
};
jr("to,from,fromTo,delayedCall,set,killTweensOf", function (n) {
    return Su[n] = Kt[n]
});
Jr.add(Or.updateRoot);
Lo = Su.to({}, {duration: 0});
var xy = function (e, t) {
    for (var r = e._pt; r && r.p !== t && r.op !== t && r.fp !== t;) r = r._next;
    return r
}, Sy = function (e, t) {
    var r = e._targets, i, a, u;
    for (i in t) for (a = r.length; a--;) u = e._ptLookup[a][i], u && (u = u.d) && (u._pt && (u = xy(u, i)), u && u.modifier && u.modifier(t[i], e, r[a], i))
}, Al = function (e, t) {
    return {
        name: e, headless: 1, rawVars: 1, init: function (i, a, u) {
            u._onInit = function (l) {
                var f, p;
                if (ur(a) && (f = {}, jr(a, function (h) {
                    return f[h] = 1
                }), a = f), t) {
                    f = {};
                    for (p in a) f[p] = t(a[p]);
                    a = f
                }
                Sy(l, a)
            }
        }
    }
}, zr = Su.registerPlugin({
    name: "attr", init: function (e, t, r, i, a) {
        var u, l, f;
        this.tween = r;
        for (u in t) f = e.getAttribute(u) || "", l = this.add(e, "setAttribute", (f || 0) + "", t[u], i, a, 0, 0, u), l.op = u, l.b = f, this._props.push(u)
    }, render: function (e, t) {
        for (var r = t._pt; r;) fr ? r.set(r.t, r.p, r.b, r) : r.r(e, r.d), r = r._next
    }
}, {
    name: "endArray", headless: 1, init: function (e, t) {
        for (var r = t.length; r--;) this.add(e, r, e[r] || 0, t[r], 0, 0, 0, 0, 0, 1)
    }
}, Al("roundProps", sc), Al("modifiers"), Al("snap", Th)) || Su;
Kt.version = Or.version = zr.version = "3.13.0";
ch = 1;
Vc() && Ko();
ht.Power0;
ht.Power1;
ht.Power2;
ht.Power3;
ht.Power4;
ht.Linear;
ht.Quad;
ht.Cubic;
ht.Quart;
ht.Quint;
ht.Strong;
ht.Elastic;
ht.Back;
ht.SteppedEase;
ht.Bounce;
ht.Sine;
ht.Expo;
ht.Circ;/*!
 * CSSPlugin 3.13.0
 * https://gsap.com
 *
 * Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var bd, _i, Fo, Zc, Qi, wd, ef, ky = function () {
        return typeof window < "u"
    }, ci = {}, Gi = 180 / Math.PI, Bo = Math.PI / 180, To = Math.atan2, xd = 1e8, tf = /([A-Z])/g,
    Ty = /(left|right|width|margin|padding|x)/i, Ey = /[\s,\(]\S/,
    Vn = {autoAlpha: "opacity,visibility", scale: "scaleX,scaleY", alpha: "opacity"}, cc = function (e, t) {
        return t.set(t.t, t.p, Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u, t)
    }, Oy = function (e, t) {
        return t.set(t.t, t.p, e === 1 ? t.e : Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u, t)
    }, Cy = function (e, t) {
        return t.set(t.t, t.p, e ? Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u : t.b, t)
    }, Ay = function (e, t) {
        var r = t.s + t.c * e;
        t.set(t.t, t.p, ~~(r + (r < 0 ? -.5 : .5)) + t.u, t)
    }, Wh = function (e, t) {
        return t.set(t.t, t.p, e ? t.e : t.b, t)
    }, Gh = function (e, t) {
        return t.set(t.t, t.p, e !== 1 ? t.b : t.e, t)
    }, Py = function (e, t, r) {
        return e.style[t] = r
    }, Dy = function (e, t, r) {
        return e.style.setProperty(t, r)
    }, Ry = function (e, t, r) {
        return e._gsap[t] = r
    }, My = function (e, t, r) {
        return e._gsap.scaleX = e._gsap.scaleY = r
    }, Ly = function (e, t, r, i, a) {
        var u = e._gsap;
        u.scaleX = u.scaleY = r, u.renderTransform(a, u)
    }, Ny = function (e, t, r, i, a) {
        var u = e._gsap;
        u[t] = r, u.renderTransform(a, u)
    }, It = "transform", Br = It + "Origin", Iy = function n(e, t) {
        var r = this, i = this.target, a = i.style, u = i._gsap;
        if (e in ci && a) {
            if (this.tfm = this.tfm || {}, e !== "transform") e = Vn[e] || e, ~e.indexOf(",") ? e.split(",").forEach(function (l) {
                return r.tfm[l] = ti(i, l)
            }) : this.tfm[e] = u.x ? u[e] : ti(i, e), e === Br && (this.tfm.zOrigin = u.zOrigin); else return Vn.transform.split(",").forEach(function (l) {
                return n.call(r, l, t)
            });
            if (this.props.indexOf(It) >= 0) return;
            u.svg && (this.svgo = i.getAttribute("data-svg-origin"), this.props.push(Br, t, "")), e = It
        }
        (a || t) && this.props.push(e, t, a[e])
    }, Yh = function (e) {
        e.translate && (e.removeProperty("translate"), e.removeProperty("scale"), e.removeProperty("rotate"))
    }, jy = function () {
        var e = this.props, t = this.target, r = t.style, i = t._gsap, a, u;
        for (a = 0; a < e.length; a += 3) e[a + 1] ? e[a + 1] === 2 ? t[e[a]](e[a + 2]) : t[e[a]] = e[a + 2] : e[a + 2] ? r[e[a]] = e[a + 2] : r.removeProperty(e[a].substr(0, 2) === "--" ? e[a] : e[a].replace(tf, "-$1").toLowerCase());
        if (this.tfm) {
            for (u in this.tfm) i[u] = this.tfm[u];
            i.svg && (i.renderTransform(), t.setAttribute("data-svg-origin", this.svgo || "")), a = ef(), (!a || !a.isStart) && !r[It] && (Yh(r), i.zOrigin && r[Br] && (r[Br] += " " + i.zOrigin + "px", i.zOrigin = 0, i.renderTransform()), i.uncache = 1)
        }
    }, Xh = function (e, t) {
        var r = {target: e, props: [], revert: jy, save: Iy};
        return e._gsap || zr.core.getCache(e), t && e.style && e.nodeType && t.split(",").forEach(function (i) {
            return r.save(i)
        }), r
    }, Kh, fc = function (e, t) {
        var r = _i.createElementNS ? _i.createElementNS((t || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), e) : _i.createElement(e);
        return r && r.style ? r : _i.createElement(e)
    }, hn = function n(e, t, r) {
        var i = getComputedStyle(e);
        return i[t] || i.getPropertyValue(t.replace(tf, "-$1").toLowerCase()) || i.getPropertyValue(t) || !r && n(e, Jo(t) || t, 1) || ""
    }, Sd = "O,Moz,ms,Ms,Webkit".split(","), Jo = function (e, t, r) {
        var i = t || Qi, a = i.style, u = 5;
        if (e in a && !r) return e;
        for (e = e.charAt(0).toUpperCase() + e.substr(1); u-- && !(Sd[u] + e in a);) ;
        return u < 0 ? null : (u === 3 ? "ms" : u >= 0 ? Sd[u] : "") + e
    }, dc = function () {
        ky() && window.document && (bd = window, _i = bd.document, Fo = _i.documentElement, Qi = fc("div") || {style: {}}, fc("div"), It = Jo(It), Br = It + "Origin", Qi.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0", Kh = !!Jo("perspective"), ef = zr.core.reverting, Zc = 1)
    }, kd = function (e) {
        var t = e.ownerSVGElement, r = fc("svg", t && t.getAttribute("xmlns") || "http://www.w3.org/2000/svg"),
            i = e.cloneNode(!0), a;
        i.style.display = "block", r.appendChild(i), Fo.appendChild(r);
        try {
            a = i.getBBox()
        } catch {
        }
        return r.removeChild(i), Fo.removeChild(r), a
    }, Td = function (e, t) {
        for (var r = t.length; r--;) if (e.hasAttribute(t[r])) return e.getAttribute(t[r])
    }, Jh = function (e) {
        var t, r;
        try {
            t = e.getBBox()
        } catch {
            t = kd(e), r = 1
        }
        return t && (t.width || t.height) || r || (t = kd(e)), t && !t.width && !t.x && !t.y ? {
            x: +Td(e, ["x", "cx", "x1"]) || 0,
            y: +Td(e, ["y", "cy", "y1"]) || 0,
            width: 0,
            height: 0
        } : t
    }, Qh = function (e) {
        return !!(e.getCTM && (!e.parentNode || e.ownerSVGElement) && Jh(e))
    }, fo = function (e, t) {
        if (t) {
            var r = e.style, i;
            t in ci && t !== Br && (t = It), r.removeProperty ? (i = t.substr(0, 2), (i === "ms" || t.substr(0, 6) === "webkit") && (t = "-" + t), r.removeProperty(i === "--" ? t : t.replace(tf, "-$1").toLowerCase())) : r.removeAttribute(t)
        }
    }, bi = function (e, t, r, i, a, u) {
        var l = new Fr(e._pt, t, r, 0, 1, u ? Gh : Wh);
        return e._pt = l, l.b = i, l.e = a, e._props.push(r), l
    }, Ed = {deg: 1, rad: 1, turn: 1}, Fy = {grid: 1, flex: 1}, Ai = function n(e, t, r, i) {
        var a = parseFloat(r) || 0, u = (r + "").trim().substr((a + "").length) || "px", l = Qi.style, f = Ty.test(t),
            p = e.tagName.toLowerCase() === "svg", h = (p ? "client" : "offset") + (f ? "Width" : "Height"), T = 100,
            A = i === "px", C = i === "%", x, v, k, P;
        if (i === u || !a || Ed[i] || Ed[u]) return a;
        if (u !== "px" && !A && (a = n(e, t, r, "px")), P = e.getCTM && Qh(e), (C || u === "%") && (ci[t] || ~t.indexOf("adius"))) return x = P ? e.getBBox()[f ? "width" : "height"] : e[h], $t(C ? a / x * T : a / 100 * x);
        if (l[f ? "width" : "height"] = T + (A ? u : i), v = i !== "rem" && ~t.indexOf("adius") || i === "em" && e.appendChild && !p ? e : e.parentNode, P && (v = (e.ownerSVGElement || {}).parentNode), (!v || v === _i || !v.appendChild) && (v = _i.body), k = v._gsap, k && C && k.width && f && k.time === Jr.time && !k.uncache) return $t(a / k.width * T);
        if (C && (t === "height" || t === "width")) {
            var E = e.style[t];
            e.style[t] = T + i, x = e[h], E ? e.style[t] = E : fo(e, t)
        } else (C || u === "%") && !Fy[hn(v, "display")] && (l.position = hn(e, "position")), v === e && (l.position = "static"), v.appendChild(Qi), x = Qi[h], v.removeChild(Qi), l.position = "absolute";
        return f && C && (k = to(v), k.time = Jr.time, k.width = v[h]), $t(A ? x * a / T : x && a ? T / x * a : 0)
    }, ti = function (e, t, r, i) {
        var a;
        return Zc || dc(), t in Vn && t !== "transform" && (t = Vn[t], ~t.indexOf(",") && (t = t.split(",")[0])), ci[t] && t !== "transform" ? (a = Qa(e, i), a = t !== "transformOrigin" ? a[t] : a.svg ? a.origin : Tu(hn(e, Br)) + " " + a.zOrigin + "px") : (a = e.style[t], (!a || a === "auto" || i || ~(a + "").indexOf("calc(")) && (a = ku[t] && ku[t](e, t, r) || hn(e, t) || hh(e, t) || (t === "opacity" ? 1 : 0))), r && !~(a + "").trim().indexOf(" ") ? Ai(e, t, a, r) + r : a
    }, By = function (e, t, r, i) {
        if (!r || r === "none") {
            var a = Jo(t, e, 1), u = a && hn(e, a, 1);
            u && u !== r ? (t = a, r = u) : t === "borderColor" && (r = hn(e, "borderTopColor"))
        }
        var l = new Fr(this._pt, e.style, t, 0, 1, qh), f = 0, p = 0, h, T, A, C, x, v, k, P, E, M, d, O;
        if (l.b = r, l.e = i, r += "", i += "", i.substring(0, 6) === "var(--" && (i = hn(e, i.substring(4, i.indexOf(")")))), i === "auto" && (v = e.style[t], e.style[t] = i, i = hn(e, t) || i, v ? e.style[t] = v : fo(e, t)), h = [r, i], Mh(h), r = h[0], i = h[1], A = r.match(Mo) || [], O = i.match(Mo) || [], O.length) {
            for (; T = Mo.exec(i);) k = T[0], E = i.substring(f, T.index), x ? x = (x + 1) % 5 : (E.substr(-5) === "rgba(" || E.substr(-5) === "hsla(") && (x = 1), k !== (v = A[p++] || "") && (C = parseFloat(v) || 0, d = v.substr((C + "").length), k.charAt(1) === "=" && (k = jo(C, k) + d), P = parseFloat(k), M = k.substr((P + "").length), f = Mo.lastIndex - M.length, M || (M = M || en.units[t] || d, f === i.length && (i += M, l.e += M)), d !== M && (C = Ai(e, t, v, M) || 0), l._pt = {
                _next: l._pt,
                p: E || p === 1 ? E : ",",
                s: C,
                c: P - C,
                m: x && x < 4 || t === "zIndex" ? Math.round : 0
            });
            l.c = f < i.length ? i.substring(f, i.length) : ""
        } else l.r = t === "display" && i === "none" ? Gh : Wh;
        return uh.test(i) && (l.e = 0), this._pt = l, l
    }, Od = {top: "0%", bottom: "100%", left: "0%", right: "100%", center: "50%"}, Hy = function (e) {
        var t = e.split(" "), r = t[0], i = t[1] || "50%";
        return (r === "top" || r === "bottom" || i === "left" || i === "right") && (e = r, r = i, i = e), t[0] = Od[r] || r, t[1] = Od[i] || i, t.join(" ")
    }, Vy = function (e, t) {
        if (t.tween && t.tween._time === t.tween._dur) {
            var r = t.t, i = r.style, a = t.u, u = r._gsap, l, f, p;
            if (a === "all" || a === !0) i.cssText = "", f = 1; else for (a = a.split(","), p = a.length; --p > -1;) l = a[p], ci[l] && (f = 1, l = l === "transformOrigin" ? Br : It), fo(r, l);
            f && (fo(r, It), u && (u.svg && r.removeAttribute("transform"), i.scale = i.rotate = i.translate = "none", Qa(r, 1), u.uncache = 1, Yh(i)))
        }
    }, ku = {
        clearProps: function (e, t, r, i, a) {
            if (a.data !== "isFromStart") {
                var u = e._pt = new Fr(e._pt, t, r, 0, 0, Vy);
                return u.u = i, u.pr = -10, u.tween = a, e._props.push(r), 1
            }
        }
    }, Ja = [1, 0, 0, 1, 0, 0], Zh = {}, eg = function (e) {
        return e === "matrix(1, 0, 0, 1, 0, 0)" || e === "none" || !e
    }, Cd = function (e) {
        var t = hn(e, It);
        return eg(t) ? Ja : t.substr(7).match(sh).map($t)
    }, rf = function (e, t) {
        var r = e._gsap || to(e), i = e.style, a = Cd(e), u, l, f, p;
        return r.svg && e.getAttribute("transform") ? (f = e.transform.baseVal.consolidate().matrix, a = [f.a, f.b, f.c, f.d, f.e, f.f], a.join(",") === "1,0,0,1,0,0" ? Ja : a) : (a === Ja && !e.offsetParent && e !== Fo && !r.svg && (f = i.display, i.display = "block", u = e.parentNode, (!u || !e.offsetParent && !e.getBoundingClientRect().width) && (p = 1, l = e.nextElementSibling, Fo.appendChild(e)), a = Cd(e), f ? i.display = f : fo(e, "display"), p && (l ? u.insertBefore(e, l) : u ? u.appendChild(e) : Fo.removeChild(e))), t && a.length > 6 ? [a[0], a[1], a[4], a[5], a[12], a[13]] : a)
    }, pc = function (e, t, r, i, a, u) {
        var l = e._gsap, f = a || rf(e, !0), p = l.xOrigin || 0, h = l.yOrigin || 0, T = l.xOffset || 0, A = l.yOffset || 0,
            C = f[0], x = f[1], v = f[2], k = f[3], P = f[4], E = f[5], M = t.split(" "), d = parseFloat(M[0]) || 0,
            O = parseFloat(M[1]) || 0, m, s, S, _;
        r ? f !== Ja && (s = C * k - x * v) && (S = d * (k / s) + O * (-v / s) + (v * E - k * P) / s, _ = d * (-x / s) + O * (C / s) - (C * E - x * P) / s, d = S, O = _) : (m = Jh(e), d = m.x + (~M[0].indexOf("%") ? d / 100 * m.width : d), O = m.y + (~(M[1] || M[0]).indexOf("%") ? O / 100 * m.height : O)), i || i !== !1 && l.smooth ? (P = d - p, E = O - h, l.xOffset = T + (P * C + E * v) - P, l.yOffset = A + (P * x + E * k) - E) : l.xOffset = l.yOffset = 0, l.xOrigin = d, l.yOrigin = O, l.smooth = !!i, l.origin = t, l.originIsAbsolute = !!r, e.style[Br] = "0px 0px", u && (bi(u, l, "xOrigin", p, d), bi(u, l, "yOrigin", h, O), bi(u, l, "xOffset", T, l.xOffset), bi(u, l, "yOffset", A, l.yOffset)), e.setAttribute("data-svg-origin", d + " " + O)
    }, Qa = function (e, t) {
        var r = e._gsap || new jh(e);
        if ("x" in r && !t && !r.uncache) return r;
        var i = e.style, a = r.scaleX < 0, u = "px", l = "deg", f = getComputedStyle(e), p = hn(e, Br) || "0", h, T, A, C,
            x, v, k, P, E, M, d, O, m, s, S, _, y, D, R, L, B, q, $, H, z, G, w, F, X, W, Q, ae;
        return h = T = A = v = k = P = E = M = d = 0, C = x = 1, r.svg = !!(e.getCTM && Qh(e)), f.translate && ((f.translate !== "none" || f.scale !== "none" || f.rotate !== "none") && (i[It] = (f.translate !== "none" ? "translate3d(" + (f.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") " : "") + (f.rotate !== "none" ? "rotate(" + f.rotate + ") " : "") + (f.scale !== "none" ? "scale(" + f.scale.split(" ").join(",") + ") " : "") + (f[It] !== "none" ? f[It] : "")), i.scale = i.rotate = i.translate = "none"), s = rf(e, r.svg), r.svg && (r.uncache ? (z = e.getBBox(), p = r.xOrigin - z.x + "px " + (r.yOrigin - z.y) + "px", H = "") : H = !t && e.getAttribute("data-svg-origin"), pc(e, H || p, !!H || r.originIsAbsolute, r.smooth !== !1, s)), O = r.xOrigin || 0, m = r.yOrigin || 0, s !== Ja && (D = s[0], R = s[1], L = s[2], B = s[3], h = q = s[4], T = $ = s[5], s.length === 6 ? (C = Math.sqrt(D * D + R * R), x = Math.sqrt(B * B + L * L), v = D || R ? To(R, D) * Gi : 0, E = L || B ? To(L, B) * Gi + v : 0, E && (x *= Math.abs(Math.cos(E * Bo))), r.svg && (h -= O - (O * D + m * L), T -= m - (O * R + m * B))) : (ae = s[6], W = s[7], w = s[8], F = s[9], X = s[10], Q = s[11], h = s[12], T = s[13], A = s[14], S = To(ae, X), k = S * Gi, S && (_ = Math.cos(-S), y = Math.sin(-S), H = q * _ + w * y, z = $ * _ + F * y, G = ae * _ + X * y, w = q * -y + w * _, F = $ * -y + F * _, X = ae * -y + X * _, Q = W * -y + Q * _, q = H, $ = z, ae = G), S = To(-L, X), P = S * Gi, S && (_ = Math.cos(-S), y = Math.sin(-S), H = D * _ - w * y, z = R * _ - F * y, G = L * _ - X * y, Q = B * y + Q * _, D = H, R = z, L = G), S = To(R, D), v = S * Gi, S && (_ = Math.cos(S), y = Math.sin(S), H = D * _ + R * y, z = q * _ + $ * y, R = R * _ - D * y, $ = $ * _ - q * y, D = H, q = z), k && Math.abs(k) + Math.abs(v) > 359.9 && (k = v = 0, P = 180 - P), C = $t(Math.sqrt(D * D + R * R + L * L)), x = $t(Math.sqrt($ * $ + ae * ae)), S = To(q, $), E = Math.abs(S) > 2e-4 ? S * Gi : 0, d = Q ? 1 / (Q < 0 ? -Q : Q) : 0), r.svg && (H = e.getAttribute("transform"), r.forceCSS = e.setAttribute("transform", "") || !eg(hn(e, It)), H && e.setAttribute("transform", H))), Math.abs(E) > 90 && Math.abs(E) < 270 && (a ? (C *= -1, E += v <= 0 ? 180 : -180, v += v <= 0 ? 180 : -180) : (x *= -1, E += E <= 0 ? 180 : -180)), t = t || r.uncache, r.x = h - ((r.xPercent = h && (!t && r.xPercent || (Math.round(e.offsetWidth / 2) === Math.round(-h) ? -50 : 0))) ? e.offsetWidth * r.xPercent / 100 : 0) + u, r.y = T - ((r.yPercent = T && (!t && r.yPercent || (Math.round(e.offsetHeight / 2) === Math.round(-T) ? -50 : 0))) ? e.offsetHeight * r.yPercent / 100 : 0) + u, r.z = A + u, r.scaleX = $t(C), r.scaleY = $t(x), r.rotation = $t(v) + l, r.rotationX = $t(k) + l, r.rotationY = $t(P) + l, r.skewX = E + l, r.skewY = M + l, r.transformPerspective = d + u, (r.zOrigin = parseFloat(p.split(" ")[2]) || !t && r.zOrigin || 0) && (i[Br] = Tu(p)), r.xOffset = r.yOffset = 0, r.force3D = en.force3D, r.renderTransform = r.svg ? qy : Kh ? tg : zy, r.uncache = 0, r
    }, Tu = function (e) {
        return (e = e.split(" "))[0] + " " + e[1]
    }, Pl = function (e, t, r) {
        var i = yr(t);
        return $t(parseFloat(t) + parseFloat(Ai(e, "x", r + "px", i))) + i
    }, zy = function (e, t) {
        t.z = "0px", t.rotationY = t.rotationX = "0deg", t.force3D = 0, tg(e, t)
    }, Ui = "0deg", ma = "0px", $i = ") ", tg = function (e, t) {
        var r = t || this, i = r.xPercent, a = r.yPercent, u = r.x, l = r.y, f = r.z, p = r.rotation, h = r.rotationY,
            T = r.rotationX, A = r.skewX, C = r.skewY, x = r.scaleX, v = r.scaleY, k = r.transformPerspective,
            P = r.force3D, E = r.target, M = r.zOrigin, d = "", O = P === "auto" && e && e !== 1 || P === !0;
        if (M && (T !== Ui || h !== Ui)) {
            var m = parseFloat(h) * Bo, s = Math.sin(m), S = Math.cos(m), _;
            m = parseFloat(T) * Bo, _ = Math.cos(m), u = Pl(E, u, s * _ * -M), l = Pl(E, l, -Math.sin(m) * -M), f = Pl(E, f, S * _ * -M + M)
        }
        k !== ma && (d += "perspective(" + k + $i), (i || a) && (d += "translate(" + i + "%, " + a + "%) "), (O || u !== ma || l !== ma || f !== ma) && (d += f !== ma || O ? "translate3d(" + u + ", " + l + ", " + f + ") " : "translate(" + u + ", " + l + $i), p !== Ui && (d += "rotate(" + p + $i), h !== Ui && (d += "rotateY(" + h + $i), T !== Ui && (d += "rotateX(" + T + $i), (A !== Ui || C !== Ui) && (d += "skew(" + A + ", " + C + $i), (x !== 1 || v !== 1) && (d += "scale(" + x + ", " + v + $i), E.style[It] = d || "translate(0, 0)"
    }, qy = function (e, t) {
        var r = t || this, i = r.xPercent, a = r.yPercent, u = r.x, l = r.y, f = r.rotation, p = r.skewX, h = r.skewY,
            T = r.scaleX, A = r.scaleY, C = r.target, x = r.xOrigin, v = r.yOrigin, k = r.xOffset, P = r.yOffset,
            E = r.forceCSS, M = parseFloat(u), d = parseFloat(l), O, m, s, S, _;
        f = parseFloat(f), p = parseFloat(p), h = parseFloat(h), h && (h = parseFloat(h), p += h, f += h), f || p ? (f *= Bo, p *= Bo, O = Math.cos(f) * T, m = Math.sin(f) * T, s = Math.sin(f - p) * -A, S = Math.cos(f - p) * A, p && (h *= Bo, _ = Math.tan(p - h), _ = Math.sqrt(1 + _ * _), s *= _, S *= _, h && (_ = Math.tan(h), _ = Math.sqrt(1 + _ * _), O *= _, m *= _)), O = $t(O), m = $t(m), s = $t(s), S = $t(S)) : (O = T, S = A, m = s = 0), (M && !~(u + "").indexOf("px") || d && !~(l + "").indexOf("px")) && (M = Ai(C, "x", u, "px"), d = Ai(C, "y", l, "px")), (x || v || k || P) && (M = $t(M + x - (x * O + v * s) + k), d = $t(d + v - (x * m + v * S) + P)), (i || a) && (_ = C.getBBox(), M = $t(M + i / 100 * _.width), d = $t(d + a / 100 * _.height)), _ = "matrix(" + O + "," + m + "," + s + "," + S + "," + M + "," + d + ")", C.setAttribute("transform", _), E && (C.style[It] = _)
    }, Uy = function (e, t, r, i, a) {
        var u = 360, l = ur(a), f = parseFloat(a) * (l && ~a.indexOf("rad") ? Gi : 1), p = f - i, h = i + p + "deg", T, A;
        return l && (T = a.split("_")[1], T === "short" && (p %= u, p !== p % (u / 2) && (p += p < 0 ? u : -u)), T === "cw" && p < 0 ? p = (p + u * xd) % u - ~~(p / u) * u : T === "ccw" && p > 0 && (p = (p - u * xd) % u - ~~(p / u) * u)), e._pt = A = new Fr(e._pt, t, r, i, p, Oy), A.e = h, A.u = "deg", e._props.push(r), A
    }, Ad = function (e, t) {
        for (var r in t) e[r] = t[r];
        return e
    }, $y = function (e, t, r) {
        var i = Ad({}, r._gsap), a = "perspective,force3D,transformOrigin,svgOrigin", u = r.style, l, f, p, h, T, A, C, x;
        i.svg ? (p = r.getAttribute("transform"), r.setAttribute("transform", ""), u[It] = t, l = Qa(r, 1), fo(r, It), r.setAttribute("transform", p)) : (p = getComputedStyle(r)[It], u[It] = t, l = Qa(r, 1), u[It] = p);
        for (f in ci) p = i[f], h = l[f], p !== h && a.indexOf(f) < 0 && (C = yr(p), x = yr(h), T = C !== x ? Ai(r, f, p, x) : parseFloat(p), A = parseFloat(h), e._pt = new Fr(e._pt, l, f, T, A - T, cc), e._pt.u = x || 0, e._props.push(f));
        Ad(l, i)
    };
jr("padding,margin,Width,Radius", function (n, e) {
    var t = "Top", r = "Right", i = "Bottom", a = "Left",
        u = (e < 3 ? [t, r, i, a] : [t + a, t + r, i + r, i + a]).map(function (l) {
            return e < 2 ? n + l : "border" + l + n
        });
    ku[e > 1 ? "border" + n : n] = function (l, f, p, h, T) {
        var A, C;
        if (arguments.length < 4) return A = u.map(function (x) {
            return ti(l, x, p)
        }), C = A.join(" "), C.split(A[0]).length === 5 ? A[0] : C;
        A = (h + "").split(" "), C = {}, u.forEach(function (x, v) {
            return C[x] = A[v] = A[v] || A[(v - 1) / 2 | 0]
        }), l.init(f, C, T)
    }
});
var rg = {
    name: "css", register: dc, targetTest: function (e) {
        return e.style && e.nodeType
    }, init: function (e, t, r, i, a) {
        var u = this._props, l = e.style, f = r.vars.startAt, p, h, T, A, C, x, v, k, P, E, M, d, O, m, s, S;
        Zc || dc(), this.styles = this.styles || Xh(e), S = this.styles.props, this.tween = r;
        for (v in t) if (v !== "autoRound" && (h = t[v], !(Xr[v] && Fh(v, t, r, i, e, a)))) {
            if (C = typeof h, x = ku[v], C === "function" && (h = h.call(r, i, e, a), C = typeof h), C === "string" && ~h.indexOf("random(") && (h = Ya(h)), x) x(this, e, v, h, r) && (s = 1); else if (v.substr(0, 2) === "--") p = (getComputedStyle(e).getPropertyValue(v) + "").trim(), h += "", Ti.lastIndex = 0, Ti.test(p) || (k = yr(p), P = yr(h)), P ? k !== P && (p = Ai(e, v, p, P) + P) : k && (h += k), this.add(l, "setProperty", p, h, i, a, 0, 0, v), u.push(v), S.push(v, 0, l[v]); else if (C !== "undefined") {
                if (f && v in f ? (p = typeof f[v] == "function" ? f[v].call(r, i, e, a) : f[v], ur(p) && ~p.indexOf("random(") && (p = Ya(p)), yr(p + "") || p === "auto" || (p += en.units[v] || yr(ti(e, v)) || ""), (p + "").charAt(1) === "=" && (p = ti(e, v))) : p = ti(e, v), A = parseFloat(p), E = C === "string" && h.charAt(1) === "=" && h.substr(0, 2), E && (h = h.substr(2)), T = parseFloat(h), v in Vn && (v === "autoAlpha" && (A === 1 && ti(e, "visibility") === "hidden" && T && (A = 0), S.push("visibility", 0, l.visibility), bi(this, l, "visibility", A ? "inherit" : "hidden", T ? "inherit" : "hidden", !T)), v !== "scale" && v !== "transform" && (v = Vn[v], ~v.indexOf(",") && (v = v.split(",")[0]))), M = v in ci, M) {
                    if (this.styles.save(v), C === "string" && h.substring(0, 6) === "var(--" && (h = hn(e, h.substring(4, h.indexOf(")"))), T = parseFloat(h)), d || (O = e._gsap, O.renderTransform && !t.parseTransform || Qa(e, t.parseTransform), m = t.smoothOrigin !== !1 && O.smooth, d = this._pt = new Fr(this._pt, l, It, 0, 1, O.renderTransform, O, 0, -1), d.dep = 1), v === "scale") this._pt = new Fr(this._pt, O, "scaleY", O.scaleY, (E ? jo(O.scaleY, E + T) : T) - O.scaleY || 0, cc), this._pt.u = 0, u.push("scaleY", v), v += "X"; else if (v === "transformOrigin") {
                        S.push(Br, 0, l[Br]), h = Hy(h), O.svg ? pc(e, h, 0, m, 0, this) : (P = parseFloat(h.split(" ")[2]) || 0, P !== O.zOrigin && bi(this, O, "zOrigin", O.zOrigin, P), bi(this, l, v, Tu(p), Tu(h)));
                        continue
                    } else if (v === "svgOrigin") {
                        pc(e, h, 1, m, 0, this);
                        continue
                    } else if (v in Zh) {
                        Uy(this, O, v, A, E ? jo(A, E + h) : h);
                        continue
                    } else if (v === "smoothOrigin") {
                        bi(this, O, "smooth", O.smooth, h);
                        continue
                    } else if (v === "force3D") {
                        O[v] = h;
                        continue
                    } else if (v === "transform") {
                        $y(this, h, e);
                        continue
                    }
                } else v in l || (v = Jo(v) || v);
                if (M || (T || T === 0) && (A || A === 0) && !Ey.test(h) && v in l) k = (p + "").substr((A + "").length), T || (T = 0), P = yr(h) || (v in en.units ? en.units[v] : k), k !== P && (A = Ai(e, v, p, P)), this._pt = new Fr(this._pt, M ? O : l, v, A, (E ? jo(A, E + T) : T) - A, !M && (P === "px" || v === "zIndex") && t.autoRound !== !1 ? Ay : cc), this._pt.u = P || 0, k !== P && P !== "%" && (this._pt.b = p, this._pt.r = Cy); else if (v in l) By.call(this, e, v, p, E ? E + h : h); else if (v in e) this.add(e, v, p || e[v], E ? E + h : h, i, a); else if (v !== "parseTransform") {
                    qc(v, h);
                    continue
                }
                M || (v in l ? S.push(v, 0, l[v]) : typeof e[v] == "function" ? S.push(v, 2, e[v]()) : S.push(v, 1, p || e[v])), u.push(v)
            }
        }
        s && Uh(this)
    }, render: function (e, t) {
        if (t.tween._time || !ef()) for (var r = t._pt; r;) r.r(e, r.d), r = r._next; else t.styles.revert()
    }, get: ti, aliases: Vn, getSetter: function (e, t, r) {
        var i = Vn[t];
        return i && i.indexOf(",") < 0 && (t = i), t in ci && t !== Br && (e._gsap.x || ti(e, "x")) ? r && wd === r ? t === "scale" ? My : Ry : (wd = r || {}) && (t === "scale" ? Ly : Ny) : e.style && !Hc(e.style[t]) ? Py : ~t.indexOf("-") ? Dy : Jc(e, t)
    }, core: {_removeProperty: fo, _getMatrix: rf}
};
zr.utils.checkPrefix = Jo;
zr.core.getStyleSaver = Xh;
(function (n, e, t, r) {
    var i = jr(n + "," + e + "," + t, function (a) {
        ci[a] = 1
    });
    jr(e, function (a) {
        en.units[a] = "deg", Zh[a] = 1
    }), Vn[i[13]] = n + "," + e, jr(r, function (a) {
        var u = a.split(":");
        Vn[u[1]] = i[u[0]]
    })
})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent", "rotation,rotationX,rotationY,skewX,skewY", "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");
jr("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function (n) {
    en.units[n] = "px"
});
zr.registerPlugin(rg);
var Ei = zr.registerPlugin(rg) || zr;
Ei.core.Tween;

function Wy(n, e) {
    for (var t = 0; t < e.length; t++) {
        var r = e[t];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(n, r.key, r)
    }
}

function Gy(n, e, t) {
    return e && Wy(n.prototype, e), n
}/*!
 * Observer 3.13.0
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var cr, au, Qr, wi, xi, Ho, ng, Yi, Da, ig, ii, kn, og, ag = function () {
    return cr || typeof window < "u" && (cr = window.gsap) && cr.registerPlugin && cr
}, sg = 1, No = [], at = [], qn = [], Ra = Date.now, hc = function (e, t) {
    return t
}, Yy = function () {
    var e = Da.core, t = e.bridge || {}, r = e._scrollers, i = e._proxies;
    r.push.apply(r, at), i.push.apply(i, qn), at = r, qn = i, hc = function (u, l) {
        return t[u](l)
    }
}, Oi = function (e, t) {
    return ~qn.indexOf(e) && qn[qn.indexOf(e) + 1][t]
}, Ma = function (e) {
    return !!~ig.indexOf(e)
}, Sr = function (e, t, r, i, a) {
    return e.addEventListener(t, r, {passive: i !== !1, capture: !!a})
}, xr = function (e, t, r, i) {
    return e.removeEventListener(t, r, !!i)
}, js = "scrollLeft", Fs = "scrollTop", gc = function () {
    return ii && ii.isPressed || at.cache++
}, Eu = function (e, t) {
    var r = function i(a) {
        if (a || a === 0) {
            sg && (Qr.history.scrollRestoration = "manual");
            var u = ii && ii.isPressed;
            a = i.v = Math.round(a) || (ii && ii.iOS ? 1 : 0), e(a), i.cacheID = at.cache, u && hc("ss", a)
        } else (t || at.cache !== i.cacheID || hc("ref")) && (i.cacheID = at.cache, i.v = e());
        return i.v + i.offset
    };
    return r.offset = 0, e && r
}, Cr = {
    s: js, p: "left", p2: "Left", os: "right", os2: "Right", d: "width", d2: "Width", a: "x", sc: Eu(function (n) {
        return arguments.length ? Qr.scrollTo(n, nr.sc()) : Qr.pageXOffset || wi[js] || xi[js] || Ho[js] || 0
    })
}, nr = {
    s: Fs,
    p: "top",
    p2: "Top",
    os: "bottom",
    os2: "Bottom",
    d: "height",
    d2: "Height",
    a: "y",
    op: Cr,
    sc: Eu(function (n) {
        return arguments.length ? Qr.scrollTo(Cr.sc(), n) : Qr.pageYOffset || wi[Fs] || xi[Fs] || Ho[Fs] || 0
    })
}, Rr = function (e, t) {
    return (t && t._ctx && t._ctx.selector || cr.utils.toArray)(e)[0] || (typeof e == "string" && cr.config().nullTargetWarn !== !1 ? console.warn("Element not found:", e) : null)
}, Xy = function (e, t) {
    for (var r = t.length; r--;) if (t[r] === e || t[r].contains(e)) return !0;
    return !1
}, Pi = function (e, t) {
    var r = t.s, i = t.sc;
    Ma(e) && (e = wi.scrollingElement || xi);
    var a = at.indexOf(e), u = i === nr.sc ? 1 : 2;
    !~a && (a = at.push(e) - 1), at[a + u] || Sr(e, "scroll", gc);
    var l = at[a + u], f = l || (at[a + u] = Eu(Oi(e, r), !0) || (Ma(e) ? i : Eu(function (p) {
        return arguments.length ? e[r] = p : e[r]
    })));
    return f.target = e, l || (f.smooth = cr.getProperty(e, "scrollBehavior") === "smooth"), f
}, vc = function (e, t, r) {
    var i = e, a = e, u = Ra(), l = u, f = t || 50, p = Math.max(500, f * 3), h = function (x, v) {
        var k = Ra();
        v || k - u > f ? (a = i, i = x, l = u, u = k) : r ? i += x : i = a + (x - a) / (k - l) * (u - l)
    }, T = function () {
        a = i = r ? 0 : i, l = u = 0
    }, A = function (x) {
        var v = l, k = a, P = Ra();
        return (x || x === 0) && x !== i && h(x), u === l || P - l > p ? 0 : (i + (r ? k : -k)) / ((r ? P : u) - v) * 1e3
    };
    return {update: h, reset: T, getVelocity: A}
}, ya = function (e, t) {
    return t && !e._gsapAllow && e.preventDefault(), e.changedTouches ? e.changedTouches[0] : e
}, Pd = function (e) {
    var t = Math.max.apply(Math, e), r = Math.min.apply(Math, e);
    return Math.abs(t) >= Math.abs(r) ? t : r
}, ug = function () {
    Da = cr.core.globals().ScrollTrigger, Da && Da.core && Yy()
}, lg = function (e) {
    return cr = e || ag(), !au && cr && typeof document < "u" && document.body && (Qr = window, wi = document, xi = wi.documentElement, Ho = wi.body, ig = [Qr, wi, xi, Ho], cr.utils.clamp, og = cr.core.context || function () {
    }, Yi = "onpointerenter" in Ho ? "pointer" : "mouse", ng = Wt.isTouch = Qr.matchMedia && Qr.matchMedia("(hover: none), (pointer: coarse)").matches ? 1 : "ontouchstart" in Qr || navigator.maxTouchPoints > 0 || navigator.msMaxTouchPoints > 0 ? 2 : 0, kn = Wt.eventTypes = ("ontouchstart" in xi ? "touchstart,touchmove,touchcancel,touchend" : "onpointerdown" in xi ? "pointerdown,pointermove,pointercancel,pointerup" : "mousedown,mousemove,mouseup,mouseup").split(","), setTimeout(function () {
        return sg = 0
    }, 500), ug(), au = 1), au
};
Cr.op = nr;
at.cache = 0;
var Wt = (function () {
    function n(t) {
        this.init(t)
    }

    var e = n.prototype;
    return e.init = function (r) {
        au || lg(cr) || console.warn("Please gsap.registerPlugin(Observer)"), Da || ug();
        var i = r.tolerance, a = r.dragMinimum, u = r.type, l = r.target, f = r.lineHeight, p = r.debounce,
            h = r.preventDefault, T = r.onStop, A = r.onStopDelay, C = r.ignore, x = r.wheelSpeed, v = r.event,
            k = r.onDragStart, P = r.onDragEnd, E = r.onDrag, M = r.onPress, d = r.onRelease, O = r.onRight,
            m = r.onLeft, s = r.onUp, S = r.onDown, _ = r.onChangeX, y = r.onChangeY, D = r.onChange, R = r.onToggleX,
            L = r.onToggleY, B = r.onHover, q = r.onHoverEnd, $ = r.onMove, H = r.ignoreCheck, z = r.isNormalizer,
            G = r.onGestureStart, w = r.onGestureEnd, F = r.onWheel, X = r.onEnable, W = r.onDisable, Q = r.onClick,
            ae = r.scrollSpeed, K = r.capture, le = r.allowClicks, Z = r.lockAxis, oe = r.onLockAxis;
        this.target = l = Rr(l) || xi, this.vars = r, C && (C = cr.utils.toArray(C)), i = i || 1e-9, a = a || 0, x = x || 1, ae = ae || 1, u = u || "wheel,touch,pointer", p = p !== !1, f || (f = parseFloat(Qr.getComputedStyle(Ho).lineHeight) || 22);
        var we, me, ce, ne, ge, Te, Ce, te = this, $e = 0, rt = 0, ut = r.passive || !h && r.passive !== !1,
            ye = Pi(l, Cr), ie = Pi(l, nr), fe = ye(), xe = ie(),
            re = ~u.indexOf("touch") && !~u.indexOf("pointer") && kn[0] === "pointerdown", Ee = Ma(l),
            Me = l.ownerDocument || wi, Le = [0, 0, 0], Fe = [0, 0, 0], Qe = 0, Ft = function () {
                return Qe = Ra()
            }, Ve = function (Be, vt) {
                return (te.event = Be) && C && Xy(Be.target, C) || vt && re && Be.pointerType !== "touch" || H && H(Be, vt)
            }, or = function () {
                te._vx.reset(), te._vy.reset(), me.pause(), T && T(te)
            }, pe = function () {
                var Be = te.deltaX = Pd(Le), vt = te.deltaY = Pd(Fe), Oe = Math.abs(Be) >= i, Ue = Math.abs(vt) >= i;
                D && (Oe || Ue) && D(te, Be, vt, Le, Fe), Oe && (O && te.deltaX > 0 && O(te), m && te.deltaX < 0 && m(te), _ && _(te), R && te.deltaX < 0 != $e < 0 && R(te), $e = te.deltaX, Le[0] = Le[1] = Le[2] = 0), Ue && (S && te.deltaY > 0 && S(te), s && te.deltaY < 0 && s(te), y && y(te), L && te.deltaY < 0 != rt < 0 && L(te), rt = te.deltaY, Fe[0] = Fe[1] = Fe[2] = 0), (ne || ce) && ($ && $(te), ce && (k && ce === 1 && k(te), E && E(te), ce = 0), ne = !1), Te && !(Te = !1) && oe && oe(te), ge && (F(te), ge = !1), we = 0
            }, Ae = function (Be, vt, Oe) {
                Le[Oe] += Be, Fe[Oe] += vt, te._vx.update(Be), te._vy.update(vt), p ? we || (we = requestAnimationFrame(pe)) : pe()
            }, je = function (Be, vt) {
                Z && !Ce && (te.axis = Ce = Math.abs(Be) > Math.abs(vt) ? "x" : "y", Te = !0), Ce !== "y" && (Le[2] += Be, te._vx.update(Be, !0)), Ce !== "x" && (Fe[2] += vt, te._vy.update(vt, !0)), p ? we || (we = requestAnimationFrame(pe)) : pe()
            }, We = function (Be) {
                if (!Ve(Be, 1)) {
                    Be = ya(Be, h);
                    var vt = Be.clientX, Oe = Be.clientY, Ue = vt - te.x, He = Oe - te.y, Ye = te.isDragging;
                    te.x = vt, te.y = Oe, (Ye || (Ue || He) && (Math.abs(te.startX - vt) >= a || Math.abs(te.startY - Oe) >= a)) && (ce = Ye ? 2 : 1, Ye || (te.isDragging = !0), je(Ue, He))
                }
            }, qe = te.onPress = function (Ge) {
                Ve(Ge, 1) || Ge && Ge.button || (te.axis = Ce = null, me.pause(), te.isPressed = !0, Ge = ya(Ge), $e = rt = 0, te.startX = te.x = Ge.clientX, te.startY = te.y = Ge.clientY, te._vx.reset(), te._vy.reset(), Sr(z ? l : Me, kn[1], We, ut, !0), te.deltaX = te.deltaY = 0, M && M(te))
            }, Ne = te.onRelease = function (Ge) {
                if (!Ve(Ge, 1)) {
                    xr(z ? l : Me, kn[1], We, !0);
                    var Be = !isNaN(te.y - te.startY), vt = te.isDragging,
                        Oe = vt && (Math.abs(te.x - te.startX) > 3 || Math.abs(te.y - te.startY) > 3), Ue = ya(Ge);
                    !Oe && Be && (te._vx.reset(), te._vy.reset(), h && le && cr.delayedCall(.08, function () {
                        if (Ra() - Qe > 300 && !Ge.defaultPrevented) {
                            if (Ge.target.click) Ge.target.click(); else if (Me.createEvent) {
                                var He = Me.createEvent("MouseEvents");
                                He.initMouseEvent("click", !0, !0, Qr, 1, Ue.screenX, Ue.screenY, Ue.clientX, Ue.clientY, !1, !1, !1, !1, 0, null), Ge.target.dispatchEvent(He)
                            }
                        }
                    })), te.isDragging = te.isGesturing = te.isPressed = !1, T && vt && !z && me.restart(!0), ce && pe(), P && vt && P(te), d && d(te, Oe)
                }
            }, Ze = function (Be) {
                return Be.touches && Be.touches.length > 1 && (te.isGesturing = !0) && G(Be, te.isDragging)
            }, _t = function () {
                return (te.isGesturing = !1) || w(te)
            }, Dt = function (Be) {
                if (!Ve(Be)) {
                    var vt = ye(), Oe = ie();
                    Ae((vt - fe) * ae, (Oe - xe) * ae, 1), fe = vt, xe = Oe, T && me.restart(!0)
                }
            }, dt = function (Be) {
                if (!Ve(Be)) {
                    Be = ya(Be, h), F && (ge = !0);
                    var vt = (Be.deltaMode === 1 ? f : Be.deltaMode === 2 ? Qr.innerHeight : 1) * x;
                    Ae(Be.deltaX * vt, Be.deltaY * vt, 0), T && !z && me.restart(!0)
                }
            }, Bt = function (Be) {
                if (!Ve(Be)) {
                    var vt = Be.clientX, Oe = Be.clientY, Ue = vt - te.x, He = Oe - te.y;
                    te.x = vt, te.y = Oe, ne = !0, T && me.restart(!0), (Ue || He) && je(Ue, He)
                }
            }, kt = function (Be) {
                te.event = Be, B(te)
            }, gt = function (Be) {
                te.event = Be, q(te)
            }, dr = function (Be) {
                return Ve(Be) || ya(Be, h) && Q(te)
            };
        me = te._dc = cr.delayedCall(A || .25, or).pause(), te.deltaX = te.deltaY = 0, te._vx = vc(0, 50, !0), te._vy = vc(0, 50, !0), te.scrollX = ye, te.scrollY = ie, te.isDragging = te.isGesturing = te.isPressed = !1, og(this), te.enable = function (Ge) {
            return te.isEnabled || (Sr(Ee ? Me : l, "scroll", gc), u.indexOf("scroll") >= 0 && Sr(Ee ? Me : l, "scroll", Dt, ut, K), u.indexOf("wheel") >= 0 && Sr(l, "wheel", dt, ut, K), (u.indexOf("touch") >= 0 && ng || u.indexOf("pointer") >= 0) && (Sr(l, kn[0], qe, ut, K), Sr(Me, kn[2], Ne), Sr(Me, kn[3], Ne), le && Sr(l, "click", Ft, !0, !0), Q && Sr(l, "click", dr), G && Sr(Me, "gesturestart", Ze), w && Sr(Me, "gestureend", _t), B && Sr(l, Yi + "enter", kt), q && Sr(l, Yi + "leave", gt), $ && Sr(l, Yi + "move", Bt)), te.isEnabled = !0, te.isDragging = te.isGesturing = te.isPressed = ne = ce = !1, te._vx.reset(), te._vy.reset(), fe = ye(), xe = ie(), Ge && Ge.type && qe(Ge), X && X(te)), te
        }, te.disable = function () {
            te.isEnabled && (No.filter(function (Ge) {
                return Ge !== te && Ma(Ge.target)
            }).length || xr(Ee ? Me : l, "scroll", gc), te.isPressed && (te._vx.reset(), te._vy.reset(), xr(z ? l : Me, kn[1], We, !0)), xr(Ee ? Me : l, "scroll", Dt, K), xr(l, "wheel", dt, K), xr(l, kn[0], qe, K), xr(Me, kn[2], Ne), xr(Me, kn[3], Ne), xr(l, "click", Ft, !0), xr(l, "click", dr), xr(Me, "gesturestart", Ze), xr(Me, "gestureend", _t), xr(l, Yi + "enter", kt), xr(l, Yi + "leave", gt), xr(l, Yi + "move", Bt), te.isEnabled = te.isPressed = te.isDragging = !1, W && W(te))
        }, te.kill = te.revert = function () {
            te.disable();
            var Ge = No.indexOf(te);
            Ge >= 0 && No.splice(Ge, 1), ii === te && (ii = 0)
        }, No.push(te), z && Ma(l) && (ii = te), te.enable(v)
    }, Gy(n, [{
        key: "velocityX", get: function () {
            return this._vx.getVelocity()
        }
    }, {
        key: "velocityY", get: function () {
            return this._vy.getVelocity()
        }
    }]), n
})();
Wt.version = "3.13.0";
Wt.create = function (n) {
    return new Wt(n)
};
Wt.register = lg;
Wt.getAll = function () {
    return No.slice()
};
Wt.getById = function (n) {
    return No.filter(function (e) {
        return e.vars.id === n
    })[0]
};
ag() && cr.registerPlugin(Wt);/*!
 * ScrollTrigger 3.13.0
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var Re, Co, ot, At, Kr, xt, nf, Ou, Za, La, Sa, Bs, gr, Wu, mc, Tr, Dd, Rd, Ao, cg, Dl, fg, kr, yc, dg, pg, mi, _c, of,
    Vo, af, Cu, bc, Rl, Hs = 1, vr = Date.now, Ml = vr(), vn = 0, ka = 0, Md = function (e, t, r) {
        var i = Gr(e) && (e.substr(0, 6) === "clamp(" || e.indexOf("max") > -1);
        return r["_" + t + "Clamp"] = i, i ? e.substr(6, e.length - 7) : e
    }, Ld = function (e, t) {
        return t && (!Gr(e) || e.substr(0, 6) !== "clamp(") ? "clamp(" + e + ")" : e
    }, Ky = function n() {
        return ka && requestAnimationFrame(n)
    }, Nd = function () {
        return Wu = 1
    }, Id = function () {
        return Wu = 0
    }, Fn = function (e) {
        return e
    }, Ta = function (e) {
        return Math.round(e * 1e5) / 1e5 || 0
    }, hg = function () {
        return typeof window < "u"
    }, gg = function () {
        return Re || hg() && (Re = window.gsap) && Re.registerPlugin && Re
    }, po = function (e) {
        return !!~nf.indexOf(e)
    }, vg = function (e) {
        return (e === "Height" ? af : ot["inner" + e]) || Kr["client" + e] || xt["client" + e]
    }, mg = function (e) {
        return Oi(e, "getBoundingClientRect") || (po(e) ? function () {
            return fu.width = ot.innerWidth, fu.height = af, fu
        } : function () {
            return ni(e)
        })
    }, Jy = function (e, t, r) {
        var i = r.d, a = r.d2, u = r.a;
        return (u = Oi(e, "getBoundingClientRect")) ? function () {
            return u()[i]
        } : function () {
            return (t ? vg(a) : e["client" + a]) || 0
        }
    }, Qy = function (e, t) {
        return !t || ~qn.indexOf(e) ? mg(e) : function () {
            return fu
        }
    }, zn = function (e, t) {
        var r = t.s, i = t.d2, a = t.d, u = t.a;
        return Math.max(0, (r = "scroll" + i) && (u = Oi(e, r)) ? u() - mg(e)()[a] : po(e) ? (Kr[r] || xt[r]) - vg(i) : e[r] - e["offset" + i])
    }, Vs = function (e, t) {
        for (var r = 0; r < Ao.length; r += 3) (!t || ~t.indexOf(Ao[r + 1])) && e(Ao[r], Ao[r + 1], Ao[r + 2])
    }, Gr = function (e) {
        return typeof e == "string"
    }, _r = function (e) {
        return typeof e == "function"
    }, Ea = function (e) {
        return typeof e == "number"
    }, Xi = function (e) {
        return typeof e == "object"
    }, _a = function (e, t, r) {
        return e && e.progress(t ? 0 : 1) && r && e.pause()
    }, Ll = function (e, t) {
        if (e.enabled) {
            var r = e._ctx ? e._ctx.add(function () {
                return t(e)
            }) : t(e);
            r && r.totalTime && (e.callbackAnimation = r)
        }
    }, Eo = Math.abs, yg = "left", _g = "top", sf = "right", uf = "bottom", oo = "width", ao = "height", Na = "Right",
    Ia = "Left", ja = "Top", Fa = "Bottom", Xt = "padding", ln = "margin", Qo = "Width", lf = "Height", rr = "px",
    cn = function (e) {
        return ot.getComputedStyle(e)
    }, Zy = function (e) {
        var t = cn(e).position;
        e.style.position = t === "absolute" || t === "fixed" ? t : "relative"
    }, jd = function (e, t) {
        for (var r in t) r in e || (e[r] = t[r]);
        return e
    }, ni = function (e, t) {
        var r = t && cn(e)[mc] !== "matrix(1, 0, 0, 1, 0, 0)" && Re.to(e, {
            x: 0,
            y: 0,
            xPercent: 0,
            yPercent: 0,
            rotation: 0,
            rotationX: 0,
            rotationY: 0,
            scale: 1,
            skewX: 0,
            skewY: 0
        }).progress(1), i = e.getBoundingClientRect();
        return r && r.progress(0).kill(), i
    }, Au = function (e, t) {
        var r = t.d2;
        return e["offset" + r] || e["client" + r] || 0
    }, bg = function (e) {
        var t = [], r = e.labels, i = e.duration(), a;
        for (a in r) t.push(r[a] / i);
        return t
    }, e_ = function (e) {
        return function (t) {
            return Re.utils.snap(bg(e), t)
        }
    }, cf = function (e) {
        var t = Re.utils.snap(e), r = Array.isArray(e) && e.slice(0).sort(function (i, a) {
            return i - a
        });
        return r ? function (i, a, u) {
            u === void 0 && (u = .001);
            var l;
            if (!a) return t(i);
            if (a > 0) {
                for (i -= u, l = 0; l < r.length; l++) if (r[l] >= i) return r[l];
                return r[l - 1]
            } else for (l = r.length, i += u; l--;) if (r[l] <= i) return r[l];
            return r[0]
        } : function (i, a, u) {
            u === void 0 && (u = .001);
            var l = t(i);
            return !a || Math.abs(l - i) < u || l - i < 0 == a < 0 ? l : t(a < 0 ? i - e : i + e)
        }
    }, t_ = function (e) {
        return function (t, r) {
            return cf(bg(e))(t, r.direction)
        }
    }, zs = function (e, t, r, i) {
        return r.split(",").forEach(function (a) {
            return e(t, a, i)
        })
    }, sr = function (e, t, r, i, a) {
        return e.addEventListener(t, r, {passive: !i, capture: !!a})
    }, ar = function (e, t, r, i) {
        return e.removeEventListener(t, r, !!i)
    }, qs = function (e, t, r) {
        r = r && r.wheelHandler, r && (e(t, "wheel", r), e(t, "touchmove", r))
    }, Fd = {startColor: "green", endColor: "red", indent: 0, fontSize: "16px", fontWeight: "normal"},
    Us = {toggleActions: "play", anticipatePin: 0}, Pu = {top: 0, left: 0, center: .5, bottom: 1, right: 1},
    su = function (e, t) {
        if (Gr(e)) {
            var r = e.indexOf("="), i = ~r ? +(e.charAt(r - 1) + 1) * parseFloat(e.substr(r + 1)) : 0;
            ~r && (e.indexOf("%") > r && (i *= t / 100), e = e.substr(0, r - 1)), e = i + (e in Pu ? Pu[e] * t : ~e.indexOf("%") ? parseFloat(e) * t / 100 : parseFloat(e) || 0)
        }
        return e
    }, $s = function (e, t, r, i, a, u, l, f) {
        var p = a.startColor, h = a.endColor, T = a.fontSize, A = a.indent, C = a.fontWeight, x = At.createElement("div"),
            v = po(r) || Oi(r, "pinType") === "fixed", k = e.indexOf("scroller") !== -1, P = v ? xt : r,
            E = e.indexOf("start") !== -1, M = E ? p : h,
            d = "border-color:" + M + ";font-size:" + T + ";color:" + M + ";font-weight:" + C + ";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";
        return d += "position:" + ((k || f) && v ? "fixed;" : "absolute;"), (k || f || !v) && (d += (i === nr ? sf : uf) + ":" + (u + parseFloat(A)) + "px;"), l && (d += "box-sizing:border-box;text-align:left;width:" + l.offsetWidth + "px;"), x._isStart = E, x.setAttribute("class", "gsap-marker-" + e + (t ? " marker-" + t : "")), x.style.cssText = d, x.innerText = t || t === 0 ? e + "-" + t : e, P.children[0] ? P.insertBefore(x, P.children[0]) : P.appendChild(x), x._offset = x["offset" + i.op.d2], uu(x, 0, i, E), x
    }, uu = function (e, t, r, i) {
        var a = {display: "block"}, u = r[i ? "os2" : "p2"], l = r[i ? "p2" : "os2"];
        e._isFlipped = i, a[r.a + "Percent"] = i ? -100 : 0, a[r.a] = i ? "1px" : 0, a["border" + u + Qo] = 1, a["border" + l + Qo] = 0, a[r.p] = t + "px", Re.set(e, a)
    }, it = [], wc = {}, es, Bd = function () {
        return vr() - vn > 34 && (es || (es = requestAnimationFrame(si)))
    }, Oo = function () {
        (!kr || !kr.isPressed || kr.startX > xt.clientWidth) && (at.cache++, kr ? es || (es = requestAnimationFrame(si)) : si(), vn || go("scrollStart"), vn = vr())
    }, Nl = function () {
        pg = ot.innerWidth, dg = ot.innerHeight
    }, Oa = function (e) {
        at.cache++, (e === !0 || !gr && !fg && !At.fullscreenElement && !At.webkitFullscreenElement && (!yc || pg !== ot.innerWidth || Math.abs(ot.innerHeight - dg) > ot.innerHeight * .25)) && Ou.restart(!0)
    }, ho = {}, r_ = [], wg = function n() {
        return ar(st, "scrollEnd", n) || Zi(!0)
    }, go = function (e) {
        return ho[e] && ho[e].map(function (t) {
            return t()
        }) || r_
    }, Wr = [], xg = function (e) {
        for (var t = 0; t < Wr.length; t += 5) (!e || Wr[t + 4] && Wr[t + 4].query === e) && (Wr[t].style.cssText = Wr[t + 1], Wr[t].getBBox && Wr[t].setAttribute("transform", Wr[t + 2] || ""), Wr[t + 3].uncache = 1)
    }, ff = function (e, t) {
        var r;
        for (Tr = 0; Tr < it.length; Tr++) r = it[Tr], r && (!t || r._ctx === t) && (e ? r.kill(1) : r.revert(!0, !0));
        Cu = !0, t && xg(t), t || go("revert")
    }, Sg = function (e, t) {
        at.cache++, (t || !Er) && at.forEach(function (r) {
            return _r(r) && r.cacheID++ && (r.rec = 0)
        }), Gr(e) && (ot.history.scrollRestoration = of = e)
    }, Er, so = 0, Hd, n_ = function () {
        if (Hd !== so) {
            var e = Hd = so;
            requestAnimationFrame(function () {
                return e === so && Zi(!0)
            })
        }
    }, kg = function () {
        xt.appendChild(Vo), af = !kr && Vo.offsetHeight || ot.innerHeight, xt.removeChild(Vo)
    }, Vd = function (e) {
        return Za(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function (t) {
            return t.style.display = e ? "none" : "block"
        })
    }, Zi = function (e, t) {
        if (Kr = At.documentElement, xt = At.body, nf = [ot, At, Kr, xt], vn && !e && !Cu) {
            sr(st, "scrollEnd", wg);
            return
        }
        kg(), Er = st.isRefreshing = !0, at.forEach(function (i) {
            return _r(i) && ++i.cacheID && (i.rec = i())
        });
        var r = go("refreshInit");
        cg && st.sort(), t || ff(), at.forEach(function (i) {
            _r(i) && (i.smooth && (i.target.style.scrollBehavior = "auto"), i(0))
        }), it.slice(0).forEach(function (i) {
            return i.refresh()
        }), Cu = !1, it.forEach(function (i) {
            if (i._subPinOffset && i.pin) {
                var a = i.vars.horizontal ? "offsetWidth" : "offsetHeight", u = i.pin[a];
                i.revert(!0, 1), i.adjustPinSpacing(i.pin[a] - u), i.refresh()
            }
        }), bc = 1, Vd(!0), it.forEach(function (i) {
            var a = zn(i.scroller, i._dir), u = i.vars.end === "max" || i._endClamp && i.end > a,
                l = i._startClamp && i.start >= a;
            (u || l) && i.setPositions(l ? a - 1 : i.start, u ? Math.max(l ? a : i.start + 1, a) : i.end, !0)
        }), Vd(!1), bc = 0, r.forEach(function (i) {
            return i && i.render && i.render(-1)
        }), at.forEach(function (i) {
            _r(i) && (i.smooth && requestAnimationFrame(function () {
                return i.target.style.scrollBehavior = "smooth"
            }), i.rec && i(i.rec))
        }), Sg(of, 1), Ou.pause(), so++, Er = 2, si(2), it.forEach(function (i) {
            return _r(i.vars.onRefresh) && i.vars.onRefresh(i)
        }), Er = st.isRefreshing = !1, go("refresh")
    }, xc = 0, lu = 1, Ba, si = function (e) {
        if (e === 2 || !Er && !Cu) {
            st.isUpdating = !0, Ba && Ba.update(0);
            var t = it.length, r = vr(), i = r - Ml >= 50, a = t && it[0].scroll();
            if (lu = xc > a ? -1 : 1, Er || (xc = a), i && (vn && !Wu && r - vn > 200 && (vn = 0, go("scrollEnd")), Sa = Ml, Ml = r), lu < 0) {
                for (Tr = t; Tr-- > 0;) it[Tr] && it[Tr].update(0, i);
                lu = 1
            } else for (Tr = 0; Tr < t; Tr++) it[Tr] && it[Tr].update(0, i);
            st.isUpdating = !1
        }
        es = 0
    },
    Sc = [yg, _g, uf, sf, ln + Fa, ln + Na, ln + ja, ln + Ia, "display", "flexShrink", "float", "zIndex", "gridColumnStart", "gridColumnEnd", "gridRowStart", "gridRowEnd", "gridArea", "justifySelf", "alignSelf", "placeSelf", "order"],
    cu = Sc.concat([oo, ao, "boxSizing", "max" + Qo, "max" + lf, "position", ln, Xt, Xt + ja, Xt + Na, Xt + Fa, Xt + Ia]),
    i_ = function (e, t, r) {
        zo(r);
        var i = e._gsap;
        if (i.spacerIsNative) zo(i.spacerState); else if (e._gsap.swappedIn) {
            var a = t.parentNode;
            a && (a.insertBefore(e, t), a.removeChild(t))
        }
        e._gsap.swappedIn = !1
    }, Il = function (e, t, r, i) {
        if (!e._gsap.swappedIn) {
            for (var a = Sc.length, u = t.style, l = e.style, f; a--;) f = Sc[a], u[f] = r[f];
            u.position = r.position === "absolute" ? "absolute" : "relative", r.display === "inline" && (u.display = "inline-block"), l[uf] = l[sf] = "auto", u.flexBasis = r.flexBasis || "auto", u.overflow = "visible", u.boxSizing = "border-box", u[oo] = Au(e, Cr) + rr, u[ao] = Au(e, nr) + rr, u[Xt] = l[ln] = l[_g] = l[yg] = "0", zo(i), l[oo] = l["max" + Qo] = r[oo], l[ao] = l["max" + lf] = r[ao], l[Xt] = r[Xt], e.parentNode !== t && (e.parentNode.insertBefore(t, e), t.appendChild(e)), e._gsap.swappedIn = !0
        }
    }, o_ = /([A-Z])/g, zo = function (e) {
        if (e) {
            var t = e.t.style, r = e.length, i = 0, a, u;
            for ((e.t._gsap || Re.core.getCache(e.t)).uncache = 1; i < r; i += 2) u = e[i + 1], a = e[i], u ? t[a] = u : t[a] && t.removeProperty(a.replace(o_, "-$1").toLowerCase())
        }
    }, Ws = function (e) {
        for (var t = cu.length, r = e.style, i = [], a = 0; a < t; a++) i.push(cu[a], r[cu[a]]);
        return i.t = e, i
    }, a_ = function (e, t, r) {
        for (var i = [], a = e.length, u = r ? 8 : 0, l; u < a; u += 2) l = e[u], i.push(l, l in t ? t[l] : e[u + 1]);
        return i.t = e.t, i
    }, fu = {left: 0, top: 0}, zd = function (e, t, r, i, a, u, l, f, p, h, T, A, C, x) {
        _r(e) && (e = e(f)), Gr(e) && e.substr(0, 3) === "max" && (e = A + (e.charAt(4) === "=" ? su("0" + e.substr(3), r) : 0));
        var v = C ? C.time() : 0, k, P, E;
        if (C && C.seek(0), isNaN(e) || (e = +e), Ea(e)) C && (e = Re.utils.mapRange(C.scrollTrigger.start, C.scrollTrigger.end, 0, A, e)), l && uu(l, r, i, !0); else {
            _r(t) && (t = t(f));
            var M = (e || "0").split(" "), d, O, m, s;
            E = Rr(t, f) || xt, d = ni(E) || {}, (!d || !d.left && !d.top) && cn(E).display === "none" && (s = E.style.display, E.style.display = "block", d = ni(E), s ? E.style.display = s : E.style.removeProperty("display")), O = su(M[0], d[i.d]), m = su(M[1] || "0", r), e = d[i.p] - p[i.p] - h + O + a - m, l && uu(l, m, i, r - m < 20 || l._isStart && m > 20), r -= r - m
        }
        if (x && (f[x] = e || -.001, e < 0 && (e = 0)), u) {
            var S = e + r, _ = u._isStart;
            k = "scroll" + i.d2, uu(u, S, i, _ && S > 20 || !_ && (T ? Math.max(xt[k], Kr[k]) : u.parentNode[k]) <= S + 1), T && (p = ni(l), T && (u.style[i.op.p] = p[i.op.p] - i.op.m - u._offset + rr))
        }
        return C && E && (k = ni(E), C.seek(A), P = ni(E), C._caScrollDist = k[i.p] - P[i.p], e = e / C._caScrollDist * A), C && C.seek(v), C ? e : Math.round(e)
    }, s_ = /(webkit|moz|length|cssText|inset)/i, qd = function (e, t, r, i) {
        if (e.parentNode !== t) {
            var a = e.style, u, l;
            if (t === xt) {
                e._stOrig = a.cssText, l = cn(e);
                for (u in l) !+u && !s_.test(u) && l[u] && typeof a[u] == "string" && u !== "0" && (a[u] = l[u]);
                a.top = r, a.left = i
            } else a.cssText = e._stOrig;
            Re.core.getCache(e).uncache = 1, t.appendChild(e)
        }
    }, Tg = function (e, t, r) {
        var i = t, a = i;
        return function (u) {
            var l = Math.round(e());
            return l !== i && l !== a && Math.abs(l - i) > 3 && Math.abs(l - a) > 3 && (u = l, r && r()), a = i, i = Math.round(u), i
        }
    }, Gs = function (e, t, r) {
        var i = {};
        i[t.p] = "+=" + r, Re.set(e, i)
    }, Ud = function (e, t) {
        var r = Pi(e, t), i = "_scroll" + t.p2, a = function u(l, f, p, h, T) {
            var A = u.tween, C = f.onComplete, x = {};
            p = p || r();
            var v = Tg(r, p, function () {
                A.kill(), u.tween = 0
            });
            return T = h && T || 0, h = h || l - p, A && A.kill(), f[i] = l, f.inherit = !1, f.modifiers = x, x[i] = function () {
                return v(p + h * A.ratio + T * A.ratio * A.ratio)
            }, f.onUpdate = function () {
                at.cache++, u.tween && si()
            }, f.onComplete = function () {
                u.tween = 0, C && C.call(A)
            }, A = u.tween = Re.to(e, f), A
        };
        return e[i] = r, r.wheelHandler = function () {
            return a.tween && a.tween.kill() && (a.tween = 0)
        }, sr(e, "wheel", r.wheelHandler), st.isTouch && sr(e, "touchmove", r.wheelHandler), a
    }, st = (function () {
        function n(t, r) {
            Co || n.register(Re) || console.warn("Please gsap.registerPlugin(ScrollTrigger)"), _c(this), this.init(t, r)
        }

        var e = n.prototype;
        return e.init = function (r, i) {
            if (this.progress = this.start = 0, this.vars && this.kill(!0, !0), !ka) {
                this.update = this.refresh = this.kill = Fn;
                return
            }
            r = jd(Gr(r) || Ea(r) || r.nodeType ? {trigger: r} : r, Us);
            var a = r, u = a.onUpdate, l = a.toggleClass, f = a.id, p = a.onToggle, h = a.onRefresh, T = a.scrub,
                A = a.trigger, C = a.pin, x = a.pinSpacing, v = a.invalidateOnRefresh, k = a.anticipatePin,
                P = a.onScrubComplete, E = a.onSnapComplete, M = a.once, d = a.snap, O = a.pinReparent, m = a.pinSpacer,
                s = a.containerAnimation, S = a.fastScrollEnd, _ = a.preventOverlaps,
                y = r.horizontal || r.containerAnimation && r.horizontal !== !1 ? Cr : nr, D = !T && T !== 0,
                R = Rr(r.scroller || ot), L = Re.core.getCache(R), B = po(R),
                q = ("pinType" in r ? r.pinType : Oi(R, "pinType") || B && "fixed") === "fixed",
                $ = [r.onEnter, r.onLeave, r.onEnterBack, r.onLeaveBack], H = D && r.toggleActions.split(" "),
                z = "markers" in r ? r.markers : Us.markers, G = B ? 0 : parseFloat(cn(R)["border" + y.p2 + Qo]) || 0,
                w = this, F = r.onRefreshInit && function () {
                    return r.onRefreshInit(w)
                }, X = Jy(R, B, y), W = Qy(R, B), Q = 0, ae = 0, K = 0, le = Pi(R, y), Z, oe, we, me, ce, ne, ge, Te, Ce, te,
                $e, rt, ut, ye, ie, fe, xe, re, Ee, Me, Le, Fe, Qe, Ft, Ve, or, pe, Ae, je, We, qe, Ne, Ze, _t, Dt, dt, Bt,
                kt, gt;
            if (w._startClamp = w._endClamp = !1, w._dir = y, k *= 45, w.scroller = R, w.scroll = s ? s.time.bind(s) : le, me = le(), w.vars = r, i = i || r.animation, "refreshPriority" in r && (cg = 1, r.refreshPriority === -9999 && (Ba = w)), L.tweenScroll = L.tweenScroll || {
                top: Ud(R, nr),
                left: Ud(R, Cr)
            }, w.tweenTo = Z = L.tweenScroll[y.p], w.scrubDuration = function (Oe) {
                Ze = Ea(Oe) && Oe, Ze ? Ne ? Ne.duration(Oe) : Ne = Re.to(i, {
                    ease: "expo",
                    totalProgress: "+=0",
                    inherit: !1,
                    duration: Ze,
                    paused: !0,
                    onComplete: function () {
                        return P && P(w)
                    }
                }) : (Ne && Ne.progress(1).kill(), Ne = 0)
            }, i && (i.vars.lazy = !1, i._initted && !w.isReverted || i.vars.immediateRender !== !1 && r.immediateRender !== !1 && i.duration() && i.render(0, !0, !0), w.animation = i.pause(), i.scrollTrigger = w, w.scrubDuration(T), We = 0, f || (f = i.vars.id)), d && ((!Xi(d) || d.push) && (d = {snapTo: d}), "scrollBehavior" in xt.style && Re.set(B ? [xt, Kr] : R, {scrollBehavior: "auto"}), at.forEach(function (Oe) {
                return _r(Oe) && Oe.target === (B ? At.scrollingElement || Kr : R) && (Oe.smooth = !1)
            }), we = _r(d.snapTo) ? d.snapTo : d.snapTo === "labels" ? e_(i) : d.snapTo === "labelsDirectional" ? t_(i) : d.directional !== !1 ? function (Oe, Ue) {
                return cf(d.snapTo)(Oe, vr() - ae < 500 ? 0 : Ue.direction)
            } : Re.utils.snap(d.snapTo), _t = d.duration || {
                min: .1,
                max: 2
            }, _t = Xi(_t) ? La(_t.min, _t.max) : La(_t, _t), Dt = Re.delayedCall(d.delay || Ze / 2 || .1, function () {
                var Oe = le(), Ue = vr() - ae < 500, He = Z.tween;
                if ((Ue || Math.abs(w.getVelocity()) < 10) && !He && !Wu && Q !== Oe) {
                    var Ye = (Oe - ne) / ye, Yt = i && !D ? i.totalProgress() : Ye,
                        lt = Ue ? 0 : (Yt - qe) / (vr() - Sa) * 1e3 || 0,
                        Lt = Re.utils.clamp(-Ye, 1 - Ye, Eo(lt / 2) * lt / .185), Qt = Ye + (d.inertia === !1 ? 0 : Lt), Rt,
                        Ot, bt = d, Ur = bt.onStart, wt = bt.onInterrupt, pr = bt.onComplete;
                    if (Rt = we(Qt, w), Ea(Rt) || (Rt = Qt), Ot = Math.max(0, Math.round(ne + Rt * ye)), Oe <= ge && Oe >= ne && Ot !== Oe) {
                        if (He && !He._initted && He.data <= Eo(Ot - Oe)) return;
                        d.inertia === !1 && (Lt = Rt - Ye), Z(Ot, {
                            duration: _t(Eo(Math.max(Eo(Qt - Yt), Eo(Rt - Yt)) * .185 / lt / .05 || 0)),
                            ease: d.ease || "power3",
                            data: Eo(Ot - Oe),
                            onInterrupt: function () {
                                return Dt.restart(!0) && wt && wt(w)
                            },
                            onComplete: function () {
                                w.update(), Q = le(), i && !D && (Ne ? Ne.resetTo("totalProgress", Rt, i._tTime / i._tDur) : i.progress(Rt)), We = qe = i && !D ? i.totalProgress() : w.progress, E && E(w), pr && pr(w)
                            }
                        }, Oe, Lt * ye, Ot - Oe - Lt * ye), Ur && Ur(w, Z.tween)
                    }
                } else w.isActive && Q !== Oe && Dt.restart(!0)
            }).pause()), f && (wc[f] = w), A = w.trigger = Rr(A || C !== !0 && C), gt = A && A._gsap && A._gsap.stRevert, gt && (gt = gt(w)), C = C === !0 ? A : Rr(C), Gr(l) && (l = {
                targets: A,
                className: l
            }), C && (x === !1 || x === ln || (x = !x && C.parentNode && C.parentNode.style && cn(C.parentNode).display === "flex" ? !1 : Xt), w.pin = C, oe = Re.core.getCache(C), oe.spacer ? ie = oe.pinState : (m && (m = Rr(m), m && !m.nodeType && (m = m.current || m.nativeElement), oe.spacerIsNative = !!m, m && (oe.spacerState = Ws(m))), oe.spacer = re = m || At.createElement("div"), re.classList.add("pin-spacer"), f && re.classList.add("pin-spacer-" + f), oe.pinState = ie = Ws(C)), r.force3D !== !1 && Re.set(C, {force3D: !0}), w.spacer = re = oe.spacer, je = cn(C), Ft = je[x + y.os2], Me = Re.getProperty(C), Le = Re.quickSetter(C, y.a, rr), Il(C, re, je), xe = Ws(C)), z) {
                rt = Xi(z) ? jd(z, Fd) : Fd, te = $s("scroller-start", f, R, y, rt, 0), $e = $s("scroller-end", f, R, y, rt, 0, te), Ee = te["offset" + y.op.d2];
                var dr = Rr(Oi(R, "content") || R);
                Te = this.markerStart = $s("start", f, dr, y, rt, Ee, 0, s), Ce = this.markerEnd = $s("end", f, dr, y, rt, Ee, 0, s), s && (kt = Re.quickSetter([Te, Ce], y.a, rr)), !q && !(qn.length && Oi(R, "fixedMarkers") === !0) && (Zy(B ? xt : R), Re.set([te, $e], {force3D: !0}), or = Re.quickSetter(te, y.a, rr), Ae = Re.quickSetter($e, y.a, rr))
            }
            if (s) {
                var Ge = s.vars.onUpdate, Be = s.vars.onUpdateParams;
                s.eventCallback("onUpdate", function () {
                    w.update(0, 0, 1), Ge && Ge.apply(s, Be || [])
                })
            }
            if (w.previous = function () {
                return it[it.indexOf(w) - 1]
            }, w.next = function () {
                return it[it.indexOf(w) + 1]
            }, w.revert = function (Oe, Ue) {
                if (!Ue) return w.kill(!0);
                var He = Oe !== !1 || !w.enabled, Ye = gr;
                He !== w.isReverted && (He && (dt = Math.max(le(), w.scroll.rec || 0), K = w.progress, Bt = i && i.progress()), Te && [Te, Ce, te, $e].forEach(function (Yt) {
                    return Yt.style.display = He ? "none" : "block"
                }), He && (gr = w, w.update(He)), C && (!O || !w.isActive) && (He ? i_(C, re, ie) : Il(C, re, cn(C), Ve)), He || w.update(He), gr = Ye, w.isReverted = He)
            }, w.refresh = function (Oe, Ue, He, Ye) {
                if (!((gr || !w.enabled) && !Ue)) {
                    if (C && Oe && vn) {
                        sr(n, "scrollEnd", wg);
                        return
                    }
                    !Er && F && F(w), gr = w, Z.tween && !He && (Z.tween.kill(), Z.tween = 0), Ne && Ne.pause(), v && i && (i.revert({kill: !1}).invalidate(), i.getChildren && i.getChildren(!0, !0, !1).forEach(function (wn) {
                        return wn.vars.immediateRender && wn.render(0, !0, !0)
                    })), w.isReverted || w.revert(!0, !0), w._subPinOffset = !1;
                    var Yt = X(), lt = W(), Lt = s ? s.duration() : zn(R, y), Qt = ye <= .01 || !ye, Rt = 0, Ot = Ye || 0,
                        bt = Xi(He) ? He.end : r.end, Ur = r.endTrigger || A,
                        wt = Xi(He) ? He.start : r.start || (r.start === 0 || !A ? 0 : C ? "0 0" : "0 100%"),
                        pr = w.pinnedContainer = r.pinnedContainer && Rr(r.pinnedContainer, w),
                        Ar = A && Math.max(0, it.indexOf(w)) || 0, Ut = Ar, Ht, Zt, Kn, Pn, er, Vt, $r, wo, Cs, Jn, on, Fi,
                        Bi;
                    for (z && Xi(He) && (Fi = Re.getProperty(te, y.p), Bi = Re.getProperty($e, y.p)); Ut-- > 0;) Vt = it[Ut], Vt.end || Vt.refresh(0, 1) || (gr = w), $r = Vt.pin, $r && ($r === A || $r === C || $r === pr) && !Vt.isReverted && (Jn || (Jn = []), Jn.unshift(Vt), Vt.revert(!0, !0)), Vt !== it[Ut] && (Ar--, Ut--);
                    for (_r(wt) && (wt = wt(w)), wt = Md(wt, "start", w), ne = zd(wt, A, Yt, y, le(), Te, te, w, lt, G, q, Lt, s, w._startClamp && "_startClamp") || (C ? -.001 : 0), _r(bt) && (bt = bt(w)), Gr(bt) && !bt.indexOf("+=") && (~bt.indexOf(" ") ? bt = (Gr(wt) ? wt.split(" ")[0] : "") + bt : (Rt = su(bt.substr(2), Yt), bt = Gr(wt) ? wt : (s ? Re.utils.mapRange(0, s.duration(), s.scrollTrigger.start, s.scrollTrigger.end, ne) : ne) + Rt, Ur = A)), bt = Md(bt, "end", w), ge = Math.max(ne, zd(bt || (Ur ? "100% 0" : Lt), Ur, Yt, y, le() + Rt, Ce, $e, w, lt, G, q, Lt, s, w._endClamp && "_endClamp")) || -.001, Rt = 0, Ut = Ar; Ut--;) Vt = it[Ut], $r = Vt.pin, $r && Vt.start - Vt._pinPush <= ne && !s && Vt.end > 0 && (Ht = Vt.end - (w._startClamp ? Math.max(0, Vt.start) : Vt.start), ($r === A && Vt.start - Vt._pinPush < ne || $r === pr) && isNaN(wt) && (Rt += Ht * (1 - Vt.progress)), $r === C && (Ot += Ht));
                    if (ne += Rt, ge += Rt, w._startClamp && (w._startClamp += Rt), w._endClamp && !Er && (w._endClamp = ge || -.001, ge = Math.min(ge, zn(R, y))), ye = ge - ne || (ne -= .01) && .001, Qt && (K = Re.utils.clamp(0, 1, Re.utils.normalize(ne, ge, dt))), w._pinPush = Ot, Te && Rt && (Ht = {}, Ht[y.a] = "+=" + Rt, pr && (Ht[y.p] = "-=" + le()), Re.set([Te, Ce], Ht)), C && !(bc && w.end >= zn(R, y))) Ht = cn(C), Pn = y === nr, Kn = le(), Fe = parseFloat(Me(y.a)) + Ot, !Lt && ge > 1 && (on = (B ? At.scrollingElement || Kr : R).style, on = {
                        style: on,
                        value: on["overflow" + y.a.toUpperCase()]
                    }, B && cn(xt)["overflow" + y.a.toUpperCase()] !== "scroll" && (on.style["overflow" + y.a.toUpperCase()] = "scroll")), Il(C, re, Ht), xe = Ws(C), Zt = ni(C, !0), wo = q && Pi(R, Pn ? Cr : nr)(), x ? (Ve = [x + y.os2, ye + Ot + rr], Ve.t = re, Ut = x === Xt ? Au(C, y) + ye + Ot : 0, Ut && (Ve.push(y.d, Ut + rr), re.style.flexBasis !== "auto" && (re.style.flexBasis = Ut + rr)), zo(Ve), pr && it.forEach(function (wn) {
                        wn.pin === pr && wn.vars.pinSpacing !== !1 && (wn._subPinOffset = !0)
                    }), q && le(dt)) : (Ut = Au(C, y), Ut && re.style.flexBasis !== "auto" && (re.style.flexBasis = Ut + rr)), q && (er = {
                        top: Zt.top + (Pn ? Kn - ne : wo) + rr,
                        left: Zt.left + (Pn ? wo : Kn - ne) + rr,
                        boxSizing: "border-box",
                        position: "fixed"
                    }, er[oo] = er["max" + Qo] = Math.ceil(Zt.width) + rr, er[ao] = er["max" + lf] = Math.ceil(Zt.height) + rr, er[ln] = er[ln + ja] = er[ln + Na] = er[ln + Fa] = er[ln + Ia] = "0", er[Xt] = Ht[Xt], er[Xt + ja] = Ht[Xt + ja], er[Xt + Na] = Ht[Xt + Na], er[Xt + Fa] = Ht[Xt + Fa], er[Xt + Ia] = Ht[Xt + Ia], fe = a_(ie, er, O), Er && le(0)), i ? (Cs = i._initted, Dl(1), i.render(i.duration(), !0, !0), Qe = Me(y.a) - Fe + ye + Ot, pe = Math.abs(ye - Qe) > 1, q && pe && fe.splice(fe.length - 2, 2), i.render(0, !0, !0), Cs || i.invalidate(!0), i.parent || i.totalTime(i.totalTime()), Dl(0)) : Qe = ye, on && (on.value ? on.style["overflow" + y.a.toUpperCase()] = on.value : on.style.removeProperty("overflow-" + y.a)); else if (A && le() && !s) for (Zt = A.parentNode; Zt && Zt !== xt;) Zt._pinOffset && (ne -= Zt._pinOffset, ge -= Zt._pinOffset), Zt = Zt.parentNode;
                    Jn && Jn.forEach(function (wn) {
                        return wn.revert(!1, !0)
                    }), w.start = ne, w.end = ge, me = ce = Er ? dt : le(), !s && !Er && (me < dt && le(dt), w.scroll.rec = 0), w.revert(!1, !0), ae = vr(), Dt && (Q = -1, Dt.restart(!0)), gr = 0, i && D && (i._initted || Bt) && i.progress() !== Bt && i.progress(Bt || 0, !0).render(i.time(), !0, !0), (Qt || K !== w.progress || s || v || i && !i._initted) && (i && !D && (i._initted || K || i.vars.immediateRender !== !1) && i.totalProgress(s && ne < -.001 && !K ? Re.utils.normalize(ne, ge, 0) : K, !0), w.progress = Qt || (me - ne) / ye === K ? 0 : K), C && x && (re._pinOffset = Math.round(w.progress * Qe)), Ne && Ne.invalidate(), isNaN(Fi) || (Fi -= Re.getProperty(te, y.p), Bi -= Re.getProperty($e, y.p), Gs(te, y, Fi), Gs(Te, y, Fi - (Ye || 0)), Gs($e, y, Bi), Gs(Ce, y, Bi - (Ye || 0))), Qt && !Er && w.update(), h && !Er && !ut && (ut = !0, h(w), ut = !1)
                }
            }, w.getVelocity = function () {
                return (le() - ce) / (vr() - Sa) * 1e3 || 0
            }, w.endAnimation = function () {
                _a(w.callbackAnimation), i && (Ne ? Ne.progress(1) : i.paused() ? D || _a(i, w.direction < 0, 1) : _a(i, i.reversed()))
            }, w.labelToScroll = function (Oe) {
                return i && i.labels && (ne || w.refresh() || ne) + i.labels[Oe] / i.duration() * ye || 0
            }, w.getTrailing = function (Oe) {
                var Ue = it.indexOf(w), He = w.direction > 0 ? it.slice(0, Ue).reverse() : it.slice(Ue + 1);
                return (Gr(Oe) ? He.filter(function (Ye) {
                    return Ye.vars.preventOverlaps === Oe
                }) : He).filter(function (Ye) {
                    return w.direction > 0 ? Ye.end <= ne : Ye.start >= ge
                })
            }, w.update = function (Oe, Ue, He) {
                if (!(s && !He && !Oe)) {
                    var Ye = Er === !0 ? dt : w.scroll(), Yt = Oe ? 0 : (Ye - ne) / ye,
                        lt = Yt < 0 ? 0 : Yt > 1 ? 1 : Yt || 0, Lt = w.progress, Qt, Rt, Ot, bt, Ur, wt, pr, Ar;
                    if (Ue && (ce = me, me = s ? le() : Ye, d && (qe = We, We = i && !D ? i.totalProgress() : lt)), k && C && !gr && !Hs && vn && (!lt && ne < Ye + (Ye - ce) / (vr() - Sa) * k ? lt = 1e-4 : lt === 1 && ge > Ye + (Ye - ce) / (vr() - Sa) * k && (lt = .9999)), lt !== Lt && w.enabled) {
                        if (Qt = w.isActive = !!lt && lt < 1, Rt = !!Lt && Lt < 1, wt = Qt !== Rt, Ur = wt || !!lt != !!Lt, w.direction = lt > Lt ? 1 : -1, w.progress = lt, Ur && !gr && (Ot = lt && !Lt ? 0 : lt === 1 ? 1 : Lt === 1 ? 2 : 3, D && (bt = !wt && H[Ot + 1] !== "none" && H[Ot + 1] || H[Ot], Ar = i && (bt === "complete" || bt === "reset" || bt in i))), _ && (wt || Ar) && (Ar || T || !i) && (_r(_) ? _(w) : w.getTrailing(_).forEach(function (Kn) {
                            return Kn.endAnimation()
                        })), D || (Ne && !gr && !Hs ? (Ne._dp._time - Ne._start !== Ne._time && Ne.render(Ne._dp._time - Ne._start), Ne.resetTo ? Ne.resetTo("totalProgress", lt, i._tTime / i._tDur) : (Ne.vars.totalProgress = lt, Ne.invalidate().restart())) : i && i.totalProgress(lt, !!(gr && (ae || Oe)))), C) {
                            if (Oe && x && (re.style[x + y.os2] = Ft), !q) Le(Ta(Fe + Qe * lt)); else if (Ur) {
                                if (pr = !Oe && lt > Lt && ge + 1 > Ye && Ye + 1 >= zn(R, y), O) if (!Oe && (Qt || pr)) {
                                    var Ut = ni(C, !0), Ht = Ye - ne;
                                    qd(C, xt, Ut.top + (y === nr ? Ht : 0) + rr, Ut.left + (y === nr ? 0 : Ht) + rr)
                                } else qd(C, re);
                                zo(Qt || pr ? fe : xe), pe && lt < 1 && Qt || Le(Fe + (lt === 1 && !pr ? Qe : 0))
                            }
                        }
                        d && !Z.tween && !gr && !Hs && Dt.restart(!0), l && (wt || M && lt && (lt < 1 || !Rl)) && Za(l.targets).forEach(function (Kn) {
                            return Kn.classList[Qt || M ? "add" : "remove"](l.className)
                        }), u && !D && !Oe && u(w), Ur && !gr ? (D && (Ar && (bt === "complete" ? i.pause().totalProgress(1) : bt === "reset" ? i.restart(!0).pause() : bt === "restart" ? i.restart(!0) : i[bt]()), u && u(w)), (wt || !Rl) && (p && wt && Ll(w, p), $[Ot] && Ll(w, $[Ot]), M && (lt === 1 ? w.kill(!1, 1) : $[Ot] = 0), wt || (Ot = lt === 1 ? 1 : 3, $[Ot] && Ll(w, $[Ot]))), S && !Qt && Math.abs(w.getVelocity()) > (Ea(S) ? S : 2500) && (_a(w.callbackAnimation), Ne ? Ne.progress(1) : _a(i, bt === "reverse" ? 1 : !lt, 1))) : D && u && !gr && u(w)
                    }
                    if (Ae) {
                        var Zt = s ? Ye / s.duration() * (s._caScrollDist || 0) : Ye;
                        or(Zt + (te._isFlipped ? 1 : 0)), Ae(Zt)
                    }
                    kt && kt(-Ye / s.duration() * (s._caScrollDist || 0))
                }
            }, w.enable = function (Oe, Ue) {
                w.enabled || (w.enabled = !0, sr(R, "resize", Oa), B || sr(R, "scroll", Oo), F && sr(n, "refreshInit", F), Oe !== !1 && (w.progress = K = 0, me = ce = Q = le()), Ue !== !1 && w.refresh())
            }, w.getTween = function (Oe) {
                return Oe && Z ? Z.tween : Ne
            }, w.setPositions = function (Oe, Ue, He, Ye) {
                if (s) {
                    var Yt = s.scrollTrigger, lt = s.duration(), Lt = Yt.end - Yt.start;
                    Oe = Yt.start + Lt * Oe / lt, Ue = Yt.start + Lt * Ue / lt
                }
                w.refresh(!1, !1, {start: Ld(Oe, He && !!w._startClamp), end: Ld(Ue, He && !!w._endClamp)}, Ye), w.update()
            }, w.adjustPinSpacing = function (Oe) {
                if (Ve && Oe) {
                    var Ue = Ve.indexOf(y.d) + 1;
                    Ve[Ue] = parseFloat(Ve[Ue]) + Oe + rr, Ve[1] = parseFloat(Ve[1]) + Oe + rr, zo(Ve)
                }
            }, w.disable = function (Oe, Ue) {
                if (w.enabled && (Oe !== !1 && w.revert(!0, !0), w.enabled = w.isActive = !1, Ue || Ne && Ne.pause(), dt = 0, oe && (oe.uncache = 1), F && ar(n, "refreshInit", F), Dt && (Dt.pause(), Z.tween && Z.tween.kill() && (Z.tween = 0)), !B)) {
                    for (var He = it.length; He--;) if (it[He].scroller === R && it[He] !== w) return;
                    ar(R, "resize", Oa), B || ar(R, "scroll", Oo)
                }
            }, w.kill = function (Oe, Ue) {
                w.disable(Oe, Ue), Ne && !Ue && Ne.kill(), f && delete wc[f];
                var He = it.indexOf(w);
                He >= 0 && it.splice(He, 1), He === Tr && lu > 0 && Tr--, He = 0, it.forEach(function (Ye) {
                    return Ye.scroller === w.scroller && (He = 1)
                }), He || Er || (w.scroll.rec = 0), i && (i.scrollTrigger = null, Oe && i.revert({kill: !1}), Ue || i.kill()), Te && [Te, Ce, te, $e].forEach(function (Ye) {
                    return Ye.parentNode && Ye.parentNode.removeChild(Ye)
                }), Ba === w && (Ba = 0), C && (oe && (oe.uncache = 1), He = 0, it.forEach(function (Ye) {
                    return Ye.pin === C && He++
                }), He || (oe.spacer = 0)), r.onKill && r.onKill(w)
            }, it.push(w), w.enable(!1, !1), gt && gt(w), i && i.add && !ye) {
                var vt = w.update;
                w.update = function () {
                    w.update = vt, at.cache++, ne || ge || w.refresh()
                }, Re.delayedCall(.01, w.update), ye = .01, ne = ge = 0
            } else w.refresh();
            C && n_()
        }, n.register = function (r) {
            return Co || (Re = r || gg(), hg() && window.document && n.enable(), Co = ka), Co
        }, n.defaults = function (r) {
            if (r) for (var i in r) Us[i] = r[i];
            return Us
        }, n.disable = function (r, i) {
            ka = 0, it.forEach(function (u) {
                return u[i ? "kill" : "disable"](r)
            }), ar(ot, "wheel", Oo), ar(At, "scroll", Oo), clearInterval(Bs), ar(At, "touchcancel", Fn), ar(xt, "touchstart", Fn), zs(ar, At, "pointerdown,touchstart,mousedown", Nd), zs(ar, At, "pointerup,touchend,mouseup", Id), Ou.kill(), Vs(ar);
            for (var a = 0; a < at.length; a += 3) qs(ar, at[a], at[a + 1]), qs(ar, at[a], at[a + 2])
        }, n.enable = function () {
            if (ot = window, At = document, Kr = At.documentElement, xt = At.body, Re && (Za = Re.utils.toArray, La = Re.utils.clamp, _c = Re.core.context || Fn, Dl = Re.core.suppressOverwrites || Fn, of = ot.history.scrollRestoration || "auto", xc = ot.pageYOffset || 0, Re.core.globals("ScrollTrigger", n), xt)) {
                ka = 1, Vo = document.createElement("div"), Vo.style.height = "100vh", Vo.style.position = "absolute", kg(), Ky(), Wt.register(Re), n.isTouch = Wt.isTouch, mi = Wt.isTouch && /(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent), yc = Wt.isTouch === 1, sr(ot, "wheel", Oo), nf = [ot, At, Kr, xt], Re.matchMedia ? (n.matchMedia = function (p) {
                    var h = Re.matchMedia(), T;
                    for (T in p) h.add(T, p[T]);
                    return h
                }, Re.addEventListener("matchMediaInit", function () {
                    return ff()
                }), Re.addEventListener("matchMediaRevert", function () {
                    return xg()
                }), Re.addEventListener("matchMedia", function () {
                    Zi(0, 1), go("matchMedia")
                }), Re.matchMedia().add("(orientation: portrait)", function () {
                    return Nl(), Nl
                })) : console.warn("Requires GSAP 3.11.0 or later"), Nl(), sr(At, "scroll", Oo);
                var r = xt.hasAttribute("style"), i = xt.style, a = i.borderTopStyle, u = Re.core.Animation.prototype, l, f;
                for (u.revert || Object.defineProperty(u, "revert", {
                    value: function () {
                        return this.time(-.01, !0)
                    }
                }), i.borderTopStyle = "solid", l = ni(xt), nr.m = Math.round(l.top + nr.sc()) || 0, Cr.m = Math.round(l.left + Cr.sc()) || 0, a ? i.borderTopStyle = a : i.removeProperty("border-top-style"), r || (xt.setAttribute("style", ""), xt.removeAttribute("style")), Bs = setInterval(Bd, 250), Re.delayedCall(.5, function () {
                    return Hs = 0
                }), sr(At, "touchcancel", Fn), sr(xt, "touchstart", Fn), zs(sr, At, "pointerdown,touchstart,mousedown", Nd), zs(sr, At, "pointerup,touchend,mouseup", Id), mc = Re.utils.checkPrefix("transform"), cu.push(mc), Co = vr(), Ou = Re.delayedCall(.2, Zi).pause(), Ao = [At, "visibilitychange", function () {
                    var p = ot.innerWidth, h = ot.innerHeight;
                    At.hidden ? (Dd = p, Rd = h) : (Dd !== p || Rd !== h) && Oa()
                }, At, "DOMContentLoaded", Zi, ot, "load", Zi, ot, "resize", Oa], Vs(sr), it.forEach(function (p) {
                    return p.enable(0, 1)
                }), f = 0; f < at.length; f += 3) qs(ar, at[f], at[f + 1]), qs(ar, at[f], at[f + 2])
            }
        }, n.config = function (r) {
            "limitCallbacks" in r && (Rl = !!r.limitCallbacks);
            var i = r.syncInterval;
            i && clearInterval(Bs) || (Bs = i) && setInterval(Bd, i), "ignoreMobileResize" in r && (yc = n.isTouch === 1 && r.ignoreMobileResize), "autoRefreshEvents" in r && (Vs(ar) || Vs(sr, r.autoRefreshEvents || "none"), fg = (r.autoRefreshEvents + "").indexOf("resize") === -1)
        }, n.scrollerProxy = function (r, i) {
            var a = Rr(r), u = at.indexOf(a), l = po(a);
            ~u && at.splice(u, l ? 6 : 2), i && (l ? qn.unshift(ot, i, xt, i, Kr, i) : qn.unshift(a, i))
        }, n.clearMatchMedia = function (r) {
            it.forEach(function (i) {
                return i._ctx && i._ctx.query === r && i._ctx.kill(!0, !0)
            })
        }, n.isInViewport = function (r, i, a) {
            var u = (Gr(r) ? Rr(r) : r).getBoundingClientRect(), l = u[a ? oo : ao] * i || 0;
            return a ? u.right - l > 0 && u.left + l < ot.innerWidth : u.bottom - l > 0 && u.top + l < ot.innerHeight
        }, n.positionInViewport = function (r, i, a) {
            Gr(r) && (r = Rr(r));
            var u = r.getBoundingClientRect(), l = u[a ? oo : ao],
                f = i == null ? l / 2 : i in Pu ? Pu[i] * l : ~i.indexOf("%") ? parseFloat(i) * l / 100 : parseFloat(i) || 0;
            return a ? (u.left + f) / ot.innerWidth : (u.top + f) / ot.innerHeight
        }, n.killAll = function (r) {
            if (it.slice(0).forEach(function (a) {
                return a.vars.id !== "ScrollSmoother" && a.kill()
            }), r !== !0) {
                var i = ho.killAll || [];
                ho = {}, i.forEach(function (a) {
                    return a()
                })
            }
        }, n
    })();
st.version = "3.13.0";
st.saveStyles = function (n) {
    return n ? Za(n).forEach(function (e) {
        if (e && e.style) {
            var t = Wr.indexOf(e);
            t >= 0 && Wr.splice(t, 5), Wr.push(e, e.style.cssText, e.getBBox && e.getAttribute("transform"), Re.core.getCache(e), _c())
        }
    }) : Wr
};
st.revert = function (n, e) {
    return ff(!n, e)
};
st.create = function (n, e) {
    return new st(n, e)
};
st.refresh = function (n) {
    return n ? Oa(!0) : (Co || st.register()) && Zi(!0)
};
st.update = function (n) {
    return ++at.cache && si(n === !0 ? 2 : 0)
};
st.clearScrollMemory = Sg;
st.maxScroll = function (n, e) {
    return zn(n, e ? Cr : nr)
};
st.getScrollFunc = function (n, e) {
    return Pi(Rr(n), e ? Cr : nr)
};
st.getById = function (n) {
    return wc[n]
};
st.getAll = function () {
    return it.filter(function (n) {
        return n.vars.id !== "ScrollSmoother"
    })
};
st.isScrolling = function () {
    return !!vn
};
st.snapDirectional = cf;
st.addEventListener = function (n, e) {
    var t = ho[n] || (ho[n] = []);
    ~t.indexOf(e) || t.push(e)
};
st.removeEventListener = function (n, e) {
    var t = ho[n], r = t && t.indexOf(e);
    r >= 0 && t.splice(r, 1)
};
st.batch = function (n, e) {
    var t = [], r = {}, i = e.interval || .016, a = e.batchMax || 1e9, u = function (p, h) {
        var T = [], A = [], C = Re.delayedCall(i, function () {
            h(T, A), T = [], A = []
        }).pause();
        return function (x) {
            T.length || C.restart(!0), T.push(x.trigger), A.push(x), a <= T.length && C.progress(1)
        }
    }, l;
    for (l in e) r[l] = l.substr(0, 2) === "on" && _r(e[l]) && l !== "onRefreshInit" ? u(l, e[l]) : e[l];
    return _r(a) && (a = a(), sr(st, "refresh", function () {
        return a = e.batchMax()
    })), Za(n).forEach(function (f) {
        var p = {};
        for (l in r) p[l] = r[l];
        p.trigger = f, t.push(st.create(p))
    }), t
};
var $d = function (e, t, r, i) {
    return t > i ? e(i) : t < 0 && e(0), r > i ? (i - t) / (r - t) : r < 0 ? t / (t - r) : 1
}, jl = function n(e, t) {
    t === !0 ? e.style.removeProperty("touch-action") : e.style.touchAction = t === !0 ? "auto" : t ? "pan-" + t + (Wt.isTouch ? " pinch-zoom" : "") : "none", e === Kr && n(xt, t)
}, Ys = {auto: 1, scroll: 1}, u_ = function (e) {
    var t = e.event, r = e.target, i = e.axis, a = (t.changedTouches ? t.changedTouches[0] : t).target,
        u = a._gsap || Re.core.getCache(a), l = vr(), f;
    if (!u._isScrollT || l - u._isScrollT > 2e3) {
        for (; a && a !== xt && (a.scrollHeight <= a.clientHeight && a.scrollWidth <= a.clientWidth || !(Ys[(f = cn(a)).overflowY] || Ys[f.overflowX]));) a = a.parentNode;
        u._isScroll = a && a !== r && !po(a) && (Ys[(f = cn(a)).overflowY] || Ys[f.overflowX]), u._isScrollT = l
    }
    (u._isScroll || i === "x") && (t.stopPropagation(), t._gsapAllow = !0)
}, Eg = function (e, t, r, i) {
    return Wt.create({
        target: e,
        capture: !0,
        debounce: !1,
        lockAxis: !0,
        type: t,
        onWheel: i = i && u_,
        onPress: i,
        onDrag: i,
        onScroll: i,
        onEnable: function () {
            return r && sr(At, Wt.eventTypes[0], Gd, !1, !0)
        },
        onDisable: function () {
            return ar(At, Wt.eventTypes[0], Gd, !0)
        }
    })
}, l_ = /(input|label|select|textarea)/i, Wd, Gd = function (e) {
    var t = l_.test(e.target.tagName);
    (t || Wd) && (e._gsapAllow = !0, Wd = t)
}, c_ = function (e) {
    Xi(e) || (e = {}), e.preventDefault = e.isNormalizer = e.allowClicks = !0, e.type || (e.type = "wheel,touch"), e.debounce = !!e.debounce, e.id = e.id || "normalizer";
    var t = e, r = t.normalizeScrollX, i = t.momentum, a = t.allowNestedScroll, u = t.onRelease, l, f,
        p = Rr(e.target) || Kr, h = Re.core.globals().ScrollSmoother, T = h && h.get(),
        A = mi && (e.content && Rr(e.content) || T && e.content !== !1 && !T.smooth() && T.content()), C = Pi(p, nr),
        x = Pi(p, Cr), v = 1,
        k = (Wt.isTouch && ot.visualViewport ? ot.visualViewport.scale * ot.visualViewport.width : ot.outerWidth) / ot.innerWidth,
        P = 0, E = _r(i) ? function () {
            return i(l)
        } : function () {
            return i || 2.8
        }, M, d, O = Eg(p, e.type, !0, a), m = function () {
            return d = !1
        }, s = Fn, S = Fn, _ = function () {
            f = zn(p, nr), S = La(mi ? 1 : 0, f), r && (s = La(0, zn(p, Cr))), M = so
        }, y = function () {
            A._gsap.y = Ta(parseFloat(A._gsap.y) + C.offset) + "px", A.style.transform = "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + parseFloat(A._gsap.y) + ", 0, 1)", C.offset = C.cacheID = 0
        }, D = function () {
            if (d) {
                requestAnimationFrame(m);
                var z = Ta(l.deltaY / 2), G = S(C.v - z);
                if (A && G !== C.v + C.offset) {
                    C.offset = G - C.v;
                    var w = Ta((parseFloat(A && A._gsap.y) || 0) - C.offset);
                    A.style.transform = "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + w + ", 0, 1)", A._gsap.y = w + "px", C.cacheID = at.cache, si()
                }
                return !0
            }
            C.offset && y(), d = !0
        }, R, L, B, q, $ = function () {
            _(), R.isActive() && R.vars.scrollY > f && (C() > f ? R.progress(1) && C(f) : R.resetTo("scrollY", f))
        };
    return A && Re.set(A, {y: "+=0"}), e.ignoreCheck = function (H) {
        return mi && H.type === "touchmove" && D() || v > 1.05 && H.type !== "touchstart" || l.isGesturing || H.touches && H.touches.length > 1
    }, e.onPress = function () {
        d = !1;
        var H = v;
        v = Ta((ot.visualViewport && ot.visualViewport.scale || 1) / k), R.pause(), H !== v && jl(p, v > 1.01 ? !0 : r ? !1 : "x"), L = x(), B = C(), _(), M = so
    }, e.onRelease = e.onGestureStart = function (H, z) {
        if (C.offset && y(), !z) q.restart(!0); else {
            at.cache++;
            var G = E(), w, F;
            r && (w = x(), F = w + G * .05 * -H.velocityX / .227, G *= $d(x, w, F, zn(p, Cr)), R.vars.scrollX = s(F)), w = C(), F = w + G * .05 * -H.velocityY / .227, G *= $d(C, w, F, zn(p, nr)), R.vars.scrollY = S(F), R.invalidate().duration(G).play(.01), (mi && R.vars.scrollY >= f || w >= f - 1) && Re.to({}, {
                onUpdate: $,
                duration: G
            })
        }
        u && u(H)
    }, e.onWheel = function () {
        R._ts && R.pause(), vr() - P > 1e3 && (M = 0, P = vr())
    }, e.onChange = function (H, z, G, w, F) {
        if (so !== M && _(), z && r && x(s(w[2] === z ? L + (H.startX - H.x) : x() + z - w[1])), G) {
            C.offset && y();
            var X = F[2] === G, W = X ? B + H.startY - H.y : C() + G - F[1], Q = S(W);
            X && W !== Q && (B += Q - W), C(Q)
        }
        (G || z) && si()
    }, e.onEnable = function () {
        jl(p, r ? !1 : "x"), st.addEventListener("refresh", $), sr(ot, "resize", $), C.smooth && (C.target.style.scrollBehavior = "auto", C.smooth = x.smooth = !1), O.enable()
    }, e.onDisable = function () {
        jl(p, !0), ar(ot, "resize", $), st.removeEventListener("refresh", $), O.kill()
    }, e.lockAxis = e.lockAxis !== !1, l = new Wt(e), l.iOS = mi, mi && !C() && C(1), mi && Re.ticker.add(Fn), q = l._dc, R = Re.to(l, {
        ease: "power4",
        paused: !0,
        inherit: !1,
        scrollX: r ? "+=0.1" : "+=0",
        scrollY: "+=0.1",
        modifiers: {
            scrollY: Tg(C, C(), function () {
                return R.pause()
            })
        },
        onUpdate: si,
        onComplete: q.vars.onComplete
    }), l
};
st.sort = function (n) {
    if (_r(n)) return it.sort(n);
    var e = ot.pageYOffset || 0;
    return st.getAll().forEach(function (t) {
        return t._sortY = t.trigger ? e + t.trigger.getBoundingClientRect().top : t.start + ot.innerHeight
    }), it.sort(n || function (t, r) {
        return (t.vars.refreshPriority || 0) * -1e6 + (t.vars.containerAnimation ? 1e6 : t._sortY) - ((r.vars.containerAnimation ? 1e6 : r._sortY) + (r.vars.refreshPriority || 0) * -1e6)
    })
};
st.observe = function (n) {
    return new Wt(n)
};
st.normalizeScroll = function (n) {
    if (typeof n > "u") return kr;
    if (n === !0 && kr) return kr.enable();
    if (n === !1) {
        kr && kr.kill(), kr = n;
        return
    }
    var e = n instanceof Wt ? n : c_(n);
    return kr && kr.target === e.target && kr.kill(), po(e.target) && (kr = e), e
};
st.core = {
    _getVelocityProp: vc, _inputObserver: Eg, _scrollers: at, _proxies: qn, bridge: {
        ss: function () {
            vn || go("scrollStart"), vn = vr()
        }, ref: function () {
            return gr
        }
    }
};
gg() && Re.registerPlugin(st);
var f_ = "1.3.11";

function Og(n, e, t) {
    return Math.max(n, Math.min(e, t))
}

function d_(n, e, t) {
    return (1 - t) * n + t * e
}

function p_(n, e, t, r) {
    return d_(n, e, 1 - Math.exp(-t * r))
}

function h_(n, e) {
    return (n % e + e) % e
}

var g_ = class {
    isRunning = !1;
    value = 0;
    from = 0;
    to = 0;
    currentTime = 0;
    lerp;
    duration;
    easing;
    onUpdate;

    advance(n) {
        if (!this.isRunning) return;
        let e = !1;
        if (this.duration && this.easing) {
            this.currentTime += n;
            const t = Og(0, this.currentTime / this.duration, 1);
            e = t >= 1;
            const r = e ? 1 : this.easing(t);
            this.value = this.from + (this.to - this.from) * r
        } else this.lerp ? (this.value = p_(this.value, this.to, this.lerp * 60, n), Math.round(this.value) === this.to && (this.value = this.to, e = !0)) : (this.value = this.to, e = !0);
        e && this.stop(), this.onUpdate?.(this.value, e)
    }

    stop() {
        this.isRunning = !1
    }

    fromTo(n, e, {lerp: t, duration: r, easing: i, onStart: a, onUpdate: u}) {
        this.from = this.value = n, this.to = e, this.lerp = t, this.duration = r, this.easing = i, this.currentTime = 0, this.isRunning = !0, a?.(), this.onUpdate = u
    }
};

function v_(n, e) {
    let t;
    return function (...r) {
        let i = this;
        clearTimeout(t), t = setTimeout(() => {
            t = void 0, n.apply(i, r)
        }, e)
    }
}

var m_ = class {
    constructor(n, e, {autoResize: t = !0, debounce: r = 250} = {}) {
        this.wrapper = n, this.content = e, t && (this.debouncedResize = v_(this.resize, r), this.wrapper instanceof Window ? window.addEventListener("resize", this.debouncedResize, !1) : (this.wrapperResizeObserver = new ResizeObserver(this.debouncedResize), this.wrapperResizeObserver.observe(this.wrapper)), this.contentResizeObserver = new ResizeObserver(this.debouncedResize), this.contentResizeObserver.observe(this.content)), this.resize()
    }

    width = 0;
    height = 0;
    scrollHeight = 0;
    scrollWidth = 0;
    debouncedResize;
    wrapperResizeObserver;
    contentResizeObserver;

    destroy() {
        this.wrapperResizeObserver?.disconnect(), this.contentResizeObserver?.disconnect(), this.wrapper === window && this.debouncedResize && window.removeEventListener("resize", this.debouncedResize, !1)
    }

    resize = () => {
        this.onWrapperResize(), this.onContentResize()
    };
    onWrapperResize = () => {
        this.wrapper instanceof Window ? (this.width = window.innerWidth, this.height = window.innerHeight) : (this.width = this.wrapper.clientWidth, this.height = this.wrapper.clientHeight)
    };
    onContentResize = () => {
        this.wrapper instanceof Window ? (this.scrollHeight = this.content.scrollHeight, this.scrollWidth = this.content.scrollWidth) : (this.scrollHeight = this.wrapper.scrollHeight, this.scrollWidth = this.wrapper.scrollWidth)
    };

    get limit() {
        return {x: this.scrollWidth - this.width, y: this.scrollHeight - this.height}
    }
}, Cg = class {
    events = {};

    emit(n, ...e) {
        let t = this.events[n] || [];
        for (let r = 0, i = t.length; r < i; r++) t[r]?.(...e)
    }

    on(n, e) {
        return this.events[n]?.push(e) || (this.events[n] = [e]), () => {
            this.events[n] = this.events[n]?.filter(t => e !== t)
        }
    }

    off(n, e) {
        this.events[n] = this.events[n]?.filter(t => e !== t)
    }

    destroy() {
        this.events = {}
    }
}, Yd = 100 / 6, vi = {passive: !1}, y_ = class {
    constructor(n, e = {wheelMultiplier: 1, touchMultiplier: 1}) {
        this.element = n, this.options = e, window.addEventListener("resize", this.onWindowResize, !1), this.onWindowResize(), this.element.addEventListener("wheel", this.onWheel, vi), this.element.addEventListener("touchstart", this.onTouchStart, vi), this.element.addEventListener("touchmove", this.onTouchMove, vi), this.element.addEventListener("touchend", this.onTouchEnd, vi)
    }

    touchStart = {x: 0, y: 0};
    lastDelta = {x: 0, y: 0};
    window = {width: 0, height: 0};
    emitter = new Cg;

    on(n, e) {
        return this.emitter.on(n, e)
    }

    destroy() {
        this.emitter.destroy(), window.removeEventListener("resize", this.onWindowResize, !1), this.element.removeEventListener("wheel", this.onWheel, vi), this.element.removeEventListener("touchstart", this.onTouchStart, vi), this.element.removeEventListener("touchmove", this.onTouchMove, vi), this.element.removeEventListener("touchend", this.onTouchEnd, vi)
    }

    onTouchStart = n => {
        const {clientX: e, clientY: t} = n.targetTouches ? n.targetTouches[0] : n;
        this.touchStart.x = e, this.touchStart.y = t, this.lastDelta = {
            x: 0,
            y: 0
        }, this.emitter.emit("scroll", {deltaX: 0, deltaY: 0, event: n})
    };
    onTouchMove = n => {
        const {clientX: e, clientY: t} = n.targetTouches ? n.targetTouches[0] : n,
            r = -(e - this.touchStart.x) * this.options.touchMultiplier,
            i = -(t - this.touchStart.y) * this.options.touchMultiplier;
        this.touchStart.x = e, this.touchStart.y = t, this.lastDelta = {
            x: r,
            y: i
        }, this.emitter.emit("scroll", {deltaX: r, deltaY: i, event: n})
    };
    onTouchEnd = n => {
        this.emitter.emit("scroll", {deltaX: this.lastDelta.x, deltaY: this.lastDelta.y, event: n})
    };
    onWheel = n => {
        let {deltaX: e, deltaY: t, deltaMode: r} = n;
        const i = r === 1 ? Yd : r === 2 ? this.window.width : 1, a = r === 1 ? Yd : r === 2 ? this.window.height : 1;
        e *= i, t *= a, e *= this.options.wheelMultiplier, t *= this.options.wheelMultiplier, this.emitter.emit("scroll", {
            deltaX: e,
            deltaY: t,
            event: n
        })
    };
    onWindowResize = () => {
        this.window = {width: window.innerWidth, height: window.innerHeight}
    }
}, Xd = n => Math.min(1, 1.001 - Math.pow(2, -10 * n)), Ag = class {
    _isScrolling = !1;
    _isStopped = !1;
    _isLocked = !1;
    _preventNextNativeScrollEvent = !1;
    _resetVelocityTimeout = null;
    __rafID = null;
    isTouching;
    time = 0;
    userData = {};
    lastVelocity = 0;
    velocity = 0;
    direction = 0;
    options;
    targetScroll;
    animatedScroll;
    animate = new g_;
    emitter = new Cg;
    dimensions;
    virtualScroll;

    constructor({
                    wrapper: n = window,
                    content: e = document.documentElement,
                    eventsTarget: t = n,
                    smoothWheel: r = !0,
                    syncTouch: i = !1,
                    syncTouchLerp: a = .075,
                    touchInertiaExponent: u = 1.7,
                    duration: l,
                    easing: f,
                    lerp: p = .1,
                    infinite: h = !1,
                    orientation: T = "vertical",
                    gestureOrientation: A = T === "horizontal" ? "both" : "vertical",
                    touchMultiplier: C = 1,
                    wheelMultiplier: x = 1,
                    autoResize: v = !0,
                    prevent: k,
                    virtualScroll: P,
                    overscroll: E = !0,
                    autoRaf: M = !1,
                    anchors: d = !1,
                    autoToggle: O = !1,
                    allowNestedScroll: m = !1,
                    __experimental__naiveDimensions: s = !1
                } = {}) {
        window.lenisVersion = f_, (!n || n === document.documentElement) && (n = window), typeof l == "number" && typeof f != "function" ? f = Xd : typeof f == "function" && typeof l != "number" && (l = 1), this.options = {
            wrapper: n,
            content: e,
            eventsTarget: t,
            smoothWheel: r,
            syncTouch: i,
            syncTouchLerp: a,
            touchInertiaExponent: u,
            duration: l,
            easing: f,
            lerp: p,
            infinite: h,
            gestureOrientation: A,
            orientation: T,
            touchMultiplier: C,
            wheelMultiplier: x,
            autoResize: v,
            prevent: k,
            virtualScroll: P,
            overscroll: E,
            autoRaf: M,
            anchors: d,
            autoToggle: O,
            allowNestedScroll: m,
            __experimental__naiveDimensions: s
        }, this.dimensions = new m_(n, e, {autoResize: v}), this.updateClassName(), this.targetScroll = this.animatedScroll = this.actualScroll, this.options.wrapper.addEventListener("scroll", this.onNativeScroll, !1), this.options.wrapper.addEventListener("scrollend", this.onScrollEnd, {capture: !0}), this.options.anchors && this.options.wrapper === window && this.options.wrapper.addEventListener("click", this.onClick, !1), this.options.wrapper.addEventListener("pointerdown", this.onPointerDown, !1), this.virtualScroll = new y_(t, {
            touchMultiplier: C,
            wheelMultiplier: x
        }), this.virtualScroll.on("scroll", this.onVirtualScroll), this.options.autoToggle && this.rootElement.addEventListener("transitionend", this.onTransitionEnd, {passive: !0}), this.options.autoRaf && (this.__rafID = requestAnimationFrame(this.raf))
    }

    destroy() {
        this.emitter.destroy(), this.options.wrapper.removeEventListener("scroll", this.onNativeScroll, !1), this.options.wrapper.removeEventListener("scrollend", this.onScrollEnd, {capture: !0}), this.options.wrapper.removeEventListener("pointerdown", this.onPointerDown, !1), this.options.anchors && this.options.wrapper === window && this.options.wrapper.removeEventListener("click", this.onClick, !1), this.virtualScroll.destroy(), this.dimensions.destroy(), this.cleanUpClassName(), this.__rafID && cancelAnimationFrame(this.__rafID)
    }

    on(n, e) {
        return this.emitter.on(n, e)
    }

    off(n, e) {
        return this.emitter.off(n, e)
    }

    onScrollEnd = n => {
        n instanceof CustomEvent || (this.isScrolling === "smooth" || this.isScrolling === !1) && n.stopPropagation()
    };
    dispatchScrollendEvent = () => {
        this.options.wrapper.dispatchEvent(new CustomEvent("scrollend", {
            bubbles: this.options.wrapper === window,
            detail: {lenisScrollEnd: !0}
        }))
    };
    onTransitionEnd = n => {
        if (n.propertyName.includes("overflow")) {
            const e = this.isHorizontal ? "overflow-x" : "overflow-y", t = getComputedStyle(this.rootElement)[e];
            ["hidden", "clip"].includes(t) ? this.internalStop() : this.internalStart()
        }
    };

    setScroll(n) {
        this.isHorizontal ? this.options.wrapper.scrollTo({
            left: n,
            behavior: "instant"
        }) : this.options.wrapper.scrollTo({top: n, behavior: "instant"})
    }

    onClick = n => {
        const t = n.composedPath().find(r => r instanceof HTMLAnchorElement && (r.getAttribute("href")?.startsWith("#") || r.getAttribute("href")?.startsWith("/#") || r.getAttribute("href")?.startsWith("./#")));
        if (t) {
            const r = t.getAttribute("href");
            if (r) {
                const i = typeof this.options.anchors == "object" && this.options.anchors ? this.options.anchors : void 0;
                let a = `#${r.split("#")[1]}`;
                ["#", "/#", "./#", "#top", "/#top", "./#top"].includes(r) && (a = 0), this.scrollTo(a, i)
            }
        }
    };
    onPointerDown = n => {
        n.button === 1 && this.reset()
    };
    onVirtualScroll = n => {
        if (typeof this.options.virtualScroll == "function" && this.options.virtualScroll(n) === !1) return;
        const {deltaX: e, deltaY: t, event: r} = n;
        if (this.emitter.emit("virtual-scroll", {
            deltaX: e,
            deltaY: t,
            event: r
        }), r.ctrlKey || r.lenisStopPropagation) return;
        const i = r.type.includes("touch"), a = r.type.includes("wheel");
        this.isTouching = r.type === "touchstart" || r.type === "touchmove";
        const u = e === 0 && t === 0;
        if (this.options.syncTouch && i && r.type === "touchstart" && u && !this.isStopped && !this.isLocked) {
            this.reset();
            return
        }
        const f = this.options.gestureOrientation === "vertical" && t === 0 || this.options.gestureOrientation === "horizontal" && e === 0;
        if (u || f) return;
        let p = r.composedPath();
        p = p.slice(0, p.indexOf(this.rootElement));
        const h = this.options.prevent;
        if (p.find(k => k instanceof HTMLElement && (typeof h == "function" && h?.(k) || k.hasAttribute?.("data-lenis-prevent") || i && k.hasAttribute?.("data-lenis-prevent-touch") || a && k.hasAttribute?.("data-lenis-prevent-wheel") || this.options.allowNestedScroll && this.checkNestedScroll(k, {
            deltaX: e,
            deltaY: t
        })))) return;
        if (this.isStopped || this.isLocked) {
            r.cancelable && r.preventDefault();
            return
        }
        if (!(this.options.syncTouch && i || this.options.smoothWheel && a)) {
            this.isScrolling = "native", this.animate.stop(), r.lenisStopPropagation = !0;
            return
        }
        let A = t;
        this.options.gestureOrientation === "both" ? A = Math.abs(t) > Math.abs(e) ? t : e : this.options.gestureOrientation === "horizontal" && (A = e), (!this.options.overscroll || this.options.infinite || this.options.wrapper !== window && this.limit > 0 && (this.animatedScroll > 0 && this.animatedScroll < this.limit || this.animatedScroll === 0 && t > 0 || this.animatedScroll === this.limit && t < 0)) && (r.lenisStopPropagation = !0), r.cancelable && r.preventDefault();
        const C = i && this.options.syncTouch, v = i && r.type === "touchend";
        v && (A = Math.sign(this.velocity) * Math.pow(Math.abs(this.velocity), this.options.touchInertiaExponent)), this.scrollTo(this.targetScroll + A, {
            programmatic: !1, ...C ? {lerp: v ? this.options.syncTouchLerp : 1} : {
                lerp: this.options.lerp,
                duration: this.options.duration,
                easing: this.options.easing
            }
        })
    };

    resize() {
        this.dimensions.resize(), this.animatedScroll = this.targetScroll = this.actualScroll, this.emit()
    }

    emit() {
        this.emitter.emit("scroll", this)
    }

    onNativeScroll = () => {
        if (this._resetVelocityTimeout !== null && (clearTimeout(this._resetVelocityTimeout), this._resetVelocityTimeout = null), this._preventNextNativeScrollEvent) {
            this._preventNextNativeScrollEvent = !1;
            return
        }
        if (this.isScrolling === !1 || this.isScrolling === "native") {
            const n = this.animatedScroll;
            this.animatedScroll = this.targetScroll = this.actualScroll, this.lastVelocity = this.velocity, this.velocity = this.animatedScroll - n, this.direction = Math.sign(this.animatedScroll - n), this.isStopped || (this.isScrolling = "native"), this.emit(), this.velocity !== 0 && (this._resetVelocityTimeout = setTimeout(() => {
                this.lastVelocity = this.velocity, this.velocity = 0, this.isScrolling = !1, this.emit()
            }, 400))
        }
    };

    reset() {
        this.isLocked = !1, this.isScrolling = !1, this.animatedScroll = this.targetScroll = this.actualScroll, this.lastVelocity = this.velocity = 0, this.animate.stop()
    }

    start() {
        if (this.isStopped) {
            if (this.options.autoToggle) {
                this.rootElement.style.removeProperty("overflow");
                return
            }
            this.internalStart()
        }
    }

    internalStart() {
        this.isStopped && (this.reset(), this.isStopped = !1, this.emit())
    }

    stop() {
        if (!this.isStopped) {
            if (this.options.autoToggle) {
                this.rootElement.style.setProperty("overflow", "clip");
                return
            }
            this.internalStop()
        }
    }

    internalStop() {
        this.isStopped || (this.reset(), this.isStopped = !0, this.emit())
    }

    raf = n => {
        const e = n - (this.time || n);
        this.time = n, this.animate.advance(e * .001), this.options.autoRaf && (this.__rafID = requestAnimationFrame(this.raf))
    };

    scrollTo(n, {
        offset: e = 0,
        immediate: t = !1,
        lock: r = !1,
        duration: i = this.options.duration,
        easing: a = this.options.easing,
        lerp: u = this.options.lerp,
        onStart: l,
        onComplete: f,
        force: p = !1,
        programmatic: h = !0,
        userData: T
    } = {}) {
        if (!((this.isStopped || this.isLocked) && !p)) {
            if (typeof n == "string" && ["top", "left", "start"].includes(n)) n = 0; else if (typeof n == "string" && ["bottom", "right", "end"].includes(n)) n = this.limit; else {
                let A;
                if (typeof n == "string" ? A = document.querySelector(n) : n instanceof HTMLElement && n?.nodeType && (A = n), A) {
                    if (this.options.wrapper !== window) {
                        const x = this.rootElement.getBoundingClientRect();
                        e -= this.isHorizontal ? x.left : x.top
                    }
                    const C = A.getBoundingClientRect();
                    n = (this.isHorizontal ? C.left : C.top) + this.animatedScroll
                }
            }
            if (typeof n == "number") {
                if (n += e, n = Math.round(n), this.options.infinite) {
                    if (h) {
                        this.targetScroll = this.animatedScroll = this.scroll;
                        const A = n - this.animatedScroll;
                        A > this.limit / 2 ? n = n - this.limit : A < -this.limit / 2 && (n = n + this.limit)
                    }
                } else n = Og(0, n, this.limit);
                if (n === this.targetScroll) {
                    l?.(this), f?.(this);
                    return
                }
                if (this.userData = T ?? {}, t) {
                    this.animatedScroll = this.targetScroll = n, this.setScroll(this.scroll), this.reset(), this.preventNextNativeScrollEvent(), this.emit(), f?.(this), this.userData = {}, requestAnimationFrame(() => {
                        this.dispatchScrollendEvent()
                    });
                    return
                }
                h || (this.targetScroll = n), typeof i == "number" && typeof a != "function" ? a = Xd : typeof a == "function" && typeof i != "number" && (i = 1), this.animate.fromTo(this.animatedScroll, n, {
                    duration: i,
                    easing: a,
                    lerp: u,
                    onStart: () => {
                        r && (this.isLocked = !0), this.isScrolling = "smooth", l?.(this)
                    },
                    onUpdate: (A, C) => {
                        this.isScrolling = "smooth", this.lastVelocity = this.velocity, this.velocity = A - this.animatedScroll, this.direction = Math.sign(this.velocity), this.animatedScroll = A, this.setScroll(this.scroll), h && (this.targetScroll = A), C || this.emit(), C && (this.reset(), this.emit(), f?.(this), this.userData = {}, requestAnimationFrame(() => {
                            this.dispatchScrollendEvent()
                        }), this.preventNextNativeScrollEvent())
                    }
                })
            }
        }
    }

    preventNextNativeScrollEvent() {
        this._preventNextNativeScrollEvent = !0, requestAnimationFrame(() => {
            this._preventNextNativeScrollEvent = !1
        })
    }

    checkNestedScroll(n, {deltaX: e, deltaY: t}) {
        const r = Date.now(), i = n._lenis ??= {};
        let a, u, l, f, p, h, T, A;
        const C = this.options.gestureOrientation;
        if (r - (i.time ?? 0) > 2e3) {
            i.time = Date.now();
            const O = window.getComputedStyle(n);
            i.computedStyle = O;
            const m = O.overflowX, s = O.overflowY;
            if (a = ["auto", "overlay", "scroll"].includes(m), u = ["auto", "overlay", "scroll"].includes(s), i.hasOverflowX = a, i.hasOverflowY = u, !a && !u || C === "vertical" && !u || C === "horizontal" && !a) return !1;
            p = n.scrollWidth, h = n.scrollHeight, T = n.clientWidth, A = n.clientHeight, l = p > T, f = h > A, i.isScrollableX = l, i.isScrollableY = f, i.scrollWidth = p, i.scrollHeight = h, i.clientWidth = T, i.clientHeight = A
        } else l = i.isScrollableX, f = i.isScrollableY, a = i.hasOverflowX, u = i.hasOverflowY, p = i.scrollWidth, h = i.scrollHeight, T = i.clientWidth, A = i.clientHeight;
        if (!a && !u || !l && !f || C === "vertical" && (!u || !f) || C === "horizontal" && (!a || !l)) return !1;
        let x;
        if (C === "horizontal") x = "x"; else if (C === "vertical") x = "y"; else {
            const O = e !== 0, m = t !== 0;
            O && a && l && (x = "x"), m && u && f && (x = "y")
        }
        if (!x) return !1;
        let v, k, P, E, M;
        if (x === "x") v = n.scrollLeft, k = p - T, P = e, E = a, M = l; else if (x === "y") v = n.scrollTop, k = h - A, P = t, E = u, M = f; else return !1;
        return (P > 0 ? v < k : v > 0) && E && M
    }

    get rootElement() {
        return this.options.wrapper === window ? document.documentElement : this.options.wrapper
    }

    get limit() {
        return this.options.__experimental__naiveDimensions ? this.isHorizontal ? this.rootElement.scrollWidth - this.rootElement.clientWidth : this.rootElement.scrollHeight - this.rootElement.clientHeight : this.dimensions.limit[this.isHorizontal ? "x" : "y"]
    }

    get isHorizontal() {
        return this.options.orientation === "horizontal"
    }

    get actualScroll() {
        const n = this.options.wrapper;
        return this.isHorizontal ? n.scrollX ?? n.scrollLeft : n.scrollY ?? n.scrollTop
    }

    get scroll() {
        return this.options.infinite ? h_(this.animatedScroll, this.limit) : this.animatedScroll
    }

    get progress() {
        return this.limit === 0 ? 1 : this.scroll / this.limit
    }

    get isScrolling() {
        return this._isScrolling
    }

    set isScrolling(n) {
        this._isScrolling !== n && (this._isScrolling = n, this.updateClassName())
    }

    get isStopped() {
        return this._isStopped
    }

    set isStopped(n) {
        this._isStopped !== n && (this._isStopped = n, this.updateClassName())
    }

    get isLocked() {
        return this._isLocked
    }

    set isLocked(n) {
        this._isLocked !== n && (this._isLocked = n, this.updateClassName())
    }

    get isSmooth() {
        return this.isScrolling === "smooth"
    }

    get className() {
        let n = "lenis";
        return this.options.autoToggle && (n += " lenis-autoToggle"), this.isStopped && (n += " lenis-stopped"), this.isLocked && (n += " lenis-locked"), this.isScrolling && (n += " lenis-scrolling"), this.isScrolling === "smooth" && (n += " lenis-smooth"), n
    }

    updateClassName() {
        this.cleanUpClassName(), this.rootElement.className = `${this.rootElement.className} ${this.className}`.trim()
    }

    cleanUpClassName() {
        this.rootElement.className = this.rootElement.className.replace(/lenis(-\w+)?/g, "").trim()
    }
};

function __(n, e) {
    for (var t = 0; t < e.length; t++) {
        var r = e[t];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(n, r.key, r)
    }
}

function b_(n, e, t) {
    return e && __(n.prototype, e), Object.defineProperty(n, "prototype", {writable: !1}), n
}/*!
 * Splide.js
 * Version  : 4.1.4
 * License  : MIT
 * Copyright: 2022 Naotoshi Fujita
 */
var Kd = "(prefers-reduced-motion: reduce)", Io = 1, w_ = 2, Zo = 3, sa = 4, vs = 5, du = 6, Du = 7,
    x_ = {CREATED: Io, MOUNTED: w_, IDLE: Zo, MOVING: sa, SCROLLING: vs, DRAGGING: du, DESTROYED: Du};

function fi(n) {
    n.length = 0
}

function Ni(n, e, t) {
    return Array.prototype.slice.call(n, e, t)
}

function Pt(n) {
    return n.bind.apply(n, [null].concat(Ni(arguments, 1)))
}

var Pg = setTimeout, kc = function () {
};

function Jd(n) {
    return requestAnimationFrame(n)
}

function Gu(n, e) {
    return typeof e === n
}

function ts(n) {
    return !pf(n) && Gu("object", n)
}

var df = Array.isArray, Dg = Pt(Gu, "function"), Di = Pt(Gu, "string"), ms = Pt(Gu, "undefined");

function pf(n) {
    return n === null
}

function Rg(n) {
    try {
        return n instanceof (n.ownerDocument.defaultView || window).HTMLElement
    } catch {
        return !1
    }
}

function ys(n) {
    return df(n) ? n : [n]
}

function yn(n, e) {
    ys(n).forEach(e)
}

function hf(n, e) {
    return n.indexOf(e) > -1
}

function pu(n, e) {
    return n.push.apply(n, ys(e)), n
}

function oi(n, e, t) {
    n && yn(e, function (r) {
        r && n.classList[t ? "add" : "remove"](r)
    })
}

function Wn(n, e) {
    oi(n, Di(e) ? e.split(" ") : e, !0)
}

function _s(n, e) {
    yn(e, n.appendChild.bind(n))
}

function gf(n, e) {
    yn(n, function (t) {
        var r = (e || t).parentNode;
        r && r.insertBefore(t, e)
    })
}

function rs(n, e) {
    return Rg(n) && (n.msMatchesSelector || n.matches).call(n, e)
}

function Mg(n, e) {
    var t = n ? Ni(n.children) : [];
    return e ? t.filter(function (r) {
        return rs(r, e)
    }) : t
}

function bs(n, e) {
    return e ? Mg(n, e)[0] : n.firstElementChild
}

var ns = Object.keys;

function uo(n, e, t) {
    return n && (t ? ns(n).reverse() : ns(n)).forEach(function (r) {
        r !== "__proto__" && e(n[r], r)
    }), n
}

function is(n) {
    return Ni(arguments, 1).forEach(function (e) {
        uo(e, function (t, r) {
            n[r] = e[r]
        })
    }), n
}

function Si(n) {
    return Ni(arguments, 1).forEach(function (e) {
        uo(e, function (t, r) {
            df(t) ? n[r] = t.slice() : ts(t) ? n[r] = Si({}, ts(n[r]) ? n[r] : {}, t) : n[r] = t
        })
    }), n
}

function Qd(n, e) {
    yn(e || ns(n), function (t) {
        delete n[t]
    })
}

function Gn(n, e) {
    yn(n, function (t) {
        yn(e, function (r) {
            t && t.removeAttribute(r)
        })
    })
}

function tt(n, e, t) {
    ts(e) ? uo(e, function (r, i) {
        tt(n, i, r)
    }) : yn(n, function (r) {
        pf(t) || t === "" ? Gn(r, e) : r.setAttribute(e, String(t))
    })
}

function qo(n, e, t) {
    var r = document.createElement(n);
    return e && (Di(e) ? Wn(r, e) : tt(r, e)), t && _s(t, r), r
}

function Tn(n, e, t) {
    if (ms(t)) return getComputedStyle(n)[e];
    pf(t) || (n.style[e] = "" + t)
}

function os(n, e) {
    Tn(n, "display", e)
}

function Lg(n) {
    n.setActive && n.setActive() || n.focus({preventScroll: !0})
}

function En(n, e) {
    return n.getAttribute(e)
}

function Zd(n, e) {
    return n && n.classList.contains(e)
}

function fn(n) {
    return n.getBoundingClientRect()
}

function vo(n) {
    yn(n, function (e) {
        e && e.parentNode && e.parentNode.removeChild(e)
    })
}

function Ng(n) {
    return bs(new DOMParser().parseFromString(n, "text/html").body)
}

function ri(n, e) {
    n.preventDefault(), e && (n.stopPropagation(), n.stopImmediatePropagation())
}

function Ig(n, e) {
    return n && n.querySelector(e)
}

function vf(n, e) {
    return e ? Ni(n.querySelectorAll(e)) : []
}

function ai(n, e) {
    oi(n, e, !1)
}

function Tc(n) {
    return n.timeStamp
}

function Wi(n) {
    return Di(n) ? n : n ? n + "px" : ""
}

var ws = "splide", mf = "data-" + ws;

function Ha(n, e) {
    if (!n) throw new Error("[" + ws + "] " + (e || ""))
}

var Ri = Math.min, Ru = Math.max, Mu = Math.floor, as = Math.ceil, Mr = Math.abs;

function jg(n, e, t) {
    return Mr(n - e) < t
}

function hu(n, e, t, r) {
    var i = Ri(e, t), a = Ru(e, t);
    return r ? i < n && n < a : i <= n && n <= a
}

function Po(n, e, t) {
    var r = Ri(e, t), i = Ru(e, t);
    return Ri(Ru(r, n), i)
}

function Ec(n) {
    return +(n > 0) - +(n < 0)
}

function Oc(n, e) {
    return yn(e, function (t) {
        n = n.replace("%s", "" + t)
    }), n
}

function yf(n) {
    return n < 10 ? "0" + n : "" + n
}

var ep = {};

function S_(n) {
    return "" + n + yf(ep[n] = (ep[n] || 0) + 1)
}

function Fg() {
    var n = [];

    function e(u, l, f, p) {
        i(u, l, function (h, T, A) {
            var C = "addEventListener" in h,
                x = C ? h.removeEventListener.bind(h, T, f, p) : h.removeListener.bind(h, f);
            C ? h.addEventListener(T, f, p) : h.addListener(f), n.push([h, T, A, f, x])
        })
    }

    function t(u, l, f) {
        i(u, l, function (p, h, T) {
            n = n.filter(function (A) {
                return A[0] === p && A[1] === h && A[2] === T && (!f || A[3] === f) ? (A[4](), !1) : !0
            })
        })
    }

    function r(u, l, f) {
        var p, h = !0;
        return typeof CustomEvent == "function" ? p = new CustomEvent(l, {
            bubbles: h,
            detail: f
        }) : (p = document.createEvent("CustomEvent"), p.initCustomEvent(l, h, !1, f)), u.dispatchEvent(p), p
    }

    function i(u, l, f) {
        yn(u, function (p) {
            p && yn(l, function (h) {
                h.split(" ").forEach(function (T) {
                    var A = T.split(".");
                    f(p, A[0], A[1])
                })
            })
        })
    }

    function a() {
        n.forEach(function (u) {
            u[4]()
        }), fi(n)
    }

    return {bind: e, unbind: t, dispatch: r, destroy: a}
}

var bo = "mounted", tp = "ready", Mi = "move", xs = "moved", Bg = "click", k_ = "active", T_ = "inactive",
    E_ = "visible", O_ = "hidden", ir = "refresh", qr = "updated", ss = "resize", _f = "resized", C_ = "drag",
    A_ = "dragging", P_ = "dragged", bf = "scroll", ua = "scrolled", D_ = "overflow", Hg = "destroy",
    R_ = "arrows:mounted", M_ = "arrows:updated", L_ = "pagination:mounted", N_ = "pagination:updated",
    Vg = "navigation:mounted", zg = "autoplay:play", I_ = "autoplay:playing", qg = "autoplay:pause",
    Ug = "lazyload:loaded", $g = "sk", Wg = "sh", Lu = "ei";

function jt(n) {
    var e = n ? n.event.bus : document.createDocumentFragment(), t = Fg();

    function r(a, u) {
        t.bind(e, ys(a).join(" "), function (l) {
            u.apply(u, df(l.detail) ? l.detail : [])
        })
    }

    function i(a) {
        t.dispatch(e, a, Ni(arguments, 1))
    }

    return n && n.event.on(Hg, t.destroy), is(t, {bus: e, on: r, off: Pt(t.unbind, e), emit: i})
}

function Yu(n, e, t, r) {
    var i = Date.now, a, u = 0, l, f = !0, p = 0;

    function h() {
        if (!f) {
            if (u = n ? Ri((i() - a) / n, 1) : 1, t && t(u), u >= 1 && (e(), a = i(), r && ++p >= r)) return A();
            l = Jd(h)
        }
    }

    function T(P) {
        P || x(), a = i() - (P ? u * n : 0), f = !1, l = Jd(h)
    }

    function A() {
        f = !0
    }

    function C() {
        a = i(), u = 0, t && t(u)
    }

    function x() {
        l && cancelAnimationFrame(l), u = 0, l = 0, f = !0
    }

    function v(P) {
        n = P
    }

    function k() {
        return f
    }

    return {start: T, rewind: C, pause: A, cancel: x, set: v, isPaused: k}
}

function j_(n) {
    var e = n;

    function t(i) {
        e = i
    }

    function r(i) {
        return hf(ys(i), e)
    }

    return {set: t, is: r}
}

function F_(n, e) {
    var t = Yu(0, n, null, 1);
    return function () {
        t.isPaused() && t.start()
    }
}

function B_(n, e, t) {
    var r = n.state, i = t.breakpoints || {}, a = t.reducedMotion || {}, u = Fg(), l = [];

    function f() {
        var x = t.mediaQuery === "min";
        ns(i).sort(function (v, k) {
            return x ? +v - +k : +k - +v
        }).forEach(function (v) {
            h(i[v], "(" + (x ? "min" : "max") + "-width:" + v + "px)")
        }), h(a, Kd), T()
    }

    function p(x) {
        x && u.destroy()
    }

    function h(x, v) {
        var k = matchMedia(v);
        u.bind(k, "change", T), l.push([x, k])
    }

    function T() {
        var x = r.is(Du), v = t.direction, k = l.reduce(function (P, E) {
            return Si(P, E[1].matches ? E[0] : {})
        }, {});
        Qd(t), C(k), t.destroy ? n.destroy(t.destroy === "completely") : x ? (p(!0), n.mount()) : v !== t.direction && n.refresh()
    }

    function A(x) {
        matchMedia(Kd).matches && (x ? Si(t, a) : Qd(t, ns(a)))
    }

    function C(x, v, k) {
        Si(t, x), v && Si(Object.getPrototypeOf(t), x), (k || !r.is(Io)) && n.emit(qr, t)
    }

    return {setup: f, destroy: p, reduce: A, set: C}
}

var Xu = "Arrow", Ku = Xu + "Left", Ju = Xu + "Right", Gg = Xu + "Up", Yg = Xu + "Down", rp = "rtl", Qu = "ttb", Fl = {
    width: ["height"],
    left: ["top", "right"],
    right: ["bottom", "left"],
    x: ["y"],
    X: ["Y"],
    Y: ["X"],
    ArrowLeft: [Gg, Ju],
    ArrowRight: [Yg, Ku]
};

function H_(n, e, t) {
    function r(a, u, l) {
        l = l || t.direction;
        var f = l === rp && !u ? 1 : l === Qu ? 0 : -1;
        return Fl[a] && Fl[a][f] || a.replace(/width|left|right/i, function (p, h) {
            var T = Fl[p.toLowerCase()][f] || p;
            return h > 0 ? T.charAt(0).toUpperCase() + T.slice(1) : T
        })
    }

    function i(a) {
        return a * (t.direction === rp ? 1 : -1)
    }

    return {resolve: r, orient: i}
}

var ui = "role", Uo = "tabindex", V_ = "disabled", An = "aria-", Ss = An + "controls", Xg = An + "current",
    np = An + "selected", gn = An + "label", wf = An + "labelledby", Kg = An + "hidden", xf = An + "orientation",
    us = An + "roledescription", ip = An + "live", op = An + "busy", ap = An + "atomic",
    Sf = [ui, Uo, V_, Ss, Xg, gn, wf, Kg, xf, us], Xn = ws + "__", Ii = "is-", Bl = ws, sp = Xn + "track",
    z_ = Xn + "list", Zu = Xn + "slide", Jg = Zu + "--clone", q_ = Zu + "__container", kf = Xn + "arrows",
    el = Xn + "arrow", Qg = el + "--prev", Zg = el + "--next", tl = Xn + "pagination", ev = tl + "__page",
    U_ = Xn + "progress", $_ = U_ + "__bar", W_ = Xn + "toggle", G_ = Xn + "spinner", Y_ = Xn + "sr",
    X_ = Ii + "initialized", mo = Ii + "active", tv = Ii + "prev", rv = Ii + "next", Cc = Ii + "visible",
    Ac = Ii + "loading", nv = Ii + "focus-in", iv = Ii + "overflow", K_ = [mo, Cc, tv, rv, Ac, nv, iv],
    J_ = {slide: Zu, clone: Jg, arrows: kf, arrow: el, prev: Qg, next: Zg, pagination: tl, page: ev, spinner: G_};

function Q_(n, e) {
    if (Dg(n.closest)) return n.closest(e);
    for (var t = n; t && t.nodeType === 1 && !rs(t, e);) t = t.parentElement;
    return t
}

var Z_ = 5, up = 200, ov = "touchstart mousedown", Hl = "touchmove mousemove",
    Vl = "touchend touchcancel mouseup click";

function eb(n, e, t) {
    var r = jt(n), i = r.on, a = r.bind, u = n.root, l = t.i18n, f = {}, p = [], h = [], T = [], A, C, x;

    function v() {
        M(), d(), E()
    }

    function k() {
        i(ir, P), i(ir, v), i(qr, E), a(document, ov + " keydown", function (s) {
            x = s.type === "keydown"
        }, {capture: !0}), a(u, "focusin", function () {
            oi(u, nv, !!x)
        })
    }

    function P(s) {
        var S = Sf.concat("style");
        fi(p), ai(u, h), ai(A, T), Gn([A, C], S), Gn(u, s ? S : ["style", us])
    }

    function E() {
        ai(u, h), ai(A, T), h = m(Bl), T = m(sp), Wn(u, h), Wn(A, T), tt(u, gn, t.label), tt(u, wf, t.labelledby)
    }

    function M() {
        A = O("." + sp), C = bs(A, "." + z_), Ha(A && C, "A track/list element is missing."), pu(p, Mg(C, "." + Zu + ":not(." + Jg + ")")), uo({
            arrows: kf,
            pagination: tl,
            prev: Qg,
            next: Zg,
            bar: $_,
            toggle: W_
        }, function (s, S) {
            f[S] = O("." + s)
        }), is(f, {root: u, track: A, list: C, slides: p})
    }

    function d() {
        var s = u.id || S_(ws), S = t.role;
        u.id = s, A.id = A.id || s + "-track", C.id = C.id || s + "-list", !En(u, ui) && u.tagName !== "SECTION" && S && tt(u, ui, S), tt(u, us, l.carousel), tt(C, ui, "presentation")
    }

    function O(s) {
        var S = Ig(u, s);
        return S && Q_(S, "." + Bl) === u ? S : void 0
    }

    function m(s) {
        return [s + "--" + t.type, s + "--" + t.direction, t.drag && s + "--draggable", t.isNavigation && s + "--nav", s === Bl && mo]
    }

    return is(f, {setup: v, mount: k, destroy: P})
}

var ea = "slide", la = "loop", ks = "fade";

function tb(n, e, t, r) {
    var i = jt(n), a = i.on, u = i.emit, l = i.bind, f = n.Components, p = n.root, h = n.options, T = h.isNavigation,
        A = h.updateOnMove, C = h.i18n, x = h.pagination, v = h.slideFocus, k = f.Direction.resolve, P = En(r, "style"),
        E = En(r, gn), M = t > -1, d = bs(r, "." + q_), O;

    function m() {
        M || (r.id = p.id + "-slide" + yf(e + 1), tt(r, ui, x ? "tabpanel" : "group"), tt(r, us, C.slide), tt(r, gn, E || Oc(C.slideLabel, [e + 1, n.length]))), s()
    }

    function s() {
        l(r, "click", Pt(u, Bg, z)), l(r, "keydown", Pt(u, $g, z)), a([xs, Wg, ua], D), a(Vg, _), A && a(Mi, y)
    }

    function S() {
        O = !0, i.destroy(), ai(r, K_), Gn(r, Sf), tt(r, "style", P), tt(r, gn, E || "")
    }

    function _() {
        var G = n.splides.map(function (w) {
            var F = w.splide.Components.Slides.getAt(e);
            return F ? F.slide.id : ""
        }).join(" ");
        tt(r, gn, Oc(C.slideX, (M ? t : e) + 1)), tt(r, Ss, G), tt(r, ui, v ? "button" : ""), v && Gn(r, us)
    }

    function y() {
        O || D()
    }

    function D() {
        if (!O) {
            var G = n.index;
            R(), L(), oi(r, tv, e === G - 1), oi(r, rv, e === G + 1)
        }
    }

    function R() {
        var G = q();
        G !== Zd(r, mo) && (oi(r, mo, G), tt(r, Xg, T && G || ""), u(G ? k_ : T_, z))
    }

    function L() {
        var G = $(), w = !G && (!q() || M);
        if (n.state.is([sa, vs]) || tt(r, Kg, w || ""), tt(vf(r, h.focusableNodes || ""), Uo, w ? -1 : ""), v && tt(r, Uo, w ? -1 : 0), G !== Zd(r, Cc) && (oi(r, Cc, G), u(G ? E_ : O_, z)), !G && document.activeElement === r) {
            var F = f.Slides.getAt(n.index);
            F && Lg(F.slide)
        }
    }

    function B(G, w, F) {
        Tn(F && d || r, G, w)
    }

    function q() {
        var G = n.index;
        return G === e || h.cloneStatus && G === t
    }

    function $() {
        if (n.is(ks)) return q();
        var G = fn(f.Elements.track), w = fn(r), F = k("left", !0), X = k("right", !0);
        return Mu(G[F]) <= as(w[F]) && Mu(w[X]) <= as(G[X])
    }

    function H(G, w) {
        var F = Mr(G - e);
        return !M && (h.rewind || n.is(la)) && (F = Ri(F, n.length - F)), F <= w
    }

    var z = {
        index: e,
        slideIndex: t,
        slide: r,
        container: d,
        isClone: M,
        mount: m,
        destroy: S,
        update: D,
        style: B,
        isWithin: H
    };
    return z
}

function rb(n, e, t) {
    var r = jt(n), i = r.on, a = r.emit, u = r.bind, l = e.Elements, f = l.slides, p = l.list, h = [];

    function T() {
        A(), i(ir, C), i(ir, A)
    }

    function A() {
        f.forEach(function (D, R) {
            v(D, R, -1)
        })
    }

    function C() {
        O(function (D) {
            D.destroy()
        }), fi(h)
    }

    function x() {
        O(function (D) {
            D.update()
        })
    }

    function v(D, R, L) {
        var B = tb(n, R, L, D);
        B.mount(), h.push(B), h.sort(function (q, $) {
            return q.index - $.index
        })
    }

    function k(D) {
        return D ? m(function (R) {
            return !R.isClone
        }) : h
    }

    function P(D) {
        var R = e.Controller, L = R.toIndex(D), B = R.hasFocus() ? 1 : t.perPage;
        return m(function (q) {
            return hu(q.index, L, L + B - 1)
        })
    }

    function E(D) {
        return m(D)[0]
    }

    function M(D, R) {
        yn(D, function (L) {
            if (Di(L) && (L = Ng(L)), Rg(L)) {
                var B = f[R];
                B ? gf(L, B) : _s(p, L), Wn(L, t.classes.slide), S(L, Pt(a, ss))
            }
        }), a(ir)
    }

    function d(D) {
        vo(m(D).map(function (R) {
            return R.slide
        })), a(ir)
    }

    function O(D, R) {
        k(R).forEach(D)
    }

    function m(D) {
        return h.filter(Dg(D) ? D : function (R) {
            return Di(D) ? rs(R.slide, D) : hf(ys(D), R.index)
        })
    }

    function s(D, R, L) {
        O(function (B) {
            B.style(D, R, L)
        })
    }

    function S(D, R) {
        var L = vf(D, "img"), B = L.length;
        B ? L.forEach(function (q) {
            u(q, "load error", function () {
                --B || R()
            })
        }) : R()
    }

    function _(D) {
        return D ? f.length : h.length
    }

    function y() {
        return h.length > t.perPage
    }

    return {
        mount: T,
        destroy: C,
        update: x,
        register: v,
        get: k,
        getIn: P,
        getAt: E,
        add: M,
        remove: d,
        forEach: O,
        filter: m,
        style: s,
        getLength: _,
        isEnough: y
    }
}

function nb(n, e, t) {
    var r = jt(n), i = r.on, a = r.bind, u = r.emit, l = e.Slides, f = e.Direction.resolve, p = e.Elements, h = p.root,
        T = p.track, A = p.list, C = l.getAt, x = l.style, v, k, P;

    function E() {
        M(), a(window, "resize load", F_(Pt(u, ss))), i([qr, ir], M), i(ss, d)
    }

    function M() {
        v = t.direction === Qu, Tn(h, "maxWidth", Wi(t.width)), Tn(T, f("paddingLeft"), O(!1)), Tn(T, f("paddingRight"), O(!0)), d(!0)
    }

    function d(z) {
        var G = fn(h);
        (z || k.width !== G.width || k.height !== G.height) && (Tn(T, "height", m()), x(f("marginRight"), Wi(t.gap)), x("width", S()), x("height", _(), !0), k = G, u(_f), P !== (P = H()) && (oi(h, iv, P), u(D_, P)))
    }

    function O(z) {
        var G = t.padding, w = f(z ? "right" : "left");
        return G && Wi(G[w] || (ts(G) ? 0 : G)) || "0px"
    }

    function m() {
        var z = "";
        return v && (z = s(), Ha(z, "height or heightRatio is missing."), z = "calc(" + z + " - " + O(!1) + " - " + O(!0) + ")"), z
    }

    function s() {
        return Wi(t.height || fn(A).width * t.heightRatio)
    }

    function S() {
        return t.autoWidth ? null : Wi(t.fixedWidth) || (v ? "" : y())
    }

    function _() {
        return Wi(t.fixedHeight) || (v ? t.autoHeight ? null : y() : s())
    }

    function y() {
        var z = Wi(t.gap);
        return "calc((100%" + (z && " + " + z) + ")/" + (t.perPage || 1) + (z && " - " + z) + ")"
    }

    function D() {
        return fn(A)[f("width")]
    }

    function R(z, G) {
        var w = C(z || 0);
        return w ? fn(w.slide)[f("width")] + (G ? 0 : q()) : 0
    }

    function L(z, G) {
        var w = C(z);
        if (w) {
            var F = fn(w.slide)[f("right")], X = fn(A)[f("left")];
            return Mr(F - X) + (G ? 0 : q())
        }
        return 0
    }

    function B(z) {
        return L(n.length - 1) - L(0) + R(0, z)
    }

    function q() {
        var z = C(0);
        return z && parseFloat(Tn(z.slide, f("marginRight"))) || 0
    }

    function $(z) {
        return parseFloat(Tn(T, f("padding" + (z ? "Right" : "Left")))) || 0
    }

    function H() {
        return n.is(ks) || B(!0) > D()
    }

    return {mount: E, resize: d, listSize: D, slideSize: R, sliderSize: B, totalSize: L, getPadding: $, isOverflow: H}
}

var ib = 2;

function ob(n, e, t) {
    var r = jt(n), i = r.on, a = e.Elements, u = e.Slides, l = e.Direction.resolve, f = [], p;

    function h() {
        i(ir, T), i([qr, ss], C), (p = k()) && (x(p), e.Layout.resize(!0))
    }

    function T() {
        A(), h()
    }

    function A() {
        vo(f), fi(f), r.destroy()
    }

    function C() {
        var P = k();
        p !== P && (p < P || !P) && r.emit(ir)
    }

    function x(P) {
        var E = u.get().slice(), M = E.length;
        if (M) {
            for (; E.length < P;) pu(E, E);
            pu(E.slice(-P), E.slice(0, P)).forEach(function (d, O) {
                var m = O < P, s = v(d.slide, O);
                m ? gf(s, E[0].slide) : _s(a.list, s), pu(f, s), u.register(s, O - P + (m ? 0 : M), d.index)
            })
        }
    }

    function v(P, E) {
        var M = P.cloneNode(!0);
        return Wn(M, t.classes.clone), M.id = n.root.id + "-clone" + yf(E + 1), M
    }

    function k() {
        var P = t.clones;
        if (!n.is(la)) P = 0; else if (ms(P)) {
            var E = t[l("fixedWidth")] && e.Layout.slideSize(0), M = E && as(fn(a.track)[l("width")] / E);
            P = M || t[l("autoWidth")] && n.length || t.perPage * ib
        }
        return P
    }

    return {mount: h, destroy: A}
}

function ab(n, e, t) {
    var r = jt(n), i = r.on, a = r.emit, u = n.state.set, l = e.Layout, f = l.slideSize, p = l.getPadding,
        h = l.totalSize, T = l.listSize, A = l.sliderSize, C = e.Direction, x = C.resolve, v = C.orient, k = e.Elements,
        P = k.list, E = k.track, M;

    function d() {
        M = e.Transition, i([bo, _f, qr, ir], O)
    }

    function O() {
        e.Controller.isBusy() || (e.Scroll.cancel(), s(n.index), e.Slides.update())
    }

    function m(w, F, X, W) {
        w !== F && z(w > X) && (D(), S(y(B(), w > X), !0)), u(sa), a(Mi, F, X, w), M.start(F, function () {
            u(Zo), a(xs, F, X, w), W && W()
        })
    }

    function s(w) {
        S(L(w, !0))
    }

    function S(w, F) {
        if (!n.is(ks)) {
            var X = F ? w : _(w);
            Tn(P, "transform", "translate" + x("X") + "(" + X + "px)"), w !== X && a(Wg)
        }
    }

    function _(w) {
        if (n.is(la)) {
            var F = R(w), X = F > e.Controller.getEnd(), W = F < 0;
            (W || X) && (w = y(w, X))
        }
        return w
    }

    function y(w, F) {
        var X = w - H(F), W = A();
        return w -= v(W * (as(Mr(X) / W) || 1)) * (F ? 1 : -1), w
    }

    function D() {
        S(B(), !0), M.cancel()
    }

    function R(w) {
        for (var F = e.Slides.get(), X = 0, W = 1 / 0, Q = 0; Q < F.length; Q++) {
            var ae = F[Q].index, K = Mr(L(ae, !0) - w);
            if (K <= W) W = K, X = ae; else break
        }
        return X
    }

    function L(w, F) {
        var X = v(h(w - 1) - $(w));
        return F ? q(X) : X
    }

    function B() {
        var w = x("left");
        return fn(P)[w] - fn(E)[w] + v(p(!1))
    }

    function q(w) {
        return t.trimSpace && n.is(ea) && (w = Po(w, 0, v(A(!0) - T()))), w
    }

    function $(w) {
        var F = t.focus;
        return F === "center" ? (T() - f(w, !0)) / 2 : +F * f(w) || 0
    }

    function H(w) {
        return L(w ? e.Controller.getEnd() : 0, !!t.trimSpace)
    }

    function z(w) {
        var F = v(y(B(), w));
        return w ? F >= 0 : F <= P[x("scrollWidth")] - fn(E)[x("width")]
    }

    function G(w, F) {
        F = ms(F) ? B() : F;
        var X = w !== !0 && v(F) < v(H(!1)), W = w !== !1 && v(F) > v(H(!0));
        return X || W
    }

    return {
        mount: d,
        move: m,
        jump: s,
        translate: S,
        shift: y,
        cancel: D,
        toIndex: R,
        toPosition: L,
        getPosition: B,
        getLimit: H,
        exceededLimit: G,
        reposition: O
    }
}

function sb(n, e, t) {
    var r = jt(n), i = r.on, a = r.emit, u = e.Move, l = u.getPosition, f = u.getLimit, p = u.toPosition, h = e.Slides,
        T = h.isEnough, A = h.getLength, C = t.omitEnd, x = n.is(la), v = n.is(ea), k = Pt(B, !1), P = Pt(B, !0),
        E = t.start || 0, M, d = E, O, m, s;

    function S() {
        _(), i([qr, ir, Lu], _), i(_f, y)
    }

    function _() {
        O = A(!0), m = t.perMove, s = t.perPage, M = z();
        var K = Po(E, 0, C ? M : O - 1);
        K !== E && (E = K, u.reposition())
    }

    function y() {
        M !== z() && a(Lu)
    }

    function D(K, le, Z) {
        if (!ae()) {
            var oe = L(K), we = H(oe);
            we > -1 && (le || we !== E) && (X(we), u.move(oe, we, d, Z))
        }
    }

    function R(K, le, Z, oe) {
        e.Scroll.scroll(K, le, Z, function () {
            var we = H(u.toIndex(l()));
            X(C ? Ri(we, M) : we), oe && oe()
        })
    }

    function L(K) {
        var le = E;
        if (Di(K)) {
            var Z = K.match(/([+\-<>])(\d+)?/) || [], oe = Z[1], we = Z[2];
            oe === "+" || oe === "-" ? le = q(E + +("" + oe + (+we || 1)), E) : oe === ">" ? le = we ? G(+we) : k(!0) : oe === "<" && (le = P(!0))
        } else le = x ? K : Po(K, 0, M);
        return le
    }

    function B(K, le) {
        var Z = m || (Q() ? 1 : s), oe = q(E + Z * (K ? -1 : 1), E, !(m || Q()));
        return oe === -1 && v && !jg(l(), f(!K), 1) ? K ? 0 : M : le ? oe : H(oe)
    }

    function q(K, le, Z) {
        if (T() || Q()) {
            var oe = $(K);
            oe !== K && (le = K, K = oe, Z = !1), K < 0 || K > M ? !m && (hu(0, K, le, !0) || hu(M, le, K, !0)) ? K = G(w(K)) : x ? K = Z ? K < 0 ? -(O % s || s) : O : K : t.rewind ? K = K < 0 ? M : 0 : K = -1 : Z && K !== le && (K = G(w(le) + (K < le ? -1 : 1)))
        } else K = -1;
        return K
    }

    function $(K) {
        if (v && t.trimSpace === "move" && K !== E) for (var le = l(); le === p(K, !0) && hu(K, 0, n.length - 1, !t.rewind);) K < E ? --K : ++K;
        return K
    }

    function H(K) {
        return x ? (K + O) % O || 0 : K
    }

    function z() {
        for (var K = O - (Q() || x && m ? 1 : s); C && K-- > 0;) if (p(O - 1, !0) !== p(K, !0)) {
            K++;
            break
        }
        return Po(K, 0, O - 1)
    }

    function G(K) {
        return Po(Q() ? K : s * K, 0, M)
    }

    function w(K) {
        return Q() ? Ri(K, M) : Mu((K >= M ? O - 1 : K) / s)
    }

    function F(K) {
        var le = u.toIndex(K);
        return v ? Po(le, 0, M) : le
    }

    function X(K) {
        K !== E && (d = E, E = K)
    }

    function W(K) {
        return K ? d : E
    }

    function Q() {
        return !ms(t.focus) || t.isNavigation
    }

    function ae() {
        return n.state.is([sa, vs]) && !!t.waitForTransition
    }

    return {
        mount: S,
        go: D,
        scroll: R,
        getNext: k,
        getPrev: P,
        getAdjacent: B,
        getEnd: z,
        setIndex: X,
        getIndex: W,
        toIndex: G,
        toPage: w,
        toDest: F,
        hasFocus: Q,
        isBusy: ae
    }
}

var ub = "http://www.w3.org/2000/svg",
    lb = "m15.5 0.932-4.3 4.38 14.5 14.6-14.5 14.5 4.3 4.4 14.6-14.6 4.4-4.3-4.4-4.4-14.6-14.6z", Xs = 40;

function cb(n, e, t) {
    var r = jt(n), i = r.on, a = r.bind, u = r.emit, l = t.classes, f = t.i18n, p = e.Elements, h = e.Controller,
        T = p.arrows, A = p.track, C = T, x = p.prev, v = p.next, k, P, E = {};

    function M() {
        O(), i(qr, d)
    }

    function d() {
        m(), M()
    }

    function O() {
        var R = t.arrows;
        R && !(x && v) && _(), x && v && (is(E, {
            prev: x,
            next: v
        }), os(C, R ? "" : "none"), Wn(C, P = kf + "--" + t.direction), R && (s(), D(), tt([x, v], Ss, A.id), u(R_, x, v)))
    }

    function m() {
        r.destroy(), ai(C, P), k ? (vo(T ? [x, v] : C), x = v = null) : Gn([x, v], Sf)
    }

    function s() {
        i([bo, xs, ir, ua, Lu], D), a(v, "click", Pt(S, ">")), a(x, "click", Pt(S, "<"))
    }

    function S(R) {
        h.go(R, !0)
    }

    function _() {
        C = T || qo("div", l.arrows), x = y(!0), v = y(!1), k = !0, _s(C, [x, v]), !T && gf(C, A)
    }

    function y(R) {
        var L = '<button class="' + l.arrow + " " + (R ? l.prev : l.next) + '" type="button"><svg xmlns="' + ub + '" viewBox="0 0 ' + Xs + " " + Xs + '" width="' + Xs + '" height="' + Xs + '" focusable="false"><path d="' + (t.arrowPath || lb) + '" />';
        return Ng(L)
    }

    function D() {
        if (x && v) {
            var R = n.index, L = h.getPrev(), B = h.getNext(), q = L > -1 && R < L ? f.last : f.prev,
                $ = B > -1 && R > B ? f.first : f.next;
            x.disabled = L < 0, v.disabled = B < 0, tt(x, gn, q), tt(v, gn, $), u(M_, x, v, L, B)
        }
    }

    return {arrows: E, mount: M, destroy: m, update: D}
}

var fb = mf + "-interval";

function db(n, e, t) {
    var r = jt(n), i = r.on, a = r.bind, u = r.emit, l = Yu(t.interval, n.go.bind(n, ">"), s), f = l.isPaused,
        p = e.Elements, h = e.Elements, T = h.root, A = h.toggle, C = t.autoplay, x, v, k = C === "pause";

    function P() {
        C && (E(), A && tt(A, Ss, p.track.id), k || M(), m())
    }

    function E() {
        t.pauseOnHover && a(T, "mouseenter mouseleave", function (_) {
            x = _.type === "mouseenter", O()
        }), t.pauseOnFocus && a(T, "focusin focusout", function (_) {
            v = _.type === "focusin", O()
        }), A && a(A, "click", function () {
            k ? M() : d(!0)
        }), i([Mi, bf, ir], l.rewind), i(Mi, S)
    }

    function M() {
        f() && e.Slides.isEnough() && (l.start(!t.resetProgress), v = x = k = !1, m(), u(zg))
    }

    function d(_) {
        _ === void 0 && (_ = !0), k = !!_, m(), f() || (l.pause(), u(qg))
    }

    function O() {
        k || (x || v ? d(!1) : M())
    }

    function m() {
        A && (oi(A, mo, !k), tt(A, gn, t.i18n[k ? "play" : "pause"]))
    }

    function s(_) {
        var y = p.bar;
        y && Tn(y, "width", _ * 100 + "%"), u(I_, _)
    }

    function S(_) {
        var y = e.Slides.getAt(_);
        l.set(y && +En(y.slide, fb) || t.interval)
    }

    return {mount: P, destroy: l.cancel, play: M, pause: d, isPaused: f}
}

function pb(n, e, t) {
    var r = jt(n), i = r.on;

    function a() {
        t.cover && (i(Ug, Pt(l, !0)), i([bo, qr, ir], Pt(u, !0)))
    }

    function u(f) {
        e.Slides.forEach(function (p) {
            var h = bs(p.container || p.slide, "img");
            h && h.src && l(f, h, p)
        })
    }

    function l(f, p, h) {
        h.style("background", f ? 'center/cover no-repeat url("' + p.src + '")' : "", !0), os(p, f ? "none" : "")
    }

    return {mount: a, destroy: Pt(u, !1)}
}

var hb = 10, gb = 600, vb = .6, mb = 1.5, yb = 800;

function _b(n, e, t) {
    var r = jt(n), i = r.on, a = r.emit, u = n.state.set, l = e.Move, f = l.getPosition, p = l.getLimit,
        h = l.exceededLimit, T = l.translate, A = n.is(ea), C, x, v = 1;

    function k() {
        i(Mi, d), i([qr, ir], O)
    }

    function P(s, S, _, y, D) {
        var R = f();
        if (d(), _ && (!A || !h())) {
            var L = e.Layout.sliderSize(), B = Ec(s) * L * Mu(Mr(s) / L) || 0;
            s = l.toPosition(e.Controller.toDest(s % L)) + B
        }
        var q = jg(R, s, 1);
        v = 1, S = q ? 0 : S || Ru(Mr(s - R) / mb, yb), x = y, C = Yu(S, E, Pt(M, R, s, D), 1), u(vs), a(bf), C.start()
    }

    function E() {
        u(Zo), x && x(), a(ua)
    }

    function M(s, S, _, y) {
        var D = f(), R = s + (S - s) * m(y), L = (R - D) * v;
        T(D + L), A && !_ && h() && (v *= vb, Mr(L) < hb && P(p(h(!0)), gb, !1, x, !0))
    }

    function d() {
        C && C.cancel()
    }

    function O() {
        C && !C.isPaused() && (d(), E())
    }

    function m(s) {
        var S = t.easingFunc;
        return S ? S(s) : 1 - Math.pow(1 - s, 4)
    }

    return {mount: k, destroy: d, scroll: P, cancel: O}
}

var Do = {passive: !1, capture: !0};

function bb(n, e, t) {
    var r = jt(n), i = r.on, a = r.emit, u = r.bind, l = r.unbind, f = n.state, p = e.Move, h = e.Scroll,
        T = e.Controller, A = e.Elements.track, C = e.Media.reduce, x = e.Direction, v = x.resolve, k = x.orient,
        P = p.getPosition, E = p.exceededLimit, M, d, O, m, s, S = !1, _, y, D;

    function R() {
        u(A, Hl, kc, Do), u(A, Vl, kc, Do), u(A, ov, B, Do), u(A, "click", H, {capture: !0}), u(A, "dragstart", ri), i([bo, qr], L)
    }

    function L() {
        var ne = t.drag;
        ce(!ne), m = ne === "free"
    }

    function B(ne) {
        if (_ = !1, !y) {
            var ge = we(ne);
            oe(ne.target) && (ge || !ne.button) && (T.isBusy() ? ri(ne, !0) : (D = ge ? A : window, s = f.is([sa, vs]), O = null, u(D, Hl, q, Do), u(D, Vl, $, Do), p.cancel(), h.cancel(), z(ne)))
        }
    }

    function q(ne) {
        if (f.is(du) || (f.set(du), a(C_)), ne.cancelable) if (s) {
            p.translate(M + Z(Q(ne)));
            var ge = ae(ne) > up, Te = S !== (S = E());
            (ge || Te) && z(ne), _ = !0, a(A_), ri(ne)
        } else F(ne) && (s = w(ne), ri(ne))
    }

    function $(ne) {
        f.is(du) && (f.set(Zo), a(P_)), s && (G(ne), ri(ne)), l(D, Hl, q), l(D, Vl, $), s = !1
    }

    function H(ne) {
        !y && _ && ri(ne, !0)
    }

    function z(ne) {
        O = d, d = ne, M = P()
    }

    function G(ne) {
        var ge = X(ne), Te = W(ge), Ce = t.rewind && t.rewindByDrag;
        C(!1), m ? T.scroll(Te, 0, t.snap) : n.is(ks) ? T.go(k(Ec(ge)) < 0 ? Ce ? "<" : "-" : Ce ? ">" : "+") : n.is(ea) && S && Ce ? T.go(E(!0) ? ">" : "<") : T.go(T.toDest(Te), !0), C(!0)
    }

    function w(ne) {
        var ge = t.dragMinThreshold, Te = ts(ge), Ce = Te && ge.mouse || 0, te = (Te ? ge.touch : +ge) || 10;
        return Mr(Q(ne)) > (we(ne) ? te : Ce)
    }

    function F(ne) {
        return Mr(Q(ne)) > Mr(Q(ne, !0))
    }

    function X(ne) {
        if (n.is(la) || !S) {
            var ge = ae(ne);
            if (ge && ge < up) return Q(ne) / ge
        }
        return 0
    }

    function W(ne) {
        return P() + Ec(ne) * Ri(Mr(ne) * (t.flickPower || 600), m ? 1 / 0 : e.Layout.listSize() * (t.flickMaxPages || 1))
    }

    function Q(ne, ge) {
        return le(ne, ge) - le(K(ne), ge)
    }

    function ae(ne) {
        return Tc(ne) - Tc(K(ne))
    }

    function K(ne) {
        return d === ne && O || d
    }

    function le(ne, ge) {
        return (we(ne) ? ne.changedTouches[0] : ne)["page" + v(ge ? "Y" : "X")]
    }

    function Z(ne) {
        return ne / (S && n.is(ea) ? Z_ : 1)
    }

    function oe(ne) {
        var ge = t.noDrag;
        return !rs(ne, "." + ev + ", ." + el) && (!ge || !rs(ne, ge))
    }

    function we(ne) {
        return typeof TouchEvent < "u" && ne instanceof TouchEvent
    }

    function me() {
        return s
    }

    function ce(ne) {
        y = ne
    }

    return {mount: R, disable: ce, isDragging: me}
}

var wb = {Spacebar: " ", Right: Ju, Left: Ku, Up: Gg, Down: Yg};

function Tf(n) {
    return n = Di(n) ? n : n.key, wb[n] || n
}

var lp = "keydown";

function xb(n, e, t) {
    var r = jt(n), i = r.on, a = r.bind, u = r.unbind, l = n.root, f = e.Direction.resolve, p, h;

    function T() {
        A(), i(qr, C), i(qr, A), i(Mi, v)
    }

    function A() {
        var P = t.keyboard;
        P && (p = P === "global" ? window : l, a(p, lp, k))
    }

    function C() {
        u(p, lp)
    }

    function x(P) {
        h = P
    }

    function v() {
        var P = h;
        h = !0, Pg(function () {
            h = P
        })
    }

    function k(P) {
        if (!h) {
            var E = Tf(P);
            E === f(Ku) ? n.go("<") : E === f(Ju) && n.go(">")
        }
    }

    return {mount: T, destroy: C, disable: x}
}

var Va = mf + "-lazy", gu = Va + "-srcset", Sb = "[" + Va + "], [" + gu + "]";

function kb(n, e, t) {
    var r = jt(n), i = r.on, a = r.off, u = r.bind, l = r.emit, f = t.lazyLoad === "sequential", p = [xs, ua], h = [];

    function T() {
        t.lazyLoad && (A(), i(ir, A))
    }

    function A() {
        fi(h), C(), f ? P() : (a(p), i(p, x), x())
    }

    function C() {
        e.Slides.forEach(function (E) {
            vf(E.slide, Sb).forEach(function (M) {
                var d = En(M, Va), O = En(M, gu);
                if (d !== M.src || O !== M.srcset) {
                    var m = t.classes.spinner, s = M.parentElement, S = bs(s, "." + m) || qo("span", m, s);
                    h.push([M, E, S]), M.src || os(M, "none")
                }
            })
        })
    }

    function x() {
        h = h.filter(function (E) {
            var M = t.perPage * ((t.preloadPages || 1) + 1) - 1;
            return E[1].isWithin(n.index, M) ? v(E) : !0
        }), h.length || a(p)
    }

    function v(E) {
        var M = E[0];
        Wn(E[1].slide, Ac), u(M, "load error", Pt(k, E)), tt(M, "src", En(M, Va)), tt(M, "srcset", En(M, gu)), Gn(M, Va), Gn(M, gu)
    }

    function k(E, M) {
        var d = E[0], O = E[1];
        ai(O.slide, Ac), M.type !== "error" && (vo(E[2]), os(d, ""), l(Ug, d, O), l(ss)), f && P()
    }

    function P() {
        h.length && v(h.shift())
    }

    return {mount: T, destroy: Pt(fi, h), check: x}
}

function Tb(n, e, t) {
    var r = jt(n), i = r.on, a = r.emit, u = r.bind, l = e.Slides, f = e.Elements, p = e.Controller, h = p.hasFocus,
        T = p.getIndex, A = p.go, C = e.Direction.resolve, x = f.pagination, v = [], k, P;

    function E() {
        M(), i([qr, ir, Lu], E);
        var y = t.pagination;
        x && os(x, y ? "" : "none"), y && (i([Mi, bf, ua], _), d(), _(), a(L_, {list: k, items: v}, S(n.index)))
    }

    function M() {
        k && (vo(x ? Ni(k.children) : k), ai(k, P), fi(v), k = null), r.destroy()
    }

    function d() {
        var y = n.length, D = t.classes, R = t.i18n, L = t.perPage, B = h() ? p.getEnd() + 1 : as(y / L);
        k = x || qo("ul", D.pagination, f.track.parentElement), Wn(k, P = tl + "--" + s()), tt(k, ui, "tablist"), tt(k, gn, R.select), tt(k, xf, s() === Qu ? "vertical" : "");
        for (var q = 0; q < B; q++) {
            var $ = qo("li", null, k), H = qo("button", {class: D.page, type: "button"}, $),
                z = l.getIn(q).map(function (w) {
                    return w.slide.id
                }), G = !h() && L > 1 ? R.pageX : R.slideX;
            u(H, "click", Pt(O, q)), t.paginationKeyboard && u(H, "keydown", Pt(m, q)), tt($, ui, "presentation"), tt(H, ui, "tab"), tt(H, Ss, z.join(" ")), tt(H, gn, Oc(G, q + 1)), tt(H, Uo, -1), v.push({
                li: $,
                button: H,
                page: q
            })
        }
    }

    function O(y) {
        A(">" + y, !0)
    }

    function m(y, D) {
        var R = v.length, L = Tf(D), B = s(), q = -1;
        L === C(Ju, !1, B) ? q = ++y % R : L === C(Ku, !1, B) ? q = (--y + R) % R : L === "Home" ? q = 0 : L === "End" && (q = R - 1);
        var $ = v[q];
        $ && (Lg($.button), A(">" + q), ri(D, !0))
    }

    function s() {
        return t.paginationDirection || t.direction
    }

    function S(y) {
        return v[p.toPage(y)]
    }

    function _() {
        var y = S(T(!0)), D = S(T());
        if (y) {
            var R = y.button;
            ai(R, mo), Gn(R, np), tt(R, Uo, -1)
        }
        if (D) {
            var L = D.button;
            Wn(L, mo), tt(L, np, !0), tt(L, Uo, "")
        }
        a(N_, {list: k, items: v}, y, D)
    }

    return {items: v, mount: E, destroy: M, getAt: S, update: _}
}

var Eb = [" ", "Enter"];

function Ob(n, e, t) {
    var r = t.isNavigation, i = t.slideFocus, a = [];

    function u() {
        n.splides.forEach(function (x) {
            x.isParent || (p(n, x.splide), p(x.splide, n))
        }), r && h()
    }

    function l() {
        a.forEach(function (x) {
            x.destroy()
        }), fi(a)
    }

    function f() {
        l(), u()
    }

    function p(x, v) {
        var k = jt(x);
        k.on(Mi, function (P, E, M) {
            v.go(v.is(la) ? M : P)
        }), a.push(k)
    }

    function h() {
        var x = jt(n), v = x.on;
        v(Bg, A), v($g, C), v([bo, qr], T), a.push(x), x.emit(Vg, n.splides)
    }

    function T() {
        tt(e.Elements.list, xf, t.direction === Qu ? "vertical" : "")
    }

    function A(x) {
        n.go(x.index)
    }

    function C(x, v) {
        hf(Eb, Tf(v)) && (A(x), ri(v))
    }

    return {setup: Pt(e.Media.set, {slideFocus: ms(i) ? r : i}, !0), mount: u, destroy: l, remount: f}
}

function Cb(n, e, t) {
    var r = jt(n), i = r.bind, a = 0;

    function u() {
        t.wheel && i(e.Elements.track, "wheel", l, Do)
    }

    function l(p) {
        if (p.cancelable) {
            var h = p.deltaY, T = h < 0, A = Tc(p), C = t.wheelMinThreshold || 0, x = t.wheelSleep || 0;
            Mr(h) > C && A - a > x && (n.go(T ? "<" : ">"), a = A), f(T) && ri(p)
        }
    }

    function f(p) {
        return !t.releaseWheel || n.state.is(sa) || e.Controller.getAdjacent(p) !== -1
    }

    return {mount: u}
}

var Ab = 90;

function Pb(n, e, t) {
    var r = jt(n), i = r.on, a = e.Elements.track, u = t.live && !t.isNavigation, l = qo("span", Y_),
        f = Yu(Ab, Pt(h, !1));

    function p() {
        u && (A(!e.Autoplay.isPaused()), tt(a, ap, !0), l.textContent = "…", i(zg, Pt(A, !0)), i(qg, Pt(A, !1)), i([xs, ua], Pt(h, !0)))
    }

    function h(C) {
        tt(a, op, C), C ? (_s(a, l), f.start()) : (vo(l), f.cancel())
    }

    function T() {
        Gn(a, [ip, ap, op]), vo(l)
    }

    function A(C) {
        u && tt(a, ip, C ? "off" : "polite")
    }

    return {mount: p, disable: A, destroy: T}
}

var Db = Object.freeze({
    __proto__: null,
    Media: B_,
    Direction: H_,
    Elements: eb,
    Slides: rb,
    Layout: nb,
    Clones: ob,
    Move: ab,
    Controller: sb,
    Arrows: cb,
    Autoplay: db,
    Cover: pb,
    Scroll: _b,
    Drag: bb,
    Keyboard: xb,
    LazyLoad: kb,
    Pagination: Tb,
    Sync: Ob,
    Wheel: Cb,
    Live: Pb
}), Rb = {
    prev: "Previous slide",
    next: "Next slide",
    first: "Go to first slide",
    last: "Go to last slide",
    slideX: "Go to slide %s",
    pageX: "Go to page %s",
    play: "Start autoplay",
    pause: "Pause autoplay",
    carousel: "carousel",
    slide: "slide",
    select: "Select a slide to show",
    slideLabel: "%s of %s"
}, Mb = {
    type: "slide",
    role: "region",
    speed: 400,
    perPage: 1,
    cloneStatus: !0,
    arrows: !0,
    pagination: !0,
    paginationKeyboard: !0,
    interval: 5e3,
    pauseOnHover: !0,
    pauseOnFocus: !0,
    resetProgress: !0,
    easing: "cubic-bezier(0.25, 1, 0.5, 1)",
    drag: !0,
    direction: "ltr",
    trimSpace: !0,
    focusableNodes: "a, button, textarea, input, select, iframe",
    live: !0,
    classes: J_,
    i18n: Rb,
    reducedMotion: {speed: 0, rewindSpeed: 0, autoplay: "pause"}
};

function Lb(n, e, t) {
    var r = e.Slides;

    function i() {
        jt(n).on([bo, ir], a)
    }

    function a() {
        r.forEach(function (l) {
            l.style("transform", "translateX(-" + 100 * l.index + "%)")
        })
    }

    function u(l, f) {
        r.style("transition", "opacity " + t.speed + "ms " + t.easing), Pg(f)
    }

    return {mount: i, start: u, cancel: kc}
}

function Nb(n, e, t) {
    var r = e.Move, i = e.Controller, a = e.Scroll, u = e.Elements.list, l = Pt(Tn, u, "transition"), f;

    function p() {
        jt(n).bind(u, "transitionend", function (C) {
            C.target === u && f && (T(), f())
        })
    }

    function h(C, x) {
        var v = r.toPosition(C, !0), k = r.getPosition(), P = A(C);
        Mr(v - k) >= 1 && P >= 1 ? t.useScroll ? a.scroll(v, P, !1, x) : (l("transform " + P + "ms " + t.easing), r.translate(v, !0), f = x) : (r.jump(C), x())
    }

    function T() {
        l(""), a.cancel()
    }

    function A(C) {
        var x = t.rewindSpeed;
        if (n.is(ea) && x) {
            var v = i.getIndex(!0), k = i.getEnd();
            if (v === 0 && C >= k || v >= k && C === 0) return x
        }
        return t.speed
    }

    return {mount: p, start: h, cancel: T}
}

var Ib = (function () {
    function n(t, r) {
        this.event = jt(), this.Components = {}, this.state = j_(Io), this.splides = [], this._o = {}, this._E = {};
        var i = Di(t) ? Ig(document, t) : t;
        Ha(i, i + " is invalid."), this.root = i, r = Si({
            label: En(i, gn) || "",
            labelledby: En(i, wf) || ""
        }, Mb, n.defaults, r || {});
        try {
            Si(r, JSON.parse(En(i, mf)))
        } catch {
            Ha(!1, "Invalid JSON")
        }
        this._o = Object.create(Si({}, r))
    }

    var e = n.prototype;
    return e.mount = function (r, i) {
        var a = this, u = this.state, l = this.Components;
        Ha(u.is([Io, Du]), "Already mounted!"), u.set(Io), this._C = l, this._T = i || this._T || (this.is(ks) ? Lb : Nb), this._E = r || this._E;
        var f = is({}, Db, this._E, {Transition: this._T});
        return uo(f, function (p, h) {
            var T = p(a, l, a._o);
            l[h] = T, T.setup && T.setup()
        }), uo(l, function (p) {
            p.mount && p.mount()
        }), this.emit(bo), Wn(this.root, X_), u.set(Zo), this.emit(tp), this
    }, e.sync = function (r) {
        return this.splides.push({splide: r}), r.splides.push({
            splide: this,
            isParent: !0
        }), this.state.is(Zo) && (this._C.Sync.remount(), r.Components.Sync.remount()), this
    }, e.go = function (r) {
        return this._C.Controller.go(r), this
    }, e.on = function (r, i) {
        return this.event.on(r, i), this
    }, e.off = function (r) {
        return this.event.off(r), this
    }, e.emit = function (r) {
        var i;
        return (i = this.event).emit.apply(i, [r].concat(Ni(arguments, 1))), this
    }, e.add = function (r, i) {
        return this._C.Slides.add(r, i), this
    }, e.remove = function (r) {
        return this._C.Slides.remove(r), this
    }, e.is = function (r) {
        return this._o.type === r
    }, e.refresh = function () {
        return this.emit(ir), this
    }, e.destroy = function (r) {
        r === void 0 && (r = !0);
        var i = this.event, a = this.state;
        return a.is(Io) ? jt(this).on(tp, this.destroy.bind(this, r)) : (uo(this._C, function (u) {
            u.destroy && u.destroy(r)
        }, !0), i.emit(Hg), i.destroy(), r && fi(this.splides), a.set(Du)), this
    }, b_(n, [{
        key: "options", get: function () {
            return this._o
        }, set: function (r) {
            this._C.Media.set(r, !0, !0)
        }
    }, {
        key: "length", get: function () {
            return this._C.Slides.getLength(!0)
        }
    }, {
        key: "index", get: function () {
            return this._C.Controller.getIndex()
        }
    }]), n
})(), za = Ib;
za.defaults = {};
za.STATES = x_;
var Hr = "top", _n = "bottom", bn = "right", Vr = "left", Ef = "auto", Ts = [Hr, _n, bn, Vr], ta = "start", ls = "end",
    jb = "clippingParents", av = "viewport", ba = "popper", Fb = "reference", cp = Ts.reduce(function (n, e) {
        return n.concat([e + "-" + ta, e + "-" + ls])
    }, []), sv = [].concat(Ts, [Ef]).reduce(function (n, e) {
        return n.concat([e, e + "-" + ta, e + "-" + ls])
    }, []), Bb = "beforeRead", Hb = "read", Vb = "afterRead", zb = "beforeMain", qb = "main", Ub = "afterMain",
    $b = "beforeWrite", Wb = "write", Gb = "afterWrite", Yb = [Bb, Hb, Vb, zb, qb, Ub, $b, Wb, Gb];

function Yn(n) {
    return n ? (n.nodeName || "").toLowerCase() : null
}

function nn(n) {
    if (n == null) return window;
    if (n.toString() !== "[object Window]") {
        var e = n.ownerDocument;
        return e && e.defaultView || window
    }
    return n
}

function yo(n) {
    var e = nn(n).Element;
    return n instanceof e || n instanceof Element
}

function mn(n) {
    var e = nn(n).HTMLElement;
    return n instanceof e || n instanceof HTMLElement
}

function Of(n) {
    if (typeof ShadowRoot > "u") return !1;
    var e = nn(n).ShadowRoot;
    return n instanceof e || n instanceof ShadowRoot
}

function Xb(n) {
    var e = n.state;
    Object.keys(e.elements).forEach(function (t) {
        var r = e.styles[t] || {}, i = e.attributes[t] || {}, a = e.elements[t];
        !mn(a) || !Yn(a) || (Object.assign(a.style, r), Object.keys(i).forEach(function (u) {
            var l = i[u];
            l === !1 ? a.removeAttribute(u) : a.setAttribute(u, l === !0 ? "" : l)
        }))
    })
}

function Kb(n) {
    var e = n.state, t = {
        popper: {position: e.options.strategy, left: "0", top: "0", margin: "0"},
        arrow: {position: "absolute"},
        reference: {}
    };
    return Object.assign(e.elements.popper.style, t.popper), e.styles = t, e.elements.arrow && Object.assign(e.elements.arrow.style, t.arrow), function () {
        Object.keys(e.elements).forEach(function (r) {
            var i = e.elements[r], a = e.attributes[r] || {},
                u = Object.keys(e.styles.hasOwnProperty(r) ? e.styles[r] : t[r]), l = u.reduce(function (f, p) {
                    return f[p] = "", f
                }, {});
            !mn(i) || !Yn(i) || (Object.assign(i.style, l), Object.keys(a).forEach(function (f) {
                i.removeAttribute(f)
            }))
        })
    }
}

const uv = {name: "applyStyles", enabled: !0, phase: "write", fn: Xb, effect: Kb, requires: ["computeStyles"]};

function Un(n) {
    return n.split("-")[0]
}

var lo = Math.max, Nu = Math.min, ra = Math.round;

function Pc() {
    var n = navigator.userAgentData;
    return n != null && n.brands && Array.isArray(n.brands) ? n.brands.map(function (e) {
        return e.brand + "/" + e.version
    }).join(" ") : navigator.userAgent
}

function lv() {
    return !/^((?!chrome|android).)*safari/i.test(Pc())
}

function na(n, e, t) {
    e === void 0 && (e = !1), t === void 0 && (t = !1);
    var r = n.getBoundingClientRect(), i = 1, a = 1;
    e && mn(n) && (i = n.offsetWidth > 0 && ra(r.width) / n.offsetWidth || 1, a = n.offsetHeight > 0 && ra(r.height) / n.offsetHeight || 1);
    var u = yo(n) ? nn(n) : window, l = u.visualViewport, f = !lv() && t,
        p = (r.left + (f && l ? l.offsetLeft : 0)) / i, h = (r.top + (f && l ? l.offsetTop : 0)) / a, T = r.width / i,
        A = r.height / a;
    return {width: T, height: A, top: h, right: p + T, bottom: h + A, left: p, x: p, y: h}
}

function Cf(n) {
    var e = na(n), t = n.offsetWidth, r = n.offsetHeight;
    return Math.abs(e.width - t) <= 1 && (t = e.width), Math.abs(e.height - r) <= 1 && (r = e.height), {
        x: n.offsetLeft,
        y: n.offsetTop,
        width: t,
        height: r
    }
}

function cv(n, e) {
    var t = e.getRootNode && e.getRootNode();
    if (n.contains(e)) return !0;
    if (t && Of(t)) {
        var r = e;
        do {
            if (r && n.isSameNode(r)) return !0;
            r = r.parentNode || r.host
        } while (r)
    }
    return !1
}

function di(n) {
    return nn(n).getComputedStyle(n)
}

function Jb(n) {
    return ["table", "td", "th"].indexOf(Yn(n)) >= 0
}

function ji(n) {
    return ((yo(n) ? n.ownerDocument : n.document) || window.document).documentElement
}

function rl(n) {
    return Yn(n) === "html" ? n : n.assignedSlot || n.parentNode || (Of(n) ? n.host : null) || ji(n)
}

function fp(n) {
    return !mn(n) || di(n).position === "fixed" ? null : n.offsetParent
}

function Qb(n) {
    var e = /firefox/i.test(Pc()), t = /Trident/i.test(Pc());
    if (t && mn(n)) {
        var r = di(n);
        if (r.position === "fixed") return null
    }
    var i = rl(n);
    for (Of(i) && (i = i.host); mn(i) && ["html", "body"].indexOf(Yn(i)) < 0;) {
        var a = di(i);
        if (a.transform !== "none" || a.perspective !== "none" || a.contain === "paint" || ["transform", "perspective"].indexOf(a.willChange) !== -1 || e && a.willChange === "filter" || e && a.filter && a.filter !== "none") return i;
        i = i.parentNode
    }
    return null
}

function Es(n) {
    for (var e = nn(n), t = fp(n); t && Jb(t) && di(t).position === "static";) t = fp(t);
    return t && (Yn(t) === "html" || Yn(t) === "body" && di(t).position === "static") ? e : t || Qb(n) || e
}

function Af(n) {
    return ["top", "bottom"].indexOf(n) >= 0 ? "x" : "y"
}

function qa(n, e, t) {
    return lo(n, Nu(e, t))
}

function Zb(n, e, t) {
    var r = qa(n, e, t);
    return r > t ? t : r
}

function fv() {
    return {top: 0, right: 0, bottom: 0, left: 0}
}

function dv(n) {
    return Object.assign({}, fv(), n)
}

function pv(n, e) {
    return e.reduce(function (t, r) {
        return t[r] = n, t
    }, {})
}

var e1 = function (e, t) {
    return e = typeof e == "function" ? e(Object.assign({}, t.rects, {placement: t.placement})) : e, dv(typeof e != "number" ? e : pv(e, Ts))
};

function t1(n) {
    var e, t = n.state, r = n.name, i = n.options, a = t.elements.arrow, u = t.modifiersData.popperOffsets,
        l = Un(t.placement), f = Af(l), p = [Vr, bn].indexOf(l) >= 0, h = p ? "height" : "width";
    if (!(!a || !u)) {
        var T = e1(i.padding, t), A = Cf(a), C = f === "y" ? Hr : Vr, x = f === "y" ? _n : bn,
            v = t.rects.reference[h] + t.rects.reference[f] - u[f] - t.rects.popper[h], k = u[f] - t.rects.reference[f],
            P = Es(a), E = P ? f === "y" ? P.clientHeight || 0 : P.clientWidth || 0 : 0, M = v / 2 - k / 2, d = T[C],
            O = E - A[h] - T[x], m = E / 2 - A[h] / 2 + M, s = qa(d, m, O), S = f;
        t.modifiersData[r] = (e = {}, e[S] = s, e.centerOffset = s - m, e)
    }
}

function r1(n) {
    var e = n.state, t = n.options, r = t.element, i = r === void 0 ? "[data-popper-arrow]" : r;
    i != null && (typeof i == "string" && (i = e.elements.popper.querySelector(i), !i) || cv(e.elements.popper, i) && (e.elements.arrow = i))
}

const n1 = {
    name: "arrow",
    enabled: !0,
    phase: "main",
    fn: t1,
    effect: r1,
    requires: ["popperOffsets"],
    requiresIfExists: ["preventOverflow"]
};

function ia(n) {
    return n.split("-")[1]
}

var i1 = {top: "auto", right: "auto", bottom: "auto", left: "auto"};

function o1(n, e) {
    var t = n.x, r = n.y, i = e.devicePixelRatio || 1;
    return {x: ra(t * i) / i || 0, y: ra(r * i) / i || 0}
}

function dp(n) {
    var e, t = n.popper, r = n.popperRect, i = n.placement, a = n.variation, u = n.offsets, l = n.position,
        f = n.gpuAcceleration, p = n.adaptive, h = n.roundOffsets, T = n.isFixed, A = u.x, C = A === void 0 ? 0 : A,
        x = u.y, v = x === void 0 ? 0 : x, k = typeof h == "function" ? h({x: C, y: v}) : {x: C, y: v};
    C = k.x, v = k.y;
    var P = u.hasOwnProperty("x"), E = u.hasOwnProperty("y"), M = Vr, d = Hr, O = window;
    if (p) {
        var m = Es(t), s = "clientHeight", S = "clientWidth";
        if (m === nn(t) && (m = ji(t), di(m).position !== "static" && l === "absolute" && (s = "scrollHeight", S = "scrollWidth")), m = m, i === Hr || (i === Vr || i === bn) && a === ls) {
            d = _n;
            var _ = T && m === O && O.visualViewport ? O.visualViewport.height : m[s];
            v -= _ - r.height, v *= f ? 1 : -1
        }
        if (i === Vr || (i === Hr || i === _n) && a === ls) {
            M = bn;
            var y = T && m === O && O.visualViewport ? O.visualViewport.width : m[S];
            C -= y - r.width, C *= f ? 1 : -1
        }
    }
    var D = Object.assign({position: l}, p && i1), R = h === !0 ? o1({x: C, y: v}, nn(t)) : {x: C, y: v};
    if (C = R.x, v = R.y, f) {
        var L;
        return Object.assign({}, D, (L = {}, L[d] = E ? "0" : "", L[M] = P ? "0" : "", L.transform = (O.devicePixelRatio || 1) <= 1 ? "translate(" + C + "px, " + v + "px)" : "translate3d(" + C + "px, " + v + "px, 0)", L))
    }
    return Object.assign({}, D, (e = {}, e[d] = E ? v + "px" : "", e[M] = P ? C + "px" : "", e.transform = "", e))
}

function a1(n) {
    var e = n.state, t = n.options, r = t.gpuAcceleration, i = r === void 0 ? !0 : r, a = t.adaptive,
        u = a === void 0 ? !0 : a, l = t.roundOffsets, f = l === void 0 ? !0 : l, p = {
            placement: Un(e.placement),
            variation: ia(e.placement),
            popper: e.elements.popper,
            popperRect: e.rects.popper,
            gpuAcceleration: i,
            isFixed: e.options.strategy === "fixed"
        };
    e.modifiersData.popperOffsets != null && (e.styles.popper = Object.assign({}, e.styles.popper, dp(Object.assign({}, p, {
        offsets: e.modifiersData.popperOffsets,
        position: e.options.strategy,
        adaptive: u,
        roundOffsets: f
    })))), e.modifiersData.arrow != null && (e.styles.arrow = Object.assign({}, e.styles.arrow, dp(Object.assign({}, p, {
        offsets: e.modifiersData.arrow,
        position: "absolute",
        adaptive: !1,
        roundOffsets: f
    })))), e.attributes.popper = Object.assign({}, e.attributes.popper, {"data-popper-placement": e.placement})
}

const s1 = {name: "computeStyles", enabled: !0, phase: "beforeWrite", fn: a1, data: {}};
var Ks = {passive: !0};

function u1(n) {
    var e = n.state, t = n.instance, r = n.options, i = r.scroll, a = i === void 0 ? !0 : i, u = r.resize,
        l = u === void 0 ? !0 : u, f = nn(e.elements.popper),
        p = [].concat(e.scrollParents.reference, e.scrollParents.popper);
    return a && p.forEach(function (h) {
        h.addEventListener("scroll", t.update, Ks)
    }), l && f.addEventListener("resize", t.update, Ks), function () {
        a && p.forEach(function (h) {
            h.removeEventListener("scroll", t.update, Ks)
        }), l && f.removeEventListener("resize", t.update, Ks)
    }
}

const l1 = {
    name: "eventListeners", enabled: !0, phase: "write", fn: function () {
    }, effect: u1, data: {}
};
var c1 = {left: "right", right: "left", bottom: "top", top: "bottom"};

function vu(n) {
    return n.replace(/left|right|bottom|top/g, function (e) {
        return c1[e]
    })
}

var f1 = {start: "end", end: "start"};

function pp(n) {
    return n.replace(/start|end/g, function (e) {
        return f1[e]
    })
}

function Pf(n) {
    var e = nn(n), t = e.pageXOffset, r = e.pageYOffset;
    return {scrollLeft: t, scrollTop: r}
}

function Df(n) {
    return na(ji(n)).left + Pf(n).scrollLeft
}

function d1(n, e) {
    var t = nn(n), r = ji(n), i = t.visualViewport, a = r.clientWidth, u = r.clientHeight, l = 0, f = 0;
    if (i) {
        a = i.width, u = i.height;
        var p = lv();
        (p || !p && e === "fixed") && (l = i.offsetLeft, f = i.offsetTop)
    }
    return {width: a, height: u, x: l + Df(n), y: f}
}

function p1(n) {
    var e, t = ji(n), r = Pf(n), i = (e = n.ownerDocument) == null ? void 0 : e.body,
        a = lo(t.scrollWidth, t.clientWidth, i ? i.scrollWidth : 0, i ? i.clientWidth : 0),
        u = lo(t.scrollHeight, t.clientHeight, i ? i.scrollHeight : 0, i ? i.clientHeight : 0),
        l = -r.scrollLeft + Df(n), f = -r.scrollTop;
    return di(i || t).direction === "rtl" && (l += lo(t.clientWidth, i ? i.clientWidth : 0) - a), {
        width: a,
        height: u,
        x: l,
        y: f
    }
}

function Rf(n) {
    var e = di(n), t = e.overflow, r = e.overflowX, i = e.overflowY;
    return /auto|scroll|overlay|hidden/.test(t + i + r)
}

function hv(n) {
    return ["html", "body", "#document"].indexOf(Yn(n)) >= 0 ? n.ownerDocument.body : mn(n) && Rf(n) ? n : hv(rl(n))
}

function Ua(n, e) {
    var t;
    e === void 0 && (e = []);
    var r = hv(n), i = r === ((t = n.ownerDocument) == null ? void 0 : t.body), a = nn(r),
        u = i ? [a].concat(a.visualViewport || [], Rf(r) ? r : []) : r, l = e.concat(u);
    return i ? l : l.concat(Ua(rl(u)))
}

function Dc(n) {
    return Object.assign({}, n, {left: n.x, top: n.y, right: n.x + n.width, bottom: n.y + n.height})
}

function h1(n, e) {
    var t = na(n, !1, e === "fixed");
    return t.top = t.top + n.clientTop, t.left = t.left + n.clientLeft, t.bottom = t.top + n.clientHeight, t.right = t.left + n.clientWidth, t.width = n.clientWidth, t.height = n.clientHeight, t.x = t.left, t.y = t.top, t
}

function hp(n, e, t) {
    return e === av ? Dc(d1(n, t)) : yo(e) ? h1(e, t) : Dc(p1(ji(n)))
}

function g1(n) {
    var e = Ua(rl(n)), t = ["absolute", "fixed"].indexOf(di(n).position) >= 0, r = t && mn(n) ? Es(n) : n;
    return yo(r) ? e.filter(function (i) {
        return yo(i) && cv(i, r) && Yn(i) !== "body"
    }) : []
}

function v1(n, e, t, r) {
    var i = e === "clippingParents" ? g1(n) : [].concat(e), a = [].concat(i, [t]), u = a[0],
        l = a.reduce(function (f, p) {
            var h = hp(n, p, r);
            return f.top = lo(h.top, f.top), f.right = Nu(h.right, f.right), f.bottom = Nu(h.bottom, f.bottom), f.left = lo(h.left, f.left), f
        }, hp(n, u, r));
    return l.width = l.right - l.left, l.height = l.bottom - l.top, l.x = l.left, l.y = l.top, l
}

function gv(n) {
    var e = n.reference, t = n.element, r = n.placement, i = r ? Un(r) : null, a = r ? ia(r) : null,
        u = e.x + e.width / 2 - t.width / 2, l = e.y + e.height / 2 - t.height / 2, f;
    switch (i) {
        case Hr:
            f = {x: u, y: e.y - t.height};
            break;
        case _n:
            f = {x: u, y: e.y + e.height};
            break;
        case bn:
            f = {x: e.x + e.width, y: l};
            break;
        case Vr:
            f = {x: e.x - t.width, y: l};
            break;
        default:
            f = {x: e.x, y: e.y}
    }
    var p = i ? Af(i) : null;
    if (p != null) {
        var h = p === "y" ? "height" : "width";
        switch (a) {
            case ta:
                f[p] = f[p] - (e[h] / 2 - t[h] / 2);
                break;
            case ls:
                f[p] = f[p] + (e[h] / 2 - t[h] / 2);
                break
        }
    }
    return f
}

function cs(n, e) {
    e === void 0 && (e = {});
    var t = e, r = t.placement, i = r === void 0 ? n.placement : r, a = t.strategy, u = a === void 0 ? n.strategy : a,
        l = t.boundary, f = l === void 0 ? jb : l, p = t.rootBoundary, h = p === void 0 ? av : p, T = t.elementContext,
        A = T === void 0 ? ba : T, C = t.altBoundary, x = C === void 0 ? !1 : C, v = t.padding,
        k = v === void 0 ? 0 : v, P = dv(typeof k != "number" ? k : pv(k, Ts)), E = A === ba ? Fb : ba,
        M = n.rects.popper, d = n.elements[x ? E : A],
        O = v1(yo(d) ? d : d.contextElement || ji(n.elements.popper), f, h, u), m = na(n.elements.reference),
        s = gv({reference: m, element: M, placement: i}), S = Dc(Object.assign({}, M, s)), _ = A === ba ? S : m, y = {
            top: O.top - _.top + P.top,
            bottom: _.bottom - O.bottom + P.bottom,
            left: O.left - _.left + P.left,
            right: _.right - O.right + P.right
        }, D = n.modifiersData.offset;
    if (A === ba && D) {
        var R = D[i];
        Object.keys(y).forEach(function (L) {
            var B = [bn, _n].indexOf(L) >= 0 ? 1 : -1, q = [Hr, _n].indexOf(L) >= 0 ? "y" : "x";
            y[L] += R[q] * B
        })
    }
    return y
}

function m1(n, e) {
    e === void 0 && (e = {});
    var t = e, r = t.placement, i = t.boundary, a = t.rootBoundary, u = t.padding, l = t.flipVariations,
        f = t.allowedAutoPlacements, p = f === void 0 ? sv : f, h = ia(r), T = h ? l ? cp : cp.filter(function (x) {
            return ia(x) === h
        }) : Ts, A = T.filter(function (x) {
            return p.indexOf(x) >= 0
        });
    A.length === 0 && (A = T);
    var C = A.reduce(function (x, v) {
        return x[v] = cs(n, {placement: v, boundary: i, rootBoundary: a, padding: u})[Un(v)], x
    }, {});
    return Object.keys(C).sort(function (x, v) {
        return C[x] - C[v]
    })
}

function y1(n) {
    if (Un(n) === Ef) return [];
    var e = vu(n);
    return [pp(n), e, pp(e)]
}

function _1(n) {
    var e = n.state, t = n.options, r = n.name;
    if (!e.modifiersData[r]._skip) {
        for (var i = t.mainAxis, a = i === void 0 ? !0 : i, u = t.altAxis, l = u === void 0 ? !0 : u, f = t.fallbackPlacements, p = t.padding, h = t.boundary, T = t.rootBoundary, A = t.altBoundary, C = t.flipVariations, x = C === void 0 ? !0 : C, v = t.allowedAutoPlacements, k = e.options.placement, P = Un(k), E = P === k, M = f || (E || !x ? [vu(k)] : y1(k)), d = [k].concat(M).reduce(function (Q, ae) {
            return Q.concat(Un(ae) === Ef ? m1(e, {
                placement: ae,
                boundary: h,
                rootBoundary: T,
                padding: p,
                flipVariations: x,
                allowedAutoPlacements: v
            }) : ae)
        }, []), O = e.rects.reference, m = e.rects.popper, s = new Map, S = !0, _ = d[0], y = 0; y < d.length; y++) {
            var D = d[y], R = Un(D), L = ia(D) === ta, B = [Hr, _n].indexOf(R) >= 0, q = B ? "width" : "height",
                $ = cs(e, {placement: D, boundary: h, rootBoundary: T, altBoundary: A, padding: p}),
                H = B ? L ? bn : Vr : L ? _n : Hr;
            O[q] > m[q] && (H = vu(H));
            var z = vu(H), G = [];
            if (a && G.push($[R] <= 0), l && G.push($[H] <= 0, $[z] <= 0), G.every(function (Q) {
                return Q
            })) {
                _ = D, S = !1;
                break
            }
            s.set(D, G)
        }
        if (S) for (var w = x ? 3 : 1, F = function (ae) {
            var K = d.find(function (le) {
                var Z = s.get(le);
                if (Z) return Z.slice(0, ae).every(function (oe) {
                    return oe
                })
            });
            if (K) return _ = K, "break"
        }, X = w; X > 0; X--) {
            var W = F(X);
            if (W === "break") break
        }
        e.placement !== _ && (e.modifiersData[r]._skip = !0, e.placement = _, e.reset = !0)
    }
}

const b1 = {name: "flip", enabled: !0, phase: "main", fn: _1, requiresIfExists: ["offset"], data: {_skip: !1}};

function gp(n, e, t) {
    return t === void 0 && (t = {x: 0, y: 0}), {
        top: n.top - e.height - t.y,
        right: n.right - e.width + t.x,
        bottom: n.bottom - e.height + t.y,
        left: n.left - e.width - t.x
    }
}

function vp(n) {
    return [Hr, bn, _n, Vr].some(function (e) {
        return n[e] >= 0
    })
}

function w1(n) {
    var e = n.state, t = n.name, r = e.rects.reference, i = e.rects.popper, a = e.modifiersData.preventOverflow,
        u = cs(e, {elementContext: "reference"}), l = cs(e, {altBoundary: !0}), f = gp(u, r), p = gp(l, i, a),
        h = vp(f), T = vp(p);
    e.modifiersData[t] = {
        referenceClippingOffsets: f,
        popperEscapeOffsets: p,
        isReferenceHidden: h,
        hasPopperEscaped: T
    }, e.attributes.popper = Object.assign({}, e.attributes.popper, {
        "data-popper-reference-hidden": h,
        "data-popper-escaped": T
    })
}

const x1 = {name: "hide", enabled: !0, phase: "main", requiresIfExists: ["preventOverflow"], fn: w1};

function S1(n, e, t) {
    var r = Un(n), i = [Vr, Hr].indexOf(r) >= 0 ? -1 : 1,
        a = typeof t == "function" ? t(Object.assign({}, e, {placement: n})) : t, u = a[0], l = a[1];
    return u = u || 0, l = (l || 0) * i, [Vr, bn].indexOf(r) >= 0 ? {x: l, y: u} : {x: u, y: l}
}

function k1(n) {
    var e = n.state, t = n.options, r = n.name, i = t.offset, a = i === void 0 ? [0, 0] : i,
        u = sv.reduce(function (h, T) {
            return h[T] = S1(T, e.rects, a), h
        }, {}), l = u[e.placement], f = l.x, p = l.y;
    e.modifiersData.popperOffsets != null && (e.modifiersData.popperOffsets.x += f, e.modifiersData.popperOffsets.y += p), e.modifiersData[r] = u
}

const T1 = {name: "offset", enabled: !0, phase: "main", requires: ["popperOffsets"], fn: k1};

function E1(n) {
    var e = n.state, t = n.name;
    e.modifiersData[t] = gv({reference: e.rects.reference, element: e.rects.popper, placement: e.placement})
}

const O1 = {name: "popperOffsets", enabled: !0, phase: "read", fn: E1, data: {}};

function C1(n) {
    return n === "x" ? "y" : "x"
}

function A1(n) {
    var e = n.state, t = n.options, r = n.name, i = t.mainAxis, a = i === void 0 ? !0 : i, u = t.altAxis,
        l = u === void 0 ? !1 : u, f = t.boundary, p = t.rootBoundary, h = t.altBoundary, T = t.padding, A = t.tether,
        C = A === void 0 ? !0 : A, x = t.tetherOffset, v = x === void 0 ? 0 : x,
        k = cs(e, {boundary: f, rootBoundary: p, padding: T, altBoundary: h}), P = Un(e.placement), E = ia(e.placement),
        M = !E, d = Af(P), O = C1(d), m = e.modifiersData.popperOffsets, s = e.rects.reference, S = e.rects.popper,
        _ = typeof v == "function" ? v(Object.assign({}, e.rects, {placement: e.placement})) : v,
        y = typeof _ == "number" ? {mainAxis: _, altAxis: _} : Object.assign({mainAxis: 0, altAxis: 0}, _),
        D = e.modifiersData.offset ? e.modifiersData.offset[e.placement] : null, R = {x: 0, y: 0};
    if (m) {
        if (a) {
            var L, B = d === "y" ? Hr : Vr, q = d === "y" ? _n : bn, $ = d === "y" ? "height" : "width", H = m[d],
                z = H + k[B], G = H - k[q], w = C ? -S[$] / 2 : 0, F = E === ta ? s[$] : S[$],
                X = E === ta ? -S[$] : -s[$], W = e.elements.arrow, Q = C && W ? Cf(W) : {width: 0, height: 0},
                ae = e.modifiersData["arrow#persistent"] ? e.modifiersData["arrow#persistent"].padding : fv(),
                K = ae[B], le = ae[q], Z = qa(0, s[$], Q[$]),
                oe = M ? s[$] / 2 - w - Z - K - y.mainAxis : F - Z - K - y.mainAxis,
                we = M ? -s[$] / 2 + w + Z + le + y.mainAxis : X + Z + le + y.mainAxis,
                me = e.elements.arrow && Es(e.elements.arrow),
                ce = me ? d === "y" ? me.clientTop || 0 : me.clientLeft || 0 : 0, ne = (L = D?.[d]) != null ? L : 0,
                ge = H + oe - ne - ce, Te = H + we - ne, Ce = qa(C ? Nu(z, ge) : z, H, C ? lo(G, Te) : G);
            m[d] = Ce, R[d] = Ce - H
        }
        if (l) {
            var te, $e = d === "x" ? Hr : Vr, rt = d === "x" ? _n : bn, ut = m[O], ye = O === "y" ? "height" : "width",
                ie = ut + k[$e], fe = ut - k[rt], xe = [Hr, Vr].indexOf(P) !== -1, re = (te = D?.[O]) != null ? te : 0,
                Ee = xe ? ie : ut - s[ye] - S[ye] - re + y.altAxis, Me = xe ? ut + s[ye] + S[ye] - re - y.altAxis : fe,
                Le = C && xe ? Zb(Ee, ut, Me) : qa(C ? Ee : ie, ut, C ? Me : fe);
            m[O] = Le, R[O] = Le - ut
        }
        e.modifiersData[r] = R
    }
}

const P1 = {name: "preventOverflow", enabled: !0, phase: "main", fn: A1, requiresIfExists: ["offset"]};

function D1(n) {
    return {scrollLeft: n.scrollLeft, scrollTop: n.scrollTop}
}

function R1(n) {
    return n === nn(n) || !mn(n) ? Pf(n) : D1(n)
}

function M1(n) {
    var e = n.getBoundingClientRect(), t = ra(e.width) / n.offsetWidth || 1, r = ra(e.height) / n.offsetHeight || 1;
    return t !== 1 || r !== 1
}

function L1(n, e, t) {
    t === void 0 && (t = !1);
    var r = mn(e), i = mn(e) && M1(e), a = ji(e), u = na(n, i, t), l = {scrollLeft: 0, scrollTop: 0}, f = {x: 0, y: 0};
    return (r || !r && !t) && ((Yn(e) !== "body" || Rf(a)) && (l = R1(e)), mn(e) ? (f = na(e, !0), f.x += e.clientLeft, f.y += e.clientTop) : a && (f.x = Df(a))), {
        x: u.left + l.scrollLeft - f.x,
        y: u.top + l.scrollTop - f.y,
        width: u.width,
        height: u.height
    }
}

function N1(n) {
    var e = new Map, t = new Set, r = [];
    n.forEach(function (a) {
        e.set(a.name, a)
    });

    function i(a) {
        t.add(a.name);
        var u = [].concat(a.requires || [], a.requiresIfExists || []);
        u.forEach(function (l) {
            if (!t.has(l)) {
                var f = e.get(l);
                f && i(f)
            }
        }), r.push(a)
    }

    return n.forEach(function (a) {
        t.has(a.name) || i(a)
    }), r
}

function I1(n) {
    var e = N1(n);
    return Yb.reduce(function (t, r) {
        return t.concat(e.filter(function (i) {
            return i.phase === r
        }))
    }, [])
}

function j1(n) {
    var e;
    return function () {
        return e || (e = new Promise(function (t) {
            Promise.resolve().then(function () {
                e = void 0, t(n())
            })
        })), e
    }
}

function F1(n) {
    var e = n.reduce(function (t, r) {
        var i = t[r.name];
        return t[r.name] = i ? Object.assign({}, i, r, {
            options: Object.assign({}, i.options, r.options),
            data: Object.assign({}, i.data, r.data)
        }) : r, t
    }, {});
    return Object.keys(e).map(function (t) {
        return e[t]
    })
}

var mp = {placement: "bottom", modifiers: [], strategy: "absolute"};

function yp() {
    for (var n = arguments.length, e = new Array(n), t = 0; t < n; t++) e[t] = arguments[t];
    return !e.some(function (r) {
        return !(r && typeof r.getBoundingClientRect == "function")
    })
}

function B1(n) {
    n === void 0 && (n = {});
    var e = n, t = e.defaultModifiers, r = t === void 0 ? [] : t, i = e.defaultOptions, a = i === void 0 ? mp : i;
    return function (l, f, p) {
        p === void 0 && (p = a);
        var h = {
            placement: "bottom",
            orderedModifiers: [],
            options: Object.assign({}, mp, a),
            modifiersData: {},
            elements: {reference: l, popper: f},
            attributes: {},
            styles: {}
        }, T = [], A = !1, C = {
            state: h, setOptions: function (P) {
                var E = typeof P == "function" ? P(h.options) : P;
                v(), h.options = Object.assign({}, a, h.options, E), h.scrollParents = {
                    reference: yo(l) ? Ua(l) : l.contextElement ? Ua(l.contextElement) : [],
                    popper: Ua(f)
                };
                var M = I1(F1([].concat(r, h.options.modifiers)));
                return h.orderedModifiers = M.filter(function (d) {
                    return d.enabled
                }), x(), C.update()
            }, forceUpdate: function () {
                if (!A) {
                    var P = h.elements, E = P.reference, M = P.popper;
                    if (yp(E, M)) {
                        h.rects = {
                            reference: L1(E, Es(M), h.options.strategy === "fixed"),
                            popper: Cf(M)
                        }, h.reset = !1, h.placement = h.options.placement, h.orderedModifiers.forEach(function (y) {
                            return h.modifiersData[y.name] = Object.assign({}, y.data)
                        });
                        for (var d = 0; d < h.orderedModifiers.length; d++) {
                            if (h.reset === !0) {
                                h.reset = !1, d = -1;
                                continue
                            }
                            var O = h.orderedModifiers[d], m = O.fn, s = O.options, S = s === void 0 ? {} : s,
                                _ = O.name;
                            typeof m == "function" && (h = m({state: h, options: S, name: _, instance: C}) || h)
                        }
                    }
                }
            }, update: j1(function () {
                return new Promise(function (k) {
                    C.forceUpdate(), k(h)
                })
            }), destroy: function () {
                v(), A = !0
            }
        };
        if (!yp(l, f)) return C;
        C.setOptions(p).then(function (k) {
            !A && p.onFirstUpdate && p.onFirstUpdate(k)
        });

        function x() {
            h.orderedModifiers.forEach(function (k) {
                var P = k.name, E = k.options, M = E === void 0 ? {} : E, d = k.effect;
                if (typeof d == "function") {
                    var O = d({state: h, name: P, instance: C, options: M}), m = function () {
                    };
                    T.push(O || m)
                }
            })
        }

        function v() {
            T.forEach(function (k) {
                return k()
            }), T = []
        }

        return C
    }
}

var H1 = [l1, O1, s1, uv, T1, b1, P1, n1, x1], V1 = B1({defaultModifiers: H1}), z1 = "tippy-box", vv = "tippy-content",
    q1 = "tippy-backdrop", mv = "tippy-arrow", yv = "tippy-svg-arrow", Ki = {passive: !0, capture: !0},
    _v = function () {
        return document.body
    };

function zl(n, e, t) {
    if (Array.isArray(n)) {
        var r = n[e];
        return r ?? (Array.isArray(t) ? t[e] : t)
    }
    return n
}

function Mf(n, e) {
    var t = {}.toString.call(n);
    return t.indexOf("[object") === 0 && t.indexOf(e + "]") > -1
}

function bv(n, e) {
    return typeof n == "function" ? n.apply(void 0, e) : n
}

function _p(n, e) {
    if (e === 0) return n;
    var t;
    return function (r) {
        clearTimeout(t), t = setTimeout(function () {
            n(r)
        }, e)
    }
}

function U1(n) {
    return n.split(/\s+/).filter(Boolean)
}

function Ro(n) {
    return [].concat(n)
}

function bp(n, e) {
    n.indexOf(e) === -1 && n.push(e)
}

function $1(n) {
    return n.filter(function (e, t) {
        return n.indexOf(e) === t
    })
}

function W1(n) {
    return n.split("-")[0]
}

function Iu(n) {
    return [].slice.call(n)
}

function wp(n) {
    return Object.keys(n).reduce(function (e, t) {
        return n[t] !== void 0 && (e[t] = n[t]), e
    }, {})
}

function $a() {
    return document.createElement("div")
}

function nl(n) {
    return ["Element", "Fragment"].some(function (e) {
        return Mf(n, e)
    })
}

function G1(n) {
    return Mf(n, "NodeList")
}

function Y1(n) {
    return Mf(n, "MouseEvent")
}

function X1(n) {
    return !!(n && n._tippy && n._tippy.reference === n)
}

function K1(n) {
    return nl(n) ? [n] : G1(n) ? Iu(n) : Array.isArray(n) ? n : Iu(document.querySelectorAll(n))
}

function ql(n, e) {
    n.forEach(function (t) {
        t && (t.style.transitionDuration = e + "ms")
    })
}

function xp(n, e) {
    n.forEach(function (t) {
        t && t.setAttribute("data-state", e)
    })
}

function J1(n) {
    var e, t = Ro(n), r = t[0];
    return r != null && (e = r.ownerDocument) != null && e.body ? r.ownerDocument : document
}

function Q1(n, e) {
    var t = e.clientX, r = e.clientY;
    return n.every(function (i) {
        var a = i.popperRect, u = i.popperState, l = i.props, f = l.interactiveBorder, p = W1(u.placement),
            h = u.modifiersData.offset;
        if (!h) return !0;
        var T = p === "bottom" ? h.top.y : 0, A = p === "top" ? h.bottom.y : 0, C = p === "right" ? h.left.x : 0,
            x = p === "left" ? h.right.x : 0, v = a.top - r + T > f, k = r - a.bottom - A > f, P = a.left - t + C > f,
            E = t - a.right - x > f;
        return v || k || P || E
    })
}

function Ul(n, e, t) {
    var r = e + "EventListener";
    ["transitionend", "webkitTransitionEnd"].forEach(function (i) {
        n[r](i, t)
    })
}

function Sp(n, e) {
    for (var t = e; t;) {
        var r;
        if (n.contains(t)) return !0;
        t = t.getRootNode == null || (r = t.getRootNode()) == null ? void 0 : r.host
    }
    return !1
}

var Bn = {isTouch: !1}, kp = 0;

function Z1() {
    Bn.isTouch || (Bn.isTouch = !0, window.performance && document.addEventListener("mousemove", wv))
}

function wv() {
    var n = performance.now();
    n - kp < 20 && (Bn.isTouch = !1, document.removeEventListener("mousemove", wv)), kp = n
}

function ew() {
    var n = document.activeElement;
    if (X1(n)) {
        var e = n._tippy;
        n.blur && !e.state.isVisible && n.blur()
    }
}

function tw() {
    document.addEventListener("touchstart", Z1, Ki), window.addEventListener("blur", ew)
}

var rw = typeof window < "u" && typeof document < "u", nw = rw ? !!window.msCrypto : !1,
    iw = {animateFill: !1, followCursor: !1, inlinePositioning: !1, sticky: !1}, ow = {
        allowHTML: !1,
        animation: "fade",
        arrow: !0,
        content: "",
        inertia: !1,
        maxWidth: 350,
        role: "tooltip",
        theme: "",
        zIndex: 9999
    }, On = Object.assign({
        appendTo: _v,
        aria: {content: "auto", expanded: "auto"},
        delay: 0,
        duration: [300, 250],
        getReferenceClientRect: null,
        hideOnClick: !0,
        ignoreAttributes: !1,
        interactive: !1,
        interactiveBorder: 2,
        interactiveDebounce: 0,
        moveTransition: "",
        offset: [0, 10],
        onAfterUpdate: function () {
        },
        onBeforeUpdate: function () {
        },
        onCreate: function () {
        },
        onDestroy: function () {
        },
        onHidden: function () {
        },
        onHide: function () {
        },
        onMount: function () {
        },
        onShow: function () {
        },
        onShown: function () {
        },
        onTrigger: function () {
        },
        onUntrigger: function () {
        },
        onClickOutside: function () {
        },
        placement: "top",
        plugins: [],
        popperOptions: {},
        render: null,
        showOnCreate: !1,
        touch: !0,
        trigger: "mouseenter focus",
        triggerTarget: null
    }, iw, ow), aw = Object.keys(On), sw = function (e) {
        var t = Object.keys(e);
        t.forEach(function (r) {
            On[r] = e[r]
        })
    };

function xv(n) {
    var e = n.plugins || [], t = e.reduce(function (r, i) {
        var a = i.name, u = i.defaultValue;
        if (a) {
            var l;
            r[a] = n[a] !== void 0 ? n[a] : (l = On[a]) != null ? l : u
        }
        return r
    }, {});
    return Object.assign({}, n, t)
}

function uw(n, e) {
    var t = e ? Object.keys(xv(Object.assign({}, On, {plugins: e}))) : aw, r = t.reduce(function (i, a) {
        var u = (n.getAttribute("data-tippy-" + a) || "").trim();
        if (!u) return i;
        if (a === "content") i[a] = u; else try {
            i[a] = JSON.parse(u)
        } catch {
            i[a] = u
        }
        return i
    }, {});
    return r
}

function Tp(n, e) {
    var t = Object.assign({}, e, {content: bv(e.content, [n])}, e.ignoreAttributes ? {} : uw(n, e.plugins));
    return t.aria = Object.assign({}, On.aria, t.aria), t.aria = {
        expanded: t.aria.expanded === "auto" ? e.interactive : t.aria.expanded,
        content: t.aria.content === "auto" ? e.interactive ? null : "describedby" : t.aria.content
    }, t
}

var lw = function () {
    return "innerHTML"
};

function Rc(n, e) {
    n[lw()] = e
}

function Ep(n) {
    var e = $a();
    return n === !0 ? e.className = mv : (e.className = yv, nl(n) ? e.appendChild(n) : Rc(e, n)), e
}

function Op(n, e) {
    nl(e.content) ? (Rc(n, ""), n.appendChild(e.content)) : typeof e.content != "function" && (e.allowHTML ? Rc(n, e.content) : n.textContent = e.content)
}

function Mc(n) {
    var e = n.firstElementChild, t = Iu(e.children);
    return {
        box: e, content: t.find(function (r) {
            return r.classList.contains(vv)
        }), arrow: t.find(function (r) {
            return r.classList.contains(mv) || r.classList.contains(yv)
        }), backdrop: t.find(function (r) {
            return r.classList.contains(q1)
        })
    }
}

function Sv(n) {
    var e = $a(), t = $a();
    t.className = z1, t.setAttribute("data-state", "hidden"), t.setAttribute("tabindex", "-1");
    var r = $a();
    r.className = vv, r.setAttribute("data-state", "hidden"), Op(r, n.props), e.appendChild(t), t.appendChild(r), i(n.props, n.props);

    function i(a, u) {
        var l = Mc(e), f = l.box, p = l.content, h = l.arrow;
        u.theme ? f.setAttribute("data-theme", u.theme) : f.removeAttribute("data-theme"), typeof u.animation == "string" ? f.setAttribute("data-animation", u.animation) : f.removeAttribute("data-animation"), u.inertia ? f.setAttribute("data-inertia", "") : f.removeAttribute("data-inertia"), f.style.maxWidth = typeof u.maxWidth == "number" ? u.maxWidth + "px" : u.maxWidth, u.role ? f.setAttribute("role", u.role) : f.removeAttribute("role"), (a.content !== u.content || a.allowHTML !== u.allowHTML) && Op(p, n.props), u.arrow ? h ? a.arrow !== u.arrow && (f.removeChild(h), f.appendChild(Ep(u.arrow))) : f.appendChild(Ep(u.arrow)) : h && f.removeChild(h)
    }

    return {popper: e, onUpdate: i}
}

Sv.$$tippy = !0;
var cw = 1, Js = [], $l = [];

function fw(n, e) {
    var t = Tp(n, Object.assign({}, On, xv(wp(e)))), r, i, a, u = !1, l = !1, f = !1, p = !1, h, T, A, C = [],
        x = _p(ge, t.interactiveDebounce), v, k = cw++, P = null, E = $1(t.plugins),
        M = {isEnabled: !0, isVisible: !1, isDestroyed: !1, isMounted: !1, isShown: !1}, d = {
            id: k,
            reference: n,
            popper: $a(),
            popperInstance: P,
            props: t,
            state: M,
            plugins: E,
            clearDelayTimeouts: Ee,
            setProps: Me,
            setContent: Le,
            show: Fe,
            hide: Qe,
            hideWithInteractivity: Ft,
            enable: xe,
            disable: re,
            unmount: Ve,
            destroy: or
        };
    if (!t.render) return d;
    var O = t.render(d), m = O.popper, s = O.onUpdate;
    m.setAttribute("data-tippy-root", ""), m.id = "tippy-" + d.id, d.popper = m, n._tippy = d, m._tippy = d;
    var S = E.map(function (pe) {
        return pe.fn(d)
    }), _ = n.hasAttribute("aria-expanded");
    return me(), w(), H(), z("onCreate", [d]), t.showOnCreate && ie(), m.addEventListener("mouseenter", function () {
        d.props.interactive && d.state.isVisible && d.clearDelayTimeouts()
    }), m.addEventListener("mouseleave", function () {
        d.props.interactive && d.props.trigger.indexOf("mouseenter") >= 0 && B().addEventListener("mousemove", x)
    }), d;

    function y() {
        var pe = d.props.touch;
        return Array.isArray(pe) ? pe : [pe, 0]
    }

    function D() {
        return y()[0] === "hold"
    }

    function R() {
        var pe;
        return !!((pe = d.props.render) != null && pe.$$tippy)
    }

    function L() {
        return v || n
    }

    function B() {
        var pe = L().parentNode;
        return pe ? J1(pe) : document
    }

    function q() {
        return Mc(m)
    }

    function $(pe) {
        return d.state.isMounted && !d.state.isVisible || Bn.isTouch || h && h.type === "focus" ? 0 : zl(d.props.delay, pe ? 0 : 1, On.delay)
    }

    function H(pe) {
        pe === void 0 && (pe = !1), m.style.pointerEvents = d.props.interactive && !pe ? "" : "none", m.style.zIndex = "" + d.props.zIndex
    }

    function z(pe, Ae, je) {
        if (je === void 0 && (je = !0), S.forEach(function (qe) {
            qe[pe] && qe[pe].apply(qe, Ae)
        }), je) {
            var We;
            (We = d.props)[pe].apply(We, Ae)
        }
    }

    function G() {
        var pe = d.props.aria;
        if (pe.content) {
            var Ae = "aria-" + pe.content, je = m.id, We = Ro(d.props.triggerTarget || n);
            We.forEach(function (qe) {
                var Ne = qe.getAttribute(Ae);
                if (d.state.isVisible) qe.setAttribute(Ae, Ne ? Ne + " " + je : je); else {
                    var Ze = Ne && Ne.replace(je, "").trim();
                    Ze ? qe.setAttribute(Ae, Ze) : qe.removeAttribute(Ae)
                }
            })
        }
    }

    function w() {
        if (!(_ || !d.props.aria.expanded)) {
            var pe = Ro(d.props.triggerTarget || n);
            pe.forEach(function (Ae) {
                d.props.interactive ? Ae.setAttribute("aria-expanded", d.state.isVisible && Ae === L() ? "true" : "false") : Ae.removeAttribute("aria-expanded")
            })
        }
    }

    function F() {
        B().removeEventListener("mousemove", x), Js = Js.filter(function (pe) {
            return pe !== x
        })
    }

    function X(pe) {
        if (!(Bn.isTouch && (f || pe.type === "mousedown"))) {
            var Ae = pe.composedPath && pe.composedPath()[0] || pe.target;
            if (!(d.props.interactive && Sp(m, Ae))) {
                if (Ro(d.props.triggerTarget || n).some(function (je) {
                    return Sp(je, Ae)
                })) {
                    if (Bn.isTouch || d.state.isVisible && d.props.trigger.indexOf("click") >= 0) return
                } else z("onClickOutside", [d, pe]);
                d.props.hideOnClick === !0 && (d.clearDelayTimeouts(), d.hide(), l = !0, setTimeout(function () {
                    l = !1
                }), d.state.isMounted || K())
            }
        }
    }

    function W() {
        f = !0
    }

    function Q() {
        f = !1
    }

    function ae() {
        var pe = B();
        pe.addEventListener("mousedown", X, !0), pe.addEventListener("touchend", X, Ki), pe.addEventListener("touchstart", Q, Ki), pe.addEventListener("touchmove", W, Ki)
    }

    function K() {
        var pe = B();
        pe.removeEventListener("mousedown", X, !0), pe.removeEventListener("touchend", X, Ki), pe.removeEventListener("touchstart", Q, Ki), pe.removeEventListener("touchmove", W, Ki)
    }

    function le(pe, Ae) {
        oe(pe, function () {
            !d.state.isVisible && m.parentNode && m.parentNode.contains(m) && Ae()
        })
    }

    function Z(pe, Ae) {
        oe(pe, Ae)
    }

    function oe(pe, Ae) {
        var je = q().box;

        function We(qe) {
            qe.target === je && (Ul(je, "remove", We), Ae())
        }

        if (pe === 0) return Ae();
        Ul(je, "remove", T), Ul(je, "add", We), T = We
    }

    function we(pe, Ae, je) {
        je === void 0 && (je = !1);
        var We = Ro(d.props.triggerTarget || n);
        We.forEach(function (qe) {
            qe.addEventListener(pe, Ae, je), C.push({node: qe, eventType: pe, handler: Ae, options: je})
        })
    }

    function me() {
        D() && (we("touchstart", ne, {passive: !0}), we("touchend", Te, {passive: !0})), U1(d.props.trigger).forEach(function (pe) {
            if (pe !== "manual") switch (we(pe, ne), pe) {
                case"mouseenter":
                    we("mouseleave", Te);
                    break;
                case"focus":
                    we(nw ? "focusout" : "blur", Ce);
                    break;
                case"focusin":
                    we("focusout", Ce);
                    break
            }
        })
    }

    function ce() {
        C.forEach(function (pe) {
            var Ae = pe.node, je = pe.eventType, We = pe.handler, qe = pe.options;
            Ae.removeEventListener(je, We, qe)
        }), C = []
    }

    function ne(pe) {
        var Ae, je = !1;
        if (!(!d.state.isEnabled || te(pe) || l)) {
            var We = ((Ae = h) == null ? void 0 : Ae.type) === "focus";
            h = pe, v = pe.currentTarget, w(), !d.state.isVisible && Y1(pe) && Js.forEach(function (qe) {
                return qe(pe)
            }), pe.type === "click" && (d.props.trigger.indexOf("mouseenter") < 0 || u) && d.props.hideOnClick !== !1 && d.state.isVisible ? je = !0 : ie(pe), pe.type === "click" && (u = !je), je && !We && fe(pe)
        }
    }

    function ge(pe) {
        var Ae = pe.target, je = L().contains(Ae) || m.contains(Ae);
        if (!(pe.type === "mousemove" && je)) {
            var We = ye().concat(m).map(function (qe) {
                var Ne, Ze = qe._tippy, _t = (Ne = Ze.popperInstance) == null ? void 0 : Ne.state;
                return _t ? {popperRect: qe.getBoundingClientRect(), popperState: _t, props: t} : null
            }).filter(Boolean);
            Q1(We, pe) && (F(), fe(pe))
        }
    }

    function Te(pe) {
        var Ae = te(pe) || d.props.trigger.indexOf("click") >= 0 && u;
        if (!Ae) {
            if (d.props.interactive) {
                d.hideWithInteractivity(pe);
                return
            }
            fe(pe)
        }
    }

    function Ce(pe) {
        d.props.trigger.indexOf("focusin") < 0 && pe.target !== L() || d.props.interactive && pe.relatedTarget && m.contains(pe.relatedTarget) || fe(pe)
    }

    function te(pe) {
        return Bn.isTouch ? D() !== pe.type.indexOf("touch") >= 0 : !1
    }

    function $e() {
        rt();
        var pe = d.props, Ae = pe.popperOptions, je = pe.placement, We = pe.offset, qe = pe.getReferenceClientRect,
            Ne = pe.moveTransition, Ze = R() ? Mc(m).arrow : null,
            _t = qe ? {getBoundingClientRect: qe, contextElement: qe.contextElement || L()} : n, Dt = {
                name: "$$tippy", enabled: !0, phase: "beforeWrite", requires: ["computeStyles"], fn: function (kt) {
                    var gt = kt.state;
                    if (R()) {
                        var dr = q(), Ge = dr.box;
                        ["placement", "reference-hidden", "escaped"].forEach(function (Be) {
                            Be === "placement" ? Ge.setAttribute("data-placement", gt.placement) : gt.attributes.popper["data-popper-" + Be] ? Ge.setAttribute("data-" + Be, "") : Ge.removeAttribute("data-" + Be)
                        }), gt.attributes.popper = {}
                    }
                }
            }, dt = [{name: "offset", options: {offset: We}}, {
                name: "preventOverflow",
                options: {padding: {top: 2, bottom: 2, left: 5, right: 5}}
            }, {name: "flip", options: {padding: 5}}, {name: "computeStyles", options: {adaptive: !Ne}}, Dt];
        R() && Ze && dt.push({
            name: "arrow",
            options: {element: Ze, padding: 3}
        }), dt.push.apply(dt, Ae?.modifiers || []), d.popperInstance = V1(_t, m, Object.assign({}, Ae, {
            placement: je,
            onFirstUpdate: A,
            modifiers: dt
        }))
    }

    function rt() {
        d.popperInstance && (d.popperInstance.destroy(), d.popperInstance = null)
    }

    function ut() {
        var pe = d.props.appendTo, Ae, je = L();
        d.props.interactive && pe === _v || pe === "parent" ? Ae = je.parentNode : Ae = bv(pe, [je]), Ae.contains(m) || Ae.appendChild(m), d.state.isMounted = !0, $e()
    }

    function ye() {
        return Iu(m.querySelectorAll("[data-tippy-root]"))
    }

    function ie(pe) {
        d.clearDelayTimeouts(), pe && z("onTrigger", [d, pe]), ae();
        var Ae = $(!0), je = y(), We = je[0], qe = je[1];
        Bn.isTouch && We === "hold" && qe && (Ae = qe), Ae ? r = setTimeout(function () {
            d.show()
        }, Ae) : d.show()
    }

    function fe(pe) {
        if (d.clearDelayTimeouts(), z("onUntrigger", [d, pe]), !d.state.isVisible) {
            K();
            return
        }
        if (!(d.props.trigger.indexOf("mouseenter") >= 0 && d.props.trigger.indexOf("click") >= 0 && ["mouseleave", "mousemove"].indexOf(pe.type) >= 0 && u)) {
            var Ae = $(!1);
            Ae ? i = setTimeout(function () {
                d.state.isVisible && d.hide()
            }, Ae) : a = requestAnimationFrame(function () {
                d.hide()
            })
        }
    }

    function xe() {
        d.state.isEnabled = !0
    }

    function re() {
        d.hide(), d.state.isEnabled = !1
    }

    function Ee() {
        clearTimeout(r), clearTimeout(i), cancelAnimationFrame(a)
    }

    function Me(pe) {
        if (!d.state.isDestroyed) {
            z("onBeforeUpdate", [d, pe]), ce();
            var Ae = d.props, je = Tp(n, Object.assign({}, Ae, wp(pe), {ignoreAttributes: !0}));
            d.props = je, me(), Ae.interactiveDebounce !== je.interactiveDebounce && (F(), x = _p(ge, je.interactiveDebounce)), Ae.triggerTarget && !je.triggerTarget ? Ro(Ae.triggerTarget).forEach(function (We) {
                We.removeAttribute("aria-expanded")
            }) : je.triggerTarget && n.removeAttribute("aria-expanded"), w(), H(), s && s(Ae, je), d.popperInstance && ($e(), ye().forEach(function (We) {
                requestAnimationFrame(We._tippy.popperInstance.forceUpdate)
            })), z("onAfterUpdate", [d, pe])
        }
    }

    function Le(pe) {
        d.setProps({content: pe})
    }

    function Fe() {
        var pe = d.state.isVisible, Ae = d.state.isDestroyed, je = !d.state.isEnabled,
            We = Bn.isTouch && !d.props.touch, qe = zl(d.props.duration, 0, On.duration);
        if (!(pe || Ae || je || We) && !L().hasAttribute("disabled") && (z("onShow", [d], !1), d.props.onShow(d) !== !1)) {
            if (d.state.isVisible = !0, R() && (m.style.visibility = "visible"), H(), ae(), d.state.isMounted || (m.style.transition = "none"), R()) {
                var Ne = q(), Ze = Ne.box, _t = Ne.content;
                ql([Ze, _t], 0)
            }
            A = function () {
                var dt;
                if (!(!d.state.isVisible || p)) {
                    if (p = !0, m.offsetHeight, m.style.transition = d.props.moveTransition, R() && d.props.animation) {
                        var Bt = q(), kt = Bt.box, gt = Bt.content;
                        ql([kt, gt], qe), xp([kt, gt], "visible")
                    }
                    G(), w(), bp($l, d), (dt = d.popperInstance) == null || dt.forceUpdate(), z("onMount", [d]), d.props.animation && R() && Z(qe, function () {
                        d.state.isShown = !0, z("onShown", [d])
                    })
                }
            }, ut()
        }
    }

    function Qe() {
        var pe = !d.state.isVisible, Ae = d.state.isDestroyed, je = !d.state.isEnabled,
            We = zl(d.props.duration, 1, On.duration);
        if (!(pe || Ae || je) && (z("onHide", [d], !1), d.props.onHide(d) !== !1)) {
            if (d.state.isVisible = !1, d.state.isShown = !1, p = !1, u = !1, R() && (m.style.visibility = "hidden"), F(), K(), H(!0), R()) {
                var qe = q(), Ne = qe.box, Ze = qe.content;
                d.props.animation && (ql([Ne, Ze], We), xp([Ne, Ze], "hidden"))
            }
            G(), w(), d.props.animation ? R() && le(We, d.unmount) : d.unmount()
        }
    }

    function Ft(pe) {
        B().addEventListener("mousemove", x), bp(Js, x), x(pe)
    }

    function Ve() {
        d.state.isVisible && d.hide(), d.state.isMounted && (rt(), ye().forEach(function (pe) {
            pe._tippy.unmount()
        }), m.parentNode && m.parentNode.removeChild(m), $l = $l.filter(function (pe) {
            return pe !== d
        }), d.state.isMounted = !1, z("onHidden", [d]))
    }

    function or() {
        d.state.isDestroyed || (d.clearDelayTimeouts(), d.unmount(), ce(), delete n._tippy, d.state.isDestroyed = !0, z("onDestroy", [d]))
    }
}

function Os(n, e) {
    e === void 0 && (e = {});
    var t = On.plugins.concat(e.plugins || []);
    tw();
    var r = Object.assign({}, e, {plugins: t}), i = K1(n), a = i.reduce(function (u, l) {
        var f = l && fw(l, r);
        return f && u.push(f), u
    }, []);
    return nl(n) ? a[0] : a
}

Os.defaultProps = On;
Os.setDefaultProps = sw;
Os.currentInput = Bn;
Object.assign({}, uv, {
    effect: function (e) {
        var t = e.state, r = {
            popper: {position: t.options.strategy, left: "0", top: "0", margin: "0"},
            arrow: {position: "absolute"},
            reference: {}
        };
        Object.assign(t.elements.popper.style, r.popper), t.styles = r, t.elements.arrow && Object.assign(t.elements.arrow.style, r.arrow)
    }
});
Os.setDefaultProps({render: Sv});
var mu = {exports: {}};/*!
 * dist/inputmask
 * https://github.com/RobinHerbots/Inputmask
 * Copyright (c) 2010 - 2024 Robin Herbots
 * Licensed under the MIT license
 * Version: 5.0.9
 */
var dw = mu.exports, Cp;

function pw() {
    return Cp || (Cp = 1, (function (n, e) {
        (function (t, r) {
            n.exports = r()
        })(typeof self < "u" ? self : dw, (function () {
            return (function () {
                var t = {
                    3976: function (u, l) {
                        Object.defineProperty(l, "__esModule", {value: !0}), l.default = void 0, l.default = {
                            _maxTestPos: 500,
                            placeholder: "_",
                            optionalmarker: ["[", "]"],
                            quantifiermarker: ["{", "}"],
                            groupmarker: ["(", ")"],
                            alternatormarker: "|",
                            escapeChar: "\\",
                            mask: null,
                            regex: null,
                            oncomplete: function () {
                            },
                            onincomplete: function () {
                            },
                            oncleared: function () {
                            },
                            repeat: 0,
                            greedy: !1,
                            autoUnmask: !1,
                            removeMaskOnSubmit: !1,
                            clearMaskOnLostFocus: !0,
                            insertMode: !0,
                            insertModeVisual: !0,
                            clearIncomplete: !1,
                            alias: null,
                            onKeyDown: function () {
                            },
                            onBeforeMask: null,
                            onBeforePaste: function (f, p) {
                                return typeof p.onBeforeMask == "function" ? p.onBeforeMask.call(this, f, p) : f
                            },
                            onBeforeWrite: null,
                            onUnMask: null,
                            showMaskOnFocus: !0,
                            showMaskOnHover: !0,
                            onKeyValidation: function () {
                            },
                            skipOptionalPartCharacter: " ",
                            numericInput: !1,
                            rightAlign: !1,
                            undoOnEscape: !0,
                            radixPoint: "",
                            _radixDance: !1,
                            groupSeparator: "",
                            keepStatic: null,
                            positionCaretOnTab: !0,
                            tabThrough: !1,
                            supportsInputType: ["text", "tel", "url", "password", "search"],
                            isComplete: null,
                            preValidation: null,
                            postValidation: null,
                            staticDefinitionSymbol: void 0,
                            jitMasking: !1,
                            nullable: !0,
                            inputEventOnly: !1,
                            noValuePatching: !1,
                            positionCaretOnClick: "lvp",
                            casing: null,
                            inputmode: "text",
                            importDataAttributes: !0,
                            shiftPositions: !0,
                            usePrototypeDefinitions: !0,
                            validationEventTimeOut: 3e3,
                            substitutes: {}
                        }
                    }, 7392: function (u, l) {
                        Object.defineProperty(l, "__esModule", {value: !0}), l.default = void 0, l.default = {
                            9: {
                                validator: "[0-9０-９]",
                                definitionSymbol: "*"
                            },
                            a: {validator: "[A-Za-zА-яЁёÀ-ÿµ]", definitionSymbol: "*"},
                            "*": {validator: "[0-9０-９A-Za-zА-яЁёÀ-ÿµ]"}
                        }
                    }, 253: function (u, l) {
                        Object.defineProperty(l, "__esModule", {value: !0}), l.default = function (f, p, h) {
                            if (h === void 0) return f.__data ? f.__data[p] : null;
                            f.__data = f.__data || {}, f.__data[p] = h
                        }
                    }, 3776: function (u, l, f) {
                        Object.defineProperty(l, "__esModule", {value: !0}), l.Event = void 0, l.off = function (E, M) {
                            var d, O;
                            return k(this[0]) && E && (d = this[0].eventRegistry, O = this[0], E.split(" ").forEach((function (m) {
                                var s = A(m.split("."), 2);
                                (function (S, _) {
                                    var y, D, R = [];
                                    if (S.length > 0) if (M === void 0) for (y = 0, D = d[S][_].length; y < D; y++) R.push({
                                        ev: S,
                                        namespace: _ && _.length > 0 ? _ : "global",
                                        handler: d[S][_][y]
                                    }); else R.push({
                                        ev: S,
                                        namespace: _ && _.length > 0 ? _ : "global",
                                        handler: M
                                    }); else if (_.length > 0) {
                                        for (var L in d) for (var B in d[L]) if (B === _) if (M === void 0) for (y = 0, D = d[L][B].length; y < D; y++) R.push({
                                            ev: L,
                                            namespace: B,
                                            handler: d[L][B][y]
                                        }); else R.push({ev: L, namespace: B, handler: M})
                                    }
                                    return R
                                })(s[0], s[1]).forEach((function (S) {
                                    var _ = S.ev, y = S.handler;
                                    (function (D, R, L) {
                                        if (D in d == 1) if (O.removeEventListener ? O.removeEventListener(D, L, !1) : O.detachEvent && O.detachEvent("on".concat(D), L), R === "global") for (var B in d[D]) d[D][B].splice(d[D][B].indexOf(L), 1); else d[D][R].splice(d[D][R].indexOf(L), 1)
                                    })(_, S.namespace, y)
                                }))
                            }))), this
                        }, l.on = function (E, M) {
                            if (k(this[0])) {
                                var d = this[0].eventRegistry, O = this[0];
                                E.split(" ").forEach((function (m) {
                                    var s = A(m.split("."), 2), S = s[0], _ = s[1];
                                    (function (y, D) {
                                        O.addEventListener ? O.addEventListener(y, M, !1) : O.attachEvent && O.attachEvent("on".concat(y), M), d[y] = d[y] || {}, d[y][D] = d[y][D] || [], d[y][D].push(M)
                                    })(S, _ === void 0 ? "global" : _)
                                }))
                            }
                            return this
                        }, l.trigger = function (E) {
                            var M = arguments;
                            if (k(this[0])) for (var d = this[0].eventRegistry, O = this[0], m = typeof E == "string" ? E.split(" ") : [E.type], s = 0; s < m.length; s++) {
                                var S = m[s].split("."), _ = S[0], y = S[1] || "global";
                                if (v !== void 0 && y === "global") {
                                    var D, R = {bubbles: !0, cancelable: !0, composed: !0, detail: arguments[1]};
                                    if (v.createEvent) {
                                        try {
                                            _ === "input" ? (R.inputType = "insertText", D = new InputEvent(_, R)) : D = new CustomEvent(_, R)
                                        } catch {
                                            (D = v.createEvent("CustomEvent")).initCustomEvent(_, R.bubbles, R.cancelable, R.detail)
                                        }
                                        E.type && (0, h.default)(D, E), O.dispatchEvent(D)
                                    } else (D = v.createEventObject()).eventType = _, D.detail = arguments[1], E.type && (0, h.default)(D, E), O.fireEvent("on" + D.eventType, D)
                                } else if (d[_] !== void 0) {
                                    arguments[0] = arguments[0].type ? arguments[0] : T.default.Event(arguments[0]), arguments[0].detail = arguments.slice(1);
                                    var L = d[_];
                                    (y === "global" ? Object.values(L).flat() : L[y]).forEach((function (B) {
                                        return B.apply(O, M)
                                    }))
                                }
                            }
                            return this
                        };
                        var p = x(f(9380)), h = x(f(600)), T = x(f(4963));

                        function A(E, M) {
                            return (function (d) {
                                if (Array.isArray(d)) return d
                            })(E) || (function (d, O) {
                                var m = d == null ? null : typeof Symbol < "u" && d[Symbol.iterator] || d["@@iterator"];
                                if (m != null) {
                                    var s, S, _, y, D = [], R = !0, L = !1;
                                    try {
                                        if (_ = (m = m.call(d)).next, O !== 0) for (; !(R = (s = _.call(m)).done) && (D.push(s.value), D.length !== O); R = !0) ;
                                    } catch (B) {
                                        L = !0, S = B
                                    } finally {
                                        try {
                                            if (!R && m.return != null && (y = m.return(), Object(y) !== y)) return
                                        } finally {
                                            if (L) throw S
                                        }
                                    }
                                    return D
                                }
                            })(E, M) || (function (d, O) {
                                if (d) {
                                    if (typeof d == "string") return C(d, O);
                                    var m = Object.prototype.toString.call(d).slice(8, -1);
                                    if (m === "Object" && d.constructor && (m = d.constructor.name), m === "Map" || m === "Set") return Array.from(d);
                                    if (m === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(m)) return C(d, O)
                                }
                            })(E, M) || (function () {
                                throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
                            })()
                        }

                        function C(E, M) {
                            (M == null || M > E.length) && (M = E.length);
                            for (var d = 0, O = new Array(M); d < M; d++) O[d] = E[d];
                            return O
                        }

                        function x(E) {
                            return E && E.__esModule ? E : {default: E}
                        }

                        var v = p.default.document;

                        function k(E) {
                            return E instanceof Element
                        }

                        var P = l.Event = void 0;
                        typeof p.default.CustomEvent == "function" ? l.Event = P = p.default.CustomEvent : p.default.Event && v && v.createEvent ? (l.Event = P = function (E, M) {
                            M = M || {bubbles: !1, cancelable: !1, composed: !0, detail: void 0};
                            var d = v.createEvent("CustomEvent");
                            return d.initCustomEvent(E, M.bubbles, M.cancelable, M.detail), d
                        }, P.prototype = p.default.Event.prototype) : typeof Event < "u" && (l.Event = P = Event)
                    }, 600: function (u, l) {
                        function f(p) {
                            return f = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (h) {
                                return typeof h
                            } : function (h) {
                                return h && typeof Symbol == "function" && h.constructor === Symbol && h !== Symbol.prototype ? "symbol" : typeof h
                            }, f(p)
                        }

                        Object.defineProperty(l, "__esModule", {value: !0}), l.default = function p() {
                            var h, T, A, C, x, v, k = arguments[0] || {}, P = 1, E = arguments.length, M = !1;
                            for (typeof k == "boolean" && (M = k, k = arguments[P] || {}, P++), f(k) !== "object" && typeof k != "function" && (k = {}); P < E; P++) if ((h = arguments[P]) != null) for (T in h) A = k[T], k !== (C = h[T]) && (M && C && (Object.prototype.toString.call(C) === "[object Object]" || (x = Array.isArray(C))) ? (x ? (x = !1, v = A && Array.isArray(A) ? A : []) : v = A && Object.prototype.toString.call(A) === "[object Object]" ? A : {}, k[T] = p(M, v, C)) : C !== void 0 && (k[T] = C));
                            return k
                        }
                    }, 4963: function (u, l, f) {
                        Object.defineProperty(l, "__esModule", {value: !0}), l.default = void 0;
                        var p = C(f(9380)), h = C(f(253)), T = f(3776), A = C(f(600));

                        function C(k) {
                            return k && k.__esModule ? k : {default: k}
                        }

                        var x = p.default.document;

                        function v(k) {
                            return k instanceof v ? k : this instanceof v ? void (k != null && k !== p.default && (this[0] = k.nodeName ? k : k[0] !== void 0 && k[0].nodeName ? k[0] : x.querySelector(k), this[0] !== void 0 && this[0] !== null && (this[0].eventRegistry = this[0].eventRegistry || {}))) : new v(k)
                        }

                        v.prototype = {
                            on: T.on,
                            off: T.off,
                            trigger: T.trigger
                        }, v.extend = A.default, v.data = h.default, v.Event = T.Event, l.default = v
                    }, 9845: function (u, l, f) {
                        Object.defineProperty(l, "__esModule", {value: !0}), l.mobile = l.iphone = l.ie = void 0;
                        var p, h = (p = f(9380)) && p.__esModule ? p : {default: p},
                            T = h.default.navigator && h.default.navigator.userAgent || "";
                        l.ie = T.indexOf("MSIE ") > 0 || T.indexOf("Trident/") > 0, l.mobile = h.default.navigator && h.default.navigator.userAgentData && h.default.navigator.userAgentData.mobile || h.default.navigator && h.default.navigator.maxTouchPoints || "ontouchstart" in h.default, l.iphone = /iphone/i.test(T)
                    }, 7184: function (u, l) {
                        Object.defineProperty(l, "__esModule", {value: !0}), l.default = function (p) {
                            return p.replace(f, "\\$1")
                        };
                        var f = new RegExp("(\\" + ["/", ".", "*", "+", "?", "|", "(", ")", "[", "]", "{", "}", "\\", "$", "^"].join("|\\") + ")", "gim")
                    }, 6030: function (u, l, f) {
                        function p(_) {
                            return p = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (y) {
                                return typeof y
                            } : function (y) {
                                return y && typeof Symbol == "function" && y.constructor === Symbol && y !== Symbol.prototype ? "symbol" : typeof y
                            }, p(_)
                        }

                        Object.defineProperty(l, "__esModule", {value: !0}), l.EventHandlers = void 0;
                        var h, T = f(9845), A = (h = f(9380)) && h.__esModule ? h : {default: h}, C = f(7760),
                            x = f(2839), v = f(8711), k = f(7215), P = f(4713);

                        function E() {/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */
                            E = function () {
                                return y
                            };
                            var _, y = {}, D = Object.prototype, R = D.hasOwnProperty,
                                L = Object.defineProperty || function (ye, ie, fe) {
                                    ye[ie] = fe.value
                                }, B = typeof Symbol == "function" ? Symbol : {}, q = B.iterator || "@@iterator",
                                $ = B.asyncIterator || "@@asyncIterator", H = B.toStringTag || "@@toStringTag";

                            function z(ye, ie, fe) {
                                return Object.defineProperty(ye, ie, {
                                    value: fe,
                                    enumerable: !0,
                                    configurable: !0,
                                    writable: !0
                                }), ye[ie]
                            }

                            try {
                                z({}, "")
                            } catch {
                                z = function (ie, fe, xe) {
                                    return ie[fe] = xe
                                }
                            }

                            function G(ye, ie, fe, xe) {
                                var re = ie && ie.prototype instanceof K ? ie : K, Ee = Object.create(re.prototype),
                                    Me = new rt(xe || []);
                                return L(Ee, "_invoke", {value: Te(ye, fe, Me)}), Ee
                            }

                            function w(ye, ie, fe) {
                                try {
                                    return {type: "normal", arg: ye.call(ie, fe)}
                                } catch (xe) {
                                    return {type: "throw", arg: xe}
                                }
                            }

                            y.wrap = G;
                            var F = "suspendedStart", X = "suspendedYield", W = "executing", Q = "completed", ae = {};

                            function K() {
                            }

                            function le() {
                            }

                            function Z() {
                            }

                            var oe = {};
                            z(oe, q, (function () {
                                return this
                            }));
                            var we = Object.getPrototypeOf, me = we && we(we(ut([])));
                            me && me !== D && R.call(me, q) && (oe = me);
                            var ce = Z.prototype = K.prototype = Object.create(oe);

                            function ne(ye) {
                                ["next", "throw", "return"].forEach((function (ie) {
                                    z(ye, ie, (function (fe) {
                                        return this._invoke(ie, fe)
                                    }))
                                }))
                            }

                            function ge(ye, ie) {
                                function fe(re, Ee, Me, Le) {
                                    var Fe = w(ye[re], ye, Ee);
                                    if (Fe.type !== "throw") {
                                        var Qe = Fe.arg, Ft = Qe.value;
                                        return Ft && p(Ft) == "object" && R.call(Ft, "__await") ? ie.resolve(Ft.__await).then((function (Ve) {
                                            fe("next", Ve, Me, Le)
                                        }), (function (Ve) {
                                            fe("throw", Ve, Me, Le)
                                        })) : ie.resolve(Ft).then((function (Ve) {
                                            Qe.value = Ve, Me(Qe)
                                        }), (function (Ve) {
                                            return fe("throw", Ve, Me, Le)
                                        }))
                                    }
                                    Le(Fe.arg)
                                }

                                var xe;
                                L(this, "_invoke", {
                                    value: function (re, Ee) {
                                        function Me() {
                                            return new ie((function (Le, Fe) {
                                                fe(re, Ee, Le, Fe)
                                            }))
                                        }

                                        return xe = xe ? xe.then(Me, Me) : Me()
                                    }
                                })
                            }

                            function Te(ye, ie, fe) {
                                var xe = F;
                                return function (re, Ee) {
                                    if (xe === W) throw new Error("Generator is already running");
                                    if (xe === Q) {
                                        if (re === "throw") throw Ee;
                                        return {value: _, done: !0}
                                    }
                                    for (fe.method = re, fe.arg = Ee; ;) {
                                        var Me = fe.delegate;
                                        if (Me) {
                                            var Le = Ce(Me, fe);
                                            if (Le) {
                                                if (Le === ae) continue;
                                                return Le
                                            }
                                        }
                                        if (fe.method === "next") fe.sent = fe._sent = fe.arg; else if (fe.method === "throw") {
                                            if (xe === F) throw xe = Q, fe.arg;
                                            fe.dispatchException(fe.arg)
                                        } else fe.method === "return" && fe.abrupt("return", fe.arg);
                                        xe = W;
                                        var Fe = w(ye, ie, fe);
                                        if (Fe.type === "normal") {
                                            if (xe = fe.done ? Q : X, Fe.arg === ae) continue;
                                            return {value: Fe.arg, done: fe.done}
                                        }
                                        Fe.type === "throw" && (xe = Q, fe.method = "throw", fe.arg = Fe.arg)
                                    }
                                }
                            }

                            function Ce(ye, ie) {
                                var fe = ie.method, xe = ye.iterator[fe];
                                if (xe === _) return ie.delegate = null, fe === "throw" && ye.iterator.return && (ie.method = "return", ie.arg = _, Ce(ye, ie), ie.method === "throw") || fe !== "return" && (ie.method = "throw", ie.arg = new TypeError("The iterator does not provide a '" + fe + "' method")), ae;
                                var re = w(xe, ye.iterator, ie.arg);
                                if (re.type === "throw") return ie.method = "throw", ie.arg = re.arg, ie.delegate = null, ae;
                                var Ee = re.arg;
                                return Ee ? Ee.done ? (ie[ye.resultName] = Ee.value, ie.next = ye.nextLoc, ie.method !== "return" && (ie.method = "next", ie.arg = _), ie.delegate = null, ae) : Ee : (ie.method = "throw", ie.arg = new TypeError("iterator result is not an object"), ie.delegate = null, ae)
                            }

                            function te(ye) {
                                var ie = {tryLoc: ye[0]};
                                1 in ye && (ie.catchLoc = ye[1]), 2 in ye && (ie.finallyLoc = ye[2], ie.afterLoc = ye[3]), this.tryEntries.push(ie)
                            }

                            function $e(ye) {
                                var ie = ye.completion || {};
                                ie.type = "normal", delete ie.arg, ye.completion = ie
                            }

                            function rt(ye) {
                                this.tryEntries = [{tryLoc: "root"}], ye.forEach(te, this), this.reset(!0)
                            }

                            function ut(ye) {
                                if (ye || ye === "") {
                                    var ie = ye[q];
                                    if (ie) return ie.call(ye);
                                    if (typeof ye.next == "function") return ye;
                                    if (!isNaN(ye.length)) {
                                        var fe = -1, xe = function re() {
                                            for (; ++fe < ye.length;) if (R.call(ye, fe)) return re.value = ye[fe], re.done = !1, re;
                                            return re.value = _, re.done = !0, re
                                        };
                                        return xe.next = xe
                                    }
                                }
                                throw new TypeError(p(ye) + " is not iterable")
                            }

                            return le.prototype = Z, L(ce, "constructor", {
                                value: Z,
                                configurable: !0
                            }), L(Z, "constructor", {
                                value: le,
                                configurable: !0
                            }), le.displayName = z(Z, H, "GeneratorFunction"), y.isGeneratorFunction = function (ye) {
                                var ie = typeof ye == "function" && ye.constructor;
                                return !!ie && (ie === le || (ie.displayName || ie.name) === "GeneratorFunction")
                            }, y.mark = function (ye) {
                                return Object.setPrototypeOf ? Object.setPrototypeOf(ye, Z) : (ye.__proto__ = Z, z(ye, H, "GeneratorFunction")), ye.prototype = Object.create(ce), ye
                            }, y.awrap = function (ye) {
                                return {__await: ye}
                            }, ne(ge.prototype), z(ge.prototype, $, (function () {
                                return this
                            })), y.AsyncIterator = ge, y.async = function (ye, ie, fe, xe, re) {
                                re === void 0 && (re = Promise);
                                var Ee = new ge(G(ye, ie, fe, xe), re);
                                return y.isGeneratorFunction(ie) ? Ee : Ee.next().then((function (Me) {
                                    return Me.done ? Me.value : Ee.next()
                                }))
                            }, ne(ce), z(ce, H, "Generator"), z(ce, q, (function () {
                                return this
                            })), z(ce, "toString", (function () {
                                return "[object Generator]"
                            })), y.keys = function (ye) {
                                var ie = Object(ye), fe = [];
                                for (var xe in ie) fe.push(xe);
                                return fe.reverse(), function re() {
                                    for (; fe.length;) {
                                        var Ee = fe.pop();
                                        if (Ee in ie) return re.value = Ee, re.done = !1, re
                                    }
                                    return re.done = !0, re
                                }
                            }, y.values = ut, rt.prototype = {
                                constructor: rt, reset: function (ye) {
                                    if (this.prev = 0, this.next = 0, this.sent = this._sent = _, this.done = !1, this.delegate = null, this.method = "next", this.arg = _, this.tryEntries.forEach($e), !ye) for (var ie in this) ie.charAt(0) === "t" && R.call(this, ie) && !isNaN(+ie.slice(1)) && (this[ie] = _)
                                }, stop: function () {
                                    this.done = !0;
                                    var ye = this.tryEntries[0].completion;
                                    if (ye.type === "throw") throw ye.arg;
                                    return this.rval
                                }, dispatchException: function (ye) {
                                    if (this.done) throw ye;
                                    var ie = this;

                                    function fe(Fe, Qe) {
                                        return Ee.type = "throw", Ee.arg = ye, ie.next = Fe, Qe && (ie.method = "next", ie.arg = _), !!Qe
                                    }

                                    for (var xe = this.tryEntries.length - 1; xe >= 0; --xe) {
                                        var re = this.tryEntries[xe], Ee = re.completion;
                                        if (re.tryLoc === "root") return fe("end");
                                        if (re.tryLoc <= this.prev) {
                                            var Me = R.call(re, "catchLoc"), Le = R.call(re, "finallyLoc");
                                            if (Me && Le) {
                                                if (this.prev < re.catchLoc) return fe(re.catchLoc, !0);
                                                if (this.prev < re.finallyLoc) return fe(re.finallyLoc)
                                            } else if (Me) {
                                                if (this.prev < re.catchLoc) return fe(re.catchLoc, !0)
                                            } else {
                                                if (!Le) throw new Error("try statement without catch or finally");
                                                if (this.prev < re.finallyLoc) return fe(re.finallyLoc)
                                            }
                                        }
                                    }
                                }, abrupt: function (ye, ie) {
                                    for (var fe = this.tryEntries.length - 1; fe >= 0; --fe) {
                                        var xe = this.tryEntries[fe];
                                        if (xe.tryLoc <= this.prev && R.call(xe, "finallyLoc") && this.prev < xe.finallyLoc) {
                                            var re = xe;
                                            break
                                        }
                                    }
                                    re && (ye === "break" || ye === "continue") && re.tryLoc <= ie && ie <= re.finallyLoc && (re = null);
                                    var Ee = re ? re.completion : {};
                                    return Ee.type = ye, Ee.arg = ie, re ? (this.method = "next", this.next = re.finallyLoc, ae) : this.complete(Ee)
                                }, complete: function (ye, ie) {
                                    if (ye.type === "throw") throw ye.arg;
                                    return ye.type === "break" || ye.type === "continue" ? this.next = ye.arg : ye.type === "return" ? (this.rval = this.arg = ye.arg, this.method = "return", this.next = "end") : ye.type === "normal" && ie && (this.next = ie), ae
                                }, finish: function (ye) {
                                    for (var ie = this.tryEntries.length - 1; ie >= 0; --ie) {
                                        var fe = this.tryEntries[ie];
                                        if (fe.finallyLoc === ye) return this.complete(fe.completion, fe.afterLoc), $e(fe), ae
                                    }
                                }, catch: function (ye) {
                                    for (var ie = this.tryEntries.length - 1; ie >= 0; --ie) {
                                        var fe = this.tryEntries[ie];
                                        if (fe.tryLoc === ye) {
                                            var xe = fe.completion;
                                            if (xe.type === "throw") {
                                                var re = xe.arg;
                                                $e(fe)
                                            }
                                            return re
                                        }
                                    }
                                    throw new Error("illegal catch attempt")
                                }, delegateYield: function (ye, ie, fe) {
                                    return this.delegate = {
                                        iterator: ut(ye),
                                        resultName: ie,
                                        nextLoc: fe
                                    }, this.method === "next" && (this.arg = _), ae
                                }
                            }, y
                        }

                        function M(_, y) {
                            var D = typeof Symbol < "u" && _[Symbol.iterator] || _["@@iterator"];
                            if (!D) {
                                if (Array.isArray(_) || (D = (function (H, z) {
                                    if (H) {
                                        if (typeof H == "string") return d(H, z);
                                        var G = Object.prototype.toString.call(H).slice(8, -1);
                                        if (G === "Object" && H.constructor && (G = H.constructor.name), G === "Map" || G === "Set") return Array.from(H);
                                        if (G === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(G)) return d(H, z)
                                    }
                                })(_)) || y) {
                                    D && (_ = D);
                                    var R = 0, L = function () {
                                    };
                                    return {
                                        s: L, n: function () {
                                            return R >= _.length ? {done: !0} : {done: !1, value: _[R++]}
                                        }, e: function (H) {
                                            throw H
                                        }, f: L
                                    }
                                }
                                throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
                            }
                            var B, q = !0, $ = !1;
                            return {
                                s: function () {
                                    D = D.call(_)
                                }, n: function () {
                                    var H = D.next();
                                    return q = H.done, H
                                }, e: function (H) {
                                    $ = !0, B = H
                                }, f: function () {
                                    try {
                                        q || D.return == null || D.return()
                                    } finally {
                                        if ($) throw B
                                    }
                                }
                            }
                        }

                        function d(_, y) {
                            (y == null || y > _.length) && (y = _.length);
                            for (var D = 0, R = new Array(y); D < y; D++) R[D] = _[D];
                            return R
                        }

                        function O(_, y, D, R, L, B, q) {
                            try {
                                var $ = _[B](q), H = $.value
                            } catch (z) {
                                return void D(z)
                            }
                            $.done ? y(H) : Promise.resolve(H).then(R, L)
                        }

                        var m, s, S = l.EventHandlers = {
                            keyEvent: function (_, y, D, R, L) {
                                var B = this.inputmask, q = B.opts, $ = B.dependencyLib, H = B.maskset, z = this,
                                    G = $(z), w = _.key, F = v.caret.call(B, z),
                                    X = q.onKeyDown.call(this, _, v.getBuffer.call(B), F, q);
                                if (X !== void 0) return X;
                                if (w === x.keys.Backspace || w === x.keys.Delete || T.iphone && w === x.keys.BACKSPACE_SAFARI || _.ctrlKey && w === x.keys.x && !("oncut" in z)) _.preventDefault(), k.handleRemove.call(B, z, w, F), (0, C.writeBuffer)(z, v.getBuffer.call(B, !0), H.p, _, z.inputmask._valueGet() !== v.getBuffer.call(B).join("")); else if (w === x.keys.End || w === x.keys.PageDown) {
                                    _.preventDefault();
                                    var W = v.seekNext.call(B, v.getLastValidPosition.call(B));
                                    v.caret.call(B, z, _.shiftKey ? F.begin : W, W, !0)
                                } else w === x.keys.Home && !_.shiftKey || w === x.keys.PageUp ? (_.preventDefault(), v.caret.call(B, z, 0, _.shiftKey ? F.begin : 0, !0)) : q.undoOnEscape && w === x.keys.Escape && _.altKey !== !0 ? ((0, C.checkVal)(z, !0, !1, B.undoValue.split("")), G.trigger("click")) : w !== x.keys.Insert || _.shiftKey || _.ctrlKey || B.userOptions.insertMode !== void 0 ? q.tabThrough === !0 && w === x.keys.Tab ? _.shiftKey === !0 ? (F.end = v.seekPrevious.call(B, F.end, !0), P.getTest.call(B, F.end - 1).match.static === !0 && F.end--, F.begin = v.seekPrevious.call(B, F.end, !0), F.begin >= 0 && F.end > 0 && (_.preventDefault(), v.caret.call(B, z, F.begin, F.end))) : (F.begin = v.seekNext.call(B, F.begin, !0), F.end = v.seekNext.call(B, F.begin, !0), F.end < H.maskLength && F.end--, F.begin <= H.maskLength && (_.preventDefault(), v.caret.call(B, z, F.begin, F.end))) : _.shiftKey || (q.insertModeVisual && q.insertMode === !1 ? w === x.keys.ArrowRight ? setTimeout((function () {
                                    var Q = v.caret.call(B, z);
                                    v.caret.call(B, z, Q.begin)
                                }), 0) : w === x.keys.ArrowLeft && setTimeout((function () {
                                    var Q = v.translatePosition.call(B, z.inputmask.caretPos.begin);
                                    v.translatePosition.call(B, z.inputmask.caretPos.end), B.isRTL ? v.caret.call(B, z, Q + (Q === H.maskLength ? 0 : 1)) : v.caret.call(B, z, Q - (Q === 0 ? 0 : 1))
                                }), 0) : B.keyEventHook === void 0 || B.keyEventHook(_)) : k.isSelection.call(B, F) ? q.insertMode = !q.insertMode : (q.insertMode = !q.insertMode, v.caret.call(B, z, F.begin, F.begin));
                                return B.isComposing = w == x.keys.Process || w == x.keys.Unidentified, B.ignorable = w.length > 1 && !(z.tagName.toLowerCase() === "textarea" && w == x.keys.Enter), S.keypressEvent.call(this, _, y, D, R, L)
                            }, keypressEvent: function (_, y, D, R, L) {
                                var B = this.inputmask || this, q = B.opts, $ = B.dependencyLib, H = B.maskset,
                                    z = B.el, G = $(z), w = _.key;
                                if (y === !0 || _.ctrlKey && _.altKey && !B.ignorable || !(_.ctrlKey || _.metaKey || B.ignorable)) {
                                    if (w) {
                                        var F, X = y ? {begin: L, end: L} : v.caret.call(B, z);
                                        y || (w = q.substitutes[w] || w), H.writeOutBuffer = !0;
                                        var W = k.isValid.call(B, X, w, R, void 0, void 0, void 0, y);
                                        if (W !== !1 && (v.resetMaskSet.call(B, !0), F = W.caret !== void 0 ? W.caret : v.seekNext.call(B, W.pos.begin ? W.pos.begin : W.pos), H.p = F), F = q.numericInput && W.caret === void 0 ? v.seekPrevious.call(B, F) : F, D !== !1 && (setTimeout((function () {
                                            q.onKeyValidation.call(z, w, W)
                                        }), 0), H.writeOutBuffer && W !== !1)) {
                                            var Q = v.getBuffer.call(B);
                                            (0, C.writeBuffer)(z, Q, F, _, y !== !0)
                                        }
                                        if (_.preventDefault(), y) return W !== !1 && (W.forwardPosition = F), W
                                    }
                                } else w === x.keys.Enter && B.undoValue !== B._valueGet(!0) && (B.undoValue = B._valueGet(!0), setTimeout((function () {
                                    G.trigger("change")
                                }), 0))
                            }, pasteEvent: (m = E().mark((function _(y) {
                                var D, R, L, B, q, $;
                                return E().wrap((function (H) {
                                    for (; ;) switch (H.prev = H.next) {
                                        case 0:
                                            D = function (z, G, w, F, X) {
                                                var W = v.caret.call(z, G, void 0, void 0, !0),
                                                    Q = w.substr(0, W.begin), ae = w.substr(W.end, w.length);
                                                if (Q == (z.isRTL ? v.getBufferTemplate.call(z).slice().reverse() : v.getBufferTemplate.call(z)).slice(0, W.begin).join("") && (Q = ""), ae == (z.isRTL ? v.getBufferTemplate.call(z).slice().reverse() : v.getBufferTemplate.call(z)).slice(W.end).join("") && (ae = ""), F = Q + F + ae, z.isRTL && B.numericInput !== !0) {
                                                    F = F.split("");
                                                    var K, le = M(v.getBufferTemplate.call(z));
                                                    try {
                                                        for (le.s(); !(K = le.n()).done;) {
                                                            var Z = K.value;
                                                            F[0] === Z && F.shift()
                                                        }
                                                    } catch (we) {
                                                        le.e(we)
                                                    } finally {
                                                        le.f()
                                                    }
                                                    F = F.reverse().join("")
                                                }
                                                var oe = F;
                                                if (typeof X == "function") {
                                                    if ((oe = X.call(z, oe, B)) === !1) return !1;
                                                    oe || (oe = w)
                                                }
                                                (0, C.checkVal)(G, !0, !1, oe.toString().split(""), y)
                                            }, R = this, L = this.inputmask, B = L.opts, q = L._valueGet(!0), L.skipInputEvent = !0, y.clipboardData && y.clipboardData.getData ? $ = y.clipboardData.getData("text/plain") : A.default.clipboardData && A.default.clipboardData.getData && ($ = A.default.clipboardData.getData("Text")), D(L, R, q, $, B.onBeforePaste), y.preventDefault();
                                        case 7:
                                        case"end":
                                            return H.stop()
                                    }
                                }), _, this)
                            })), s = function () {
                                var _ = this, y = arguments;
                                return new Promise((function (D, R) {
                                    var L = m.apply(_, y);

                                    function B($) {
                                        O(L, D, R, B, q, "next", $)
                                    }

                                    function q($) {
                                        O(L, D, R, B, q, "throw", $)
                                    }

                                    B(void 0)
                                }))
                            }, function (_) {
                                return s.apply(this, arguments)
                            }), inputFallBackEvent: function (_) {
                                var y = this.inputmask, D = y.opts, R = y.dependencyLib, L, B = this,
                                    q = B.inputmask._valueGet(!0),
                                    $ = (y.isRTL ? v.getBuffer.call(y).slice().reverse() : v.getBuffer.call(y)).join(""),
                                    H = v.caret.call(y, B, void 0, void 0, !0);
                                if ($ !== q) {
                                    if (L = (function (G, w, F) {
                                        for (var X, W, Q, ae = G.substr(0, F.begin).split(""), K = G.substr(F.begin).split(""), le = w.substr(0, F.begin).split(""), Z = w.substr(F.begin).split(""), oe = ae.length >= le.length ? ae.length : le.length, we = K.length >= Z.length ? K.length : Z.length, me = "", ce = [], ne = "~"; ae.length < oe;) ae.push(ne);
                                        for (; le.length < oe;) le.push(ne);
                                        for (; K.length < we;) K.unshift(ne);
                                        for (; Z.length < we;) Z.unshift(ne);
                                        var ge = ae.concat(K), Te = le.concat(Z);
                                        for (W = 0, X = ge.length; W < X; W++) switch (Q = P.getPlaceholder.call(y, v.translatePosition.call(y, W)), me) {
                                            case"insertText":
                                                Te[W - 1] === ge[W] && F.begin == ge.length - 1 && ce.push(ge[W]), W = X;
                                                break;
                                            case"insertReplacementText":
                                            case"deleteContentBackward":
                                                ge[W] === ne ? F.end++ : W = X;
                                                break;
                                            default:
                                                ge[W] !== Te[W] && (ge[W + 1] !== ne && ge[W + 1] !== Q && ge[W + 1] !== void 0 || (Te[W] !== Q || Te[W + 1] !== ne) && Te[W] !== ne ? Te[W + 1] === ne && Te[W] === ge[W + 1] ? (me = "insertText", ce.push(ge[W]), F.begin--, F.end--) : ge[W] !== Q && ge[W] !== ne && (ge[W + 1] === ne || Te[W] !== ge[W] && Te[W + 1] === ge[W + 1]) ? (me = "insertReplacementText", ce.push(ge[W]), F.begin--) : ge[W] === ne ? (me = "deleteContentBackward", (v.isMask.call(y, v.translatePosition.call(y, W), !0) || Te[W] === D.radixPoint) && F.end++) : W = X : (me = "insertText", ce.push(ge[W]), F.begin--, F.end--))
                                        }
                                        return {action: me, data: ce, caret: F}
                                    })(q, $, H), (B.inputmask.shadowRoot || B.ownerDocument).activeElement !== B && B.focus(), (0, C.writeBuffer)(B, v.getBuffer.call(y)), v.caret.call(y, B, H.begin, H.end, !0), !T.mobile && y.skipNextInsert && _.inputType === "insertText" && L.action === "insertText" && y.isComposing) return !1;
                                    switch (_.inputType === "insertCompositionText" && L.action === "insertText" && y.isComposing ? y.skipNextInsert = !0 : y.skipNextInsert = !1, L.action) {
                                        case"insertText":
                                        case"insertReplacementText":
                                            L.data.forEach((function (G, w) {
                                                var F = new R.Event("keypress");
                                                F.key = G, y.ignorable = !1, S.keypressEvent.call(B, F)
                                            })), setTimeout((function () {
                                                y.$el.trigger("keyup")
                                            }), 0);
                                            break;
                                        case"deleteContentBackward":
                                            var z = new R.Event("keydown");
                                            z.key = x.keys.Backspace, S.keyEvent.call(B, z);
                                            break;
                                        default:
                                            (0, C.applyInputValue)(B, q), v.caret.call(y, B, H.begin, H.end, !0)
                                    }
                                    _.preventDefault()
                                }
                            }, setValueEvent: function (_) {
                                var y = this.inputmask, D = y.dependencyLib, R = this,
                                    L = _ && _.detail ? _.detail[0] : arguments[1];
                                L === void 0 && (L = R.inputmask._valueGet(!0)), (0, C.applyInputValue)(R, L, new D.Event("input")), (_.detail && _.detail[1] !== void 0 || arguments[2] !== void 0) && v.caret.call(y, R, _.detail ? _.detail[1] : arguments[2])
                            }, focusEvent: function (_) {
                                var y = this.inputmask, D = y.opts, R = y && y._valueGet();
                                D.showMaskOnFocus && R !== v.getBuffer.call(y).join("") && (0, C.writeBuffer)(this, v.getBuffer.call(y), v.seekNext.call(y, v.getLastValidPosition.call(y))), D.positionCaretOnTab !== !0 || y.mouseEnter !== !1 || k.isComplete.call(y, v.getBuffer.call(y)) && v.getLastValidPosition.call(y) !== -1 || S.clickEvent.apply(this, [_, !0]), y.undoValue = y && y._valueGet(!0)
                            }, invalidEvent: function (_) {
                                this.inputmask.validationEvent = !0
                            }, mouseleaveEvent: function () {
                                var _ = this.inputmask, y = _.opts, D = this;
                                _.mouseEnter = !1, y.clearMaskOnLostFocus && (D.inputmask.shadowRoot || D.ownerDocument).activeElement !== D && (0, C.HandleNativePlaceholder)(D, _.originalPlaceholder)
                            }, clickEvent: function (_, y) {
                                var D = this.inputmask;
                                D.clicked++;
                                var R = this;
                                if ((R.inputmask.shadowRoot || R.ownerDocument).activeElement === R) {
                                    var L = v.determineNewCaretPosition.call(D, v.caret.call(D, R), y);
                                    L !== void 0 && v.caret.call(D, R, L)
                                }
                            }, cutEvent: function (_) {
                                var y = this.inputmask, D = y.maskset, R = this, L = v.caret.call(y, R),
                                    B = y.isRTL ? v.getBuffer.call(y).slice(L.end, L.begin) : v.getBuffer.call(y).slice(L.begin, L.end),
                                    q = y.isRTL ? B.reverse().join("") : B.join("");
                                A.default.navigator && A.default.navigator.clipboard ? A.default.navigator.clipboard.writeText(q) : A.default.clipboardData && A.default.clipboardData.getData && A.default.clipboardData.setData("Text", q), k.handleRemove.call(y, R, x.keys.Delete, L), (0, C.writeBuffer)(R, v.getBuffer.call(y), D.p, _, y.undoValue !== y._valueGet(!0))
                            }, blurEvent: function (_) {
                                var y = this.inputmask, D = y.opts, R = y.dependencyLib;
                                y.clicked = 0;
                                var L = R(this), B = this;
                                if (B.inputmask) {
                                    (0, C.HandleNativePlaceholder)(B, y.originalPlaceholder);
                                    var q = B.inputmask._valueGet(), $ = v.getBuffer.call(y).slice();
                                    q !== "" && (D.clearMaskOnLostFocus && (v.getLastValidPosition.call(y) === -1 && q === v.getBufferTemplate.call(y).join("") ? $ = [] : C.clearOptionalTail.call(y, $)), k.isComplete.call(y, $) === !1 && (setTimeout((function () {
                                        L.trigger("incomplete")
                                    }), 0), D.clearIncomplete && (v.resetMaskSet.call(y, !1), $ = D.clearMaskOnLostFocus ? [] : v.getBufferTemplate.call(y).slice())), (0, C.writeBuffer)(B, $, void 0, _)), q = y._valueGet(!0), y.undoValue !== q && (q != "" || y.undoValue != v.getBufferTemplate.call(y).join("") || y.undoValue == v.getBufferTemplate.call(y).join("") && y.maskset.validPositions.length > 0) && (y.undoValue = q, L.trigger("change"))
                                }
                            }, mouseenterEvent: function () {
                                var _ = this.inputmask, y = _.opts.showMaskOnHover, D = this;
                                if (_.mouseEnter = !0, (D.inputmask.shadowRoot || D.ownerDocument).activeElement !== D) {
                                    var R = (_.isRTL ? v.getBufferTemplate.call(_).slice().reverse() : v.getBufferTemplate.call(_)).join("");
                                    y && (0, C.HandleNativePlaceholder)(D, R)
                                }
                            }, submitEvent: function () {
                                var _ = this.inputmask, y = _.opts;
                                _.undoValue !== _._valueGet(!0) && _.$el.trigger("change"), v.getLastValidPosition.call(_) === -1 && _._valueGet && _._valueGet() === v.getBufferTemplate.call(_).join("") && _._valueSet(""), y.clearIncomplete && k.isComplete.call(_, v.getBuffer.call(_)) === !1 && _._valueSet(""), y.removeMaskOnSubmit && (_._valueSet(_.unmaskedvalue(), !0), setTimeout((function () {
                                    (0, C.writeBuffer)(_.el, v.getBuffer.call(_))
                                }), 0))
                            }, resetEvent: function () {
                                var _ = this.inputmask;
                                _.refreshValue = !0, setTimeout((function () {
                                    (0, C.applyInputValue)(_.el, _._valueGet(!0))
                                }), 0)
                            }
                        }
                    }, 9716: function (u, l, f) {
                        Object.defineProperty(l, "__esModule", {value: !0}), l.EventRuler = void 0;
                        var p, h = f(7760), T = (p = f(2394)) && p.__esModule ? p : {default: p}, A = f(2839),
                            C = f(8711);
                        l.EventRuler = {
                            on: function (x, v, k) {
                                var P = x.inputmask.dependencyLib, E = function (M) {
                                    M.originalEvent && (M = M.originalEvent || M, arguments[0] = M);
                                    var d, O = this, m = O.inputmask, s = m ? m.opts : void 0;
                                    if (m === void 0 && this.nodeName !== "FORM") {
                                        var S = P.data(O, "_inputmask_opts");
                                        P(O).off(), S && new T.default(S).mask(O)
                                    } else {
                                        if (["submit", "reset", "setvalue"].includes(M.type) || this.nodeName === "FORM" || !(O.disabled || O.readOnly && !(M.type === "keydown" && M.ctrlKey && M.key === A.keys.c || s.tabThrough === !1 && M.key === A.keys.Tab))) {
                                            switch (M.type) {
                                                case"input":
                                                    if (m.skipInputEvent === !0) return m.skipInputEvent = !1, M.preventDefault();
                                                    break;
                                                case"click":
                                                case"focus":
                                                    return m.validationEvent ? (m.validationEvent = !1, x.blur(), (0, h.HandleNativePlaceholder)(x, (m.isRTL ? C.getBufferTemplate.call(m).slice().reverse() : C.getBufferTemplate.call(m)).join("")), setTimeout((function () {
                                                        x.focus()
                                                    }), s.validationEventTimeOut), !1) : (d = arguments, void setTimeout((function () {
                                                        x.inputmask && k.apply(O, d)
                                                    }), 0))
                                            }
                                            var _ = k.apply(O, arguments);
                                            return _ === !1 && (M.preventDefault(), M.stopPropagation()), _
                                        }
                                        M.preventDefault()
                                    }
                                };
                                ["submit", "reset"].includes(v) ? (E = E.bind(x), x.form !== null && P(x.form).on(v, E)) : P(x).on(v, E), x.inputmask.events[v] = x.inputmask.events[v] || [], x.inputmask.events[v].push(E)
                            }, off: function (x, v) {
                                if (x.inputmask && x.inputmask.events) {
                                    var k = x.inputmask.dependencyLib, P = x.inputmask.events;
                                    for (var E in v && ((P = [])[v] = x.inputmask.events[v]), P) {
                                        for (var M = P[E]; M.length > 0;) {
                                            var d = M.pop();
                                            ["submit", "reset"].includes(E) ? x.form !== null && k(x.form).off(E, d) : k(x).off(E, d)
                                        }
                                        delete x.inputmask.events[E]
                                    }
                                }
                            }
                        }
                    }, 219: function (u, l, f) {
                        var p = E(f(7184)), h = E(f(2394)), T = f(2839), A = f(8711), C = f(4713);

                        function x(w, F) {
                            return (function (X) {
                                if (Array.isArray(X)) return X
                            })(w) || (function (X, W) {
                                var Q = X == null ? null : typeof Symbol < "u" && X[Symbol.iterator] || X["@@iterator"];
                                if (Q != null) {
                                    var ae, K, le, Z, oe = [], we = !0, me = !1;
                                    try {
                                        if (le = (Q = Q.call(X)).next, W !== 0) for (; !(we = (ae = le.call(Q)).done) && (oe.push(ae.value), oe.length !== W); we = !0) ;
                                    } catch (ce) {
                                        me = !0, K = ce
                                    } finally {
                                        try {
                                            if (!we && Q.return != null && (Z = Q.return(), Object(Z) !== Z)) return
                                        } finally {
                                            if (me) throw K
                                        }
                                    }
                                    return oe
                                }
                            })(w, F) || (function (X, W) {
                                if (X) {
                                    if (typeof X == "string") return v(X, W);
                                    var Q = Object.prototype.toString.call(X).slice(8, -1);
                                    if (Q === "Object" && X.constructor && (Q = X.constructor.name), Q === "Map" || Q === "Set") return Array.from(X);
                                    if (Q === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Q)) return v(X, W)
                                }
                            })(w, F) || (function () {
                                throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
                            })()
                        }

                        function v(w, F) {
                            (F == null || F > w.length) && (F = w.length);
                            for (var X = 0, W = new Array(F); X < F; X++) W[X] = w[X];
                            return W
                        }

                        function k(w) {
                            return k = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (F) {
                                return typeof F
                            } : function (F) {
                                return F && typeof Symbol == "function" && F.constructor === Symbol && F !== Symbol.prototype ? "symbol" : typeof F
                            }, k(w)
                        }

                        function P(w, F) {
                            for (var X = 0; X < F.length; X++) {
                                var W = F[X];
                                W.enumerable = W.enumerable || !1, W.configurable = !0, "value" in W && (W.writable = !0), Object.defineProperty(w, (Q = W.key, ae = void 0, ae = (function (K, le) {
                                    if (k(K) !== "object" || K === null) return K;
                                    var Z = K[Symbol.toPrimitive];
                                    if (Z !== void 0) {
                                        var oe = Z.call(K, le);
                                        if (k(oe) !== "object") return oe;
                                        throw new TypeError("@@toPrimitive must return a primitive value.")
                                    }
                                    return (le === "string" ? String : Number)(K)
                                })(Q, "string"), k(ae) === "symbol" ? ae : String(ae)), W)
                            }
                            var Q, ae
                        }

                        function E(w) {
                            return w && w.__esModule ? w : {default: w}
                        }

                        f(1313);
                        var M = h.default.dependencyLib, d = (function () {
                            function w(W, Q, ae, K) {
                                (function (le, Z) {
                                    if (!(le instanceof Z)) throw new TypeError("Cannot call a class as a function")
                                })(this, w), this.mask = W, this.format = Q, this.opts = ae, this.inputmask = K, this._date = new Date(1, 0, 1), this.initDateObject(W, this.opts, this.inputmask)
                            }

                            var F, X;
                            return F = w, (X = [{
                                key: "date", get: function () {
                                    return this._date === void 0 && (this._date = new Date(1, 0, 1), this.initDateObject(void 0, this.opts, this.inputmask)), this._date
                                }
                            }, {
                                key: "initDateObject", value: function (W, Q, ae) {
                                    var K;
                                    for (L(Q).lastIndex = 0; K = L(Q).exec(this.format);) {
                                        var le = /\d+$/.exec(K[0]), Z = le ? K[0][0] + "x" : K[0], oe = void 0;
                                        if (W !== void 0) {
                                            if (le) {
                                                var we = L(Q).lastIndex, me = G.call(ae, K.index, Q, ae && ae.maskset);
                                                L(Q).lastIndex = we, oe = W.slice(0, W.indexOf(me.nextMatch[0]))
                                            } else {
                                                for (var ce = K[0][0], ne = K.index; ae && (Q.placeholder[C.getTest.call(ae, ne).match.placeholder] || C.getTest.call(ae, ne).match.placeholder) === ce;) ne++;
                                                var ge = ne - K.index;
                                                oe = W.slice(0, ge || S[Z] && S[Z][4] || Z.length)
                                            }
                                            W = W.slice(oe.length)
                                        }
                                        Object.prototype.hasOwnProperty.call(S, Z) && this.setValue(this, oe, Z, S[Z][2], S[Z][1])
                                    }
                                }
                            }, {
                                key: "setValue", value: function (W, Q, ae, K, le) {
                                    if (Q !== void 0) switch (K) {
                                        case"ampm":
                                            W[K] = Q, W["raw" + K] = Q.replace(/\s/g, "_");
                                            break;
                                        case"month":
                                            if (ae === "mmm" || ae === "mmmm") {
                                                W[K] = $(ae === "mmm" ? m.monthNames.slice(0, 12).findIndex((function (oe) {
                                                    return Q.toLowerCase() === oe.toLowerCase()
                                                })) + 1 : m.monthNames.slice(12, 24).findIndex((function (oe) {
                                                    return Q.toLowerCase() === oe.toLowerCase()
                                                })) + 1, 2), W[K] = W[K] === "00" ? "" : W[K].toString(), W["raw" + K] = W[K];
                                                break
                                            }
                                        default:
                                            W[K] = Q.replace(/[^0-9]/g, "0"), W["raw" + K] = Q.replace(/\s/g, "_")
                                    }
                                    if (le !== void 0) {
                                        var Z = W[K];
                                        (K === "day" && parseInt(Z) === 29 || K === "month" && parseInt(Z) === 2) && (parseInt(W.day) !== 29 || parseInt(W.month) !== 2 || W.year !== "" && W.year !== void 0 || W._date.setFullYear(2012, 1, 29)), K === "day" && (s = !0, parseInt(Z) === 0 && (Z = 1)), K === "month" && (s = !0), K === "year" && (s = !0, Z.length < S[ae][4] && (Z = $(Z, S[ae][4], !0))), (Z !== "" && !isNaN(Z) || K === "ampm") && le.call(W._date, Z)
                                    }
                                }
                            }, {
                                key: "reset", value: function () {
                                    this._date = new Date(1, 0, 1)
                                }
                            }, {
                                key: "reInit", value: function () {
                                    this._date = void 0, this.date
                                }
                            }]) && P(F.prototype, X), Object.defineProperty(F, "prototype", {writable: !1}), w
                        })(), O = new Date().getFullYear(), m = h.default.prototype.i18n, s = !1, S = {
                            d: ["[1-9]|[12][0-9]|3[01]", Date.prototype.setDate, "day", Date.prototype.getDate],
                            dd: ["0[1-9]|[12][0-9]|3[01]", Date.prototype.setDate, "day", function () {
                                return $(Date.prototype.getDate.call(this), 2)
                            }],
                            ddd: [""],
                            dddd: [""],
                            m: ["[1-9]|1[012]", function (w) {
                                var F = w ? parseInt(w) : 0;
                                return F > 0 && F--, Date.prototype.setMonth.call(this, F)
                            }, "month", function () {
                                return Date.prototype.getMonth.call(this) + 1
                            }],
                            mm: ["0[1-9]|1[012]", function (w) {
                                var F = w ? parseInt(w) : 0;
                                return F > 0 && F--, Date.prototype.setMonth.call(this, F)
                            }, "month", function () {
                                return $(Date.prototype.getMonth.call(this) + 1, 2)
                            }],
                            mmm: [m.monthNames.slice(0, 12).join("|"), function (w) {
                                var F = m.monthNames.slice(0, 12).findIndex((function (X) {
                                    return w.toLowerCase() === X.toLowerCase()
                                }));
                                return F !== -1 && Date.prototype.setMonth.call(this, F)
                            }, "month", function () {
                                return m.monthNames.slice(0, 12)[Date.prototype.getMonth.call(this)]
                            }],
                            mmmm: [m.monthNames.slice(12, 24).join("|"), function (w) {
                                var F = m.monthNames.slice(12, 24).findIndex((function (X) {
                                    return w.toLowerCase() === X.toLowerCase()
                                }));
                                return F !== -1 && Date.prototype.setMonth.call(this, F)
                            }, "month", function () {
                                return m.monthNames.slice(12, 24)[Date.prototype.getMonth.call(this)]
                            }],
                            yy: ["[0-9]{2}", function (w) {
                                var F = new Date().getFullYear().toString().slice(0, 2);
                                Date.prototype.setFullYear.call(this, "".concat(F).concat(w))
                            }, "year", function () {
                                return $(Date.prototype.getFullYear.call(this), 2)
                            }, 2],
                            yyyy: ["[0-9]{4}", Date.prototype.setFullYear, "year", function () {
                                return $(Date.prototype.getFullYear.call(this), 4)
                            }, 4],
                            h: ["[1-9]|1[0-2]", Date.prototype.setHours, "hours", Date.prototype.getHours],
                            hh: ["0[1-9]|1[0-2]", Date.prototype.setHours, "hours", function () {
                                return $(Date.prototype.getHours.call(this), 2)
                            }],
                            hx: [function (w) {
                                return "[0-9]{".concat(w, "}")
                            }, Date.prototype.setHours, "hours", function (w) {
                                return Date.prototype.getHours
                            }],
                            H: ["1?[0-9]|2[0-3]", Date.prototype.setHours, "hours", Date.prototype.getHours],
                            HH: ["0[0-9]|1[0-9]|2[0-3]", Date.prototype.setHours, "hours", function () {
                                return $(Date.prototype.getHours.call(this), 2)
                            }],
                            Hx: [function (w) {
                                return "[0-9]{".concat(w, "}")
                            }, Date.prototype.setHours, "hours", function (w) {
                                return function () {
                                    return $(Date.prototype.getHours.call(this), w)
                                }
                            }],
                            M: ["[1-5]?[0-9]", Date.prototype.setMinutes, "minutes", Date.prototype.getMinutes],
                            MM: ["0[0-9]|1[0-9]|2[0-9]|3[0-9]|4[0-9]|5[0-9]", Date.prototype.setMinutes, "minutes", function () {
                                return $(Date.prototype.getMinutes.call(this), 2)
                            }],
                            s: ["[1-5]?[0-9]", Date.prototype.setSeconds, "seconds", Date.prototype.getSeconds],
                            ss: ["0[0-9]|1[0-9]|2[0-9]|3[0-9]|4[0-9]|5[0-9]", Date.prototype.setSeconds, "seconds", function () {
                                return $(Date.prototype.getSeconds.call(this), 2)
                            }],
                            l: ["[0-9]{3}", Date.prototype.setMilliseconds, "milliseconds", function () {
                                return $(Date.prototype.getMilliseconds.call(this), 3)
                            }, 3],
                            L: ["[0-9]{2}", Date.prototype.setMilliseconds, "milliseconds", function () {
                                return $(Date.prototype.getMilliseconds.call(this), 2)
                            }, 2],
                            t: ["[ap]", y, "ampm", D, 1],
                            tt: ["[ap]m", y, "ampm", D, 2],
                            T: ["[AP]", y, "ampm", D, 1],
                            TT: ["[AP]M", y, "ampm", D, 2],
                            Z: [".*", void 0, "Z", function () {
                                var w = this.toString().match(/\((.+)\)/)[1];
                                return w.includes(" ") && (w = (w = w.replace("-", " ").toUpperCase()).split(" ").map((function (F) {
                                    return x(F, 1)[0]
                                })).join("")), w
                            }],
                            o: [""],
                            S: [""]
                        }, _ = {
                            isoDate: "yyyy-mm-dd",
                            isoTime: "HH:MM:ss",
                            isoDateTime: "yyyy-mm-dd'T'HH:MM:ss",
                            isoUtcDateTime: "UTC:yyyy-mm-dd'T'HH:MM:ss'Z'"
                        };

                        function y(w) {
                            var F = this.getHours();
                            w.toLowerCase().includes("p") ? this.setHours(F + 12) : w.toLowerCase().includes("a") && F >= 12 && this.setHours(F - 12)
                        }

                        function D() {
                            var w = this.getHours();
                            return (w = w || 12) >= 12 ? "PM" : "AM"
                        }

                        function R(w) {
                            var F = /\d+$/.exec(w[0]);
                            if (F && F[0] !== void 0) {
                                var X = S[w[0][0] + "x"].slice("");
                                return X[0] = X[0](F[0]), X[3] = X[3](F[0]), X
                            }
                            if (S[w[0]]) return S[w[0]]
                        }

                        function L(w) {
                            if (!w.tokenizer) {
                                var F = [], X = [];
                                for (var W in S) if (/\.*x$/.test(W)) {
                                    var Q = W[0] + "\\d+";
                                    X.indexOf(Q) === -1 && X.push(Q)
                                } else F.indexOf(W[0]) === -1 && F.push(W[0]);
                                w.tokenizer = "(" + (X.length > 0 ? X.join("|") + "|" : "") + F.join("+|") + ")+?|.", w.tokenizer = new RegExp(w.tokenizer, "g")
                            }
                            return w.tokenizer
                        }

                        function B(w, F, X) {
                            if (!s) return !0;
                            if (w.rawday === void 0 || !isFinite(w.rawday) && new Date(w.date.getFullYear(), isFinite(w.rawmonth) ? w.month : w.date.getMonth() + 1, 0).getDate() >= w.day || w.day == "29" && (!isFinite(w.rawyear) || w.rawyear === void 0 || w.rawyear === "") || new Date(w.date.getFullYear(), isFinite(w.rawmonth) ? w.month : w.date.getMonth() + 1, 0).getDate() >= w.day) return F;
                            if (w.day == "29") {
                                var W = G.call(this, F.pos, X, this.maskset);
                                if (W.targetMatch && W.targetMatch[0] === "yyyy" && F.pos - W.targetMatchIndex == 2) return F.remove = F.pos + 1, F
                            } else if (w.date.getMonth() == 2 && w.day == "30" && F.c !== void 0) return w.day = "03", w.date.setDate(3), w.date.setMonth(1), F.insert = [{
                                pos: F.pos,
                                c: "0"
                            }, {pos: F.pos + 1, c: F.c}], F.caret = A.seekNext.call(this, F.pos + 1), F;
                            return !1
                        }

                        function q(w, F, X, W) {
                            var Q, ae, K = "", le = 0, Z = {};
                            for (L(X).lastIndex = 0; Q = L(X).exec(w);) {
                                if (F === void 0) if (ae = R(Q)) K += "(" + ae[0] + ")", X.placeholder && X.placeholder !== "" ? (Z[le] = X.placeholder[Q.index % X.placeholder.length], Z[X.placeholder[Q.index % X.placeholder.length]] = Q[0].charAt(0)) : Z[le] = Q[0].charAt(0); else switch (Q[0]) {
                                    case"[":
                                        K += "(";
                                        break;
                                    case"]":
                                        K += ")?";
                                        break;
                                    default:
                                        K += (0, p.default)(Q[0]), Z[le] = Q[0].charAt(0)
                                } else (ae = R(Q)) ? W !== !0 && ae[3] ? K += ae[3].call(F.date) : ae[2] ? K += F["raw" + ae[2]] : K += Q[0] : K += Q[0];
                                le++
                            }
                            return F === void 0 && (X.placeholder = Z), K
                        }

                        function $(w, F, X) {
                            for (w = String(w), F = F || 2; w.length < F;) w = X ? w + "0" : "0" + w;
                            return w
                        }

                        function H(w, F, X) {
                            return typeof w == "string" ? new d(w, F, X, this) : w && k(w) === "object" && Object.prototype.hasOwnProperty.call(w, "date") ? w : void 0
                        }

                        function z(w, F) {
                            return q(F.inputFormat, {date: w}, F)
                        }

                        function G(w, F, X) {
                            var W, Q, ae = this,
                                K = X && X.tests[w] ? F.placeholder[X.tests[w][0].match.placeholder] || X.tests[w][0].match.placeholder : "",
                                le = 0, Z = 0;
                            for (L(F).lastIndex = 0; Q = L(F).exec(F.inputFormat);) {
                                var oe = /\d+$/.exec(Q[0]);
                                if (oe) Z = parseInt(oe[0]); else {
                                    for (var we = Q[0][0], me = le; ae && (F.placeholder[C.getTest.call(ae, me).match.placeholder] || C.getTest.call(ae, me).match.placeholder) === we;) me++;
                                    (Z = me - le) === 0 && (Z = Q[0].length)
                                }
                                if (le += Z, Q[0].indexOf(K) != -1 || le >= w + 1) {
                                    W = Q, Q = L(F).exec(F.inputFormat);
                                    break
                                }
                            }
                            return {targetMatchIndex: le - Z, nextMatch: Q, targetMatch: W}
                        }

                        h.default.extendAliases({
                            datetime: {
                                mask: function (w) {
                                    return w.numericInput = !1, S.S = m.ordinalSuffix.join("|"), w.inputFormat = _[w.inputFormat] || w.inputFormat, w.displayFormat = _[w.displayFormat] || w.displayFormat || w.inputFormat, w.outputFormat = _[w.outputFormat] || w.outputFormat || w.inputFormat, w.regex = q(w.inputFormat, void 0, w), w.min = H(w.min, w.inputFormat, w), w.max = H(w.max, w.inputFormat, w), null
                                },
                                placeholder: "",
                                inputFormat: "isoDateTime",
                                displayFormat: null,
                                outputFormat: null,
                                min: null,
                                max: null,
                                skipOptionalPartCharacter: "",
                                preValidation: function (w, F, X, W, Q, ae, K, le) {
                                    if (le) return !0;
                                    if (isNaN(X) && w[F] !== X) {
                                        var Z = G.call(this, F, Q, ae);
                                        if (Z.nextMatch && Z.nextMatch[0] === X && Z.targetMatch[0].length > 1) {
                                            var oe = R(Z.targetMatch)[0];
                                            if (new RegExp(oe).test("0" + w[F - 1])) return w[F] = w[F - 1], w[F - 1] = "0", {
                                                fuzzy: !0,
                                                buffer: w,
                                                refreshFromBuffer: {start: F - 1, end: F + 1},
                                                pos: F + 1
                                            }
                                        }
                                    }
                                    return !0
                                },
                                postValidation: function (w, F, X, W, Q, ae, K, le) {
                                    var Z, oe, we = this;
                                    if (K) return !0;
                                    if (W === !1 && (((Z = G.call(we, F + 1, Q, ae)).targetMatch && Z.targetMatchIndex === F && Z.targetMatch[0].length > 1 && S[Z.targetMatch[0]] !== void 0 || (Z = G.call(we, F + 2, Q, ae)).targetMatch && Z.targetMatchIndex === F + 1 && Z.targetMatch[0].length > 1 && S[Z.targetMatch[0]] !== void 0) && (oe = R(Z.targetMatch)[0]), oe !== void 0 && (ae.validPositions[F + 1] !== void 0 && new RegExp(oe).test(X + "0") ? (w[F] = X, w[F + 1] = "0", W = {
                                        pos: F + 2,
                                        caret: F
                                    }) : new RegExp(oe).test("0" + X) && (w[F] = "0", w[F + 1] = X, W = {pos: F + 2})), W === !1)) return W;
                                    if (W.fuzzy && (w = W.buffer, F = W.pos), (Z = G.call(we, F, Q, ae)).targetMatch && Z.targetMatch[0] && S[Z.targetMatch[0]] !== void 0) {
                                        var me = R(Z.targetMatch);
                                        oe = me[0];
                                        var ce = w.slice(Z.targetMatchIndex, Z.targetMatchIndex + Z.targetMatch[0].length);
                                        if (new RegExp(oe).test(ce.join("")) === !1 && Z.targetMatch[0].length === 2 && ae.validPositions[Z.targetMatchIndex] && ae.validPositions[Z.targetMatchIndex + 1] && (ae.validPositions[Z.targetMatchIndex + 1].input = "0"), me[2] == "year") for (var ne = C.getMaskTemplate.call(we, !1, 1, void 0, !0), ge = F + 1; ge < w.length; ge++) w[ge] = ne[ge], ae.validPositions.splice(F + 1, 1)
                                    }
                                    var Te = W, Ce = H.call(we, w.join(""), Q.inputFormat, Q);
                                    return Te && !isNaN(Ce.date.getTime()) && (Q.prefillYear && (Te = (function (te, $e, rt) {
                                        if (te.year !== te.rawyear) {
                                            var ut = O.toString(), ye = te.rawyear.replace(/[^0-9]/g, ""),
                                                ie = ut.slice(0, ye.length), fe = ut.slice(ye.length);
                                            if (ye.length === 2 && ye === ie) {
                                                var xe = new Date(O, te.month - 1, te.day);
                                                te.day == xe.getDate() && (!rt.max || rt.max.date.getTime() >= xe.getTime()) && (te.date.setFullYear(O), te.year = ut, $e.insert = [{
                                                    pos: $e.pos + 1,
                                                    c: fe[0]
                                                }, {pos: $e.pos + 2, c: fe[1]}])
                                            }
                                        }
                                        return $e
                                    })(Ce, Te, Q)), Te = (function (te, $e, rt, ut, ye) {
                                        if (!$e) return $e;
                                        if ($e && rt.min && !isNaN(rt.min.date.getTime())) {
                                            var ie;
                                            for (te.reset(), L(rt).lastIndex = 0; ie = L(rt).exec(rt.inputFormat);) {
                                                var fe;
                                                if ((fe = R(ie)) && fe[3]) {
                                                    for (var xe = fe[1], re = te[fe[2]], Ee = rt.min[fe[2]], Me = rt.max ? rt.max[fe[2]] : Ee + 1, Le = [], Fe = !1, Qe = 0; Qe < Ee.length; Qe++) ut.validPositions[Qe + ie.index] !== void 0 || Fe ? (Le[Qe] = re[Qe], Fe = Fe || re[Qe] > Ee[Qe]) : (Qe + ie.index == 0 && re[Qe] < Ee[Qe] ? (Le[Qe] = re[Qe], Fe = !0) : Le[Qe] = Ee[Qe], fe[2] === "year" && re.length - 1 == Qe && Ee != Me && (Le = (parseInt(Le.join("")) + 1).toString().split("")), fe[2] === "ampm" && Ee != Me && rt.min.date.getTime() > te.date.getTime() && (Le[Qe] = Me[Qe]));
                                                    xe.call(te._date, Le.join(""))
                                                }
                                            }
                                            $e = rt.min.date.getTime() <= te.date.getTime(), te.reInit()
                                        }
                                        return $e && rt.max && (isNaN(rt.max.date.getTime()) || ($e = rt.max.date.getTime() >= te.date.getTime())), $e
                                    })(Ce, Te = B.call(we, Ce, Te, Q), Q, ae)), F !== void 0 && Te && W.pos !== F ? {
                                        buffer: q(Q.inputFormat, Ce, Q).split(""),
                                        refreshFromBuffer: {start: F, end: W.pos},
                                        pos: W.caret || W.pos
                                    } : Te
                                },
                                onKeyDown: function (w, F, X, W) {
                                    w.ctrlKey && w.key === T.keys.ArrowRight && (this.inputmask._valueSet(z(new Date, W)), M(this).trigger("setvalue"))
                                },
                                onUnMask: function (w, F, X) {
                                    return F && q(X.outputFormat, H.call(this, w, X.inputFormat, X), X, !0)
                                },
                                casing: function (w, F, X, W) {
                                    if (F.nativeDef.indexOf("[ap]") == 0) return w.toLowerCase();
                                    if (F.nativeDef.indexOf("[AP]") == 0) return w.toUpperCase();
                                    var Q = C.getTest.call(this, [X - 1]);
                                    return Q.match.def.indexOf("[AP]") == 0 || X === 0 || Q && Q.input === String.fromCharCode(T.keyCode.Space) || Q && Q.match.def === String.fromCharCode(T.keyCode.Space) ? w.toUpperCase() : w.toLowerCase()
                                },
                                onBeforeMask: function (w, F) {
                                    return Object.prototype.toString.call(w) === "[object Date]" && (w = z(w, F)), w
                                },
                                insertMode: !1,
                                insertModeVisual: !1,
                                shiftPositions: !1,
                                keepStatic: !1,
                                inputmode: "numeric",
                                prefillYear: !0
                            }
                        })
                    }, 1313: function (u, l, f) {
                        var p, h = (p = f(2394)) && p.__esModule ? p : {default: p};
                        h.default.dependencyLib.extend(!0, h.default.prototype.i18n, {
                            dayNames: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                            monthNames: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
                            ordinalSuffix: ["st", "nd", "rd", "th"]
                        })
                    }, 3851: function (u, l, f) {
                        var p, h = (p = f(2394)) && p.__esModule ? p : {default: p}, T = f(8711), A = f(4713);

                        function C(P) {
                            return (function (E) {
                                if (Array.isArray(E)) return x(E)
                            })(P) || (function (E) {
                                if (typeof Symbol < "u" && E[Symbol.iterator] != null || E["@@iterator"] != null) return Array.from(E)
                            })(P) || (function (E, M) {
                                if (E) {
                                    if (typeof E == "string") return x(E, M);
                                    var d = Object.prototype.toString.call(E).slice(8, -1);
                                    if (d === "Object" && E.constructor && (d = E.constructor.name), d === "Map" || d === "Set") return Array.from(E);
                                    if (d === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(d)) return x(E, M)
                                }
                            })(P) || (function () {
                                throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
                            })()
                        }

                        function x(P, E) {
                            (E == null || E > P.length) && (E = P.length);
                            for (var M = 0, d = new Array(E); M < E; M++) d[M] = P[M];
                            return d
                        }

                        h.default.extendDefinitions({
                            A: {validator: "[A-Za-zА-яЁёÀ-ÿµ]", casing: "upper"},
                            "&": {validator: "[0-9A-Za-zА-яЁёÀ-ÿµ]", casing: "upper"},
                            "#": {validator: "[0-9A-Fa-f]", casing: "upper"}
                        });
                        var v = /25[0-5]|2[0-4][0-9]|[01][0-9][0-9]/;

                        function k(P, E, M, d, O) {
                            if (M - 1 > -1 && E.buffer[M - 1] !== "." ? (P = E.buffer[M - 1] + P, P = M - 2 > -1 && E.buffer[M - 2] !== "." ? E.buffer[M - 2] + P : "0" + P) : P = "00" + P, O.greedy && parseInt(P) > 255 && v.test("00" + P.charAt(2))) {
                                var m = [].concat(C(E.buffer.slice(0, M)), [".", P.charAt(2)]);
                                if (m.join("").match(/\./g).length < 4) return {
                                    refreshFromBuffer: !0,
                                    buffer: m,
                                    caret: M + 2
                                }
                            }
                            return v.test(P)
                        }

                        h.default.extendAliases({
                            cssunit: {regex: "[+-]?[0-9]+\\.?([0-9]+)?(px|em|rem|ex|%|in|cm|mm|pt|pc)"},
                            url: {regex: "(https?|ftp)://.*", autoUnmask: !1, keepStatic: !1, tabThrough: !0},
                            ip: {
                                mask: "i{1,3}.j{1,3}.k{1,3}.l{1,3}",
                                definitions: {
                                    i: {validator: k},
                                    j: {validator: k},
                                    k: {validator: k},
                                    l: {validator: k}
                                },
                                onUnMask: function (P, E, M) {
                                    return P
                                },
                                inputmode: "decimal",
                                substitutes: {",": "."}
                            },
                            email: {
                                mask: function (P) {
                                    var E = P.separator, M = P.quantifier,
                                        d = "*{1,64}[.*{1,64}][.*{1,64}][.*{1,63}]@-{1,63}.-{1,63}[.-{1,63}][.-{1,63}]",
                                        O = d;
                                    if (E) for (var m = 0; m < M; m++) O += "[".concat(E).concat(d, "]");
                                    return O
                                },
                                greedy: !1,
                                casing: "lower",
                                separator: null,
                                quantifier: 5,
                                skipOptionalPartCharacter: "",
                                onBeforePaste: function (P, E) {
                                    return (P = P.toLowerCase()).replace("mailto:", "")
                                },
                                definitions: {
                                    "*": {validator: "[0-9１-９A-Za-zА-яЁёÀ-ÿµ!#$%&'*+/=?^_`{|}~-]"},
                                    "-": {validator: "[0-9A-Za-z-]"}
                                },
                                onUnMask: function (P, E, M) {
                                    return P
                                },
                                inputmode: "email"
                            },
                            mac: {mask: "##:##:##:##:##:##"},
                            vin: {
                                mask: "V{13}9{4}",
                                definitions: {V: {validator: "[A-HJ-NPR-Za-hj-npr-z\\d]", casing: "upper"}},
                                clearIncomplete: !0,
                                autoUnmask: !0
                            },
                            ssn: {
                                mask: "999-99-9999", postValidation: function (P, E, M, d, O, m, s) {
                                    var S = A.getMaskTemplate.call(this, !0, T.getLastValidPosition.call(this), !0, !0);
                                    return /^(?!219-09-9999|078-05-1120)(?!666|000|9.{2}).{3}-(?!00).{2}-(?!0{4}).{4}$/.test(S.join(""))
                                }
                            }
                        })
                    }, 207: function (u, l, f) {
                        var p = C(f(7184)), h = C(f(2394)), T = f(2839), A = f(8711);

                        function C(d) {
                            return d && d.__esModule ? d : {default: d}
                        }

                        var x = h.default.dependencyLib;

                        function v(d, O) {
                            for (var m = "", s = 0; s < d.length; s++) h.default.prototype.definitions[d.charAt(s)] || O.definitions[d.charAt(s)] || O.optionalmarker[0] === d.charAt(s) || O.optionalmarker[1] === d.charAt(s) || O.quantifiermarker[0] === d.charAt(s) || O.quantifiermarker[1] === d.charAt(s) || O.groupmarker[0] === d.charAt(s) || O.groupmarker[1] === d.charAt(s) || O.alternatormarker === d.charAt(s) ? m += "\\" + d.charAt(s) : m += d.charAt(s);
                            return m
                        }

                        function k(d, O, m, s) {
                            if (d.length > 0 && O > 0 && (!m.digitsOptional || s)) {
                                var S = d.indexOf(m.radixPoint), _ = !1;
                                m.negationSymbol.back === d[d.length - 1] && (_ = !0, d.length--), S === -1 && (d.push(m.radixPoint), S = d.length - 1);
                                for (var y = 1; y <= O; y++) isFinite(d[S + y]) || (d[S + y] = "0")
                            }
                            return _ && d.push(m.negationSymbol.back), d
                        }

                        function P(d, O) {
                            var m = 0;
                            for (var s in d === "+" && (m = A.seekNext.call(this, O.validPositions.length - 1)), O.tests) if ((s = parseInt(s)) >= m) {
                                for (var S = 0, _ = O.tests[s].length; S < _; S++) if ((O.validPositions[s] === void 0 || d === "-") && O.tests[s][S].match.def === d) return s + (O.validPositions[s] !== void 0 && d !== "-" ? 1 : 0)
                            }
                            return m
                        }

                        function E(d, O) {
                            for (var m = -1, s = 0, S = O.validPositions.length; s < S; s++) {
                                var _ = O.validPositions[s];
                                if (_ && _.match.def === d) {
                                    m = s;
                                    break
                                }
                            }
                            return m
                        }

                        function M(d, O, m, s, S) {
                            var _ = O.buffer ? O.buffer.indexOf(S.radixPoint) : -1,
                                y = (_ !== -1 || s && S.jitMasking) && new RegExp(S.definitions[9].validator).test(d);
                            return !s && S._radixDance && _ !== -1 && y && O.validPositions[_] == null ? {
                                insert: {
                                    pos: _ === m ? _ + 1 : _,
                                    c: S.radixPoint
                                }, pos: m
                            } : y
                        }

                        h.default.extendAliases({
                            numeric: {
                                mask: function (d) {
                                    d.repeat = 0, d.groupSeparator === d.radixPoint && d.digits && d.digits !== "0" && (d.radixPoint === "." ? d.groupSeparator = "," : d.radixPoint === "," ? d.groupSeparator = "." : d.groupSeparator = ""), d.groupSeparator === " " && (d.skipOptionalPartCharacter = void 0), d.placeholder.length > 1 && (d.placeholder = d.placeholder.charAt(0)), d.positionCaretOnClick === "radixFocus" && d.placeholder === "" && (d.positionCaretOnClick = "lvp");
                                    var O = "0", m = d.radixPoint;
                                    d.numericInput === !0 && d.__financeInput === void 0 ? (O = "1", d.positionCaretOnClick = d.positionCaretOnClick === "radixFocus" ? "lvp" : d.positionCaretOnClick, d.digitsOptional = !1, isNaN(d.digits) && (d.digits = 2), d._radixDance = !1, m = d.radixPoint === "," ? "?" : "!", d.radixPoint !== "" && d.definitions[m] === void 0 && (d.definitions[m] = {}, d.definitions[m].validator = "[" + d.radixPoint + "]", d.definitions[m].placeholder = d.radixPoint, d.definitions[m].static = !0, d.definitions[m].generated = !0)) : (d.__financeInput = !1, d.numericInput = !0);
                                    var s, S = "[+]";
                                    if (S += v(d.prefix, d), d.groupSeparator !== "" ? (d.definitions[d.groupSeparator] === void 0 && (d.definitions[d.groupSeparator] = {}, d.definitions[d.groupSeparator].validator = "[" + d.groupSeparator + "]", d.definitions[d.groupSeparator].placeholder = d.groupSeparator, d.definitions[d.groupSeparator].static = !0, d.definitions[d.groupSeparator].generated = !0), S += d._mask(d)) : S += "9{+}", d.digits !== void 0 && d.digits !== 0) {
                                        var _ = d.digits.toString().split(",");
                                        isFinite(_[0]) && _[1] && isFinite(_[1]) ? S += m + O + "{" + d.digits + "}" : (isNaN(d.digits) || parseInt(d.digits) > 0) && (d.digitsOptional || d.jitMasking ? (s = S + m + O + "{0," + d.digits + "}", d.keepStatic = !0) : S += m + O + "{" + d.digits + "}")
                                    } else d.inputmode = "numeric";
                                    return S += v(d.suffix, d), S += "[-]", s && (S = [s + v(d.suffix, d) + "[-]", S]), d.greedy = !1, (function (y) {
                                        y.parseMinMaxOptions === void 0 && (y.min !== null && (y.min = y.min.toString().replace(new RegExp((0, p.default)(y.groupSeparator), "g"), ""), y.radixPoint === "," && (y.min = y.min.replace(y.radixPoint, ".")), y.min = isFinite(y.min) ? parseFloat(y.min) : NaN, isNaN(y.min) && (y.min = Number.MIN_VALUE)), y.max !== null && (y.max = y.max.toString().replace(new RegExp((0, p.default)(y.groupSeparator), "g"), ""), y.radixPoint === "," && (y.max = y.max.replace(y.radixPoint, ".")), y.max = isFinite(y.max) ? parseFloat(y.max) : NaN, isNaN(y.max) && (y.max = Number.MAX_VALUE)), y.parseMinMaxOptions = "done")
                                    })(d), d.radixPoint !== "" && d.substituteRadixPoint && (d.substitutes[d.radixPoint == "." ? "," : "."] = d.radixPoint), S
                                },
                                _mask: function (d) {
                                    return "(" + d.groupSeparator + "999){+|1}"
                                },
                                digits: "*",
                                digitsOptional: !0,
                                enforceDigitsOnBlur: !1,
                                radixPoint: ".",
                                positionCaretOnClick: "radixFocus",
                                _radixDance: !0,
                                groupSeparator: "",
                                allowMinus: !0,
                                negationSymbol: {front: "-", back: ""},
                                prefix: "",
                                suffix: "",
                                min: null,
                                max: null,
                                SetMaxOnOverflow: !1,
                                step: 1,
                                inputType: "text",
                                unmaskAsNumber: !1,
                                roundingFN: Math.round,
                                inputmode: "decimal",
                                shortcuts: {k: "1000", m: "1000000"},
                                placeholder: "0",
                                greedy: !1,
                                rightAlign: !0,
                                insertMode: !0,
                                autoUnmask: !1,
                                skipOptionalPartCharacter: "",
                                usePrototypeDefinitions: !1,
                                stripLeadingZeroes: !0,
                                substituteRadixPoint: !0,
                                definitions: {
                                    0: {validator: M},
                                    1: {validator: M, definitionSymbol: "9"},
                                    9: {validator: "[0-9０-９٠-٩۰-۹]", definitionSymbol: "*"},
                                    "+": {
                                        validator: function (d, O, m, s, S) {
                                            return S.allowMinus && (d === "-" || d === S.negationSymbol.front)
                                        }
                                    },
                                    "-": {
                                        validator: function (d, O, m, s, S) {
                                            return S.allowMinus && d === S.negationSymbol.back
                                        }
                                    }
                                },
                                preValidation: function (d, O, m, s, S, _, y, D) {
                                    var R = this;
                                    if (S.__financeInput !== !1 && m === S.radixPoint) return !1;
                                    var L = d.indexOf(S.radixPoint), B = O;
                                    if (O = (function (G, w, F, X, W) {
                                        return W._radixDance && W.numericInput && w !== W.negationSymbol.back && G <= F && (F > 0 || w == W.radixPoint) && (X.validPositions[G - 1] === void 0 || X.validPositions[G - 1].input !== W.negationSymbol.back) && (G -= 1), G
                                    })(O, m, L, _, S), m === "-" || m === S.negationSymbol.front) {
                                        if (S.allowMinus !== !0) return !1;
                                        var q = !1, $ = E("+", _), H = E("-", _);
                                        return $ !== -1 && (q = [$], H !== -1 && q.push(H)), q !== !1 ? {
                                            remove: q,
                                            caret: B - S.negationSymbol.back.length
                                        } : {
                                            insert: [{
                                                pos: P.call(R, "+", _),
                                                c: S.negationSymbol.front,
                                                fromIsValid: !0
                                            }, {pos: P.call(R, "-", _), c: S.negationSymbol.back, fromIsValid: void 0}],
                                            caret: B + S.negationSymbol.back.length
                                        }
                                    }
                                    if (m === S.groupSeparator) return {caret: B};
                                    if (D) return !0;
                                    if (L !== -1 && S._radixDance === !0 && s === !1 && m === S.radixPoint && S.digits !== void 0 && (isNaN(S.digits) || parseInt(S.digits) > 0) && L !== O) {
                                        var z = P.call(R, S.radixPoint, _);
                                        return _.validPositions[z] && (_.validPositions[z].generatedInput = _.validPositions[z].generated || !1), {caret: S._radixDance && O === L - 1 ? L + 1 : L}
                                    }
                                    if (S.__financeInput === !1) {
                                        if (s) {
                                            if (S.digitsOptional) return {rewritePosition: y.end};
                                            if (!S.digitsOptional) {
                                                if (y.begin > L && y.end <= L) return m === S.radixPoint ? {
                                                    insert: {
                                                        pos: L + 1,
                                                        c: "0",
                                                        fromIsValid: !0
                                                    }, rewritePosition: L
                                                } : {rewritePosition: L + 1};
                                                if (y.begin < L) return {rewritePosition: y.begin - 1}
                                            }
                                        } else if (!S.showMaskOnHover && !S.showMaskOnFocus && !S.digitsOptional && S.digits > 0 && this.__valueGet.call(this.el) === "") return {rewritePosition: L}
                                    }
                                    return {rewritePosition: O}
                                },
                                postValidation: function (d, O, m, s, S, _, y) {
                                    if (s === !1) return s;
                                    if (y) return !0;
                                    if (S.min !== null || S.max !== null) {
                                        var D = S.onUnMask(d.slice().reverse().join(""), void 0, x.extend({}, S, {unmaskAsNumber: !0}));
                                        if (S.min !== null && D < S.min && (D.toString().length > S.min.toString().length || D < 0)) return !1;
                                        if (S.max !== null && D > S.max) return !!S.SetMaxOnOverflow && {
                                            refreshFromBuffer: !0,
                                            buffer: k(S.max.toString().replace(".", S.radixPoint).split(""), S.digits, S).reverse()
                                        }
                                    }
                                    return s
                                },
                                onUnMask: function (d, O, m) {
                                    if (O === "" && m.nullable === !0) return O;
                                    var s = d.replace(m.prefix, "");
                                    return s = (s = s.replace(m.suffix, "")).replace(new RegExp((0, p.default)(m.groupSeparator), "g"), ""), m.placeholder.charAt(0) !== "" && (s = s.replace(new RegExp(m.placeholder.charAt(0), "g"), "0")), m.unmaskAsNumber ? (m.radixPoint !== "" && s.indexOf(m.radixPoint) !== -1 && (s = s.replace(p.default.call(this, m.radixPoint), ".")), s = (s = s.replace(new RegExp("^" + (0, p.default)(m.negationSymbol.front)), "-")).replace(new RegExp((0, p.default)(m.negationSymbol.back) + "$"), ""), Number(s)) : s
                                },
                                isComplete: function (d, O) {
                                    var m = (O.numericInput ? d.slice().reverse() : d).join("");
                                    return m = (m = (m = (m = (m = m.replace(new RegExp("^" + (0, p.default)(O.negationSymbol.front)), "-")).replace(new RegExp((0, p.default)(O.negationSymbol.back) + "$"), "")).replace(O.prefix, "")).replace(O.suffix, "")).replace(new RegExp((0, p.default)(O.groupSeparator) + "([0-9]{3})", "g"), "$1"), O.radixPoint === "," && (m = m.replace((0, p.default)(O.radixPoint), ".")), isFinite(m)
                                },
                                onBeforeMask: function (d, O) {
                                    var m;
                                    d = (m = d) !== null && m !== void 0 ? m : "";
                                    var s = O.radixPoint || ",";
                                    isFinite(O.digits) && (O.digits = parseInt(O.digits)), typeof d != "number" && O.inputType !== "number" || s === "" || (d = d.toString().replace(".", s));
                                    var S = d.charAt(0) === "-" || d.charAt(0) === O.negationSymbol.front,
                                        _ = d.split(s), y = _[0].replace(/[^\-0-9]/g, ""),
                                        D = _.length > 1 ? _[1].replace(/[^0-9]/g, "") : "", R = _.length > 1;
                                    d = y + (D !== "" ? s + D : D);
                                    var L = 0;
                                    if (s !== "" && (L = O.digitsOptional ? O.digits < D.length ? O.digits : D.length : O.digits, D !== "" || !O.digitsOptional)) {
                                        var B = Math.pow(10, L || 1);
                                        d = d.replace((0, p.default)(s), "."), isNaN(parseFloat(d)) || (d = (O.roundingFN(parseFloat(d) * B) / B).toFixed(L)), d = d.toString().replace(".", s)
                                    }
                                    if (O.digits === 0 && d.indexOf(s) !== -1 && (d = d.substring(0, d.indexOf(s))), O.min !== null || O.max !== null) {
                                        var q = d.toString().replace(s, ".");
                                        O.min !== null && q < O.min ? d = O.min.toString().replace(".", s) : O.max !== null && q > O.max && (d = O.max.toString().replace(".", s))
                                    }
                                    return S && d.charAt(0) !== "-" && (d = "-" + d), k(d.toString().split(""), L, O, R).join("")
                                },
                                onBeforeWrite: function (d, O, m, s) {
                                    function S(H, z) {
                                        if (s.__financeInput !== !1 || z) {
                                            var G = H.indexOf(s.radixPoint);
                                            G !== -1 && H.splice(G, 1)
                                        }
                                        if (s.groupSeparator !== "") for (; (G = H.indexOf(s.groupSeparator)) !== -1;) H.splice(G, 1);
                                        return H
                                    }

                                    var _, y;
                                    if (s.stripLeadingZeroes && (y = (function (H, z) {
                                        var G = new RegExp("(^" + (z.negationSymbol.front !== "" ? (0, p.default)(z.negationSymbol.front) + "?" : "") + (0, p.default)(z.prefix) + ")(.*)(" + (0, p.default)(z.suffix) + (z.negationSymbol.back != "" ? (0, p.default)(z.negationSymbol.back) + "?" : "") + "$)").exec(H.slice().reverse().join("")),
                                            w = G ? G[2] : "", F = !1;
                                        return w && (w = w.split(z.radixPoint.charAt(0))[0], F = new RegExp("^[0" + z.groupSeparator + "]*").exec(w)), !(!F || !(F[0].length > 1 || F[0].length > 0 && F[0].length < w.length)) && F
                                    })(O, s))) for (var D = O.join("").lastIndexOf(y[0].split("").reverse().join("")) - (y[0] == y.input ? 0 : 1), R = y[0] == y.input ? 1 : 0, L = y[0].length - R; L > 0; L--) this.maskset.validPositions.splice(D + L, 1), delete O[D + L];
                                    if (d) switch (d.type) {
                                        case"blur":
                                        case"checkval":
                                            if (s.min !== null) {
                                                var B = s.onUnMask(O.slice().reverse().join(""), void 0, x.extend({}, s, {unmaskAsNumber: !0}));
                                                if (s.min !== null && B < s.min) return {
                                                    refreshFromBuffer: !0,
                                                    buffer: k(s.min.toString().replace(".", s.radixPoint).split(""), s.digits, s).reverse()
                                                }
                                            }
                                            if (O[O.length - 1] === s.negationSymbol.front) {
                                                var q = new RegExp("(^" + (s.negationSymbol.front != "" ? (0, p.default)(s.negationSymbol.front) + "?" : "") + (0, p.default)(s.prefix) + ")(.*)(" + (0, p.default)(s.suffix) + (s.negationSymbol.back != "" ? (0, p.default)(s.negationSymbol.back) + "?" : "") + "$)").exec(S(O.slice(), !0).reverse().join(""));
                                                (q ? q[2] : "") == 0 && (_ = {refreshFromBuffer: !0, buffer: [0]})
                                            } else s.radixPoint !== "" && O.indexOf(s.radixPoint) === s.suffix.length && (_ && _.buffer ? _.buffer.splice(0, 1 + s.suffix.length) : (O.splice(0, 1 + s.suffix.length), _ = {
                                                refreshFromBuffer: !0,
                                                buffer: S(O)
                                            }));
                                            if (s.enforceDigitsOnBlur) {
                                                var $ = (_ = _ || {}) && _.buffer || O.slice().reverse();
                                                _.refreshFromBuffer = !0, _.buffer = k($, s.digits, s, !0).reverse()
                                            }
                                    }
                                    return _
                                },
                                onKeyDown: function (d, O, m, s) {
                                    var S, _ = x(this);
                                    if (d.location != 3) {
                                        var y, D = d.key;
                                        if ((y = s.shortcuts && s.shortcuts[D]) && y.length > 1) return this.inputmask.__valueSet.call(this, parseFloat(this.inputmask.unmaskedvalue()) * parseInt(y)), _.trigger("setvalue"), !1
                                    }
                                    if (d.ctrlKey) switch (d.key) {
                                        case T.keys.ArrowUp:
                                            return this.inputmask.__valueSet.call(this, parseFloat(this.inputmask.unmaskedvalue()) + parseInt(s.step)), _.trigger("setvalue"), !1;
                                        case T.keys.ArrowDown:
                                            return this.inputmask.__valueSet.call(this, parseFloat(this.inputmask.unmaskedvalue()) - parseInt(s.step)), _.trigger("setvalue"), !1
                                    }
                                    if (!d.shiftKey && (d.key === T.keys.Delete || d.key === T.keys.Backspace || d.key === T.keys.BACKSPACE_SAFARI) && m.begin !== O.length) {
                                        if (O[d.key === T.keys.Delete ? m.begin - 1 : m.end] === s.negationSymbol.front) return S = O.slice().reverse(), s.negationSymbol.front !== "" && S.shift(), s.negationSymbol.back !== "" && S.pop(), _.trigger("setvalue", [S.join(""), m.begin]), !1;
                                        if (s._radixDance === !0) {
                                            var R, L = O.indexOf(s.radixPoint);
                                            if (s.digitsOptional) {
                                                if (L === 0) return (S = O.slice().reverse()).pop(), _.trigger("setvalue", [S.join(""), m.begin >= S.length ? S.length : m.begin]), !1
                                            } else if (L !== -1 && (m.begin < L || m.end < L || d.key === T.keys.Delete && (m.begin === L || m.begin - 1 === L))) return m.begin === m.end && (d.key === T.keys.Backspace || d.key === T.keys.BACKSPACE_SAFARI ? m.begin++ : d.key === T.keys.Delete && m.begin - 1 === L && (R = x.extend({}, m), m.begin--, m.end--)), (S = O.slice().reverse()).splice(S.length - m.begin, m.begin - m.end + 1), S = k(S, s.digits, s).join(""), R && (m = R), _.trigger("setvalue", [S, m.begin >= S.length ? L + 1 : m.begin]), !1
                                        }
                                    }
                                }
                            },
                            currency: {
                                prefix: "",
                                groupSeparator: ",",
                                alias: "numeric",
                                digits: 2,
                                digitsOptional: !1
                            },
                            decimal: {alias: "numeric"},
                            integer: {alias: "numeric", inputmode: "numeric", digits: 0},
                            percentage: {alias: "numeric", min: 0, max: 100, suffix: " %", digits: 0, allowMinus: !1},
                            indianns: {
                                alias: "numeric", _mask: function (d) {
                                    return "(" + d.groupSeparator + "99){*|1}(" + d.groupSeparator + "999){1|1}"
                                }, groupSeparator: ",", radixPoint: ".", placeholder: "0", digits: 2, digitsOptional: !1
                            }
                        })
                    }, 9380: function (u, l) {
                        Object.defineProperty(l, "__esModule", {value: !0}), l.default = void 0;
                        var f = !(typeof window > "u" || !window.document || !window.document.createElement);
                        l.default = f ? window : {}
                    }, 7760: function (u, l, f) {
                        Object.defineProperty(l, "__esModule", {value: !0}), l.HandleNativePlaceholder = function (M, d) {
                            var O = M ? M.inputmask : this;
                            if (p.ie) {
                                if (M.inputmask._valueGet() !== d && (M.placeholder !== d || M.placeholder === "")) {
                                    var m = A.getBuffer.call(O).slice(), s = M.inputmask._valueGet();
                                    if (s !== d) {
                                        var S = A.getLastValidPosition.call(O);
                                        S === -1 && s === A.getBufferTemplate.call(O).join("") ? m = [] : S !== -1 && k.call(O, m), E(M, m)
                                    }
                                }
                            } else M.placeholder !== d && (M.placeholder = d, M.placeholder === "" && M.removeAttribute("placeholder"))
                        }, l.applyInputValue = v, l.checkVal = P, l.clearOptionalTail = k, l.unmaskedvalue = function (M) {
                            var d = M ? M.inputmask : this, O = d.opts, m = d.maskset;
                            if (M) {
                                if (M.inputmask === void 0) return M.value;
                                M.inputmask && M.inputmask.refreshValue && v(M, M.inputmask._valueGet(!0))
                            }
                            for (var s = [], S = m.validPositions, _ = 0, y = S.length; _ < y; _++) S[_] && S[_].match && (S[_].match.static != 1 || Array.isArray(m.metadata) && S[_].generatedInput !== !0) && s.push(S[_].input);
                            var D = s.length === 0 ? "" : (d.isRTL ? s.reverse() : s).join("");
                            if (typeof O.onUnMask == "function") {
                                var R = (d.isRTL ? A.getBuffer.call(d).slice().reverse() : A.getBuffer.call(d)).join("");
                                D = O.onUnMask.call(d, R, D, O)
                            }
                            return D
                        }, l.writeBuffer = E;
                        var p = f(9845), h = f(6030), T = f(2839), A = f(8711), C = f(7215), x = f(4713);

                        function v(M, d, O) {
                            var m = M ? M.inputmask : this, s = m.opts;
                            M.inputmask.refreshValue = !1, typeof s.onBeforeMask == "function" && (d = s.onBeforeMask.call(m, d, s) || d), P(M, !0, !1, d = (d || "").toString().split(""), O), m.undoValue = m._valueGet(!0), (s.clearMaskOnLostFocus || s.clearIncomplete) && M.inputmask._valueGet() === A.getBufferTemplate.call(m).join("") && A.getLastValidPosition.call(m) === -1 && M.inputmask._valueSet("")
                        }

                        function k(M) {
                            M.length = 0;
                            for (var d, O = x.getMaskTemplate.call(this, !0, 0, !0, void 0, !0); (d = O.shift()) !== void 0;) M.push(d);
                            return M
                        }

                        function P(M, d, O, m, s) {
                            var S, _ = M ? M.inputmask : this, y = _.maskset, D = _.opts, R = _.dependencyLib,
                                L = m.slice(), B = "", q = -1, $ = D.skipOptionalPartCharacter;
                            D.skipOptionalPartCharacter = "", A.resetMaskSet.call(_, !1), _.clicked = 0, q = D.radixPoint ? A.determineNewCaretPosition.call(_, {
                                begin: 0,
                                end: 0
                            }, !1, D.__financeInput === !1 ? "radixFocus" : void 0).begin : 0, y.p = q, _.caretPos = {begin: q};
                            var H = [], z = _.caretPos;
                            if (L.forEach((function (Q, ae) {
                                if (Q !== void 0) {
                                    var K = new R.Event("_checkval");
                                    K.key = Q, B += Q;
                                    var le = A.getLastValidPosition.call(_, void 0, !0);
                                    (function (Z, oe) {
                                        for (var we = x.getMaskTemplate.call(_, !0, 0).slice(Z, A.seekNext.call(_, Z, !1, !1)).join("").replace(/'/g, ""), me = we.indexOf(oe); me > 0 && we[me - 1] === " ";) me--;
                                        var ce = me === 0 && !A.isMask.call(_, Z) && (x.getTest.call(_, Z).match.nativeDef === oe.charAt(0) || x.getTest.call(_, Z).match.static === !0 && x.getTest.call(_, Z).match.nativeDef === "'" + oe.charAt(0) || x.getTest.call(_, Z).match.nativeDef === " " && (x.getTest.call(_, Z + 1).match.nativeDef === oe.charAt(0) || x.getTest.call(_, Z + 1).match.static === !0 && x.getTest.call(_, Z + 1).match.nativeDef === "'" + oe.charAt(0)));
                                        if (!ce && me > 0 && !A.isMask.call(_, Z, !1, !0)) {
                                            var ne = A.seekNext.call(_, Z);
                                            _.caretPos.begin < ne && (_.caretPos = {begin: ne})
                                        }
                                        return ce
                                    })(q, B) ? S = h.EventHandlers.keypressEvent.call(_, K, !0, !1, O, le + 1) : (S = h.EventHandlers.keypressEvent.call(_, K, !0, !1, O, _.caretPos.begin)) && (q = _.caretPos.begin + 1, B = ""), S ? (S.pos !== void 0 && y.validPositions[S.pos] && y.validPositions[S.pos].match.static === !0 && y.validPositions[S.pos].alternation === void 0 && (H.push(S.pos), _.isRTL || (S.forwardPosition = S.pos + 1)), E.call(_, void 0, A.getBuffer.call(_), S.forwardPosition, K, !1), _.caretPos = {
                                        begin: S.forwardPosition,
                                        end: S.forwardPosition
                                    }, z = _.caretPos) : y.validPositions[ae] === void 0 && L[ae] === x.getPlaceholder.call(_, ae) && A.isMask.call(_, ae, !0) ? _.caretPos.begin++ : _.caretPos = z
                                }
                            })), H.length > 0) {
                                var G, w, F = A.seekNext.call(_, -1, void 0, !1);
                                if (!C.isComplete.call(_, A.getBuffer.call(_)) && H.length <= F || C.isComplete.call(_, A.getBuffer.call(_)) && H.length > 0 && H.length !== F && H[0] === 0) {
                                    for (var X = F; (G = H.shift()) !== void 0;) if (G < X) {
                                        var W = new R.Event("_checkval");
                                        if ((w = y.validPositions[G]).generatedInput = !0, W.key = w.input, (S = h.EventHandlers.keypressEvent.call(_, W, !0, !1, O, X)) && S.pos !== void 0 && S.pos !== G && y.validPositions[S.pos] && y.validPositions[S.pos].match.static === !0) H.push(S.pos); else if (!S) break;
                                        X++
                                    }
                                }
                            }
                            d && E.call(_, M, A.getBuffer.call(_), S ? S.forwardPosition : _.caretPos.begin, s || new R.Event("checkval"), s && (s.type === "input" && _.undoValue !== A.getBuffer.call(_).join("") || s.type === "paste")), D.skipOptionalPartCharacter = $
                        }

                        function E(M, d, O, m, s) {
                            var S = M ? M.inputmask : this, _ = S.opts, y = S.dependencyLib;
                            if (m && typeof _.onBeforeWrite == "function") {
                                var D = _.onBeforeWrite.call(S, m, d, O, _);
                                if (D) {
                                    if (D.refreshFromBuffer) {
                                        var R = D.refreshFromBuffer;
                                        C.refreshFromBuffer.call(S, R === !0 ? R : R.start, R.end, D.buffer || d), d = A.getBuffer.call(S, !0)
                                    }
                                    O !== void 0 && (O = D.caret !== void 0 ? D.caret : O)
                                }
                            }
                            if (M !== void 0 && (M.inputmask._valueSet(d.join("")), O === void 0 || m !== void 0 && m.type === "blur" || A.caret.call(S, M, O, void 0, void 0, m !== void 0 && m.type === "keydown" && (m.key === T.keys.Delete || m.key === T.keys.Backspace)), M.inputmask.writeBufferHook === void 0 || M.inputmask.writeBufferHook(O), s === !0)) {
                                var L = y(M), B = M.inputmask._valueGet();
                                M.inputmask.skipInputEvent = !0, L.trigger("input"), setTimeout((function () {
                                    B === A.getBufferTemplate.call(S).join("") ? L.trigger("cleared") : C.isComplete.call(S, d) === !0 && L.trigger("complete")
                                }), 0)
                            }
                        }
                    }, 2394: function (u, l, f) {
                        Object.defineProperty(l, "__esModule", {value: !0}), l.default = void 0;
                        var p = O(f(3976)), h = O(f(7392)), T = O(f(4963)), A = f(9716), C = O(f(9380)), x = f(7760),
                            v = f(157), k = f(2391), P = f(8711), E = f(7215), M = f(4713);

                        function d(y) {
                            return d = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (D) {
                                return typeof D
                            } : function (D) {
                                return D && typeof Symbol == "function" && D.constructor === Symbol && D !== Symbol.prototype ? "symbol" : typeof D
                            }, d(y)
                        }

                        function O(y) {
                            return y && y.__esModule ? y : {default: y}
                        }

                        var m = C.default.document, s = "_inputmask_opts";

                        function S(y, D, R) {
                            if (!(this instanceof S)) return new S(y, D, R);
                            this.dependencyLib = T.default, this.el = void 0, this.events = {}, this.maskset = void 0, R !== !0 && (Object.prototype.toString.call(y) === "[object Object]" ? D = y : (D = D || {}, y && (D.alias = y)), this.opts = T.default.extend(!0, {}, this.defaults, D), this.noMasksCache = D && D.definitions !== void 0, this.userOptions = D || {}, _(this.opts.alias, D, this.opts)), this.refreshValue = !1, this.undoValue = void 0, this.$el = void 0, this.skipInputEvent = !1, this.validationEvent = !1, this.ignorable = !1, this.maxLength, this.mouseEnter = !1, this.clicked = 0, this.originalPlaceholder = void 0, this.isComposing = !1, this.hasAlternator = !1
                        }

                        function _(y, D, R) {
                            var L = S.prototype.aliases[y];
                            return L ? (L.alias && _(L.alias, void 0, R), T.default.extend(!0, R, L), T.default.extend(!0, R, D), !0) : (R.mask === null && (R.mask = y), !1)
                        }

                        S.prototype = {
                            dataAttribute: "data-inputmask",
                            defaults: p.default,
                            definitions: h.default,
                            aliases: {},
                            masksCache: {},
                            i18n: {},
                            get isRTL() {
                                return this.opts.isRTL || this.opts.numericInput
                            },
                            mask: function (y) {
                                var D = this;
                                return typeof y == "string" && (y = m.getElementById(y) || m.querySelectorAll(y)), (y = y.nodeName ? [y] : Array.isArray(y) ? y : [].slice.call(y)).forEach((function (R, L) {
                                    var B = T.default.extend(!0, {}, D.opts);
                                    if ((function ($, H, z, G) {
                                        function w(K, le) {
                                            var Z = G === "" ? K : G + "-" + K;
                                            (le = le !== void 0 ? le : $.getAttribute(Z)) !== null && (typeof le == "string" && (K.indexOf("on") === 0 ? le = C.default[le] : le === "false" ? le = !1 : le === "true" && (le = !0)), z[K] = le)
                                        }

                                        if (H.importDataAttributes === !0) {
                                            var F, X, W, Q, ae = $.getAttribute(G);
                                            if (ae && ae !== "" && (ae = ae.replace(/'/g, '"'), X = JSON.parse("{" + ae + "}")), X) {
                                                for (Q in W = void 0, X) if (Q.toLowerCase() === "alias") {
                                                    W = X[Q];
                                                    break
                                                }
                                            }
                                            for (F in w("alias", W), z.alias && _(z.alias, z, H), H) {
                                                if (X) {
                                                    for (Q in W = void 0, X) if (Q.toLowerCase() === F.toLowerCase()) {
                                                        W = X[Q];
                                                        break
                                                    }
                                                }
                                                w(F, W)
                                            }
                                        }
                                        return T.default.extend(!0, H, z), ($.dir === "rtl" || H.rightAlign) && ($.style.textAlign = "right"), ($.dir === "rtl" || H.numericInput) && ($.dir = "ltr", $.removeAttribute("dir"), H.isRTL = !0), Object.keys(z).length
                                    })(R, B, T.default.extend(!0, {}, D.userOptions), D.dataAttribute)) {
                                        var q = (0, k.generateMaskSet)(B, D.noMasksCache);
                                        q !== void 0 && (R.inputmask !== void 0 && (R.inputmask.opts.autoUnmask = !0, R.inputmask.remove()), R.inputmask = new S(void 0, void 0, !0), R.inputmask.opts = B, R.inputmask.noMasksCache = D.noMasksCache, R.inputmask.userOptions = T.default.extend(!0, {}, D.userOptions), R.inputmask.el = R, R.inputmask.$el = (0, T.default)(R), R.inputmask.maskset = q, T.default.data(R, s, D.userOptions), v.mask.call(R.inputmask))
                                    }
                                })), y && y[0] && y[0].inputmask || this
                            },
                            option: function (y, D) {
                                return typeof y == "string" ? this.opts[y] : d(y) === "object" ? (T.default.extend(this.userOptions, y), this.el && D !== !0 && this.mask(this.el), this) : void 0
                            },
                            unmaskedvalue: function (y) {
                                if (this.maskset = this.maskset || (0, k.generateMaskSet)(this.opts, this.noMasksCache), this.el === void 0 || y !== void 0) {
                                    var D = (typeof this.opts.onBeforeMask == "function" && this.opts.onBeforeMask.call(this, y, this.opts) || y).split("");
                                    x.checkVal.call(this, void 0, !1, !1, D), typeof this.opts.onBeforeWrite == "function" && this.opts.onBeforeWrite.call(this, void 0, P.getBuffer.call(this), 0, this.opts)
                                }
                                return x.unmaskedvalue.call(this, this.el)
                            },
                            remove: function () {
                                if (this.el) {
                                    T.default.data(this.el, s, null);
                                    var y = this.opts.autoUnmask ? (0, x.unmaskedvalue)(this.el) : this._valueGet(this.opts.autoUnmask);
                                    y !== P.getBufferTemplate.call(this).join("") ? this._valueSet(y, this.opts.autoUnmask) : this._valueSet(""), A.EventRuler.off(this.el), Object.getOwnPropertyDescriptor && Object.getPrototypeOf ? Object.getOwnPropertyDescriptor(Object.getPrototypeOf(this.el), "value") && this.__valueGet && Object.defineProperty(this.el, "value", {
                                        get: this.__valueGet,
                                        set: this.__valueSet,
                                        configurable: !0
                                    }) : m.__lookupGetter__ && this.el.__lookupGetter__("value") && this.__valueGet && (this.el.__defineGetter__("value", this.__valueGet), this.el.__defineSetter__("value", this.__valueSet)), this.el.inputmask = void 0
                                }
                                return this.el
                            },
                            getemptymask: function () {
                                return this.maskset = this.maskset || (0, k.generateMaskSet)(this.opts, this.noMasksCache), (this.isRTL ? P.getBufferTemplate.call(this).reverse() : P.getBufferTemplate.call(this)).join("")
                            },
                            hasMaskedValue: function () {
                                return !this.opts.autoUnmask
                            },
                            isComplete: function () {
                                return this.maskset = this.maskset || (0, k.generateMaskSet)(this.opts, this.noMasksCache), E.isComplete.call(this, P.getBuffer.call(this))
                            },
                            getmetadata: function () {
                                if (this.maskset = this.maskset || (0, k.generateMaskSet)(this.opts, this.noMasksCache), Array.isArray(this.maskset.metadata)) {
                                    var y = M.getMaskTemplate.call(this, !0, 0, !1).join("");
                                    return this.maskset.metadata.forEach((function (D) {
                                        return D.mask !== y || (y = D, !1)
                                    })), y
                                }
                                return this.maskset.metadata
                            },
                            isValid: function (y) {
                                if (this.maskset = this.maskset || (0, k.generateMaskSet)(this.opts, this.noMasksCache), y) {
                                    var D = (typeof this.opts.onBeforeMask == "function" && this.opts.onBeforeMask.call(this, y, this.opts) || y).split("");
                                    x.checkVal.call(this, void 0, !0, !1, D)
                                } else y = this.isRTL ? P.getBuffer.call(this).slice().reverse().join("") : P.getBuffer.call(this).join("");
                                for (var R = P.getBuffer.call(this), L = P.determineLastRequiredPosition.call(this), B = R.length - 1; B > L && !P.isMask.call(this, B); B--) ;
                                return R.splice(L, B + 1 - L), E.isComplete.call(this, R) && y === (this.isRTL ? P.getBuffer.call(this).slice().reverse().join("") : P.getBuffer.call(this).join(""))
                            },
                            format: function (y, D) {
                                this.maskset = this.maskset || (0, k.generateMaskSet)(this.opts, this.noMasksCache);
                                var R = (typeof this.opts.onBeforeMask == "function" && this.opts.onBeforeMask.call(this, y, this.opts) || y).split("");
                                x.checkVal.call(this, void 0, !0, !1, R);
                                var L = this.isRTL ? P.getBuffer.call(this).slice().reverse().join("") : P.getBuffer.call(this).join("");
                                return D ? {value: L, metadata: this.getmetadata()} : L
                            },
                            setValue: function (y) {
                                this.el && (0, T.default)(this.el).trigger("setvalue", [y])
                            },
                            analyseMask: k.analyseMask
                        }, S.extendDefaults = function (y) {
                            T.default.extend(!0, S.prototype.defaults, y)
                        }, S.extendDefinitions = function (y) {
                            T.default.extend(!0, S.prototype.definitions, y)
                        }, S.extendAliases = function (y) {
                            T.default.extend(!0, S.prototype.aliases, y)
                        }, S.format = function (y, D, R) {
                            return S(D).format(y, R)
                        }, S.unmask = function (y, D) {
                            return S(D).unmaskedvalue(y)
                        }, S.isValid = function (y, D) {
                            return S(D).isValid(y)
                        }, S.remove = function (y) {
                            typeof y == "string" && (y = m.getElementById(y) || m.querySelectorAll(y)), (y = y.nodeName ? [y] : y).forEach((function (D) {
                                D.inputmask && D.inputmask.remove()
                            }))
                        }, S.setValue = function (y, D) {
                            typeof y == "string" && (y = m.getElementById(y) || m.querySelectorAll(y)), (y = y.nodeName ? [y] : y).forEach((function (R) {
                                R.inputmask ? R.inputmask.setValue(D) : (0, T.default)(R).trigger("setvalue", [D])
                            }))
                        }, S.dependencyLib = T.default, C.default.Inputmask = S, l.default = S
                    }, 5296: function (u, l, f) {
                        function p(m) {
                            return p = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (s) {
                                return typeof s
                            } : function (s) {
                                return s && typeof Symbol == "function" && s.constructor === Symbol && s !== Symbol.prototype ? "symbol" : typeof s
                            }, p(m)
                        }

                        var h = M(f(9380)), T = M(f(2394));

                        function A(m, s) {
                            for (var S = 0; S < s.length; S++) {
                                var _ = s[S];
                                _.enumerable = _.enumerable || !1, _.configurable = !0, "value" in _ && (_.writable = !0), Object.defineProperty(m, (y = _.key, D = void 0, D = (function (R, L) {
                                    if (p(R) !== "object" || R === null) return R;
                                    var B = R[Symbol.toPrimitive];
                                    if (B !== void 0) {
                                        var q = B.call(R, L);
                                        if (p(q) !== "object") return q;
                                        throw new TypeError("@@toPrimitive must return a primitive value.")
                                    }
                                    return (L === "string" ? String : Number)(R)
                                })(y, "string"), p(D) === "symbol" ? D : String(D)), _)
                            }
                            var y, D
                        }

                        function C(m) {
                            var s = k();
                            return function () {
                                var S, _ = E(m);
                                if (s) {
                                    var y = E(this).constructor;
                                    S = Reflect.construct(_, arguments, y)
                                } else S = _.apply(this, arguments);
                                return (function (D, R) {
                                    if (R && (p(R) === "object" || typeof R == "function")) return R;
                                    if (R !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
                                    return (function (L) {
                                        if (L === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                                        return L
                                    })(D)
                                })(this, S)
                            }
                        }

                        function x(m) {
                            var s = typeof Map == "function" ? new Map : void 0;
                            return x = function (S) {
                                if (S === null || !(function (y) {
                                    try {
                                        return Function.toString.call(y).indexOf("[native code]") !== -1
                                    } catch {
                                        return typeof y == "function"
                                    }
                                })(S)) return S;
                                if (typeof S != "function") throw new TypeError("Super expression must either be null or a function");
                                if (s !== void 0) {
                                    if (s.has(S)) return s.get(S);
                                    s.set(S, _)
                                }

                                function _() {
                                    return v(S, arguments, E(this).constructor)
                                }

                                return _.prototype = Object.create(S.prototype, {
                                    constructor: {
                                        value: _,
                                        enumerable: !1,
                                        writable: !0,
                                        configurable: !0
                                    }
                                }), P(_, S)
                            }, x(m)
                        }

                        function v(m, s, S) {
                            return v = k() ? Reflect.construct.bind() : function (_, y, D) {
                                var R = [null];
                                R.push.apply(R, y);
                                var L = new (Function.bind.apply(_, R));
                                return D && P(L, D.prototype), L
                            }, v.apply(null, arguments)
                        }

                        function k() {
                            if (typeof Reflect > "u" || !Reflect.construct || Reflect.construct.sham) return !1;
                            if (typeof Proxy == "function") return !0;
                            try {
                                return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function () {
                                }))), !0
                            } catch {
                                return !1
                            }
                        }

                        function P(m, s) {
                            return P = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (S, _) {
                                return S.__proto__ = _, S
                            }, P(m, s)
                        }

                        function E(m) {
                            return E = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (s) {
                                return s.__proto__ || Object.getPrototypeOf(s)
                            }, E(m)
                        }

                        function M(m) {
                            return m && m.__esModule ? m : {default: m}
                        }

                        var d = h.default.document;
                        if (d && d.head && d.head.attachShadow && h.default.customElements && h.default.customElements.get("input-mask") === void 0) {
                            var O = (function (m) {
                                (function (D, R) {
                                    if (typeof R != "function" && R !== null) throw new TypeError("Super expression must either be null or a function");
                                    D.prototype = Object.create(R && R.prototype, {
                                        constructor: {
                                            value: D,
                                            writable: !0,
                                            configurable: !0
                                        }
                                    }), Object.defineProperty(D, "prototype", {writable: !1}), R && P(D, R)
                                })(y, m);
                                var s, S, _ = C(y);

                                function y() {
                                    var D;
                                    (function ($, H) {
                                        if (!($ instanceof H)) throw new TypeError("Cannot call a class as a function")
                                    })(this, y);
                                    var R = (D = _.call(this)).getAttributeNames(),
                                        L = D.attachShadow({mode: "closed"});
                                    for (var B in D.input = d.createElement("input"), D.input.type = "text", L.appendChild(D.input), R) Object.prototype.hasOwnProperty.call(R, B) && D.input.setAttribute(R[B], D.getAttribute(R[B]));
                                    var q = new T.default;
                                    return q.dataAttribute = "", q.mask(D.input), D.input.inputmask.shadowRoot = L, D
                                }

                                return s = y, (S = [{
                                    key: "attributeChangedCallback", value: function (D, R, L) {
                                        this.input.setAttribute(D, L)
                                    }
                                }, {
                                    key: "value", get: function () {
                                        return this.input.value
                                    }, set: function (D) {
                                        this.input.value = D
                                    }
                                }]) && A(s.prototype, S), Object.defineProperty(s, "prototype", {writable: !1}), y
                            })(x(HTMLElement));
                            h.default.customElements.define("input-mask", O)
                        }
                    }, 2839: function (u, l) {
                        function f(v) {
                            return f = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (k) {
                                return typeof k
                            } : function (k) {
                                return k && typeof Symbol == "function" && k.constructor === Symbol && k !== Symbol.prototype ? "symbol" : typeof k
                            }, f(v)
                        }

                        function p(v, k) {
                            return (function (P) {
                                if (Array.isArray(P)) return P
                            })(v) || (function (P, E) {
                                var M = P == null ? null : typeof Symbol < "u" && P[Symbol.iterator] || P["@@iterator"];
                                if (M != null) {
                                    var d, O, m, s, S = [], _ = !0, y = !1;
                                    try {
                                        if (m = (M = M.call(P)).next, E !== 0) for (; !(_ = (d = m.call(M)).done) && (S.push(d.value), S.length !== E); _ = !0) ;
                                    } catch (D) {
                                        y = !0, O = D
                                    } finally {
                                        try {
                                            if (!_ && M.return != null && (s = M.return(), Object(s) !== s)) return
                                        } finally {
                                            if (y) throw O
                                        }
                                    }
                                    return S
                                }
                            })(v, k) || (function (P, E) {
                                if (P) {
                                    if (typeof P == "string") return h(P, E);
                                    var M = Object.prototype.toString.call(P).slice(8, -1);
                                    if (M === "Object" && P.constructor && (M = P.constructor.name), M === "Map" || M === "Set") return Array.from(P);
                                    if (M === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(M)) return h(P, E)
                                }
                            })(v, k) || (function () {
                                throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
                            })()
                        }

                        function h(v, k) {
                            (k == null || k > v.length) && (k = v.length);
                            for (var P = 0, E = new Array(k); P < k; P++) E[P] = v[P];
                            return E
                        }

                        function T(v, k) {
                            var P = Object.keys(v);
                            if (Object.getOwnPropertySymbols) {
                                var E = Object.getOwnPropertySymbols(v);
                                k && (E = E.filter((function (M) {
                                    return Object.getOwnPropertyDescriptor(v, M).enumerable
                                }))), P.push.apply(P, E)
                            }
                            return P
                        }

                        function A(v, k, P) {
                            return (k = (function (E) {
                                var M = (function (d, O) {
                                    if (f(d) !== "object" || d === null) return d;
                                    var m = d[Symbol.toPrimitive];
                                    if (m !== void 0) {
                                        var s = m.call(d, O);
                                        if (f(s) !== "object") return s;
                                        throw new TypeError("@@toPrimitive must return a primitive value.")
                                    }
                                    return (O === "string" ? String : Number)(d)
                                })(E, "string");
                                return f(M) === "symbol" ? M : String(M)
                            })(k)) in v ? Object.defineProperty(v, k, {
                                value: P,
                                enumerable: !0,
                                configurable: !0,
                                writable: !0
                            }) : v[k] = P, v
                        }

                        Object.defineProperty(l, "__esModule", {value: !0}), l.keys = l.keyCode = void 0, l.toKey = function (v, k) {
                            return x[v] || (k ? String.fromCharCode(v) : String.fromCharCode(v).toLowerCase())
                        }, l.toKeyCode = function (v) {
                            return C[v]
                        };
                        var C = l.keyCode = (function (v) {
                            for (var k = 1; k < arguments.length; k++) {
                                var P = arguments[k] != null ? arguments[k] : {};
                                k % 2 ? T(Object(P), !0).forEach((function (E) {
                                    A(v, E, P[E])
                                })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(v, Object.getOwnPropertyDescriptors(P)) : T(Object(P)).forEach((function (E) {
                                    Object.defineProperty(v, E, Object.getOwnPropertyDescriptor(P, E))
                                }))
                            }
                            return v
                        })({
                            c: 67,
                            x: 88,
                            z: 90,
                            BACKSPACE_SAFARI: 127,
                            Enter: 13,
                            Meta_LEFT: 91,
                            Meta_RIGHT: 92,
                            Space: 32
                        }, {
                            Alt: 18,
                            AltGraph: 18,
                            ArrowDown: 40,
                            ArrowLeft: 37,
                            ArrowRight: 39,
                            ArrowUp: 38,
                            Backspace: 8,
                            CapsLock: 20,
                            Control: 17,
                            ContextMenu: 93,
                            Dead: 221,
                            Delete: 46,
                            End: 35,
                            Escape: 27,
                            F1: 112,
                            F2: 113,
                            F3: 114,
                            F4: 115,
                            F5: 116,
                            F6: 117,
                            F7: 118,
                            F8: 119,
                            F9: 120,
                            F10: 121,
                            F11: 122,
                            F12: 123,
                            Home: 36,
                            Insert: 45,
                            NumLock: 144,
                            PageDown: 34,
                            PageUp: 33,
                            Pause: 19,
                            PrintScreen: 44,
                            Process: 229,
                            Shift: 16,
                            ScrollLock: 145,
                            Tab: 9,
                            Unidentified: 229
                        }), x = Object.entries(C).reduce((function (v, k) {
                            var P = p(k, 2), E = P[0], M = P[1];
                            return v[M] = v[M] === void 0 ? E : v[M], v
                        }), {});
                        l.keys = Object.entries(C).reduce((function (v, k) {
                            var P = p(k, 2), E = P[0];
                            return P[1], v[E] = E === "Space" ? " " : E, v
                        }), {})
                    }, 2391: function (u, l, f) {
                        Object.defineProperty(l, "__esModule", {value: !0}), l.analyseMask = function (k, P, E) {
                            var M, d, O, m, s, S,
                                _ = /(?:[?*+]|\{[0-9+*]+(?:,[0-9+*]*)?(?:\|[0-9+*]*)?\})|[^.?*+^${[]()|\\]+|./g,
                                y = /\[\^?]?(?:[^\\\]]+|\\[\S\s]?)*]?|\\(?:0(?:[0-3][0-7]{0,2}|[4-7][0-7]?)?|[1-9][0-9]*|x[0-9A-Fa-f]{2}|u[0-9A-Fa-f]{4}|c[A-Za-z]|[\S\s]?)|\((?:\?[:=!]?)?|(?:[?*+]|\{[0-9]+(?:,[0-9]*)?\})\??|[^.?*+^${[()|\\]+|./g,
                                D = !1, R = new A.default, L = [], B = [], q = !1;

                            function $(me, ce, ne) {
                                ne = ne !== void 0 ? ne : me.matches.length;
                                var ge = me.matches[ne - 1];
                                if (P) {
                                    if (ce.indexOf("[") === 0 || D && /\\d|\\s|\\w|\\p/i.test(ce) || ce === ".") {
                                        var Te = E.casing ? "i" : "";
                                        /\\p\{.*}/i.test(ce) && (Te += "u"), me.matches.splice(ne++, 0, {
                                            fn: new RegExp(ce, Te),
                                            static: !1,
                                            optionality: !1,
                                            newBlockMarker: ge === void 0 ? "master" : ge.def !== ce,
                                            casing: null,
                                            def: ce,
                                            placeholder: C(E.placeholder) === "object" ? E.placeholder[R.matches.length] : void 0,
                                            nativeDef: ce
                                        })
                                    } else D && (ce = ce[ce.length - 1]), ce.split("").forEach((function (te, $e) {
                                        ge = me.matches[ne - 1], me.matches.splice(ne++, 0, {
                                            fn: /[a-z]/i.test(E.staticDefinitionSymbol || te) ? new RegExp("[" + (E.staticDefinitionSymbol || te) + "]", E.casing ? "i" : "") : null,
                                            static: !0,
                                            optionality: !1,
                                            newBlockMarker: ge === void 0 ? "master" : ge.def !== te && ge.static !== !0,
                                            casing: null,
                                            def: E.staticDefinitionSymbol || te,
                                            placeholder: E.staticDefinitionSymbol !== void 0 ? te : C(E.placeholder) === "object" ? E.placeholder[R.matches.length] : void 0,
                                            nativeDef: (D ? "'" : "") + te
                                        })
                                    }));
                                    D = !1
                                } else {
                                    var Ce = E.definitions && E.definitions[ce] || E.usePrototypeDefinitions && T.default.prototype.definitions[ce];
                                    Ce && !D ? me.matches.splice(ne++, 0, {
                                        fn: Ce.validator ? typeof Ce.validator == "string" ? new RegExp(Ce.validator, E.casing ? "i" : "") : new function () {
                                            this.test = Ce.validator
                                        } : /./,
                                        static: Ce.static || !1,
                                        optionality: Ce.optional || !1,
                                        defOptionality: Ce.optional || !1,
                                        newBlockMarker: ge === void 0 || Ce.optional ? "master" : ge.def !== (Ce.definitionSymbol || ce),
                                        casing: Ce.casing,
                                        def: Ce.definitionSymbol || ce,
                                        placeholder: Ce.placeholder,
                                        nativeDef: ce,
                                        generated: Ce.generated
                                    }) : (me.matches.splice(ne++, 0, {
                                        fn: /[a-z]/i.test(E.staticDefinitionSymbol || ce) ? new RegExp("[" + (E.staticDefinitionSymbol || ce) + "]", E.casing ? "i" : "") : null,
                                        static: !0,
                                        optionality: !1,
                                        newBlockMarker: ge === void 0 ? "master" : ge.def !== ce && ge.static !== !0,
                                        casing: null,
                                        def: E.staticDefinitionSymbol || ce,
                                        placeholder: E.staticDefinitionSymbol !== void 0 ? ce : void 0,
                                        nativeDef: (D ? "'" : "") + ce
                                    }), D = !1)
                                }
                            }

                            function H() {
                                if (L.length > 0) {
                                    if ($(m = L[L.length - 1], d), m.isAlternator) {
                                        s = L.pop();
                                        for (var me = 0; me < s.matches.length; me++) s.matches[me].isGroup && (s.matches[me].isGroup = !1);
                                        L.length > 0 ? (m = L[L.length - 1]).matches.push(s) : R.matches.push(s)
                                    }
                                } else $(R, d)
                            }

                            function z(me) {
                                var ce = new A.default(!0);
                                return ce.openGroup = !1, ce.matches = me, ce
                            }

                            function G() {
                                if ((O = L.pop()).openGroup = !1, O !== void 0) if (L.length > 0) {
                                    if ((m = L[L.length - 1]).matches.push(O), m.isAlternator) {
                                        s = L.pop();
                                        for (var me = 0; me < s.matches.length; me++) s.matches[me].isGroup = !1, s.matches[me].alternatorGroup = !1;
                                        L.length > 0 ? (m = L[L.length - 1]).matches.push(s) : R.matches.push(s)
                                    }
                                } else R.matches.push(O); else H()
                            }

                            function w(me) {
                                var ce = me.pop();
                                return ce.isQuantifier && (ce = z([me.pop(), ce])), ce
                            }

                            for (P && (E.optionalmarker[0] = void 0, E.optionalmarker[1] = void 0); M = P ? y.exec(k) : _.exec(k);) {
                                if (d = M[0], P) {
                                    switch (d.charAt(0)) {
                                        case"?":
                                            d = "{0,1}";
                                            break;
                                        case"+":
                                        case"*":
                                            d = "{" + d + "}";
                                            break;
                                        case"|":
                                            if (L.length === 0) {
                                                var F = z(R.matches);
                                                F.openGroup = !0, L.push(F), R.matches = [], q = !0
                                            }
                                    }
                                    switch (d) {
                                        case"\\d":
                                            d = "[0-9]";
                                            break;
                                        case"\\p":
                                            d += y.exec(k)[0], d += y.exec(k)[0]
                                    }
                                }
                                if (D) H(); else switch (d.charAt(0)) {
                                    case"$":
                                    case"^":
                                        P || H();
                                        break;
                                    case E.escapeChar:
                                        D = !0, P && H();
                                        break;
                                    case E.optionalmarker[1]:
                                    case E.groupmarker[1]:
                                        G();
                                        break;
                                    case E.optionalmarker[0]:
                                        L.push(new A.default(!1, !0));
                                        break;
                                    case E.groupmarker[0]:
                                        L.push(new A.default(!0));
                                        break;
                                    case E.quantifiermarker[0]:
                                        var X = new A.default(!1, !1, !0), W = (d = d.replace(/[{}?]/g, "")).split("|"),
                                            Q = W[0].split(","), ae = isNaN(Q[0]) ? Q[0] : parseInt(Q[0]),
                                            K = Q.length === 1 ? ae : isNaN(Q[1]) ? Q[1] : parseInt(Q[1]),
                                            le = isNaN(W[1]) ? W[1] : parseInt(W[1]);
                                        ae !== "*" && ae !== "+" || (ae = K === "*" ? 0 : 1), X.quantifier = {
                                            min: ae,
                                            max: K,
                                            jit: le
                                        };
                                        var Z = L.length > 0 ? L[L.length - 1].matches : R.matches;
                                        (M = Z.pop()).isGroup || (M = z([M])), Z.push(M), Z.push(X);
                                        break;
                                    case E.alternatormarker:
                                        if (L.length > 0) {
                                            var oe = (m = L[L.length - 1]).matches[m.matches.length - 1];
                                            S = m.openGroup && (oe.matches === void 0 || oe.isGroup === !1 && oe.isAlternator === !1) ? L.pop() : w(m.matches)
                                        } else S = w(R.matches);
                                        if (S.isAlternator) L.push(S); else if (S.alternatorGroup ? (s = L.pop(), S.alternatorGroup = !1) : s = new A.default(!1, !1, !1, !0), s.matches.push(S), L.push(s), S.openGroup) {
                                            S.openGroup = !1;
                                            var we = new A.default(!0);
                                            we.alternatorGroup = !0, L.push(we)
                                        }
                                        break;
                                    default:
                                        H()
                                }
                            }
                            for (q && G(); L.length > 0;) O = L.pop(), R.matches.push(O);
                            return R.matches.length > 0 && ((function me(ce) {
                                ce && ce.matches && ce.matches.forEach((function (ne, ge) {
                                    var Te = ce.matches[ge + 1];
                                    (Te === void 0 || Te.matches === void 0 || Te.isQuantifier === !1) && ne && ne.isGroup && (ne.isGroup = !1, P || ($(ne, E.groupmarker[0], 0), ne.openGroup !== !0 && $(ne, E.groupmarker[1]))), me(ne)
                                }))
                            })(R), B.push(R)), (E.numericInput || E.isRTL) && (function me(ce) {
                                for (var ne in ce.matches = ce.matches.reverse(), ce.matches) if (Object.prototype.hasOwnProperty.call(ce.matches, ne)) {
                                    var ge = parseInt(ne);
                                    if (ce.matches[ne].isQuantifier && ce.matches[ge + 1] && ce.matches[ge + 1].isGroup) {
                                        var Te = ce.matches[ne];
                                        ce.matches.splice(ne, 1), ce.matches.splice(ge + 1, 0, Te)
                                    }
                                    ce.matches[ne].matches !== void 0 ? ce.matches[ne] = me(ce.matches[ne]) : ce.matches[ne] = ((Ce = ce.matches[ne]) === E.optionalmarker[0] ? Ce = E.optionalmarker[1] : Ce === E.optionalmarker[1] ? Ce = E.optionalmarker[0] : Ce === E.groupmarker[0] ? Ce = E.groupmarker[1] : Ce === E.groupmarker[1] && (Ce = E.groupmarker[0]), Ce)
                                }
                                var Ce;
                                return ce
                            })(B[0]), B
                        }, l.generateMaskSet = function (k, P) {
                            var E;

                            function M(m, s) {
                                var S = s.repeat, _ = s.groupmarker, y = s.quantifiermarker, D = s.keepStatic;
                                if (S > 0 || S === "*" || S === "+") {
                                    var R = S === "*" ? 0 : S === "+" ? 1 : S;
                                    if (R != S) m = _[0] + m + _[1] + y[0] + R + "," + S + y[1]; else for (var L = m, B = 1; B < R; B++) m += L
                                }
                                if (D === !0) {
                                    var q = m.match(new RegExp("(.)\\[([^\\]]*)\\]", "g"));
                                    q && q.forEach((function ($, H) {
                                        var z = (function (F, X) {
                                            return (function (W) {
                                                if (Array.isArray(W)) return W
                                            })(F) || (function (W, Q) {
                                                var ae = W == null ? null : typeof Symbol < "u" && W[Symbol.iterator] || W["@@iterator"];
                                                if (ae != null) {
                                                    var K, le, Z, oe, we = [], me = !0, ce = !1;
                                                    try {
                                                        if (Z = (ae = ae.call(W)).next, Q !== 0) for (; !(me = (K = Z.call(ae)).done) && (we.push(K.value), we.length !== Q); me = !0) ;
                                                    } catch (ne) {
                                                        ce = !0, le = ne
                                                    } finally {
                                                        try {
                                                            if (!me && ae.return != null && (oe = ae.return(), Object(oe) !== oe)) return
                                                        } finally {
                                                            if (ce) throw le
                                                        }
                                                    }
                                                    return we
                                                }
                                            })(F, X) || (function (W, Q) {
                                                if (W) {
                                                    if (typeof W == "string") return x(W, Q);
                                                    var ae = Object.prototype.toString.call(W).slice(8, -1);
                                                    if (ae === "Object" && W.constructor && (ae = W.constructor.name), ae === "Map" || ae === "Set") return Array.from(W);
                                                    if (ae === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(ae)) return x(W, Q)
                                                }
                                            })(F, X) || (function () {
                                                throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
                                            })()
                                        })($.split("["), 2), G = z[0], w = z[1];
                                        w = w.replace("]", ""), m = m.replace(new RegExp("".concat((0, h.default)(G), "\\[").concat((0, h.default)(w), "\\]")), G.charAt(0) === w.charAt(0) ? "(".concat(G, "|").concat(G).concat(w, ")") : "".concat(G, "[").concat(w, "]"))
                                    }))
                                }
                                return m
                            }

                            function d(m, s, S) {
                                var _, y, D = !1;
                                return m !== null && m !== "" || ((D = S.regex !== null) ? m = (m = S.regex).replace(/^(\^)(.*)(\$)$/, "$2") : (D = !0, m = ".*")), m.length === 1 && S.greedy === !1 && S.repeat !== 0 && (S.placeholder = ""), m = M(m, S), y = D ? "regex_" + S.regex : S.numericInput ? m.split("").reverse().join("") : m, S.keepStatic !== null && (y = "ks_" + S.keepStatic + y), C(S.placeholder) === "object" && (y = "ph_" + JSON.stringify(S.placeholder) + y), T.default.prototype.masksCache[y] === void 0 || P === !0 ? (_ = {
                                    mask: m,
                                    maskToken: T.default.prototype.analyseMask(m, D, S),
                                    validPositions: [],
                                    _buffer: void 0,
                                    buffer: void 0,
                                    tests: {},
                                    excludes: {},
                                    metadata: s,
                                    maskLength: void 0,
                                    jitOffset: {}
                                }, P !== !0 && (T.default.prototype.masksCache[y] = _, _ = p.default.extend(!0, {}, T.default.prototype.masksCache[y]))) : _ = p.default.extend(!0, {}, T.default.prototype.masksCache[y]), _
                            }

                            if (typeof k.mask == "function" && (k.mask = k.mask(k)), Array.isArray(k.mask)) {
                                if (k.mask.length > 1) {
                                    k.keepStatic === null && (k.keepStatic = !0);
                                    var O = k.groupmarker[0];
                                    return (k.isRTL ? k.mask.reverse() : k.mask).forEach((function (m) {
                                        O.length > 1 && (O += k.alternatormarker), m.mask !== void 0 && typeof m.mask != "function" ? O += m.mask : O += m
                                    })), d(O += k.groupmarker[1], k.mask, k)
                                }
                                k.mask = k.mask.pop()
                            }
                            return E = k.mask && k.mask.mask !== void 0 && typeof k.mask.mask != "function" ? d(k.mask.mask, k.mask, k) : d(k.mask, k.mask, k), k.keepStatic === null && (k.keepStatic = !1), E
                        };
                        var p = v(f(4963)), h = v(f(7184)), T = v(f(2394)), A = v(f(9695));

                        function C(k) {
                            return C = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (P) {
                                return typeof P
                            } : function (P) {
                                return P && typeof Symbol == "function" && P.constructor === Symbol && P !== Symbol.prototype ? "symbol" : typeof P
                            }, C(k)
                        }

                        function x(k, P) {
                            (P == null || P > k.length) && (P = k.length);
                            for (var E = 0, M = new Array(P); E < P; E++) M[E] = k[E];
                            return M
                        }

                        function v(k) {
                            return k && k.__esModule ? k : {default: k}
                        }
                    }, 157: function (u, l, f) {
                        Object.defineProperty(l, "__esModule", {value: !0}), l.mask = function () {
                            var v = this, k = this.opts, P = this.el, E = this.dependencyLib;
                            T.EventRuler.off(P);
                            var M = (function (m, s) {
                                var S = m.getAttribute("type"),
                                    _ = m.tagName.toLowerCase() === "input" && s.supportsInputType.includes(S) || m.isContentEditable || m.tagName.toLowerCase() === "textarea";
                                if (!_) if (m.tagName.toLowerCase() === "input") {
                                    var y = document.createElement("input");
                                    y.setAttribute("type", S), _ = y.type === "text", y = null
                                } else _ = "partial";
                                return _ !== !1 ? (function (D) {
                                    var R, L;

                                    function B() {
                                        return this.inputmask ? this.inputmask.opts.autoUnmask ? this.inputmask.unmaskedvalue() : C.getLastValidPosition.call(v) !== -1 || s.nullable !== !0 ? (this.inputmask.shadowRoot || this.ownerDocument).activeElement === this && s.clearMaskOnLostFocus ? (v.isRTL ? A.clearOptionalTail.call(v, C.getBuffer.call(v).slice()).reverse() : A.clearOptionalTail.call(v, C.getBuffer.call(v).slice())).join("") : R.call(this) : "" : R.call(this)
                                    }

                                    function q(H) {
                                        L.call(this, H), this.inputmask && (0, A.applyInputValue)(this, H)
                                    }

                                    if (!D.inputmask.__valueGet) {
                                        if (s.noValuePatching !== !0) {
                                            if (Object.getOwnPropertyDescriptor) {
                                                var $ = Object.getPrototypeOf ? Object.getOwnPropertyDescriptor(Object.getPrototypeOf(D), "value") : void 0;
                                                $ && $.get && $.set ? (R = $.get, L = $.set, Object.defineProperty(D, "value", {
                                                    get: B,
                                                    set: q,
                                                    configurable: !0
                                                })) : D.tagName.toLowerCase() !== "input" && (R = function () {
                                                    return this.textContent
                                                }, L = function (H) {
                                                    this.textContent = H
                                                }, Object.defineProperty(D, "value", {
                                                    get: B,
                                                    set: q,
                                                    configurable: !0
                                                }))
                                            } else document.__lookupGetter__ && D.__lookupGetter__("value") && (R = D.__lookupGetter__("value"), L = D.__lookupSetter__("value"), D.__defineGetter__("value", B), D.__defineSetter__("value", q));
                                            D.inputmask.__valueGet = R, D.inputmask.__valueSet = L
                                        }
                                        D.inputmask._valueGet = function (H) {
                                            return v.isRTL && H !== !0 ? R.call(this.el).split("").reverse().join("") : R.call(this.el)
                                        }, D.inputmask._valueSet = function (H, z) {
                                            L.call(this.el, H == null ? "" : z !== !0 && v.isRTL ? H.split("").reverse().join("") : H)
                                        }, R === void 0 && (R = function () {
                                            return this.value
                                        }, L = function (H) {
                                            this.value = H
                                        }, (function (H) {
                                            if (E.valHooks && (E.valHooks[H] === void 0 || E.valHooks[H].inputmaskpatch !== !0)) {
                                                var z = E.valHooks[H] && E.valHooks[H].get ? E.valHooks[H].get : function (w) {
                                                        return w.value
                                                    },
                                                    G = E.valHooks[H] && E.valHooks[H].set ? E.valHooks[H].set : function (w, F) {
                                                        return w.value = F, w
                                                    };
                                                E.valHooks[H] = {
                                                    get: function (w) {
                                                        if (w.inputmask) {
                                                            if (w.inputmask.opts.autoUnmask) return w.inputmask.unmaskedvalue();
                                                            var F = z(w);
                                                            return C.getLastValidPosition.call(v, void 0, void 0, w.inputmask.maskset.validPositions) !== -1 || s.nullable !== !0 ? F : ""
                                                        }
                                                        return z(w)
                                                    }, set: function (w, F) {
                                                        var X = G(w, F);
                                                        return w.inputmask && (0, A.applyInputValue)(w, F), X
                                                    }, inputmaskpatch: !0
                                                }
                                            }
                                        })(D.type), (function (H) {
                                            T.EventRuler.on(H, "mouseenter", (function () {
                                                var z = this, G = z.inputmask._valueGet(!0);
                                                G != (z.inputmask.isRTL ? C.getBuffer.call(z.inputmask).slice().reverse() : C.getBuffer.call(z.inputmask)).join("") && (0, A.applyInputValue)(z, G)
                                            }))
                                        })(D))
                                    }
                                })(m) : m.inputmask = void 0, _
                            })(P, k);
                            if (M !== !1) {
                                v.originalPlaceholder = P.placeholder, v.maxLength = P !== void 0 ? P.maxLength : void 0, v.maxLength === -1 && (v.maxLength = void 0), "inputMode" in P && P.getAttribute("inputmode") === null && (P.inputMode = k.inputmode, P.setAttribute("inputmode", k.inputmode)), M === !0 && (k.showMaskOnFocus = k.showMaskOnFocus && ["cc-number", "cc-exp"].indexOf(P.autocomplete) === -1, p.iphone && (k.insertModeVisual = !1, P.setAttribute("autocorrect", "off")), T.EventRuler.on(P, "submit", h.EventHandlers.submitEvent), T.EventRuler.on(P, "reset", h.EventHandlers.resetEvent), T.EventRuler.on(P, "blur", h.EventHandlers.blurEvent), T.EventRuler.on(P, "focus", h.EventHandlers.focusEvent), T.EventRuler.on(P, "invalid", h.EventHandlers.invalidEvent), T.EventRuler.on(P, "click", h.EventHandlers.clickEvent), T.EventRuler.on(P, "mouseleave", h.EventHandlers.mouseleaveEvent), T.EventRuler.on(P, "mouseenter", h.EventHandlers.mouseenterEvent), T.EventRuler.on(P, "paste", h.EventHandlers.pasteEvent), T.EventRuler.on(P, "cut", h.EventHandlers.cutEvent), T.EventRuler.on(P, "complete", k.oncomplete), T.EventRuler.on(P, "incomplete", k.onincomplete), T.EventRuler.on(P, "cleared", k.oncleared), k.inputEventOnly !== !0 && T.EventRuler.on(P, "keydown", h.EventHandlers.keyEvent), (p.mobile || k.inputEventOnly) && P.removeAttribute("maxLength"), T.EventRuler.on(P, "input", h.EventHandlers.inputFallBackEvent)), T.EventRuler.on(P, "setvalue", h.EventHandlers.setValueEvent), v.applyMaskHook === void 0 || v.applyMaskHook(), C.getBufferTemplate.call(v).join(""), v.undoValue = v._valueGet(!0);
                                var d = (P.inputmask.shadowRoot || P.ownerDocument).activeElement;
                                if (P.inputmask._valueGet(!0) !== "" || k.clearMaskOnLostFocus === !1 || d === P) {
                                    (0, A.applyInputValue)(P, P.inputmask._valueGet(!0), k);
                                    var O = C.getBuffer.call(v).slice();
                                    x.isComplete.call(v, O) === !1 && k.clearIncomplete && C.resetMaskSet.call(v, !1), k.clearMaskOnLostFocus && d !== P && (C.getLastValidPosition.call(v) === -1 ? O = [] : A.clearOptionalTail.call(v, O)), (k.clearMaskOnLostFocus === !1 || k.showMaskOnFocus && d === P || P.inputmask._valueGet(!0) !== "") && (0, A.writeBuffer)(P, O), d === P && C.caret.call(v, P, C.seekNext.call(v, C.getLastValidPosition.call(v)))
                                }
                            }
                        };
                        var p = f(9845), h = f(6030), T = f(9716), A = f(7760), C = f(8711), x = f(7215)
                    }, 9695: function (u, l) {
                        Object.defineProperty(l, "__esModule", {value: !0}), l.default = function (f, p, h, T) {
                            this.matches = [], this.openGroup = f || !1, this.alternatorGroup = !1, this.isGroup = f || !1, this.isOptional = p || !1, this.isQuantifier = h || !1, this.isAlternator = T || !1, this.quantifier = {
                                min: 1,
                                max: 1
                            }
                        }
                    }, 3194: function () {
                        Array.prototype.includes || Object.defineProperty(Array.prototype, "includes", {
                            value: function (u, l) {
                                if (this == null) throw new TypeError('"this" is null or not defined');
                                var f = Object(this), p = f.length >>> 0;
                                if (p === 0) return !1;
                                for (var h = 0 | l, T = Math.max(h >= 0 ? h : p - Math.abs(h), 0); T < p;) {
                                    if (f[T] === u) return !0;
                                    T++
                                }
                                return !1
                            }
                        })
                    }, 9302: function () {
                        var u = Function.bind.call(Function.call, Array.prototype.reduce),
                            l = Function.bind.call(Function.call, Object.prototype.propertyIsEnumerable),
                            f = Function.bind.call(Function.call, Array.prototype.concat), p = Object.keys;
                        Object.entries || (Object.entries = function (h) {
                            return u(p(h), (function (T, A) {
                                return f(T, typeof A == "string" && l(h, A) ? [[A, h[A]]] : [])
                            }), [])
                        })
                    }, 7149: function () {
                        function u(l) {
                            return u = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (f) {
                                return typeof f
                            } : function (f) {
                                return f && typeof Symbol == "function" && f.constructor === Symbol && f !== Symbol.prototype ? "symbol" : typeof f
                            }, u(l)
                        }

                        typeof Object.getPrototypeOf != "function" && (Object.getPrototypeOf = u("test".__proto__) === "object" ? function (l) {
                            return l.__proto__
                        } : function (l) {
                            return l.constructor.prototype
                        })
                    }, 4013: function () {
                        String.prototype.includes || (String.prototype.includes = function (u, l) {
                            return typeof l != "number" && (l = 0), !(l + u.length > this.length) && this.indexOf(u, l) !== -1
                        })
                    }, 8711: function (u, l, f) {
                        Object.defineProperty(l, "__esModule", {value: !0}), l.caret = function (E, M, d, O, m) {
                            var s, S = this, _ = this.opts;
                            if (M === void 0) return "selectionStart" in E && "selectionEnd" in E ? (M = E.selectionStart, d = E.selectionEnd) : h.default.getSelection ? (s = h.default.getSelection().getRangeAt(0)).commonAncestorContainer.parentNode !== E && s.commonAncestorContainer !== E || (M = s.startOffset, d = s.endOffset) : document.selection && document.selection.createRange && (d = (M = 0 - (s = document.selection.createRange()).duplicate().moveStart("character", -E.inputmask._valueGet().length)) + s.text.length), {
                                begin: O ? M : P.call(S, M),
                                end: O ? d : P.call(S, d)
                            };
                            if (Array.isArray(M) && (d = S.isRTL ? M[0] : M[1], M = S.isRTL ? M[1] : M[0]), M.begin !== void 0 && (d = S.isRTL ? M.begin : M.end, M = S.isRTL ? M.end : M.begin), typeof M == "number") {
                                M = O ? M : P.call(S, M), d = typeof (d = O ? d : P.call(S, d)) == "number" ? d : M;
                                var y = parseInt(((E.ownerDocument.defaultView || h.default).getComputedStyle ? (E.ownerDocument.defaultView || h.default).getComputedStyle(E, null) : E.currentStyle).fontSize) * d;
                                if (E.scrollLeft = y > E.scrollWidth ? y : 0, E.inputmask.caretPos = {
                                    begin: M,
                                    end: d
                                }, _.insertModeVisual && _.insertMode === !1 && M === d && (m || d++), E === (E.inputmask.shadowRoot || E.ownerDocument).activeElement) {
                                    if ("setSelectionRange" in E) E.setSelectionRange(M, d); else if (h.default.getSelection) {
                                        if (s = document.createRange(), E.firstChild === void 0 || E.firstChild === null) {
                                            var D = document.createTextNode("");
                                            E.appendChild(D)
                                        }
                                        s.setStart(E.firstChild, M < E.inputmask._valueGet().length ? M : E.inputmask._valueGet().length), s.setEnd(E.firstChild, d < E.inputmask._valueGet().length ? d : E.inputmask._valueGet().length), s.collapse(!0);
                                        var R = h.default.getSelection();
                                        R.removeAllRanges(), R.addRange(s)
                                    } else E.createTextRange && ((s = E.createTextRange()).collapse(!0), s.moveEnd("character", d), s.moveStart("character", M), s.select());
                                    E.inputmask.caretHook === void 0 || E.inputmask.caretHook.call(S, {
                                        begin: M,
                                        end: d
                                    })
                                }
                            }
                        }, l.determineLastRequiredPosition = function (E) {
                            var M, d, O = this, m = O.maskset, s = O.dependencyLib, S = x.call(O), _ = {},
                                y = m.validPositions[S], D = A.getMaskTemplate.call(O, !0, x.call(O), !0, !0),
                                R = D.length, L = y !== void 0 ? y.locator.slice() : void 0;
                            for (M = S + 1; M < D.length; M++) L = (d = A.getTestTemplate.call(O, M, L, M - 1)).locator.slice(), _[M] = s.extend(!0, {}, d);
                            var B = y && y.alternation !== void 0 ? y.locator[y.alternation] : void 0;
                            for (M = R - 1; M > S && ((d = _[M]).match.optionality || d.match.optionalQuantifier && d.match.newBlockMarker || B && (B !== _[M].locator[y.alternation] && d.match.static !== !0 || d.match.static === !0 && d.locator[y.alternation] && T.checkAlternationMatch.call(O, d.locator[y.alternation].toString().split(","), B.toString().split(",")) && A.getTests.call(O, M)[0].def !== "")) && D[M] === A.getPlaceholder.call(O, M, d.match); M--) R--;
                            return E ? {l: R, def: _[R] ? _[R].match : void 0} : R
                        }, l.determineNewCaretPosition = function (E, M, d) {
                            var O, m, s, S = this, _ = S.maskset, y = S.opts;
                            if (M && (S.isRTL ? E.end = E.begin : E.begin = E.end), E.begin === E.end) {
                                switch (d = d || y.positionCaretOnClick) {
                                    case"none":
                                        break;
                                    case"select":
                                        E = {begin: 0, end: C.call(S).length};
                                        break;
                                    case"ignore":
                                        E.end = E.begin = k.call(S, x.call(S));
                                        break;
                                    case"radixFocus":
                                        if (S.clicked > 1 && _.validPositions.length === 0) break;
                                        if ((function ($) {
                                            if (y.radixPoint !== "" && y.digits !== 0) {
                                                var H = _.validPositions;
                                                if (H[$] === void 0 || H[$].input === void 0) {
                                                    if ($ < k.call(S, -1)) return !0;
                                                    var z = C.call(S).indexOf(y.radixPoint);
                                                    if (z !== -1) {
                                                        for (var G = 0, w = H.length; G < w; G++) if (H[G] && z < G && H[G].input !== A.getPlaceholder.call(S, G)) return !1;
                                                        return !0
                                                    }
                                                }
                                            }
                                            return !1
                                        })(E.begin)) {
                                            var D = C.call(S).join("").indexOf(y.radixPoint);
                                            E.end = E.begin = y.numericInput ? k.call(S, D) : D;
                                            break
                                        }
                                    default:
                                        if (O = E.begin, m = x.call(S, O, !0), O <= (s = k.call(S, m !== -1 || v.call(S, 0) ? m : -1))) E.end = E.begin = v.call(S, O, !1, !0) ? O : k.call(S, O); else {
                                            var R = _.validPositions[m],
                                                L = A.getTestTemplate.call(S, s, R ? R.match.locator : void 0, R),
                                                B = A.getPlaceholder.call(S, s, L.match);
                                            if (B !== "" && C.call(S)[s] !== B && L.match.optionalQuantifier !== !0 && L.match.newBlockMarker !== !0 || !v.call(S, s, y.keepStatic, !0) && L.match.def === B) {
                                                var q = k.call(S, s);
                                                (O >= q || O === s) && (s = q)
                                            }
                                            E.end = E.begin = s
                                        }
                                }
                                return E
                            }
                        }, l.getBuffer = C, l.getBufferTemplate = function () {
                            var E = this.maskset;
                            return E._buffer === void 0 && (E._buffer = A.getMaskTemplate.call(this, !1, 1), E.buffer === void 0 && (E.buffer = E._buffer.slice())), E._buffer
                        }, l.getLastValidPosition = x, l.isMask = v, l.resetMaskSet = function (E) {
                            var M = this.maskset;
                            M.buffer = void 0, E !== !0 && (M.validPositions = [], M.p = 0), E === !1 && (M.tests = {}, M.jitOffset = {})
                        }, l.seekNext = k, l.seekPrevious = function (E, M) {
                            var d = this, O = E - 1;
                            if (E <= 0) return 0;
                            for (; O > 0 && (M === !0 && (A.getTest.call(d, O).match.newBlockMarker !== !0 || !v.call(d, O, void 0, !0)) || M !== !0 && !v.call(d, O, void 0, !0));) O--;
                            return O
                        }, l.translatePosition = P;
                        var p, h = (p = f(9380)) && p.__esModule ? p : {default: p}, T = f(7215), A = f(4713);

                        function C(E) {
                            var M = this, d = M.maskset;
                            return d.buffer !== void 0 && E !== !0 || (d.buffer = A.getMaskTemplate.call(M, !0, x.call(M), !0), d._buffer === void 0 && (d._buffer = d.buffer.slice())), d.buffer
                        }

                        function x(E, M, d) {
                            var O = this.maskset, m = -1, s = -1, S = d || O.validPositions;
                            E === void 0 && (E = -1);
                            for (var _ = 0, y = S.length; _ < y; _++) S[_] && (M || S[_].generatedInput !== !0) && (_ <= E && (m = _), _ >= E && (s = _));
                            return m === -1 || m === E ? s : s === -1 || E - m < s - E ? m : s
                        }

                        function v(E, M, d) {
                            var O = this, m = this.maskset, s = A.getTestTemplate.call(O, E).match;
                            if (s.def === "" && (s = A.getTest.call(O, E).match), s.static !== !0) return s.fn;
                            if (d === !0 && m.validPositions[E] !== void 0 && m.validPositions[E].generatedInput !== !0) return !0;
                            if (M !== !0 && E > -1) {
                                if (d) {
                                    var S = A.getTests.call(O, E);
                                    return S.length > 1 + (S[S.length - 1].match.def === "" ? 1 : 0)
                                }
                                var _ = A.determineTestTemplate.call(O, E, A.getTests.call(O, E)),
                                    y = A.getPlaceholder.call(O, E, _.match);
                                return _.match.def !== y
                            }
                            return !1
                        }

                        function k(E, M, d) {
                            var O = this;
                            d === void 0 && (d = !0);
                            for (var m = E + 1; A.getTest.call(O, m).match.def !== "" && (M === !0 && (A.getTest.call(O, m).match.newBlockMarker !== !0 || !v.call(O, m, void 0, !0)) || M !== !0 && !v.call(O, m, void 0, d));) m++;
                            return m
                        }

                        function P(E) {
                            var M = this.opts, d = this.el;
                            return !this.isRTL || typeof E != "number" || M.greedy && M.placeholder === "" || !d || (E = this._valueGet().length - E) < 0 && (E = 0), E
                        }
                    }, 4713: function (u, l, f) {
                        Object.defineProperty(l, "__esModule", {value: !0}), l.determineTestTemplate = P, l.getDecisionTaker = x, l.getMaskTemplate = function (O, m, s, S, _) {
                            var y = this, D = this.opts, R = this.maskset, L = D.greedy;
                            _ && D.greedy && (D.greedy = !1, y.maskset.tests = {}), m = m || 0;
                            var B, q, $, H, z = [], G = 0;
                            do {
                                if (O === !0 && R.validPositions[G]) q = ($ = _ && R.validPositions[G].match.optionality && R.validPositions[G + 1] === void 0 && (R.validPositions[G].generatedInput === !0 || R.validPositions[G].input == D.skipOptionalPartCharacter && G > 0) ? P.call(y, G, d.call(y, G, B, G - 1)) : R.validPositions[G]).match, B = $.locator.slice(), z.push(s === !0 ? $.input : s === !1 ? q.nativeDef : v.call(y, G, q)); else {
                                    q = ($ = k.call(y, G, B, G - 1)).match, B = $.locator.slice();
                                    var w = S !== !0 && (D.jitMasking !== !1 ? D.jitMasking : q.jit);
                                    (H = (H || R.validPositions[G - 1]) && q.static && q.def !== D.groupSeparator && q.fn === null) || w === !1 || w === void 0 || typeof w == "number" && isFinite(w) && w > G ? z.push(s === !1 ? q.nativeDef : v.call(y, z.length, q)) : H = !1
                                }
                                G++
                            } while (q.static !== !0 || q.def !== "" || m > G);
                            return z[z.length - 1] === "" && z.pop(), s === !1 && R.maskLength !== void 0 || (R.maskLength = G - 1), D.greedy = L, z
                        }, l.getPlaceholder = v, l.getTest = E, l.getTestTemplate = k, l.getTests = d, l.isSubsetOf = M;
                        var p, h = (p = f(2394)) && p.__esModule ? p : {default: p}, T = f(8711);

                        function A(O) {
                            return A = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (m) {
                                return typeof m
                            } : function (m) {
                                return m && typeof Symbol == "function" && m.constructor === Symbol && m !== Symbol.prototype ? "symbol" : typeof m
                            }, A(O)
                        }

                        function C(O, m) {
                            var s = (O.alternation != null ? O.mloc[x(O)] : O.locator).join("");
                            if (s !== "") for (s = s.split(":")[0]; s.length < m;) s += "0";
                            return s
                        }

                        function x(O) {
                            var m = O.locator[O.alternation];
                            return typeof m == "string" && m.length > 0 && (m = m.split(",")[0]), m !== void 0 ? m.toString() : ""
                        }

                        function v(O, m, s) {
                            var S = this, _ = this.opts, y = this.maskset;
                            if ((m = m || E.call(S, O).match).placeholder !== void 0 || s === !0) {
                                if (m.placeholder !== "" && m.static === !0 && m.generated !== !0) {
                                    var D = T.getLastValidPosition.call(S, O), R = T.seekNext.call(S, D);
                                    return (s ? O <= R : O < R) ? _.staticDefinitionSymbol && m.static ? m.nativeDef : m.def : typeof m.placeholder == "function" ? m.placeholder(_) : m.placeholder
                                }
                                return typeof m.placeholder == "function" ? m.placeholder(_) : m.placeholder
                            }
                            if (m.static === !0) {
                                if (O > -1 && y.validPositions[O] === void 0) {
                                    var L, B = d.call(S, O), q = [];
                                    if (typeof _.placeholder == "string" && B.length > 1 + (B[B.length - 1].match.def === "" ? 1 : 0)) {
                                        for (var $ = 0; $ < B.length; $++) if (B[$].match.def !== "" && B[$].match.optionality !== !0 && B[$].match.optionalQuantifier !== !0 && (B[$].match.static === !0 || L === void 0 || B[$].match.fn.test(L.match.def, y, O, !0, _) !== !1) && (q.push(B[$]), B[$].match.static === !0 && (L = B[$]), q.length > 1 && /[0-9a-bA-Z]/.test(q[0].match.def))) return _.placeholder.charAt(O % _.placeholder.length)
                                    }
                                }
                                return m.def
                            }
                            return A(_.placeholder) === "object" ? m.def : _.placeholder.charAt(O % _.placeholder.length)
                        }

                        function k(O, m, s) {
                            return this.maskset.validPositions[O] || P.call(this, O, d.call(this, O, m && m.slice(), s))
                        }

                        function P(O, m) {
                            var s = this.opts, S = 0, _ = (function (H, z) {
                                var G = 0, w = !1;
                                return z.forEach((function (F) {
                                    F.match.optionality && (G !== 0 && G !== F.match.optionality && (w = !0), (G === 0 || G > F.match.optionality) && (G = F.match.optionality))
                                })), G && (H == 0 || z.length == 1 ? G = 0 : w || (G = 0)), G
                            })(O, m);
                            O = O > 0 ? O - 1 : 0;
                            var y, D, R, L = C(E.call(this, O));
                            s.greedy && m.length > 1 && m[m.length - 1].match.def === "" && (S = 1);
                            for (var B = 0; B < m.length - S; B++) {
                                var q = m[B];
                                y = C(q, L.length);
                                var $ = Math.abs(y - L);
                                (q.unMatchedAlternationStopped !== !0 || m.filter((function (H) {
                                    return H.unMatchedAlternationStopped !== !0
                                })).length <= 1) && (D === void 0 || y !== "" && $ < D || R && !s.greedy && R.match.optionality && R.match.optionality - _ > 0 && R.match.newBlockMarker === "master" && (!q.match.optionality || q.match.optionality - _ < 1 || !q.match.newBlockMarker) || R && !s.greedy && R.match.optionalQuantifier && !q.match.optionalQuantifier) && (D = $, R = q)
                            }
                            return R
                        }

                        function E(O, m) {
                            var s = this.maskset;
                            return s.validPositions[O] ? s.validPositions[O] : (m || d.call(this, O))[0]
                        }

                        function M(O, m, s) {
                            function S(_) {
                                for (var y, D = [], R = -1, L = 0, B = _.length; L < B; L++) if (_.charAt(L) === "-") for (y = _.charCodeAt(L + 1); ++R < y;) D.push(String.fromCharCode(R)); else R = _.charCodeAt(L), D.push(_.charAt(L));
                                return D.join("")
                            }

                            return O.match.def === m.match.nativeDef || !(!(s.regex || O.match.fn instanceof RegExp && m.match.fn instanceof RegExp) || O.match.static === !0 || m.match.static === !0) && (m.match.fn.source === "." || S(m.match.fn.source.replace(/[[\]/]/g, "")).indexOf(S(O.match.fn.source.replace(/[[\]/]/g, ""))) !== -1)
                        }

                        function d(O, m, s) {
                            var S, _, y = this, D = this.dependencyLib, R = this.maskset, L = this.opts, B = this.el,
                                q = R.maskToken, $ = m ? s : 0, H = m ? m.slice() : [0], z = [], G = !1,
                                w = m ? m.join("") : "", F = !1;

                            function X(le, Z, oe, we) {
                                function me(ge, Te, Ce) {
                                    function te(ie, fe) {
                                        var xe = fe.matches.indexOf(ie) === 0;
                                        return xe || fe.matches.every((function (re, Ee) {
                                            return re.isQuantifier === !0 ? xe = te(ie, fe.matches[Ee - 1]) : Object.prototype.hasOwnProperty.call(re, "matches") && (xe = te(ie, re)), !xe
                                        })), xe
                                    }

                                    function $e(ie, fe, xe) {
                                        var re, Ee;
                                        if ((R.tests[ie] || R.validPositions[ie]) && (R.validPositions[ie] ? [R.validPositions[ie]] : R.tests[ie]).every((function (Fe, Qe) {
                                            if (Fe.mloc[fe]) return re = Fe, !1;
                                            var Ft = xe !== void 0 ? xe : Fe.alternation,
                                                Ve = Fe.locator[Ft] !== void 0 ? Fe.locator[Ft].toString().indexOf(fe) : -1;
                                            return (Ee === void 0 || Ve < Ee) && Ve !== -1 && (re = Fe, Ee = Ve), !0
                                        })), re) {
                                            var Me = re.locator[re.alternation],
                                                Le = re.mloc[fe] || re.mloc[Me] || re.locator;
                                            return Le[Le.length - 1].toString().indexOf(":") !== -1 && Le.pop(), Le.slice((xe !== void 0 ? xe : re.alternation) + 1)
                                        }
                                        return xe !== void 0 ? $e(ie, fe) : void 0
                                    }

                                    function rt(ie, fe) {
                                        return ie.match.static === !0 && fe.match.static !== !0 && fe.match.fn.test(ie.match.def, R, O, !1, L, !1)
                                    }

                                    function ut(ie, fe) {
                                        var xe = ie.alternation,
                                            re = fe === void 0 || xe <= fe.alternation && ie.locator[xe].toString().indexOf(fe.locator[xe]) === -1;
                                        if (!re && xe > fe.alternation) {
                                            for (var Ee = 0; Ee < xe; Ee++) if (ie.locator[Ee] !== fe.locator[Ee]) {
                                                xe = Ee, re = !0;
                                                break
                                            }
                                        }
                                        return !!re && (function (Me) {
                                            ie.mloc = ie.mloc || {};
                                            var Le = ie.locator[Me];
                                            if (Le !== void 0) {
                                                if (typeof Le == "string" && (Le = Le.split(",")[0]), ie.mloc[Le] === void 0 && (ie.mloc[Le] = ie.locator.slice(), ie.mloc[Le].push(":".concat(ie.alternation))), fe !== void 0) {
                                                    for (var Fe in fe.mloc) typeof Fe == "string" && (Fe = parseInt(Fe.split(",")[0])), ie.mloc[Fe + 0] = fe.mloc[Fe];
                                                    ie.locator[Me] = Object.keys(ie.mloc).join(",")
                                                }
                                                return ie.alternation > Me && (ie.alternation = Me), !0
                                            }
                                            return ie.alternation = void 0, !1
                                        })(xe)
                                    }

                                    function ye(ie, fe) {
                                        if (ie.locator.length !== fe.locator.length) return !1;
                                        for (var xe = ie.alternation + 1; xe < ie.locator.length; xe++) if (ie.locator[xe] !== fe.locator[xe]) return !1;
                                        return !0
                                    }

                                    if ($ > O + L._maxTestPos) throw new Error("Inputmask: There is probably an error in your mask definition or in the code. Create an issue on github with an example of the mask you are using. ".concat(R.mask));
                                    if ($ === O && ge.matches === void 0) {
                                        if (z.push({
                                            match: ge,
                                            locator: Te.reverse(),
                                            cd: w,
                                            mloc: {}
                                        }), !ge.optionality || Ce !== void 0 || !(L.definitions && L.definitions[ge.nativeDef] && L.definitions[ge.nativeDef].optional || h.default.prototype.definitions[ge.nativeDef] && h.default.prototype.definitions[ge.nativeDef].optional)) return !0;
                                        G = !0, $ = O
                                    } else if (ge.matches !== void 0) {
                                        if (ge.isGroup && Ce !== ge) return (function () {
                                            if (ge = me(le.matches[le.matches.indexOf(ge) + 1], Te, Ce)) return !0
                                        })();
                                        if (ge.isOptional) return (function () {
                                            var ie = ge, fe = z.length;
                                            if (ge = X(ge, Z, Te, Ce), z.length > 0) {
                                                if (z.forEach((function (xe, re) {
                                                    re >= fe && (xe.match.optionality = xe.match.optionality ? xe.match.optionality + 1 : 1)
                                                })), S = z[z.length - 1].match, Ce !== void 0 || !te(S, ie)) return ge;
                                                G = !0, $ = O
                                            }
                                        })();
                                        if (ge.isAlternator) return (function () {
                                            function ie(Bt) {
                                                for (var kt, gt = Bt.matches[0].matches ? Bt.matches[0].matches.length : 1, dr = 0; dr < Bt.matches.length && gt === (kt = Bt.matches[dr].matches ? Bt.matches[dr].matches.length : 1); dr++) ;
                                                return gt !== kt
                                            }

                                            y.hasAlternator = !0;
                                            var fe, xe = ge, re = [], Ee = z.slice(), Me = Te.length,
                                                Le = Z.length > 0 ? Z.shift() : -1;
                                            if (Le === -1 || typeof Le == "string") {
                                                var Fe, Qe = $, Ft = Z.slice(), Ve = [];
                                                if (typeof Le == "string") Ve = Le.split(","); else for (Fe = 0; Fe < xe.matches.length; Fe++) Ve.push(Fe.toString());
                                                if (R.excludes[O] !== void 0) {
                                                    for (var or = Ve.slice(), pe = 0, Ae = R.excludes[O].length; pe < Ae; pe++) {
                                                        var je = R.excludes[O][pe].toString().split(":");
                                                        Te.length == je[1] && Ve.splice(Ve.indexOf(je[0]), 1)
                                                    }
                                                    Ve.length === 0 && (delete R.excludes[O], Ve = or)
                                                }
                                                (L.keepStatic === !0 || isFinite(parseInt(L.keepStatic)) && Qe >= L.keepStatic) && (Ve = Ve.slice(0, 1));
                                                for (var We = 0; We < Ve.length; We++) {
                                                    Fe = parseInt(Ve[We]), z = [], Z = typeof Le == "string" && $e($, Fe, Me) || Ft.slice();
                                                    var qe = xe.matches[Fe];
                                                    if (qe && me(qe, [Fe].concat(Te), Ce)) ge = !0; else if (We === 0 && (F = ie(xe)), qe && qe.matches && qe.matches.length > xe.matches[0].matches.length) break;
                                                    fe = z.slice(), $ = Qe, z = [];
                                                    for (var Ne = 0; Ne < fe.length; Ne++) {
                                                        var Ze = fe[Ne], _t = !1;
                                                        Ze.alternation = Ze.alternation || Me, ut(Ze);
                                                        for (var Dt = 0; Dt < re.length; Dt++) {
                                                            var dt = re[Dt];
                                                            if (typeof Le != "string" || Ze.alternation !== void 0 && Ve.includes(Ze.locator[Ze.alternation].toString())) {
                                                                if (Ze.match.nativeDef === dt.match.nativeDef) {
                                                                    _t = !0, ut(dt, Ze);
                                                                    break
                                                                }
                                                                if (M(Ze, dt, L)) {
                                                                    ut(Ze, dt) && (_t = !0, re.splice(re.indexOf(dt), 0, Ze));
                                                                    break
                                                                }
                                                                if (M(dt, Ze, L)) {
                                                                    ut(dt, Ze);
                                                                    break
                                                                }
                                                                if (rt(Ze, dt)) {
                                                                    ye(Ze, dt) || B.inputmask.userOptions.keepStatic !== void 0 ? ut(Ze, dt) && (_t = !0, re.splice(re.indexOf(dt), 0, Ze)) : L.keepStatic = !0;
                                                                    break
                                                                }
                                                                if (rt(dt, Ze)) {
                                                                    ut(dt, Ze);
                                                                    break
                                                                }
                                                            }
                                                        }
                                                        _t || re.push(Ze)
                                                    }
                                                }
                                                z = Ee.concat(re), $ = O, G = z.length > 0 && F, ge = re.length > 0 && !F, F && G && !ge && z.forEach((function (Bt, kt) {
                                                    Bt.unMatchedAlternationStopped = !0
                                                })), Z = Ft.slice()
                                            } else ge = me(xe.matches[Le] || le.matches[Le], [Le].concat(Te), Ce);
                                            if (ge) return !0
                                        })();
                                        if (ge.isQuantifier && Ce !== le.matches[le.matches.indexOf(ge) - 1]) return (function () {
                                            for (var ie = ge, fe = !1, xe = Z.length > 0 ? Z.shift() : 0; xe < (isNaN(ie.quantifier.max) ? xe + 1 : ie.quantifier.max) && $ <= O; xe++) {
                                                var re = le.matches[le.matches.indexOf(ie) - 1];
                                                if (ge = me(re, [xe].concat(Te), re)) {
                                                    if (z.forEach((function (Ee, Me) {
                                                        (S = W(re, Ee.match) ? Ee.match : z[z.length - 1].match).optionalQuantifier = xe >= ie.quantifier.min, S.jit = (xe + 1) * (re.matches.indexOf(S) + 1) > ie.quantifier.jit, S.optionalQuantifier && te(S, re) && (G = !0, $ = O, L.greedy && R.validPositions[O - 1] == null && xe > ie.quantifier.min && ["*", "+"].indexOf(ie.quantifier.max) != -1 && (z.pop(), w = void 0), fe = !0, ge = !1), !fe && S.jit && (R.jitOffset[O] = re.matches.length - re.matches.indexOf(S))
                                                    })), fe) break;
                                                    return !0
                                                }
                                            }
                                        })();
                                        if (ge = X(ge, Z, Te, Ce)) return !0
                                    } else $++
                                }

                                for (var ce = Z.length > 0 ? Z.shift() : 0; ce < le.matches.length; ce++) if (le.matches[ce].isQuantifier !== !0) {
                                    var ne = me(le.matches[ce], [ce].concat(oe), we);
                                    if (ne && $ === O) return ne;
                                    if ($ > O) break
                                }
                            }

                            function W(le, Z) {
                                var oe = le.matches.indexOf(Z) != -1;
                                return oe || le.matches.forEach((function (we, me) {
                                    we.matches === void 0 || oe || (oe = W(we, Z))
                                })), oe
                            }

                            if (O > -1) {
                                if (m === void 0) {
                                    for (var Q, ae = O - 1; (Q = R.validPositions[ae] || R.tests[ae]) === void 0 && ae > -1;) ae--;
                                    Q !== void 0 && ae > -1 && (H = (function (le, Z) {
                                        var oe, we = [];
                                        return Array.isArray(Z) || (Z = [Z]), Z.length > 0 && (Z[0].alternation === void 0 || L.keepStatic === !0 ? (we = P.call(y, le, Z.slice()).locator.slice()).length === 0 && (we = Z[0].locator.slice()) : Z.forEach((function (me) {
                                            me.def !== "" && (we.length === 0 ? (oe = me.alternation, we = me.locator.slice()) : me.locator[oe] && we[oe].toString().indexOf(me.locator[oe]) === -1 && (we[oe] += "," + me.locator[oe]))
                                        }))), we
                                    })(ae, Q), w = H.join(""), $ = ae)
                                }
                                if (R.tests[O] && R.tests[O][0].cd === w) return R.tests[O];
                                for (var K = H.shift(); K < q.length && !(X(q[K], H, [K]) && $ === O || $ > O); K++) ;
                            }
                            return (z.length === 0 || G) && z.push({
                                match: {
                                    fn: null,
                                    static: !0,
                                    optionality: !1,
                                    casing: null,
                                    def: "",
                                    placeholder: ""
                                }, locator: F && z.filter((function (le) {
                                    return le.unMatchedAlternationStopped !== !0
                                })).length === 0 ? [0] : [], mloc: {}, cd: w
                            }), m !== void 0 && R.tests[O] ? _ = D.extend(!0, [], z) : (R.tests[O] = D.extend(!0, [], z), _ = R.tests[O]), z.forEach((function (le) {
                                le.match.optionality = le.match.defOptionality || !1
                            })), _
                        }
                    }, 7215: function (u, l, f) {
                        Object.defineProperty(l, "__esModule", {value: !0}), l.alternate = C, l.checkAlternationMatch = function (m, s, S) {
                            for (var _, y = this.opts.greedy ? s : s.slice(0, 1), D = !1, R = S !== void 0 ? S.split(",") : [], L = 0; L < R.length; L++) (_ = m.indexOf(R[L])) !== -1 && m.splice(_, 1);
                            for (var B = 0; B < m.length; B++) if (y.includes(m[B])) {
                                D = !0;
                                break
                            }
                            return D
                        }, l.handleRemove = function (m, s, S, _, y) {
                            var D = this, R = this.maskset, L = this.opts;
                            if ((L.numericInput || D.isRTL) && (s === h.keys.Backspace ? s = h.keys.Delete : s === h.keys.Delete && (s = h.keys.Backspace), D.isRTL)) {
                                var B = S.end;
                                S.end = S.begin, S.begin = B
                            }
                            var q, $ = T.getLastValidPosition.call(D, void 0, !0);
                            S.end >= T.getBuffer.call(D).length && $ >= S.end && (S.end = $ + 1), s === h.keys.Backspace ? S.end - S.begin < 1 && (S.begin = T.seekPrevious.call(D, S.begin)) : s === h.keys.Delete && S.begin === S.end && (S.end = T.isMask.call(D, S.end, !0, !0) ? S.end + 1 : T.seekNext.call(D, S.end) + 1), (q = O.call(D, S)) !== !1 && ((_ !== !0 && L.keepStatic !== !1 || L.regex !== null && A.getTest.call(D, S.begin).match.def.indexOf("|") !== -1) && C.call(D, !0), _ !== !0 && (R.p = s === h.keys.Delete ? S.begin + q : S.begin, R.p = T.determineNewCaretPosition.call(D, {
                                begin: R.p,
                                end: R.p
                            }, !1, L.insertMode === !1 && s === h.keys.Backspace ? "none" : void 0).begin))
                        }, l.isComplete = v, l.isSelection = k, l.isValid = P, l.refreshFromBuffer = M, l.revalidateMask = O;
                        var p = f(6030), h = f(2839), T = f(8711), A = f(4713);

                        function C(m, s, S, _, y, D) {
                            var R = this, L = this.dependencyLib, B = this.opts, q = R.maskset;
                            if (!R.hasAlternator) return !1;
                            var $, H, z, G, w, F, X, W, Q, ae, K, le = L.extend(!0, [], q.validPositions),
                                Z = L.extend(!0, {}, q.tests), oe = !1, we = !1,
                                me = y !== void 0 ? y : T.getLastValidPosition.call(R);
                            if (D && (ae = D.begin, K = D.end, D.begin > D.end && (ae = D.end, K = D.begin)), me === -1 && y === void 0) $ = 0, H = (G = A.getTest.call(R, $)).alternation; else for (; me >= 0; me--) if ((z = q.validPositions[me]) && z.alternation !== void 0) {
                                if (me <= (m || 0) && G && G.locator[z.alternation] !== z.locator[z.alternation]) break;
                                $ = me, H = q.validPositions[$].alternation, G = z
                            }
                            if (H !== void 0) {
                                X = parseInt($), q.excludes[X] = q.excludes[X] || [], m !== !0 && q.excludes[X].push((0, A.getDecisionTaker)(G) + ":" + G.alternation);
                                var ce = [], ne = -1;
                                for (w = X; X < T.getLastValidPosition.call(R, void 0, !0) + 1; w++) ne === -1 && m <= w && s !== void 0 && (ce.push(s), ne = ce.length - 1), (F = q.validPositions[X]) && F.generatedInput !== !0 && (D === void 0 || w < ae || w >= K) && ce.push(F.input), q.validPositions.splice(X, 1);
                                for (ne === -1 && s !== void 0 && (ce.push(s), ne = ce.length - 1); q.excludes[X] !== void 0 && q.excludes[X].length < 10;) {
                                    for (q.tests = {}, T.resetMaskSet.call(R, !0), oe = !0, w = 0; w < ce.length && (W = oe.caret || B.insertMode == 0 && W != null ? T.seekNext.call(R, W) : T.getLastValidPosition.call(R, void 0, !0) + 1, Q = ce[w], oe = P.call(R, W, Q, !1, _, !0)); w++) w === ne && (we = oe), m == 1 && oe && (we = {caretPos: w});
                                    if (oe) break;
                                    if (T.resetMaskSet.call(R), G = A.getTest.call(R, X), q.validPositions = L.extend(!0, [], le), q.tests = L.extend(!0, {}, Z), !q.excludes[X]) {
                                        we = C.call(R, m, s, S, _, X - 1, D);
                                        break
                                    }
                                    if (G.alternation != null) {
                                        var ge = (0, A.getDecisionTaker)(G);
                                        if (q.excludes[X].indexOf(ge + ":" + G.alternation) !== -1) {
                                            we = C.call(R, m, s, S, _, X - 1, D);
                                            break
                                        }
                                        for (q.excludes[X].push(ge + ":" + G.alternation), w = X; w < T.getLastValidPosition.call(R, void 0, !0) + 1; w++) q.validPositions.splice(X)
                                    } else delete q.excludes[X]
                                }
                            }
                            return we && B.keepStatic === !1 || delete q.excludes[X], we
                        }

                        function x(m, s, S) {
                            var _ = this.opts, y = this.maskset;
                            switch (_.casing || s.casing) {
                                case"upper":
                                    m = m.toUpperCase();
                                    break;
                                case"lower":
                                    m = m.toLowerCase();
                                    break;
                                case"title":
                                    var D = y.validPositions[S - 1];
                                    m = S === 0 || D && D.input === String.fromCharCode(h.keyCode.Space) ? m.toUpperCase() : m.toLowerCase();
                                    break;
                                default:
                                    if (typeof _.casing == "function") {
                                        var R = Array.prototype.slice.call(arguments);
                                        R.push(y.validPositions), m = _.casing.apply(this, R)
                                    }
                            }
                            return m
                        }

                        function v(m) {
                            var s = this, S = this.opts, _ = this.maskset;
                            if (typeof S.isComplete == "function") return S.isComplete(m, S);
                            if (S.repeat !== "*") {
                                var y = !1, D = T.determineLastRequiredPosition.call(s, !0), R = D.l;
                                if (D.def === void 0 || D.def.newBlockMarker || D.def.optionality || D.def.optionalQuantifier) {
                                    y = !0;
                                    for (var L = 0; L <= R; L++) {
                                        var B = A.getTestTemplate.call(s, L).match;
                                        if (B.static !== !0 && _.validPositions[L] === void 0 && (B.optionality === !1 || B.optionality === void 0 || B.optionality && B.newBlockMarker == 0) && (B.optionalQuantifier === !1 || B.optionalQuantifier === void 0) || B.static === !0 && B.def != "" && m[L] !== A.getPlaceholder.call(s, L, B)) {
                                            y = !1;
                                            break
                                        }
                                    }
                                }
                                return y
                            }
                        }

                        function k(m) {
                            var s = this.opts.insertMode ? 0 : 1;
                            return this.isRTL ? m.begin - m.end > s : m.end - m.begin > s
                        }

                        function P(m, s, S, _, y, D, R) {
                            var L = this, B = this.dependencyLib, q = this.opts, $ = L.maskset;
                            S = S === !0;
                            var H = m;

                            function z(oe) {
                                if (oe !== void 0) {
                                    if (oe.remove !== void 0 && (Array.isArray(oe.remove) || (oe.remove = [oe.remove]), oe.remove.sort((function (me, ce) {
                                        return L.isRTL ? me.pos - ce.pos : ce.pos - me.pos
                                    })).forEach((function (me) {
                                        O.call(L, {begin: me, end: me + 1})
                                    })), oe.remove = void 0), oe.insert !== void 0 && (Array.isArray(oe.insert) || (oe.insert = [oe.insert]), oe.insert.sort((function (me, ce) {
                                        return L.isRTL ? ce.pos - me.pos : me.pos - ce.pos
                                    })).forEach((function (me) {
                                        me.c !== "" && P.call(L, me.pos, me.c, me.strict === void 0 || me.strict, me.fromIsValid !== void 0 ? me.fromIsValid : _)
                                    })), oe.insert = void 0), oe.refreshFromBuffer && oe.buffer) {
                                        var we = oe.refreshFromBuffer;
                                        M.call(L, we === !0 ? we : we.start, we.end, oe.buffer), oe.refreshFromBuffer = void 0
                                    }
                                    oe.rewritePosition !== void 0 && (H = oe.rewritePosition, oe = !0)
                                }
                                return oe
                            }

                            function G(oe, we, me) {
                                var ce = !1;
                                return A.getTests.call(L, oe).every((function (ne, ge) {
                                    var Te = ne.match;
                                    if (T.getBuffer.call(L, !0), (ce = (!Te.jit || $.validPositions[T.seekPrevious.call(L, oe)] !== void 0) && (Te.fn != null ? Te.fn.test(we, $, oe, me, q, k.call(L, m)) : (we === Te.def || we === q.skipOptionalPartCharacter) && Te.def !== "" && {
                                        c: A.getPlaceholder.call(L, oe, Te, !0) || Te.def,
                                        pos: oe
                                    })) !== !1) {
                                        var Ce = ce.c !== void 0 ? ce.c : we, te = oe;
                                        return Ce = Ce === q.skipOptionalPartCharacter && Te.static === !0 ? A.getPlaceholder.call(L, oe, Te, !0) || Te.def : Ce, (ce = z(ce)) !== !0 && ce.pos !== void 0 && ce.pos !== oe && (te = ce.pos), ce !== !0 && ce.pos === void 0 && ce.c === void 0 || O.call(L, m, B.extend({}, ne, {input: x.call(L, Ce, Te, te)}), _, te) === !1 && (ce = !1), !1
                                    }
                                    return !0
                                })), ce
                            }

                            m.begin !== void 0 && (H = L.isRTL ? m.end : m.begin);
                            var w = !0, F = B.extend(!0, [], $.validPositions);
                            if (q.keepStatic === !1 && $.excludes[H] !== void 0 && y !== !0 && _ !== !0) for (var X = H; X < (L.isRTL ? m.begin : m.end); X++) $.excludes[X] !== void 0 && ($.excludes[X] = void 0, delete $.tests[X]);
                            if (typeof q.preValidation == "function" && _ !== !0 && D !== !0 && (w = z(w = q.preValidation.call(L, T.getBuffer.call(L), H, s, k.call(L, m), q, $, m, S || y))), w === !0) {
                                if (w = G(H, s, S), (!S || _ === !0) && w === !1 && D !== !0) {
                                    var W = $.validPositions[H];
                                    if (!W || W.match.static !== !0 || W.match.def !== s && s !== q.skipOptionalPartCharacter) {
                                        if (q.insertMode || $.validPositions[T.seekNext.call(L, H)] === void 0 || m.end > H) {
                                            var Q = !1;
                                            if ($.jitOffset[H] && $.validPositions[T.seekNext.call(L, H)] === void 0 && (w = P.call(L, H + $.jitOffset[H], s, !0, !0)) !== !1 && (y !== !0 && (w.caret = H), Q = !0), m.end > H && ($.validPositions[H] = void 0), !Q && !T.isMask.call(L, H, q.keepStatic && H === 0)) {
                                                for (var ae = H + 1, K = T.seekNext.call(L, H, !1, H !== 0); ae <= K; ae++) if ((w = G(ae, s, S)) !== !1) {
                                                    w = d.call(L, H, w.pos !== void 0 ? w.pos : ae) || w, H = ae;
                                                    break
                                                }
                                            }
                                        }
                                    } else w = {caret: T.seekNext.call(L, H)}
                                }
                                L.hasAlternator && y !== !0 && !S && (y = !0, w === !1 && q.keepStatic && (v.call(L, T.getBuffer.call(L)) || H === 0) ? w = C.call(L, H, s, S, _, void 0, m) : (k.call(L, m) && $.tests[H] && $.tests[H].length > 1 && q.keepStatic || w == 1 && q.numericInput !== !0 && $.tests[H] && $.tests[H].length > 1 && T.getLastValidPosition.call(L, void 0, !0) > H) && (w = C.call(L, !0))), w === !0 && (w = {pos: H})
                            }
                            if (typeof q.postValidation == "function" && _ !== !0 && D !== !0) {
                                var le = q.postValidation.call(L, T.getBuffer.call(L, !0), m.begin !== void 0 ? L.isRTL ? m.end : m.begin : m, s, w, q, $, S, R);
                                le !== void 0 && (w = le === !0 ? w : le)
                            }
                            w && w.pos === void 0 && (w.pos = H), w === !1 || D === !0 ? (T.resetMaskSet.call(L, !0), $.validPositions = B.extend(!0, [], F)) : d.call(L, void 0, H, !0);
                            var Z = z(w);
                            return L.maxLength !== void 0 && T.getBuffer.call(L).length > L.maxLength && !_ && (T.resetMaskSet.call(L, !0), $.validPositions = B.extend(!0, [], F), Z = !1), Z
                        }

                        function E(m, s, S) {
                            for (var _ = this.maskset, y = !1, D = A.getTests.call(this, m), R = 0; R < D.length; R++) {
                                if (D[R].match && (D[R].match.nativeDef === s.match[S.shiftPositions ? "def" : "nativeDef"] && (!S.shiftPositions || !s.match.static) || D[R].match.nativeDef === s.match.nativeDef || S.regex && !D[R].match.static && D[R].match.fn.test(s.input, _, m, !1, S))) {
                                    y = !0;
                                    break
                                }
                                if (D[R].match && D[R].match.def === s.match.nativeDef) {
                                    y = void 0;
                                    break
                                }
                            }
                            return y === !1 && _.jitOffset[m] !== void 0 && (y = E.call(this, m + _.jitOffset[m], s, S)), y
                        }

                        function M(m, s, S) {
                            var _, y, D = this, R = this.maskset, L = this.opts, B = this.dependencyLib,
                                q = L.skipOptionalPartCharacter, $ = D.isRTL ? S.slice().reverse() : S;
                            if (L.skipOptionalPartCharacter = "", m === !0) T.resetMaskSet.call(D, !1), m = 0, s = S.length, y = T.determineNewCaretPosition.call(D, {
                                begin: 0,
                                end: 0
                            }, !1).begin; else {
                                for (_ = m; _ < s; _++) R.validPositions.splice(m, 0);
                                y = m
                            }
                            var H = new B.Event("keypress");
                            for (_ = m; _ < s; _++) {
                                H.key = $[_].toString(), D.ignorable = !1;
                                var z = p.EventHandlers.keypressEvent.call(D, H, !0, !1, !1, y);
                                z !== !1 && z !== void 0 && (y = z.forwardPosition)
                            }
                            L.skipOptionalPartCharacter = q
                        }

                        function d(m, s, S) {
                            var _ = this, y = this.maskset, D = this.dependencyLib;
                            if (m === void 0) for (m = s - 1; m > 0 && !y.validPositions[m]; m--) ;
                            for (var R = m; R < s; R++) if (y.validPositions[R] === void 0 && !T.isMask.call(_, R, !1) && (R == 0 ? A.getTest.call(_, R) : y.validPositions[R - 1])) {
                                var L = A.getTests.call(_, R).slice();
                                L[L.length - 1].match.def === "" && L.pop();
                                var B, q = A.determineTestTemplate.call(_, R, L);
                                if (q && (q.match.jit !== !0 || q.match.newBlockMarker === "master" && (B = y.validPositions[R + 1]) && B.match.optionalQuantifier === !0) && ((q = D.extend({}, q, {input: A.getPlaceholder.call(_, R, q.match, !0) || q.match.def})).generatedInput = !0, O.call(_, R, q, !0), S !== !0)) {
                                    var $ = y.validPositions[s].input;
                                    return y.validPositions[s] = void 0, P.call(_, s, $, !0, !0)
                                }
                            }
                        }

                        function O(m, s, S, _) {
                            var y = this, D = this.maskset, R = this.opts, L = this.dependencyLib;

                            function B(Z, oe, we) {
                                var me = oe[Z];
                                if (me !== void 0 && me.match.static === !0 && me.match.optionality !== !0 && (oe[0] === void 0 || oe[0].alternation === void 0)) {
                                    var ce = we.begin <= Z - 1 ? oe[Z - 1] && oe[Z - 1].match.static === !0 && oe[Z - 1] : oe[Z - 1],
                                        ne = we.end > Z + 1 ? oe[Z + 1] && oe[Z + 1].match.static === !0 && oe[Z + 1] : oe[Z + 1];
                                    return ce && ne
                                }
                                return !1
                            }

                            var q = 0, $ = m.begin !== void 0 ? m.begin : m, H = m.end !== void 0 ? m.end : m, z = !0;
                            if (m.begin > m.end && ($ = m.end, H = m.begin), _ = _ !== void 0 ? _ : $, S === void 0 && ($ !== H || R.insertMode && D.validPositions[_] !== void 0 || s === void 0 || s.match.optionalQuantifier || s.match.optionality)) {
                                var G, w = L.extend(!0, [], D.validPositions),
                                    F = T.getLastValidPosition.call(y, void 0, !0);
                                D.p = $;
                                var X = k.call(y, m) ? $ : _;
                                for (G = F; G >= X; G--) D.validPositions.splice(G, 1), s === void 0 && delete D.tests[G + 1];
                                var W, Q, ae = _, K = ae;
                                for (s && (D.validPositions[_] = L.extend(!0, {}, s), K++, ae++), w[H] == null && D.jitOffset[H] && (H += D.jitOffset[H] + 1), G = s ? H : H - 1; G <= F; G++) {
                                    if ((W = w[G]) !== void 0 && W.generatedInput !== !0 && (G >= H || G >= $ && B(G, w, {
                                        begin: $,
                                        end: H
                                    }))) {
                                        for (; A.getTest.call(y, K).match.def !== "";) {
                                            if ((Q = E.call(y, K, W, R)) !== !1 || W.match.def === "+") {
                                                W.match.def === "+" && T.getBuffer.call(y, !0);
                                                var le = P.call(y, K, W.input, W.match.def !== "+", !0);
                                                if (z = le !== !1, ae = (le.pos || K) + 1, !z && Q) break
                                            } else z = !1;
                                            if (z) {
                                                s === void 0 && W.match.static && G === m.begin && q++;
                                                break
                                            }
                                            if (!z && T.getBuffer.call(y), K > D.maskLength) break;
                                            K++
                                        }
                                        A.getTest.call(y, K).match.def == "" && (z = !1), K = ae
                                    }
                                    if (!z) break
                                }
                                if (!z) return D.validPositions = L.extend(!0, [], w), T.resetMaskSet.call(y, !0), !1
                            } else s && A.getTest.call(y, _).match.cd === s.match.cd && (D.validPositions[_] = L.extend(!0, {}, s));
                            return T.resetMaskSet.call(y, !0), q
                        }
                    }
                }, r = {};

                function i(u) {
                    var l = r[u];
                    if (l !== void 0) return l.exports;
                    var f = r[u] = {exports: {}};
                    return t[u](f, f.exports, i), f.exports
                }

                var a = {};
                return (function () {
                    var u = a;
                    Object.defineProperty(u, "__esModule", {value: !0}), u.default = void 0, i(7149), i(3194), i(9302), i(4013), i(3851), i(219), i(207), i(5296);
                    var l, f = (l = i(2394)) && l.__esModule ? l : {default: l};
                    u.default = f.default
                })(), a
            })()
        }))
    })(mu)), mu.exports
}

var hw = pw();
const gw = nh(hw);
Ei.registerPlugin(st);
var vw = document.querySelector("input[type=tel]"), mw = new gw("+9 (999) 999-9999");
mw.mask(vw);

function yw(n, e) {
    const t = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let r = 0;
    const i = setInterval(() => {
        n.textContent = e.split("").map((a, u) => u < r ? e[u] : t[Math.floor(Math.random() * t.length)]).join(""), r >= e.length && clearInterval(i), r += 1 / 3
    }, 50)
}

document.querySelector(".about") && document.querySelectorAll(".about-attr .item span").forEach((e, t) => {
    const r = e.textContent;
    e.textContent = "", setTimeout(() => {
        yw(e, r)
    }, t * 300)
});
const ju = new Ag({autoRaf: !1, lerp: .1, smoothTouch: !1}),
    Lc = new Ag({autoRaf: !1, lerp: .1, smoothTouch: !1, wrapper: document.querySelector(".header__menu")});

function kv(n) {
    ju.raf(n), document.querySelector(".header__menu.opened") && Lc.raf(n), requestAnimationFrame(kv)
}

requestAnimationFrame(kv);
let Wl = 0, Ap = !1;
const _w = 5, bw = 50;
ju.on("scroll", ({scroll: n}) => {
    st.update();
    const e = document.querySelector(".header");
    Math.abs(n - Wl) > _w && (Ap = n > Wl, Wl = n), Ap && n > bw ? e.classList.add("back") : e.classList.remove("back")
});
document.addEventListener("DOMContentLoaded", () => {
    const n = document.querySelector(".celebrities-splide");
    n && new za(n, {type: "loop", perMove: 1, pagination: !1, arrows: !1, autoplay: !0, interval: 3e3}).mount();
    const e = document.querySelector(".team-splide");
    e && new za(e, {
        rewind: true,
        perPage: 4,
        perMove: 1,
        pagination: !1,
        gap: "50px",
        breakpoints: {1024: {gap: "26rem"}, 620: {gap: "24rem", perPage: 2}}
    }).mount();
    const t = document.querySelector(".offers__splide");
    t && new za(t, {
        type: "loop",
        perPage: 2,
        perMove: 1,
        autoplay: !0,
        interval: 5e3,
        pagination: !1,
        arrows: !1
    }).mount()
});
const ww = Ei.utils.toArray(".transform-item");
ww.forEach(n => {
    const e = n.querySelector("img, video");
    e && Ei.to(e, {
        yPercent: 10,
        duration: 1,
        ease: "expo.InOut",
        scrollTrigger: {trigger: n, start: "top bottom", end: "+=200%", scrub: !0}
    })
});
Yr(".header-menu-open").on("click", function () {
    const n = Yr(".header__menu"), e = !n.hasClass("opened");
    n.toggleClass("opened"), Yr(this).toggleClass("opened"), e ? ju.stop() : ju.start()
});
Yr(".accordion").on("click", function () {
    Yr(this).toggleClass("open"), setTimeout(() => {
        Lc.resize(), Lc.raf(0)
    }, 300)
});
document.querySelectorAll("img[data-src]").forEach(n => {
    new IntersectionObserver((t, r) => {
        t.forEach(i => {
            i.isIntersecting && (n.src = n.dataset.src, n.removeAttribute("data-src"), r.unobserve(n))
        })
    }, {rootMargin: "400px 0px", threshold: 0}).observe(n)
});
const xw = document.querySelectorAll(".work, .services-frame-item, .project-wrap .item, .our-services-item, .reels-preview"),
    Sw = new Map, kw = 2;

function Gl(n) {
    return new Promise(e => {
        n.readyState >= 3 ? n.play().then(e).catch(e) : n.addEventListener("canplaythrough", () => n.play().then(e).catch(e), {once: !0})
    })
}

function Pp(n, e, t) {
    const r = t.closest(".services-frame-item, .our-services-item");
    r ? n.style.display = "flex" : n.style.opacity = "1", e && e.length && e.forEach(i => {
        r && (i.style.display = "none"), i.style.opacity = "0"
    })
}

function Tw(n, e, t) {
    const r = t.closest(".services-frame-item, .our-services-item");
    r ? n.style.display = "none" : n.style.opacity = "0", e && e.length && e.forEach(i => {
        r && (i.style.display = "flex"), i.style.opacity = "1"
    })
}

function Ew(n, e, t) {
    t.closest(".services-frame-item, .our-services-item") && (n.style.display = "none", e.style.display = "flex"), n && (n.style.opacity = "0"), e && (e.style.opacity = "1")
}

function Ow(n, e, t) {
    t.closest(".services-frame-item, .our-services-item") && (n.style.display = "flex", e.style.display = "none"), n && (n.style.opacity = "1"), e && (e.style.opacity = "0")
}

function Cw(n) {
    const e = n.querySelectorAll(".preview-video, .services-video"),
        t = n.querySelectorAll(".preview-image, .preview-image-after"), r = n.querySelector(".preview-image"),
        i = n.querySelector(".preview-image-after"), a = e.length > 0, u = i !== null;
    if (!a && !u) return;
    let l = null;
    const f = new Map;
    if (a) e.forEach(p => {
        const T = p.querySelector("source")?.dataset.src,
            A = p.closest(".work, .services-frame-item, .item, .project-wrap, .our-services-item, .reels-preview");
        A.closest(".services-frame-item, .our-services-item") ? p.style.display = "none" : p.style.opacity = "0", t.length && t.forEach(k => k.style.opacity = "1"), T && !p.src && (p.src = T, Sw.set(T, p), p.load(), p.muted = !0, p.currentTime = 0, Gl(p).then(() => setTimeout(() => {
            p.pause(), p.currentTime = 0
        }, kw * 1e3)));
        const x = k => {
            if (l && l !== k && v(l), k.readyState >= 3) Gl(k), Pp(k, t, A), l = k; else {
                const P = () => {
                    Gl(k), Pp(k, t, A), l = k
                }, E = f.get(k);
                E && k.removeEventListener("canplay", E), k.addEventListener("canplay", P, {once: !0}), f.set(k, P)
            }
        }, v = k => {
            if (!k) return;
            k.pause(), k.currentTime = 0, Tw(k, t, A);
            const P = f.get(k);
            P && (k.removeEventListener("canplay", P), f.delete(k)), l === k && (l = null)
        };
        n.addEventListener("mouseenter", () => x(e[0])), n.addEventListener("mouseleave", () => v(l))
    }); else if (u) {
        const p = r.closest(".work, .services-frame-item, .item, .project-wrap, .our-services-item, .reels-preview"),
            h = p.closest(".services-frame-item, .our-services-item");
        r && (r.style.opacity = "1"), i && (i.style.opacity = "0"), h && (i.style.display = "none"), n.addEventListener("mouseenter", () => Ew(r, i, p)), n.addEventListener("mouseleave", () => Ow(r, i, p))
    }
}
let AboutNumber = document.querySelectorAll('.about-attr .item div')
AboutNumber.forEach((item,index) => {
    let str = item.textContent
    item.textContent = '';
    let splitText = str.split('');
    splitText.forEach((strItem, strIndex)=> {

        let div = document.createElement('div');
        let divWrap = document.createElement('div')
        divWrap.classList.add('animate-number-wrap')
        div.classList.add('animate-number')
        item.appendChild(div);
        div.appendChild(divWrap)
        if (strItem == '+') {
            div.textContent = strItem;
            return;
        }

        let finalNumber = parseInt(strItem);

        // Создаем 3 случайных числа + финальное исходное
        for (let i = 0; i < 3; i++){
            let span = document.createElement('span')
            span.classList.add('animate-number-element')
            // Генерируем случайные числа от 0 до 9, но не равные финальному
            let randomNum;
            do {
                randomNum = Math.floor(Math.random() * 10);
            } while (randomNum === finalNumber);
            span.textContent = randomNum;
            divWrap.appendChild(span);
        }

        // Добавляем финальное значение (исходное число)
        let finalSpan = document.createElement('span')
        finalSpan.classList.add('animate-number-element')
        finalSpan.textContent = strItem;
        divWrap.appendChild(finalSpan);

        let hieght = divWrap.firstElementChild.clientHeight
        div.style.height = `${hieght}px`;
        div.style.overflow = 'hidden';
    })
})

let isDesktop = window.innerWidth > 1024;
let AnimateNumber = document.querySelectorAll('.animate-number-wrap')
function AnimateNumberGsap() {
    AnimateNumber.forEach((number, index) => {
        Ei.to(number, {
            yPercent: -300,
            duration: 1,
            delay: index * 0.2,
            stagger: {
                each: 0.1,
                from: 'center',
                ease: 'power2.inOut',
            }
        })
    })
}

xw.forEach(Cw);
let isPriorityVideoLoaded = false;
let isPageReady = false;

if (document.querySelector('.preloader')) {
    function isMobileDevice() {
        return /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    }

    function tryStartAnimation() {
        if (isPriorityVideoLoaded && isPageReady) {
            runPreloaderAnimation();
        }
    }

    function checkPreloaderLoad() {
        const priorityVideo = document.querySelector('.showreel__body-video');

        let timeoutReached = false;

        const forceStart = () => {
            if (!timeoutReached) return;
            isPriorityVideoLoaded = true;
            tryStartAnimation();
        };

        setTimeout(() => {
            timeoutReached = true;
            if (!isPriorityVideoLoaded) {
                console.warn('Timeout reached → продолжаем без видео');
                forceStart();
            }
        }, 7000);

        if (priorityVideo) {
            if (priorityVideo.readyState >= 4) {
                isPriorityVideoLoaded = true;
                tryStartAnimation();
            } else {
                try {
                    priorityVideo.load();
                } catch (e) {}
                const videoHandler = () => {
                    isPriorityVideoLoaded = true;
                    tryStartAnimation();
                    priorityVideo.removeEventListener('canplaythrough', videoHandler);
                    priorityVideo.removeEventListener('error', videoHandler);
                };
                priorityVideo.addEventListener('canplaythrough', videoHandler);
                priorityVideo.addEventListener('error', videoHandler);

                if (isMobileDevice() && priorityVideo.readyState === 0) {
                    setTimeout(() => {
                        if (!isPriorityVideoLoaded) {
                            console.warn('iOS video load issue → запускаем без него');
                            isPriorityVideoLoaded = true;
                            tryStartAnimation();
                        }
                    }, 4000);
                }
            }
        } else {
            // если видео нет — запускаем сразу
            isPriorityVideoLoaded = true;
            tryStartAnimation();
        }
    }

    // Ждём полной загрузки страницы (DOM + ресурсы)
    window.addEventListener('load', () => {
        isPageReady = true;
        tryStartAnimation();
    });

    let widthText = isDesktop ? 600 : 300;

    function runPreloaderAnimation() {
        const tl = Ei.timeline({ defaults: { ease: 'power2.inOut' } });
        tl.to('.last-text', {
            clipPath: 'inset(0 0% 0 0)',
            duration: 1,
            ease: 'power1',
        });
        tl.to('.preloader', {
            opacity: 0,
            duration: 0.8,
            delay: 0.5,
            onComplete: () => {
                document.querySelector('.preloader').style.display = 'none';
                document.querySelector('.main-title').classList.add('animated');
                document.querySelector('.header').classList.remove('back');

                setTimeout(() => {
                    AnimateNumberGsap();
                    ScrollAnimation();
                    if (document.querySelector('.anim-services')){
                        document.querySelector('.anim-services').classList.add('animate')
                    }
                    if (document.querySelector('.anim-works')){
                        document.querySelector('.anim-works').classList.add('animate')
                    }
                }, 500)
            }
        });
    }

    checkPreloaderLoad();
}

const Qs = document.querySelector(".showreel__body-wrap"), Dp = document.querySelector(".showreel__body-video");
Qs && window.innerWidth > 1024 && (Ei.to(document.body, {
    background: "#242323",
    scrollTrigger: {trigger: Qs, scrub: !0, start: "top +=30%", end: "+=30%"}
}), Dp && Ei.to(Dp, {
    yPercent: -27,
    scale: .85,
    ease: "power1",
    duration: 1,
    scrollTrigger: {trigger: Qs, scrub: !0, start: "top +=30%", end: "+=40%"}
}), Ei.to(document.body, {
    scrollTrigger: {
        trigger: Qs,
        scrub: !0,
        start: "top +=30%",
        end: "+=200%",
        pin: !0,
        pinSpacer: !1
    }
}));

function Nc() {
    const n = document.getElementById("marqueeContainer"), e = document.querySelectorAll(".showreel-partners-stroke");
    if (!n || e.length === 0) return;
    const t = e[0].scrollWidth, r = n.parentElement.offsetWidth, i = parseFloat(getComputedStyle(n).gap) || 0,
        u = -((t + i) / r * 100);
    let l = document.getElementById("dynamic-marquee");
    l || (l = document.createElement("style"), l.id = "dynamic-marquuee", document.head.appendChild(l)), l.innerHTML = `
        @keyframes animPartners {
            0% { 
                transform: translateX(0);
            }
            95% {
            }
            100% { 
                transform: translateX(${u}%);
            }
        }
        
        .stroke {
            animation-fill-mode: both;
        }
    `, n.style.animation = "none", setTimeout(() => {
        n.style.animation = ""
    }, 10)
}

document.getElementById("marqueeContainer")?.addEventListener("animationiteration", function () {
    this.style.opacity = "1"
});
let Rp;

function Aw() {
    clearTimeout(Rp), Rp = setTimeout(Nc, 250)
}

document.addEventListener("DOMContentLoaded", function () {
    setTimeout(Nc, 1e3), Nc()
});
window.addEventListener("resize", Aw);
document.addEventListener("DOMContentLoaded", function () {
    const forms = document.querySelectorAll('.feedback-form');

    if (!forms.length) return;

    forms.forEach(form => {
        const submitBtn = form.querySelector('.form-action-send, .send-btn');
        const tooltips = [];

        function showMessage(text, type = "success") {
            Toastify({
                text: text,
                duration: 4000,
                gravity: "top",
                position: "right",
                close: true,
                stopOnFocus: true,
                backgroundColor: "linear-gradient(90deg, rgba(243, 243, 243, 0.1) 0, rgba(233, 233, 233, 0.01) 100%)",
                style: {
                    "mix-blend-mode": "difference",
                    "border-radius": "12px",
                    "box-shadow": "none",
                    border: "1px solid rgba(254, 254, 254, 0.1019607843)",
                    gap: "16px"
                }
            }).showToast();
        }

        // Безопасная функция создания тултипа
        function createTooltip(element, content) {
            if (typeof tippy !== 'undefined') {
                return tippy(element, {
                    content: content,
                    placement: "top",
                    animation: "fade",
                    arrow: true,
                    theme: "custom",
                    trigger: "manual",
                    name: element.name
                });
            } else {
                // Fallback - просто показываем alert или консоль
                console.warn('Tippy not available for:', element.name, content);
                return {
                    show: () => {},
                    hide: () => {},
                    destroy: () => {}
                };
            }
        }

        // Валидация при клике на кнопку
        if (submitBtn) {
            submitBtn.addEventListener('click', function (e) {
                const inputs = form.querySelectorAll('input[name="name"], input[name="email"], input[name="whatsapp"], input[name="message"]');

                inputs.forEach(input => {
                    const fieldName = input.getAttribute('name');
                    const tooltip = tooltips.find(t => t.props?.name === fieldName);

                    if (input.value.trim() === "") {
                        input.classList.add('error');
                        if (tooltip && tooltip.show) tooltip.show();
                    } else {
                        input.classList.remove('error');
                        if (tooltip && tooltip.hide) tooltip.hide();
                    }
                });
            });
        }

        // Обработка отправки формы
        form.addEventListener('submit', async function (e) {
            e.preventDefault();

            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = "Sending...";
            }

            try {
                const formData = new FormData(form);

                if (!formData.get('honeypot')) {
                    formData.append('honeypot', '');
                }

                const response = await fetch(form.action, {
                    method: "POST",
                    headers: {
                        "X-Requested-With": "XMLHttpRequest",
                        "Accept": "application/json",
                    },
                    body: formData
                });

                const result = await response.json();

                if (result.success) {
                    showMessage(result.message || "Message sent successfully 🎉", "success");
                    form.reset();

                    const inputs = form.querySelectorAll('input');
                    inputs.forEach(input => input.classList.remove('error'));

                    tooltips.forEach(tooltip => {
                        if (tooltip && tooltip.hide) tooltip.hide();
                    });
                } else {
                    showMessage(result.message || "There was an error sending your message ❌", "error");
                    if (result.errors) {
                        showErrors(result.errors, form, tooltips);
                    }
                }
            } catch (error) {
                console.error("Form submission error:", error);
                showMessage("Network error. Please try again.", "error");
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = `
                        <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M1.5 17.9998L17.5 1.05859" stroke="#242323" stroke-width="2" stroke-linejoin="round" />
                            <path d="M1.5 1.05859L17.5 1.05859L17.5 17.9998" stroke="#242323" stroke-width="2" />
                        </svg>
                        Send
                    `;
                }
            }
        });

        function showErrors(errors, currentForm, currentTooltips) {
            // Очищаем старые тултипы
            currentTooltips.forEach(tooltip => {
                if (tooltip && tooltip.destroy) tooltip.destroy();
            });
            currentTooltips.length = 0;

            for (const fieldName in errors) {
                const input = currentForm.querySelector(`[name="${fieldName}"]`);
                if (input) {
                    input.classList.add('error');

                    const tooltip = createTooltip(input, errors[fieldName][0]);
                    currentTooltips.push(tooltip);

                    if (tooltip && tooltip.show) {
                        tooltip.show();
                    }
                }
            }
        }
    });
});


let orderWindow = document.querySelector('.order');
let OpenOrder = document.querySelectorAll('.order-open')
let CloseOrder = document.querySelectorAll('.close-order')
OpenOrder.forEach((item, index) => {
    item.addEventListener('click', function (){
        document.querySelector('.order').style.display = 'flex';
    })
})
CloseOrder.forEach((item, index) => {
    item.addEventListener('click', function (){
        document.querySelector('.order').style.display = 'none';
    })
})

let SkillsAccord = document.querySelectorAll('.skills-main-list .list-item')

SkillsAccord.forEach((item, index) => {
    item.addEventListener('click', function() {
        // Если у текущего элемента уже есть класс current
        if (item.classList.contains('current')) {
            // Закрываем текущий элемент
            item.classList.remove('current')
        } else {
            // Убираем класс у всех элементов
            SkillsAccord.forEach(otherItem => {
                otherItem.classList.remove('current')
            })
            // Добавляем класс только к нажатому элементу
            item.classList.add('current')
        }
    })
})



// Gsap Scroll Anim
function ScrollAnimation() {
    function handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("elem_anim");
                observer.unobserve(entry.target);
            }
        });
    }

    const observerOptions = {
        threshold: 0.5,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    const animatableElements = document.querySelectorAll(
        "[class*='anim-']:not(.elem_anim)"
    );

    animatableElements.forEach(element => {
        observer.observe(element);
    });
}

// Проверка на слайдеры

if (document.querySelector('.team')) {
    let sliders = document.querySelectorAll('.team_slide');
    console.log(sliders.length)
    if (sliders.length <= 4){
        document.querySelector('.team-arrows').classList.add('none');
    }
}

if (document.querySelector('.eu_sliders')) {
    let euSlider = new za('.eu_sliders', {
        type: 'loop',
        perPage: 1,
        perMove: 1,
    })
    euSlider.mount()
}