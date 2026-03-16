var wt = Object.freeze,
    rr = Object.defineProperty;
var St = (e, t) => wt(rr(e, "raw", {
    value: wt(t || e.slice())
}));

function ws() {
    import.meta.url,
        import ("_").catch(() => 1);
    async function* e() {}
}
var Re = !1,
    De = !1,
    N = [],
    je = -1;

function ir(e) {
    sr(e)
}

function sr(e) {
    N.includes(e) || N.push(e), or()
}

function Vt(e) {
    let t = N.indexOf(e);
    t !== -1 && t > je && N.splice(t, 1)
}

function or() {
    !De && !Re && (Re = !0, queueMicrotask(ar))
}

function ar() {
    Re = !1, De = !0;
    for (let e = 0; e < N.length; e++) N[e](), je = e;
    N.length = 0, je = -1, De = !1
}
var G, U, X, Ut, Le = !0;

function cr(e) {
    Le = !1, e(), Le = !0
}

function lr(e) {
    G = e.reactive, X = e.release, U = t => e.effect(t, {
        scheduler: n => {
            Le ? ir(n) : n()
        }
    }), Ut = e.raw
}

function Et(e) {
    U = e
}

function ur(e) {
    let t = () => {};
    return [s => {
        let r = U(s);
        return e._x_effects || (e._x_effects = new Set, e._x_runEffects = () => {
            e._x_effects.forEach(i => i())
        }), e._x_effects.add(r), t = () => {
            r !== void 0 && (e._x_effects.delete(r), X(r))
        }, r
    }, () => {
        t()
    }]
}

function Ht(e, t) {
    let n = !0,
        s, r = U(() => {
            let i = e();
            JSON.stringify(i), n ? s = i : queueMicrotask(() => {
                t(i, s), s = i
            }), n = !1
        });
    return () => X(r)
}

function ie(e, t, n = {}) {
    e.dispatchEvent(new CustomEvent(t, {
        detail: n,
        bubbles: !0,
        composed: !0,
        cancelable: !0
    }))
}

function $(e, t) {
    if (typeof ShadowRoot == "function" && e instanceof ShadowRoot) {
        Array.from(e.children).forEach(r => $(r, t));
        return
    }
    let n = !1;
    if (t(e, () => n = !0), n) return;
    let s = e.firstElementChild;
    for (; s;) $(s, t), s = s.nextElementSibling
}

function A(e, ...t) {
    console.warn("Alpine Warning: ".concat(e), ...t)
}
var Ct = !1;

function fr() {
    Ct && A("Alpine has already been initialized on this page. Calling Alpine.start() more than once can cause problems."), Ct = !0, document.body || A("Unable to initialize. Trying to load Alpine before `<body>` is available. Did you forget to add `defer` in Alpine's `<script>` tag?"), ie(document, "alpine:init"), ie(document, "alpine:initializing"), st(), hr(t => I(t, $)), nt(t => tt(t)), tn((t, n) => {
        lt(t, n).forEach(s => s())
    });
    let e = t => !Se(t.parentElement, !0);
    Array.from(document.querySelectorAll(Jt().join(","))).filter(e).forEach(t => {
        I(t)
    }), ie(document, "alpine:initialized")
}
var et = [],
    qt = [];

function Wt() {
    return et.map(e => e())
}

function Jt() {
    return et.concat(qt).map(e => e())
}

function Yt(e) {
    et.push(e)
}

function Gt(e) {
    qt.push(e)
}

function Se(e, t = !1) {
    return ae(e, n => {
        if ((t ? Jt() : Wt()).some(r => n.matches(r))) return !0
    })
}

function ae(e, t) {
    if (e) {
        if (t(e)) return e;
        if (e._x_teleportBack && (e = e._x_teleportBack), !!e.parentElement) return ae(e.parentElement, t)
    }
}

function dr(e) {
    return Wt().some(t => e.matches(t))
}
var Xt = [];

function pr(e) {
    Xt.push(e)
}

function I(e, t = $, n = () => {}) {
    Or(() => {
        t(e, (s, r) => {
            n(s, r), Xt.forEach(i => i(s, r)), lt(s, s.attributes).forEach(i => i()), s._x_ignore && r()
        })
    })
}

function tt(e, t = $) {
    t(e, n => {
        rn(n), _r(n)
    })
}
var Zt = [],
    Qt = [],
    en = [];

function hr(e) {
    en.push(e)
}

function nt(e, t) {
    typeof t == "function" ? (e._x_cleanups || (e._x_cleanups = []), e._x_cleanups.push(t)) : (t = e, Qt.push(t))
}

function tn(e) {
    Zt.push(e)
}

function nn(e, t, n) {
    e._x_attributeCleanups || (e._x_attributeCleanups = {}), e._x_attributeCleanups[t] || (e._x_attributeCleanups[t] = []), e._x_attributeCleanups[t].push(n)
}

function rn(e, t) {
    e._x_attributeCleanups && Object.entries(e._x_attributeCleanups).forEach(([n, s]) => {
        (t === void 0 || t.includes(n)) && (s.forEach(r => r()), delete e._x_attributeCleanups[n])
    })
}

function _r(e) {
    if (e._x_cleanups)
        for (; e._x_cleanups.length;) e._x_cleanups.pop()()
}
var rt = new MutationObserver(at),
    it = !1;

function st() {
    rt.observe(document, {
        subtree: !0,
        childList: !0,
        attributes: !0,
        attributeOldValue: !0
    }), it = !0
}

function sn() {
    gr(), rt.disconnect(), it = !1
}
var ee = [];

function gr() {
    let e = rt.takeRecords();
    ee.push(() => e.length > 0 && at(e));
    let t = ee.length;
    queueMicrotask(() => {
        if (ee.length === t)
            for (; ee.length > 0;) ee.shift()()
    })
}

function b(e) {
    if (!it) return e();
    sn();
    let t = e();
    return st(), t
}
var ot = !1,
    be = [];

function yr() {
    ot = !0
}

function vr() {
    ot = !1, at(be), be = []
}

function at(e) {
    if (ot) {
        be = be.concat(e);
        return
    }
    let t = new Set,
        n = new Set,
        s = new Map,
        r = new Map;
    for (let i = 0; i < e.length; i++)
        if (!e[i].target._x_ignoreMutationObserver && (e[i].type === "childList" && (e[i].addedNodes.forEach(o => o.nodeType === 1 && t.add(o)), e[i].removedNodes.forEach(o => o.nodeType === 1 && n.add(o))), e[i].type === "attributes")) {
            let o = e[i].target,
                a = e[i].attributeName,
                c = e[i].oldValue,
                l = () => {
                    s.has(o) || s.set(o, []), s.get(o).push({
                        name: a,
                        value: o.getAttribute(a)
                    })
                },
                u = () => {
                    r.has(o) || r.set(o, []), r.get(o).push(a)
                };
            o.hasAttribute(a) && c === null ? l() : o.hasAttribute(a) ? (u(), l()) : u()
        }
    r.forEach((i, o) => {
        rn(o, i)
    }), s.forEach((i, o) => {
        Zt.forEach(a => a(o, i))
    });
    for (let i of n) t.has(i) || (Qt.forEach(o => o(i)), tt(i));
    t.forEach(i => {
        i._x_ignoreSelf = !0, i._x_ignore = !0
    });
    for (let i of t) n.has(i) || i.isConnected && (delete i._x_ignoreSelf, delete i._x_ignore, en.forEach(o => o(i)), i._x_ignore = !0, i._x_ignoreSelf = !0);
    t.forEach(i => {
        delete i._x_ignoreSelf, delete i._x_ignore
    }), t = null, n = null, s = null, r = null
}

function on(e) {
    return le(J(e))
}

function ce(e, t, n) {
    return e._x_dataStack = [t, ...J(n || e)], () => {
        e._x_dataStack = e._x_dataStack.filter(s => s !== t)
    }
}

function J(e) {
    return e._x_dataStack ? e._x_dataStack : typeof ShadowRoot == "function" && e instanceof ShadowRoot ? J(e.host) : e.parentNode ? J(e.parentNode) : []
}

function le(e) {
    return new Proxy({
        objects: e
    }, xr)
}
var xr = {
    ownKeys({
        objects: e
    }) {
        return Array.from(new Set(e.flatMap(t => Object.keys(t))))
    },
    has({
        objects: e
    }, t) {
        return t == Symbol.unscopables ? !1 : e.some(n => Object.prototype.hasOwnProperty.call(n, t) || Reflect.has(n, t))
    },
    get({
        objects: e
    }, t, n) {
        return t == "toJSON" ? br : Reflect.get(e.find(s => Reflect.has(s, t)) || {}, t, n)
    },
    set({
        objects: e
    }, t, n, s) {
        const r = e.find(o => Object.prototype.hasOwnProperty.call(o, t)) || e[e.length - 1],
            i = Object.getOwnPropertyDescriptor(r, t);
        return i != null && i.set && (i != null && i.get) ? Reflect.set(r, t, n, s) : Reflect.set(r, t, n)
    }
};

function br() {
    return Reflect.ownKeys(this).reduce((t, n) => (t[n] = Reflect.get(this, n), t), {})
}

function an(e) {
    let t = s => typeof s == "object" && !Array.isArray(s) && s !== null,
        n = (s, r = "") => {
            Object.entries(Object.getOwnPropertyDescriptors(s)).forEach(([i, {
                value: o,
                enumerable: a
            }]) => {
                if (a === !1 || o === void 0 || typeof o == "object" && o !== null && o.__v_skip) return;
                let c = r === "" ? i : "".concat(r, ".").concat(i);
                typeof o == "object" && o !== null && o._x_interceptor ? s[i] = o.initialize(e, c, i) : t(o) && o !== s && !(o instanceof Element) && n(o, c)
            })
        };
    return n(e)
}

function cn(e, t = () => {}) {
    let n = {
        initialValue: void 0,
        _x_interceptor: !0,
        initialize(s, r, i) {
            return e(this.initialValue, () => mr(s, r), o => Fe(s, r, o), r, i)
        }
    };
    return t(n), s => {
        if (typeof s == "object" && s !== null && s._x_interceptor) {
            let r = n.initialize.bind(n);
            n.initialize = (i, o, a) => {
                let c = s.initialize(i, o, a);
                return n.initialValue = c, r(i, o, a)
            }
        } else n.initialValue = s;
        return n
    }
}

function mr(e, t) {
    return t.split(".").reduce((n, s) => n[s], e)
}

function Fe(e, t, n) {
    if (typeof t == "string" && (t = t.split(".")), t.length === 1) e[t[0]] = n;
    else {
        if (t.length === 0) throw error;
        return e[t[0]] || (e[t[0]] = {}), Fe(e[t[0]], t.slice(1), n)
    }
}
var ln = {};

function O(e, t) {
    ln[e] = t
}

function Ne(e, t) {
    return Object.entries(ln).forEach(([n, s]) => {
        let r = null;

        function i() {
            if (r) return r; {
                let [o, a] = _n(t);
                return r = {
                    interceptor: cn,
                    ...o
                }, nt(t, a), r
            }
        }
        Object.defineProperty(e, "$".concat(n), {
            get() {
                return s(t, i())
            },
            enumerable: !1
        })
    }), e
}

function wr(e, t, n, ...s) {
    try {
        return n(...s)
    } catch (r) {
        oe(r, e, t)
    }
}

function oe(e, t, n = void 0) {
    e = Object.assign(e != null ? e : {
        message: "No error message given."
    }, {
        el: t,
        expression: n
    }), console.warn("Alpine Expression Error: ".concat(e.message, "\n\n").concat(n ? 'Expression: "' + n + '"\n\n' : ""), t), setTimeout(() => {
        throw e
    }, 0)
}
var ve = !0;

function un(e) {
    let t = ve;
    ve = !1;
    let n = e();
    return ve = t, n
}

function z(e, t, n = {}) {
    let s;
    return E(e, t)(r => s = r, n), s
}

function E(...e) {
    return fn(...e)
}
var fn = dn;

function Sr(e) {
    fn = e
}

function dn(e, t) {
    let n = {};
    Ne(n, e);
    let s = [n, ...J(e)],
        r = typeof t == "function" ? Er(s, t) : Ar(s, t, e);
    return wr.bind(null, e, t, r)
}

function Er(e, t) {
    return (n = () => {}, {
        scope: s = {},
        params: r = []
    } = {}) => {
        let i = t.apply(le([s, ...e]), r);
        me(n, i)
    }
}
var Ie = {};

function Cr(e, t) {
    if (Ie[e]) return Ie[e];
    let n = Object.getPrototypeOf(async function() {}).constructor,
        s = /^[\n\s]*if.*\(.*\)/.test(e.trim()) || /^(let|const)\s/.test(e.trim()) ? "(async()=>{ ".concat(e, " })()") : e,
        i = (() => {
            try {
                let o = new n(["__self", "scope"], "with (scope) { __self.result = ".concat(s, " }; __self.finished = true; return __self.result;"));
                return Object.defineProperty(o, "name", {
                    value: "[Alpine] ".concat(e)
                }), o
            } catch (o) {
                return oe(o, t, e), Promise.resolve()
            }
        })();
    return Ie[e] = i, i
}

function Ar(e, t, n) {
    let s = Cr(t, n);
    return (r = () => {}, {
        scope: i = {},
        params: o = []
    } = {}) => {
        s.result = void 0, s.finished = !1;
        let a = le([i, ...e]);
        if (typeof s == "function") {
            let c = s(s, a).catch(l => oe(l, n, t));
            s.finished ? (me(r, s.result, a, o, n), s.result = void 0) : c.then(l => {
                me(r, l, a, o, n)
            }).catch(l => oe(l, n, t)).finally(() => s.result = void 0)
        }
    }
}

function me(e, t, n, s, r) {
    if (ve && typeof t == "function") {
        let i = t.apply(n, s);
        i instanceof Promise ? i.then(o => me(e, o, n, s)).catch(o => oe(o, r, t)) : e(i)
    } else typeof t == "object" && t instanceof Promise ? t.then(i => e(i)) : e(t)
}
var ct = "x-";

function Z(e = "") {
    return ct + e
}

function Tr(e) {
    ct = e
}
var ze = {},
    Kt;

function y(e, t) {
    return ze[e] = t, {
        before(n) {
            if (!ze[n]) {
                console.warn(String.raw(Kt || (Kt = St(["Cannot find directive `", "`. `", "` will use the default order of execution"], ["Cannot find directive \\`", "\\`. \\`", "\\` will use the default order of execution"])), n, e));
                return
            }
            const s = F.indexOf(n);
            F.splice(s >= 0 ? s : F.indexOf("DEFAULT"), 0, e)
        }
    }
}

function lt(e, t, n) {
    if (t = Array.from(t), e._x_virtualDirectives) {
        let i = Object.entries(e._x_virtualDirectives).map(([a, c]) => ({
                name: a,
                value: c
            })),
            o = pn(i);
        i = i.map(a => o.find(c => c.name === a.name) ? {
            name: "x-bind:".concat(a.name),
            value: '"'.concat(a.value, '"')
        } : a), t = t.concat(i)
    }
    let s = {};
    return t.map(vn((i, o) => s[i] = o)).filter(bn).map(Ir(s, n)).sort(Br).map(i => Mr(e, i))
}

function pn(e) {
    return Array.from(e).map(vn()).filter(t => !bn(t))
}
var Ke = !1,
    re = new Map,
    hn = Symbol();

function Or(e) {
    Ke = !0;
    let t = Symbol();
    hn = t, re.set(t, []);
    let n = () => {
            for (; re.get(t).length;) re.get(t).shift()();
            re.delete(t)
        },
        s = () => {
            Ke = !1, n()
        };
    e(n), s()
}

function _n(e) {
    let t = [],
        n = a => t.push(a),
        [s, r] = ur(e);
    return t.push(r), [{
        Alpine: ue,
        effect: s,
        cleanup: n,
        evaluateLater: E.bind(E, e),
        evaluate: z.bind(z, e)
    }, () => t.forEach(a => a())]
}

function Mr(e, t) {
    let n = () => {},
        s = ze[t.type] || n,
        [r, i] = _n(e);
    nn(e, t.original, i);
    let o = () => {
        e._x_ignore || e._x_ignoreSelf || (s.inline && s.inline(e, t, r), s = s.bind(s, e, t, r), Ke ? re.get(hn).push(s) : s())
    };
    return o.runCleanups = i, o
}
var gn = (e, t) => ({
        name: n,
        value: s
    }) => (n.startsWith(e) && (n = n.replace(e, t)), {
        name: n,
        value: s
    }),
    yn = e => e;

function vn(e = () => {}) {
    return ({
        name: t,
        value: n
    }) => {
        let {
            name: s,
            value: r
        } = xn.reduce((i, o) => o(i), {
            name: t,
            value: n
        });
        return s !== t && e(s, t), {
            name: s,
            value: r
        }
    }
}
var xn = [];

function ut(e) {
    xn.push(e)
}

function bn({
    name: e
}) {
    return mn().test(e)
}
var mn = () => new RegExp("^".concat(ct, "([^:^.]+)\\b"));

function Ir(e, t) {
    return ({
        name: n,
        value: s
    }) => {
        let r = n.match(mn()),
            i = n.match(/:([a-zA-Z0-9\-_:]+)/),
            o = n.match(/\.[^.\]]+(?=[^\]]*$)/g) || [],
            a = t || e[n] || n;
        return {
            type: r ? r[1] : null,
            value: i ? i[1] : null,
            modifiers: o.map(c => c.replace(".", "")),
            expression: s,
            original: a
        }
    }
}
var Ve = "DEFAULT",
    F = ["ignore", "ref", "data", "id", "anchor", "bind", "init", "for", "model", "modelable", "transition", "show", "if", Ve, "teleport"];

function Br(e, t) {
    let n = F.indexOf(e.type) === -1 ? Ve : e.type,
        s = F.indexOf(t.type) === -1 ? Ve : t.type;
    return F.indexOf(n) - F.indexOf(s)
}
var Ue = [],
    ft = !1;

function dt(e = () => {}) {
    return queueMicrotask(() => {
        ft || setTimeout(() => {
            He()
        })
    }), new Promise(t => {
        Ue.push(() => {
            e(), t()
        })
    })
}

function He() {
    for (ft = !1; Ue.length;) Ue.shift()()
}

function kr() {
    ft = !0
}

function pt(e, t) {
    return Array.isArray(t) ? At(e, t.join(" ")) : typeof t == "object" && t !== null ? $r(e, t) : typeof t == "function" ? pt(e, t()) : At(e, t)
}

function At(e, t) {
    let n = r => r.split(" ").filter(i => !e.classList.contains(i)).filter(Boolean),
        s = r => (e.classList.add(...r), () => {
            e.classList.remove(...r)
        });
    return t = t === !0 ? t = "" : t || "", s(n(t))
}

function $r(e, t) {
    let n = a => a.split(" ").filter(Boolean),
        s = Object.entries(t).flatMap(([a, c]) => c ? n(a) : !1).filter(Boolean),
        r = Object.entries(t).flatMap(([a, c]) => c ? !1 : n(a)).filter(Boolean),
        i = [],
        o = [];
    return r.forEach(a => {
        e.classList.contains(a) && (e.classList.remove(a), o.push(a))
    }), s.forEach(a => {
        e.classList.contains(a) || (e.classList.add(a), i.push(a))
    }), () => {
        o.forEach(a => e.classList.add(a)), i.forEach(a => e.classList.remove(a))
    }
}

function Ee(e, t) {
    return typeof t == "object" && t !== null ? Pr(e, t) : Rr(e, t)
}

function Pr(e, t) {
    let n = {};
    return Object.entries(t).forEach(([s, r]) => {
        n[s] = e.style[s], s.startsWith("--") || (s = Dr(s)), e.style.setProperty(s, r)
    }), setTimeout(() => {
        e.style.length === 0 && e.removeAttribute("style")
    }), () => {
        Ee(e, n)
    }
}

function Rr(e, t) {
    let n = e.getAttribute("style", t);
    return e.setAttribute("style", t), () => {
        e.setAttribute("style", n || "")
    }
}

function Dr(e) {
    return e.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase()
}

function qe(e, t = () => {}) {
    let n = !1;
    return function() {
        n ? t.apply(this, arguments) : (n = !0, e.apply(this, arguments))
    }
}
y("transition", (e, {
    value: t,
    modifiers: n,
    expression: s
}, {
    evaluate: r
}) => {
    typeof s == "function" && (s = r(s)), s !== !1 && (!s || typeof s == "boolean" ? Lr(e, n, t) : jr(e, s, t))
});

function jr(e, t, n) {
    wn(e, pt, ""), {
        enter: r => {
            e._x_transition.enter.during = r
        },
        "enter-start": r => {
            e._x_transition.enter.start = r
        },
        "enter-end": r => {
            e._x_transition.enter.end = r
        },
        leave: r => {
            e._x_transition.leave.during = r
        },
        "leave-start": r => {
            e._x_transition.leave.start = r
        },
        "leave-end": r => {
            e._x_transition.leave.end = r
        }
    }[n](t)
}

function Lr(e, t, n) {
    wn(e, Ee);
    let s = !t.includes("in") && !t.includes("out") && !n,
        r = s || t.includes("in") || ["enter"].includes(n),
        i = s || t.includes("out") || ["leave"].includes(n);
    t.includes("in") && !s && (t = t.filter((h, g) => g < t.indexOf("out"))), t.includes("out") && !s && (t = t.filter((h, g) => g > t.indexOf("out")));
    let o = !t.includes("opacity") && !t.includes("scale"),
        a = o || t.includes("opacity"),
        c = o || t.includes("scale"),
        l = a ? 0 : 1,
        u = c ? te(t, "scale", 95) / 100 : 1,
        f = te(t, "delay", 0) / 1e3,
        p = te(t, "origin", "center"),
        m = "opacity, transform",
        B = te(t, "duration", 150) / 1e3,
        fe = te(t, "duration", 75) / 1e3,
        d = "cubic-bezier(0.4, 0.0, 0.2, 1)";
    r && (e._x_transition.enter.during = {
        transformOrigin: p,
        transitionDelay: "".concat(f, "s"),
        transitionProperty: m,
        transitionDuration: "".concat(B, "s"),
        transitionTimingFunction: d
    }, e._x_transition.enter.start = {
        opacity: l,
        transform: "scale(".concat(u, ")")
    }, e._x_transition.enter.end = {
        opacity: 1,
        transform: "scale(1)"
    }), i && (e._x_transition.leave.during = {
        transformOrigin: p,
        transitionDelay: "".concat(f, "s"),
        transitionProperty: m,
        transitionDuration: "".concat(fe, "s"),
        transitionTimingFunction: d
    }, e._x_transition.leave.start = {
        opacity: 1,
        transform: "scale(1)"
    }, e._x_transition.leave.end = {
        opacity: l,
        transform: "scale(".concat(u, ")")
    })
}

function wn(e, t, n = {}) {
    e._x_transition || (e._x_transition = {
        enter: {
            during: n,
            start: n,
            end: n
        },
        leave: {
            during: n,
            start: n,
            end: n
        },
        in (s = () => {}, r = () => {}) {
            We(e, t, {
                during: this.enter.during,
                start: this.enter.start,
                end: this.enter.end
            }, s, r)
        },
        out(s = () => {}, r = () => {}) {
            We(e, t, {
                during: this.leave.during,
                start: this.leave.start,
                end: this.leave.end
            }, s, r)
        }
    })
}
window.Element.prototype._x_toggleAndCascadeWithTransitions = function(e, t, n, s) {
    const r = document.visibilityState === "visible" ? requestAnimationFrame : setTimeout;
    let i = () => r(n);
    if (t) {
        e._x_transition && (e._x_transition.enter || e._x_transition.leave) ? e._x_transition.enter && (Object.entries(e._x_transition.enter.during).length || Object.entries(e._x_transition.enter.start).length || Object.entries(e._x_transition.enter.end).length) ? e._x_transition.in(n) : i() : e._x_transition ? e._x_transition.in(n) : i();
        return
    }
    e._x_hidePromise = e._x_transition ? new Promise((o, a) => {
        e._x_transition.out(() => {}, () => o(s)), e._x_transitioning && e._x_transitioning.beforeCancel(() => a({
            isFromCancelledTransition: !0
        }))
    }) : Promise.resolve(s), queueMicrotask(() => {
        let o = Sn(e);
        o ? (o._x_hideChildren || (o._x_hideChildren = []), o._x_hideChildren.push(e)) : r(() => {
            let a = c => {
                let l = Promise.all([c._x_hidePromise, ...(c._x_hideChildren || []).map(a)]).then(([u]) => u());
                return delete c._x_hidePromise, delete c._x_hideChildren, l
            };
            a(e).catch(c => {
                if (!c.isFromCancelledTransition) throw c
            })
        })
    })
};

function Sn(e) {
    let t = e.parentNode;
    if (t) return t._x_hidePromise ? t : Sn(t)
}

function We(e, t, {
    during: n,
    start: s,
    end: r
} = {}, i = () => {}, o = () => {}) {
    if (e._x_transitioning && e._x_transitioning.cancel(), Object.keys(n).length === 0 && Object.keys(s).length === 0 && Object.keys(r).length === 0) {
        i(), o();
        return
    }
    let a, c, l;
    Fr(e, {
        start() {
            a = t(e, s)
        },
        during() {
            c = t(e, n)
        },
        before: i,
        end() {
            a(), l = t(e, r)
        },
        after: o,
        cleanup() {
            c(), l()
        }
    })
}

function Fr(e, t) {
    let n, s, r, i = qe(() => {
        b(() => {
            n = !0, s || t.before(), r || (t.end(), He()), t.after(), e.isConnected && t.cleanup(), delete e._x_transitioning
        })
    });
    e._x_transitioning = {
        beforeCancels: [],
        beforeCancel(o) {
            this.beforeCancels.push(o)
        },
        cancel: qe(function() {
            for (; this.beforeCancels.length;) this.beforeCancels.shift()();
            i()
        }),
        finish: i
    }, b(() => {
        t.start(), t.during()
    }), kr(), requestAnimationFrame(() => {
        if (n) return;
        let o = Number(getComputedStyle(e).transitionDuration.replace(/,.*/, "").replace("s", "")) * 1e3,
            a = Number(getComputedStyle(e).transitionDelay.replace(/,.*/, "").replace("s", "")) * 1e3;
        o === 0 && (o = Number(getComputedStyle(e).animationDuration.replace("s", "")) * 1e3), b(() => {
            t.before()
        }), s = !0, requestAnimationFrame(() => {
            n || (b(() => {
                t.end()
            }), He(), setTimeout(e._x_transitioning.finish, o + a), r = !0)
        })
    })
}

function te(e, t, n) {
    if (e.indexOf(t) === -1) return n;
    const s = e[e.indexOf(t) + 1];
    if (!s || t === "scale" && isNaN(s)) return n;
    if (t === "duration" || t === "delay") {
        let r = s.match(/([0-9]+)ms/);
        if (r) return r[1]
    }
    return t === "origin" && ["top", "right", "left", "center", "bottom"].includes(e[e.indexOf(t) + 2]) ? [s, e[e.indexOf(t) + 2]].join(" ") : s
}
var P = !1;

function H(e, t = () => {}) {
    return (...n) => P ? t(...n) : e(...n)
}

function Nr(e) {
    return (...t) => P && e(...t)
}
var En = [];

function Ce(e) {
    En.push(e)
}

function zr(e, t) {
    En.forEach(n => n(e, t)), P = !0, Cn(() => {
        I(t, (n, s) => {
            s(n, () => {})
        })
    }), P = !1
}
var Je = !1;

function Kr(e, t) {
    t._x_dataStack || (t._x_dataStack = e._x_dataStack), P = !0, Je = !0, Cn(() => {
        Vr(t)
    }), P = !1, Je = !1
}

function Vr(e) {
    let t = !1;
    I(e, (s, r) => {
        $(s, (i, o) => {
            if (t && dr(i)) return o();
            t = !0, r(i, o)
        })
    })
}

function Cn(e) {
    let t = U;
    Et((n, s) => {
        let r = t(n);
        return X(r), () => {}
    }), e(), Et(t)
}

function An(e, t, n, s = []) {
    switch (e._x_bindings || (e._x_bindings = G({})), e._x_bindings[t] = n, t = s.includes("camel") ? Xr(t) : t, t) {
        case "value":
            Ur(e, n);
            break;
        case "style":
            qr(e, n);
            break;
        case "class":
            Hr(e, n);
            break;
        case "selected":
        case "checked":
            Wr(e, t, n);
            break;
        default:
            Tn(e, t, n);
            break
    }
}

function Ur(e, t) {
    if (e.type === "radio") e.attributes.value === void 0 && (e.value = t), window.fromModel && (typeof t == "boolean" ? e.checked = xe(e.value) === t : e.checked = Tt(e.value, t));
    else if (e.type === "checkbox") Number.isInteger(t) ? e.value = t : !Array.isArray(t) && typeof t != "boolean" && ![null, void 0].includes(t) ? e.value = String(t) : Array.isArray(t) ? e.checked = t.some(n => Tt(n, e.value)) : e.checked = !!t;
    else if (e.tagName === "SELECT") Gr(e, t);
    else {
        if (e.value === t) return;
        e.value = t === void 0 ? "" : t
    }
}

function Hr(e, t) {
    e._x_undoAddedClasses && e._x_undoAddedClasses(), e._x_undoAddedClasses = pt(e, t)
}

function qr(e, t) {
    e._x_undoAddedStyles && e._x_undoAddedStyles(), e._x_undoAddedStyles = Ee(e, t)
}

function Wr(e, t, n) {
    Tn(e, t, n), Yr(e, t, n)
}

function Tn(e, t, n) {
    [null, void 0, !1].includes(n) && Zr(t) ? e.removeAttribute(t) : (On(t) && (n = t), Jr(e, t, n))
}

function Jr(e, t, n) {
    e.getAttribute(t) != n && e.setAttribute(t, n)
}

function Yr(e, t, n) {
    e[t] !== n && (e[t] = n)
}

function Gr(e, t) {
    const n = [].concat(t).map(s => s + "");
    Array.from(e.options).forEach(s => {
        s.selected = n.includes(s.value)
    })
}

function Xr(e) {
    return e.toLowerCase().replace(/-(\w)/g, (t, n) => n.toUpperCase())
}

function Tt(e, t) {
    return e == t
}

function xe(e) {
    return [1, "1", "true", "on", "yes", !0].includes(e) ? !0 : [0, "0", "false", "off", "no", !1].includes(e) ? !1 : e ? !!e : null
}

function On(e) {
    return ["disabled", "checked", "required", "readonly", "open", "selected", "autofocus", "itemscope", "multiple", "novalidate", "allowfullscreen", "allowpaymentrequest", "formnovalidate", "autoplay", "controls", "loop", "muted", "playsinline", "default", "ismap", "reversed", "async", "defer", "nomodule"].includes(e)
}

function Zr(e) {
    return !["aria-pressed", "aria-checked", "aria-expanded", "aria-selected"].includes(e)
}

function Qr(e, t, n) {
    return e._x_bindings && e._x_bindings[t] !== void 0 ? e._x_bindings[t] : Mn(e, t, n)
}

function ei(e, t, n, s = !0) {
    if (e._x_bindings && e._x_bindings[t] !== void 0) return e._x_bindings[t];
    if (e._x_inlineBindings && e._x_inlineBindings[t] !== void 0) {
        let r = e._x_inlineBindings[t];
        return r.extract = s, un(() => z(e, r.expression))
    }
    return Mn(e, t, n)
}

function Mn(e, t, n) {
    let s = e.getAttribute(t);
    return s === null ? typeof n == "function" ? n() : n : s === "" ? !0 : On(t) ? !![t, "true"].includes(s) : s
}

function In(e, t) {
    var n;
    return function() {
        var s = this,
            r = arguments,
            i = function() {
                n = null, e.apply(s, r)
            };
        clearTimeout(n), n = setTimeout(i, t)
    }
}

function Bn(e, t) {
    let n;
    return function() {
        let s = this,
            r = arguments;
        n || (e.apply(s, r), n = !0, setTimeout(() => n = !1, t))
    }
}

function kn({
    get: e,
    set: t
}, {
    get: n,
    set: s
}) {
    let r = !0,
        i, o = U(() => {
            let a = e(),
                c = n();
            if (r) s(Be(a)), r = !1;
            else {
                let l = JSON.stringify(a),
                    u = JSON.stringify(c);
                l !== i ? s(Be(a)) : l !== u && t(Be(c))
            }
            i = JSON.stringify(e()), JSON.stringify(n())
        });
    return () => {
        X(o)
    }
}

function Be(e) {
    return typeof e == "object" ? JSON.parse(JSON.stringify(e)) : e
}

function ti(e) {
    (Array.isArray(e) ? e : [e]).forEach(n => n(ue))
}
var L = {},
    Ot = !1;

function ni(e, t) {
    if (Ot || (L = G(L), Ot = !0), t === void 0) return L[e];
    L[e] = t, typeof t == "object" && t !== null && t.hasOwnProperty("init") && typeof t.init == "function" && L[e].init(), an(L[e])
}

function ri() {
    return L
}
var $n = {};

function ii(e, t) {
    let n = typeof t != "function" ? () => t : t;
    return e instanceof Element ? Pn(e, n()) : ($n[e] = n, () => {})
}

function si(e) {
    return Object.entries($n).forEach(([t, n]) => {
        Object.defineProperty(e, t, {
            get() {
                return (...s) => n(...s)
            }
        })
    }), e
}

function Pn(e, t, n) {
    let s = [];
    for (; s.length;) s.pop()();
    let r = Object.entries(t).map(([o, a]) => ({
            name: o,
            value: a
        })),
        i = pn(r);
    return r = r.map(o => i.find(a => a.name === o.name) ? {
        name: "x-bind:".concat(o.name),
        value: '"'.concat(o.value, '"')
    } : o), lt(e, r, n).map(o => {
        s.push(o.runCleanups), o()
    }), () => {
        for (; s.length;) s.pop()()
    }
}
var Rn = {};

function oi(e, t) {
    Rn[e] = t
}

function ai(e, t) {
    return Object.entries(Rn).forEach(([n, s]) => {
        Object.defineProperty(e, n, {
            get() {
                return (...r) => s.bind(t)(...r)
            },
            enumerable: !1
        })
    }), e
}
var ci = {
        get reactive() {
            return G
        },
        get release() {
            return X
        },
        get effect() {
            return U
        },
        get raw() {
            return Ut
        },
        version: "3.13.8",
        flushAndStopDeferringMutations: vr,
        dontAutoEvaluateFunctions: un,
        disableEffectScheduling: cr,
        startObservingMutations: st,
        stopObservingMutations: sn,
        setReactivityEngine: lr,
        onAttributeRemoved: nn,
        onAttributesAdded: tn,
        closestDataStack: J,
        skipDuringClone: H,
        onlyDuringClone: Nr,
        addRootSelector: Yt,
        addInitSelector: Gt,
        interceptClone: Ce,
        addScopeToNode: ce,
        deferMutations: yr,
        mapAttributes: ut,
        evaluateLater: E,
        interceptInit: pr,
        setEvaluator: Sr,
        mergeProxies: le,
        extractProp: ei,
        findClosest: ae,
        onElRemoved: nt,
        closestRoot: Se,
        destroyTree: tt,
        interceptor: cn,
        transition: We,
        setStyles: Ee,
        mutateDom: b,
        directive: y,
        entangle: kn,
        throttle: Bn,
        debounce: In,
        evaluate: z,
        initTree: I,
        nextTick: dt,
        prefixed: Z,
        prefix: Tr,
        plugin: ti,
        magic: O,
        store: ni,
        start: fr,
        clone: Kr,
        cloneNode: zr,
        bound: Qr,
        $data: on,
        watch: Ht,
        walk: $,
        data: oi,
        bind: ii
    },
    ue = ci;

function li(e, t) {
    const n = Object.create(null),
        s = e.split(",");
    for (let r = 0; r < s.length; r++) n[s[r]] = !0;
    return t ? r => !!n[r.toLowerCase()] : r => !!n[r]
}
var ui = Object.freeze({}),
    fi = Object.prototype.hasOwnProperty,
    Ae = (e, t) => fi.call(e, t),
    K = Array.isArray,
    se = e => Dn(e) === "[object Map]",
    di = e => typeof e == "string",
    ht = e => typeof e == "symbol",
    Te = e => e !== null && typeof e == "object",
    pi = Object.prototype.toString,
    Dn = e => pi.call(e),
    jn = e => Dn(e).slice(8, -1),
    _t = e => di(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e,
    hi = e => {
        const t = Object.create(null);
        return n => t[n] || (t[n] = e(n))
    },
    _i = hi(e => e.charAt(0).toUpperCase() + e.slice(1)),
    Ln = (e, t) => e !== t && (e === e || t === t),
    Ye = new WeakMap,
    ne = [],
    M, V = Symbol("iterate"),
    Ge = Symbol("Map key iterate");

function gi(e) {
    return e && e._isEffect === !0
}

function yi(e, t = ui) {
    gi(e) && (e = e.raw);
    const n = bi(e, t);
    return t.lazy || n(), n
}

function vi(e) {
    e.active && (Fn(e), e.options.onStop && e.options.onStop(), e.active = !1)
}
var xi = 0;

function bi(e, t) {
    const n = function() {
        if (!n.active) return e();
        if (!ne.includes(n)) {
            Fn(n);
            try {
                return wi(), ne.push(n), M = n, e()
            } finally {
                ne.pop(), Nn(), M = ne[ne.length - 1]
            }
        }
    };
    return n.id = xi++, n.allowRecurse = !!t.allowRecurse, n._isEffect = !0, n.active = !0, n.raw = e, n.deps = [], n.options = t, n
}

function Fn(e) {
    const {
        deps: t
    } = e;
    if (t.length) {
        for (let n = 0; n < t.length; n++) t[n].delete(e);
        t.length = 0
    }
}
var Y = !0,
    gt = [];

function mi() {
    gt.push(Y), Y = !1
}

function wi() {
    gt.push(Y), Y = !0
}

function Nn() {
    const e = gt.pop();
    Y = e === void 0 ? !0 : e
}

function T(e, t, n) {
    if (!Y || M === void 0) return;
    let s = Ye.get(e);
    s || Ye.set(e, s = new Map);
    let r = s.get(n);
    r || s.set(n, r = new Set), r.has(M) || (r.add(M), M.deps.push(r), M.options.onTrack && M.options.onTrack({
        effect: M,
        target: e,
        type: t,
        key: n
    }))
}

function R(e, t, n, s, r, i) {
    const o = Ye.get(e);
    if (!o) return;
    const a = new Set,
        c = u => {
            u && u.forEach(f => {
                (f !== M || f.allowRecurse) && a.add(f)
            })
        };
    if (t === "clear") o.forEach(c);
    else if (n === "length" && K(e)) o.forEach((u, f) => {
        (f === "length" || f >= s) && c(u)
    });
    else switch (n !== void 0 && c(o.get(n)), t) {
        case "add":
            K(e) ? _t(n) && c(o.get("length")) : (c(o.get(V)), se(e) && c(o.get(Ge)));
            break;
        case "delete":
            K(e) || (c(o.get(V)), se(e) && c(o.get(Ge)));
            break;
        case "set":
            se(e) && c(o.get(V));
            break
    }
    const l = u => {
        u.options.onTrigger && u.options.onTrigger({
            effect: u,
            target: e,
            key: n,
            type: t,
            newValue: s,
            oldValue: r,
            oldTarget: i
        }), u.options.scheduler ? u.options.scheduler(u) : u()
    };
    a.forEach(l)
}
var Si = li("__proto__,__v_isRef,__isVue"),
    zn = new Set(Object.getOwnPropertyNames(Symbol).map(e => Symbol[e]).filter(ht)),
    Ei = Kn(),
    Ci = Kn(!0),
    Mt = Ai();

function Ai() {
    const e = {};
    return ["includes", "indexOf", "lastIndexOf"].forEach(t => {
        e[t] = function(...n) {
            const s = _(this);
            for (let i = 0, o = this.length; i < o; i++) T(s, "get", i + "");
            const r = s[t](...n);
            return r === -1 || r === !1 ? s[t](...n.map(_)) : r
        }
    }), ["push", "pop", "shift", "unshift", "splice"].forEach(t => {
        e[t] = function(...n) {
            mi();
            const s = _(this)[t].apply(this, n);
            return Nn(), s
        }
    }), e
}

function Kn(e = !1, t = !1) {
    return function(s, r, i) {
        if (r === "__v_isReactive") return !e;
        if (r === "__v_isReadonly") return e;
        if (r === "__v_raw" && i === (e ? t ? Ki : qn : t ? zi : Hn).get(s)) return s;
        const o = K(s);
        if (!e && o && Ae(Mt, r)) return Reflect.get(Mt, r, i);
        const a = Reflect.get(s, r, i);
        return (ht(r) ? zn.has(r) : Si(r)) || (e || T(s, "get", r), t) ? a : Xe(a) ? !o || !_t(r) ? a.value : a : Te(a) ? e ? Wn(a) : bt(a) : a
    }
}
var Ti = Oi();

function Oi(e = !1) {
    return function(n, s, r, i) {
        let o = n[s];
        if (!e && (r = _(r), o = _(o), !K(n) && Xe(o) && !Xe(r))) return o.value = r, !0;
        const a = K(n) && _t(s) ? Number(s) < n.length : Ae(n, s),
            c = Reflect.set(n, s, r, i);
        return n === _(i) && (a ? Ln(r, o) && R(n, "set", s, r, o) : R(n, "add", s, r)), c
    }
}

function Mi(e, t) {
    const n = Ae(e, t),
        s = e[t],
        r = Reflect.deleteProperty(e, t);
    return r && n && R(e, "delete", t, void 0, s), r
}

function Ii(e, t) {
    const n = Reflect.has(e, t);
    return (!ht(t) || !zn.has(t)) && T(e, "has", t), n
}

function Bi(e) {
    return T(e, "iterate", K(e) ? "length" : V), Reflect.ownKeys(e)
}
var ki = {
        get: Ei,
        set: Ti,
        deleteProperty: Mi,
        has: Ii,
        ownKeys: Bi
    },
    $i = {
        get: Ci,
        set(e, t) {
            return console.warn('Set operation on key "'.concat(String(t), '" failed: target is readonly.'), e), !0
        },
        deleteProperty(e, t) {
            return console.warn('Delete operation on key "'.concat(String(t), '" failed: target is readonly.'), e), !0
        }
    },
    yt = e => Te(e) ? bt(e) : e,
    vt = e => Te(e) ? Wn(e) : e,
    xt = e => e,
    Oe = e => Reflect.getPrototypeOf(e);

function de(e, t, n = !1, s = !1) {
    e = e.__v_raw;
    const r = _(e),
        i = _(t);
    t !== i && !n && T(r, "get", t), !n && T(r, "get", i);
    const {
        has: o
    } = Oe(r), a = s ? xt : n ? vt : yt;
    if (o.call(r, t)) return a(e.get(t));
    if (o.call(r, i)) return a(e.get(i));
    e !== r && e.get(t)
}

function pe(e, t = !1) {
    const n = this.__v_raw,
        s = _(n),
        r = _(e);
    return e !== r && !t && T(s, "has", e), !t && T(s, "has", r), e === r ? n.has(e) : n.has(e) || n.has(r)
}

function he(e, t = !1) {
    return e = e.__v_raw, !t && T(_(e), "iterate", V), Reflect.get(e, "size", e)
}

function It(e) {
    e = _(e);
    const t = _(this);
    return Oe(t).has.call(t, e) || (t.add(e), R(t, "add", e, e)), this
}

function Bt(e, t) {
    t = _(t);
    const n = _(this),
        {
            has: s,
            get: r
        } = Oe(n);
    let i = s.call(n, e);
    i ? Un(n, s, e) : (e = _(e), i = s.call(n, e));
    const o = r.call(n, e);
    return n.set(e, t), i ? Ln(t, o) && R(n, "set", e, t, o) : R(n, "add", e, t), this
}

function kt(e) {
    const t = _(this),
        {
            has: n,
            get: s
        } = Oe(t);
    let r = n.call(t, e);
    r ? Un(t, n, e) : (e = _(e), r = n.call(t, e));
    const i = s ? s.call(t, e) : void 0,
        o = t.delete(e);
    return r && R(t, "delete", e, void 0, i), o
}

function $t() {
    const e = _(this),
        t = e.size !== 0,
        n = se(e) ? new Map(e) : new Set(e),
        s = e.clear();
    return t && R(e, "clear", void 0, void 0, n), s
}

function _e(e, t) {
    return function(s, r) {
        const i = this,
            o = i.__v_raw,
            a = _(o),
            c = t ? xt : e ? vt : yt;
        return !e && T(a, "iterate", V), o.forEach((l, u) => s.call(r, c(l), c(u), i))
    }
}

function ge(e, t, n) {
    return function(...s) {
        const r = this.__v_raw,
            i = _(r),
            o = se(i),
            a = e === "entries" || e === Symbol.iterator && o,
            c = e === "keys" && o,
            l = r[e](...s),
            u = n ? xt : t ? vt : yt;
        return !t && T(i, "iterate", c ? Ge : V), {
            next() {
                const {
                    value: f,
                    done: p
                } = l.next();
                return p ? {
                    value: f,
                    done: p
                } : {
                    value: a ? [u(f[0]), u(f[1])] : u(f),
                    done: p
                }
            },
            [Symbol.iterator]() {
                return this
            }
        }
    }
}

function k(e) {
    return function(...t) {
        {
            const n = t[0] ? 'on key "'.concat(t[0], '" ') : "";
            console.warn("".concat(_i(e), " operation ").concat(n, "failed: target is readonly."), _(this))
        }
        return e === "delete" ? !1 : this
    }
}

function Pi() {
    const e = {
            get(i) {
                return de(this, i)
            },
            get size() {
                return he(this)
            },
            has: pe,
            add: It,
            set: Bt,
            delete: kt,
            clear: $t,
            forEach: _e(!1, !1)
        },
        t = {
            get(i) {
                return de(this, i, !1, !0)
            },
            get size() {
                return he(this)
            },
            has: pe,
            add: It,
            set: Bt,
            delete: kt,
            clear: $t,
            forEach: _e(!1, !0)
        },
        n = {
            get(i) {
                return de(this, i, !0)
            },
            get size() {
                return he(this, !0)
            },
            has(i) {
                return pe.call(this, i, !0)
            },
            add: k("add"),
            set: k("set"),
            delete: k("delete"),
            clear: k("clear"),
            forEach: _e(!0, !1)
        },
        s = {
            get(i) {
                return de(this, i, !0, !0)
            },
            get size() {
                return he(this, !0)
            },
            has(i) {
                return pe.call(this, i, !0)
            },
            add: k("add"),
            set: k("set"),
            delete: k("delete"),
            clear: k("clear"),
            forEach: _e(!0, !0)
        };
    return ["keys", "values", "entries", Symbol.iterator].forEach(i => {
        e[i] = ge(i, !1, !1), n[i] = ge(i, !0, !1), t[i] = ge(i, !1, !0), s[i] = ge(i, !0, !0)
    }), [e, n, t, s]
}
var [Ri, Di, ji, Li] = Pi();

function Vn(e, t) {
    const n = t ? e ? Li : ji : e ? Di : Ri;
    return (s, r, i) => r === "__v_isReactive" ? !e : r === "__v_isReadonly" ? e : r === "__v_raw" ? s : Reflect.get(Ae(n, r) && r in s ? n : s, r, i)
}
var Fi = {
        get: Vn(!1, !1)
    },
    Ni = {
        get: Vn(!0, !1)
    };

function Un(e, t, n) {
    const s = _(n);
    if (s !== n && t.call(e, s)) {
        const r = jn(e);
        console.warn("Reactive ".concat(r, " contains both the raw and reactive versions of the same object").concat(r === "Map" ? " as keys" : "", ", which can lead to inconsistencies. Avoid differentiating between the raw and reactive versions of an object and only use the reactive version if possible."))
    }
}
var Hn = new WeakMap,
    zi = new WeakMap,
    qn = new WeakMap,
    Ki = new WeakMap;

function Vi(e) {
    switch (e) {
        case "Object":
        case "Array":
            return 1;
        case "Map":
        case "Set":
        case "WeakMap":
        case "WeakSet":
            return 2;
        default:
            return 0
    }
}

function Ui(e) {
    return e.__v_skip || !Object.isExtensible(e) ? 0 : Vi(jn(e))
}

function bt(e) {
    return e && e.__v_isReadonly ? e : Jn(e, !1, ki, Fi, Hn)
}

function Wn(e) {
    return Jn(e, !0, $i, Ni, qn)
}

function Jn(e, t, n, s, r) {
    if (!Te(e)) return console.warn("value cannot be made reactive: ".concat(String(e))), e;
    if (e.__v_raw && !(t && e.__v_isReactive)) return e;
    const i = r.get(e);
    if (i) return i;
    const o = Ui(e);
    if (o === 0) return e;
    const a = new Proxy(e, o === 2 ? s : n);
    return r.set(e, a), a
}

function _(e) {
    return e && _(e.__v_raw) || e
}

function Xe(e) {
    return !!(e && e.__v_isRef === !0)
}
O("nextTick", () => dt);
O("dispatch", e => ie.bind(ie, e));
O("watch", (e, {
    evaluateLater: t,
    cleanup: n
}) => (s, r) => {
    let i = t(s),
        a = Ht(() => {
            let c;
            return i(l => c = l), c
        }, r);
    n(a)
});
O("store", ri);
O("data", e => on(e));
O("root", e => Se(e));
O("refs", e => (e._x_refs_proxy || (e._x_refs_proxy = le(Hi(e))), e._x_refs_proxy));

function Hi(e) {
    let t = [];
    return ae(e, n => {
        n._x_refs && t.push(n._x_refs)
    }), t
}
var ke = {};

function Yn(e) {
    return ke[e] || (ke[e] = 0), ++ke[e]
}

function qi(e, t) {
    return ae(e, n => {
        if (n._x_ids && n._x_ids[t]) return !0
    })
}

function Wi(e, t) {
    e._x_ids || (e._x_ids = {}), e._x_ids[t] || (e._x_ids[t] = Yn(t))
}
O("id", (e, {
    cleanup: t
}) => (n, s = null) => {
    let r = "".concat(n).concat(s ? "-".concat(s) : "");
    return Ji(e, r, t, () => {
        let i = qi(e, n),
            o = i ? i._x_ids[n] : Yn(n);
        return s ? "".concat(n, "-").concat(o, "-").concat(s) : "".concat(n, "-").concat(o)
    })
});
Ce((e, t) => {
    e._x_id && (t._x_id = e._x_id)
});

function Ji(e, t, n, s) {
    if (e._x_id || (e._x_id = {}), e._x_id[t]) return e._x_id[t];
    let r = s();
    return e._x_id[t] = r, n(() => {
        delete e._x_id[t]
    }), r
}
O("el", e => e);
Gn("Focus", "focus", "focus");
Gn("Persist", "persist", "persist");

function Gn(e, t, n) {
    O(t, s => A("You can't use [$".concat(t, '] without first installing the "').concat(e, '" plugin here: https://alpinejs.dev/plugins/').concat(n), s))
}
y("modelable", (e, {
    expression: t
}, {
    effect: n,
    evaluateLater: s,
    cleanup: r
}) => {
    let i = s(t),
        o = () => {
            let u;
            return i(f => u = f), u
        },
        a = s("".concat(t, " = __placeholder")),
        c = u => a(() => {}, {
            scope: {
                __placeholder: u
            }
        }),
        l = o();
    c(l), queueMicrotask(() => {
        if (!e._x_model) return;
        e._x_removeModelListeners.default();
        let u = e._x_model.get,
            f = e._x_model.set,
            p = kn({
                get() {
                    return u()
                },
                set(m) {
                    f(m)
                }
            }, {
                get() {
                    return o()
                },
                set(m) {
                    c(m)
                }
            });
        r(p)
    })
});
y("teleport", (e, {
    modifiers: t,
    expression: n
}, {
    cleanup: s
}) => {
    e.tagName.toLowerCase() !== "template" && A("x-teleport can only be used on a <template> tag", e);
    let r = Pt(n),
        i = e.content.cloneNode(!0).firstElementChild;
    e._x_teleport = i, i._x_teleportBack = e, e.setAttribute("data-teleport-template", !0), i.setAttribute("data-teleport-target", !0), e._x_forwardEvents && e._x_forwardEvents.forEach(a => {
        i.addEventListener(a, c => {
            c.stopPropagation(), e.dispatchEvent(new c.constructor(c.type, c))
        })
    }), ce(i, {}, e);
    let o = (a, c, l) => {
        l.includes("prepend") ? c.parentNode.insertBefore(a, c) : l.includes("append") ? c.parentNode.insertBefore(a, c.nextSibling) : c.appendChild(a)
    };
    b(() => {
        o(i, r, t), I(i), i._x_ignore = !0
    }), e._x_teleportPutBack = () => {
        let a = Pt(n);
        b(() => {
            o(e._x_teleport, a, t)
        })
    }, s(() => i.remove())
});
var Yi = document.createElement("div");

function Pt(e) {
    let t = H(() => document.querySelector(e), () => Yi)();
    return t || A('Cannot find x-teleport element for selector: "'.concat(e, '"')), t
}
var Xn = () => {};
Xn.inline = (e, {
    modifiers: t
}, {
    cleanup: n
}) => {
    t.includes("self") ? e._x_ignoreSelf = !0 : e._x_ignore = !0, n(() => {
        t.includes("self") ? delete e._x_ignoreSelf : delete e._x_ignore
    })
};
y("ignore", Xn);
y("effect", H((e, {
    expression: t
}, {
    effect: n
}) => {
    n(E(e, t))
}));

function Ze(e, t, n, s) {
    let r = e,
        i = c => s(c),
        o = {},
        a = (c, l) => u => l(c, u);
    if (n.includes("dot") && (t = Gi(t)), n.includes("camel") && (t = Xi(t)), n.includes("passive") && (o.passive = !0), n.includes("capture") && (o.capture = !0), n.includes("window") && (r = window), n.includes("document") && (r = document), n.includes("debounce")) {
        let c = n[n.indexOf("debounce") + 1] || "invalid-wait",
            l = we(c.split("ms")[0]) ? Number(c.split("ms")[0]) : 250;
        i = In(i, l)
    }
    if (n.includes("throttle")) {
        let c = n[n.indexOf("throttle") + 1] || "invalid-wait",
            l = we(c.split("ms")[0]) ? Number(c.split("ms")[0]) : 250;
        i = Bn(i, l)
    }
    return n.includes("prevent") && (i = a(i, (c, l) => {
        l.preventDefault(), c(l)
    })), n.includes("stop") && (i = a(i, (c, l) => {
        l.stopPropagation(), c(l)
    })), n.includes("self") && (i = a(i, (c, l) => {
        l.target === e && c(l)
    })), (n.includes("away") || n.includes("outside")) && (r = document, i = a(i, (c, l) => {
        e.contains(l.target) || l.target.isConnected !== !1 && (e.offsetWidth < 1 && e.offsetHeight < 1 || e._x_isShown !== !1 && c(l))
    })), n.includes("once") && (i = a(i, (c, l) => {
        c(l), r.removeEventListener(t, i, o)
    })), i = a(i, (c, l) => {
        Qi(t) && es(l, n) || c(l)
    }), r.addEventListener(t, i, o), () => {
        r.removeEventListener(t, i, o)
    }
}

function Gi(e) {
    return e.replace(/-/g, ".")
}

function Xi(e) {
    return e.toLowerCase().replace(/-(\w)/g, (t, n) => n.toUpperCase())
}

function we(e) {
    return !Array.isArray(e) && !isNaN(e)
}

function Zi(e) {
    return [" ", "_"].includes(e) ? e : e.replace(/([a-z])([A-Z])/g, "$1-$2").replace(/[_\s]/, "-").toLowerCase()
}

function Qi(e) {
    return ["keydown", "keyup"].includes(e)
}

function es(e, t) {
    let n = t.filter(i => !["window", "document", "prevent", "stop", "once", "capture"].includes(i));
    if (n.includes("debounce")) {
        let i = n.indexOf("debounce");
        n.splice(i, we((n[i + 1] || "invalid-wait").split("ms")[0]) ? 2 : 1)
    }
    if (n.includes("throttle")) {
        let i = n.indexOf("throttle");
        n.splice(i, we((n[i + 1] || "invalid-wait").split("ms")[0]) ? 2 : 1)
    }
    if (n.length === 0 || n.length === 1 && Rt(e.key).includes(n[0])) return !1;
    const r = ["ctrl", "shift", "alt", "meta", "cmd", "super"].filter(i => n.includes(i));
    return n = n.filter(i => !r.includes(i)), !(r.length > 0 && r.filter(o => ((o === "cmd" || o === "super") && (o = "meta"), e["".concat(o, "Key")])).length === r.length && Rt(e.key).includes(n[0]))
}

function Rt(e) {
    if (!e) return [];
    e = Zi(e);
    let t = {
        ctrl: "control",
        slash: "/",
        space: " ",
        spacebar: " ",
        cmd: "meta",
        esc: "escape",
        up: "arrow-up",
        down: "arrow-down",
        left: "arrow-left",
        right: "arrow-right",
        period: ".",
        equal: "=",
        minus: "-",
        underscore: "_"
    };
    return t[e] = e, Object.keys(t).map(n => {
        if (t[n] === e) return n
    }).filter(n => n)
}
y("model", (e, {
    modifiers: t,
    expression: n
}, {
    effect: s,
    cleanup: r
}) => {
    let i = e;
    t.includes("parent") && (i = e.parentNode);
    let o = E(i, n),
        a;
    typeof n == "string" ? a = E(i, "".concat(n, " = __placeholder")) : typeof n == "function" && typeof n() == "string" ? a = E(i, "".concat(n(), " = __placeholder")) : a = () => {};
    let c = () => {
            let p;
            return o(m => p = m), jt(p) ? p.get() : p
        },
        l = p => {
            let m;
            o(B => m = B), jt(m) ? m.set(p) : a(() => {}, {
                scope: {
                    __placeholder: p
                }
            })
        };
    typeof n == "string" && e.type === "radio" && b(() => {
        e.hasAttribute("name") || e.setAttribute("name", n)
    });
    var u = e.tagName.toLowerCase() === "select" || ["checkbox", "radio"].includes(e.type) || t.includes("lazy") ? "change" : "input";
    let f = P ? () => {} : Ze(e, u, t, p => {
        l(Dt(e, t, p, c()))
    });
    if (t.includes("fill") && ([void 0, null, ""].includes(c()) || e.type === "checkbox" && Array.isArray(c())) && l(Dt(e, t, {
            target: e
        }, c())), e._x_removeModelListeners || (e._x_removeModelListeners = {}), e._x_removeModelListeners.default = f, r(() => e._x_removeModelListeners.default()), e.form) {
        let p = Ze(e.form, "reset", [], m => {
            dt(() => e._x_model && e._x_model.set(e.value))
        });
        r(() => p())
    }
    e._x_model = {
        get() {
            return c()
        },
        set(p) {
            l(p)
        }
    }, e._x_forceModelUpdate = p => {
        p === void 0 && typeof n == "string" && n.match(/\./) && (p = ""), window.fromModel = !0, b(() => An(e, "value", p)), delete window.fromModel
    }, s(() => {
        let p = c();
        t.includes("unintrusive") && document.activeElement.isSameNode(e) || e._x_forceModelUpdate(p)
    })
});

function Dt(e, t, n, s) {
    return b(() => {
        if (n instanceof CustomEvent && n.detail !== void 0) return n.detail !== null && n.detail !== void 0 ? n.detail : n.target.value;
        if (e.type === "checkbox")
            if (Array.isArray(s)) {
                let r = null;
                return t.includes("number") ? r = $e(n.target.value) : t.includes("boolean") ? r = xe(n.target.value) : r = n.target.value, n.target.checked ? s.concat([r]) : s.filter(i => !ts(i, r))
            } else return n.target.checked;
        else {
            if (e.tagName.toLowerCase() === "select" && e.multiple) return t.includes("number") ? Array.from(n.target.selectedOptions).map(r => {
                let i = r.value || r.text;
                return $e(i)
            }) : t.includes("boolean") ? Array.from(n.target.selectedOptions).map(r => {
                let i = r.value || r.text;
                return xe(i)
            }) : Array.from(n.target.selectedOptions).map(r => r.value || r.text); {
                let r;
                return e.type === "radio" ? n.target.checked ? r = n.target.value : r = s : r = n.target.value, t.includes("number") ? $e(r) : t.includes("boolean") ? xe(r) : t.includes("trim") ? r.trim() : r
            }
        }
    })
}

function $e(e) {
    let t = e ? parseFloat(e) : null;
    return ns(t) ? t : e
}

function ts(e, t) {
    return e == t
}

function ns(e) {
    return !Array.isArray(e) && !isNaN(e)
}

function jt(e) {
    return e !== null && typeof e == "object" && typeof e.get == "function" && typeof e.set == "function"
}
y("cloak", e => queueMicrotask(() => b(() => e.removeAttribute(Z("cloak")))));
Gt(() => "[".concat(Z("init"), "]"));
y("init", H((e, {
    expression: t
}, {
    evaluate: n
}) => typeof t == "string" ? !!t.trim() && n(t, {}, !1) : n(t, {}, !1)));
y("text", (e, {
    expression: t
}, {
    effect: n,
    evaluateLater: s
}) => {
    let r = s(t);
    n(() => {
        r(i => {
            b(() => {
                e.textContent = i
            })
        })
    })
});
y("html", (e, {
    expression: t
}, {
    effect: n,
    evaluateLater: s
}) => {
    let r = s(t);
    n(() => {
        r(i => {
            b(() => {
                e.innerHTML = i, e._x_ignoreSelf = !0, I(e), delete e._x_ignoreSelf
            })
        })
    })
});
ut(gn(":", yn(Z("bind:"))));
var Zn = (e, {
    value: t,
    modifiers: n,
    expression: s,
    original: r
}, {
    effect: i,
    cleanup: o
}) => {
    if (!t) {
        let c = {};
        si(c), E(e, s)(u => {
            Pn(e, u, r)
        }, {
            scope: c
        });
        return
    }
    if (t === "key") return rs(e, s);
    if (e._x_inlineBindings && e._x_inlineBindings[t] && e._x_inlineBindings[t].extract) return;
    let a = E(e, s);
    i(() => a(c => {
        c === void 0 && typeof s == "string" && s.match(/\./) && (c = ""), b(() => An(e, t, c, n))
    })), o(() => {
        e._x_undoAddedClasses && e._x_undoAddedClasses(), e._x_undoAddedStyles && e._x_undoAddedStyles()
    })
};
Zn.inline = (e, {
    value: t,
    modifiers: n,
    expression: s
}) => {
    t && (e._x_inlineBindings || (e._x_inlineBindings = {}), e._x_inlineBindings[t] = {
        expression: s,
        extract: !1
    })
};
y("bind", Zn);

function rs(e, t) {
    e._x_keyExpression = t
}
Yt(() => "[".concat(Z("data"), "]"));
y("data", (e, {
    expression: t
}, {
    cleanup: n
}) => {
    if (is(e)) return;
    t = t === "" ? "{}" : t;
    let s = {};
    Ne(s, e);
    let r = {};
    ai(r, s);
    let i = z(e, t, {
        scope: r
    });
    (i === void 0 || i === !0) && (i = {}), Ne(i, e);
    let o = G(i);
    an(o);
    let a = ce(e, o);
    o.init && z(e, o.init), n(() => {
        o.destroy && z(e, o.destroy), a()
    })
});
Ce((e, t) => {
    e._x_dataStack && (t._x_dataStack = e._x_dataStack, t.setAttribute("data-has-alpine-state", !0))
});

function is(e) {
    return P ? Je ? !0 : e.hasAttribute("data-has-alpine-state") : !1
}
y("show", (e, {
    modifiers: t,
    expression: n
}, {
    effect: s
}) => {
    let r = E(e, n);
    e._x_doHide || (e._x_doHide = () => {
        b(() => {
            e.style.setProperty("display", "none", t.includes("important") ? "important" : void 0)
        })
    }), e._x_doShow || (e._x_doShow = () => {
        b(() => {
            e.style.length === 1 && e.style.display === "none" ? e.removeAttribute("style") : e.style.removeProperty("display")
        })
    });
    let i = () => {
            e._x_doHide(), e._x_isShown = !1
        },
        o = () => {
            e._x_doShow(), e._x_isShown = !0
        },
        a = () => setTimeout(o),
        c = qe(f => f ? o() : i(), f => {
            typeof e._x_toggleAndCascadeWithTransitions == "function" ? e._x_toggleAndCascadeWithTransitions(e, f, o, i) : f ? a() : i()
        }),
        l, u = !0;
    s(() => r(f => {
        !u && f === l || (t.includes("immediate") && (f ? a() : i()), c(f), l = f, u = !1)
    }))
});
y("for", (e, {
    expression: t
}, {
    effect: n,
    cleanup: s
}) => {
    let r = os(t),
        i = E(e, r.items),
        o = E(e, e._x_keyExpression || "index");
    e._x_prevKeys = [], e._x_lookup = {}, n(() => ss(e, r, i, o)), s(() => {
        Object.values(e._x_lookup).forEach(a => a.remove()), delete e._x_prevKeys, delete e._x_lookup
    })
});

function ss(e, t, n, s) {
    let r = o => typeof o == "object" && !Array.isArray(o),
        i = e;
    n(o => {
        as(o) && o >= 0 && (o = Array.from(Array(o).keys(), d => d + 1)), o === void 0 && (o = []);
        let a = e._x_lookup,
            c = e._x_prevKeys,
            l = [],
            u = [];
        if (r(o)) o = Object.entries(o).map(([d, h]) => {
            let g = Lt(t, h, d, o);
            s(S => {
                u.includes(S) && A("Duplicate key on x-for", e), u.push(S)
            }, {
                scope: {
                    index: d,
                    ...g
                }
            }), l.push(g)
        });
        else
            for (let d = 0; d < o.length; d++) {
                let h = Lt(t, o[d], d, o);
                s(g => {
                    u.includes(g) && A("Duplicate key on x-for", e), u.push(g)
                }, {
                    scope: {
                        index: d,
                        ...h
                    }
                }), l.push(h)
            }
        let f = [],
            p = [],
            m = [],
            B = [];
        for (let d = 0; d < c.length; d++) {
            let h = c[d];
            u.indexOf(h) === -1 && m.push(h)
        }
        c = c.filter(d => !m.includes(d));
        let fe = "template";
        for (let d = 0; d < u.length; d++) {
            let h = u[d],
                g = c.indexOf(h);
            if (g === -1) c.splice(d, 0, h), f.push([fe, d]);
            else if (g !== d) {
                let S = c.splice(d, 1)[0],
                    C = c.splice(g - 1, 1)[0];
                c.splice(d, 0, C), c.splice(g, 0, S), p.push([S, C])
            } else B.push(h);
            fe = h
        }
        for (let d = 0; d < m.length; d++) {
            let h = m[d];
            a[h]._x_effects && a[h]._x_effects.forEach(Vt), a[h].remove(), a[h] = null, delete a[h]
        }
        for (let d = 0; d < p.length; d++) {
            let [h, g] = p[d], S = a[h], C = a[g], W = document.createElement("div");
            b(() => {
                C || A('x-for ":key" is undefined or invalid', i, g, a), C.after(W), S.after(C), C._x_currentIfEl && C.after(C._x_currentIfEl), W.before(S), S._x_currentIfEl && S.after(S._x_currentIfEl), W.remove()
            }), C._x_refreshXForScope(l[u.indexOf(g)])
        }
        for (let d = 0; d < f.length; d++) {
            let [h, g] = f[d], S = h === "template" ? i : a[h];
            S._x_currentIfEl && (S = S._x_currentIfEl);
            let C = l[g],
                W = u[g],
                Q = document.importNode(i.content, !0).firstElementChild,
                mt = G(C);
            ce(Q, mt, i), Q._x_refreshXForScope = er => {
                Object.entries(er).forEach(([tr, nr]) => {
                    mt[tr] = nr
                })
            }, b(() => {
                S.after(Q), H(() => I(Q))()
            }), typeof W == "object" && A("x-for key cannot be an object, it must be a string or an integer", i), a[W] = Q
        }
        for (let d = 0; d < B.length; d++) a[B[d]]._x_refreshXForScope(l[u.indexOf(B[d])]);
        i._x_prevKeys = u
    })
}

function os(e) {
    let t = /,([^,\}\]]*)(?:,([^,\}\]]*))?$/,
        n = /^\s*\(|\)\s*$/g,
        s = /([\s\S]*?)\s+(?:in|of)\s+([\s\S]*)/,
        r = e.match(s);
    if (!r) return;
    let i = {};
    i.items = r[2].trim();
    let o = r[1].replace(n, "").trim(),
        a = o.match(t);
    return a ? (i.item = o.replace(t, "").trim(), i.index = a[1].trim(), a[2] && (i.collection = a[2].trim())) : i.item = o, i
}

function Lt(e, t, n, s) {
    let r = {};
    return /^\[.*\]$/.test(e.item) && Array.isArray(t) ? e.item.replace("[", "").replace("]", "").split(",").map(o => o.trim()).forEach((o, a) => {
        r[o] = t[a]
    }) : /^\{.*\}$/.test(e.item) && !Array.isArray(t) && typeof t == "object" ? e.item.replace("{", "").replace("}", "").split(",").map(o => o.trim()).forEach(o => {
        r[o] = t[o]
    }) : r[e.item] = t, e.index && (r[e.index] = n), e.collection && (r[e.collection] = s), r
}

function as(e) {
    return !Array.isArray(e) && !isNaN(e)
}

function Qn() {}
Qn.inline = (e, {
    expression: t
}, {
    cleanup: n
}) => {
    let s = Se(e);
    s._x_refs || (s._x_refs = {}), s._x_refs[t] = e, n(() => delete s._x_refs[t])
};
y("ref", Qn);
y("if", (e, {
    expression: t
}, {
    effect: n,
    cleanup: s
}) => {
    e.tagName.toLowerCase() !== "template" && A("x-if can only be used on a <template> tag", e);
    let r = E(e, t),
        i = () => {
            if (e._x_currentIfEl) return e._x_currentIfEl;
            let a = e.content.cloneNode(!0).firstElementChild;
            return ce(a, {}, e), b(() => {
                e.after(a), H(() => I(a))()
            }), e._x_currentIfEl = a, e._x_undoIf = () => {
                $(a, c => {
                    c._x_effects && c._x_effects.forEach(Vt)
                }), a.remove(), delete e._x_currentIfEl
            }, a
        },
        o = () => {
            e._x_undoIf && (e._x_undoIf(), delete e._x_undoIf)
        };
    n(() => r(a => {
        a ? i() : o()
    })), s(() => e._x_undoIf && e._x_undoIf())
});
y("id", (e, {
    expression: t
}, {
    evaluate: n
}) => {
    n(t).forEach(r => Wi(e, r))
});
Ce((e, t) => {
    e._x_ids && (t._x_ids = e._x_ids)
});
ut(gn("@", yn(Z("on:"))));
y("on", H((e, {
    value: t,
    modifiers: n,
    expression: s
}, {
    cleanup: r
}) => {
    let i = s ? E(e, s) : () => {};
    e.tagName.toLowerCase() === "template" && (e._x_forwardEvents || (e._x_forwardEvents = []), e._x_forwardEvents.includes(t) || e._x_forwardEvents.push(t));
    let o = Ze(e, t, n, a => {
        i(() => {}, {
            scope: {
                $event: a
            },
            params: [a]
        })
    });
    r(() => o())
}));
Me("Collapse", "collapse", "collapse");
Me("Intersect", "intersect", "intersect");
Me("Focus", "trap", "focus");
Me("Mask", "mask", "mask");

function Me(e, t, n) {
    y(t, s => A("You can't use [x-".concat(t, '] without first installing the "').concat(e, '" plugin here: https://alpinejs.dev/plugins/').concat(n), s))
}
ue.setEvaluator(dn);
ue.setReactivityEngine({
    reactive: bt,
    effect: yi,
    release: vi,
    raw: _
});
var cs = ue,
    q = cs;

function ls(e) {
    e.directive("collapse", t), t.inline = (n, {
        modifiers: s
    }) => {
        s.includes("min") && (n._x_doShow = () => {}, n._x_doHide = () => {})
    };

    function t(n, {
        modifiers: s
    }) {
        let r = Ft(s, "duration", 250) / 1e3,
            i = Ft(s, "min", 0),
            o = !s.includes("min");
        n._x_isShown || (n.style.height = "".concat(i, "px")), !n._x_isShown && o && (n.hidden = !0), n._x_isShown || (n.style.overflow = "hidden");
        let a = (l, u) => {
                let f = e.setStyles(l, u);
                return u.height ? () => {} : f
            },
            c = {
                transitionProperty: "height",
                transitionDuration: "".concat(r, "s"),
                transitionTimingFunction: "cubic-bezier(0.4, 0.0, 0.2, 1)"
            };
        n._x_transition = { in (l = () => {}, u = () => {}) {
                o && (n.hidden = !1), o && (n.style.display = null);
                let f = n.getBoundingClientRect().height;
                n.style.height = "auto";
                let p = n.getBoundingClientRect().height;
                f === p && (f = i), e.transition(n, e.setStyles, {
                    during: c,
                    start: {
                        height: f + "px"
                    },
                    end: {
                        height: p + "px"
                    }
                }, () => n._x_isShown = !0, () => {
                    n.getBoundingClientRect().height == p && (n.style.overflow = null)
                })
            },
            out(l = () => {}, u = () => {}) {
                let f = n.getBoundingClientRect().height;
                e.transition(n, a, {
                    during: c,
                    start: {
                        height: f + "px"
                    },
                    end: {
                        height: i + "px"
                    }
                }, () => n.style.overflow = "hidden", () => {
                    n._x_isShown = !1, n.style.height == "".concat(i, "px") && o && (n.style.display = "none", n.hidden = !0)
                })
            }
        }
    }
}

function Ft(e, t, n) {
    if (e.indexOf(t) === -1) return n;
    const s = e[e.indexOf(t) + 1];
    if (!s) return n;
    if (t === "duration") {
        let r = s.match(/([0-9]+)ms/);
        if (r) return r[1]
    }
    if (t === "min") {
        let r = s.match(/([0-9]+)px/);
        if (r) return r[1]
    }
    return s
}
var us = ls;

function fs(e) {
    e.directive("intersect", e.skipDuringClone((t, {
        value: n,
        expression: s,
        modifiers: r
    }, {
        evaluateLater: i,
        cleanup: o
    }) => {
        let a = i(s),
            c = {
                rootMargin: hs(r),
                threshold: ds(r)
            },
            l = new IntersectionObserver(u => {
                u.forEach(f => {
                    f.isIntersecting !== (n === "leave") && (a(), r.includes("once") && l.disconnect())
                })
            }, c);
        l.observe(t), o(() => {
            l.disconnect()
        })
    }))
}

function ds(e) {
    if (e.includes("full")) return .99;
    if (e.includes("half")) return .5;
    if (!e.includes("threshold")) return 0;
    let t = e[e.indexOf("threshold") + 1];
    return t === "100" ? 1 : t === "0" ? 0 : Number(".".concat(t))
}

function ps(e) {
    let t = e.match(/^(-?[0-9]+)(px|%)?$/);
    return t ? t[1] + (t[2] || "px") : void 0
}

function hs(e) {
    const t = "margin",
        n = "0px 0px 0px 0px",
        s = e.indexOf(t);
    if (s === -1) return n;
    let r = [];
    for (let i = 1; i < 5; i++) r.push(ps(e[s + i] || ""));
    return r = r.filter(i => i !== void 0), r.length ? r.join(" ").trim() : n
}
var _s = fs;
document.addEventListener("alpine:initialized", () => {
    q.store("intersect").initialized = !0
});
q.store("intersect", {
    initialized: !1,
    visibleCtaButtons: [],
    get isCtaButtonVisible() {
        return this.initialized ? this.visibleCtaButtons.length > 0 : !0
    },
    addToVisibleCtaButtonsArray(e) {
        this.visibleCtaButtons.indexOf(e) === -1 && this.visibleCtaButtons.push(e)
    },
    removeFromVisibleCtaButtonsArray(e) {
        this.visibleCtaButtons.indexOf(e) >= 0 && this.visibleCtaButtons.splice(this.visibleCtaButtons.indexOf(e), 1)
    }
});
q.plugin(_s); /*! js-cookie v3.0.5 | MIT */
function ye(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t];
        for (var s in n) e[s] = n[s]
    }
    return e
}
var gs = {
    read: function(e) {
        return e[0] === '"' && (e = e.slice(1, -1)), e.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent)
    },
    write: function(e) {
        return encodeURIComponent(e).replace(/%(2[346BF]|3[AC-F]|40|5[BDE]|60|7[BCD])/g, decodeURIComponent)
    }
};

function Qe(e, t) {
    function n(r, i, o) {
        if (!(typeof document > "u")) {
            o = ye({}, t, o), typeof o.expires == "number" && (o.expires = new Date(Date.now() + o.expires * 864e5)), o.expires && (o.expires = o.expires.toUTCString()), r = encodeURIComponent(r).replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent).replace(/[()]/g, escape);
            var a = "";
            for (var c in o) o[c] && (a += "; " + c, o[c] !== !0 && (a += "=" + o[c].split(";")[0]));
            return document.cookie = r + "=" + e.write(i, r) + a
        }
    }

    function s(r) {
        if (!(typeof document > "u" || arguments.length && !r)) {
            for (var i = document.cookie ? document.cookie.split("; ") : [], o = {}, a = 0; a < i.length; a++) {
                var c = i[a].split("="),
                    l = c.slice(1).join("=");
                try {
                    var u = decodeURIComponent(c[0]);
                    if (o[u] = e.read(l, u), r === u) break
                } catch (f) {}
            }
            return r ? o[r] : o
        }
    }
    return Object.create({
        set: n,
        get: s,
        remove: function(r, i) {
            n(r, "", ye({}, i, {
                expires: -1
            }))
        },
        withAttributes: function(r) {
            return Qe(this.converter, ye({}, this.attributes, r))
        },
        withConverter: function(r) {
            return Qe(ye({}, this.converter, r), this.attributes)
        }
    }, {
        attributes: {
            value: Object.freeze(t)
        },
        converter: {
            value: Object.freeze(e)
        }
    })
}
var Nt = Qe(gs, {
    path: "/"
});

function ys(e) {
    const t = {};
    if (!e) return t;
    const n = e.split("&"),
        s = /^([^\[]+)\[([^\]]+)]$/;
    return n.forEach(r => {
        let [i, o] = r.split("=");
        try {
            i = decodeURIComponent(i)
        } catch (a) {}
        try {
            o = decodeURIComponent(o)
        } catch (a) {}
        if (i.endsWith("[]")) {
            const a = i.slice(0, -2);
            t[a] || (t[a] = []), t[a].push(o)
        } else if (s.test(i)) {
            const a = s.exec(i),
                c = a[2],
                l = a[1];
            t[l] || (t[l] = {}), t[l][c] = o
        } else t[i] = o
    }), t
}

function vs(e) {
    var s, r;
    const t = ys(e.location.search.slice(1));
    e.orbSessionData && ((s = t.uuid) != null || (t.uuid = e.orbSessionData.uuid));
    let n = (r = JSON.parse(Nt.get("rpp") || '""').params) != null ? r : {};
    for (const [i, o] of Object.entries(n))
        if (t[i] && t[i] !== o) {
            n = {};
            break
        }
    for (const [i, o] of Object.entries(n)) t[i] = o;
    Nt.set("rpp", JSON.stringify({
        params: t
    }), {
        SameSite: "Lax",
        expires: parseInt("2", 10)
    })
}

function xs(e) {
    if (!e.allowLinkParams) return;
    const t = e.location.search;
    if (!t) return;
    const n = new URLSearchParams(t);
    e.document.querySelectorAll("a[href]").forEach(r => {
        try {
            const i = r.getAttribute("href");
            if (!i || i.startsWith("#") || i.startsWith("mailto:") || i.startsWith("tel:")) return;
            const o = new URL(r.href);
            n.forEach((a, c) => {
                o.searchParams.set(c, a)
            }), r.href = o.href
        } catch (i) {}
    })
}
document.addEventListener("alpine:init", () => {
    Alpine.data("pageVisibilityHandler", e => {
        var t;
        return {
            originalTitle: document.title,
            originalFavicon: ((t = document.getElementById("favicon")) == null ? void 0 : t.getAttribute("href")) || "",
            awayTitle: e || "Come back soon!",
            awayFavicon: "/images/icons/alert.svg",
            awayDelay: 1e4,
            visibilityTimer: null,
            init() {
                document.addEventListener("visibilitychange", this.handleVisibilityChange.bind(this))
            },
            handleVisibilityChange() {
                document.hidden ? this.startAwayTimer() : (this.restoreOriginalState(), this.clearAwayTimer())
            },
            startAwayTimer() {
                this.clearAwayTimer(), this.visibilityTimer = setTimeout(this.setAwayState.bind(this), this.awayDelay)
            },
            clearAwayTimer() {
                this.visibilityTimer && (clearTimeout(this.visibilityTimer), this.visibilityTimer = null)
            },
            setAwayState() {
                document.title = this.awayTitle, document.getElementById("favicon").setAttribute("href", this.awayFavicon)
            },
            restoreOriginalState() {
                document.title = this.originalTitle, document.getElementById("favicon").setAttribute("href", this.originalFavicon)
            }
        }
    })
});
const w = "necessary",
    v = "analytics",
    x = "marketing",
    zt = [w, v, x],
    D = "mobile",
    j = "desktop";

function Pe(e) {
    window.dispatchEvent(new CustomEvent("consent:updated", {
        detail: {
            necessary: !0,
            ...e
        }
    }))
}
const bs = (e = {}) => {
    let t = {
            showBanner: !0,
            showManageSettings: !1,
            showPreferencesPopUp: !1,
            consentTypes: {
                [w]: !0,
                [v]: !1,
                [x]: !1
            },
            consentDate: null,
            consentGranted: !1,
            categories: [],
            registeredScripts: {
                [w]: [],
                [v]: [],
                [x]: []
            },
            loadedScripts: {
                [w]: [],
                [v]: [],
                [x]: []
            },
            scriptElements: {},
            bannerExpanded: !0,
            translations: {},
            isConsentManagerActive: !1,
            _buildCategories() {
                return [{
                    id: w,
                    name: "this.translations.necessary_name",
                    description: "this.translations.necessary_description",
                    required: !0,
                    expanded: !0,
                    alwaysActive: !0
                }, {
                    id: v,
                    name: "this.translations.analytics_name",
                    description: "this.translations.analytics_description",
                    required: !1,
                    expanded: !1
                }, {
                    id: x,
                    name: "this.translations.marketing_name",
                    description: "this.translations.marketing_description",
                    required: !1,
                    expanded: !1
                }]
            },
            get consentCategories() {
                return this.categories.map(r => ({ ...r,
                    enabled: this.consentTypes[r.id]
                }))
            },
            collapseBanner() {
                this.bannerExpanded = !1, this.showManageSettings = !1
            },
            toggleBannerExpanded() {
                this.bannerExpanded = !this.bannerExpanded, this.showManageSettings = !1
            },
            togglePreferencesPopUp() {
                this.showPreferencesPopUp = !this.showPreferencesPopUp, this.showBanner = !1
            },
            getBannerVersion() {
                return window.consentBannerVersion
            },
            isMobileScreenSize() {
                return window.innerWidth < 768
            },
            acceptAll(r = "accept_all_button") {
                this.consentTypes = {
                    [w]: !0,
                    [v]: !0,
                    [x]: !0
                };
                const i = this.showManageSettings ? "preferences" : "standard",
                    o = {
                        analytics: !0,
                        marketing: !0
                    };
                this.consentDate = this.formatDateForStorage(new Date);
                const a = {
                    banner_id: this.getBannerVersion(),
                    closing_action: "accept_all",
                    consent_source: r,
                    cookie_preferences_on_close: o,
                    screen_size: this.isMobileScreenSize() ? D : j
                };
                Pe(o), this.trackBannerEvent("close", i, a), this.savePreferences()
            },
            acceptNecessary(r = "necessary_only_button") {
                this.consentTypes = {
                    [w]: !0,
                    [v]: !1,
                    [x]: !1
                };
                const i = this.showManageSettings ? "preferences" : "standard",
                    o = {
                        analytics: !1,
                        marketing: !1
                    };
                this.consentDate = null;
                const a = {
                    banner_id: this.getBannerVersion(),
                    closing_action: "reject_all",
                    consent_source: r,
                    cookie_preferences_on_close: o,
                    screen_size: this.isMobileScreenSize() ? D : j
                };
                Pe(o), this.trackBannerEvent("close", i, a), this.savePreferences()
            },
            acceptSelected(r = "accept_selected_button") {
                const i = this.showManageSettings ? "preferences" : "standard",
                    o = {
                        necessary: this.consentTypes[w],
                        analytics: this.consentTypes[v],
                        marketing: this.consentTypes[x]
                    },
                    a = {
                        banner_id: this.getBannerVersion(),
                        closing_action: "accept_selected",
                        consent_source: r,
                        cookie_preferences_on_close: o,
                        screen_size: this.isMobileScreenSize() ? D : j
                    };
                Pe(o), this.trackBannerEvent("close", i, a), this.savePreferences()
            },
            toggleManageSettings(r = "link_in_banner") {
                if (this.showBanner = !0, this.showManageSettings = !this.showManageSettings, (this.getBannerVersion() === "4" || this.getBannerVersion() === "1") && (this.bannerExpanded = !0), this.showManageSettings) {
                    const i = {
                        banner_id: this.getBannerVersion(),
                        banner_opened_from: r,
                        cookie_preferences_on_open: {
                            [w]: this.consentTypes[w],
                            [v]: this.consentTypes[v],
                            [x]: this.consentTypes[x]
                        },
                        screen_size: this.isMobileScreenSize() ? D : j
                    };
                    this.trackBannerEvent("open", "preferences", i)
                }
            },
            closeBanner(r = "banner_close_button") {
                const i = {
                    banner_id: this.getBannerVersion(),
                    banner_closed_from: r,
                    cookie_preferences_on_close: {
                        [w]: this.consentTypes[w],
                        [v]: this.consentTypes[v],
                        [x]: this.consentTypes[x]
                    },
                    screen_size: this.isMobileScreenSize() ? D : j
                };
                this.trackBannerEvent("close", this.showManageSettings ? "preferences" : "standard", i), this.showManageSettings && (this.showManageSettings = !1), this.showBanner = !1
            },
            savePreferences() {
                if (this.showBanner = !1, this.bannerExpanded = !1, this.showManageSettings = !1, this.consentGranted = !0, this.isConsentManagerActive) this.consentDate = this.formatDateForStorage(new Date), this.saveConsentToCookie(), this.executeConsentedScripts(), this.dispatchConsentChanged();
                else {
                    const r = {
                        [w]: this.consentTypes[w],
                        [v]: this.consentTypes[v],
                        [x]: this.consentTypes[x]
                    };
                    this.isLocalStorageAvailable() && localStorage.setItem("cookie-consent", JSON.stringify(r))
                }
            },
            formatDateForStorage(r) {
                const i = p => p.toString().padStart(2, "0"),
                    o = r.getFullYear(),
                    a = i(r.getMonth() + 1),
                    c = i(r.getDate()),
                    l = i(r.getHours()),
                    u = i(r.getMinutes()),
                    f = i(r.getSeconds());
                return "".concat(o, "-").concat(a, "-").concat(c, " ").concat(l, ":").concat(u, ":").concat(f)
            },
            saveConsentToCookie() {
                const r = {
                        types: this.consentTypes,
                        date: this.consentDate
                    },
                    i = JSON.stringify(r),
                    o = new Date;
                o.setFullYear(o.getFullYear() + 1), document.cookie = "consent_preferences=".concat(encodeURIComponent(i), "; expires=").concat(o.toUTCString(), "; path=/; SameSite=Lax")
            },
            loadConsentFromCookie() {
                try {
                    const r = this.getCookie("consent_preferences");
                    if (r) {
                        const i = JSON.parse(r);
                        i.types ? (this.consentTypes = { ...this.consentTypes,
                            ...i.types
                        }, this.consentDate = i.date || null) : this.consentTypes = { ...this.consentTypes,
                            ...i
                        }, this.consentTypes[w] = !0
                    }
                } catch (r) {
                    console.error("Error loading consent from cookie:", r)
                }
            },
            isLocalStorageAvailable() {
                try {
                    const r = "__test__";
                    return localStorage.setItem(r, r), localStorage.removeItem(r), !0
                } catch (r) {
                    return !1
                }
            },
            isValidConsentData(r) {
                return zt.every(i => r.hasOwnProperty(i))
            },
            deleteInvalidConsent() {
                this.isLocalStorageAvailable() && (localStorage.removeItem("cookie-consent"), localStorage.removeItem("cookie-banner-shown"))
            },
            _resetConsentUI() {
                this.consentTypes = {
                    [w]: !0,
                    [v]: !1,
                    [x]: !1
                }, this.consentGranted = !1, this.showBanner = !0, this.showManageSettings = !1
            },
            getCookie(r) {
                const o = "; ".concat(document.cookie).split("; ".concat(r, "="));
                if (o.length === 2) {
                    const a = o.pop().split(";").shift();
                    return decodeURIComponent(a)
                }
                return null
            },
            hasConsentBeenSet() {
                return !!this.getCookie("consent_preferences")
            },
            hasConsent(r) {
                return this.consentTypes[r] === !0
            },
            dispatchConsentChanged() {
                document.dispatchEvent(new CustomEvent("consentChanged", {
                    detail: {
                        types: this.consentTypes,
                        date: this.consentDate
                    }
                }))
            },
            registerScript(r, i, o = {}) {
                if (!this.isConsentManagerActive) return Promise.resolve();
                if (!zt.includes(r)) return Promise.reject(new Error("Invalid consent type: ".concat(r)));
                const a = o.id || "script-".concat(r, "-").concat(Date.now(), "-").concat(Math.random().toString(36).substr(2, 9));
                o.id = a;
                const c = new Promise((l, u) => {
                    this.registeredScripts[r].push({
                        id: a,
                        callbackOrUrl: i,
                        options: o,
                        resolve: l,
                        reject: u,
                        executed: !1
                    })
                });
                return (this.hasConsent(r) || r === w) && this.executeScript(r, a), c
            },
            executeConsentedScripts() {
                this.isConsentManagerActive && Object.keys(this.registeredScripts).forEach(r => {
                    (this.hasConsent(r) || r === w) && this.registeredScripts[r].forEach(i => {
                        i.executed || this.executeScript(r, i.id)
                    })
                })
            },
            executeScript(r, i) {
                if (!this.isConsentManagerActive) return;
                const o = this.registeredScripts[r].findIndex(c => c.id === i);
                if (o === -1) return;
                const a = this.registeredScripts[r][o];
                if (!(a.executed || this.loadedScripts[r].includes(i))) {
                    a.executed = !0, this.loadedScripts[r].push(i);
                    try {
                        if (typeof a.callbackOrUrl == "function") {
                            const c = a.callbackOrUrl();
                            a.resolve(c)
                        } else if (typeof a.callbackOrUrl == "string") {
                            const c = document.createElement("script");
                            c.id = i, a.options.async !== void 0 && (c.async = a.options.async), a.options.defer !== void 0 && (c.defer = a.options.defer), a.options.attributes && Object.entries(a.options.attributes).forEach(([u, f]) => {
                                c.setAttribute(u, f)
                            }), c.onload = () => a.resolve(c), c.onerror = u => a.reject(new Error("Failed to load script: ".concat(a.callbackOrUrl))), c.src = a.callbackOrUrl, (a.options.appendTo ? document.querySelector(a.options.appendTo) : document.head).appendChild(c), this.scriptElements[i] = c
                        } else throw new Error("Script callback must be a function or URL string")
                    } catch (c) {
                        a.reject(c)
                    }
                }
            },
            loadScriptWithConsent(r, i, o = {}) {
                if (!this.isConsentManagerActive) return null;
                if (Array.isArray(r)) {
                    const a = () => {
                        r.every(l => this.consentTypes[l] === !0) && (typeof i == "function" ? i() : this.registerScript(r[0], i, o))
                    };
                    if (r.every(c => this.consentTypes[c] === !0)) return typeof i == "function" ? (i(), null) : this.registerScript(r[0], i, o);
                    for (const c of r) document.addEventListener("consentChanged", l => {
                        var u, f;
                        ((f = (u = l.detail) == null ? void 0 : u.types) == null ? void 0 : f[c]) === !0 && a()
                    });
                    return null
                } else return this.registerScript(r, i, o)
            },
            loadScriptByUrl(r, i, o = {}) {
                return this.registerScript(r, i, o)
            },
            trackBannerEvent(r, i, o = {}) {
                const a = "cookie_consent_banner_".concat(r, "_").concat(i);
                o.banner_id || (o.banner_id = this.getBannerVersion());
                const c = 50;
                let l = 0;
                const u = () => {
                    if (!(l >= c)) {
                        if (typeof tracktor > "u" || !tracktor || typeof tracktor.customEvent != "function") {
                            l++, setTimeout(u, 100);
                            return
                        }
                        try {
                            tracktor.customEvent(a, o)
                        } catch (f) {
                            console.error(f)
                        }
                    }
                };
                u()
            }
        },
        n;
    if (n = window.consentBannerVersion, t.isConsentManagerActive = window.isConsentManagerActive || !1, !n) return t.showBanner = !1, t;
    n === "6" && (t.showBanner = !1, t.consentTypes[v] = !0, t.consentTypes[x] = !0);
    let s = !1;
    try {
        s = localStorage.getItem("cookie-banner-shown"), s || localStorage.setItem("cookie-banner-shown", "true")
    } catch (r) {
        console.warn("LocalStorage access denied, proceeding without storing banner state.", r)
    }
    if (t.isConsentManagerActive) t.loadConsentFromCookie(), window.ConsentManager = t, t.dispatchConsentChanged(), t.hasConsentBeenSet() && s ? (t.showBanner = !1, t.bannerExpanded = !1, t.consentGranted = !0) : !t.hasConsentBeenSet() && s ? n === "4" && window.consentBannerAlwaysVisible ? (t.showBanner = !0, t.bannerExpanded = !0) : (t.showBanner = !1, t.bannerExpanded = !1) : (t.showBanner = n !== "6", t.trackBannerEvent("open", "standard", {
        banner_id: n,
        screen_size: t.isMobileScreenSize() ? D : j,
        banner_opened_from: "initial_page_load",
        cookie_preferences_on_open: {
            [v]: t.consentTypes[v],
            [x]: t.consentTypes[x]
        }
    }));
    else if (!t.isLocalStorageAvailable()) t.showBanner = !1;
    else {
        const r = localStorage.getItem("cookie-consent");
        if (r) try {
            const i = JSON.parse(r);
            t.isValidConsentData(i) ? (t.consentTypes = { ...t.consentTypes,
                ...i
            }, t.consentGranted = !0, t.showBanner = !1) : (t.deleteInvalidConsent(), t._resetConsentUI())
        } catch (i) {
            t.deleteInvalidConsent(), t._resetConsentUI()
        } else s ? n === "4" && window.consentBannerAlwaysVisible ? (t.showBanner = !0, t.bannerExpanded = !0) : (t.showBanner = !1, t.bannerExpanded = !1) : (t.showBanner = n !== "6", t.trackBannerEvent("open", "standard", {
            banner_id: n,
            screen_size: t.isMobileScreenSize() ? D : j,
            banner_opened_from: "initial_page_load",
            cookie_preferences_on_open: {
                analytics: t.consentTypes[v],
                marketing: t.consentTypes[x]
            }
        }))
    }
    return t
};
q.plugin(us);
window.Alpine = q;
q.store("consentStore", bs());
q.start();
vs(window);
xs(window);
export {
    ws as __vite_legacy_guard
};