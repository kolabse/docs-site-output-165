var nC = Object.defineProperty;
var aC = (t, e, r) => e in t ? nC(t, e, { enumerable: !0, configurable: !0, writable: !0, value: r }) : t[e] = r;
var L = (t, e, r) => aC(t, typeof e != "symbol" ? e + "" : e, r);
var iC = Object.create, sl = Object.defineProperty, sC = Object.getOwnPropertyDescriptor, rd = Object.getOwnPropertyNames, oC = Object.getPrototypeOf, lC = Object.prototype.hasOwnProperty, s = (t, e) => sl(t, "name", { value: e, configurable: !0 }), uC = (t, e) => function() {
  return t && (e = (0, t[rd(t)[0]])(t = 0)), e;
}, re = (t, e) => function() {
  return e || (0, t[rd(t)[0]])((e = { exports: {} }).exports, e), e.exports;
}, cC = (t, e) => {
  for (var r in e)
    sl(t, r, { get: e[r], enumerable: !0 });
}, by = (t, e, r, a) => {
  if (e && typeof e == "object" || typeof e == "function")
    for (let n of rd(e))
      !lC.call(t, n) && n !== r && sl(t, n, { get: () => e[n], enumerable: !(a = sC(e, n)) || a.enumerable });
  return t;
}, nd = (t, e, r) => (r = t != null ? iC(oC(t)) : {}, by(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  sl(r, "default", { value: t, enumerable: !0 }),
  t
)), ad = (t) => by(sl({}, "__esModule", { value: !0 }), t), ol = re({
  "../../node_modules/.pnpm/vscode-jsonrpc@9.0.3/node_modules/vscode-jsonrpc/lib/common/is.js"(t) {
    Object.defineProperty(t, "__esModule", { value: !0 }), t.boolean = e, t.string = r, t.number = a, t.error = n, t.func = i, t.array = o, t.stringArray = u;
    function e(l) {
      return l === !0 || l === !1;
    }
    s(e, "boolean");
    function r(l) {
      return typeof l == "string" || l instanceof String;
    }
    s(r, "string");
    function a(l) {
      return typeof l == "number" || l instanceof Number;
    }
    s(a, "number");
    function n(l) {
      return l instanceof Error;
    }
    s(n, "error");
    function i(l) {
      return typeof l == "function";
    }
    s(i, "func");
    function o(l) {
      return Array.isArray(l);
    }
    s(o, "array");
    function u(l) {
      return o(l) && l.every((c) => r(c));
    }
    s(u, "stringArray");
  }
}), _y = re({
  "../../node_modules/.pnpm/vscode-jsonrpc@9.0.3/node_modules/vscode-jsonrpc/lib/common/messages.js"(t) {
    var G, S, I, T, w, k, b, x, U, Z, Q, ee, ae, pe, ye, De, Oe, Je, Ze, ft, ze, Ge, it, Qe, se;
    var e = t && t.__createBinding || (Object.create ? (function(V, q, z, oe) {
      oe === void 0 && (oe = z);
      var de = Object.getOwnPropertyDescriptor(q, z);
      (!de || ("get" in de ? !q.__esModule : de.writable || de.configurable)) && (de = { enumerable: !0, get: /* @__PURE__ */ s(function() {
        return q[z];
      }, "get") }), Object.defineProperty(V, oe, de);
    }) : (function(V, q, z, oe) {
      oe === void 0 && (oe = z), V[oe] = q[z];
    })), r = t && t.__setModuleDefault || (Object.create ? (function(V, q) {
      Object.defineProperty(V, "default", { enumerable: !0, value: q });
    }) : function(V, q) {
      V.default = q;
    }), a = t && t.__importStar || /* @__PURE__ */ (function() {
      var V = /* @__PURE__ */ s(function(q) {
        return V = Object.getOwnPropertyNames || function(z) {
          var oe = [];
          for (var de in z) Object.prototype.hasOwnProperty.call(z, de) && (oe[oe.length] = de);
          return oe;
        }, V(q);
      }, "ownKeys");
      return function(q) {
        if (q && q.__esModule) return q;
        var z = {};
        if (q != null)
          for (var oe = V(q), de = 0; de < oe.length; de++) oe[de] !== "default" && e(z, q, oe[de]);
        return r(z, q), z;
      };
    })();
    Object.defineProperty(t, "__esModule", { value: !0 }), t.Message = t.NotificationType9 = t.NotificationType8 = t.NotificationType7 = t.NotificationType6 = t.NotificationType5 = t.NotificationType4 = t.NotificationType3 = t.NotificationType2 = t.NotificationType1 = t.NotificationType0 = t.NotificationType = t.RequestType9 = t.RequestType8 = t.RequestType7 = t.RequestType6 = t.RequestType5 = t.RequestType4 = t.RequestType3 = t.RequestType2 = t.RequestType1 = t.RequestType = t.RequestType0 = t.AbstractMessageSignature = t.ParameterStructures = t.ResponseError = t.ErrorCodes = void 0;
    var n = a(ol()), i;
    (function(V) {
      V.ParseError = -32700, V.InvalidRequest = -32600, V.MethodNotFound = -32601, V.InvalidParams = -32602, V.InternalError = -32603, V.jsonrpcReservedErrorRangeStart = -32099, V.serverErrorStart = -32099, V.MessageWriteError = -32099, V.MessageReadError = -32098, V.PendingResponseRejected = -32097, V.ConnectionInactive = -32096, V.ServerNotInitialized = -32002, V.UnknownErrorCode = -32001, V.jsonrpcReservedErrorRangeEnd = -32e3, V.serverErrorEnd = -32e3;
    })(i || (t.ErrorCodes = i = {}));
    var o = (G = class extends Error {
      constructor(z, oe, de) {
        super(oe);
        L(this, "code");
        L(this, "data");
        this.code = n.number(z) ? z : i.UnknownErrorCode, this.data = de, Object.setPrototypeOf(this, G.prototype);
      }
      toJson() {
        const z = {
          code: this.code,
          message: this.message
        };
        return this.data !== void 0 && (z.data = this.data), z;
      }
    }, s(G, "ResponseError"), G);
    t.ResponseError = o;
    var u = (S = class {
      constructor(q) {
        L(this, "kind");
        this.kind = q;
      }
      static is(q) {
        return q === S.auto || q === S.byName || q === S.byPosition;
      }
      toString() {
        return this.kind;
      }
    }, s(S, "ParameterStructures"), /**
     * The parameter structure is automatically inferred on the number of parameters
     * and the parameter type in case of a single param.
     */
    L(S, "auto", new S("auto")), /**
     * Forces `byPosition` parameter structure. This is useful if you have a single
     * parameter which has a literal type.
     */
    L(S, "byPosition", new S("byPosition")), /**
     * Forces `byName` parameter structure. This is only useful when having a single
     * parameter. The library will report errors if used with a different number of
     * parameters.
     */
    L(S, "byName", new S("byName")), S);
    t.ParameterStructures = u;
    var l = (I = class {
      constructor(q, z) {
        L(this, "method");
        L(this, "numberOfParams");
        this.method = q, this.numberOfParams = z;
      }
      get parameterStructures() {
        return u.auto;
      }
    }, s(I, "AbstractMessageSignature"), I);
    t.AbstractMessageSignature = l;
    var c = (T = class extends l {
      constructor(z) {
        super(z, 0);
        /**
         * Clients must not use this property. It is here to ensure correct typing.
         */
        L(this, "_");
      }
    }, s(T, "RequestType0"), T);
    t.RequestType0 = c;
    var f = (w = class extends l {
      constructor(z, oe = u.auto) {
        super(z, 1);
        L(this, "_parameterStructures");
        /**
         * Clients must not use this property. It is here to ensure correct typing.
         */
        L(this, "_");
        this._parameterStructures = oe;
      }
      get parameterStructures() {
        return this._parameterStructures;
      }
    }, s(w, "RequestType"), w);
    t.RequestType = f;
    var p = (k = class extends l {
      constructor(z, oe = u.auto) {
        super(z, 1);
        L(this, "_parameterStructures");
        /**
         * Clients must not use this property. It is here to ensure correct typing.
         */
        L(this, "_");
        this._parameterStructures = oe;
      }
      get parameterStructures() {
        return this._parameterStructures;
      }
    }, s(k, "RequestType1"), k);
    t.RequestType1 = p;
    var h = (b = class extends l {
      constructor(z) {
        super(z, 2);
        /**
         * Clients must not use this property. It is here to ensure correct typing.
         */
        L(this, "_");
      }
    }, s(b, "RequestType2"), b);
    t.RequestType2 = h;
    var y = (x = class extends l {
      constructor(z) {
        super(z, 3);
        /**
         * Clients must not use this property. It is here to ensure correct typing.
         */
        L(this, "_");
      }
    }, s(x, "RequestType3"), x);
    t.RequestType3 = y;
    var A = (U = class extends l {
      constructor(z) {
        super(z, 4);
        /**
         * Clients must not use this property. It is here to ensure correct typing.
         */
        L(this, "_");
      }
    }, s(U, "RequestType4"), U);
    t.RequestType4 = A;
    var v = (Z = class extends l {
      constructor(z) {
        super(z, 5);
        /**
         * Clients must not use this property. It is here to ensure correct typing.
         */
        L(this, "_");
      }
    }, s(Z, "RequestType5"), Z);
    t.RequestType5 = v;
    var R = (Q = class extends l {
      constructor(z) {
        super(z, 6);
        /**
         * Clients must not use this property. It is here to ensure correct typing.
         */
        L(this, "_");
      }
    }, s(Q, "RequestType6"), Q);
    t.RequestType6 = R;
    var m = (ee = class extends l {
      constructor(z) {
        super(z, 7);
        /**
         * Clients must not use this property. It is here to ensure correct typing.
         */
        L(this, "_");
      }
    }, s(ee, "RequestType7"), ee);
    t.RequestType7 = m;
    var g = (ae = class extends l {
      constructor(z) {
        super(z, 8);
        /**
         * Clients must not use this property. It is here to ensure correct typing.
         */
        L(this, "_");
      }
    }, s(ae, "RequestType8"), ae);
    t.RequestType8 = g;
    var E = (pe = class extends l {
      constructor(z) {
        super(z, 9);
        /**
         * Clients must not use this property. It is here to ensure correct typing.
         */
        L(this, "_");
      }
    }, s(pe, "RequestType9"), pe);
    t.RequestType9 = E;
    var _ = (ye = class extends l {
      constructor(z, oe = u.auto) {
        super(z, 1);
        L(this, "_parameterStructures");
        /**
         * Clients must not use this property. It is here to ensure correct typing.
         */
        L(this, "_");
        this._parameterStructures = oe;
      }
      get parameterStructures() {
        return this._parameterStructures;
      }
    }, s(ye, "NotificationType"), ye);
    t.NotificationType = _;
    var P = (De = class extends l {
      constructor(z) {
        super(z, 0);
        /**
         * Clients must not use this property. It is here to ensure correct typing.
         */
        L(this, "_");
      }
    }, s(De, "NotificationType0"), De);
    t.NotificationType0 = P;
    var F = (Oe = class extends l {
      constructor(z, oe = u.auto) {
        super(z, 1);
        L(this, "_parameterStructures");
        /**
         * Clients must not use this property. It is here to ensure correct typing.
         */
        L(this, "_");
        this._parameterStructures = oe;
      }
      get parameterStructures() {
        return this._parameterStructures;
      }
    }, s(Oe, "NotificationType1"), Oe);
    t.NotificationType1 = F;
    var W = (Je = class extends l {
      constructor(z) {
        super(z, 2);
        /**
         * Clients must not use this property. It is here to ensure correct typing.
         */
        L(this, "_");
      }
    }, s(Je, "NotificationType2"), Je);
    t.NotificationType2 = W;
    var le = (Ze = class extends l {
      constructor(z) {
        super(z, 3);
        /**
         * Clients must not use this property. It is here to ensure correct typing.
         */
        L(this, "_");
      }
    }, s(Ze, "NotificationType3"), Ze);
    t.NotificationType3 = le;
    var ge = (ft = class extends l {
      constructor(z) {
        super(z, 4);
        /**
         * Clients must not use this property. It is here to ensure correct typing.
         */
        L(this, "_");
      }
    }, s(ft, "NotificationType4"), ft);
    t.NotificationType4 = ge;
    var X = (ze = class extends l {
      constructor(z) {
        super(z, 5);
        /**
         * Clients must not use this property. It is here to ensure correct typing.
         */
        L(this, "_");
      }
    }, s(ze, "NotificationType5"), ze);
    t.NotificationType5 = X;
    var ve = (Ge = class extends l {
      constructor(z) {
        super(z, 6);
        /**
         * Clients must not use this property. It is here to ensure correct typing.
         */
        L(this, "_");
      }
    }, s(Ge, "NotificationType6"), Ge);
    t.NotificationType6 = ve;
    var Le = (it = class extends l {
      constructor(z) {
        super(z, 7);
        /**
         * Clients must not use this property. It is here to ensure correct typing.
         */
        L(this, "_");
      }
    }, s(it, "NotificationType7"), it);
    t.NotificationType7 = Le;
    var D = (Qe = class extends l {
      constructor(z) {
        super(z, 8);
        /**
         * Clients must not use this property. It is here to ensure correct typing.
         */
        L(this, "_");
      }
    }, s(Qe, "NotificationType8"), Qe);
    t.NotificationType8 = D;
    var N = (se = class extends l {
      constructor(z) {
        super(z, 9);
        /**
         * Clients must not use this property. It is here to ensure correct typing.
         */
        L(this, "_");
      }
    }, s(se, "NotificationType9"), se);
    t.NotificationType9 = N;
    var M;
    (function(V) {
      function q(de) {
        const Me = de;
        return Me && n.string(Me.method) && (n.string(Me.id) || n.number(Me.id));
      }
      s(q, "isRequest"), V.isRequest = q;
      function z(de) {
        const Me = de;
        return Me && n.string(Me.method) && de.id === void 0;
      }
      s(z, "isNotification"), V.isNotification = z;
      function oe(de) {
        const Me = de;
        return Me && (Me.result !== void 0 || !!Me.error) && (n.string(Me.id) || n.number(Me.id) || Me.id === null);
      }
      s(oe, "isResponse"), V.isResponse = oe;
    })(M || (t.Message = M = {}));
  }
}), Sy = re({
  "../../node_modules/.pnpm/vscode-jsonrpc@9.0.3/node_modules/vscode-jsonrpc/lib/common/linkedMap.js"(t) {
    var n, i, o;
    Object.defineProperty(t, "__esModule", { value: !0 }), t.LRUCache = t.LinkedMap = t.Touch = void 0;
    var e;
    (function(u) {
      u.None = 0, u.First = 1, u.AsOld = u.First, u.Last = 2, u.AsNew = u.Last;
    })(e || (t.Touch = e = {}));
    var r = (i = class {
      constructor() {
        L(this, n, "LinkedMap");
        L(this, "_map");
        L(this, "_head");
        L(this, "_tail");
        L(this, "_size");
        L(this, "_state");
        this._map = /* @__PURE__ */ new Map(), this._head = void 0, this._tail = void 0, this._size = 0, this._state = 0;
      }
      clear() {
        this._map.clear(), this._head = void 0, this._tail = void 0, this._size = 0, this._state++;
      }
      isEmpty() {
        return !this._head && !this._tail;
      }
      get size() {
        return this._size;
      }
      get first() {
        var l;
        return (l = this._head) == null ? void 0 : l.value;
      }
      get last() {
        var l;
        return (l = this._tail) == null ? void 0 : l.value;
      }
      before(l) {
        var f;
        const c = this._map.get(l);
        return c ? (f = c.previous) == null ? void 0 : f.value : void 0;
      }
      after(l) {
        var f;
        const c = this._map.get(l);
        return c ? (f = c.next) == null ? void 0 : f.value : void 0;
      }
      has(l) {
        return this._map.has(l);
      }
      get(l, c = e.None) {
        const f = this._map.get(l);
        if (f)
          return c !== e.None && this.touch(f, c), f.value;
      }
      set(l, c, f = e.None) {
        let p = this._map.get(l);
        if (p)
          p.value = c, f !== e.None && this.touch(p, f);
        else {
          switch (p = { key: l, value: c, next: void 0, previous: void 0 }, f) {
            case e.None:
              this.addItemLast(p);
              break;
            case e.First:
              this.addItemFirst(p);
              break;
            case e.Last:
              this.addItemLast(p);
              break;
            default:
              this.addItemLast(p);
              break;
          }
          this._map.set(l, p), this._size++;
        }
        return this;
      }
      delete(l) {
        return !!this.remove(l);
      }
      remove(l) {
        const c = this._map.get(l);
        if (c)
          return this._map.delete(l), this.removeItem(c), this._size--, c.value;
      }
      shift() {
        if (!this._head && !this._tail)
          return;
        if (!this._head || !this._tail)
          throw new Error("Invalid list");
        const l = this._head;
        return this._map.delete(l.key), this.removeItem(l), this._size--, l.value;
      }
      forEach(l, c) {
        const f = this._state;
        let p = this._head;
        for (; p; ) {
          if (c ? l.bind(c)(p.value, p.key, this) : l(p.value, p.key, this), this._state !== f)
            throw new Error("LinkedMap got modified during iteration.");
          p = p.next;
        }
      }
      keys() {
        const l = this._state;
        let c = this._head;
        const f = {
          [Symbol.iterator]: () => f,
          next: /* @__PURE__ */ s(() => {
            if (this._state !== l)
              throw new Error("LinkedMap got modified during iteration.");
            if (c) {
              const p = { value: c.key, done: !1 };
              return c = c.next, p;
            } else
              return { value: void 0, done: !0 };
          }, "next")
        };
        return f;
      }
      values() {
        const l = this._state;
        let c = this._head;
        const f = {
          [Symbol.iterator]: () => f,
          next: /* @__PURE__ */ s(() => {
            if (this._state !== l)
              throw new Error("LinkedMap got modified during iteration.");
            if (c) {
              const p = { value: c.value, done: !1 };
              return c = c.next, p;
            } else
              return { value: void 0, done: !0 };
          }, "next")
        };
        return f;
      }
      entries() {
        const l = this._state;
        let c = this._head;
        const f = {
          [Symbol.iterator]: () => f,
          next: /* @__PURE__ */ s(() => {
            if (this._state !== l)
              throw new Error("LinkedMap got modified during iteration.");
            if (c) {
              const p = { value: [c.key, c.value], done: !1 };
              return c = c.next, p;
            } else
              return { value: void 0, done: !0 };
          }, "next")
        };
        return f;
      }
      [(n = Symbol.toStringTag, Symbol.iterator)]() {
        return this.entries();
      }
      trimOld(l) {
        if (l >= this.size)
          return;
        if (l === 0) {
          this.clear();
          return;
        }
        let c = this._head, f = this.size;
        for (; c && f > l; )
          this._map.delete(c.key), c = c.next, f--;
        this._head = c, this._size = f, c && (c.previous = void 0), this._state++;
      }
      addItemFirst(l) {
        if (!this._head && !this._tail)
          this._tail = l;
        else if (this._head)
          l.next = this._head, this._head.previous = l;
        else
          throw new Error("Invalid list");
        this._head = l, this._state++;
      }
      addItemLast(l) {
        if (!this._head && !this._tail)
          this._head = l;
        else if (this._tail)
          l.previous = this._tail, this._tail.next = l;
        else
          throw new Error("Invalid list");
        this._tail = l, this._state++;
      }
      removeItem(l) {
        if (l === this._head && l === this._tail)
          this._head = void 0, this._tail = void 0;
        else if (l === this._head) {
          if (!l.next)
            throw new Error("Invalid list");
          l.next.previous = void 0, this._head = l.next;
        } else if (l === this._tail) {
          if (!l.previous)
            throw new Error("Invalid list");
          l.previous.next = void 0, this._tail = l.previous;
        } else {
          const c = l.next, f = l.previous;
          if (!c || !f)
            throw new Error("Invalid list");
          c.previous = f, f.next = c;
        }
        l.next = void 0, l.previous = void 0, this._state++;
      }
      touch(l, c) {
        if (!this._head || !this._tail)
          throw new Error("Invalid list");
        if (!(c !== e.First && c !== e.Last)) {
          if (c === e.First) {
            if (l === this._head)
              return;
            const f = l.next, p = l.previous;
            l === this._tail ? (p.next = void 0, this._tail = p) : (f.previous = p, p.next = f), l.previous = void 0, l.next = this._head, this._head.previous = l, this._head = l, this._state++;
          } else if (c === e.Last) {
            if (l === this._tail)
              return;
            const f = l.next, p = l.previous;
            l === this._head ? (f.previous = void 0, this._head = f) : (f.previous = p, p.next = f), l.next = void 0, l.previous = this._tail, this._tail.next = l, this._tail = l, this._state++;
          }
        }
      }
      toJSON() {
        const l = [];
        return this.forEach((c, f) => {
          l.push([f, c]);
        }), l;
      }
      fromJSON(l) {
        this.clear();
        for (const [c, f] of l)
          this.set(c, f);
      }
    }, s(i, "LinkedMap"), i);
    t.LinkedMap = r;
    var a = (o = class extends r {
      constructor(c, f = 1) {
        super();
        L(this, "_limit");
        L(this, "_ratio");
        this._limit = c, this._ratio = Math.min(Math.max(0, f), 1);
      }
      get limit() {
        return this._limit;
      }
      set limit(c) {
        this._limit = c, this.checkTrim();
      }
      get ratio() {
        return this._ratio;
      }
      set ratio(c) {
        this._ratio = Math.min(Math.max(0, c), 1), this.checkTrim();
      }
      get(c, f = e.AsNew) {
        return super.get(c, f);
      }
      peek(c) {
        return super.get(c, e.None);
      }
      set(c, f) {
        return super.set(c, f, e.Last), this.checkTrim(), this;
      }
      checkTrim() {
        this.size > this._limit && this.trimOld(Math.round(this._limit * this._ratio));
      }
    }, s(o, "LRUCache"), o);
    t.LRUCache = a;
  }
}), fC = re({
  "../../node_modules/.pnpm/vscode-jsonrpc@9.0.3/node_modules/vscode-jsonrpc/lib/common/disposable.js"(t) {
    Object.defineProperty(t, "__esModule", { value: !0 }), t.Disposable = void 0;
    var e;
    (function(r) {
      function a(n) {
        return {
          dispose: n
        };
      }
      s(a, "create"), r.create = a;
    })(e || (t.Disposable = e = {}));
  }
}), Vr = re({
  "../../node_modules/.pnpm/vscode-jsonrpc@9.0.3/node_modules/vscode-jsonrpc/lib/common/ral.js"(t) {
    Object.defineProperty(t, "__esModule", { value: !0 });
    var e;
    function r() {
      if (e === void 0)
        throw new Error("No runtime abstraction layer installed");
      return e;
    }
    s(r, "RAL"), (function(a) {
      function n(i) {
        if (i === void 0)
          throw new Error("No runtime abstraction layer provided");
        e = i;
      }
      s(n, "install"), a.install = n;
    })(r || (r = {})), t.default = r;
  }
}), ll = re({
  "../../node_modules/.pnpm/vscode-jsonrpc@9.0.3/node_modules/vscode-jsonrpc/lib/common/events.js"(t) {
    var o, u;
    var e = t && t.__importDefault || function(l) {
      return l && l.__esModule ? l : { default: l };
    };
    Object.defineProperty(t, "__esModule", { value: !0 }), t.Emitter = t.Event = void 0;
    var r = e(Vr()), a;
    (function(l) {
      const c = { dispose() {
      } };
      l.None = function() {
        return c;
      };
    })(a || (t.Event = a = {}));
    var n = (o = class {
      constructor() {
        L(this, "_callbacks");
        L(this, "_contexts");
      }
      add(c, f = null, p) {
        this._callbacks || (this._callbacks = [], this._contexts = []), this._callbacks.push(c), this._contexts.push(f), Array.isArray(p) && p.push({ dispose: /* @__PURE__ */ s(() => this.remove(c, f), "dispose") });
      }
      remove(c, f = null) {
        if (!this._callbacks)
          return;
        let p = !1;
        for (let h = 0, y = this._callbacks.length; h < y; h++)
          if (this._callbacks[h] === c)
            if (this._contexts[h] === f) {
              this._callbacks.splice(h, 1), this._contexts.splice(h, 1);
              return;
            } else
              p = !0;
        if (p)
          throw new Error("When adding a listener with a context, you should remove it with the same context");
      }
      invoke(...c) {
        if (!this._callbacks)
          return [];
        const f = [], p = this._callbacks.slice(0), h = this._contexts.slice(0);
        for (let y = 0, A = p.length; y < A; y++)
          try {
            f.push(p[y].apply(h[y], c));
          } catch (v) {
            (0, r.default)().console.error(v);
          }
        return f;
      }
      isEmpty() {
        return !this._callbacks || this._callbacks.length === 0;
      }
      dispose() {
        this._callbacks = void 0, this._contexts = void 0;
      }
    }, s(o, "CallbackList"), o), i = (u = class {
      constructor(c) {
        L(this, "_options");
        L(this, "_event");
        L(this, "_callbacks");
        this._options = c;
      }
      /**
       * For the public to allow to subscribe
       * to events from this Emitter
       */
      get event() {
        return this._event || (this._event = (c, f, p) => {
          this._callbacks || (this._callbacks = new n()), this._options && this._options.onFirstListenerAdd && this._callbacks.isEmpty() && this._options.onFirstListenerAdd(this), this._callbacks.add(c, f);
          const h = {
            dispose: /* @__PURE__ */ s(() => {
              this._callbacks && (this._callbacks.remove(c, f), h.dispose = u._noop, this._options && this._options.onLastListenerRemove && this._callbacks.isEmpty() && this._options.onLastListenerRemove(this));
            }, "dispose")
          };
          return Array.isArray(p) && p.push(h), h;
        }), this._event;
      }
      /**
       * To be kept private to fire an event to
       * subscribers
       */
      fire(c) {
        this._callbacks && this._callbacks.invoke.call(this._callbacks, c);
      }
      dispose() {
        this._callbacks && (this._callbacks.dispose(), this._callbacks = void 0);
      }
    }, s(u, "Emitter"), L(u, "_noop", /* @__PURE__ */ s(function() {
    }, "_noop")), u);
    t.Emitter = i;
  }
}), id = re({
  "../../node_modules/.pnpm/vscode-jsonrpc@9.0.3/node_modules/vscode-jsonrpc/lib/common/cancellation.js"(t) {
    var h, y;
    var e = t && t.__createBinding || (Object.create ? (function(A, v, R, m) {
      m === void 0 && (m = R);
      var g = Object.getOwnPropertyDescriptor(v, R);
      (!g || ("get" in g ? !v.__esModule : g.writable || g.configurable)) && (g = { enumerable: !0, get: /* @__PURE__ */ s(function() {
        return v[R];
      }, "get") }), Object.defineProperty(A, m, g);
    }) : (function(A, v, R, m) {
      m === void 0 && (m = R), A[m] = v[R];
    })), r = t && t.__setModuleDefault || (Object.create ? (function(A, v) {
      Object.defineProperty(A, "default", { enumerable: !0, value: v });
    }) : function(A, v) {
      A.default = v;
    }), a = t && t.__importStar || /* @__PURE__ */ (function() {
      var A = /* @__PURE__ */ s(function(v) {
        return A = Object.getOwnPropertyNames || function(R) {
          var m = [];
          for (var g in R) Object.prototype.hasOwnProperty.call(R, g) && (m[m.length] = g);
          return m;
        }, A(v);
      }, "ownKeys");
      return function(v) {
        if (v && v.__esModule) return v;
        var R = {};
        if (v != null)
          for (var m = A(v), g = 0; g < m.length; g++) m[g] !== "default" && e(R, v, m[g]);
        return r(R, v), R;
      };
    })(), n = t && t.__importDefault || function(A) {
      return A && A.__esModule ? A : { default: A };
    };
    Object.defineProperty(t, "__esModule", { value: !0 }), t.CancellationTokenSource = t.CancellationToken = void 0;
    var i = n(Vr()), o = a(ol()), u = ll(), l;
    (function(A) {
      A.None = Object.freeze({
        isCancellationRequested: !1,
        onCancellationRequested: u.Event.None
      }), A.Cancelled = Object.freeze({
        isCancellationRequested: !0,
        onCancellationRequested: u.Event.None
      });
      function v(R) {
        const m = R;
        return m && (m === A.None || m === A.Cancelled || o.boolean(m.isCancellationRequested) && !!m.onCancellationRequested);
      }
      s(v, "is"), A.is = v;
    })(l || (t.CancellationToken = l = {}));
    var c = Object.freeze(function(A, v) {
      const R = (0, i.default)().timer.setTimeout(A.bind(v), 0);
      return { dispose() {
        R.dispose();
      } };
    }), f = (h = class {
      constructor() {
        L(this, "_isCancelled", !1);
        L(this, "_emitter");
      }
      cancel() {
        this._isCancelled || (this._isCancelled = !0, this._emitter && (this._emitter.fire(void 0), this.dispose()));
      }
      get isCancellationRequested() {
        return this._isCancelled;
      }
      get onCancellationRequested() {
        return this._isCancelled ? c : (this._emitter || (this._emitter = new u.Emitter()), this._emitter.event);
      }
      dispose() {
        this._emitter && (this._emitter.dispose(), this._emitter = void 0);
      }
    }, s(h, "MutableToken"), h), p = (y = class {
      constructor() {
        L(this, "_token");
      }
      get token() {
        return this._token || (this._token = new f()), this._token;
      }
      cancel() {
        this._token ? this._token.cancel() : this._token = l.Cancelled;
      }
      dispose() {
        this._token ? this._token instanceof f && this._token.dispose() : this._token = l.None;
      }
    }, s(y, "CancellationTokenSource"), y);
    t.CancellationTokenSource = p;
  }
}), pC = re({
  "../../node_modules/.pnpm/vscode-jsonrpc@9.0.3/node_modules/vscode-jsonrpc/lib/common/sharedArrayCancellation.js"(t) {
    var u, l, c, f;
    Object.defineProperty(t, "__esModule", { value: !0 }), t.SharedArrayReceiverStrategy = t.SharedArraySenderStrategy = void 0;
    var e = id(), r;
    (function(p) {
      p.Continue = 0, p.Cancelled = 1;
    })(r || (r = {}));
    var a = (u = class {
      constructor() {
        L(this, "buffers");
        this.buffers = /* @__PURE__ */ new Map();
      }
      enableCancellation(h) {
        if (h.id === null)
          return;
        const y = new SharedArrayBuffer(4), A = new Int32Array(y, 0, 1);
        A[0] = r.Continue, this.buffers.set(h.id, y), h.$cancellationData = y;
      }
      async sendCancellation(h, y) {
        const A = this.buffers.get(y);
        if (A === void 0)
          return;
        const v = new Int32Array(A, 0, 1);
        Atomics.store(v, 0, r.Cancelled);
      }
      cleanup(h) {
        this.buffers.delete(h);
      }
      dispose() {
        this.buffers.clear();
      }
    }, s(u, "SharedArraySenderStrategy"), u);
    t.SharedArraySenderStrategy = a;
    var n = (l = class {
      constructor(h) {
        L(this, "data");
        this.data = new Int32Array(h, 0, 1);
      }
      get isCancellationRequested() {
        return Atomics.load(this.data, 0) === r.Cancelled;
      }
      get onCancellationRequested() {
        throw new Error("Cancellation over SharedArrayBuffer doesn't support cancellation events");
      }
    }, s(l, "SharedArrayBufferCancellationToken"), l), i = (c = class {
      constructor(h) {
        L(this, "token");
        this.token = new n(h);
      }
      cancel() {
      }
      dispose() {
      }
    }, s(c, "SharedArrayBufferCancellationTokenSource"), c), o = (f = class {
      constructor() {
        L(this, "kind", "request");
      }
      createCancellationTokenSource(h) {
        const y = h.$cancellationData;
        return y === void 0 ? new e.CancellationTokenSource() : new i(y);
      }
    }, s(f, "SharedArrayReceiverStrategy"), f);
    t.SharedArrayReceiverStrategy = o;
  }
}), wy = re({
  "../../node_modules/.pnpm/vscode-jsonrpc@9.0.3/node_modules/vscode-jsonrpc/lib/common/semaphore.js"(t) {
    var n;
    var e = t && t.__importDefault || function(i) {
      return i && i.__esModule ? i : { default: i };
    };
    Object.defineProperty(t, "__esModule", { value: !0 }), t.Semaphore = void 0;
    var r = e(Vr()), a = (n = class {
      constructor(o = 1) {
        L(this, "_capacity");
        L(this, "_active");
        L(this, "_waiting");
        if (o <= 0)
          throw new Error("Capacity must be greater than 0");
        this._capacity = o, this._active = 0, this._waiting = [];
      }
      lock(o) {
        return new Promise((u, l) => {
          this._waiting.push({ thunk: o, resolve: u, reject: l }), this.runNext();
        });
      }
      get active() {
        return this._active;
      }
      runNext() {
        this._waiting.length === 0 || this._active === this._capacity || (0, r.default)().timer.setImmediate(() => this.doRunNext());
      }
      doRunNext() {
        if (this._waiting.length === 0 || this._active === this._capacity)
          return;
        const o = this._waiting.shift();
        if (this._active++, this._active > this._capacity)
          throw new Error("Too many thunks active");
        try {
          const u = o.thunk();
          u instanceof Promise ? u.then((l) => {
            this._active--, o.resolve(l), this.runNext();
          }, (l) => {
            this._active--, o.reject(l), this.runNext();
          }) : (this._active--, o.resolve(u), this.runNext());
        } catch (u) {
          this._active--, o.reject(u), this.runNext();
        }
      }
    }, s(n, "Semaphore"), n);
    t.Semaphore = a;
  }
}), dC = re({
  "../../node_modules/.pnpm/vscode-jsonrpc@9.0.3/node_modules/vscode-jsonrpc/lib/common/messageReader.js"(t) {
    var y, A;
    var e = t && t.__createBinding || (Object.create ? (function(v, R, m, g) {
      g === void 0 && (g = m);
      var E = Object.getOwnPropertyDescriptor(R, m);
      (!E || ("get" in E ? !R.__esModule : E.writable || E.configurable)) && (E = { enumerable: !0, get: /* @__PURE__ */ s(function() {
        return R[m];
      }, "get") }), Object.defineProperty(v, g, E);
    }) : (function(v, R, m, g) {
      g === void 0 && (g = m), v[g] = R[m];
    })), r = t && t.__setModuleDefault || (Object.create ? (function(v, R) {
      Object.defineProperty(v, "default", { enumerable: !0, value: R });
    }) : function(v, R) {
      v.default = R;
    }), a = t && t.__importStar || /* @__PURE__ */ (function() {
      var v = /* @__PURE__ */ s(function(R) {
        return v = Object.getOwnPropertyNames || function(m) {
          var g = [];
          for (var E in m) Object.prototype.hasOwnProperty.call(m, E) && (g[g.length] = E);
          return g;
        }, v(R);
      }, "ownKeys");
      return function(R) {
        if (R && R.__esModule) return R;
        var m = {};
        if (R != null)
          for (var g = v(R), E = 0; E < g.length; E++) g[E] !== "default" && e(m, R, g[E]);
        return r(m, R), m;
      };
    })(), n = t && t.__importDefault || function(v) {
      return v && v.__esModule ? v : { default: v };
    };
    Object.defineProperty(t, "__esModule", { value: !0 }), t.ReadableStreamMessageReader = t.AbstractMessageReader = t.MessageReader = void 0;
    var i = n(Vr()), o = a(ol()), u = ll(), l = wy(), c;
    (function(v) {
      function R(m) {
        const g = m;
        return g && o.func(g.listen) && o.func(g.dispose) && o.func(g.onError) && o.func(g.onClose) && o.func(g.onPartialMessage);
      }
      s(R, "is"), v.is = R;
    })(c || (t.MessageReader = c = {}));
    var f = (y = class {
      constructor() {
        L(this, "errorEmitter");
        L(this, "closeEmitter");
        L(this, "partialMessageEmitter");
        this.errorEmitter = new u.Emitter(), this.closeEmitter = new u.Emitter(), this.partialMessageEmitter = new u.Emitter();
      }
      dispose() {
        this.errorEmitter.dispose(), this.closeEmitter.dispose(), this.partialMessageEmitter.dispose();
      }
      get onError() {
        return this.errorEmitter.event;
      }
      fireError(R) {
        this.errorEmitter.fire(this.asError(R));
      }
      get onClose() {
        return this.closeEmitter.event;
      }
      fireClose() {
        this.closeEmitter.fire(void 0);
      }
      get onPartialMessage() {
        return this.partialMessageEmitter.event;
      }
      firePartialMessage(R) {
        this.partialMessageEmitter.fire(R);
      }
      asError(R) {
        return R instanceof Error ? R : new Error(`Reader received error. Reason: ${o.string(R.message) ? R.message : "unknown"}`);
      }
    }, s(y, "AbstractMessageReader"), y);
    t.AbstractMessageReader = f;
    var p;
    (function(v) {
      function R(m) {
        let g, E;
        const _ = /* @__PURE__ */ new Map();
        let P;
        const F = /* @__PURE__ */ new Map();
        if (m === void 0 || typeof m == "string")
          g = m ?? "utf-8";
        else {
          if (g = m.charset ?? "utf-8", m.contentDecoder !== void 0 && (E = m.contentDecoder, _.set(E.name, E)), m.contentDecoders !== void 0)
            for (const W of m.contentDecoders)
              _.set(W.name, W);
          if (m.contentTypeDecoder !== void 0 && (P = m.contentTypeDecoder, F.set(P.name, P)), m.contentTypeDecoders !== void 0)
            for (const W of m.contentTypeDecoders)
              F.set(W.name, W);
        }
        return P === void 0 && (P = (0, i.default)().applicationJson.decoder, F.set(P.name, P)), { charset: g, contentDecoder: E, contentDecoders: _, contentTypeDecoder: P, contentTypeDecoders: F };
      }
      s(R, "fromOptions"), v.fromOptions = R;
    })(p || (p = {}));
    var h = (A = class extends f {
      constructor(m, g) {
        super();
        L(this, "readable");
        L(this, "options");
        L(this, "callback");
        L(this, "nextMessageLength");
        L(this, "messageToken");
        L(this, "buffer");
        L(this, "partialMessageTimer");
        L(this, "_partialMessageTimeout");
        L(this, "readSemaphore");
        this.readable = m, this.options = p.fromOptions(g), this.buffer = (0, i.default)().messageBuffer.create(this.options.charset), this._partialMessageTimeout = 1e4, this.nextMessageLength = -1, this.messageToken = 0, this.readSemaphore = new l.Semaphore(1);
      }
      set partialMessageTimeout(m) {
        this._partialMessageTimeout = m;
      }
      get partialMessageTimeout() {
        return this._partialMessageTimeout;
      }
      listen(m) {
        this.nextMessageLength = -1, this.messageToken = 0, this.partialMessageTimer = void 0, this.callback = m;
        const g = this.readable.onData((E) => {
          this.onData(E);
        });
        return this.readable.onError((E) => this.fireError(E)), this.readable.onClose(() => this.fireClose()), g;
      }
      onData(m) {
        try {
          for (this.buffer.append(m); ; ) {
            if (this.nextMessageLength === -1) {
              const E = this.buffer.tryReadHeaders(!0);
              if (!E)
                return;
              const _ = E.get("content-length");
              if (!_) {
                this.fireError(new Error(`Header must provide a Content-Length property.
${JSON.stringify(Object.fromEntries(E))}`));
                return;
              }
              const P = parseInt(_);
              if (isNaN(P)) {
                this.fireError(new Error(`Content-Length value must be a number. Got ${_}`));
                return;
              }
              this.nextMessageLength = P;
            }
            const g = this.buffer.tryReadBody(this.nextMessageLength);
            if (g === void 0) {
              this.setPartialMessageTimer();
              return;
            }
            this.clearPartialMessageTimer(), this.nextMessageLength = -1, this.readSemaphore.lock(async () => {
              const E = this.options.contentDecoder !== void 0 ? await this.options.contentDecoder.decode(g) : g, _ = await this.options.contentTypeDecoder.decode(E, this.options);
              this.callback(_);
            }).catch((E) => {
              this.fireError(E);
            });
          }
        } catch (g) {
          this.fireError(g);
        }
      }
      clearPartialMessageTimer() {
        this.partialMessageTimer && (this.partialMessageTimer.dispose(), this.partialMessageTimer = void 0);
      }
      setPartialMessageTimer() {
        this.clearPartialMessageTimer(), !(this._partialMessageTimeout <= 0) && (this.partialMessageTimer = (0, i.default)().timer.setTimeout((m, g) => {
          this.partialMessageTimer = void 0, m === this.messageToken && (this.firePartialMessage({ messageToken: m, waitingTime: g }), this.setPartialMessageTimer());
        }, this._partialMessageTimeout, this.messageToken, this._partialMessageTimeout));
      }
    }, s(A, "ReadableStreamMessageReader"), A);
    t.ReadableStreamMessageReader = h;
  }
}), mC = re({
  "../../node_modules/.pnpm/vscode-jsonrpc@9.0.3/node_modules/vscode-jsonrpc/lib/common/messageWriter.js"(t) {
    var v, R;
    var e = t && t.__createBinding || (Object.create ? (function(m, g, E, _) {
      _ === void 0 && (_ = E);
      var P = Object.getOwnPropertyDescriptor(g, E);
      (!P || ("get" in P ? !g.__esModule : P.writable || P.configurable)) && (P = { enumerable: !0, get: /* @__PURE__ */ s(function() {
        return g[E];
      }, "get") }), Object.defineProperty(m, _, P);
    }) : (function(m, g, E, _) {
      _ === void 0 && (_ = E), m[_] = g[E];
    })), r = t && t.__setModuleDefault || (Object.create ? (function(m, g) {
      Object.defineProperty(m, "default", { enumerable: !0, value: g });
    }) : function(m, g) {
      m.default = g;
    }), a = t && t.__importStar || /* @__PURE__ */ (function() {
      var m = /* @__PURE__ */ s(function(g) {
        return m = Object.getOwnPropertyNames || function(E) {
          var _ = [];
          for (var P in E) Object.prototype.hasOwnProperty.call(E, P) && (_[_.length] = P);
          return _;
        }, m(g);
      }, "ownKeys");
      return function(g) {
        if (g && g.__esModule) return g;
        var E = {};
        if (g != null)
          for (var _ = m(g), P = 0; P < _.length; P++) _[P] !== "default" && e(E, g, _[P]);
        return r(E, g), E;
      };
    })(), n = t && t.__importDefault || function(m) {
      return m && m.__esModule ? m : { default: m };
    };
    Object.defineProperty(t, "__esModule", { value: !0 }), t.WriteableStreamMessageWriter = t.AbstractMessageWriter = t.MessageWriter = void 0;
    var i = n(Vr()), o = a(ol()), u = wy(), l = ll(), c = "Content-Length: ", f = `\r
`, p;
    (function(m) {
      function g(E) {
        const _ = E;
        return _ && o.func(_.dispose) && o.func(_.onClose) && o.func(_.onError) && o.func(_.write);
      }
      s(g, "is"), m.is = g;
    })(p || (t.MessageWriter = p = {}));
    var h = (v = class {
      constructor() {
        L(this, "errorEmitter");
        L(this, "closeEmitter");
        this.errorEmitter = new l.Emitter(), this.closeEmitter = new l.Emitter();
      }
      dispose() {
        this.errorEmitter.dispose(), this.closeEmitter.dispose();
      }
      get onError() {
        return this.errorEmitter.event;
      }
      fireError(g, E, _) {
        this.errorEmitter.fire([this.asError(g), E, _]);
      }
      get onClose() {
        return this.closeEmitter.event;
      }
      fireClose() {
        this.closeEmitter.fire(void 0);
      }
      asError(g) {
        return g instanceof Error ? g : new Error(`Writer received error. Reason: ${o.string(g.message) ? g.message : "unknown"}`);
      }
    }, s(v, "AbstractMessageWriter"), v);
    t.AbstractMessageWriter = h;
    var y;
    (function(m) {
      function g(E) {
        return E === void 0 || typeof E == "string" ? { charset: E ?? "utf-8", contentTypeEncoder: (0, i.default)().applicationJson.encoder } : { charset: E.charset ?? "utf-8", contentEncoder: E.contentEncoder, contentTypeEncoder: E.contentTypeEncoder ?? (0, i.default)().applicationJson.encoder };
      }
      s(g, "fromOptions"), m.fromOptions = g;
    })(y || (y = {}));
    var A = (R = class extends h {
      constructor(E, _) {
        super();
        L(this, "writable");
        L(this, "options");
        L(this, "errorCount");
        L(this, "writeSemaphore");
        this.writable = E, this.options = y.fromOptions(_), this.errorCount = 0, this.writeSemaphore = new u.Semaphore(1), this.writable.onError((P) => this.fireError(P)), this.writable.onClose(() => this.fireClose());
      }
      async write(E) {
        return this.writeSemaphore.lock(async () => this.options.contentTypeEncoder.encode(E, this.options).then((P) => this.options.contentEncoder !== void 0 ? this.options.contentEncoder.encode(P) : P).then((P) => {
          const F = [];
          return F.push(c, P.byteLength.toString(), f), F.push(f), this.doWrite(E, F, P);
        }, (P) => {
          throw this.fireError(P), P;
        }));
      }
      async doWrite(E, _, P) {
        try {
          return await this.writable.write(_.join(""), "ascii"), this.writable.write(P);
        } catch (F) {
          return this.handleError(F, E), Promise.reject(F);
        }
      }
      handleError(E, _) {
        this.errorCount++, this.fireError(E, _, this.errorCount);
      }
      end() {
        this.writable.end();
      }
    }, s(R, "WriteableStreamMessageWriter"), R);
    t.WriteableStreamMessageWriter = A;
  }
}), hC = re({
  "../../node_modules/.pnpm/vscode-jsonrpc@9.0.3/node_modules/vscode-jsonrpc/lib/common/messageBuffer.js"(t) {
    var i;
    Object.defineProperty(t, "__esModule", { value: !0 }), t.AbstractMessageBuffer = void 0;
    var e = 13, r = 10, a = `\r
`, n = (i = class {
      constructor(u = "utf-8") {
        L(this, "_encoding");
        L(this, "_chunks");
        L(this, "_totalLength");
        this._encoding = u, this._chunks = [], this._totalLength = 0;
      }
      get encoding() {
        return this._encoding;
      }
      append(u) {
        const l = typeof u == "string" ? this.fromString(u, this._encoding) : u;
        this._chunks.push(l), this._totalLength += l.byteLength;
      }
      tryReadHeaders(u = !1) {
        if (this._chunks.length === 0)
          return;
        let l = 0, c = 0, f = 0, p = 0;
        e: for (; c < this._chunks.length; ) {
          const v = this._chunks[c];
          for (f = 0; f < v.length; ) {
            switch (v[f]) {
              case e:
                switch (l) {
                  case 0:
                    l = 1;
                    break;
                  case 2:
                    l = 3;
                    break;
                  default:
                    l = 0;
                }
                break;
              case r:
                switch (l) {
                  case 1:
                    l = 2;
                    break;
                  case 3:
                    l = 4, f++;
                    break e;
                  default:
                    l = 0;
                }
                break;
              default:
                l = 0;
            }
            f++;
          }
          p += v.byteLength, c++;
        }
        if (l !== 4)
          return;
        const h = this._read(p + f), y = /* @__PURE__ */ new Map(), A = this.toString(h, "ascii").split(a);
        if (A.length < 2)
          return y;
        for (let v = 0; v < A.length - 2; v++) {
          const R = A[v], m = R.indexOf(":");
          if (m === -1)
            throw new Error(`Message header must separate key and value using ':'
${R}`);
          const g = R.substr(0, m), E = R.substr(m + 1).trim();
          y.set(u ? g.toLowerCase() : g, E);
        }
        return y;
      }
      tryReadBody(u) {
        if (!(this._totalLength < u))
          return this._read(u);
      }
      get numberOfBytes() {
        return this._totalLength;
      }
      _read(u) {
        if (u === 0)
          return this.emptyBuffer();
        if (u > this._totalLength)
          throw new Error("Cannot read so many bytes!");
        if (this._chunks[0].byteLength === u) {
          const p = this._chunks[0];
          return this._chunks.shift(), this._totalLength -= u, this.asNative(p);
        }
        if (this._chunks[0].byteLength > u) {
          const p = this._chunks[0], h = this.asNative(p, u);
          return this._chunks[0] = p.slice(u), this._totalLength -= u, h;
        }
        const l = this.allocNative(u);
        let c = 0;
        const f = 0;
        for (; u > 0; ) {
          const p = this._chunks[f];
          if (p.byteLength > u) {
            const h = p.slice(0, u);
            l.set(h, c), c += u, this._chunks[f] = p.slice(u), this._totalLength -= u, u -= u;
          } else
            l.set(p, c), c += p.byteLength, this._chunks.shift(), this._totalLength -= p.byteLength, u -= p.byteLength;
        }
        return l;
      }
    }, s(i, "AbstractMessageBuffer"), i);
    t.AbstractMessageBuffer = n;
  }
}), yC = re({
  "../../node_modules/.pnpm/vscode-jsonrpc@9.0.3/node_modules/vscode-jsonrpc/lib/common/connection.js"(t) {
    var S, I;
    var e = t && t.__createBinding || (Object.create ? (function(T, w, k, b) {
      b === void 0 && (b = k);
      var x = Object.getOwnPropertyDescriptor(w, k);
      (!x || ("get" in x ? !w.__esModule : x.writable || x.configurable)) && (x = { enumerable: !0, get: /* @__PURE__ */ s(function() {
        return w[k];
      }, "get") }), Object.defineProperty(T, b, x);
    }) : (function(T, w, k, b) {
      b === void 0 && (b = k), T[b] = w[k];
    })), r = t && t.__setModuleDefault || (Object.create ? (function(T, w) {
      Object.defineProperty(T, "default", { enumerable: !0, value: w });
    }) : function(T, w) {
      T.default = w;
    }), a = t && t.__importStar || /* @__PURE__ */ (function() {
      var T = /* @__PURE__ */ s(function(w) {
        return T = Object.getOwnPropertyNames || function(k) {
          var b = [];
          for (var x in k) Object.prototype.hasOwnProperty.call(k, x) && (b[b.length] = x);
          return b;
        }, T(w);
      }, "ownKeys");
      return function(w) {
        if (w && w.__esModule) return w;
        var k = {};
        if (w != null)
          for (var b = T(w), x = 0; x < b.length; x++) b[x] !== "default" && e(k, w, b[x]);
        return r(k, w), k;
      };
    })(), n = t && t.__importDefault || function(T) {
      return T && T.__esModule ? T : { default: T };
    };
    Object.defineProperty(t, "__esModule", { value: !0 }), t.ConnectionOptions = t.MessageStrategy = t.CancellationStrategy = t.CancellationSenderStrategy = t.CancellationReceiverStrategy = t.RequestCancellationReceiverStrategy = t.IdCancellationReceiverStrategy = t.ConnectionStrategy = t.ConnectionError = t.ConnectionErrors = t.LogTraceNotification = t.SetTraceNotification = t.TraceFormat = t.TraceValues = t.TraceValue = t.Trace = t.NullLogger = t.ProgressType = t.ProgressToken = void 0, t.createMessageConnection = G;
    var i = n(Vr()), o = a(ol()), u = _y(), l = Sy(), c = ll(), f = id(), p;
    (function(T) {
      T.type = new u.NotificationType("$/cancelRequest");
    })(p || (p = {}));
    var h;
    (function(T) {
      function w(k) {
        return typeof k == "string" || typeof k == "number";
      }
      s(w, "is"), T.is = w;
    })(h || (t.ProgressToken = h = {}));
    var y;
    (function(T) {
      T.type = new u.NotificationType("$/progress");
    })(y || (y = {}));
    var A = (S = class {
      constructor() {
        /**
         * Clients must not use these properties. They are here to ensure correct typing.
         * in TypeScript
         */
        L(this, "__");
        L(this, "_pr");
      }
    }, s(S, "ProgressType"), S);
    t.ProgressType = A;
    var v;
    (function(T) {
      function w(k) {
        return o.func(k);
      }
      s(w, "is"), T.is = w;
    })(v || (v = {})), t.NullLogger = Object.freeze({
      error: /* @__PURE__ */ s(() => {
      }, "error"),
      warn: /* @__PURE__ */ s(() => {
      }, "warn"),
      info: /* @__PURE__ */ s(() => {
      }, "info"),
      log: /* @__PURE__ */ s(() => {
      }, "log")
    });
    var R;
    (function(T) {
      T[T.Off = 0] = "Off", T[T.Messages = 1] = "Messages", T[T.Compact = 2] = "Compact", T[T.Verbose = 3] = "Verbose";
    })(R || (t.Trace = R = {}));
    var m;
    (function(T) {
      T.Off = "off", T.Messages = "messages", T.Compact = "compact", T.Verbose = "verbose";
    })(m || (t.TraceValue = m = {})), t.TraceValues = m, (function(T) {
      function w(b) {
        if (!o.string(b))
          return T.Off;
        switch (b = b.toLowerCase(), b) {
          case "off":
            return T.Off;
          case "messages":
            return T.Messages;
          case "compact":
            return T.Compact;
          case "verbose":
            return T.Verbose;
          default:
            return T.Off;
        }
      }
      s(w, "fromString"), T.fromString = w;
      function k(b) {
        switch (b) {
          case T.Off:
            return "off";
          case T.Messages:
            return "messages";
          case T.Compact:
            return "compact";
          case T.Verbose:
            return "verbose";
          default:
            return "off";
        }
      }
      s(k, "toString"), T.toString = k;
    })(R || (t.Trace = R = {}));
    var g;
    (function(T) {
      T.Text = "text", T.JSON = "json";
    })(g || (t.TraceFormat = g = {})), (function(T) {
      function w(k) {
        return o.string(k) ? (k = k.toLowerCase(), k === "json" ? T.JSON : T.Text) : T.Text;
      }
      s(w, "fromString"), T.fromString = w;
    })(g || (t.TraceFormat = g = {}));
    var E;
    (function(T) {
      T.type = new u.NotificationType("$/setTrace");
    })(E || (t.SetTraceNotification = E = {}));
    var _;
    (function(T) {
      T.type = new u.NotificationType("$/logTrace");
    })(_ || (t.LogTraceNotification = _ = {}));
    var P;
    (function(T) {
      T[T.Closed = 1] = "Closed", T[T.Disposed = 2] = "Disposed", T[T.AlreadyListening = 3] = "AlreadyListening";
    })(P || (t.ConnectionErrors = P = {}));
    var F = (I = class extends Error {
      constructor(k, b) {
        super(b);
        L(this, "code");
        this.code = k, Object.setPrototypeOf(this, I.prototype);
      }
    }, s(I, "ConnectionError"), I);
    t.ConnectionError = F;
    var W;
    (function(T) {
      function w(k) {
        const b = k;
        return b && o.func(b.cancelUndispatched);
      }
      s(w, "is"), T.is = w;
    })(W || (t.ConnectionStrategy = W = {}));
    var le;
    (function(T) {
      function w(k) {
        const b = k;
        return b && (b.kind === void 0 || b.kind === "id") && o.func(b.createCancellationTokenSource) && (b.dispose === void 0 || o.func(b.dispose));
      }
      s(w, "is"), T.is = w;
    })(le || (t.IdCancellationReceiverStrategy = le = {}));
    var ge;
    (function(T) {
      function w(k) {
        const b = k;
        return b && b.kind === "request" && o.func(b.createCancellationTokenSource) && (b.dispose === void 0 || o.func(b.dispose));
      }
      s(w, "is"), T.is = w;
    })(ge || (t.RequestCancellationReceiverStrategy = ge = {}));
    var X;
    (function(T) {
      T.Message = Object.freeze({
        createCancellationTokenSource(k) {
          return new f.CancellationTokenSource();
        }
      });
      function w(k) {
        return le.is(k) || ge.is(k);
      }
      s(w, "is"), T.is = w;
    })(X || (t.CancellationReceiverStrategy = X = {}));
    var ve;
    (function(T) {
      T.Message = Object.freeze({
        sendCancellation(k, b) {
          return k.sendNotification(p.type, { id: b });
        },
        cleanup(k) {
        }
      });
      function w(k) {
        const b = k;
        return b && o.func(b.sendCancellation) && o.func(b.cleanup);
      }
      s(w, "is"), T.is = w;
    })(ve || (t.CancellationSenderStrategy = ve = {}));
    var Le;
    (function(T) {
      T.Message = Object.freeze({
        receiver: X.Message,
        sender: ve.Message
      });
      function w(k) {
        const b = k;
        return b && X.is(b.receiver) && ve.is(b.sender);
      }
      s(w, "is"), T.is = w;
    })(Le || (t.CancellationStrategy = Le = {}));
    var D;
    (function(T) {
      function w(k) {
        const b = k;
        return b && o.func(b.handleMessage);
      }
      s(w, "is"), T.is = w;
    })(D || (t.MessageStrategy = D = {}));
    var N;
    (function(T) {
      function w(k) {
        const b = k;
        return b && (Le.is(b.cancellationStrategy) || W.is(b.connectionStrategy) || D.is(b.messageStrategy) || o.number(b.maxParallelism));
      }
      s(w, "is"), T.is = w;
    })(N || (t.ConnectionOptions = N = {}));
    var M;
    (function(T) {
      T[T.New = 1] = "New", T[T.Listening = 2] = "Listening", T[T.Closed = 3] = "Closed", T[T.Disposed = 4] = "Disposed";
    })(M || (M = {}));
    function G(T, w, k, b) {
      const x = k !== void 0 ? k : t.NullLogger;
      let U = 0, Z = 0, Q = 0;
      const ee = "2.0", ae = (b == null ? void 0 : b.maxParallelism) ?? -1;
      let pe = 0, ye;
      const De = /* @__PURE__ */ new Map();
      let Oe;
      const Je = /* @__PURE__ */ new Map(), Ze = /* @__PURE__ */ new Map();
      let ft, ze = new l.LinkedMap(), Ge = /* @__PURE__ */ new Map(), it = /* @__PURE__ */ new Set(), Qe = /* @__PURE__ */ new Map(), se = R.Off, V = g.Text, q, z = M.New;
      const oe = new c.Emitter(), de = new c.Emitter(), Me = new c.Emitter(), Ws = new c.Emitter(), Qr = new c.Emitter(), gt = b && b.cancellationStrategy ? b.cancellationStrategy : Le.Message;
      function qs($) {
      }
      s(qs, "cancelUndispatched");
      function en() {
        return z === M.Listening;
      }
      s(en, "isListening");
      function tn() {
        return z === M.Closed;
      }
      s(tn, "isClosed");
      function wt() {
        return z === M.Disposed;
      }
      s(wt, "isDisposed");
      function rn() {
        (z === M.New || z === M.Listening) && (z = M.Closed, de.fire(void 0));
      }
      s(rn, "closeHandler");
      function Hs($) {
        oe.fire([$, void 0, void 0]);
      }
      s(Hs, "readErrorHandler");
      function Ys($) {
        oe.fire($);
      }
      s(Ys, "writeErrorHandler"), T.onClose(rn), T.onError(Hs), w.onClose(rn), w.onError(Ys);
      function nn($) {
        if ($ === null)
          throw new Error("Can't send requests with id null since the response can't be correlated.");
        return "req-" + $.toString();
      }
      s(nn, "createRequestQueueKey");
      function Xs($) {
        return $ === null ? "res-unknown-" + (++Q).toString() : "res-" + $.toString();
      }
      s(Xs, "createResponseQueueKey");
      function Js() {
        return "not-" + (++Z).toString();
      }
      s(Js, "createNotificationQueueKey");
      function Zs($, O) {
        u.Message.isRequest(O) ? $.set(nn(O.id), O) : u.Message.isResponse(O) ? ae === -1 ? $.set(Xs(O.id), O) : sn(O) : $.set(Js(), O);
      }
      s(Zs, "addMessageToQueue");
      function vr() {
        ft || ze.size === 0 || ae !== -1 && pe >= ae || (ft = (0, i.default)().timer.setImmediate(async () => {
          if (ft = void 0, ze.size === 0 || ae !== -1 && pe >= ae)
            return;
          const $ = ze.shift();
          let O;
          try {
            pe++;
            const j = b == null ? void 0 : b.messageStrategy;
            D.is(j) ? O = j.handleMessage($, an) : O = an($);
          } catch (j) {
            x.error(`Processing message queue failed: ${j.toString()}`);
          } finally {
            O instanceof Promise ? O.then(() => {
              pe--, vr();
            }).catch((j) => {
              x.error(`Processing message queue failed: ${j.toString()}`);
            }) : pe--, vr();
          }
        }));
      }
      s(vr, "triggerMessageQueue");
      async function an($) {
        return u.Message.isRequest($) ? Qs($) : u.Message.isNotification($) ? eo($) : u.Message.isResponse($) ? sn($) : to($);
      }
      s(an, "handleMessage");
      const gl = /* @__PURE__ */ s(($) => {
        try {
          if (u.Message.isNotification($) && $.method === p.type.method) {
            const O = $.params.id, j = nn(O), B = ze.get(j);
            if (u.Message.isRequest(B)) {
              const Ee = b == null ? void 0 : b.connectionStrategy, he = Ee && Ee.cancelUndispatched ? Ee.cancelUndispatched(B, qs) : void 0;
              if (he && (he.error !== void 0 || he.result !== void 0)) {
                ze.delete(j), Qe.delete(O), he.id = B.id, Tr(he, $.method, Date.now()), w.write(he).catch(() => x.error("Sending response for canceled message failed."));
                return;
              }
            }
            const ue = Qe.get(O);
            if (ue !== void 0) {
              ue.cancel(), $r($);
              return;
            } else
              it.add(O);
          }
          Zs(ze, $);
        } finally {
          vr();
        }
      }, "callback");
      async function Qs($) {
        if (wt())
          return Promise.resolve();
        function O(_e, qe, Se) {
          const we = {
            jsonrpc: ee,
            id: $.id
          };
          return _e instanceof u.ResponseError ? we.error = _e.toJson() : we.result = _e === void 0 ? null : _e, Tr(we, qe, Se), w.write(we);
        }
        s(O, "reply");
        function j(_e, qe, Se) {
          const we = {
            jsonrpc: ee,
            id: $.id,
            error: _e.toJson()
          };
          return Tr(we, qe, Se), w.write(we);
        }
        s(j, "replyError"), ao($);
        const B = De.get($.method);
        let ue, Ee;
        B && (ue = B.type, Ee = B.handler);
        const he = Date.now();
        if (Ee || ye) {
          const _e = $.id ?? String(Date.now()), qe = le.is(gt.receiver) ? gt.receiver.createCancellationTokenSource(_e) : gt.receiver.createCancellationTokenSource($);
          $.id !== null && it.has($.id) && qe.cancel(), $.id !== null && Qe.set(_e, qe);
          try {
            let Se;
            if (Ee)
              if ($.params === void 0) {
                if (ue !== void 0 && ue.numberOfParams !== 0)
                  return j(new u.ResponseError(u.ErrorCodes.InvalidParams, `Request ${$.method} defines ${ue.numberOfParams} params but received none.`), $.method, he);
                Se = Ee(qe.token);
              } else if (Array.isArray($.params)) {
                if (ue !== void 0 && ue.parameterStructures === u.ParameterStructures.byName)
                  return j(new u.ResponseError(u.ErrorCodes.InvalidParams, `Request ${$.method} defines parameters by name but received parameters by position`), $.method, he);
                Se = Ee(...$.params, qe.token);
              } else {
                if (ue !== void 0 && ue.parameterStructures === u.ParameterStructures.byPosition)
                  return j(new u.ResponseError(u.ErrorCodes.InvalidParams, `Request ${$.method} defines parameters by position but received parameters by name`), $.method, he);
                Se = Ee($.params, qe.token);
              }
            else ye && (Se = ye($.method, $.params, qe.token));
            const we = await Se;
            await O(we, $.method, he);
          } catch (Se) {
            Se instanceof u.ResponseError ? await O(Se, $.method, he) : Se && o.string(Se.message) ? await j(new u.ResponseError(u.ErrorCodes.InternalError, `Request ${$.method} failed with message: ${Se.message}`), $.method, he) : await j(new u.ResponseError(u.ErrorCodes.InternalError, `Request ${$.method} failed unexpectedly without providing any details.`), $.method, he);
          } finally {
            Qe.delete(_e);
          }
        } else
          await j(new u.ResponseError(u.ErrorCodes.MethodNotFound, `Unhandled method ${$.method}`), $.method, he);
      }
      s(Qs, "handleRequest");
      function sn($) {
        if (!wt())
          if ($.id === null)
            $.error ? x.error(`Received response message without id: Error is: 
${JSON.stringify($.error, void 0, 4)}`) : x.error("Received response message without id. No further error information provided.");
          else {
            const O = $.id, j = Ge.get(O);
            if (io($, j), j !== void 0) {
              Ge.delete(O);
              try {
                if ($.error) {
                  const B = $.error;
                  j.reject(new u.ResponseError(B.code, B.message, B.data));
                } else if ($.result !== void 0)
                  j.resolve($.result);
                else
                  throw new Error("Should never happen.");
              } catch (B) {
                B.message ? x.error(`Response handler '${j.method}' failed with message: ${B.message}`) : x.error(`Response handler '${j.method}' failed unexpectedly.`);
              }
            }
          }
      }
      s(sn, "handleResponse");
      async function eo($) {
        if (wt())
          return;
        let O, j;
        if ($.method === p.type.method) {
          const B = $.params.id;
          it.delete(B), $r($);
          return;
        } else {
          const B = Je.get($.method);
          B && (j = B.handler, O = B.type);
        }
        if (j || Oe)
          try {
            if ($r($), j)
              if ($.params === void 0)
                O !== void 0 && O.numberOfParams !== 0 && O.parameterStructures !== u.ParameterStructures.byName && x.error(`Notification ${$.method} defines ${O.numberOfParams} params but received none.`), await j();
              else if (Array.isArray($.params)) {
                const B = $.params;
                $.method === y.type.method && B.length === 2 && h.is(B[0]) ? await j({ token: B[0], value: B[1] }) : (O !== void 0 && (O.parameterStructures === u.ParameterStructures.byName && x.error(`Notification ${$.method} defines parameters by name but received parameters by position`), O.numberOfParams !== $.params.length && x.error(`Notification ${$.method} defines ${O.numberOfParams} params but received ${B.length} arguments`)), await j(...B));
              } else
                O !== void 0 && O.parameterStructures === u.ParameterStructures.byPosition && x.error(`Notification ${$.method} defines parameters by position but received parameters by name`), await j($.params);
            else Oe && await Oe($.method, $.params);
          } catch (B) {
            B.message ? x.error(`Notification handler '${$.method}' failed with message: ${B.message}`) : x.error(`Notification handler '${$.method}' failed unexpectedly.`);
          }
        else
          Me.fire($);
      }
      s(eo, "handleNotification");
      function to($) {
        if (!$) {
          x.error("Received empty message.");
          return;
        }
        x.error(`Received message which is neither a response nor a notification message:
${JSON.stringify($, null, 4)}`);
        const O = $;
        if (o.string(O.id) || o.number(O.id)) {
          const j = O.id, B = Ge.get(j);
          B && B.reject(new Error("The received response has neither a result nor an error property."));
        }
      }
      s(to, "handleInvalidMessage");
      function vt($) {
        if ($ != null)
          switch (se) {
            case R.Verbose:
              return JSON.stringify($, null, 4);
            case R.Compact:
              return JSON.stringify($);
            default:
              return;
          }
      }
      s(vt, "stringifyTrace");
      function ro($) {
        if (!(se === R.Off || !q))
          if (V === g.Text) {
            let O;
            (se === R.Verbose || se === R.Compact) && $.params && (O = `Params: ${vt($.params)}`), q.log(`Sending request '${$.method} - (${$.id})'.`, O);
          } else
            Pt("send-request", $);
      }
      s(ro, "traceSendingRequest");
      function no($) {
        if (!(se === R.Off || !q))
          if (V === g.Text) {
            let O;
            (se === R.Verbose || se === R.Compact) && ($.params ? O = `Params: ${vt($.params)}` : O = "No parameters provided."), q.log(`Sending notification '${$.method}'.`, O);
          } else
            Pt("send-notification", $);
      }
      s(no, "traceSendingNotification");
      function Tr($, O, j) {
        if (!(se === R.Off || !q))
          if (V === g.Text) {
            let B;
            (se === R.Verbose || se === R.Compact) && ($.error && $.error.data ? B = `Error data: ${vt($.error.data)}` : $.result ? B = `Result: ${vt($.result)}` : $.error === void 0 && (B = "No result returned."));
            const ue = $.error ? ` Request failed: ${$.error.message} (${$.error.code}).` : "";
            q.log(`Sending response '${O} - (${$.id})'. Processing request took ${Date.now() - j}ms.${ue}`, B);
          } else
            Pt("send-response", $);
      }
      s(Tr, "traceSendingResponse");
      function ao($) {
        if (!(se === R.Off || !q))
          if (V === g.Text) {
            let O;
            (se === R.Verbose || se === R.Compact) && $.params && (O = `Params: ${vt($.params)}`), q.log(`Received request '${$.method} - (${$.id})'.`, O);
          } else
            Pt("receive-request", $);
      }
      s(ao, "traceReceivedRequest");
      function $r($) {
        if (!(se === R.Off || !q || $.method === _.type.method))
          if (V === g.Text) {
            let O;
            (se === R.Verbose || se === R.Compact) && ($.params ? O = `Params: ${vt($.params)}` : O = "No parameters provided."), q.log(`Received notification '${$.method}'.`, O);
          } else
            Pt("receive-notification", $);
      }
      s($r, "traceReceivedNotification");
      function io($, O) {
        if (!(se === R.Off || !q))
          if (V === g.Text) {
            let j;
            if ((se === R.Verbose || se === R.Compact) && ($.error && $.error.data ? j = `Error data: ${vt($.error.data)}` : $.result ? j = `Result: ${vt($.result)}` : $.error === void 0 && (j = "No result returned.")), O) {
              const B = $.error ? ` Request failed: ${$.error.message} (${$.error.code}).` : "";
              q.log(`Received response '${O.method} - (${$.id})' in ${Date.now() - O.timerStart}ms.${B}`, j);
            } else
              q.log(`Received response ${$.id} without active response promise.`, j);
          } else
            Pt("receive-response", $);
      }
      s(io, "traceReceivedResponse");
      function Pt($, O) {
        if (!q || se === R.Off)
          return;
        const j = {
          isLSPMessage: !0,
          type: $,
          message: O,
          timestamp: Date.now()
        };
        q.log(j);
      }
      s(Pt, "logLSPMessage");
      function Ut() {
        if (tn())
          throw new F(P.Closed, "Connection is closed.");
        if (wt())
          throw new F(P.Disposed, "Connection is disposed.");
      }
      s(Ut, "throwIfClosedOrDisposed");
      function so() {
        if (en())
          throw new F(P.AlreadyListening, "Connection is already listening");
      }
      s(so, "throwIfListening");
      function oo() {
        if (!en())
          throw new Error("Call listen() first.");
      }
      s(oo, "throwIfNotListening");
      function Bt($) {
        return $ === void 0 ? null : $;
      }
      s(Bt, "undefinedToNull");
      function d($) {
        if ($ !== null)
          return $;
      }
      s(d, "nullToUndefined");
      function H($) {
        return $ != null && !Array.isArray($) && typeof $ == "object";
      }
      s(H, "isNamedParam");
      function te($, O) {
        switch ($) {
          case u.ParameterStructures.auto:
            return H(O) ? d(O) : [Bt(O)];
          case u.ParameterStructures.byName:
            if (!H(O))
              throw new Error("Received parameters by name but param is not an object literal.");
            return d(O);
          case u.ParameterStructures.byPosition:
            return [Bt(O)];
          default:
            throw new Error(`Unknown parameter structure ${$.toString()}`);
        }
      }
      s(te, "computeSingleParam");
      function K($, O) {
        let j;
        const B = $.numberOfParams;
        switch (B) {
          case 0:
            j = void 0;
            break;
          case 1:
            j = te($.parameterStructures, O[0]);
            break;
          default:
            j = [];
            for (let ue = 0; ue < O.length && ue < B; ue++)
              j.push(Bt(O[ue]));
            if (O.length < B)
              for (let ue = O.length; ue < B; ue++)
                j.push(null);
            break;
        }
        return j;
      }
      s(K, "computeMessageParams");
      const J = {
        sendNotification: /* @__PURE__ */ s(($, ...O) => {
          Ut();
          let j, B;
          if (o.string($)) {
            j = $;
            const Ee = O[0];
            let he = 0, _e = u.ParameterStructures.auto;
            u.ParameterStructures.is(Ee) && (he = 1, _e = Ee);
            const qe = O.length, Se = qe - he;
            switch (Se) {
              case 0:
                B = void 0;
                break;
              case 1:
                B = te(_e, O[he]);
                break;
              default:
                if (_e === u.ParameterStructures.byName)
                  throw new Error(`Received ${Se} parameters for 'by Name' notification parameter structure.`);
                B = O.slice(he, qe).map((we) => Bt(we));
                break;
            }
          } else {
            const Ee = O;
            j = $.method, B = K($, Ee);
          }
          const ue = {
            jsonrpc: ee,
            method: j,
            params: B
          };
          return no(ue), w.write(ue).catch((Ee) => {
            throw x.error("Sending notification failed."), Ee;
          });
        }, "sendNotification"),
        onNotification: /* @__PURE__ */ s(($, O) => {
          Ut();
          let j;
          return o.func($) ? Oe = $ : O && (o.string($) ? (j = $, Je.set($, { type: void 0, handler: O })) : (j = $.method, Je.set($.method, { type: $, handler: O }))), {
            dispose: /* @__PURE__ */ s(() => {
              var B;
              j !== void 0 ? ((B = Je.get(j)) == null ? void 0 : B.handler) === O && Je.delete(j) : Oe === $ && (Oe = void 0);
            }, "dispose")
          };
        }, "onNotification"),
        onProgress: /* @__PURE__ */ s(($, O, j) => {
          if (Ze.has(O))
            throw new Error(`Progress handler for token ${O} already registered`);
          return Ze.set(O, j), {
            dispose: /* @__PURE__ */ s(() => {
              Ze.get(O) === j && Ze.delete(O);
            }, "dispose")
          };
        }, "onProgress"),
        sendProgress: /* @__PURE__ */ s(($, O, j) => J.sendNotification(y.type, { token: O, value: j }), "sendProgress"),
        onUnhandledProgress: Ws.event,
        sendRequest: /* @__PURE__ */ s(($, ...O) => {
          Ut(), oo();
          function j(we, At) {
            const Vt = gt.sender.sendCancellation(we, At);
            Vt === void 0 ? x.log(`Received no promise from cancellation strategy when cancelling id ${At}`) : Vt.catch(() => {
              x.log(`Sending cancellation messages for id ${At} failed.`);
            });
          }
          s(j, "sendCancellation");
          let B, ue, Ee;
          if (o.string($)) {
            B = $;
            const we = O[0], At = O[O.length - 1];
            let Vt = 0, lo = u.ParameterStructures.auto;
            u.ParameterStructures.is(we) && (Vt = 1, lo = we);
            let Rr = O.length;
            f.CancellationToken.is(At) && (Rr = Rr - 1, Ee = At);
            const Kt = Rr - Vt;
            switch (Kt) {
              case 0:
                ue = void 0;
                break;
              case 1:
                ue = te(lo, O[Vt]);
                break;
              default:
                if (lo === u.ParameterStructures.byName)
                  throw new Error(`Received ${Kt} parameters for 'by Name' request parameter structure.`);
                ue = O.slice(Vt, Rr).map((rC) => Bt(rC));
                break;
            }
          } else {
            const we = O;
            B = $.method, ue = K($, we);
            const At = $.numberOfParams;
            Ee = f.CancellationToken.is(we[At]) ? we[At] : void 0;
          }
          const he = U++;
          let _e, qe = !1;
          Ee !== void 0 && (Ee.isCancellationRequested ? qe = !0 : _e = Ee.onCancellationRequested(() => {
            j(J, he);
          }));
          const Se = {
            jsonrpc: ee,
            id: he,
            method: B,
            params: ue
          };
          return ro(Se), typeof gt.sender.enableCancellation == "function" && gt.sender.enableCancellation(Se), new Promise(async (we, At) => {
            const Vt = /* @__PURE__ */ s((Kt) => {
              we(Kt), gt.sender.cleanup(he), _e == null || _e.dispose();
            }, "resolveWithCleanup"), lo = /* @__PURE__ */ s((Kt) => {
              At(Kt), gt.sender.cleanup(he), _e == null || _e.dispose();
            }, "rejectWithCleanup"), Rr = { method: B, timerStart: Date.now(), resolve: Vt, reject: lo };
            try {
              Ge.set(he, Rr), await w.write(Se), qe && j(J, he);
            } catch (Kt) {
              Ge.delete(he), Rr.reject(new u.ResponseError(u.ErrorCodes.MessageWriteError, Kt.message ? Kt.message : "Unknown reason")), x.error("Sending request failed.");
            }
          });
        }, "sendRequest"),
        onRequest: /* @__PURE__ */ s(($, O) => {
          Ut();
          let j = null;
          return v.is($) ? (j = void 0, ye = $) : o.string($) ? (j = null, O !== void 0 && (j = $, De.set($, { handler: O, type: void 0 }))) : O !== void 0 && (j = $.method, De.set($.method, { type: $, handler: O })), {
            dispose: /* @__PURE__ */ s(() => {
              var B;
              j !== null && (j !== void 0 ? ((B = De.get(j)) == null ? void 0 : B.handler) === O && De.delete(j) : ye === $ && (ye = void 0));
            }, "dispose")
          };
        }, "onRequest"),
        hasPendingResponse: /* @__PURE__ */ s(() => Ge.size > 0, "hasPendingResponse"),
        trace: /* @__PURE__ */ s(async ($, O, j) => {
          let B = !1, ue = g.Text;
          j !== void 0 && (o.boolean(j) ? B = j : (B = j.sendNotification || !1, ue = j.traceFormat || g.Text)), se = $, V = ue, se === R.Off ? q = void 0 : q = O, B && !tn() && !wt() && await J.sendNotification(E.type, { value: R.toString($) });
        }, "trace"),
        onError: oe.event,
        onClose: de.event,
        onUnhandledNotification: Me.event,
        onDispose: Qr.event,
        end: /* @__PURE__ */ s(() => {
          w.end();
        }, "end"),
        dispose: /* @__PURE__ */ s(() => {
          if (wt())
            return;
          z = M.Disposed, Qr.fire(void 0);
          const $ = new u.ResponseError(u.ErrorCodes.PendingResponseRejected, "Pending response rejected since connection got disposed");
          for (const O of Ge.values())
            O.reject($);
          Ge = /* @__PURE__ */ new Map(), Qe = /* @__PURE__ */ new Map(), it = /* @__PURE__ */ new Set(), ze = new l.LinkedMap(), o.func(w.dispose) && w.dispose(), o.func(T.dispose) && T.dispose();
        }, "dispose"),
        listen: /* @__PURE__ */ s(() => {
          Ut(), so(), z = M.Listening, T.listen(gl);
        }, "listen"),
        inspect: /* @__PURE__ */ s(() => {
          (0, i.default)().console.log("inspect");
        }, "inspect")
      };
      return J.onNotification(_.type, ($) => {
        if (se === R.Off || !q)
          return;
        const O = se === R.Verbose || se === R.Compact;
        q.log($.message, O ? $.verbose : void 0);
      }), J.onNotification(y.type, async ($) => {
        const O = Ze.get($.token);
        O ? await O($.value) : Ws.fire($);
      }), J;
    }
    s(G, "createMessageConnection");
  }
}), ul = re({
  "../../node_modules/.pnpm/vscode-jsonrpc@9.0.3/node_modules/vscode-jsonrpc/lib/common/api.js"(t) {
    var e = t && t.__importDefault || function(y) {
      return y && y.__esModule ? y : { default: y };
    };
    Object.defineProperty(t, "__esModule", { value: !0 }), t.ProgressType = t.ProgressToken = t.createMessageConnection = t.NullLogger = t.ConnectionOptions = t.ConnectionStrategy = t.AbstractMessageBuffer = t.WriteableStreamMessageWriter = t.AbstractMessageWriter = t.MessageWriter = t.ReadableStreamMessageReader = t.AbstractMessageReader = t.MessageReader = t.SharedArrayReceiverStrategy = t.SharedArraySenderStrategy = t.CancellationToken = t.CancellationTokenSource = t.Emitter = t.Event = t.Disposable = t.LRUCache = t.Touch = t.LinkedMap = t.ParameterStructures = t.NotificationType9 = t.NotificationType8 = t.NotificationType7 = t.NotificationType6 = t.NotificationType5 = t.NotificationType4 = t.NotificationType3 = t.NotificationType2 = t.NotificationType1 = t.NotificationType0 = t.NotificationType = t.ErrorCodes = t.ResponseError = t.RequestType9 = t.RequestType8 = t.RequestType7 = t.RequestType6 = t.RequestType5 = t.RequestType4 = t.RequestType3 = t.RequestType2 = t.RequestType1 = t.RequestType0 = t.RequestType = t.Message = t.RAL = void 0, t.MessageStrategy = t.CancellationStrategy = t.CancellationSenderStrategy = t.RequestCancellationReceiverStrategy = t.IdCancellationReceiverStrategy = t.CancellationReceiverStrategy = t.ConnectionError = t.ConnectionErrors = t.LogTraceNotification = t.SetTraceNotification = t.TraceFormat = t.TraceValues = t.TraceValue = t.Trace = void 0;
    var r = _y();
    Object.defineProperty(t, "Message", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return r.Message;
    }, "get") }), Object.defineProperty(t, "RequestType", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return r.RequestType;
    }, "get") }), Object.defineProperty(t, "RequestType0", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return r.RequestType0;
    }, "get") }), Object.defineProperty(t, "RequestType1", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return r.RequestType1;
    }, "get") }), Object.defineProperty(t, "RequestType2", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return r.RequestType2;
    }, "get") }), Object.defineProperty(t, "RequestType3", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return r.RequestType3;
    }, "get") }), Object.defineProperty(t, "RequestType4", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return r.RequestType4;
    }, "get") }), Object.defineProperty(t, "RequestType5", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return r.RequestType5;
    }, "get") }), Object.defineProperty(t, "RequestType6", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return r.RequestType6;
    }, "get") }), Object.defineProperty(t, "RequestType7", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return r.RequestType7;
    }, "get") }), Object.defineProperty(t, "RequestType8", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return r.RequestType8;
    }, "get") }), Object.defineProperty(t, "RequestType9", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return r.RequestType9;
    }, "get") }), Object.defineProperty(t, "ResponseError", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return r.ResponseError;
    }, "get") }), Object.defineProperty(t, "ErrorCodes", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return r.ErrorCodes;
    }, "get") }), Object.defineProperty(t, "NotificationType", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return r.NotificationType;
    }, "get") }), Object.defineProperty(t, "NotificationType0", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return r.NotificationType0;
    }, "get") }), Object.defineProperty(t, "NotificationType1", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return r.NotificationType1;
    }, "get") }), Object.defineProperty(t, "NotificationType2", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return r.NotificationType2;
    }, "get") }), Object.defineProperty(t, "NotificationType3", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return r.NotificationType3;
    }, "get") }), Object.defineProperty(t, "NotificationType4", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return r.NotificationType4;
    }, "get") }), Object.defineProperty(t, "NotificationType5", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return r.NotificationType5;
    }, "get") }), Object.defineProperty(t, "NotificationType6", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return r.NotificationType6;
    }, "get") }), Object.defineProperty(t, "NotificationType7", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return r.NotificationType7;
    }, "get") }), Object.defineProperty(t, "NotificationType8", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return r.NotificationType8;
    }, "get") }), Object.defineProperty(t, "NotificationType9", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return r.NotificationType9;
    }, "get") }), Object.defineProperty(t, "ParameterStructures", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return r.ParameterStructures;
    }, "get") });
    var a = Sy();
    Object.defineProperty(t, "LinkedMap", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return a.LinkedMap;
    }, "get") }), Object.defineProperty(t, "LRUCache", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return a.LRUCache;
    }, "get") }), Object.defineProperty(t, "Touch", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return a.Touch;
    }, "get") });
    var n = fC();
    Object.defineProperty(t, "Disposable", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return n.Disposable;
    }, "get") });
    var i = ll();
    Object.defineProperty(t, "Event", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return i.Event;
    }, "get") }), Object.defineProperty(t, "Emitter", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return i.Emitter;
    }, "get") });
    var o = id();
    Object.defineProperty(t, "CancellationTokenSource", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return o.CancellationTokenSource;
    }, "get") }), Object.defineProperty(t, "CancellationToken", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return o.CancellationToken;
    }, "get") });
    var u = pC();
    Object.defineProperty(t, "SharedArraySenderStrategy", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return u.SharedArraySenderStrategy;
    }, "get") }), Object.defineProperty(t, "SharedArrayReceiverStrategy", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return u.SharedArrayReceiverStrategy;
    }, "get") });
    var l = dC();
    Object.defineProperty(t, "MessageReader", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return l.MessageReader;
    }, "get") }), Object.defineProperty(t, "AbstractMessageReader", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return l.AbstractMessageReader;
    }, "get") }), Object.defineProperty(t, "ReadableStreamMessageReader", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return l.ReadableStreamMessageReader;
    }, "get") });
    var c = mC();
    Object.defineProperty(t, "MessageWriter", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return c.MessageWriter;
    }, "get") }), Object.defineProperty(t, "AbstractMessageWriter", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return c.AbstractMessageWriter;
    }, "get") }), Object.defineProperty(t, "WriteableStreamMessageWriter", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return c.WriteableStreamMessageWriter;
    }, "get") });
    var f = hC();
    Object.defineProperty(t, "AbstractMessageBuffer", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return f.AbstractMessageBuffer;
    }, "get") });
    var p = yC();
    Object.defineProperty(t, "ConnectionStrategy", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return p.ConnectionStrategy;
    }, "get") }), Object.defineProperty(t, "ConnectionOptions", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return p.ConnectionOptions;
    }, "get") }), Object.defineProperty(t, "NullLogger", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return p.NullLogger;
    }, "get") }), Object.defineProperty(t, "createMessageConnection", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return p.createMessageConnection;
    }, "get") }), Object.defineProperty(t, "ProgressToken", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return p.ProgressToken;
    }, "get") }), Object.defineProperty(t, "ProgressType", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return p.ProgressType;
    }, "get") }), Object.defineProperty(t, "Trace", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return p.Trace;
    }, "get") }), Object.defineProperty(t, "TraceValue", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return p.TraceValue;
    }, "get") }), Object.defineProperty(t, "TraceFormat", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return p.TraceFormat;
    }, "get") }), Object.defineProperty(t, "SetTraceNotification", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return p.SetTraceNotification;
    }, "get") }), Object.defineProperty(t, "LogTraceNotification", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return p.LogTraceNotification;
    }, "get") }), Object.defineProperty(t, "ConnectionErrors", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return p.ConnectionErrors;
    }, "get") }), Object.defineProperty(t, "ConnectionError", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return p.ConnectionError;
    }, "get") }), Object.defineProperty(t, "CancellationReceiverStrategy", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return p.CancellationReceiverStrategy;
    }, "get") }), Object.defineProperty(t, "IdCancellationReceiverStrategy", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return p.IdCancellationReceiverStrategy;
    }, "get") }), Object.defineProperty(t, "RequestCancellationReceiverStrategy", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return p.RequestCancellationReceiverStrategy;
    }, "get") }), Object.defineProperty(t, "CancellationSenderStrategy", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return p.CancellationSenderStrategy;
    }, "get") }), Object.defineProperty(t, "CancellationStrategy", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return p.CancellationStrategy;
    }, "get") }), Object.defineProperty(t, "MessageStrategy", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return p.MessageStrategy;
    }, "get") }), Object.defineProperty(t, "TraceValues", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return p.TraceValues;
    }, "get") });
    var h = e(Vr());
    t.RAL = h.default;
  }
}), xu = {};
cC(xu, {
  AnnotatedTextEdit: () => Ht,
  ApplyKind: () => df,
  ChangeAnnotation: () => or,
  ChangeAnnotationIdentifier: () => Fe,
  CodeAction: () => Pf,
  CodeActionContext: () => wf,
  CodeActionKind: () => Sf,
  CodeActionTag: () => Vl,
  CodeActionTriggerKind: () => Io,
  CodeDescription: () => tf,
  CodeLens: () => If,
  Color: () => jl,
  ColorInformation: () => Yc,
  ColorPresentation: () => Xc,
  Command: () => wr,
  CompletionItem: () => hf,
  CompletionItemKind: () => lf,
  CompletionItemLabelDetails: () => mf,
  CompletionItemTag: () => cf,
  CompletionList: () => yf,
  CreateFile: () => hn,
  DeleteFile: () => gn,
  Diagnostic: () => _o,
  DiagnosticRelatedInformation: () => zl,
  DiagnosticSeverity: () => Qc,
  DiagnosticTag: () => ef,
  DocumentHighlight: () => Rf,
  DocumentHighlightKind: () => $f,
  DocumentLink: () => Nf,
  DocumentSymbol: () => _f,
  DocumentUri: () => Wc,
  EOL: () => Iy,
  FoldingRange: () => Zc,
  FoldingRangeKind: () => Jc,
  FormattingOptions: () => kf,
  Hover: () => gf,
  InlayHint: () => zf,
  InlayHintKind: () => Kl,
  InlayHintLabelPart: () => Wl,
  InlineCompletionContext: () => Wf,
  InlineCompletionItem: () => Uf,
  InlineCompletionList: () => Bf,
  InlineCompletionTriggerKind: () => Vf,
  InlineValueContext: () => jf,
  InlineValueEvaluatableExpression: () => Ff,
  InlineValueText: () => xf,
  InlineValueVariableLookup: () => Gf,
  InsertReplaceEdit: () => ff,
  InsertTextFormat: () => uf,
  InsertTextMode: () => pf,
  LanguageKind: () => sf,
  Location: () => bo,
  LocationLink: () => Hc,
  MarkedString: () => Po,
  MarkupContent: () => lr,
  MarkupKind: () => Bl,
  OptionalVersionedTextDocumentIdentifier: () => wo,
  ParameterInformation: () => vf,
  Position: () => me,
  Range: () => ie,
  RenameFile: () => yn,
  SelectedCompletionInfo: () => Kf,
  SelectionRange: () => Of,
  SemanticTokenModifiers: () => Lf,
  SemanticTokenTypes: () => Mf,
  SemanticTokens: () => Df,
  SignatureInformation: () => Tf,
  SnippetTextEdit: () => rf,
  StringValue: () => ql,
  SymbolInformation: () => Cf,
  SymbolKind: () => Af,
  SymbolTag: () => Ef,
  TextDocument: () => Hf,
  TextDocumentEdit: () => So,
  TextDocumentIdentifier: () => nf,
  TextDocumentItem: () => of,
  TextEdit: () => kt,
  URI: () => Fl,
  VersionedTextDocumentIdentifier: () => af,
  WorkspaceChange: () => Py,
  WorkspaceEdit: () => Ul,
  WorkspaceFolder: () => qf,
  WorkspaceSymbol: () => bf,
  integer: () => qc,
  uinteger: () => Co
});
var Wc, Fl, qc, Co, me, ie, bo, Hc, jl, Yc, Xc, Jc, Zc, zl, Qc, ef, tf, _o, wr, kt, or, Fe, Ht, So, hn, yn, gn, Ul, uo, rf, hc, Py, nf, af, wo, sf, of, Bl, lr, lf, uf, cf, ff, pf, df, mf, hf, yf, Po, gf, vf, Tf, $f, Rf, Af, Ef, Cf, bf, _f, Sf, Io, wf, Vl, Pf, If, kf, Nf, Of, Mf, Lf, Df, xf, Gf, Ff, jf, Kl, Wl, zf, ql, Uf, Bf, Vf, Kf, Wf, qf, Iy, Hf, Tm, C, Gu = uC({
  "../../node_modules/.pnpm/vscode-languageserver-types@3.18.4/node_modules/vscode-languageserver-types/lib/esm/main.js"() {
    var t, e, r, a;
    (function(n) {
      function i(o) {
        return typeof o == "string";
      }
      s(i, "is"), n.is = i;
    })(Wc || (Wc = {})), (function(n) {
      function i(o) {
        return typeof o == "string";
      }
      s(i, "is"), n.is = i;
    })(Fl || (Fl = {})), (function(n) {
      n.MIN_VALUE = -2147483648, n.MAX_VALUE = 2147483647;
      function i(o) {
        return typeof o == "number" && n.MIN_VALUE <= o && o <= n.MAX_VALUE;
      }
      s(i, "is"), n.is = i;
    })(qc || (qc = {})), (function(n) {
      n.MIN_VALUE = 0, n.MAX_VALUE = 2147483647;
      function i(o) {
        return typeof o == "number" && n.MIN_VALUE <= o && o <= n.MAX_VALUE;
      }
      s(i, "is"), n.is = i;
    })(Co || (Co = {})), (function(n) {
      function i(u, l) {
        return u === Number.MAX_VALUE && (u = Co.MAX_VALUE), l === Number.MAX_VALUE && (l = Co.MAX_VALUE), { line: u, character: l };
      }
      s(i, "create"), n.create = i;
      function o(u) {
        const l = u;
        return C.objectLiteral(l) && C.uinteger(l.line) && C.uinteger(l.character);
      }
      s(o, "is"), n.is = o;
    })(me || (me = {})), (function(n) {
      function i(u, l, c, f) {
        if (C.uinteger(u) && C.uinteger(l) && C.uinteger(c) && C.uinteger(f))
          return { start: me.create(u, l), end: me.create(c, f) };
        if (me.is(u) && me.is(l))
          return { start: u, end: l };
        throw new Error(`Range#create called with invalid arguments[${u}, ${l}, ${c}, ${f}]`);
      }
      s(i, "create"), n.create = i;
      function o(u) {
        const l = u;
        return C.objectLiteral(l) && me.is(l.start) && me.is(l.end);
      }
      s(o, "is"), n.is = o;
    })(ie || (ie = {})), (function(n) {
      function i(u, l) {
        return { uri: u, range: l };
      }
      s(i, "create"), n.create = i;
      function o(u) {
        const l = u;
        return C.objectLiteral(l) && ie.is(l.range) && (C.string(l.uri) || C.undefined(l.uri));
      }
      s(o, "is"), n.is = o;
    })(bo || (bo = {})), (function(n) {
      function i(u, l, c, f) {
        return { targetUri: u, targetRange: l, targetSelectionRange: c, originSelectionRange: f };
      }
      s(i, "create"), n.create = i;
      function o(u) {
        const l = u;
        return C.objectLiteral(l) && ie.is(l.targetRange) && C.string(l.targetUri) && ie.is(l.targetSelectionRange) && (ie.is(l.originSelectionRange) || C.undefined(l.originSelectionRange));
      }
      s(o, "is"), n.is = o;
    })(Hc || (Hc = {})), (function(n) {
      function i(u, l, c, f) {
        return {
          red: u,
          green: l,
          blue: c,
          alpha: f
        };
      }
      s(i, "create"), n.create = i;
      function o(u) {
        const l = u;
        return C.objectLiteral(l) && C.numberRange(l.red, 0, 1) && C.numberRange(l.green, 0, 1) && C.numberRange(l.blue, 0, 1) && C.numberRange(l.alpha, 0, 1);
      }
      s(o, "is"), n.is = o;
    })(jl || (jl = {})), (function(n) {
      function i(u, l) {
        return {
          range: u,
          color: l
        };
      }
      s(i, "create"), n.create = i;
      function o(u) {
        const l = u;
        return C.objectLiteral(l) && ie.is(l.range) && jl.is(l.color);
      }
      s(o, "is"), n.is = o;
    })(Yc || (Yc = {})), (function(n) {
      function i(u, l, c) {
        return {
          label: u,
          textEdit: l,
          additionalTextEdits: c
        };
      }
      s(i, "create"), n.create = i;
      function o(u) {
        const l = u;
        return C.objectLiteral(l) && C.string(l.label) && (C.undefined(l.textEdit) || kt.is(l)) && (C.undefined(l.additionalTextEdits) || C.typedArray(l.additionalTextEdits, kt.is));
      }
      s(o, "is"), n.is = o;
    })(Xc || (Xc = {})), (function(n) {
      n.Comment = "comment", n.Imports = "imports", n.Region = "region";
    })(Jc || (Jc = {})), (function(n) {
      function i(u, l, c, f, p, h) {
        const y = {
          startLine: u,
          endLine: l
        };
        return C.defined(c) && (y.startCharacter = c), C.defined(f) && (y.endCharacter = f), C.defined(p) && (y.kind = p), C.defined(h) && (y.collapsedText = h), y;
      }
      s(i, "create"), n.create = i;
      function o(u) {
        const l = u;
        return C.objectLiteral(l) && C.uinteger(l.startLine) && C.uinteger(l.startLine) && (C.undefined(l.startCharacter) || C.uinteger(l.startCharacter)) && (C.undefined(l.endCharacter) || C.uinteger(l.endCharacter)) && (C.undefined(l.kind) || C.string(l.kind));
      }
      s(o, "is"), n.is = o;
    })(Zc || (Zc = {})), (function(n) {
      function i(u, l) {
        return {
          location: u,
          message: l
        };
      }
      s(i, "create"), n.create = i;
      function o(u) {
        const l = u;
        return C.defined(l) && bo.is(l.location) && C.string(l.message);
      }
      s(o, "is"), n.is = o;
    })(zl || (zl = {})), (function(n) {
      n.Error = 1, n.Warning = 2, n.Information = 3, n.Hint = 4;
    })(Qc || (Qc = {})), (function(n) {
      n.Unnecessary = 1, n.Deprecated = 2;
    })(ef || (ef = {})), (function(n) {
      function i(o) {
        const u = o;
        return C.objectLiteral(u) && C.string(u.href);
      }
      s(i, "is"), n.is = i;
    })(tf || (tf = {})), (function(n) {
      function i(c, f, p, h, y, A) {
        const v = { range: c, message: f };
        return C.defined(p) && (v.severity = p), C.defined(h) && (v.code = h), C.defined(y) && (v.source = y), C.defined(A) && (v.relatedInformation = A), v;
      }
      s(i, "create"), n.create = i;
      function o(c) {
        var f;
        const p = c;
        return C.defined(p) && ie.is(p.range) && (C.string(p.message) || lr.is(p.message)) && (C.number(p.severity) || C.undefined(p.severity)) && (C.integer(p.code) || C.string(p.code) || C.undefined(p.code)) && (C.undefined(p.codeDescription) || C.string((f = p.codeDescription) === null || f === void 0 ? void 0 : f.href)) && (C.string(p.source) || C.undefined(p.source)) && (C.undefined(p.relatedInformation) || C.typedArray(p.relatedInformation, zl.is));
      }
      s(o, "is"), n.is = o;
      function u(c) {
        return C.string(c.message);
      }
      s(u, "is3_17"), n.is3_17 = u;
      function l(c) {
        if (C.string(c.message))
          return c.message;
        if (lr.is(c.message))
          return c.message.value;
        throw new Error(`Unknown message type ${typeof c.message}`);
      }
      s(l, "getMessageString"), n.getMessageString = l;
    })(_o || (_o = {})), (function(n) {
      function i(u, l, ...c) {
        const f = { title: u, command: l };
        return C.defined(c) && c.length > 0 && (f.arguments = c), f;
      }
      s(i, "create"), n.create = i;
      function o(u) {
        const l = u;
        return C.defined(l) && C.string(l.title) && (l.tooltip === void 0 || C.string(l.tooltip)) && C.string(l.command);
      }
      s(o, "is"), n.is = o;
    })(wr || (wr = {})), (function(n) {
      function i(c, f) {
        return { range: c, newText: f };
      }
      s(i, "replace"), n.replace = i;
      function o(c, f) {
        return { range: { start: c, end: c }, newText: f };
      }
      s(o, "insert"), n.insert = o;
      function u(c) {
        return { range: c, newText: "" };
      }
      s(u, "del"), n.del = u;
      function l(c) {
        const f = c;
        return C.objectLiteral(f) && C.string(f.newText) && ie.is(f.range);
      }
      s(l, "is"), n.is = l;
    })(kt || (kt = {})), (function(n) {
      function i(u, l, c) {
        const f = { label: u };
        return l !== void 0 && (f.needsConfirmation = l), c !== void 0 && (f.description = c), f;
      }
      s(i, "create"), n.create = i;
      function o(u) {
        const l = u;
        return C.objectLiteral(l) && C.string(l.label) && (C.boolean(l.needsConfirmation) || l.needsConfirmation === void 0) && (C.string(l.description) || l.description === void 0);
      }
      s(o, "is"), n.is = o;
    })(or || (or = {})), (function(n) {
      function i(o) {
        const u = o;
        return C.string(u);
      }
      s(i, "is"), n.is = i;
    })(Fe || (Fe = {})), (function(n) {
      function i(c, f, p) {
        return { range: c, newText: f, annotationId: p };
      }
      s(i, "replace"), n.replace = i;
      function o(c, f, p) {
        return { range: { start: c, end: c }, newText: f, annotationId: p };
      }
      s(o, "insert"), n.insert = o;
      function u(c, f) {
        return { range: c, newText: "", annotationId: f };
      }
      s(u, "del"), n.del = u;
      function l(c) {
        const f = c;
        return kt.is(f) && (or.is(f.annotationId) || Fe.is(f.annotationId));
      }
      s(l, "is"), n.is = l;
    })(Ht || (Ht = {})), (function(n) {
      function i(u, l) {
        return { textDocument: u, edits: l };
      }
      s(i, "create"), n.create = i;
      function o(u) {
        const l = u;
        return C.defined(l) && wo.is(l.textDocument) && Array.isArray(l.edits);
      }
      s(o, "is"), n.is = o;
    })(So || (So = {})), (function(n) {
      function i(u, l, c) {
        const f = {
          kind: "create",
          uri: u
        };
        return l !== void 0 && (l.overwrite !== void 0 || l.ignoreIfExists !== void 0) && (f.options = l), c !== void 0 && (f.annotationId = c), f;
      }
      s(i, "create"), n.create = i;
      function o(u) {
        const l = u;
        return l && l.kind === "create" && C.string(l.uri) && (l.options === void 0 || (l.options.overwrite === void 0 || C.boolean(l.options.overwrite)) && (l.options.ignoreIfExists === void 0 || C.boolean(l.options.ignoreIfExists))) && (l.annotationId === void 0 || Fe.is(l.annotationId));
      }
      s(o, "is"), n.is = o;
    })(hn || (hn = {})), (function(n) {
      function i(u, l, c, f) {
        const p = {
          kind: "rename",
          oldUri: u,
          newUri: l
        };
        return c !== void 0 && (c.overwrite !== void 0 || c.ignoreIfExists !== void 0) && (p.options = c), f !== void 0 && (p.annotationId = f), p;
      }
      s(i, "create"), n.create = i;
      function o(u) {
        const l = u;
        return l && l.kind === "rename" && C.string(l.oldUri) && C.string(l.newUri) && (l.options === void 0 || (l.options.overwrite === void 0 || C.boolean(l.options.overwrite)) && (l.options.ignoreIfExists === void 0 || C.boolean(l.options.ignoreIfExists))) && (l.annotationId === void 0 || Fe.is(l.annotationId));
      }
      s(o, "is"), n.is = o;
    })(yn || (yn = {})), (function(n) {
      function i(u, l, c) {
        const f = {
          kind: "delete",
          uri: u
        };
        return l !== void 0 && (l.recursive !== void 0 || l.ignoreIfNotExists !== void 0) && (f.options = l), c !== void 0 && (f.annotationId = c), f;
      }
      s(i, "create"), n.create = i;
      function o(u) {
        const l = u;
        return l && l.kind === "delete" && C.string(l.uri) && (l.options === void 0 || (l.options.recursive === void 0 || C.boolean(l.options.recursive)) && (l.options.ignoreIfNotExists === void 0 || C.boolean(l.options.ignoreIfNotExists))) && (l.annotationId === void 0 || Fe.is(l.annotationId));
      }
      s(o, "is"), n.is = o;
    })(gn || (gn = {})), (function(n) {
      function i(o) {
        const u = o;
        return u && (u.changes !== void 0 || u.documentChanges !== void 0) && (u.documentChanges === void 0 || u.documentChanges.every((l) => C.string(l.kind) ? hn.is(l) || yn.is(l) || gn.is(l) : So.is(l)));
      }
      s(i, "is"), n.is = i;
    })(Ul || (Ul = {})), uo = (t = class {
      constructor(i, o) {
        this.edits = i, this.changeAnnotations = o;
      }
      insert(i, o, u) {
        let l, c;
        if (u === void 0 ? l = kt.insert(i, o) : Fe.is(u) ? (c = u, l = Ht.insert(i, o, u)) : (this.assertChangeAnnotations(this.changeAnnotations), c = this.changeAnnotations.manage(u), l = Ht.insert(i, o, c)), this.edits.push(l), c !== void 0)
          return c;
      }
      replace(i, o, u) {
        let l, c;
        if (u === void 0 ? l = kt.replace(i, o) : Fe.is(u) ? (c = u, l = Ht.replace(i, o, u)) : (this.assertChangeAnnotations(this.changeAnnotations), c = this.changeAnnotations.manage(u), l = Ht.replace(i, o, c)), this.edits.push(l), c !== void 0)
          return c;
      }
      delete(i, o) {
        let u, l;
        if (o === void 0 ? u = kt.del(i) : Fe.is(o) ? (l = o, u = Ht.del(i, o)) : (this.assertChangeAnnotations(this.changeAnnotations), l = this.changeAnnotations.manage(o), u = Ht.del(i, l)), this.edits.push(u), l !== void 0)
          return l;
      }
      add(i) {
        this.edits.push(i);
      }
      all() {
        return this.edits;
      }
      clear() {
        this.edits.splice(0, this.edits.length);
      }
      assertChangeAnnotations(i) {
        if (i === void 0)
          throw new Error("Text edit change is not configured to manage change annotations.");
      }
    }, s(t, "TextEditChangeImpl"), t), (function(n) {
      function i(o) {
        const u = o;
        return C.objectLiteral(u) && ie.is(u.range) && ql.isSnippet(u.snippet) && (u.annotationId === void 0 || or.is(u.annotationId) || Fe.is(u.annotationId));
      }
      s(i, "is"), n.is = i;
    })(rf || (rf = {})), hc = (e = class {
      constructor(i) {
        this._annotations = i === void 0 ? /* @__PURE__ */ Object.create(null) : i, this._counter = 0, this._size = 0;
      }
      all() {
        return this._annotations;
      }
      get size() {
        return this._size;
      }
      manage(i, o) {
        let u;
        if (Fe.is(i) ? u = i : (u = this.nextId(), o = i), this._annotations[u] !== void 0)
          throw new Error(`Id ${u} is already in use.`);
        if (o === void 0)
          throw new Error(`No annotation provided for id ${u}`);
        return this._annotations[u] = o, this._size++, u;
      }
      nextId() {
        return this._counter++, this._counter.toString();
      }
    }, s(e, "ChangeAnnotations"), e), Py = (r = class {
      constructor(i) {
        this._textEditChanges = /* @__PURE__ */ Object.create(null), i !== void 0 ? (this._workspaceEdit = i, i.documentChanges ? (this._changeAnnotations = new hc(i.changeAnnotations), i.changeAnnotations = this._changeAnnotations.all(), i.documentChanges.forEach((o) => {
          if (So.is(o)) {
            const u = new uo(o.edits, this._changeAnnotations);
            this._textEditChanges[o.textDocument.uri] = u;
          }
        })) : i.changes && Object.keys(i.changes).forEach((o) => {
          const u = new uo(i.changes[o]);
          this._textEditChanges[o] = u;
        })) : this._workspaceEdit = {};
      }
      /**
       * Returns the underlying {@link WorkspaceEdit} literal
       * use to be returned from a workspace edit operation like rename.
       */
      get edit() {
        return this.initDocumentChanges(), this._changeAnnotations !== void 0 && (this._changeAnnotations.size === 0 ? this._workspaceEdit.changeAnnotations = void 0 : this._workspaceEdit.changeAnnotations = this._changeAnnotations.all()), this._workspaceEdit;
      }
      getTextEditChange(i) {
        if (wo.is(i)) {
          if (this.initDocumentChanges(), this._workspaceEdit.documentChanges === void 0)
            throw new Error("Workspace edit is not configured for document changes.");
          const o = { uri: i.uri, version: i.version };
          let u = this._textEditChanges[o.uri];
          if (!u) {
            const l = [], c = {
              textDocument: o,
              edits: l
            };
            this._workspaceEdit.documentChanges.push(c), u = new uo(l, this._changeAnnotations), this._textEditChanges[o.uri] = u;
          }
          return u;
        } else {
          if (this.initChanges(), this._workspaceEdit.changes === void 0)
            throw new Error("Workspace edit is not configured for normal text edit changes.");
          let o = this._textEditChanges[i];
          if (!o) {
            const u = [];
            this._workspaceEdit.changes[i] = u, o = new uo(u), this._textEditChanges[i] = o;
          }
          return o;
        }
      }
      initDocumentChanges() {
        this._workspaceEdit.documentChanges === void 0 && this._workspaceEdit.changes === void 0 && (this._changeAnnotations = new hc(), this._workspaceEdit.documentChanges = [], this._workspaceEdit.changeAnnotations = this._changeAnnotations.all());
      }
      initChanges() {
        this._workspaceEdit.documentChanges === void 0 && this._workspaceEdit.changes === void 0 && (this._workspaceEdit.changes = /* @__PURE__ */ Object.create(null));
      }
      createFile(i, o, u) {
        if (this.initDocumentChanges(), this._workspaceEdit.documentChanges === void 0)
          throw new Error("Workspace edit is not configured for document changes.");
        let l;
        or.is(o) || Fe.is(o) ? l = o : u = o;
        let c, f;
        if (l === void 0 ? c = hn.create(i, u) : (f = Fe.is(l) ? l : this._changeAnnotations.manage(l), c = hn.create(i, u, f)), this._workspaceEdit.documentChanges.push(c), f !== void 0)
          return f;
      }
      renameFile(i, o, u, l) {
        if (this.initDocumentChanges(), this._workspaceEdit.documentChanges === void 0)
          throw new Error("Workspace edit is not configured for document changes.");
        let c;
        or.is(u) || Fe.is(u) ? c = u : l = u;
        let f, p;
        if (c === void 0 ? f = yn.create(i, o, l) : (p = Fe.is(c) ? c : this._changeAnnotations.manage(c), f = yn.create(i, o, l, p)), this._workspaceEdit.documentChanges.push(f), p !== void 0)
          return p;
      }
      deleteFile(i, o, u) {
        if (this.initDocumentChanges(), this._workspaceEdit.documentChanges === void 0)
          throw new Error("Workspace edit is not configured for document changes.");
        let l;
        or.is(o) || Fe.is(o) ? l = o : u = o;
        let c, f;
        if (l === void 0 ? c = gn.create(i, u) : (f = Fe.is(l) ? l : this._changeAnnotations.manage(l), c = gn.create(i, u, f)), this._workspaceEdit.documentChanges.push(c), f !== void 0)
          return f;
      }
    }, s(r, "WorkspaceChange"), r), (function(n) {
      function i(u) {
        return { uri: u };
      }
      s(i, "create"), n.create = i;
      function o(u) {
        const l = u;
        return C.defined(l) && C.string(l.uri);
      }
      s(o, "is"), n.is = o;
    })(nf || (nf = {})), (function(n) {
      function i(u, l) {
        return { uri: u, version: l };
      }
      s(i, "create"), n.create = i;
      function o(u) {
        const l = u;
        return C.defined(l) && C.string(l.uri) && C.integer(l.version);
      }
      s(o, "is"), n.is = o;
    })(af || (af = {})), (function(n) {
      function i(u, l) {
        return { uri: u, version: l };
      }
      s(i, "create"), n.create = i;
      function o(u) {
        const l = u;
        return C.defined(l) && C.string(l.uri) && (l.version === null || C.integer(l.version));
      }
      s(o, "is"), n.is = o;
    })(wo || (wo = {})), (function(n) {
      n.ABAP = "abap", n.WindowsBat = "bat", n.BibTeX = "bibtex", n.Clojure = "clojure", n.Coffeescript = "coffeescript", n.C = "c", n.CPP = "cpp", n.CSharp = "csharp", n.CSS = "css", n.D = "d", n.Delphi = "pascal", n.Diff = "diff", n.Dart = "dart", n.Dockerfile = "dockerfile", n.Elixir = "elixir", n.Erlang = "erlang", n.FSharp = "fsharp", n.GitCommit = "git-commit", n.GitRebase = "git-rebase", n.Go = "go", n.Groovy = "groovy", n.Handlebars = "handlebars", n.Haskell = "haskell", n.HTML = "html", n.Ini = "ini", n.Java = "java", n.JavaScript = "javascript", n.JavaScriptReact = "javascriptreact", n.JSON = "json", n.LaTeX = "latex", n.Less = "less", n.Lua = "lua", n.Makefile = "makefile", n.Markdown = "markdown", n.ObjectiveC = "objective-c", n.ObjectiveCPP = "objective-cpp", n.Pascal = "pascal", n.Perl = "perl", n.Perl6 = "perl6", n.PHP = "php", n.Plaintext = "plaintext", n.Powershell = "powershell", n.Pug = "jade", n.Python = "python", n.R = "r", n.Razor = "razor", n.Ruby = "ruby", n.Rust = "rust", n.SCSS = "scss", n.SASS = "sass", n.Scala = "scala", n.ShaderLab = "shaderlab", n.ShellScript = "shellscript", n.SQL = "sql", n.Swift = "swift", n.TypeScript = "typescript", n.TypeScriptReact = "typescriptreact", n.TeX = "tex", n.VisualBasic = "vb", n.XML = "xml", n.XSL = "xsl", n.YAML = "yaml";
    })(sf || (sf = {})), (function(n) {
      function i(u, l, c, f) {
        return { uri: u, languageId: l, version: c, text: f };
      }
      s(i, "create"), n.create = i;
      function o(u) {
        const l = u;
        return C.defined(l) && C.string(l.uri) && C.string(l.languageId) && C.integer(l.version) && C.string(l.text);
      }
      s(o, "is"), n.is = o;
    })(of || (of = {})), (function(n) {
      n.PlainText = "plaintext", n.Markdown = "markdown";
      function i(o) {
        const u = o;
        return u === n.PlainText || u === n.Markdown;
      }
      s(i, "is"), n.is = i;
    })(Bl || (Bl = {})), (function(n) {
      function i(o) {
        const u = o;
        return C.objectLiteral(o) && Bl.is(u.kind) && C.string(u.value);
      }
      s(i, "is"), n.is = i;
    })(lr || (lr = {})), (function(n) {
      n.Text = 1, n.Method = 2, n.Function = 3, n.Constructor = 4, n.Field = 5, n.Variable = 6, n.Class = 7, n.Interface = 8, n.Module = 9, n.Property = 10, n.Unit = 11, n.Value = 12, n.Enum = 13, n.Keyword = 14, n.Snippet = 15, n.Color = 16, n.File = 17, n.Reference = 18, n.Folder = 19, n.EnumMember = 20, n.Constant = 21, n.Struct = 22, n.Event = 23, n.Operator = 24, n.TypeParameter = 25;
    })(lf || (lf = {})), (function(n) {
      n.PlainText = 1, n.Snippet = 2;
    })(uf || (uf = {})), (function(n) {
      n.Deprecated = 1;
    })(cf || (cf = {})), (function(n) {
      function i(u, l, c) {
        return { newText: u, insert: l, replace: c };
      }
      s(i, "create"), n.create = i;
      function o(u) {
        const l = u;
        return l && C.string(l.newText) && ie.is(l.insert) && ie.is(l.replace);
      }
      s(o, "is"), n.is = o;
    })(ff || (ff = {})), (function(n) {
      n.asIs = 1, n.adjustIndentation = 2;
    })(pf || (pf = {})), (function(n) {
      n.Replace = 1, n.Merge = 2;
    })(df || (df = {})), (function(n) {
      function i(o) {
        const u = o;
        return u && (C.string(u.detail) || u.detail === void 0) && (C.string(u.description) || u.description === void 0);
      }
      s(i, "is"), n.is = i;
    })(mf || (mf = {})), (function(n) {
      function i(o) {
        return { label: o };
      }
      s(i, "create"), n.create = i;
    })(hf || (hf = {})), (function(n) {
      function i(o, u) {
        return { items: o || [], isIncomplete: !!u };
      }
      s(i, "create"), n.create = i;
    })(yf || (yf = {})), (function(n) {
      function i(u) {
        return u.replace(/[\\`*_{}[\]()#+\-.!]/g, "\\$&");
      }
      s(i, "fromPlainText"), n.fromPlainText = i;
      function o(u) {
        const l = u;
        return C.string(l) || C.objectLiteral(l) && C.string(l.language) && C.string(l.value);
      }
      s(o, "is"), n.is = o;
    })(Po || (Po = {})), (function(n) {
      function i(o) {
        const u = o;
        return !!u && C.objectLiteral(u) && (lr.is(u.contents) || Po.is(u.contents) || C.typedArray(u.contents, Po.is)) && (o.range === void 0 || ie.is(o.range));
      }
      s(i, "is"), n.is = i;
    })(gf || (gf = {})), (function(n) {
      function i(o, u) {
        return u ? { label: o, documentation: u } : { label: o };
      }
      s(i, "create"), n.create = i;
    })(vf || (vf = {})), (function(n) {
      function i(o, u, ...l) {
        const c = { label: o };
        return C.defined(u) && (c.documentation = u), C.defined(l) ? c.parameters = l : c.parameters = [], c;
      }
      s(i, "create"), n.create = i;
    })(Tf || (Tf = {})), (function(n) {
      n.Text = 1, n.Read = 2, n.Write = 3;
    })($f || ($f = {})), (function(n) {
      function i(o, u) {
        const l = { range: o };
        return C.number(u) && (l.kind = u), l;
      }
      s(i, "create"), n.create = i;
    })(Rf || (Rf = {})), (function(n) {
      n.File = 1, n.Module = 2, n.Namespace = 3, n.Package = 4, n.Class = 5, n.Method = 6, n.Property = 7, n.Field = 8, n.Constructor = 9, n.Enum = 10, n.Interface = 11, n.Function = 12, n.Variable = 13, n.Constant = 14, n.String = 15, n.Number = 16, n.Boolean = 17, n.Array = 18, n.Object = 19, n.Key = 20, n.Null = 21, n.EnumMember = 22, n.Struct = 23, n.Event = 24, n.Operator = 25, n.TypeParameter = 26;
    })(Af || (Af = {})), (function(n) {
      n.Deprecated = 1;
    })(Ef || (Ef = {})), (function(n) {
      function i(o, u, l, c, f) {
        const p = {
          name: o,
          kind: u,
          location: { uri: c, range: l }
        };
        return f && (p.containerName = f), p;
      }
      s(i, "create"), n.create = i;
    })(Cf || (Cf = {})), (function(n) {
      function i(o, u, l, c) {
        return c !== void 0 ? { name: o, kind: u, location: { uri: l, range: c } } : { name: o, kind: u, location: { uri: l } };
      }
      s(i, "create"), n.create = i;
    })(bf || (bf = {})), (function(n) {
      function i(u, l, c, f, p, h) {
        const y = {
          name: u,
          detail: l,
          kind: c,
          range: f,
          selectionRange: p
        };
        return h !== void 0 && (y.children = h), y;
      }
      s(i, "create"), n.create = i;
      function o(u) {
        const l = u;
        return l && C.string(l.name) && C.number(l.kind) && ie.is(l.range) && ie.is(l.selectionRange) && (l.detail === void 0 || C.string(l.detail)) && (l.deprecated === void 0 || C.boolean(l.deprecated)) && (l.children === void 0 || Array.isArray(l.children)) && (l.tags === void 0 || Array.isArray(l.tags));
      }
      s(o, "is"), n.is = o;
    })(_f || (_f = {})), (function(n) {
      n.Empty = "", n.QuickFix = "quickfix", n.Refactor = "refactor", n.RefactorExtract = "refactor.extract", n.RefactorInline = "refactor.inline", n.RefactorMove = "refactor.move", n.RefactorRewrite = "refactor.rewrite", n.Source = "source", n.SourceOrganizeImports = "source.organizeImports", n.SourceFixAll = "source.fixAll", n.Notebook = "notebook";
    })(Sf || (Sf = {})), (function(n) {
      n.Invoked = 1, n.Automatic = 2;
    })(Io || (Io = {})), (function(n) {
      function i(u, l, c) {
        const f = { diagnostics: u };
        return l != null && (f.only = l), c != null && (f.triggerKind = c), f;
      }
      s(i, "create"), n.create = i;
      function o(u) {
        const l = u;
        return C.defined(l) && C.typedArray(l.diagnostics, _o.is) && (l.only === void 0 || C.typedArray(l.only, C.string)) && (l.triggerKind === void 0 || l.triggerKind === Io.Invoked || l.triggerKind === Io.Automatic);
      }
      s(o, "is"), n.is = o;
    })(wf || (wf = {})), (function(n) {
      n.LLMGenerated = 1;
      function i(o) {
        return C.defined(o) && o === n.LLMGenerated;
      }
      s(i, "is"), n.is = i;
    })(Vl || (Vl = {})), (function(n) {
      function i(u, l, c) {
        const f = { title: u };
        let p = !0;
        return typeof l == "string" ? (p = !1, f.kind = l) : wr.is(l) ? f.command = l : f.edit = l, p && c !== void 0 && (f.kind = c), f;
      }
      s(i, "create"), n.create = i;
      function o(u) {
        const l = u;
        return l && C.string(l.title) && (l.diagnostics === void 0 || C.typedArray(l.diagnostics, _o.is)) && (l.kind === void 0 || C.string(l.kind)) && (l.edit !== void 0 || l.command !== void 0) && (l.command === void 0 || wr.is(l.command)) && (l.isPreferred === void 0 || C.boolean(l.isPreferred)) && (l.edit === void 0 || Ul.is(l.edit)) && (l.tags === void 0 || C.typedArray(l.tags, Vl.is));
      }
      s(o, "is"), n.is = o;
    })(Pf || (Pf = {})), (function(n) {
      function i(u, l) {
        const c = { range: u };
        return C.defined(l) && (c.data = l), c;
      }
      s(i, "create"), n.create = i;
      function o(u) {
        const l = u;
        return C.defined(l) && ie.is(l.range) && (C.undefined(l.command) || wr.is(l.command));
      }
      s(o, "is"), n.is = o;
    })(If || (If = {})), (function(n) {
      function i(u, l) {
        return { tabSize: u, insertSpaces: l };
      }
      s(i, "create"), n.create = i;
      function o(u) {
        const l = u;
        return C.defined(l) && C.uinteger(l.tabSize) && C.boolean(l.insertSpaces);
      }
      s(o, "is"), n.is = o;
    })(kf || (kf = {})), (function(n) {
      function i(u, l, c) {
        return { range: u, target: l, data: c };
      }
      s(i, "create"), n.create = i;
      function o(u) {
        const l = u;
        return C.defined(l) && ie.is(l.range) && (C.undefined(l.target) || C.string(l.target));
      }
      s(o, "is"), n.is = o;
    })(Nf || (Nf = {})), (function(n) {
      function i(u, l) {
        return { range: u, parent: l };
      }
      s(i, "create"), n.create = i;
      function o(u) {
        const l = u;
        return C.objectLiteral(l) && ie.is(l.range) && (l.parent === void 0 || n.is(l.parent));
      }
      s(o, "is"), n.is = o;
    })(Of || (Of = {})), (function(n) {
      n.namespace = "namespace", n.type = "type", n.class = "class", n.enum = "enum", n.interface = "interface", n.struct = "struct", n.typeParameter = "typeParameter", n.parameter = "parameter", n.variable = "variable", n.property = "property", n.enumMember = "enumMember", n.event = "event", n.function = "function", n.method = "method", n.macro = "macro", n.keyword = "keyword", n.modifier = "modifier", n.comment = "comment", n.string = "string", n.number = "number", n.regexp = "regexp", n.operator = "operator", n.decorator = "decorator", n.label = "label";
    })(Mf || (Mf = {})), (function(n) {
      n.declaration = "declaration", n.definition = "definition", n.readonly = "readonly", n.static = "static", n.deprecated = "deprecated", n.abstract = "abstract", n.async = "async", n.modification = "modification", n.documentation = "documentation", n.defaultLibrary = "defaultLibrary";
    })(Lf || (Lf = {})), (function(n) {
      function i(o) {
        const u = o;
        return C.objectLiteral(u) && (u.resultId === void 0 || typeof u.resultId == "string") && Array.isArray(u.data) && (u.data.length === 0 || typeof u.data[0] == "number");
      }
      s(i, "is"), n.is = i;
    })(Df || (Df = {})), (function(n) {
      function i(u, l) {
        return { range: u, text: l };
      }
      s(i, "create"), n.create = i;
      function o(u) {
        const l = u;
        return l != null && ie.is(l.range) && C.string(l.text);
      }
      s(o, "is"), n.is = o;
    })(xf || (xf = {})), (function(n) {
      function i(u, l, c) {
        return { range: u, variableName: l, caseSensitiveLookup: c };
      }
      s(i, "create"), n.create = i;
      function o(u) {
        const l = u;
        return l != null && ie.is(l.range) && C.boolean(l.caseSensitiveLookup) && (C.string(l.variableName) || l.variableName === void 0);
      }
      s(o, "is"), n.is = o;
    })(Gf || (Gf = {})), (function(n) {
      function i(u, l) {
        return { range: u, expression: l };
      }
      s(i, "create"), n.create = i;
      function o(u) {
        const l = u;
        return l != null && ie.is(l.range) && (C.string(l.expression) || l.expression === void 0);
      }
      s(o, "is"), n.is = o;
    })(Ff || (Ff = {})), (function(n) {
      function i(u, l) {
        return { frameId: u, stoppedLocation: l };
      }
      s(i, "create"), n.create = i;
      function o(u) {
        const l = u;
        return C.defined(l) && ie.is(u.stoppedLocation);
      }
      s(o, "is"), n.is = o;
    })(jf || (jf = {})), (function(n) {
      n.Type = 1, n.Parameter = 2;
      function i(o) {
        return o === 1 || o === 2;
      }
      s(i, "is"), n.is = i;
    })(Kl || (Kl = {})), (function(n) {
      function i(u) {
        return { value: u };
      }
      s(i, "create"), n.create = i;
      function o(u) {
        const l = u;
        return C.objectLiteral(l) && (l.tooltip === void 0 || C.string(l.tooltip) || lr.is(l.tooltip)) && (l.location === void 0 || bo.is(l.location)) && (l.command === void 0 || wr.is(l.command));
      }
      s(o, "is"), n.is = o;
    })(Wl || (Wl = {})), (function(n) {
      function i(u, l, c) {
        const f = { position: u, label: l };
        return c !== void 0 && (f.kind = c), f;
      }
      s(i, "create"), n.create = i;
      function o(u) {
        const l = u;
        return C.objectLiteral(l) && me.is(l.position) && (C.string(l.label) || C.typedArray(l.label, Wl.is)) && (l.kind === void 0 || Kl.is(l.kind)) && l.textEdits === void 0 || C.typedArray(l.textEdits, kt.is) && (l.tooltip === void 0 || C.string(l.tooltip) || lr.is(l.tooltip)) && (l.paddingLeft === void 0 || C.boolean(l.paddingLeft)) && (l.paddingRight === void 0 || C.boolean(l.paddingRight));
      }
      s(o, "is"), n.is = o;
    })(zf || (zf = {})), (function(n) {
      function i(u) {
        return { kind: "snippet", value: u };
      }
      s(i, "createSnippet"), n.createSnippet = i;
      function o(u) {
        const l = u;
        return C.objectLiteral(l) && l.kind === "snippet" && C.string(l.value);
      }
      s(o, "isSnippet"), n.isSnippet = o;
    })(ql || (ql = {})), (function(n) {
      function i(o, u, l, c) {
        return { insertText: o, filterText: u, range: l, command: c };
      }
      s(i, "create"), n.create = i;
    })(Uf || (Uf = {})), (function(n) {
      function i(o) {
        return { items: o };
      }
      s(i, "create"), n.create = i;
    })(Bf || (Bf = {})), (function(n) {
      n.Invoked = 1, n.Automatic = 2;
    })(Vf || (Vf = {})), (function(n) {
      function i(o, u) {
        return { range: o, text: u };
      }
      s(i, "create"), n.create = i;
    })(Kf || (Kf = {})), (function(n) {
      function i(o, u) {
        return { triggerKind: o, selectedCompletionInfo: u };
      }
      s(i, "create"), n.create = i;
    })(Wf || (Wf = {})), (function(n) {
      function i(o) {
        const u = o;
        return C.objectLiteral(u) && Fl.is(u.uri) && C.string(u.name);
      }
      s(i, "is"), n.is = i;
    })(qf || (qf = {})), Iy = [`
`, `\r
`, "\r"], (function(n) {
      function i(c, f, p, h) {
        return new Tm(c, f, p, h);
      }
      s(i, "create"), n.create = i;
      function o(c) {
        const f = c;
        return !!(C.defined(f) && C.string(f.uri) && (C.undefined(f.languageId) || C.string(f.languageId)) && C.uinteger(f.lineCount) && C.func(f.getText) && C.func(f.positionAt) && C.func(f.offsetAt));
      }
      s(o, "is"), n.is = o;
      function u(c, f) {
        let p = c.getText();
        const h = l(f, (A, v) => {
          const R = A.range.start.line - v.range.start.line;
          return R === 0 ? A.range.start.character - v.range.start.character : R;
        });
        let y = p.length;
        for (let A = h.length - 1; A >= 0; A--) {
          const v = h[A], R = c.offsetAt(v.range.start), m = c.offsetAt(v.range.end);
          if (m <= y)
            p = p.substring(0, R) + v.newText + p.substring(m, p.length);
          else
            throw new Error("Overlapping edit");
          y = R;
        }
        return p;
      }
      s(u, "applyEdits"), n.applyEdits = u;
      function l(c, f) {
        if (c.length <= 1)
          return c;
        const p = c.length / 2 | 0, h = c.slice(0, p), y = c.slice(p);
        l(h, f), l(y, f);
        let A = 0, v = 0, R = 0;
        for (; A < h.length && v < y.length; )
          f(h[A], y[v]) <= 0 ? c[R++] = h[A++] : c[R++] = y[v++];
        for (; A < h.length; )
          c[R++] = h[A++];
        for (; v < y.length; )
          c[R++] = y[v++];
        return c;
      }
      s(l, "mergeSort");
    })(Hf || (Hf = {})), Tm = (a = class {
      constructor(i, o, u, l) {
        this._uri = i, this._languageId = o, this._version = u, this._content = l, this._lineOffsets = void 0;
      }
      get uri() {
        return this._uri;
      }
      get languageId() {
        return this._languageId;
      }
      get version() {
        return this._version;
      }
      getText(i) {
        if (i) {
          const o = this.offsetAt(i.start), u = this.offsetAt(i.end);
          return this._content.substring(o, u);
        }
        return this._content;
      }
      update(i, o) {
        this._content = i.text, this._version = o, this._lineOffsets = void 0;
      }
      getLineOffsets() {
        if (this._lineOffsets === void 0) {
          const i = [], o = this._content;
          let u = !0;
          for (let l = 0; l < o.length; l++) {
            u && (i.push(l), u = !1);
            const c = o.charAt(l);
            u = c === "\r" || c === `
`, c === "\r" && l + 1 < o.length && o.charAt(l + 1) === `
` && l++;
          }
          u && o.length > 0 && i.push(o.length), this._lineOffsets = i;
        }
        return this._lineOffsets;
      }
      positionAt(i) {
        i = Math.max(Math.min(i, this._content.length), 0);
        const o = this.getLineOffsets();
        let u = 0, l = o.length;
        if (l === 0)
          return me.create(0, i);
        for (; u < l; ) {
          const f = Math.floor((u + l) / 2);
          o[f] > i ? l = f : u = f + 1;
        }
        const c = u - 1;
        return me.create(c, i - o[c]);
      }
      offsetAt(i) {
        const o = this.getLineOffsets();
        if (i.line >= o.length)
          return this._content.length;
        if (i.line < 0)
          return 0;
        const u = o[i.line], l = i.line + 1 < o.length ? o[i.line + 1] : this._content.length;
        return Math.max(Math.min(u + i.character, l), u);
      }
      get lineCount() {
        return this.getLineOffsets().length;
      }
    }, s(a, "FullTextDocument"), a), (function(n) {
      const i = Object.prototype.toString;
      function o(m) {
        return typeof m < "u";
      }
      s(o, "defined"), n.defined = o;
      function u(m) {
        return typeof m > "u";
      }
      s(u, "undefined"), n.undefined = u;
      function l(m) {
        return m === !0 || m === !1;
      }
      s(l, "boolean"), n.boolean = l;
      function c(m) {
        return i.call(m) === "[object String]";
      }
      s(c, "string"), n.string = c;
      function f(m) {
        return i.call(m) === "[object Number]";
      }
      s(f, "number"), n.number = f;
      function p(m, g, E) {
        return i.call(m) === "[object Number]" && g <= m && m <= E;
      }
      s(p, "numberRange"), n.numberRange = p;
      function h(m) {
        return i.call(m) === "[object Number]" && -2147483648 <= m && m <= 2147483647;
      }
      s(h, "integer"), n.integer = h;
      function y(m) {
        return i.call(m) === "[object Number]" && 0 <= m && m <= 2147483647;
      }
      s(y, "uinteger"), n.uinteger = y;
      function A(m) {
        return i.call(m) === "[object Function]";
      }
      s(A, "func"), n.func = A;
      function v(m) {
        return m !== null && typeof m == "object";
      }
      s(v, "objectLiteral"), n.objectLiteral = v;
      function R(m, g) {
        return Array.isArray(m) && m.every(g);
      }
      s(R, "typedArray"), n.typedArray = R;
    })(C || (C = {}));
  }
}), Ae = re({
  "../../node_modules/.pnpm/vscode-languageserver-protocol@3.18.4/node_modules/vscode-languageserver-protocol/lib/common/messages.js"(t) {
    var c, f, p, h, y;
    Object.defineProperty(t, "__esModule", { value: !0 }), t.CM = t.ProtocolNotificationType = t.ProtocolNotificationType0 = t.ProtocolRequestType = t.ProtocolRequestType0 = t.RegistrationType = t.MessageDirection = void 0;
    var e = ul(), r;
    (function(A) {
      A.clientToServer = "clientToServer", A.serverToClient = "serverToClient", A.both = "both";
    })(r || (t.MessageDirection = r = {}));
    var a = (c = class {
      constructor(v) {
        /**
         * Clients must not use this property. It is here to ensure correct typing.
         */
        L(this, "____");
        L(this, "method");
        this.method = v;
      }
    }, s(c, "RegistrationType"), c);
    t.RegistrationType = a;
    var n = (f = class extends e.RequestType0 {
      constructor(R) {
        super(R);
        /**
         * Clients must not use these properties. They are here to ensure correct typing.
         * in TypeScript
         */
        L(this, "__");
        L(this, "___");
        L(this, "____");
        L(this, "_pr");
      }
    }, s(f, "ProtocolRequestType0"), f);
    t.ProtocolRequestType0 = n;
    var i = (p = class extends e.RequestType {
      constructor(R) {
        super(R, e.ParameterStructures.byName);
        /**
         * Clients must not use this property. It is here to ensure correct typing.
         */
        L(this, "__");
        L(this, "___");
        L(this, "____");
        L(this, "_pr");
      }
    }, s(p, "ProtocolRequestType"), p);
    t.ProtocolRequestType = i;
    var o = (h = class extends e.NotificationType0 {
      constructor(R) {
        super(R);
        /**
         * Clients must not use this property. It is here to ensure correct typing.
         */
        L(this, "___");
        L(this, "____");
      }
    }, s(h, "ProtocolNotificationType0"), h);
    t.ProtocolNotificationType0 = o;
    var u = (y = class extends e.NotificationType {
      constructor(R) {
        super(R, e.ParameterStructures.byName);
        /**
         * Clients must not use this property. It is here to ensure correct typing.
         */
        L(this, "___");
        L(this, "____");
      }
    }, s(y, "ProtocolNotificationType"), y);
    t.ProtocolNotificationType = u;
    var l;
    (function(A) {
      function v(R, m) {
        return { client: R, server: m };
      }
      s(v, "create"), A.create = v;
    })(l || (t.CM = l = {}));
  }
}), sd = re({
  "../../node_modules/.pnpm/vscode-languageserver-protocol@3.18.4/node_modules/vscode-languageserver-protocol/lib/common/utils/is.js"(t) {
    Object.defineProperty(t, "__esModule", { value: !0 }), t.boolean = e, t.string = r, t.number = a, t.error = n, t.func = i, t.array = o, t.stringArray = u, t.typedArray = l, t.objectLiteral = c;
    function e(f) {
      return f === !0 || f === !1;
    }
    s(e, "boolean");
    function r(f) {
      return typeof f == "string" || f instanceof String;
    }
    s(r, "string");
    function a(f) {
      return typeof f == "number" || f instanceof Number;
    }
    s(a, "number");
    function n(f) {
      return f instanceof Error;
    }
    s(n, "error");
    function i(f) {
      return typeof f == "function";
    }
    s(i, "func");
    function o(f) {
      return Array.isArray(f);
    }
    s(o, "array");
    function u(f) {
      return o(f) && f.every((p) => r(p));
    }
    s(u, "stringArray");
    function l(f, p) {
      return Array.isArray(f) && f.every(p);
    }
    s(l, "typedArray");
    function c(f) {
      return f !== null && typeof f == "object";
    }
    s(c, "objectLiteral");
  }
}), gC = re({
  "../../node_modules/.pnpm/vscode-languageserver-protocol@3.18.4/node_modules/vscode-languageserver-protocol/lib/common/protocol.implementation.js"(t) {
    Object.defineProperty(t, "__esModule", { value: !0 }), t.ImplementationRequest = void 0;
    var e = Ae(), r;
    (function(a) {
      a.method = "textDocument/implementation", a.messageDirection = e.MessageDirection.clientToServer, a.type = new e.ProtocolRequestType(a.method), a.capabilities = e.CM.create("textDocument.implementation", "implementationProvider");
    })(r || (t.ImplementationRequest = r = {}));
  }
}), vC = re({
  "../../node_modules/.pnpm/vscode-languageserver-protocol@3.18.4/node_modules/vscode-languageserver-protocol/lib/common/protocol.typeDefinition.js"(t) {
    Object.defineProperty(t, "__esModule", { value: !0 }), t.TypeDefinitionRequest = void 0;
    var e = Ae(), r;
    (function(a) {
      a.method = "textDocument/typeDefinition", a.messageDirection = e.MessageDirection.clientToServer, a.type = new e.ProtocolRequestType(a.method), a.capabilities = e.CM.create("textDocument.typeDefinition", "typeDefinitionProvider");
    })(r || (t.TypeDefinitionRequest = r = {}));
  }
}), TC = re({
  "../../node_modules/.pnpm/vscode-languageserver-protocol@3.18.4/node_modules/vscode-languageserver-protocol/lib/common/protocol.workspaceFolder.js"(t) {
    Object.defineProperty(t, "__esModule", { value: !0 }), t.DidChangeWorkspaceFoldersNotification = t.WorkspaceFoldersRequest = void 0;
    var e = Ae(), r;
    (function(n) {
      n.method = "workspace/workspaceFolders", n.messageDirection = e.MessageDirection.serverToClient, n.type = new e.ProtocolRequestType0(n.method), n.capabilities = e.CM.create("workspace.workspaceFolders", "workspace.workspaceFolders");
    })(r || (t.WorkspaceFoldersRequest = r = {}));
    var a;
    (function(n) {
      n.method = "workspace/didChangeWorkspaceFolders", n.messageDirection = e.MessageDirection.clientToServer, n.type = new e.ProtocolNotificationType(n.method), n.capabilities = e.CM.create(void 0, "workspace.workspaceFolders.changeNotifications");
    })(a || (t.DidChangeWorkspaceFoldersNotification = a = {}));
  }
}), $C = re({
  "../../node_modules/.pnpm/vscode-languageserver-protocol@3.18.4/node_modules/vscode-languageserver-protocol/lib/common/protocol.configuration.js"(t) {
    Object.defineProperty(t, "__esModule", { value: !0 }), t.ConfigurationRequest = void 0;
    var e = Ae(), r;
    (function(a) {
      a.method = "workspace/configuration", a.messageDirection = e.MessageDirection.serverToClient, a.type = new e.ProtocolRequestType(a.method), a.capabilities = e.CM.create("workspace.configuration", void 0);
    })(r || (t.ConfigurationRequest = r = {}));
  }
}), RC = re({
  "../../node_modules/.pnpm/vscode-languageserver-protocol@3.18.4/node_modules/vscode-languageserver-protocol/lib/common/protocol.colorProvider.js"(t) {
    Object.defineProperty(t, "__esModule", { value: !0 }), t.ColorPresentationRequest = t.DocumentColorRequest = void 0;
    var e = Ae(), r;
    (function(n) {
      n.method = "textDocument/documentColor", n.messageDirection = e.MessageDirection.clientToServer, n.type = new e.ProtocolRequestType(n.method), n.capabilities = e.CM.create("textDocument.colorProvider", "colorProvider");
    })(r || (t.DocumentColorRequest = r = {}));
    var a;
    (function(n) {
      n.method = "textDocument/colorPresentation", n.messageDirection = e.MessageDirection.clientToServer, n.type = new e.ProtocolRequestType(n.method), n.capabilities = e.CM.create("textDocument.colorProvider", "colorProvider");
    })(a || (t.ColorPresentationRequest = a = {}));
  }
}), AC = re({
  "../../node_modules/.pnpm/vscode-languageserver-protocol@3.18.4/node_modules/vscode-languageserver-protocol/lib/common/protocol.foldingRange.js"(t) {
    Object.defineProperty(t, "__esModule", { value: !0 }), t.FoldingRangeRefreshRequest = t.FoldingRangeRequest = void 0;
    var e = Ae(), r;
    (function(n) {
      n.method = "textDocument/foldingRange", n.messageDirection = e.MessageDirection.clientToServer, n.type = new e.ProtocolRequestType(n.method), n.capabilities = e.CM.create("textDocument.foldingRange", "foldingRangeProvider");
    })(r || (t.FoldingRangeRequest = r = {}));
    var a;
    (function(n) {
      n.method = "workspace/foldingRange/refresh", n.messageDirection = e.MessageDirection.serverToClient, n.type = new e.ProtocolRequestType0(n.method), n.capabilities = e.CM.create("workspace.foldingRange.refreshSupport", void 0);
    })(a || (t.FoldingRangeRefreshRequest = a = {}));
  }
}), EC = re({
  "../../node_modules/.pnpm/vscode-languageserver-protocol@3.18.4/node_modules/vscode-languageserver-protocol/lib/common/protocol.declaration.js"(t) {
    Object.defineProperty(t, "__esModule", { value: !0 }), t.DeclarationRequest = void 0;
    var e = Ae(), r;
    (function(a) {
      a.method = "textDocument/declaration", a.messageDirection = e.MessageDirection.clientToServer, a.type = new e.ProtocolRequestType(a.method), a.capabilities = e.CM.create("textDocument.declaration", "declarationProvider");
    })(r || (t.DeclarationRequest = r = {}));
  }
}), CC = re({
  "../../node_modules/.pnpm/vscode-languageserver-protocol@3.18.4/node_modules/vscode-languageserver-protocol/lib/common/protocol.selectionRange.js"(t) {
    Object.defineProperty(t, "__esModule", { value: !0 }), t.SelectionRangeRequest = void 0;
    var e = Ae(), r;
    (function(a) {
      a.method = "textDocument/selectionRange", a.messageDirection = e.MessageDirection.clientToServer, a.type = new e.ProtocolRequestType(a.method), a.capabilities = e.CM.create("textDocument.selectionRange", "selectionRangeProvider");
    })(r || (t.SelectionRangeRequest = r = {}));
  }
}), bC = re({
  "../../node_modules/.pnpm/vscode-languageserver-protocol@3.18.4/node_modules/vscode-languageserver-protocol/lib/common/protocol.progress.js"(t) {
    Object.defineProperty(t, "__esModule", { value: !0 }), t.WorkDoneProgressCancelNotification = t.WorkDoneProgressCreateRequest = t.WorkDoneProgress = void 0;
    var e = ul(), r = Ae(), a;
    (function(o) {
      o.type = new e.ProgressType();
      function u(l) {
        return l === o.type;
      }
      s(u, "is"), o.is = u;
    })(a || (t.WorkDoneProgress = a = {}));
    var n;
    (function(o) {
      o.method = "window/workDoneProgress/create", o.messageDirection = r.MessageDirection.serverToClient, o.type = new r.ProtocolRequestType(o.method), o.capabilities = r.CM.create("window.workDoneProgress", void 0);
    })(n || (t.WorkDoneProgressCreateRequest = n = {}));
    var i;
    (function(o) {
      o.method = "window/workDoneProgress/cancel", o.messageDirection = r.MessageDirection.clientToServer, o.type = new r.ProtocolNotificationType(o.method);
    })(i || (t.WorkDoneProgressCancelNotification = i = {}));
  }
}), _C = re({
  "../../node_modules/.pnpm/vscode-languageserver-protocol@3.18.4/node_modules/vscode-languageserver-protocol/lib/common/protocol.callHierarchy.js"(t) {
    Object.defineProperty(t, "__esModule", { value: !0 }), t.CallHierarchyOutgoingCallsRequest = t.CallHierarchyIncomingCallsRequest = t.CallHierarchyPrepareRequest = void 0;
    var e = Ae(), r;
    (function(i) {
      i.method = "textDocument/prepareCallHierarchy", i.messageDirection = e.MessageDirection.clientToServer, i.type = new e.ProtocolRequestType(i.method), i.capabilities = e.CM.create("textDocument.callHierarchy", "callHierarchyProvider");
    })(r || (t.CallHierarchyPrepareRequest = r = {}));
    var a;
    (function(i) {
      i.method = "callHierarchy/incomingCalls", i.messageDirection = e.MessageDirection.clientToServer, i.type = new e.ProtocolRequestType(i.method), i.capabilities = e.CM.create("textDocument.callHierarchy", "callHierarchyProvider");
    })(a || (t.CallHierarchyIncomingCallsRequest = a = {}));
    var n;
    (function(i) {
      i.method = "callHierarchy/outgoingCalls", i.messageDirection = e.MessageDirection.clientToServer, i.type = new e.ProtocolRequestType(i.method), i.capabilities = e.CM.create("textDocument.callHierarchy", "callHierarchyProvider");
    })(n || (t.CallHierarchyOutgoingCallsRequest = n = {}));
  }
}), SC = re({
  "../../node_modules/.pnpm/vscode-languageserver-protocol@3.18.4/node_modules/vscode-languageserver-protocol/lib/common/protocol.semanticTokens.js"(t) {
    Object.defineProperty(t, "__esModule", { value: !0 }), t.SemanticTokensRefreshRequest = t.SemanticTokensRangeRequest = t.SemanticTokensDeltaRequest = t.SemanticTokensRequest = t.SemanticTokensRegistrationType = t.TokenFormat = void 0;
    var e = Ae(), r;
    (function(l) {
      l.Relative = "relative";
    })(r || (t.TokenFormat = r = {}));
    var a;
    (function(l) {
      l.method = "textDocument/semanticTokens", l.type = new e.RegistrationType(l.method);
    })(a || (t.SemanticTokensRegistrationType = a = {}));
    var n;
    (function(l) {
      l.method = "textDocument/semanticTokens/full", l.messageDirection = e.MessageDirection.clientToServer, l.type = new e.ProtocolRequestType(l.method), l.registrationMethod = a.method, l.capabilities = e.CM.create("textDocument.semanticTokens", "semanticTokensProvider");
    })(n || (t.SemanticTokensRequest = n = {}));
    var i;
    (function(l) {
      l.method = "textDocument/semanticTokens/full/delta", l.messageDirection = e.MessageDirection.clientToServer, l.type = new e.ProtocolRequestType(l.method), l.registrationMethod = a.method, l.capabilities = e.CM.create("textDocument.semanticTokens.requests.full.delta", "semanticTokensProvider.full.delta");
    })(i || (t.SemanticTokensDeltaRequest = i = {}));
    var o;
    (function(l) {
      l.method = "textDocument/semanticTokens/range", l.messageDirection = e.MessageDirection.clientToServer, l.type = new e.ProtocolRequestType(l.method), l.registrationMethod = a.method, l.capabilities = e.CM.create("textDocument.semanticTokens.requests.range", "semanticTokensProvider.range");
    })(o || (t.SemanticTokensRangeRequest = o = {}));
    var u;
    (function(l) {
      l.method = "workspace/semanticTokens/refresh", l.messageDirection = e.MessageDirection.serverToClient, l.type = new e.ProtocolRequestType0(l.method), l.capabilities = e.CM.create("workspace.semanticTokens.refreshSupport", void 0);
    })(u || (t.SemanticTokensRefreshRequest = u = {}));
  }
}), wC = re({
  "../../node_modules/.pnpm/vscode-languageserver-protocol@3.18.4/node_modules/vscode-languageserver-protocol/lib/common/protocol.showDocument.js"(t) {
    Object.defineProperty(t, "__esModule", { value: !0 }), t.ShowDocumentRequest = void 0;
    var e = Ae(), r;
    (function(a) {
      a.method = "window/showDocument", a.messageDirection = e.MessageDirection.serverToClient, a.type = new e.ProtocolRequestType(a.method), a.capabilities = e.CM.create("window.showDocument.support", void 0);
    })(r || (t.ShowDocumentRequest = r = {}));
  }
}), PC = re({
  "../../node_modules/.pnpm/vscode-languageserver-protocol@3.18.4/node_modules/vscode-languageserver-protocol/lib/common/protocol.linkedEditingRange.js"(t) {
    Object.defineProperty(t, "__esModule", { value: !0 }), t.LinkedEditingRangeRequest = void 0;
    var e = Ae(), r;
    (function(a) {
      a.method = "textDocument/linkedEditingRange", a.messageDirection = e.MessageDirection.clientToServer, a.type = new e.ProtocolRequestType(a.method), a.capabilities = e.CM.create("textDocument.linkedEditingRange", "linkedEditingRangeProvider");
    })(r || (t.LinkedEditingRangeRequest = r = {}));
  }
}), IC = re({
  "../../node_modules/.pnpm/vscode-languageserver-protocol@3.18.4/node_modules/vscode-languageserver-protocol/lib/common/protocol.fileOperations.js"(t) {
    Object.defineProperty(t, "__esModule", { value: !0 }), t.WillDeleteFilesRequest = t.DidDeleteFilesNotification = t.DidRenameFilesNotification = t.WillRenameFilesRequest = t.DidCreateFilesNotification = t.WillCreateFilesRequest = t.FileOperationPatternKind = void 0;
    var e = Ae(), r;
    (function(c) {
      c.file = "file", c.folder = "folder";
    })(r || (t.FileOperationPatternKind = r = {}));
    var a;
    (function(c) {
      c.method = "workspace/willCreateFiles", c.messageDirection = e.MessageDirection.clientToServer, c.type = new e.ProtocolRequestType(c.method), c.capabilities = e.CM.create("workspace.fileOperations.willCreate", "workspace.fileOperations.willCreate");
    })(a || (t.WillCreateFilesRequest = a = {}));
    var n;
    (function(c) {
      c.method = "workspace/didCreateFiles", c.messageDirection = e.MessageDirection.clientToServer, c.type = new e.ProtocolNotificationType(c.method), c.capabilities = e.CM.create("workspace.fileOperations.didCreate", "workspace.fileOperations.didCreate");
    })(n || (t.DidCreateFilesNotification = n = {}));
    var i;
    (function(c) {
      c.method = "workspace/willRenameFiles", c.messageDirection = e.MessageDirection.clientToServer, c.type = new e.ProtocolRequestType(c.method), c.capabilities = e.CM.create("workspace.fileOperations.willRename", "workspace.fileOperations.willRename");
    })(i || (t.WillRenameFilesRequest = i = {}));
    var o;
    (function(c) {
      c.method = "workspace/didRenameFiles", c.messageDirection = e.MessageDirection.clientToServer, c.type = new e.ProtocolNotificationType(c.method), c.capabilities = e.CM.create("workspace.fileOperations.didRename", "workspace.fileOperations.didRename");
    })(o || (t.DidRenameFilesNotification = o = {}));
    var u;
    (function(c) {
      c.method = "workspace/didDeleteFiles", c.messageDirection = e.MessageDirection.clientToServer, c.type = new e.ProtocolNotificationType(c.method), c.capabilities = e.CM.create("workspace.fileOperations.didDelete", "workspace.fileOperations.didDelete");
    })(u || (t.DidDeleteFilesNotification = u = {}));
    var l;
    (function(c) {
      c.method = "workspace/willDeleteFiles", c.messageDirection = e.MessageDirection.clientToServer, c.type = new e.ProtocolRequestType(c.method), c.capabilities = e.CM.create("workspace.fileOperations.willDelete", "workspace.fileOperations.willDelete");
    })(l || (t.WillDeleteFilesRequest = l = {}));
  }
}), kC = re({
  "../../node_modules/.pnpm/vscode-languageserver-protocol@3.18.4/node_modules/vscode-languageserver-protocol/lib/common/protocol.moniker.js"(t) {
    Object.defineProperty(t, "__esModule", { value: !0 }), t.MonikerRequest = t.MonikerKind = t.UniquenessLevel = void 0;
    var e = Ae(), r;
    (function(i) {
      i.document = "document", i.project = "project", i.group = "group", i.scheme = "scheme", i.global = "global";
    })(r || (t.UniquenessLevel = r = {}));
    var a;
    (function(i) {
      i.$import = "import", i.$export = "export", i.local = "local";
    })(a || (t.MonikerKind = a = {}));
    var n;
    (function(i) {
      i.method = "textDocument/moniker", i.messageDirection = e.MessageDirection.clientToServer, i.type = new e.ProtocolRequestType(i.method), i.capabilities = e.CM.create("textDocument.moniker", "monikerProvider");
    })(n || (t.MonikerRequest = n = {}));
  }
}), NC = re({
  "../../node_modules/.pnpm/vscode-languageserver-protocol@3.18.4/node_modules/vscode-languageserver-protocol/lib/common/protocol.typeHierarchy.js"(t) {
    Object.defineProperty(t, "__esModule", { value: !0 }), t.TypeHierarchySubtypesRequest = t.TypeHierarchySupertypesRequest = t.TypeHierarchyPrepareRequest = void 0;
    var e = Ae(), r;
    (function(i) {
      i.method = "textDocument/prepareTypeHierarchy", i.messageDirection = e.MessageDirection.clientToServer, i.type = new e.ProtocolRequestType(i.method), i.capabilities = e.CM.create("textDocument.typeHierarchy", "typeHierarchyProvider");
    })(r || (t.TypeHierarchyPrepareRequest = r = {}));
    var a;
    (function(i) {
      i.method = "typeHierarchy/supertypes", i.messageDirection = e.MessageDirection.clientToServer, i.type = new e.ProtocolRequestType(i.method);
    })(a || (t.TypeHierarchySupertypesRequest = a = {}));
    var n;
    (function(i) {
      i.method = "typeHierarchy/subtypes", i.messageDirection = e.MessageDirection.clientToServer, i.type = new e.ProtocolRequestType(i.method);
    })(n || (t.TypeHierarchySubtypesRequest = n = {}));
  }
}), OC = re({
  "../../node_modules/.pnpm/vscode-languageserver-protocol@3.18.4/node_modules/vscode-languageserver-protocol/lib/common/protocol.inlineValue.js"(t) {
    Object.defineProperty(t, "__esModule", { value: !0 }), t.InlineValueRefreshRequest = t.InlineValueRequest = void 0;
    var e = Ae(), r;
    (function(n) {
      n.method = "textDocument/inlineValue", n.messageDirection = e.MessageDirection.clientToServer, n.type = new e.ProtocolRequestType(n.method), n.capabilities = e.CM.create("textDocument.inlineValue", "inlineValueProvider");
    })(r || (t.InlineValueRequest = r = {}));
    var a;
    (function(n) {
      n.method = "workspace/inlineValue/refresh", n.messageDirection = e.MessageDirection.serverToClient, n.type = new e.ProtocolRequestType0(n.method), n.capabilities = e.CM.create("workspace.inlineValue.refreshSupport", void 0);
    })(a || (t.InlineValueRefreshRequest = a = {}));
  }
}), MC = re({
  "../../node_modules/.pnpm/vscode-languageserver-protocol@3.18.4/node_modules/vscode-languageserver-protocol/lib/common/protocol.inlayHint.js"(t) {
    Object.defineProperty(t, "__esModule", { value: !0 }), t.InlayHintRefreshRequest = t.InlayHintResolveRequest = t.InlayHintRequest = void 0;
    var e = Ae(), r;
    (function(i) {
      i.method = "textDocument/inlayHint", i.messageDirection = e.MessageDirection.clientToServer, i.type = new e.ProtocolRequestType(i.method), i.capabilities = e.CM.create("textDocument.inlayHint", "inlayHintProvider");
    })(r || (t.InlayHintRequest = r = {}));
    var a;
    (function(i) {
      i.method = "inlayHint/resolve", i.messageDirection = e.MessageDirection.clientToServer, i.type = new e.ProtocolRequestType(i.method), i.capabilities = e.CM.create("textDocument.inlayHint.resolveSupport", "inlayHintProvider.resolveProvider");
    })(a || (t.InlayHintResolveRequest = a = {}));
    var n;
    (function(i) {
      i.method = "workspace/inlayHint/refresh", i.messageDirection = e.MessageDirection.serverToClient, i.type = new e.ProtocolRequestType0(i.method), i.capabilities = e.CM.create("workspace.inlayHint.refreshSupport", void 0);
    })(n || (t.InlayHintRefreshRequest = n = {}));
  }
}), LC = re({
  "../../node_modules/.pnpm/vscode-languageserver-protocol@3.18.4/node_modules/vscode-languageserver-protocol/lib/common/protocol.diagnostic.js"(t) {
    var e = t && t.__createBinding || (Object.create ? (function(h, y, A, v) {
      v === void 0 && (v = A);
      var R = Object.getOwnPropertyDescriptor(y, A);
      (!R || ("get" in R ? !y.__esModule : R.writable || R.configurable)) && (R = { enumerable: !0, get: /* @__PURE__ */ s(function() {
        return y[A];
      }, "get") }), Object.defineProperty(h, v, R);
    }) : (function(h, y, A, v) {
      v === void 0 && (v = A), h[v] = y[A];
    })), r = t && t.__setModuleDefault || (Object.create ? (function(h, y) {
      Object.defineProperty(h, "default", { enumerable: !0, value: y });
    }) : function(h, y) {
      h.default = y;
    }), a = t && t.__importStar || /* @__PURE__ */ (function() {
      var h = /* @__PURE__ */ s(function(y) {
        return h = Object.getOwnPropertyNames || function(A) {
          var v = [];
          for (var R in A) Object.prototype.hasOwnProperty.call(A, R) && (v[v.length] = R);
          return v;
        }, h(y);
      }, "ownKeys");
      return function(y) {
        if (y && y.__esModule) return y;
        var A = {};
        if (y != null)
          for (var v = h(y), R = 0; R < v.length; R++) v[R] !== "default" && e(A, y, v[R]);
        return r(A, y), A;
      };
    })();
    Object.defineProperty(t, "__esModule", { value: !0 }), t.DiagnosticRefreshRequest = t.WorkspaceDiagnosticRequest = t.DocumentDiagnosticRequest = t.DocumentDiagnosticReportKind = t.DiagnosticServerCancellationData = void 0;
    var n = ul(), i = a(sd()), o = Ae(), u;
    (function(h) {
      function y(A) {
        const v = A;
        return v && i.boolean(v.retriggerRequest);
      }
      s(y, "is"), h.is = y;
    })(u || (t.DiagnosticServerCancellationData = u = {}));
    var l;
    (function(h) {
      h.Full = "full", h.Unchanged = "unchanged";
    })(l || (t.DocumentDiagnosticReportKind = l = {}));
    var c;
    (function(h) {
      h.method = "textDocument/diagnostic", h.messageDirection = o.MessageDirection.clientToServer, h.type = new o.ProtocolRequestType(h.method), h.partialResult = new n.ProgressType(), h.capabilities = o.CM.create("textDocument.diagnostic", "diagnosticProvider");
    })(c || (t.DocumentDiagnosticRequest = c = {}));
    var f;
    (function(h) {
      h.method = "workspace/diagnostic", h.messageDirection = o.MessageDirection.clientToServer, h.type = new o.ProtocolRequestType(h.method), h.partialResult = new n.ProgressType(), h.capabilities = o.CM.create("workspace.diagnostics", "diagnosticProvider.workspaceDiagnostics");
    })(f || (t.WorkspaceDiagnosticRequest = f = {}));
    var p;
    (function(h) {
      h.method = "workspace/diagnostic/refresh", h.messageDirection = o.MessageDirection.serverToClient, h.type = new o.ProtocolRequestType0(h.method), h.capabilities = o.CM.create("workspace.diagnostics.refreshSupport", void 0);
    })(p || (t.DiagnosticRefreshRequest = p = {}));
  }
}), DC = re({
  "../../node_modules/.pnpm/vscode-languageserver-protocol@3.18.4/node_modules/vscode-languageserver-protocol/lib/common/protocol.notebook.js"(t) {
    var e = t && t.__createBinding || (Object.create ? (function(m, g, E, _) {
      _ === void 0 && (_ = E);
      var P = Object.getOwnPropertyDescriptor(g, E);
      (!P || ("get" in P ? !g.__esModule : P.writable || P.configurable)) && (P = { enumerable: !0, get: /* @__PURE__ */ s(function() {
        return g[E];
      }, "get") }), Object.defineProperty(m, _, P);
    }) : (function(m, g, E, _) {
      _ === void 0 && (_ = E), m[_] = g[E];
    })), r = t && t.__setModuleDefault || (Object.create ? (function(m, g) {
      Object.defineProperty(m, "default", { enumerable: !0, value: g });
    }) : function(m, g) {
      m.default = g;
    }), a = t && t.__importStar || /* @__PURE__ */ (function() {
      var m = /* @__PURE__ */ s(function(g) {
        return m = Object.getOwnPropertyNames || function(E) {
          var _ = [];
          for (var P in E) Object.prototype.hasOwnProperty.call(E, P) && (_[_.length] = P);
          return _;
        }, m(g);
      }, "ownKeys");
      return function(g) {
        if (g && g.__esModule) return g;
        var E = {};
        if (g != null)
          for (var _ = m(g), P = 0; P < _.length; P++) _[P] !== "default" && e(E, g, _[P]);
        return r(E, g), E;
      };
    })();
    Object.defineProperty(t, "__esModule", { value: !0 }), t.DidCloseNotebookDocumentNotification = t.DidSaveNotebookDocumentNotification = t.DidChangeNotebookDocumentNotification = t.NotebookCellArrayChange = t.DidOpenNotebookDocumentNotification = t.NotebookDocumentSyncRegistrationType = t.NotebookDocument = t.NotebookCell = t.ExecutionSummary = t.NotebookCellKind = void 0;
    var n = (Gu(), ad(xu)), i = a(sd()), o = Ae(), u;
    (function(m) {
      m.Markup = 1, m.Code = 2;
      function g(E) {
        return E === 1 || E === 2;
      }
      s(g, "is"), m.is = g;
    })(u || (t.NotebookCellKind = u = {}));
    var l;
    (function(m) {
      function g(P, F) {
        const W = { executionOrder: P };
        return (F === !0 || F === !1) && (W.success = F), W;
      }
      s(g, "create"), m.create = g;
      function E(P) {
        const F = P;
        return i.objectLiteral(F) && n.uinteger.is(F.executionOrder) && (F.success === void 0 || i.boolean(F.success));
      }
      s(E, "is"), m.is = E;
      function _(P, F) {
        return P === F ? !0 : P == null || F === null || F === void 0 ? !1 : P.executionOrder === F.executionOrder && P.success === F.success;
      }
      s(_, "equals"), m.equals = _;
    })(l || (t.ExecutionSummary = l = {}));
    var c;
    (function(m) {
      function g(F, W) {
        return { kind: F, document: W };
      }
      s(g, "create"), m.create = g;
      function E(F) {
        const W = F;
        return i.objectLiteral(W) && u.is(W.kind) && n.DocumentUri.is(W.document) && (W.metadata === void 0 || i.objectLiteral(W.metadata));
      }
      s(E, "is"), m.is = E;
      function _(F, W) {
        const le = /* @__PURE__ */ new Set();
        return F.document !== W.document && le.add("document"), F.kind !== W.kind && le.add("kind"), F.executionSummary !== W.executionSummary && le.add("executionSummary"), (F.metadata !== void 0 || W.metadata !== void 0) && !P(F.metadata, W.metadata) && le.add("metadata"), (F.executionSummary !== void 0 || W.executionSummary !== void 0) && !l.equals(F.executionSummary, W.executionSummary) && le.add("executionSummary"), le;
      }
      s(_, "diff"), m.diff = _;
      function P(F, W) {
        if (F === W)
          return !0;
        if (F == null || W === null || W === void 0 || typeof F != typeof W || typeof F != "object")
          return !1;
        const le = Array.isArray(F), ge = Array.isArray(W);
        if (le !== ge)
          return !1;
        if (le && ge) {
          if (F.length !== W.length)
            return !1;
          for (let X = 0; X < F.length; X++)
            if (!P(F[X], W[X]))
              return !1;
        }
        if (i.objectLiteral(F) && i.objectLiteral(W)) {
          const X = Object.keys(F), ve = Object.keys(W);
          if (X.length !== ve.length || (X.sort(), ve.sort(), !P(X, ve)))
            return !1;
          for (let Le = 0; Le < X.length; Le++) {
            const D = X[Le];
            if (!P(F[D], W[D]))
              return !1;
          }
        }
        return !0;
      }
      s(P, "equalsMetadata");
    })(c || (t.NotebookCell = c = {}));
    var f;
    (function(m) {
      function g(_, P, F, W) {
        return { uri: _, notebookType: P, version: F, cells: W };
      }
      s(g, "create"), m.create = g;
      function E(_) {
        const P = _;
        return i.objectLiteral(P) && i.string(P.uri) && n.integer.is(P.version) && i.typedArray(P.cells, c.is);
      }
      s(E, "is"), m.is = E;
    })(f || (t.NotebookDocument = f = {}));
    var p;
    (function(m) {
      m.method = "notebookDocument/sync", m.messageDirection = o.MessageDirection.clientToServer, m.type = new o.RegistrationType(m.method);
    })(p || (t.NotebookDocumentSyncRegistrationType = p = {}));
    var h;
    (function(m) {
      m.method = "notebookDocument/didOpen", m.messageDirection = o.MessageDirection.clientToServer, m.type = new o.ProtocolNotificationType(m.method), m.registrationMethod = p.method;
    })(h || (t.DidOpenNotebookDocumentNotification = h = {}));
    var y;
    (function(m) {
      function g(_) {
        const P = _;
        return i.objectLiteral(P) && n.uinteger.is(P.start) && n.uinteger.is(P.deleteCount) && (P.cells === void 0 || i.typedArray(P.cells, c.is));
      }
      s(g, "is"), m.is = g;
      function E(_, P, F) {
        const W = { start: _, deleteCount: P };
        return F !== void 0 && (W.cells = F), W;
      }
      s(E, "create"), m.create = E;
    })(y || (t.NotebookCellArrayChange = y = {}));
    var A;
    (function(m) {
      m.method = "notebookDocument/didChange", m.messageDirection = o.MessageDirection.clientToServer, m.type = new o.ProtocolNotificationType(m.method), m.registrationMethod = p.method;
    })(A || (t.DidChangeNotebookDocumentNotification = A = {}));
    var v;
    (function(m) {
      m.method = "notebookDocument/didSave", m.messageDirection = o.MessageDirection.clientToServer, m.type = new o.ProtocolNotificationType(m.method), m.registrationMethod = p.method;
    })(v || (t.DidSaveNotebookDocumentNotification = v = {}));
    var R;
    (function(m) {
      m.method = "notebookDocument/didClose", m.messageDirection = o.MessageDirection.clientToServer, m.type = new o.ProtocolNotificationType(m.method), m.registrationMethod = p.method;
    })(R || (t.DidCloseNotebookDocumentNotification = R = {}));
  }
}), xC = re({
  "../../node_modules/.pnpm/vscode-languageserver-protocol@3.18.4/node_modules/vscode-languageserver-protocol/lib/common/protocol.inlineCompletion.js"(t) {
    Object.defineProperty(t, "__esModule", { value: !0 }), t.InlineCompletionRequest = void 0;
    var e = Ae(), r;
    (function(a) {
      a.method = "textDocument/inlineCompletion", a.messageDirection = e.MessageDirection.clientToServer, a.type = new e.ProtocolRequestType(a.method), a.capabilities = e.CM.create("textDocument.inlineCompletion", "inlineCompletionProvider");
    })(r || (t.InlineCompletionRequest = r = {}));
  }
}), GC = re({
  "../../node_modules/.pnpm/vscode-languageserver-protocol@3.18.4/node_modules/vscode-languageserver-protocol/lib/common/protocol.textDocumentContent.js"(t) {
    Object.defineProperty(t, "__esModule", { value: !0 }), t.TextDocumentContentRefreshRequest = t.TextDocumentContentRequest = void 0;
    var e = Ae(), r;
    (function(n) {
      n.method = "workspace/textDocumentContent", n.messageDirection = e.MessageDirection.clientToServer, n.type = new e.ProtocolRequestType(n.method), n.capabilities = e.CM.create("workspace.textDocumentContent", "workspace.textDocumentContent");
    })(r || (t.TextDocumentContentRequest = r = {}));
    var a;
    (function(n) {
      n.method = "workspace/textDocumentContent/refresh", n.messageDirection = e.MessageDirection.serverToClient, n.type = new e.ProtocolRequestType(n.method);
    })(a || (t.TextDocumentContentRefreshRequest = a = {}));
  }
}), FC = re({
  "../../node_modules/.pnpm/vscode-languageserver-protocol@3.18.4/node_modules/vscode-languageserver-protocol/lib/common/protocol.js"(t) {
    var e = t && t.__createBinding || (Object.create ? (function(d, H, te, K) {
      K === void 0 && (K = te);
      var J = Object.getOwnPropertyDescriptor(H, te);
      (!J || ("get" in J ? !H.__esModule : J.writable || J.configurable)) && (J = { enumerable: !0, get: /* @__PURE__ */ s(function() {
        return H[te];
      }, "get") }), Object.defineProperty(d, K, J);
    }) : (function(d, H, te, K) {
      K === void 0 && (K = te), d[K] = H[te];
    })), r = t && t.__setModuleDefault || (Object.create ? (function(d, H) {
      Object.defineProperty(d, "default", { enumerable: !0, value: H });
    }) : function(d, H) {
      d.default = H;
    }), a = t && t.__importStar || /* @__PURE__ */ (function() {
      var d = /* @__PURE__ */ s(function(H) {
        return d = Object.getOwnPropertyNames || function(te) {
          var K = [];
          for (var J in te) Object.prototype.hasOwnProperty.call(te, J) && (K[K.length] = J);
          return K;
        }, d(H);
      }, "ownKeys");
      return function(H) {
        if (H && H.__esModule) return H;
        var te = {};
        if (H != null)
          for (var K = d(H), J = 0; J < K.length; J++) K[J] !== "default" && e(te, H, K[J]);
        return r(te, H), te;
      };
    })();
    Object.defineProperty(t, "__esModule", { value: !0 }), t.CodeActionRequest = t.DocumentSymbolRequest = t.DocumentHighlightRequest = t.ReferencesRequest = t.DefinitionRequest = t.SignatureHelpRequest = t.SignatureHelpTriggerKind = t.HoverRequest = t.CompletionResolveRequest = t.CompletionRequest = t.CompletionTriggerKind = t.PublishDiagnosticsNotification = t.WatchKind = t.GlobPattern = t.RelativePattern = t.FileChangeType = t.DidChangeWatchedFilesNotification = t.WillSaveTextDocumentWaitUntilRequest = t.WillSaveTextDocumentNotification = t.TextDocumentSaveReason = t.DidSaveTextDocumentNotification = t.DidCloseTextDocumentNotification = t.DidChangeTextDocumentNotification = t.TextDocumentContentChangeEvent = t.DidOpenTextDocumentNotification = t.TextDocumentSyncKind = t.TelemetryEventNotification = t.LogMessageNotification = t.ShowMessageRequest = t.ShowMessageNotification = t.MessageType = t.DidChangeConfigurationNotification = t.ExitNotification = t.ShutdownRequest = t.InitializedNotification = t.InitializeErrorCodes = t.InitializeRequest = t.WorkDoneProgressOptions = t.TextDocumentRegistrationOptions = t.StaticRegistrationOptions = t.PositionEncodingKind = t.RegularExpressionEngineKind = t.FailureHandlingKind = t.ResourceOperationKind = t.UnregistrationRequest = t.RegistrationRequest = t.DocumentSelector = t.NotebookCellTextDocumentFilter = t.NotebookDocumentFilter = t.TextDocumentFilter = void 0, t.UniquenessLevel = t.WillDeleteFilesRequest = t.DidDeleteFilesNotification = t.WillRenameFilesRequest = t.DidRenameFilesNotification = t.WillCreateFilesRequest = t.DidCreateFilesNotification = t.FileOperationPatternKind = t.LinkedEditingRangeRequest = t.ShowDocumentRequest = t.SemanticTokensRegistrationType = t.SemanticTokensRefreshRequest = t.SemanticTokensRangeRequest = t.SemanticTokensDeltaRequest = t.SemanticTokensRequest = t.TokenFormat = t.CallHierarchyPrepareRequest = t.CallHierarchyOutgoingCallsRequest = t.CallHierarchyIncomingCallsRequest = t.WorkDoneProgressCancelNotification = t.WorkDoneProgressCreateRequest = t.WorkDoneProgress = t.SelectionRangeRequest = t.DeclarationRequest = t.FoldingRangeRefreshRequest = t.FoldingRangeRequest = t.ColorPresentationRequest = t.DocumentColorRequest = t.ConfigurationRequest = t.DidChangeWorkspaceFoldersNotification = t.WorkspaceFoldersRequest = t.TypeDefinitionRequest = t.ImplementationRequest = t.ApplyWorkspaceEditRequest = t.ExecuteCommandRequest = t.PrepareRenameRequest = t.RenameRequest = t.PrepareSupportDefaultBehavior = t.DocumentOnTypeFormattingRequest = t.DocumentRangesFormattingRequest = t.DocumentRangeFormattingRequest = t.DocumentFormattingRequest = t.DocumentLinkResolveRequest = t.DocumentLinkRequest = t.CodeLensRefreshRequest = t.CodeLensResolveRequest = t.CodeLensRequest = t.WorkspaceSymbolResolveRequest = t.WorkspaceSymbolRequest = t.CodeActionResolveRequest = void 0, t.TextDocumentContentRefreshRequest = t.TextDocumentContentRequest = t.InlineCompletionRequest = t.DidCloseNotebookDocumentNotification = t.DidSaveNotebookDocumentNotification = t.DidChangeNotebookDocumentNotification = t.NotebookCellArrayChange = t.DidOpenNotebookDocumentNotification = t.NotebookDocumentSyncRegistrationType = t.NotebookDocument = t.NotebookCell = t.ExecutionSummary = t.NotebookCellKind = t.DiagnosticRefreshRequest = t.WorkspaceDiagnosticRequest = t.DocumentDiagnosticRequest = t.DocumentDiagnosticReportKind = t.DiagnosticServerCancellationData = t.InlayHintRefreshRequest = t.InlayHintResolveRequest = t.InlayHintRequest = t.InlineValueRefreshRequest = t.InlineValueRequest = t.TypeHierarchySupertypesRequest = t.TypeHierarchySubtypesRequest = t.TypeHierarchyPrepareRequest = t.MonikerRequest = t.MonikerKind = void 0;
    var n = Ae(), i = (Gu(), ad(xu)), o = a(sd()), u = gC();
    Object.defineProperty(t, "ImplementationRequest", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return u.ImplementationRequest;
    }, "get") });
    var l = vC();
    Object.defineProperty(t, "TypeDefinitionRequest", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return l.TypeDefinitionRequest;
    }, "get") });
    var c = TC();
    Object.defineProperty(t, "WorkspaceFoldersRequest", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return c.WorkspaceFoldersRequest;
    }, "get") }), Object.defineProperty(t, "DidChangeWorkspaceFoldersNotification", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return c.DidChangeWorkspaceFoldersNotification;
    }, "get") });
    var f = $C();
    Object.defineProperty(t, "ConfigurationRequest", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return f.ConfigurationRequest;
    }, "get") });
    var p = RC();
    Object.defineProperty(t, "DocumentColorRequest", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return p.DocumentColorRequest;
    }, "get") }), Object.defineProperty(t, "ColorPresentationRequest", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return p.ColorPresentationRequest;
    }, "get") });
    var h = AC();
    Object.defineProperty(t, "FoldingRangeRequest", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return h.FoldingRangeRequest;
    }, "get") }), Object.defineProperty(t, "FoldingRangeRefreshRequest", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return h.FoldingRangeRefreshRequest;
    }, "get") });
    var y = EC();
    Object.defineProperty(t, "DeclarationRequest", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return y.DeclarationRequest;
    }, "get") });
    var A = CC();
    Object.defineProperty(t, "SelectionRangeRequest", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return A.SelectionRangeRequest;
    }, "get") });
    var v = bC();
    Object.defineProperty(t, "WorkDoneProgress", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return v.WorkDoneProgress;
    }, "get") }), Object.defineProperty(t, "WorkDoneProgressCreateRequest", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return v.WorkDoneProgressCreateRequest;
    }, "get") }), Object.defineProperty(t, "WorkDoneProgressCancelNotification", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return v.WorkDoneProgressCancelNotification;
    }, "get") });
    var R = _C();
    Object.defineProperty(t, "CallHierarchyIncomingCallsRequest", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return R.CallHierarchyIncomingCallsRequest;
    }, "get") }), Object.defineProperty(t, "CallHierarchyOutgoingCallsRequest", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return R.CallHierarchyOutgoingCallsRequest;
    }, "get") }), Object.defineProperty(t, "CallHierarchyPrepareRequest", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return R.CallHierarchyPrepareRequest;
    }, "get") });
    var m = SC();
    Object.defineProperty(t, "TokenFormat", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return m.TokenFormat;
    }, "get") }), Object.defineProperty(t, "SemanticTokensRequest", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return m.SemanticTokensRequest;
    }, "get") }), Object.defineProperty(t, "SemanticTokensDeltaRequest", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return m.SemanticTokensDeltaRequest;
    }, "get") }), Object.defineProperty(t, "SemanticTokensRangeRequest", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return m.SemanticTokensRangeRequest;
    }, "get") }), Object.defineProperty(t, "SemanticTokensRefreshRequest", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return m.SemanticTokensRefreshRequest;
    }, "get") }), Object.defineProperty(t, "SemanticTokensRegistrationType", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return m.SemanticTokensRegistrationType;
    }, "get") });
    var g = wC();
    Object.defineProperty(t, "ShowDocumentRequest", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return g.ShowDocumentRequest;
    }, "get") });
    var E = PC();
    Object.defineProperty(t, "LinkedEditingRangeRequest", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return E.LinkedEditingRangeRequest;
    }, "get") });
    var _ = IC();
    Object.defineProperty(t, "FileOperationPatternKind", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return _.FileOperationPatternKind;
    }, "get") }), Object.defineProperty(t, "DidCreateFilesNotification", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return _.DidCreateFilesNotification;
    }, "get") }), Object.defineProperty(t, "WillCreateFilesRequest", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return _.WillCreateFilesRequest;
    }, "get") }), Object.defineProperty(t, "DidRenameFilesNotification", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return _.DidRenameFilesNotification;
    }, "get") }), Object.defineProperty(t, "WillRenameFilesRequest", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return _.WillRenameFilesRequest;
    }, "get") }), Object.defineProperty(t, "DidDeleteFilesNotification", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return _.DidDeleteFilesNotification;
    }, "get") }), Object.defineProperty(t, "WillDeleteFilesRequest", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return _.WillDeleteFilesRequest;
    }, "get") });
    var P = kC();
    Object.defineProperty(t, "UniquenessLevel", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return P.UniquenessLevel;
    }, "get") }), Object.defineProperty(t, "MonikerKind", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return P.MonikerKind;
    }, "get") }), Object.defineProperty(t, "MonikerRequest", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return P.MonikerRequest;
    }, "get") });
    var F = NC();
    Object.defineProperty(t, "TypeHierarchyPrepareRequest", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return F.TypeHierarchyPrepareRequest;
    }, "get") }), Object.defineProperty(t, "TypeHierarchySubtypesRequest", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return F.TypeHierarchySubtypesRequest;
    }, "get") }), Object.defineProperty(t, "TypeHierarchySupertypesRequest", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return F.TypeHierarchySupertypesRequest;
    }, "get") });
    var W = OC();
    Object.defineProperty(t, "InlineValueRequest", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return W.InlineValueRequest;
    }, "get") }), Object.defineProperty(t, "InlineValueRefreshRequest", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return W.InlineValueRefreshRequest;
    }, "get") });
    var le = MC();
    Object.defineProperty(t, "InlayHintRequest", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return le.InlayHintRequest;
    }, "get") }), Object.defineProperty(t, "InlayHintResolveRequest", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return le.InlayHintResolveRequest;
    }, "get") }), Object.defineProperty(t, "InlayHintRefreshRequest", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return le.InlayHintRefreshRequest;
    }, "get") });
    var ge = LC();
    Object.defineProperty(t, "DiagnosticServerCancellationData", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return ge.DiagnosticServerCancellationData;
    }, "get") }), Object.defineProperty(t, "DocumentDiagnosticReportKind", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return ge.DocumentDiagnosticReportKind;
    }, "get") }), Object.defineProperty(t, "DocumentDiagnosticRequest", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return ge.DocumentDiagnosticRequest;
    }, "get") }), Object.defineProperty(t, "WorkspaceDiagnosticRequest", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return ge.WorkspaceDiagnosticRequest;
    }, "get") }), Object.defineProperty(t, "DiagnosticRefreshRequest", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return ge.DiagnosticRefreshRequest;
    }, "get") });
    var X = DC();
    Object.defineProperty(t, "NotebookCellKind", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return X.NotebookCellKind;
    }, "get") }), Object.defineProperty(t, "ExecutionSummary", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return X.ExecutionSummary;
    }, "get") }), Object.defineProperty(t, "NotebookCell", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return X.NotebookCell;
    }, "get") }), Object.defineProperty(t, "NotebookDocument", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return X.NotebookDocument;
    }, "get") }), Object.defineProperty(t, "NotebookDocumentSyncRegistrationType", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return X.NotebookDocumentSyncRegistrationType;
    }, "get") }), Object.defineProperty(t, "DidOpenNotebookDocumentNotification", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return X.DidOpenNotebookDocumentNotification;
    }, "get") }), Object.defineProperty(t, "NotebookCellArrayChange", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return X.NotebookCellArrayChange;
    }, "get") }), Object.defineProperty(t, "DidChangeNotebookDocumentNotification", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return X.DidChangeNotebookDocumentNotification;
    }, "get") }), Object.defineProperty(t, "DidSaveNotebookDocumentNotification", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return X.DidSaveNotebookDocumentNotification;
    }, "get") }), Object.defineProperty(t, "DidCloseNotebookDocumentNotification", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return X.DidCloseNotebookDocumentNotification;
    }, "get") });
    var ve = xC();
    Object.defineProperty(t, "InlineCompletionRequest", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return ve.InlineCompletionRequest;
    }, "get") });
    var Le = GC();
    Object.defineProperty(t, "TextDocumentContentRequest", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return Le.TextDocumentContentRequest;
    }, "get") }), Object.defineProperty(t, "TextDocumentContentRefreshRequest", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return Le.TextDocumentContentRefreshRequest;
    }, "get") });
    var D;
    (function(d) {
      function H(te) {
        const K = te;
        return o.string(K) || o.string(K.language) || o.string(K.scheme) || gt.is(K.pattern);
      }
      s(H, "is"), d.is = H;
    })(D || (t.TextDocumentFilter = D = {}));
    var N;
    (function(d) {
      function H(te) {
        const K = te;
        return o.objectLiteral(K) && (o.string(K.notebookType) || o.string(K.scheme) || o.string(K.pattern));
      }
      s(H, "is"), d.is = H;
    })(N || (t.NotebookDocumentFilter = N = {}));
    var M;
    (function(d) {
      function H(te) {
        const K = te;
        return o.objectLiteral(K) && (o.string(K.notebook) || N.is(K.notebook)) && (K.language === void 0 || o.string(K.language));
      }
      s(H, "is"), d.is = H;
    })(M || (t.NotebookCellTextDocumentFilter = M = {}));
    var G;
    (function(d) {
      function H(te) {
        if (!Array.isArray(te))
          return !1;
        for (const K of te)
          if (!o.string(K) && !D.is(K) && !M.is(K))
            return !1;
        return !0;
      }
      s(H, "is"), d.is = H;
    })(G || (t.DocumentSelector = G = {}));
    var S;
    (function(d) {
      d.method = "client/registerCapability", d.messageDirection = n.MessageDirection.serverToClient, d.type = new n.ProtocolRequestType(d.method);
    })(S || (t.RegistrationRequest = S = {}));
    var I;
    (function(d) {
      d.method = "client/unregisterCapability", d.messageDirection = n.MessageDirection.serverToClient, d.type = new n.ProtocolRequestType(d.method);
    })(I || (t.UnregistrationRequest = I = {}));
    var T;
    (function(d) {
      d.Create = "create", d.Rename = "rename", d.Delete = "delete";
    })(T || (t.ResourceOperationKind = T = {}));
    var w;
    (function(d) {
      d.Abort = "abort", d.Transactional = "transactional", d.TextOnlyTransactional = "textOnlyTransactional", d.Undo = "undo";
    })(w || (t.FailureHandlingKind = w = {}));
    var k;
    (function(d) {
      d.ES2020 = "ES2020";
    })(k || (t.RegularExpressionEngineKind = k = {}));
    var b;
    (function(d) {
      d.UTF8 = "utf-8", d.UTF16 = "utf-16", d.UTF32 = "utf-32";
    })(b || (t.PositionEncodingKind = b = {}));
    var x;
    (function(d) {
      function H(te) {
        const K = te;
        return K && o.string(K.id) && K.id.length > 0;
      }
      s(H, "hasId"), d.hasId = H;
    })(x || (t.StaticRegistrationOptions = x = {}));
    var U;
    (function(d) {
      function H(te) {
        const K = te;
        return K && (K.documentSelector === null || G.is(K.documentSelector));
      }
      s(H, "is"), d.is = H;
    })(U || (t.TextDocumentRegistrationOptions = U = {}));
    var Z;
    (function(d) {
      function H(K) {
        const J = K;
        return o.objectLiteral(J) && (J.workDoneProgress === void 0 || o.boolean(J.workDoneProgress));
      }
      s(H, "is"), d.is = H;
      function te(K) {
        const J = K;
        return J && o.boolean(J.workDoneProgress);
      }
      s(te, "hasWorkDoneProgress"), d.hasWorkDoneProgress = te;
    })(Z || (t.WorkDoneProgressOptions = Z = {}));
    var Q;
    (function(d) {
      d.method = "initialize", d.messageDirection = n.MessageDirection.clientToServer, d.type = new n.ProtocolRequestType(d.method);
    })(Q || (t.InitializeRequest = Q = {}));
    var ee;
    (function(d) {
      d.unknownProtocolVersion = 1;
    })(ee || (t.InitializeErrorCodes = ee = {}));
    var ae;
    (function(d) {
      d.method = "initialized", d.messageDirection = n.MessageDirection.clientToServer, d.type = new n.ProtocolNotificationType(d.method);
    })(ae || (t.InitializedNotification = ae = {}));
    var pe;
    (function(d) {
      d.method = "shutdown", d.messageDirection = n.MessageDirection.clientToServer, d.type = new n.ProtocolRequestType0(d.method);
    })(pe || (t.ShutdownRequest = pe = {}));
    var ye;
    (function(d) {
      d.method = "exit", d.messageDirection = n.MessageDirection.clientToServer, d.type = new n.ProtocolNotificationType0(d.method);
    })(ye || (t.ExitNotification = ye = {}));
    var De;
    (function(d) {
      d.method = "workspace/didChangeConfiguration", d.messageDirection = n.MessageDirection.clientToServer, d.type = new n.ProtocolNotificationType(d.method), d.capabilities = n.CM.create("workspace.didChangeConfiguration", void 0);
    })(De || (t.DidChangeConfigurationNotification = De = {}));
    var Oe;
    (function(d) {
      d.Error = 1, d.Warning = 2, d.Info = 3, d.Log = 4, d.Debug = 5;
    })(Oe || (t.MessageType = Oe = {}));
    var Je;
    (function(d) {
      d.method = "window/showMessage", d.messageDirection = n.MessageDirection.serverToClient, d.type = new n.ProtocolNotificationType(d.method), d.capabilities = n.CM.create("window.showMessage", void 0);
    })(Je || (t.ShowMessageNotification = Je = {}));
    var Ze;
    (function(d) {
      d.method = "window/showMessageRequest", d.messageDirection = n.MessageDirection.serverToClient, d.type = new n.ProtocolRequestType(d.method), d.capabilities = n.CM.create("window.showMessage", void 0);
    })(Ze || (t.ShowMessageRequest = Ze = {}));
    var ft;
    (function(d) {
      d.method = "window/logMessage", d.messageDirection = n.MessageDirection.serverToClient, d.type = new n.ProtocolNotificationType(d.method);
    })(ft || (t.LogMessageNotification = ft = {}));
    var ze;
    (function(d) {
      d.method = "telemetry/event", d.messageDirection = n.MessageDirection.serverToClient, d.type = new n.ProtocolNotificationType(d.method);
    })(ze || (t.TelemetryEventNotification = ze = {}));
    var Ge;
    (function(d) {
      d.None = 0, d.Full = 1, d.Incremental = 2;
    })(Ge || (t.TextDocumentSyncKind = Ge = {}));
    var it;
    (function(d) {
      d.method = "textDocument/didOpen", d.messageDirection = n.MessageDirection.clientToServer, d.type = new n.ProtocolNotificationType(d.method), d.capabilities = n.CM.create("textDocument.synchronization", "textDocumentSync.openClose");
    })(it || (t.DidOpenTextDocumentNotification = it = {}));
    var Qe;
    (function(d) {
      function H(K) {
        const J = K;
        return J != null && typeof J.text == "string" && J.range !== void 0 && (J.rangeLength === void 0 || typeof J.rangeLength == "number");
      }
      s(H, "isIncremental"), d.isIncremental = H;
      function te(K) {
        const J = K;
        return J != null && typeof J.text == "string" && J.range === void 0 && J.rangeLength === void 0;
      }
      s(te, "isFull"), d.isFull = te;
    })(Qe || (t.TextDocumentContentChangeEvent = Qe = {}));
    var se;
    (function(d) {
      d.method = "textDocument/didChange", d.messageDirection = n.MessageDirection.clientToServer, d.type = new n.ProtocolNotificationType(d.method), d.capabilities = n.CM.create("textDocument.synchronization", "textDocumentSync");
    })(se || (t.DidChangeTextDocumentNotification = se = {}));
    var V;
    (function(d) {
      d.method = "textDocument/didClose", d.messageDirection = n.MessageDirection.clientToServer, d.type = new n.ProtocolNotificationType(d.method), d.capabilities = n.CM.create("textDocument.synchronization", "textDocumentSync.openClose");
    })(V || (t.DidCloseTextDocumentNotification = V = {}));
    var q;
    (function(d) {
      d.method = "textDocument/didSave", d.messageDirection = n.MessageDirection.clientToServer, d.type = new n.ProtocolNotificationType(d.method), d.capabilities = n.CM.create("textDocument.synchronization.didSave", "textDocumentSync.save");
    })(q || (t.DidSaveTextDocumentNotification = q = {}));
    var z;
    (function(d) {
      d.Manual = 1, d.AfterDelay = 2, d.FocusOut = 3;
    })(z || (t.TextDocumentSaveReason = z = {}));
    var oe;
    (function(d) {
      d.method = "textDocument/willSave", d.messageDirection = n.MessageDirection.clientToServer, d.type = new n.ProtocolNotificationType(d.method), d.capabilities = n.CM.create("textDocument.synchronization.willSave", "textDocumentSync.willSave");
    })(oe || (t.WillSaveTextDocumentNotification = oe = {}));
    var de;
    (function(d) {
      d.method = "textDocument/willSaveWaitUntil", d.messageDirection = n.MessageDirection.clientToServer, d.type = new n.ProtocolRequestType(d.method), d.capabilities = n.CM.create("textDocument.synchronization.willSaveWaitUntil", "textDocumentSync.willSaveWaitUntil");
    })(de || (t.WillSaveTextDocumentWaitUntilRequest = de = {}));
    var Me;
    (function(d) {
      d.method = "workspace/didChangeWatchedFiles", d.messageDirection = n.MessageDirection.clientToServer, d.type = new n.ProtocolNotificationType(d.method), d.capabilities = n.CM.create("workspace.didChangeWatchedFiles", void 0);
    })(Me || (t.DidChangeWatchedFilesNotification = Me = {}));
    var Ws;
    (function(d) {
      d.Created = 1, d.Changed = 2, d.Deleted = 3;
    })(Ws || (t.FileChangeType = Ws = {}));
    var Qr;
    (function(d) {
      function H(te) {
        const K = te;
        return o.objectLiteral(K) && (i.URI.is(K.baseUri) || i.WorkspaceFolder.is(K.baseUri)) && o.string(K.pattern);
      }
      s(H, "is"), d.is = H;
    })(Qr || (t.RelativePattern = Qr = {}));
    var gt;
    (function(d) {
      function H(te) {
        const K = te;
        return o.string(K) || Qr.is(K);
      }
      s(H, "is"), d.is = H;
    })(gt || (t.GlobPattern = gt = {}));
    var qs;
    (function(d) {
      d.Create = 1, d.Change = 2, d.Delete = 4;
    })(qs || (t.WatchKind = qs = {}));
    var en;
    (function(d) {
      d.method = "textDocument/publishDiagnostics", d.messageDirection = n.MessageDirection.serverToClient, d.type = new n.ProtocolNotificationType(d.method), d.capabilities = n.CM.create("textDocument.publishDiagnostics", void 0);
    })(en || (t.PublishDiagnosticsNotification = en = {}));
    var tn;
    (function(d) {
      d.Invoked = 1, d.TriggerCharacter = 2, d.TriggerForIncompleteCompletions = 3;
    })(tn || (t.CompletionTriggerKind = tn = {}));
    var wt;
    (function(d) {
      d.method = "textDocument/completion", d.messageDirection = n.MessageDirection.clientToServer, d.type = new n.ProtocolRequestType(d.method), d.capabilities = n.CM.create("textDocument.completion", "completionProvider");
    })(wt || (t.CompletionRequest = wt = {}));
    var rn;
    (function(d) {
      d.method = "completionItem/resolve", d.messageDirection = n.MessageDirection.clientToServer, d.type = new n.ProtocolRequestType(d.method), d.capabilities = n.CM.create("textDocument.completion.completionItem.resolveSupport", "completionProvider.resolveProvider");
    })(rn || (t.CompletionResolveRequest = rn = {}));
    var Hs;
    (function(d) {
      d.method = "textDocument/hover", d.messageDirection = n.MessageDirection.clientToServer, d.type = new n.ProtocolRequestType(d.method), d.capabilities = n.CM.create("textDocument.hover", "hoverProvider");
    })(Hs || (t.HoverRequest = Hs = {}));
    var Ys;
    (function(d) {
      d.Invoked = 1, d.TriggerCharacter = 2, d.ContentChange = 3;
    })(Ys || (t.SignatureHelpTriggerKind = Ys = {}));
    var nn;
    (function(d) {
      d.method = "textDocument/signatureHelp", d.messageDirection = n.MessageDirection.clientToServer, d.type = new n.ProtocolRequestType(d.method), d.capabilities = n.CM.create("textDocument.signatureHelp", "signatureHelpProvider");
    })(nn || (t.SignatureHelpRequest = nn = {}));
    var Xs;
    (function(d) {
      d.method = "textDocument/definition", d.messageDirection = n.MessageDirection.clientToServer, d.type = new n.ProtocolRequestType(d.method), d.capabilities = n.CM.create("textDocument.definition", "definitionProvider");
    })(Xs || (t.DefinitionRequest = Xs = {}));
    var Js;
    (function(d) {
      d.method = "textDocument/references", d.messageDirection = n.MessageDirection.clientToServer, d.type = new n.ProtocolRequestType(d.method), d.capabilities = n.CM.create("textDocument.references", "referencesProvider");
    })(Js || (t.ReferencesRequest = Js = {}));
    var Zs;
    (function(d) {
      d.method = "textDocument/documentHighlight", d.messageDirection = n.MessageDirection.clientToServer, d.type = new n.ProtocolRequestType(d.method), d.capabilities = n.CM.create("textDocument.documentHighlight", "documentHighlightProvider");
    })(Zs || (t.DocumentHighlightRequest = Zs = {}));
    var vr;
    (function(d) {
      d.method = "textDocument/documentSymbol", d.messageDirection = n.MessageDirection.clientToServer, d.type = new n.ProtocolRequestType(d.method), d.capabilities = n.CM.create("textDocument.documentSymbol", "documentSymbolProvider");
    })(vr || (t.DocumentSymbolRequest = vr = {}));
    var an;
    (function(d) {
      d.method = "textDocument/codeAction", d.messageDirection = n.MessageDirection.clientToServer, d.type = new n.ProtocolRequestType(d.method), d.capabilities = n.CM.create("textDocument.codeAction", "codeActionProvider");
    })(an || (t.CodeActionRequest = an = {}));
    var gl;
    (function(d) {
      d.method = "codeAction/resolve", d.messageDirection = n.MessageDirection.clientToServer, d.type = new n.ProtocolRequestType(d.method), d.capabilities = n.CM.create("textDocument.codeAction.resolveSupport", "codeActionProvider.resolveProvider");
    })(gl || (t.CodeActionResolveRequest = gl = {}));
    var Qs;
    (function(d) {
      d.method = "workspace/symbol", d.messageDirection = n.MessageDirection.clientToServer, d.type = new n.ProtocolRequestType(d.method), d.capabilities = n.CM.create("workspace.symbol", "workspaceSymbolProvider");
    })(Qs || (t.WorkspaceSymbolRequest = Qs = {}));
    var sn;
    (function(d) {
      d.method = "workspaceSymbol/resolve", d.messageDirection = n.MessageDirection.clientToServer, d.type = new n.ProtocolRequestType(d.method), d.capabilities = n.CM.create("workspace.symbol.resolveSupport", "workspaceSymbolProvider.resolveProvider");
    })(sn || (t.WorkspaceSymbolResolveRequest = sn = {}));
    var eo;
    (function(d) {
      d.method = "textDocument/codeLens", d.messageDirection = n.MessageDirection.clientToServer, d.type = new n.ProtocolRequestType(d.method), d.capabilities = n.CM.create("textDocument.codeLens", "codeLensProvider");
    })(eo || (t.CodeLensRequest = eo = {}));
    var to;
    (function(d) {
      d.method = "codeLens/resolve", d.messageDirection = n.MessageDirection.clientToServer, d.type = new n.ProtocolRequestType(d.method), d.capabilities = n.CM.create("textDocument.codeLens.resolveSupport", "codeLensProvider.resolveProvider");
    })(to || (t.CodeLensResolveRequest = to = {}));
    var vt;
    (function(d) {
      d.method = "workspace/codeLens/refresh", d.messageDirection = n.MessageDirection.serverToClient, d.type = new n.ProtocolRequestType0(d.method), d.capabilities = n.CM.create("workspace.codeLens", void 0);
    })(vt || (t.CodeLensRefreshRequest = vt = {}));
    var ro;
    (function(d) {
      d.method = "textDocument/documentLink", d.messageDirection = n.MessageDirection.clientToServer, d.type = new n.ProtocolRequestType(d.method), d.capabilities = n.CM.create("textDocument.documentLink", "documentLinkProvider");
    })(ro || (t.DocumentLinkRequest = ro = {}));
    var no;
    (function(d) {
      d.method = "documentLink/resolve", d.messageDirection = n.MessageDirection.clientToServer, d.type = new n.ProtocolRequestType(d.method), d.capabilities = n.CM.create("textDocument.documentLink", "documentLinkProvider.resolveProvider");
    })(no || (t.DocumentLinkResolveRequest = no = {}));
    var Tr;
    (function(d) {
      d.method = "textDocument/formatting", d.messageDirection = n.MessageDirection.clientToServer, d.type = new n.ProtocolRequestType(d.method), d.capabilities = n.CM.create("textDocument.formatting", "documentFormattingProvider");
    })(Tr || (t.DocumentFormattingRequest = Tr = {}));
    var ao;
    (function(d) {
      d.method = "textDocument/rangeFormatting", d.messageDirection = n.MessageDirection.clientToServer, d.type = new n.ProtocolRequestType(d.method), d.capabilities = n.CM.create("textDocument.rangeFormatting", "documentRangeFormattingProvider");
    })(ao || (t.DocumentRangeFormattingRequest = ao = {}));
    var $r;
    (function(d) {
      d.method = "textDocument/rangesFormatting", d.messageDirection = n.MessageDirection.clientToServer, d.type = new n.ProtocolRequestType(d.method), d.capabilities = n.CM.create("textDocument.rangeFormatting.rangesSupport", "documentRangeFormattingProvider.rangesSupport");
    })($r || (t.DocumentRangesFormattingRequest = $r = {}));
    var io;
    (function(d) {
      d.method = "textDocument/onTypeFormatting", d.messageDirection = n.MessageDirection.clientToServer, d.type = new n.ProtocolRequestType(d.method), d.capabilities = n.CM.create("textDocument.onTypeFormatting", "documentOnTypeFormattingProvider");
    })(io || (t.DocumentOnTypeFormattingRequest = io = {}));
    var Pt;
    (function(d) {
      d.Identifier = 1;
    })(Pt || (t.PrepareSupportDefaultBehavior = Pt = {}));
    var Ut;
    (function(d) {
      d.method = "textDocument/rename", d.messageDirection = n.MessageDirection.clientToServer, d.type = new n.ProtocolRequestType(d.method), d.capabilities = n.CM.create("textDocument.rename", "renameProvider");
    })(Ut || (t.RenameRequest = Ut = {}));
    var so;
    (function(d) {
      d.method = "textDocument/prepareRename", d.messageDirection = n.MessageDirection.clientToServer, d.type = new n.ProtocolRequestType(d.method), d.capabilities = n.CM.create("textDocument.rename.prepareSupport", "renameProvider.prepareProvider");
    })(so || (t.PrepareRenameRequest = so = {}));
    var oo;
    (function(d) {
      d.method = "workspace/executeCommand", d.messageDirection = n.MessageDirection.clientToServer, d.type = new n.ProtocolRequestType(d.method), d.capabilities = n.CM.create("workspace.executeCommand", "executeCommandProvider");
    })(oo || (t.ExecuteCommandRequest = oo = {}));
    var Bt;
    (function(d) {
      d.method = "workspace/applyEdit", d.messageDirection = n.MessageDirection.serverToClient, d.type = new n.ProtocolRequestType("workspace/applyEdit"), d.capabilities = n.CM.create("workspace.applyEdit", void 0);
    })(Bt || (t.ApplyWorkspaceEditRequest = Bt = {}));
  }
}), jC = re({
  "../../node_modules/.pnpm/vscode-languageserver-protocol@3.18.4/node_modules/vscode-languageserver-protocol/lib/common/connection.js"(t) {
    Object.defineProperty(t, "__esModule", { value: !0 }), t.createProtocolConnection = r;
    var e = ul();
    function r(a, n, i, o) {
      return e.ConnectionStrategy.is(o) && (o = { connectionStrategy: o }), (0, e.createMessageConnection)(a, n, i, o);
    }
    s(r, "createProtocolConnection");
  }
}), od = re({
  "../../node_modules/.pnpm/vscode-languageserver-protocol@3.18.4/node_modules/vscode-languageserver-protocol/lib/common/api.js"(t) {
    var e = t && t.__createBinding || (Object.create ? (function(i, o, u, l) {
      l === void 0 && (l = u);
      var c = Object.getOwnPropertyDescriptor(o, u);
      (!c || ("get" in c ? !o.__esModule : c.writable || c.configurable)) && (c = { enumerable: !0, get: /* @__PURE__ */ s(function() {
        return o[u];
      }, "get") }), Object.defineProperty(i, l, c);
    }) : (function(i, o, u, l) {
      l === void 0 && (l = u), i[l] = o[u];
    })), r = t && t.__exportStar || function(i, o) {
      for (var u in i) u !== "default" && !Object.prototype.hasOwnProperty.call(o, u) && e(o, i, u);
    };
    Object.defineProperty(t, "__esModule", { value: !0 }), t.LSPErrorCodes = t.createProtocolConnection = void 0, r(ul(), t), r((Gu(), ad(xu)), t), r(Ae(), t), r(FC(), t);
    var a = jC();
    Object.defineProperty(t, "createProtocolConnection", { enumerable: !0, get: /* @__PURE__ */ s(function() {
      return a.createProtocolConnection;
    }, "get") });
    var n;
    (function(i) {
      i.lspReservedErrorRangeStart = -32899, i.RequestFailed = -32803, i.ServerCancelled = -32802, i.ContentModified = -32801, i.RequestCancelled = -32800, i.lspReservedErrorRangeEnd = -32800;
    })(n || (t.LSPErrorCodes = n = {}));
  }
});
function je(t) {
  return typeof t == "object" && t !== null && typeof t.$type == "string";
}
s(je, "isAstNode");
function $t(t) {
  return typeof t == "object" && t !== null && typeof t.$refText == "string" && "ref" in t;
}
s($t, "isReference");
function er(t) {
  return typeof t == "object" && t !== null && typeof t.$refText == "string" && "items" in t;
}
s(er, "isMultiReference");
function ky(t) {
  return typeof t == "object" && t !== null && typeof t.name == "string" && typeof t.type == "string" && typeof t.path == "string";
}
s(ky, "isAstNodeDescription");
function xn(t) {
  return typeof t == "object" && t !== null && typeof t.info == "object" && typeof t.message == "string";
}
s(xn, "isLinkingError");
var Un, Ny = (Un = class {
  constructor() {
    this.subtypes = {}, this.allSubtypes = {};
  }
  getAllTypes() {
    return Object.keys(this.types);
  }
  getReferenceType(e) {
    var n;
    const r = this.types[e.container.$type];
    if (!r)
      throw new Error(`Type ${e.container.$type || "undefined"} not found.`);
    const a = (n = r.properties[e.property]) == null ? void 0 : n.referenceType;
    if (!a)
      throw new Error(`Property ${e.property || "undefined"} of type ${e.container.$type} is not a reference.`);
    return a;
  }
  getTypeMetaData(e) {
    const r = this.types[e];
    return r || {
      name: e,
      properties: {},
      superTypes: []
    };
  }
  isInstance(e, r) {
    return je(e) && this.isSubtype(e.$type, r);
  }
  isSubtype(e, r) {
    if (e === r)
      return !0;
    let a = this.subtypes[e];
    a || (a = this.subtypes[e] = {});
    const n = a[r];
    if (n !== void 0)
      return n;
    {
      const i = this.types[e], o = i ? i.superTypes.some((u) => this.isSubtype(u, r)) : !1;
      return a[r] = o, o;
    }
  }
  getAllSubTypes(e) {
    const r = this.allSubtypes[e];
    if (r)
      return r;
    {
      const a = this.getAllTypes(), n = [];
      for (const i of a)
        this.isSubtype(i, e) && n.push(i);
      return this.allSubtypes[e] = n, n;
    }
  }
  /**
   * Check whether a given AST node is missing any non-optional properties.
   * Used to guard against incomplete nodes that deviate from their declared type,
   * particularly when error recovery is in effect.
   */
  isComplete(e) {
    const r = this.getTypeMetaData(e.$type);
    for (const a of Object.keys(r.properties)) {
      const n = r.properties[a];
      if (n.optional)
        continue;
      const i = e[n.name];
      if (i == null)
        return !1;
    }
    return !0;
  }
}, s(Un, "AbstractAstReflection"), Un);
function ws(t) {
  return typeof t == "object" && t !== null && Array.isArray(t.content);
}
s(ws, "isCompositeCstNode");
function ld(t) {
  return typeof t == "object" && t !== null && typeof t.tokenType == "object";
}
s(ld, "isLeafCstNode");
function ud(t) {
  return ws(t) && typeof t.fullText == "string";
}
s(ud, "isRootCstNode");
var st, cr = (st = class {
  constructor(e, r) {
    this.startFn = e, this.nextFn = r;
  }
  iterator() {
    const e = {
      state: this.startFn(),
      next: /* @__PURE__ */ s(() => this.nextFn(e.state), "next"),
      [Symbol.iterator]: () => e
    };
    return e;
  }
  [Symbol.iterator]() {
    return this.iterator();
  }
  isEmpty() {
    return !!this.iterator().next().done;
  }
  count() {
    const e = this.iterator();
    let r = 0, a = e.next();
    for (; !a.done; )
      r++, a = e.next();
    return r;
  }
  toArray() {
    const e = [], r = this.iterator();
    let a;
    do
      a = r.next(), a.value !== void 0 && e.push(a.value);
    while (!a.done);
    return e;
  }
  toSet() {
    return new Set(this);
  }
  toMap(e, r) {
    const a = this.map((n) => [
      e ? e(n) : n,
      r ? r(n) : n
    ]);
    return new Map(a);
  }
  toString() {
    return this.join();
  }
  concat(e) {
    return new st(() => ({ first: this.startFn(), firstDone: !1, iterator: e[Symbol.iterator]() }), (r) => {
      let a;
      if (!r.firstDone) {
        do
          if (a = this.nextFn(r.first), !a.done)
            return a;
        while (!a.done);
        r.firstDone = !0;
      }
      do
        if (a = r.iterator.next(), !a.done)
          return a;
      while (!a.done);
      return dt;
    });
  }
  join(e = ",") {
    const r = this.iterator();
    let a = "", n, i = !1;
    do
      n = r.next(), n.done || (i && (a += e), a += Oy(n.value)), i = !0;
    while (!n.done);
    return a;
  }
  indexOf(e, r = 0) {
    const a = this.iterator();
    let n = 0, i = a.next();
    for (; !i.done; ) {
      if (n >= r && i.value === e)
        return n;
      i = a.next(), n++;
    }
    return -1;
  }
  every(e) {
    const r = this.iterator();
    let a = r.next();
    for (; !a.done; ) {
      if (!e(a.value))
        return !1;
      a = r.next();
    }
    return !0;
  }
  some(e) {
    const r = this.iterator();
    let a = r.next();
    for (; !a.done; ) {
      if (e(a.value))
        return !0;
      a = r.next();
    }
    return !1;
  }
  forEach(e) {
    const r = this.iterator();
    let a = 0, n = r.next();
    for (; !n.done; )
      e(n.value, a), n = r.next(), a++;
  }
  map(e) {
    return new st(this.startFn, (r) => {
      const { done: a, value: n } = this.nextFn(r);
      return a ? dt : { done: !1, value: e(n) };
    });
  }
  filter(e) {
    return new st(this.startFn, (r) => {
      let a;
      do
        if (a = this.nextFn(r), !a.done && e(a.value))
          return a;
      while (!a.done);
      return dt;
    });
  }
  nonNullable() {
    return this.filter((e) => e != null);
  }
  reduce(e, r) {
    const a = this.iterator();
    let n = r, i = a.next();
    for (; !i.done; )
      n === void 0 ? n = i.value : n = e(n, i.value), i = a.next();
    return n;
  }
  reduceRight(e, r) {
    return this.recursiveReduce(this.iterator(), e, r);
  }
  recursiveReduce(e, r, a) {
    const n = e.next();
    if (n.done)
      return a;
    const i = this.recursiveReduce(e, r, a);
    return i === void 0 ? n.value : r(i, n.value);
  }
  find(e) {
    const r = this.iterator();
    let a = r.next();
    for (; !a.done; ) {
      if (e(a.value))
        return a.value;
      a = r.next();
    }
  }
  findIndex(e) {
    const r = this.iterator();
    let a = 0, n = r.next();
    for (; !n.done; ) {
      if (e(n.value))
        return a;
      n = r.next(), a++;
    }
    return -1;
  }
  includes(e) {
    const r = this.iterator();
    let a = r.next();
    for (; !a.done; ) {
      if (a.value === e)
        return !0;
      a = r.next();
    }
    return !1;
  }
  flatMap(e) {
    return new st(() => ({ this: this.startFn() }), (r) => {
      do {
        if (r.iterator) {
          const i = r.iterator.next();
          if (i.done)
            r.iterator = void 0;
          else
            return i;
        }
        const { done: a, value: n } = this.nextFn(r.this);
        if (!a) {
          const i = e(n);
          if (Wo(i))
            r.iterator = i[Symbol.iterator]();
          else
            return { done: !1, value: i };
        }
      } while (r.iterator);
      return dt;
    });
  }
  flat(e) {
    if (e === void 0 && (e = 1), e <= 0)
      return this;
    const r = e > 1 ? this.flat(e - 1) : this;
    return new st(() => ({ this: r.startFn() }), (a) => {
      do {
        if (a.iterator) {
          const o = a.iterator.next();
          if (o.done)
            a.iterator = void 0;
          else
            return o;
        }
        const { done: n, value: i } = r.nextFn(a.this);
        if (!n)
          if (Wo(i))
            a.iterator = i[Symbol.iterator]();
          else
            return { done: !1, value: i };
      } while (a.iterator);
      return dt;
    });
  }
  head() {
    const r = this.iterator().next();
    if (!r.done)
      return r.value;
  }
  tail(e = 1) {
    return new st(() => {
      const r = this.startFn();
      for (let a = 0; a < e; a++)
        if (this.nextFn(r).done)
          return r;
      return r;
    }, this.nextFn);
  }
  limit(e) {
    return new st(() => ({ size: 0, state: this.startFn() }), (r) => (r.size++, r.size > e ? dt : this.nextFn(r.state)));
  }
  distinct(e) {
    return new st(() => ({ set: /* @__PURE__ */ new Set(), internalState: this.startFn() }), (r) => {
      let a;
      do
        if (a = this.nextFn(r.internalState), !a.done) {
          const n = e ? e(a.value) : a.value;
          if (!r.set.has(n))
            return r.set.add(n), a;
        }
      while (!a.done);
      return dt;
    });
  }
  exclude(e, r) {
    const a = /* @__PURE__ */ new Set();
    for (const n of e) {
      const i = r ? r(n) : n;
      a.add(i);
    }
    return this.filter((n) => {
      const i = r ? r(n) : n;
      return !a.has(i);
    });
  }
}, s(st, "StreamImpl"), st);
function Oy(t) {
  return typeof t == "string" ? t : typeof t > "u" ? "undefined" : typeof t.toString == "function" ? t.toString() : Object.prototype.toString.call(t);
}
s(Oy, "toString");
function Wo(t) {
  return !!t && typeof t[Symbol.iterator] == "function";
}
s(Wo, "isIterable");
var My = new cr(() => {
}, () => dt), dt = Object.freeze({ done: !0, value: void 0 });
function Re(...t) {
  if (t.length === 1) {
    const e = t[0];
    if (e instanceof cr)
      return e;
    if (Wo(e))
      return new cr(() => e[Symbol.iterator](), (r) => r.next());
    if (typeof e.length == "number")
      return new cr(() => ({ index: 0 }), (r) => r.index < e.length ? { done: !1, value: e[r.index++] } : dt);
  }
  return t.length > 1 ? new cr(() => ({ collIndex: 0, arrIndex: 0 }), (e) => {
    do {
      if (e.iterator) {
        const r = e.iterator.next();
        if (!r.done)
          return r;
        e.iterator = void 0;
      }
      if (e.array) {
        if (e.arrIndex < e.array.length)
          return { done: !1, value: e.array[e.arrIndex++] };
        e.array = void 0, e.arrIndex = 0;
      }
      if (e.collIndex < t.length) {
        const r = t[e.collIndex++];
        Wo(r) ? e.iterator = r[Symbol.iterator]() : r && typeof r.length == "number" && (e.array = r);
      }
    } while (e.iterator || e.array || e.collIndex < t.length);
    return dt;
  }) : My;
}
s(Re, "stream");
var Bn, gu = (Bn = class extends cr {
  constructor(e, r, a) {
    super(() => ({
      iterators: a != null && a.includeRoot ? [[e][Symbol.iterator]()] : [r(e)[Symbol.iterator]()],
      pruned: !1
    }), (n) => {
      for (n.pruned && (n.iterators.pop(), n.pruned = !1); n.iterators.length > 0; ) {
        const o = n.iterators[n.iterators.length - 1].next();
        if (o.done)
          n.iterators.pop();
        else
          return n.iterators.push(r(o.value)[Symbol.iterator]()), o;
      }
      return dt;
    });
  }
  iterator() {
    const e = {
      state: this.startFn(),
      next: /* @__PURE__ */ s(() => this.nextFn(e.state), "next"),
      prune: /* @__PURE__ */ s(() => {
        e.state.pruned = !0;
      }, "prune"),
      [Symbol.iterator]: () => e
    };
    return e;
  }
}, s(Bn, "TreeStreamImpl"), Bn), Yf;
(function(t) {
  function e(i) {
    return i.reduce((o, u) => o + u, 0);
  }
  s(e, "sum"), t.sum = e;
  function r(i) {
    return i.reduce((o, u) => o * u, 0);
  }
  s(r, "product"), t.product = r;
  function a(i) {
    return i.reduce((o, u) => Math.min(o, u));
  }
  s(a, "min"), t.min = a;
  function n(i) {
    return i.reduce((o, u) => Math.max(o, u));
  }
  s(n, "max"), t.max = n;
})(Yf || (Yf = {}));
function vu(t, e = {}) {
  for (const [r, a] of Object.entries(t))
    r.startsWith("$") || (Array.isArray(a) ? a.forEach((n, i) => {
      je(n) && (n.$container = t, n.$containerProperty = r, n.$containerIndex = i, e.deep && vu(n, e));
    }) : je(a) && (a.$container = t, a.$containerProperty = r, e.deep && vu(a, e)));
}
s(vu, "linkContentToContainer");
function cl(t, e) {
  let r = t;
  for (; r; ) {
    if (e(r))
      return r;
    r = r.$container;
  }
}
s(cl, "getContainerOfType");
function Mt(t) {
  const r = zo(t).$document;
  if (!r)
    throw new Error("AST node has no document.");
  return r;
}
s(Mt, "getDocument");
function zo(t) {
  for (; t.$container; )
    t = t.$container;
  return t;
}
s(zo, "findRootNode");
function Xf(t) {
  return $t(t) ? t.ref ? [t.ref] : [] : er(t) ? t.items.map((e) => e.ref) : [];
}
s(Xf, "getReferenceNodes");
function Fu(t, e) {
  if (!t)
    throw new Error("Node must be an AstNode.");
  const r = e == null ? void 0 : e.range;
  return new cr(() => ({
    keys: Object.keys(t),
    keyIndex: 0,
    arrayIndex: 0
  }), (a) => {
    for (; a.keyIndex < a.keys.length; ) {
      const n = a.keys[a.keyIndex];
      if (!n.startsWith("$")) {
        const i = t[n];
        if (je(i)) {
          if (a.keyIndex++, Tu(i, r))
            return { done: !1, value: i };
        } else if (Array.isArray(i)) {
          for (; a.arrayIndex < i.length; ) {
            const o = a.arrayIndex++, u = i[o];
            if (je(u) && Tu(u, r))
              return { done: !1, value: u };
          }
          a.arrayIndex = 0;
        }
      }
      a.keyIndex++;
    }
    return dt;
  });
}
s(Fu, "streamContents");
function Os(t, e) {
  if (!t)
    throw new Error("Root node must be an AstNode.");
  return new gu(t, (r) => Fu(r, e));
}
s(Os, "streamAllContents");
function Lt(t, e) {
  if (t) {
    if (e != null && e.range && !Tu(t, e.range))
      return new gu(t, () => []);
  } else throw new Error("Root node must be an AstNode.");
  return new gu(t, (r) => Fu(r, e), { includeRoot: !0 });
}
s(Lt, "streamAst");
function Tu(t, e) {
  var a;
  if (!e)
    return !0;
  const r = (a = t.$cstNode) == null ? void 0 : a.range;
  return r ? ag(r, e) : !1;
}
s(Tu, "isAstNodeInRange");
function qo(t) {
  return new cr(() => ({
    keys: Object.keys(t),
    keyIndex: 0,
    arrayIndex: 0
  }), (e) => {
    for (; e.keyIndex < e.keys.length; ) {
      const r = e.keys[e.keyIndex];
      if (!r.startsWith("$")) {
        const a = t[r];
        if ($t(a) || er(a))
          return e.keyIndex++, { done: !1, value: { reference: a, container: t, property: r } };
        if (Array.isArray(a)) {
          for (; e.arrayIndex < a.length; ) {
            const n = e.arrayIndex++, i = a[n];
            if ($t(i) || er(i))
              return { done: !1, value: { reference: i, container: t, property: r, index: n } };
          }
          e.arrayIndex = 0;
        }
      }
      e.keyIndex++;
    }
    return dt;
  });
}
s(qo, "streamReferences");
function Ly(t, e) {
  const r = t.getTypeMetaData(e.$type), a = e;
  for (const n of Object.values(r.properties))
    n.defaultValue !== void 0 && a[n.name] === void 0 && (a[n.name] = cd(n.defaultValue));
}
s(Ly, "assignMandatoryProperties");
function cd(t) {
  return Array.isArray(t) ? [...t.map(cd)] : t;
}
s(cd, "copyDefaultValue");
var pt = {
  $type: "AbstractElement",
  cardinality: "cardinality"
};
function Dy(t) {
  return fe.isInstance(t, pt.$type);
}
s(Dy, "isAbstractElement");
var Hl = {
  $type: "AbstractParserRule"
};
function Ms(t) {
  return fe.isInstance(t, Hl.$type);
}
s(Ms, "isAbstractParserRule");
var vl = {
  $type: "AbstractRule"
}, Et = {
  $type: "AbstractType"
}, Pr = {
  $type: "Action",
  cardinality: "cardinality",
  feature: "feature",
  inferredType: "inferredType",
  operator: "operator",
  type: "type"
};
function fl(t) {
  return fe.isInstance(t, Pr.$type);
}
s(fl, "isAction");
var Yl = {
  $type: "Alternatives",
  cardinality: "cardinality",
  elements: "elements"
};
function fd(t) {
  return fe.isInstance(t, Yl.$type);
}
s(fd, "isAlternatives");
var $m = {
  $type: "ArrayLiteral",
  elements: "elements"
}, Rm = {
  $type: "ArrayType",
  elementType: "elementType"
}, Ir = {
  $type: "Assignment",
  cardinality: "cardinality",
  feature: "feature",
  operator: "operator",
  predicate: "predicate",
  terminal: "terminal"
};
function pr(t) {
  return fe.isInstance(t, Ir.$type);
}
s(pr, "isAssignment");
var Jf = {
  $type: "BooleanLiteral",
  true: "true"
};
function xy(t) {
  return fe.isInstance(t, Jf.$type);
}
s(xy, "isBooleanLiteral");
var kr = {
  $type: "CharacterRange",
  cardinality: "cardinality",
  left: "left",
  lookahead: "lookahead",
  parenthesized: "parenthesized",
  right: "right"
};
function Gy(t) {
  return fe.isInstance(t, kr.$type);
}
s(Gy, "isCharacterRange");
var on = {
  $type: "Condition"
}, Xl = {
  $type: "Conjunction",
  left: "left",
  right: "right"
};
function Fy(t) {
  return fe.isInstance(t, Xl.$type);
}
s(Fy, "isConjunction");
var Nr = {
  $type: "CrossReference",
  cardinality: "cardinality",
  deprecatedSyntax: "deprecatedSyntax",
  isMulti: "isMulti",
  terminal: "terminal",
  type: "type"
};
function pl(t) {
  return fe.isInstance(t, Nr.$type);
}
s(pl, "isCrossReference");
var Jl = {
  $type: "Disjunction",
  left: "left",
  right: "right"
};
function jy(t) {
  return fe.isInstance(t, Jl.$type);
}
s(jy, "isDisjunction");
var Zf = {
  $type: "EndOfFile",
  cardinality: "cardinality"
};
function zy(t) {
  return fe.isInstance(t, Zf.$type);
}
s(zy, "isEndOfFile");
var Ar = {
  $type: "Grammar",
  imports: "imports",
  interfaces: "interfaces",
  isDeclared: "isDeclared",
  name: "name",
  rules: "rules",
  types: "types"
}, Am = {
  $type: "GrammarImport",
  path: "path"
}, vn = {
  $type: "Group",
  cardinality: "cardinality",
  elements: "elements",
  guardCondition: "guardCondition",
  predicate: "predicate"
};
function ju(t) {
  return fe.isInstance(t, vn.$type);
}
s(ju, "isGroup");
var Qf = {
  $type: "InferredType",
  name: "name"
};
function pd(t) {
  return fe.isInstance(t, Qf.$type);
}
s(pd, "isInferredType");
var Yt = {
  $type: "InfixRule",
  call: "call",
  dataType: "dataType",
  inferredType: "inferredType",
  name: "name",
  operators: "operators",
  parameters: "parameters",
  returnType: "returnType"
};
function Ho(t) {
  return fe.isInstance(t, Yt.$type);
}
s(Ho, "isInfixRule");
var yc = {
  $type: "InfixRuleOperatorList",
  associativity: "associativity",
  operators: "operators"
}, Em = {
  $type: "InfixRuleOperators",
  precedences: "precedences"
}, ko = {
  $type: "Interface",
  attributes: "attributes",
  name: "name",
  superTypes: "superTypes"
};
function Uy(t) {
  return fe.isInstance(t, ko.$type);
}
s(Uy, "isInterface");
var No = {
  $type: "Keyword",
  cardinality: "cardinality",
  predicate: "predicate",
  value: "value"
};
function dr(t) {
  return fe.isInstance(t, No.$type);
}
s(dr, "isKeyword");
var Tl = {
  $type: "NamedArgument",
  calledByName: "calledByName",
  parameter: "parameter",
  value: "value"
}, Tn = {
  $type: "NegatedToken",
  cardinality: "cardinality",
  lookahead: "lookahead",
  parenthesized: "parenthesized",
  terminal: "terminal"
};
function By(t) {
  return fe.isInstance(t, Tn.$type);
}
s(By, "isNegatedToken");
var ep = {
  $type: "Negation",
  value: "value"
};
function Vy(t) {
  return fe.isInstance(t, ep.$type);
}
s(Vy, "isNegation");
var Cm = {
  $type: "NumberLiteral",
  value: "value"
}, $l = {
  $type: "Parameter",
  name: "name"
}, tp = {
  $type: "ParameterReference",
  parameter: "parameter"
};
function Ky(t) {
  return fe.isInstance(t, tp.$type);
}
s(Ky, "isParameterReference");
var Nt = {
  $type: "ParserRule",
  dataType: "dataType",
  definition: "definition",
  entry: "entry",
  fragment: "fragment",
  inferredType: "inferredType",
  name: "name",
  parameters: "parameters",
  returnType: "returnType"
};
function Gt(t) {
  return fe.isInstance(t, Nt.$type);
}
s(Gt, "isParserRule");
var gc = {
  $type: "ReferenceType",
  isMulti: "isMulti",
  referenceType: "referenceType"
}, $n = {
  $type: "RegexToken",
  cardinality: "cardinality",
  lookahead: "lookahead",
  parenthesized: "parenthesized",
  regex: "regex"
};
function Wy(t) {
  return fe.isInstance(t, $n.$type);
}
s(Wy, "isRegexToken");
var rp = {
  $type: "ReturnType",
  name: "name"
};
function qy(t) {
  return fe.isInstance(t, rp.$type);
}
s(qy, "isReturnType");
var Rn = {
  $type: "RuleCall",
  arguments: "arguments",
  cardinality: "cardinality",
  predicate: "predicate",
  rule: "rule"
};
function mr(t) {
  return fe.isInstance(t, Rn.$type);
}
s(mr, "isRuleCall");
var Oo = {
  $type: "SimpleType",
  primitiveType: "primitiveType",
  stringType: "stringType",
  typeRef: "typeRef"
};
function Hy(t) {
  return fe.isInstance(t, Oo.$type);
}
s(Hy, "isSimpleType");
var bm = {
  $type: "StringLiteral",
  value: "value"
}, An = {
  $type: "TerminalAlternatives",
  cardinality: "cardinality",
  elements: "elements",
  lookahead: "lookahead",
  parenthesized: "parenthesized"
};
function Yy(t) {
  return fe.isInstance(t, An.$type);
}
s(Yy, "isTerminalAlternatives");
var Tt = {
  $type: "TerminalElement",
  cardinality: "cardinality",
  lookahead: "lookahead",
  parenthesized: "parenthesized"
}, En = {
  $type: "TerminalGroup",
  cardinality: "cardinality",
  elements: "elements",
  lookahead: "lookahead",
  parenthesized: "parenthesized"
};
function Xy(t) {
  return fe.isInstance(t, En.$type);
}
s(Xy, "isTerminalGroup");
var ur = {
  $type: "TerminalRule",
  definition: "definition",
  fragment: "fragment",
  hidden: "hidden",
  name: "name",
  type: "type"
};
function Ft(t) {
  return fe.isInstance(t, ur.$type);
}
s(Ft, "isTerminalRule");
var Cn = {
  $type: "TerminalRuleCall",
  cardinality: "cardinality",
  lookahead: "lookahead",
  parenthesized: "parenthesized",
  rule: "rule"
};
function dd(t) {
  return fe.isInstance(t, Cn.$type);
}
s(dd, "isTerminalRuleCall");
var Zl = {
  $type: "Type",
  name: "name",
  type: "type"
};
function Jy(t) {
  return fe.isInstance(t, Zl.$type);
}
s(Jy, "isType");
var co = {
  $type: "TypeAttribute",
  defaultValue: "defaultValue",
  isOptional: "isOptional",
  name: "name",
  type: "type"
}, fo = {
  $type: "TypeDefinition"
}, _m = {
  $type: "UnionType",
  types: "types"
}, Ql = {
  $type: "UnorderedGroup",
  cardinality: "cardinality",
  elements: "elements"
};
function md(t) {
  return fe.isInstance(t, Ql.$type);
}
s(md, "isUnorderedGroup");
var bn = {
  $type: "UntilToken",
  cardinality: "cardinality",
  lookahead: "lookahead",
  parenthesized: "parenthesized",
  terminal: "terminal"
};
function Zy(t) {
  return fe.isInstance(t, bn.$type);
}
s(Zy, "isUntilToken");
var po = {
  $type: "ValueLiteral"
}, Mo = {
  $type: "Wildcard",
  cardinality: "cardinality",
  lookahead: "lookahead",
  parenthesized: "parenthesized"
};
function Qy(t) {
  return fe.isInstance(t, Mo.$type);
}
s(Qy, "isWildcard");
var Vn, eg = (Vn = class extends Ny {
  constructor() {
    super(...arguments), this.types = {
      AbstractElement: {
        name: pt.$type,
        properties: {
          cardinality: {
            name: pt.cardinality,
            optional: !0
          }
        },
        superTypes: []
      },
      AbstractParserRule: {
        name: Hl.$type,
        properties: {},
        superTypes: [vl.$type, Et.$type]
      },
      AbstractRule: {
        name: vl.$type,
        properties: {},
        superTypes: []
      },
      AbstractType: {
        name: Et.$type,
        properties: {},
        superTypes: []
      },
      Action: {
        name: Pr.$type,
        properties: {
          cardinality: {
            name: Pr.cardinality,
            optional: !0
          },
          feature: {
            name: Pr.feature,
            optional: !0
          },
          inferredType: {
            name: Pr.inferredType,
            optional: !0
          },
          operator: {
            name: Pr.operator,
            optional: !0
          },
          type: {
            name: Pr.type,
            referenceType: Et.$type,
            optional: !0
          }
        },
        superTypes: [pt.$type]
      },
      Alternatives: {
        name: Yl.$type,
        properties: {
          cardinality: {
            name: Yl.cardinality,
            optional: !0
          },
          elements: {
            name: Yl.elements,
            defaultValue: []
          }
        },
        superTypes: [pt.$type]
      },
      ArrayLiteral: {
        name: $m.$type,
        properties: {
          elements: {
            name: $m.elements,
            defaultValue: []
          }
        },
        superTypes: [po.$type]
      },
      ArrayType: {
        name: Rm.$type,
        properties: {
          elementType: {
            name: Rm.elementType
          }
        },
        superTypes: [fo.$type]
      },
      Assignment: {
        name: Ir.$type,
        properties: {
          cardinality: {
            name: Ir.cardinality,
            optional: !0
          },
          feature: {
            name: Ir.feature
          },
          operator: {
            name: Ir.operator
          },
          predicate: {
            name: Ir.predicate,
            optional: !0
          },
          terminal: {
            name: Ir.terminal
          }
        },
        superTypes: [pt.$type]
      },
      BooleanLiteral: {
        name: Jf.$type,
        properties: {
          true: {
            name: Jf.true,
            defaultValue: !1
          }
        },
        superTypes: [on.$type, po.$type]
      },
      CharacterRange: {
        name: kr.$type,
        properties: {
          cardinality: {
            name: kr.cardinality,
            optional: !0
          },
          left: {
            name: kr.left
          },
          lookahead: {
            name: kr.lookahead,
            optional: !0
          },
          parenthesized: {
            name: kr.parenthesized,
            defaultValue: !1,
            optional: !0
          },
          right: {
            name: kr.right,
            optional: !0
          }
        },
        superTypes: [Tt.$type]
      },
      Condition: {
        name: on.$type,
        properties: {},
        superTypes: []
      },
      Conjunction: {
        name: Xl.$type,
        properties: {
          left: {
            name: Xl.left
          },
          right: {
            name: Xl.right
          }
        },
        superTypes: [on.$type]
      },
      CrossReference: {
        name: Nr.$type,
        properties: {
          cardinality: {
            name: Nr.cardinality,
            optional: !0
          },
          deprecatedSyntax: {
            name: Nr.deprecatedSyntax,
            defaultValue: !1
          },
          isMulti: {
            name: Nr.isMulti,
            defaultValue: !1
          },
          terminal: {
            name: Nr.terminal,
            optional: !0
          },
          type: {
            name: Nr.type,
            referenceType: Et.$type
          }
        },
        superTypes: [pt.$type]
      },
      Disjunction: {
        name: Jl.$type,
        properties: {
          left: {
            name: Jl.left
          },
          right: {
            name: Jl.right
          }
        },
        superTypes: [on.$type]
      },
      EndOfFile: {
        name: Zf.$type,
        properties: {
          cardinality: {
            name: Zf.cardinality,
            optional: !0
          }
        },
        superTypes: [pt.$type]
      },
      Grammar: {
        name: Ar.$type,
        properties: {
          imports: {
            name: Ar.imports,
            defaultValue: []
          },
          interfaces: {
            name: Ar.interfaces,
            defaultValue: []
          },
          isDeclared: {
            name: Ar.isDeclared,
            defaultValue: !1
          },
          name: {
            name: Ar.name,
            optional: !0
          },
          rules: {
            name: Ar.rules,
            defaultValue: []
          },
          types: {
            name: Ar.types,
            defaultValue: []
          }
        },
        superTypes: []
      },
      GrammarImport: {
        name: Am.$type,
        properties: {
          path: {
            name: Am.path
          }
        },
        superTypes: []
      },
      Group: {
        name: vn.$type,
        properties: {
          cardinality: {
            name: vn.cardinality,
            optional: !0
          },
          elements: {
            name: vn.elements,
            defaultValue: []
          },
          guardCondition: {
            name: vn.guardCondition,
            optional: !0
          },
          predicate: {
            name: vn.predicate,
            optional: !0
          }
        },
        superTypes: [pt.$type]
      },
      InferredType: {
        name: Qf.$type,
        properties: {
          name: {
            name: Qf.name
          }
        },
        superTypes: [Et.$type]
      },
      InfixRule: {
        name: Yt.$type,
        properties: {
          call: {
            name: Yt.call
          },
          dataType: {
            name: Yt.dataType,
            optional: !0
          },
          inferredType: {
            name: Yt.inferredType,
            optional: !0
          },
          name: {
            name: Yt.name
          },
          operators: {
            name: Yt.operators
          },
          parameters: {
            name: Yt.parameters,
            defaultValue: []
          },
          returnType: {
            name: Yt.returnType,
            referenceType: Et.$type,
            optional: !0
          }
        },
        superTypes: [Hl.$type]
      },
      InfixRuleOperatorList: {
        name: yc.$type,
        properties: {
          associativity: {
            name: yc.associativity,
            optional: !0
          },
          operators: {
            name: yc.operators,
            defaultValue: []
          }
        },
        superTypes: []
      },
      InfixRuleOperators: {
        name: Em.$type,
        properties: {
          precedences: {
            name: Em.precedences,
            defaultValue: []
          }
        },
        superTypes: []
      },
      Interface: {
        name: ko.$type,
        properties: {
          attributes: {
            name: ko.attributes,
            defaultValue: []
          },
          name: {
            name: ko.name
          },
          superTypes: {
            name: ko.superTypes,
            defaultValue: [],
            referenceType: Et.$type
          }
        },
        superTypes: [Et.$type]
      },
      Keyword: {
        name: No.$type,
        properties: {
          cardinality: {
            name: No.cardinality,
            optional: !0
          },
          predicate: {
            name: No.predicate,
            optional: !0
          },
          value: {
            name: No.value
          }
        },
        superTypes: [pt.$type]
      },
      NamedArgument: {
        name: Tl.$type,
        properties: {
          calledByName: {
            name: Tl.calledByName,
            defaultValue: !1
          },
          parameter: {
            name: Tl.parameter,
            referenceType: $l.$type,
            optional: !0
          },
          value: {
            name: Tl.value
          }
        },
        superTypes: []
      },
      NegatedToken: {
        name: Tn.$type,
        properties: {
          cardinality: {
            name: Tn.cardinality,
            optional: !0
          },
          lookahead: {
            name: Tn.lookahead,
            optional: !0
          },
          parenthesized: {
            name: Tn.parenthesized,
            defaultValue: !1,
            optional: !0
          },
          terminal: {
            name: Tn.terminal
          }
        },
        superTypes: [Tt.$type]
      },
      Negation: {
        name: ep.$type,
        properties: {
          value: {
            name: ep.value
          }
        },
        superTypes: [on.$type]
      },
      NumberLiteral: {
        name: Cm.$type,
        properties: {
          value: {
            name: Cm.value
          }
        },
        superTypes: [po.$type]
      },
      Parameter: {
        name: $l.$type,
        properties: {
          name: {
            name: $l.name
          }
        },
        superTypes: []
      },
      ParameterReference: {
        name: tp.$type,
        properties: {
          parameter: {
            name: tp.parameter,
            referenceType: $l.$type
          }
        },
        superTypes: [on.$type]
      },
      ParserRule: {
        name: Nt.$type,
        properties: {
          dataType: {
            name: Nt.dataType,
            optional: !0
          },
          definition: {
            name: Nt.definition
          },
          entry: {
            name: Nt.entry,
            defaultValue: !1
          },
          fragment: {
            name: Nt.fragment,
            defaultValue: !1
          },
          inferredType: {
            name: Nt.inferredType,
            optional: !0
          },
          name: {
            name: Nt.name
          },
          parameters: {
            name: Nt.parameters,
            defaultValue: []
          },
          returnType: {
            name: Nt.returnType,
            referenceType: Et.$type,
            optional: !0
          }
        },
        superTypes: [Hl.$type]
      },
      ReferenceType: {
        name: gc.$type,
        properties: {
          isMulti: {
            name: gc.isMulti,
            defaultValue: !1
          },
          referenceType: {
            name: gc.referenceType
          }
        },
        superTypes: [fo.$type]
      },
      RegexToken: {
        name: $n.$type,
        properties: {
          cardinality: {
            name: $n.cardinality,
            optional: !0
          },
          lookahead: {
            name: $n.lookahead,
            optional: !0
          },
          parenthesized: {
            name: $n.parenthesized,
            defaultValue: !1,
            optional: !0
          },
          regex: {
            name: $n.regex
          }
        },
        superTypes: [Tt.$type]
      },
      ReturnType: {
        name: rp.$type,
        properties: {
          name: {
            name: rp.name
          }
        },
        superTypes: []
      },
      RuleCall: {
        name: Rn.$type,
        properties: {
          arguments: {
            name: Rn.arguments,
            defaultValue: []
          },
          cardinality: {
            name: Rn.cardinality,
            optional: !0
          },
          predicate: {
            name: Rn.predicate,
            optional: !0
          },
          rule: {
            name: Rn.rule,
            referenceType: vl.$type
          }
        },
        superTypes: [pt.$type]
      },
      SimpleType: {
        name: Oo.$type,
        properties: {
          primitiveType: {
            name: Oo.primitiveType,
            optional: !0
          },
          stringType: {
            name: Oo.stringType,
            optional: !0
          },
          typeRef: {
            name: Oo.typeRef,
            referenceType: Et.$type,
            optional: !0
          }
        },
        superTypes: [fo.$type]
      },
      StringLiteral: {
        name: bm.$type,
        properties: {
          value: {
            name: bm.value
          }
        },
        superTypes: [po.$type]
      },
      TerminalAlternatives: {
        name: An.$type,
        properties: {
          cardinality: {
            name: An.cardinality,
            optional: !0
          },
          elements: {
            name: An.elements,
            defaultValue: []
          },
          lookahead: {
            name: An.lookahead,
            optional: !0
          },
          parenthesized: {
            name: An.parenthesized,
            defaultValue: !1,
            optional: !0
          }
        },
        superTypes: [Tt.$type]
      },
      TerminalElement: {
        name: Tt.$type,
        properties: {
          cardinality: {
            name: Tt.cardinality,
            optional: !0
          },
          lookahead: {
            name: Tt.lookahead,
            optional: !0
          },
          parenthesized: {
            name: Tt.parenthesized,
            defaultValue: !1,
            optional: !0
          }
        },
        superTypes: [pt.$type]
      },
      TerminalGroup: {
        name: En.$type,
        properties: {
          cardinality: {
            name: En.cardinality,
            optional: !0
          },
          elements: {
            name: En.elements,
            defaultValue: []
          },
          lookahead: {
            name: En.lookahead,
            optional: !0
          },
          parenthesized: {
            name: En.parenthesized,
            defaultValue: !1,
            optional: !0
          }
        },
        superTypes: [Tt.$type]
      },
      TerminalRule: {
        name: ur.$type,
        properties: {
          definition: {
            name: ur.definition
          },
          fragment: {
            name: ur.fragment,
            defaultValue: !1
          },
          hidden: {
            name: ur.hidden,
            defaultValue: !1
          },
          name: {
            name: ur.name
          },
          type: {
            name: ur.type,
            optional: !0
          }
        },
        superTypes: [vl.$type]
      },
      TerminalRuleCall: {
        name: Cn.$type,
        properties: {
          cardinality: {
            name: Cn.cardinality,
            optional: !0
          },
          lookahead: {
            name: Cn.lookahead,
            optional: !0
          },
          parenthesized: {
            name: Cn.parenthesized,
            defaultValue: !1,
            optional: !0
          },
          rule: {
            name: Cn.rule,
            referenceType: ur.$type
          }
        },
        superTypes: [Tt.$type]
      },
      Type: {
        name: Zl.$type,
        properties: {
          name: {
            name: Zl.name
          },
          type: {
            name: Zl.type
          }
        },
        superTypes: [Et.$type]
      },
      TypeAttribute: {
        name: co.$type,
        properties: {
          defaultValue: {
            name: co.defaultValue,
            optional: !0
          },
          isOptional: {
            name: co.isOptional,
            defaultValue: !1
          },
          name: {
            name: co.name
          },
          type: {
            name: co.type
          }
        },
        superTypes: []
      },
      TypeDefinition: {
        name: fo.$type,
        properties: {},
        superTypes: []
      },
      UnionType: {
        name: _m.$type,
        properties: {
          types: {
            name: _m.types,
            defaultValue: []
          }
        },
        superTypes: [fo.$type]
      },
      UnorderedGroup: {
        name: Ql.$type,
        properties: {
          cardinality: {
            name: Ql.cardinality,
            optional: !0
          },
          elements: {
            name: Ql.elements,
            defaultValue: []
          }
        },
        superTypes: [pt.$type]
      },
      UntilToken: {
        name: bn.$type,
        properties: {
          cardinality: {
            name: bn.cardinality,
            optional: !0
          },
          lookahead: {
            name: bn.lookahead,
            optional: !0
          },
          parenthesized: {
            name: bn.parenthesized,
            defaultValue: !1,
            optional: !0
          },
          terminal: {
            name: bn.terminal
          }
        },
        superTypes: [Tt.$type]
      },
      ValueLiteral: {
        name: po.$type,
        properties: {},
        superTypes: []
      },
      Wildcard: {
        name: Mo.$type,
        properties: {
          cardinality: {
            name: Mo.cardinality,
            optional: !0
          },
          lookahead: {
            name: Mo.lookahead,
            optional: !0
          },
          parenthesized: {
            name: Mo.parenthesized,
            defaultValue: !1,
            optional: !0
          }
        },
        superTypes: [Tt.$type]
      }
    };
  }
}, s(Vn, "LangiumGrammarAstReflection"), Vn), fe = new eg();
function $u(t) {
  return new gu(t, (e) => ws(e) ? e.content : [], { includeRoot: !0 });
}
s($u, "streamCst");
function tg(t, e) {
  for (; t.container; )
    if (t = t.container, t === e)
      return !0;
  return !1;
}
s(tg, "isChildNode");
function rg(t) {
  return {
    start: {
      line: t.startLine - 1,
      character: t.startColumn - 1
    },
    end: {
      line: t.endLine - 1,
      character: t.endColumn
      // endColumn uses the correct index
    }
  };
}
s(rg, "tokenToRange");
function Ru(t) {
  const { startOffset: e, endOffset: r } = t;
  return typeof e == "number" && Number.isFinite(e) && e >= 0 && typeof r == "number" && Number.isFinite(r) && r >= e;
}
s(Ru, "isValidTokenRange");
function Yo(t) {
  if (!t)
    return;
  const { offset: e, end: r, range: a } = t;
  return {
    range: a,
    offset: e,
    end: r,
    length: r - e
  };
}
s(Yo, "toDocumentSegment");
var Zt;
(function(t) {
  t[t.Before = 0] = "Before", t[t.After = 1] = "After", t[t.OverlapFront = 2] = "OverlapFront", t[t.OverlapBack = 3] = "OverlapBack", t[t.Inside = 4] = "Inside", t[t.Outside = 5] = "Outside";
})(Zt || (Zt = {}));
function ng(t, e) {
  if (t.end.line < e.start.line || t.end.line === e.start.line && t.end.character <= e.start.character)
    return Zt.Before;
  if (t.start.line > e.end.line || t.start.line === e.end.line && t.start.character >= e.end.character)
    return Zt.After;
  const r = t.start.line > e.start.line || t.start.line === e.start.line && t.start.character >= e.start.character, a = t.end.line < e.end.line || t.end.line === e.end.line && t.end.character <= e.end.character;
  return r && a ? Zt.Inside : r ? Zt.OverlapBack : a ? Zt.OverlapFront : Zt.Outside;
}
s(ng, "compareRange");
function ag(t, e) {
  return ng(t, e) > Zt.After;
}
s(ag, "inRange");
var zC = /^[\w\p{L}]$/u;
function ig(t, e) {
  if (t) {
    const r = sg(t, !0);
    if (r && np(r, e))
      return r;
    if (ud(t)) {
      const a = t.content.findIndex((n) => !n.hidden);
      for (let n = a - 1; n >= 0; n--) {
        const i = t.content[n];
        if (np(i, e))
          return i;
      }
    }
  }
}
s(ig, "findCommentNode");
function np(t, e) {
  return ld(t) && e.includes(t.tokenType.name);
}
s(np, "isCommentNode");
function sg(t, e = !0) {
  for (; t.container; ) {
    const r = t.container;
    let a = r.content.indexOf(t);
    for (; a > 0; ) {
      a--;
      const n = r.content[a];
      if (e || !n.hidden)
        return n;
    }
    t = r;
  }
}
s(sg, "getPreviousNode");
var Kn, og = (Kn = class extends Error {
  constructor(e, r) {
    const a = typeof r == "string" ? r : r();
    super(e ? `${a} at ${e.range.start.line}:${e.range.start.character}` : a);
  }
}, s(Kn, "ErrorWithLocation"), Kn);
function Ls(t, e = "Error: Got unexpected value.") {
  throw new Error(typeof e == "string" ? e : e());
}
s(Ls, "assertUnreachable");
function Y(t) {
  return t.charCodeAt(0);
}
s(Y, "cc");
function eu(t, e) {
  Array.isArray(t) ? t.forEach(function(r) {
    e.push(r);
  }) : e.push(t);
}
s(eu, "insertToSet");
function _n(t, e) {
  if (t[e] === !0)
    throw "duplicate flag " + e;
  t[e], t[e] = !0;
}
s(_n, "addFlag");
function Or(t) {
  if (t === void 0)
    throw Error("Internal Error - Should never get here!");
  return !0;
}
s(Or, "ASSERT_EXISTS");
function lg() {
  throw Error("Internal Error - Should never get here!");
}
s(lg, "ASSERT_NEVER_REACH_HERE");
function ap(t) {
  return t.type === "Character";
}
s(ap, "isCharacter");
var Au = [];
for (let t = Y("0"); t <= Y("9"); t++)
  Au.push(t);
var Eu = [Y("_")].concat(Au);
for (let t = Y("a"); t <= Y("z"); t++)
  Eu.push(t);
for (let t = Y("A"); t <= Y("Z"); t++)
  Eu.push(t);
var Sm = [
  Y(" "),
  Y("\f"),
  Y(`
`),
  Y("\r"),
  Y("	"),
  Y("\v"),
  Y("	"),
  Y(" "),
  Y(" "),
  Y(" "),
  Y(" "),
  Y(" "),
  Y(" "),
  Y(" "),
  Y(" "),
  Y(" "),
  Y(" "),
  Y(" "),
  Y(" "),
  Y(" "),
  Y("\u2028"),
  Y("\u2029"),
  Y(" "),
  Y(" "),
  Y("　"),
  Y("\uFEFF")
], UC = /[0-9a-fA-F]/, Rl = /[0-9]/, BC = /[1-9]/, Wn, ug = (Wn = class {
  constructor() {
    this.idx = 0, this.input = "", this.groupIdx = 0;
  }
  saveState() {
    return {
      idx: this.idx,
      input: this.input,
      groupIdx: this.groupIdx
    };
  }
  restoreState(e) {
    this.idx = e.idx, this.input = e.input, this.groupIdx = e.groupIdx;
  }
  pattern(e) {
    this.idx = 0, this.input = e, this.groupIdx = 0, this.consumeChar("/");
    const r = this.disjunction();
    this.consumeChar("/");
    const a = {
      type: "Flags",
      loc: { begin: this.idx, end: e.length },
      global: !1,
      ignoreCase: !1,
      multiLine: !1,
      unicode: !1,
      sticky: !1
    };
    for (; this.isRegExpFlag(); )
      switch (this.popChar()) {
        case "g":
          _n(a, "global");
          break;
        case "i":
          _n(a, "ignoreCase");
          break;
        case "m":
          _n(a, "multiLine");
          break;
        case "u":
          _n(a, "unicode");
          break;
        case "y":
          _n(a, "sticky");
          break;
      }
    if (this.idx !== this.input.length)
      throw Error("Redundant input: " + this.input.substring(this.idx));
    return {
      type: "Pattern",
      flags: a,
      value: r,
      loc: this.loc(0)
    };
  }
  disjunction() {
    const e = [], r = this.idx;
    for (e.push(this.alternative()); this.peekChar() === "|"; )
      this.consumeChar("|"), e.push(this.alternative());
    return { type: "Disjunction", value: e, loc: this.loc(r) };
  }
  alternative() {
    const e = [], r = this.idx;
    for (; this.isTerm(); )
      e.push(this.term());
    return { type: "Alternative", value: e, loc: this.loc(r) };
  }
  term() {
    return this.isAssertion() ? this.assertion() : this.atom();
  }
  assertion() {
    const e = this.idx;
    switch (this.popChar()) {
      case "^":
        return {
          type: "StartAnchor",
          loc: this.loc(e)
        };
      case "$":
        return { type: "EndAnchor", loc: this.loc(e) };
      // '\b' or '\B'
      case "\\":
        switch (this.popChar()) {
          case "b":
            return {
              type: "WordBoundary",
              loc: this.loc(e)
            };
          case "B":
            return {
              type: "NonWordBoundary",
              loc: this.loc(e)
            };
        }
        throw Error("Invalid Assertion Escape");
      // '(?=' or '(?!'
      case "(":
        this.consumeChar("?");
        let r;
        switch (this.popChar()) {
          case "=":
            r = "Lookahead";
            break;
          case "!":
            r = "NegativeLookahead";
            break;
          case "<": {
            switch (this.popChar()) {
              case "=":
                r = "Lookbehind";
                break;
              case "!":
                r = "NegativeLookbehind";
            }
            break;
          }
        }
        Or(r);
        const a = this.disjunction();
        return this.consumeChar(")"), {
          type: r,
          value: a,
          loc: this.loc(e)
        };
    }
    return lg();
  }
  quantifier(e = !1) {
    let r;
    const a = this.idx;
    switch (this.popChar()) {
      case "*":
        r = {
          atLeast: 0,
          atMost: 1 / 0
        };
        break;
      case "+":
        r = {
          atLeast: 1,
          atMost: 1 / 0
        };
        break;
      case "?":
        r = {
          atLeast: 0,
          atMost: 1
        };
        break;
      case "{":
        const n = this.integerIncludingZero();
        switch (this.popChar()) {
          case "}":
            r = {
              atLeast: n,
              atMost: n
            };
            break;
          case ",":
            let i;
            this.isDigit() ? (i = this.integerIncludingZero(), r = {
              atLeast: n,
              atMost: i
            }) : r = {
              atLeast: n,
              atMost: 1 / 0
            }, this.consumeChar("}");
            break;
        }
        if (e === !0 && r === void 0)
          return;
        Or(r);
        break;
    }
    if (!(e === !0 && r === void 0) && Or(r))
      return this.peekChar(0) === "?" ? (this.consumeChar("?"), r.greedy = !1) : r.greedy = !0, r.type = "Quantifier", r.loc = this.loc(a), r;
  }
  atom() {
    let e;
    const r = this.idx;
    switch (this.peekChar()) {
      case ".":
        e = this.dotAll();
        break;
      case "\\":
        e = this.atomEscape();
        break;
      case "[":
        e = this.characterClass();
        break;
      case "(":
        e = this.group();
        break;
    }
    if (e === void 0 && this.isPatternCharacter() && (e = this.patternCharacter()), Or(e))
      return e.loc = this.loc(r), this.isQuantifier() && (e.quantifier = this.quantifier()), e;
  }
  dotAll() {
    return this.consumeChar("."), {
      type: "Set",
      complement: !0,
      value: [Y(`
`), Y("\r"), Y("\u2028"), Y("\u2029")]
    };
  }
  atomEscape() {
    switch (this.consumeChar("\\"), this.peekChar()) {
      case "1":
      case "2":
      case "3":
      case "4":
      case "5":
      case "6":
      case "7":
      case "8":
      case "9":
        return this.decimalEscapeAtom();
      case "d":
      case "D":
      case "s":
      case "S":
      case "w":
      case "W":
        return this.characterClassEscape();
      case "f":
      case "n":
      case "r":
      case "t":
      case "v":
        return this.controlEscapeAtom();
      case "c":
        return this.controlLetterEscapeAtom();
      case "0":
        return this.nulCharacterAtom();
      case "x":
        return this.hexEscapeSequenceAtom();
      case "u":
        return this.regExpUnicodeEscapeSequenceAtom();
      default:
        return this.identityEscapeAtom();
    }
  }
  decimalEscapeAtom() {
    return { type: "GroupBackReference", value: this.positiveInteger() };
  }
  characterClassEscape() {
    let e, r = !1;
    switch (this.popChar()) {
      case "d":
        e = Au;
        break;
      case "D":
        e = Au, r = !0;
        break;
      case "s":
        e = Sm;
        break;
      case "S":
        e = Sm, r = !0;
        break;
      case "w":
        e = Eu;
        break;
      case "W":
        e = Eu, r = !0;
        break;
    }
    if (Or(e))
      return { type: "Set", value: e, complement: r };
  }
  controlEscapeAtom() {
    let e;
    switch (this.popChar()) {
      case "f":
        e = Y("\f");
        break;
      case "n":
        e = Y(`
`);
        break;
      case "r":
        e = Y("\r");
        break;
      case "t":
        e = Y("	");
        break;
      case "v":
        e = Y("\v");
        break;
    }
    if (Or(e))
      return { type: "Character", value: e };
  }
  controlLetterEscapeAtom() {
    this.consumeChar("c");
    const e = this.popChar();
    if (/[a-zA-Z]/.test(e) === !1)
      throw Error("Invalid ");
    return { type: "Character", value: e.toUpperCase().charCodeAt(0) - 64 };
  }
  nulCharacterAtom() {
    return this.consumeChar("0"), { type: "Character", value: Y("\0") };
  }
  hexEscapeSequenceAtom() {
    return this.consumeChar("x"), this.parseHexDigits(2);
  }
  regExpUnicodeEscapeSequenceAtom() {
    return this.consumeChar("u"), this.parseHexDigits(4);
  }
  identityEscapeAtom() {
    const e = this.popChar();
    return { type: "Character", value: Y(e) };
  }
  classPatternCharacterAtom() {
    switch (this.peekChar()) {
      // istanbul ignore next
      case `
`:
      // istanbul ignore next
      case "\r":
      // istanbul ignore next
      case "\u2028":
      // istanbul ignore next
      case "\u2029":
      // istanbul ignore next
      case "\\":
      // istanbul ignore next
      case "]":
        throw Error("TBD");
      default:
        const e = this.popChar();
        return { type: "Character", value: Y(e) };
    }
  }
  characterClass() {
    const e = [];
    let r = !1;
    for (this.consumeChar("["), this.peekChar(0) === "^" && (this.consumeChar("^"), r = !0); this.isClassAtom(); ) {
      const a = this.classAtom();
      if (a.type, ap(a) && this.isRangeDash()) {
        this.consumeChar("-");
        const n = this.classAtom();
        if (n.type, ap(n)) {
          if (n.value < a.value)
            throw Error("Range out of order in character class");
          e.push({ from: a.value, to: n.value });
        } else
          eu(a.value, e), e.push(Y("-")), eu(n.value, e);
      } else
        eu(a.value, e);
    }
    return this.consumeChar("]"), { type: "Set", complement: r, value: e };
  }
  classAtom() {
    switch (this.peekChar()) {
      // istanbul ignore next
      case "]":
      // istanbul ignore next
      case `
`:
      // istanbul ignore next
      case "\r":
      // istanbul ignore next
      case "\u2028":
      // istanbul ignore next
      case "\u2029":
        throw Error("TBD");
      case "\\":
        return this.classEscape();
      default:
        return this.classPatternCharacterAtom();
    }
  }
  classEscape() {
    switch (this.consumeChar("\\"), this.peekChar()) {
      // Matches a backspace.
      // (Not to be confused with \b word boundary outside characterClass)
      case "b":
        return this.consumeChar("b"), { type: "Character", value: Y("\b") };
      case "d":
      case "D":
      case "s":
      case "S":
      case "w":
      case "W":
        return this.characterClassEscape();
      case "f":
      case "n":
      case "r":
      case "t":
      case "v":
        return this.controlEscapeAtom();
      case "c":
        return this.controlLetterEscapeAtom();
      case "0":
        return this.nulCharacterAtom();
      case "x":
        return this.hexEscapeSequenceAtom();
      case "u":
        return this.regExpUnicodeEscapeSequenceAtom();
      default:
        return this.identityEscapeAtom();
    }
  }
  group() {
    let e = !0;
    switch (this.consumeChar("("), this.peekChar(0)) {
      case "?":
        this.consumeChar("?"), this.consumeChar(":"), e = !1;
        break;
      default:
        this.groupIdx++;
        break;
    }
    const r = this.disjunction();
    this.consumeChar(")");
    const a = {
      type: "Group",
      capturing: e,
      value: r
    };
    return e && (a.idx = this.groupIdx), a;
  }
  positiveInteger() {
    let e = this.popChar();
    if (BC.test(e) === !1)
      throw Error("Expecting a positive integer");
    for (; Rl.test(this.peekChar(0)); )
      e += this.popChar();
    return parseInt(e, 10);
  }
  integerIncludingZero() {
    let e = this.popChar();
    if (Rl.test(e) === !1)
      throw Error("Expecting an integer");
    for (; Rl.test(this.peekChar(0)); )
      e += this.popChar();
    return parseInt(e, 10);
  }
  patternCharacter() {
    const e = this.popChar();
    switch (e) {
      // istanbul ignore next
      case `
`:
      // istanbul ignore next
      case "\r":
      // istanbul ignore next
      case "\u2028":
      // istanbul ignore next
      case "\u2029":
      // istanbul ignore next
      case "^":
      // istanbul ignore next
      case "$":
      // istanbul ignore next
      case "\\":
      // istanbul ignore next
      case ".":
      // istanbul ignore next
      case "*":
      // istanbul ignore next
      case "+":
      // istanbul ignore next
      case "?":
      // istanbul ignore next
      case "(":
      // istanbul ignore next
      case ")":
      // istanbul ignore next
      case "[":
      // istanbul ignore next
      case "|":
        throw Error("TBD");
      default:
        return { type: "Character", value: Y(e) };
    }
  }
  isRegExpFlag() {
    switch (this.peekChar(0)) {
      case "g":
      case "i":
      case "m":
      case "u":
      case "y":
        return !0;
      default:
        return !1;
    }
  }
  isRangeDash() {
    return this.peekChar() === "-" && this.isClassAtom(1);
  }
  isDigit() {
    return Rl.test(this.peekChar(0));
  }
  isClassAtom(e = 0) {
    switch (this.peekChar(e)) {
      case "]":
      case `
`:
      case "\r":
      case "\u2028":
      case "\u2029":
        return !1;
      default:
        return !0;
    }
  }
  isTerm() {
    return this.isAtom() || this.isAssertion();
  }
  isAtom() {
    if (this.isPatternCharacter())
      return !0;
    switch (this.peekChar(0)) {
      case ".":
      case "\\":
      // atomEscape
      case "[":
      // characterClass
      // TODO: isAtom must be called before isAssertion - disambiguate
      case "(":
        return !0;
      default:
        return !1;
    }
  }
  isAssertion() {
    switch (this.peekChar(0)) {
      case "^":
      case "$":
        return !0;
      // '\b' or '\B'
      case "\\":
        switch (this.peekChar(1)) {
          case "b":
          case "B":
            return !0;
          default:
            return !1;
        }
      // '(?=' or '(?!' or `(?<=` or `(?<!`
      case "(":
        return this.peekChar(1) === "?" && (this.peekChar(2) === "=" || this.peekChar(2) === "!" || this.peekChar(2) === "<" && (this.peekChar(3) === "=" || this.peekChar(3) === "!"));
      default:
        return !1;
    }
  }
  isQuantifier() {
    const e = this.saveState();
    try {
      return this.quantifier(!0) !== void 0;
    } catch {
      return !1;
    } finally {
      this.restoreState(e);
    }
  }
  isPatternCharacter() {
    switch (this.peekChar()) {
      case "^":
      case "$":
      case "\\":
      case ".":
      case "*":
      case "+":
      case "?":
      case "(":
      case ")":
      case "[":
      case "|":
      case "/":
      case `
`:
      case "\r":
      case "\u2028":
      case "\u2029":
        return !1;
      default:
        return !0;
    }
  }
  parseHexDigits(e) {
    let r = "";
    for (let n = 0; n < e; n++) {
      const i = this.popChar();
      if (UC.test(i) === !1)
        throw Error("Expecting a HexDecimal digits");
      r += i;
    }
    return { type: "Character", value: parseInt(r, 16) };
  }
  peekChar(e = 0) {
    return this.input[this.idx + e];
  }
  popChar() {
    const e = this.peekChar(0);
    return this.consumeChar(void 0), e;
  }
  consumeChar(e) {
    if (e !== void 0 && this.input[this.idx] !== e)
      throw Error("Expected: '" + e + "' but found: '" + this.input[this.idx] + "' at offset: " + this.idx);
    if (this.idx >= this.input.length)
      throw Error("Unexpected end of input");
    this.idx++;
  }
  loc(e) {
    return { begin: e, end: this.idx };
  }
}, s(Wn, "RegExpParser"), Wn), qn, zu = (qn = class {
  visitChildren(e) {
    for (const r in e) {
      const a = e[r];
      e.hasOwnProperty(r) && (a.type !== void 0 ? this.visit(a) : Array.isArray(a) && a.forEach((n) => {
        this.visit(n);
      }, this));
    }
  }
  visit(e) {
    switch (e.type) {
      case "Pattern":
        this.visitPattern(e);
        break;
      case "Flags":
        this.visitFlags(e);
        break;
      case "Disjunction":
        this.visitDisjunction(e);
        break;
      case "Alternative":
        this.visitAlternative(e);
        break;
      case "StartAnchor":
        this.visitStartAnchor(e);
        break;
      case "EndAnchor":
        this.visitEndAnchor(e);
        break;
      case "WordBoundary":
        this.visitWordBoundary(e);
        break;
      case "NonWordBoundary":
        this.visitNonWordBoundary(e);
        break;
      case "Lookahead":
        this.visitLookahead(e);
        break;
      case "NegativeLookahead":
        this.visitNegativeLookahead(e);
        break;
      case "Lookbehind":
        this.visitLookbehind(e);
        break;
      case "NegativeLookbehind":
        this.visitNegativeLookbehind(e);
        break;
      case "Character":
        this.visitCharacter(e);
        break;
      case "Set":
        this.visitSet(e);
        break;
      case "Group":
        this.visitGroup(e);
        break;
      case "GroupBackReference":
        this.visitGroupBackReference(e);
        break;
      case "Quantifier":
        this.visitQuantifier(e);
        break;
    }
    this.visitChildren(e);
  }
  visitPattern(e) {
  }
  visitFlags(e) {
  }
  visitDisjunction(e) {
  }
  visitAlternative(e) {
  }
  // Assertion
  visitStartAnchor(e) {
  }
  visitEndAnchor(e) {
  }
  visitWordBoundary(e) {
  }
  visitNonWordBoundary(e) {
  }
  visitLookahead(e) {
  }
  visitNegativeLookahead(e) {
  }
  visitLookbehind(e) {
  }
  visitNegativeLookbehind(e) {
  }
  // atoms
  visitCharacter(e) {
  }
  visitSet(e) {
  }
  visitGroup(e) {
  }
  visitGroupBackReference(e) {
  }
  visitQuantifier(e) {
  }
}, s(qn, "BaseRegExpVisitor"), qn), VC = /\r?\n/gm, KC = new ug(), Hn, WC = (Hn = class extends zu {
  constructor() {
    super(...arguments), this.isStarting = !0, this.endRegexpStack = [], this.multiline = !1;
  }
  get endRegex() {
    return this.endRegexpStack.join("");
  }
  reset(e) {
    this.multiline = !1, this.regex = e, this.startRegexp = "", this.isStarting = !0, this.endRegexpStack = [];
  }
  visitGroup(e) {
    e.quantifier && (this.isStarting = !1, this.endRegexpStack = []);
  }
  visitCharacter(e) {
    const r = String.fromCharCode(e.value);
    if (!this.multiline && r === `
` && (this.multiline = !0), e.quantifier)
      this.isStarting = !1, this.endRegexpStack = [];
    else {
      const a = dl(r);
      this.endRegexpStack.push(a), this.isStarting && (this.startRegexp += a);
    }
  }
  visitSet(e) {
    if (!this.multiline) {
      const r = this.regex.substring(e.loc.begin, e.loc.end), a = new RegExp(r);
      this.multiline = !!`
`.match(a);
    }
    if (e.quantifier)
      this.isStarting = !1, this.endRegexpStack = [];
    else {
      const r = this.regex.substring(e.loc.begin, e.loc.end);
      this.endRegexpStack.push(r), this.isStarting && (this.startRegexp += r);
    }
  }
  visitChildren(e) {
    e.type === "Group" && e.quantifier || super.visitChildren(e);
  }
}, s(Hn, "TerminalRegExpVisitor"), Hn), vc = new WC();
function cg(t) {
  try {
    return typeof t == "string" && (t = new RegExp(t)), t = t.toString(), vc.reset(t), vc.visit(KC.pattern(t)), vc.multiline;
  } catch {
    return !1;
  }
}
s(cg, "isMultilineComment");
var qC = `\f
\r	\v              \u2028\u2029  　\uFEFF`.split("");
function hd(t) {
  const e = typeof t == "string" ? new RegExp(t) : t;
  return qC.some((r) => e.test(r));
}
s(hd, "isWhitespace");
function dl(t) {
  return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
s(dl, "escapeRegExp");
function fg(t, e) {
  const r = pg(t), a = e.match(r);
  return !!a && a[0].length > 0;
}
s(fg, "partialMatches");
function pg(t) {
  typeof t == "string" && (t = new RegExp(t));
  const e = t, r = t.source;
  let a = 0;
  function n() {
    let i = "", o;
    function u(c) {
      i += r.substr(a, c), a += c;
    }
    s(u, "appendRaw");
    function l(c) {
      i += "(?:" + r.substr(a, c) + "|$)", a += c;
    }
    for (s(l, "appendOptional"); a < r.length; )
      switch (r[a]) {
        case "\\":
          switch (r[a + 1]) {
            case "c":
              l(3);
              break;
            case "x":
              l(4);
              break;
            case "u":
              e.unicode ? r[a + 2] === "{" ? l(r.indexOf("}", a) - a + 1) : l(6) : l(2);
              break;
            case "p":
            case "P":
              e.unicode ? l(r.indexOf("}", a) - a + 1) : l(2);
              break;
            case "k":
              l(r.indexOf(">", a) - a + 1);
              break;
            default:
              l(2);
              break;
          }
          break;
        case "[":
          o = /\[(?:\\.|.)*?\]/g, o.lastIndex = a, o = o.exec(r) || [], l(o[0].length);
          break;
        case "|":
        case "^":
        case "$":
        case "*":
        case "+":
        case "?":
          u(1);
          break;
        case "{":
          o = /\{\d+,?\d*\}/g, o.lastIndex = a, o = o.exec(r), o ? u(o[0].length) : l(1);
          break;
        case "(":
          if (r[a + 1] === "?")
            switch (r[a + 2]) {
              case ":":
                i += "(?:", a += 3, i += n() + "|$)";
                break;
              case "=":
                i += "(?=", a += 3, i += n() + ")";
                break;
              case "!":
                o = a, a += 3, n(), i += r.substr(o, a - o);
                break;
              case "<":
                switch (r[a + 3]) {
                  case "=":
                  case "!":
                    o = a, a += 4, n(), i += r.substr(o, a - o);
                    break;
                  default:
                    u(r.indexOf(">", a) - a + 1), i += n() + "|$)";
                    break;
                }
                break;
            }
          else
            u(1), i += n() + "|$)";
          break;
        case ")":
          return ++a, i;
        default:
          l(1);
          break;
      }
    return i;
  }
  return s(n, "process"), new RegExp(n(), t.flags);
}
s(pg, "partialRegExp");
function dg(t) {
  return t.rules.find((e) => Gt(e) && e.entry);
}
s(dg, "getEntryRule");
function mg(t) {
  return t.rules.filter((e) => Ft(e) && e.hidden);
}
s(mg, "getHiddenRules");
function yd(t, e) {
  const r = /* @__PURE__ */ new Set(), a = dg(t);
  if (!a)
    return new Set(t.rules);
  const n = [a].concat(mg(t));
  for (const o of n)
    gd(o, r, e);
  const i = /* @__PURE__ */ new Set();
  for (const o of t.rules)
    (r.has(o.name) || Ft(o) && o.hidden) && i.add(o);
  return i;
}
s(yd, "getAllReachableRules");
function gd(t, e, r) {
  e.add(t.name), Os(t).forEach((a) => {
    if (mr(a) || r && dd(a)) {
      const n = a.rule.ref;
      n && !e.has(n.name) && gd(n, e, r);
    }
  });
}
s(gd, "ruleDfs");
function hg(t) {
  if (t.terminal)
    return t.terminal;
  if (t.type.ref) {
    const e = Td(t.type.ref);
    return e == null ? void 0 : e.terminal;
  }
}
s(hg, "getCrossReferenceTerminal");
function yg(t) {
  return t.hidden && !hd(Bu(t));
}
s(yg, "isCommentTerminal");
function gg(t, e) {
  return !t || !e ? [] : Uu(t, e, t.astNode, !0);
}
s(gg, "findNodesForProperty");
function vd(t, e, r) {
  if (!t || !e)
    return;
  const a = Uu(t, e, t.astNode, !0);
  if (a.length !== 0)
    return r !== void 0 ? r = Math.max(0, Math.min(r, a.length - 1)) : r = 0, a[r];
}
s(vd, "findNodeForProperty");
function Uu(t, e, r, a) {
  if (!a) {
    const n = cl(t.grammarSource, pr);
    if (n && n.feature === e)
      return [t];
  }
  return ws(t) && t.astNode === r ? t.content.flatMap((n) => Uu(n, e, r, !1)) : [];
}
s(Uu, "findNodesForPropertyInternal");
function vg(t, e, r) {
  if (!t)
    return;
  const a = Tg(t, e, t == null ? void 0 : t.astNode);
  if (a.length !== 0)
    return r !== void 0 ? r = Math.max(0, Math.min(r, a.length - 1)) : r = 0, a[r];
}
s(vg, "findNodeForKeyword");
function Tg(t, e, r) {
  if (t.astNode !== r)
    return [];
  if (dr(t.grammarSource) && t.grammarSource.value === e)
    return [t];
  const a = $u(t).iterator();
  let n;
  const i = [];
  do
    if (n = a.next(), !n.done) {
      const o = n.value;
      o.astNode === r ? dr(o.grammarSource) && o.grammarSource.value === e && i.push(o) : a.prune();
    }
  while (!n.done);
  return i;
}
s(Tg, "findNodesForKeywordInternal");
function $g(t) {
  var r;
  const e = t.astNode;
  for (; e === ((r = t.container) == null ? void 0 : r.astNode); ) {
    const a = cl(t.grammarSource, pr);
    if (a)
      return a;
    t = t.container;
  }
}
s($g, "findAssignment");
function Td(t) {
  let e = t;
  return pd(e) && (fl(e.$container) ? e = e.$container.$container : Ms(e.$container) ? e = e.$container : Ls(e.$container)), $d(t, e, /* @__PURE__ */ new Map());
}
s(Td, "findNameAssignment");
function $d(t, e, r) {
  var n;
  function a(i, o) {
    let u;
    return cl(i, pr) || (u = $d(o, o, r)), r.set(t, u), u;
  }
  if (s(a, "go"), r.has(t))
    return r.get(t);
  r.set(t, void 0);
  for (const i of Os(e)) {
    if (pr(i) && i.feature.toLowerCase() === "name")
      return r.set(t, i), i;
    if (mr(i) && Gt(i.rule.ref))
      return a(i, i.rule.ref);
    if (Hy(i) && ((n = i.typeRef) != null && n.ref))
      return a(i, i.typeRef.ref);
  }
}
s($d, "findNameAssignmentInternal");
function Rd(t) {
  return Ad(t, /* @__PURE__ */ new Set());
}
s(Rd, "isDataTypeRule");
function Ad(t, e) {
  if (e.has(t))
    return !0;
  e.add(t);
  for (const r of Os(t))
    if (mr(r)) {
      if (!r.rule.ref || Gt(r.rule.ref) && !Ad(r.rule.ref, e) || Ho(r.rule.ref))
        return !1;
    } else {
      if (pr(r))
        return !1;
      if (fl(r))
        return !1;
    }
  return !!t.definition;
}
s(Ad, "isDataTypeRuleInternal");
function Ed(t) {
  if (!Ft(t)) {
    if (t.inferredType)
      return t.inferredType.name;
    if (t.dataType)
      return t.dataType;
    if (t.returnType) {
      const e = t.returnType.ref;
      if (e)
        return e.name;
    }
  }
}
s(Ed, "getExplicitRuleType");
function Ps(t) {
  if (Ms(t))
    return Gt(t) && Rd(t) ? t.name : Ed(t) ?? t.name;
  if (Uy(t) || Jy(t) || qy(t))
    return t.name;
  if (fl(t)) {
    const e = Rg(t);
    if (e)
      return e;
  } else if (pd(t))
    return t.name;
  throw new Error("Cannot get name of Unknown Type");
}
s(Ps, "getTypeName");
function Rg(t) {
  var e;
  if (t.inferredType)
    return t.inferredType.name;
  if ((e = t.type) != null && e.ref)
    return Ps(t.type.ref);
}
s(Rg, "getActionType");
function Ag(t) {
  var e;
  return Ft(t) ? ((e = t.type) == null ? void 0 : e.name) ?? "string" : Ed(t) ?? t.name;
}
s(Ag, "getRuleType");
function Bu(t) {
  const e = {
    s: !1,
    i: !1,
    u: !1
  }, r = Kr(t.definition, e), a = Object.entries(e).filter(([, n]) => n).map(([n]) => n).join("");
  return new RegExp(r, a);
}
s(Bu, "terminalRegex");
var Cd = /[\s\S]/.source;
function Kr(t, e) {
  var r;
  if (Yy(t))
    return Eg(t);
  if (Xy(t))
    return Cg(t);
  if (Gy(t))
    return Sg(t);
  if (dd(t)) {
    const a = t.rule.ref;
    if (!a)
      throw new Error("Missing rule reference.");
    return Dt(Kr(a.definition), {
      cardinality: t.cardinality,
      lookahead: t.lookahead,
      parenthesized: t.parenthesized
    });
  } else {
    if (By(t))
      return _g(t);
    if (Zy(t))
      return bg(t);
    if (Wy(t)) {
      const a = t.regex.lastIndexOf("/"), n = t.regex.substring(1, a), i = t.regex.substring(a + 1);
      return e && (e.i = i.includes("i"), e.s = i.includes("s"), e.u = i.includes("u")), Dt(n, {
        cardinality: t.cardinality,
        lookahead: t.lookahead,
        parenthesized: t.parenthesized,
        wrap: !1
      });
    } else {
      if (Qy(t))
        return Dt(Cd, {
          cardinality: t.cardinality,
          lookahead: t.lookahead,
          parenthesized: t.parenthesized
        });
      throw new Error(`Invalid terminal element: ${t == null ? void 0 : t.$type}, ${(r = t == null ? void 0 : t.$cstNode) == null ? void 0 : r.text}`);
    }
  }
}
s(Kr, "abstractElementToRegex");
function Eg(t) {
  return Dt(t.elements.map((e) => Kr(e)).join("|"), {
    cardinality: t.cardinality,
    lookahead: t.lookahead,
    parenthesized: t.parenthesized,
    wrap: !1
    // wrapping is not required for top level alternatives, and nested alternatives are already parenthesized according to the grammar
  });
}
s(Eg, "terminalAlternativesToRegex");
function Cg(t) {
  return Dt(t.elements.map((e) => Kr(e)).join(""), {
    cardinality: t.cardinality,
    lookahead: t.lookahead,
    parenthesized: t.parenthesized,
    wrap: !1
    // wrapping is not required for top level group, and nested group are already parenthesized according to the grammar
  });
}
s(Cg, "terminalGroupToRegex");
function bg(t) {
  return Dt(`${Cd}*?${Kr(t.terminal)}`, {
    cardinality: t.cardinality,
    lookahead: t.lookahead,
    parenthesized: t.parenthesized
  });
}
s(bg, "untilTokenToRegex");
function _g(t) {
  return Dt(`(?!${Kr(t.terminal)})${Cd}*?`, {
    cardinality: t.cardinality,
    lookahead: t.lookahead,
    parenthesized: t.parenthesized
  });
}
s(_g, "negateTokenToRegex");
function Sg(t) {
  return t.right ? Dt(`[${tu(t.left)}-${tu(t.right)}]`, {
    cardinality: t.cardinality,
    lookahead: t.lookahead,
    parenthesized: t.parenthesized,
    wrap: !1
  }) : Dt(tu(t.left), {
    cardinality: t.cardinality,
    lookahead: t.lookahead,
    parenthesized: t.parenthesized,
    wrap: !1
  });
}
s(Sg, "characterRangeToRegex");
function tu(t) {
  return dl(t.value);
}
s(tu, "keywordToRegex");
function Dt(t, e) {
  return (e.parenthesized || e.lookahead || e.wrap !== !1) && (t = `(${e.lookahead ?? (e.parenthesized ? "" : "?:")}${t})`), e.cardinality ? `${t}${e.cardinality}` : t;
}
s(Dt, "withCardinality");
function wg(t) {
  const e = [], r = t.Grammar;
  for (const a of r.rules)
    Ft(a) && yg(a) && cg(Bu(a)) && e.push(a.name);
  return {
    multilineCommentRules: e,
    nameRegexp: zC
  };
}
s(wg, "createGrammarConfig");
function Cu(t) {
  console && console.error && console.error(`Error: ${t}`);
}
s(Cu, "PRINT_ERROR");
function bd(t) {
  console && console.warn && console.warn(`Warning: ${t}`);
}
s(bd, "PRINT_WARNING");
function _d(t) {
  const e = (/* @__PURE__ */ new Date()).getTime(), r = t();
  return { time: (/* @__PURE__ */ new Date()).getTime() - e, value: r };
}
s(_d, "timer");
function Sd(t) {
  function e() {
  }
  s(e, "FakeConstructor"), e.prototype = t;
  const r = new e();
  function a() {
    return typeof r.bar;
  }
  return s(a, "fakeAccess"), a(), a(), t;
}
s(Sd, "toFastProperties");
function Pg(t) {
  return Ig(t) ? t.LABEL : t.name;
}
s(Pg, "tokenLabel");
function Ig(t) {
  return typeof t.LABEL == "string" && t.LABEL !== "";
}
s(Ig, "hasTokenLabel");
var Yn, jt = (Yn = class {
  get definition() {
    return this._definition;
  }
  set definition(e) {
    this._definition = e;
  }
  constructor(e) {
    this._definition = e;
  }
  accept(e) {
    e.visit(this), this.definition.forEach((r) => {
      r.accept(e);
    });
  }
}, s(Yn, "AbstractProduction"), Yn), Xn, et = (Xn = class extends jt {
  constructor(e) {
    super([]), this.idx = 1, Object.assign(this, St(e));
  }
  set definition(e) {
  }
  get definition() {
    return this.referencedRule !== void 0 ? this.referencedRule.definition : [];
  }
  accept(e) {
    e.visit(this);
  }
}, s(Xn, "NonTerminal"), Xn), Jn, Ds = (Jn = class extends jt {
  constructor(e) {
    super(e.definition), this.orgText = "", Object.assign(this, St(e));
  }
}, s(Jn, "Rule"), Jn), Zn, lt = (Zn = class extends jt {
  constructor(e) {
    super(e.definition), this.ignoreAmbiguities = !1, Object.assign(this, St(e));
  }
}, s(Zn, "Alternative"), Zn), Qn, Ve = (Qn = class extends jt {
  constructor(e) {
    super(e.definition), this.idx = 1, Object.assign(this, St(e));
  }
}, s(Qn, "Option"), Qn), ea, ht = (ea = class extends jt {
  constructor(e) {
    super(e.definition), this.idx = 1, Object.assign(this, St(e));
  }
}, s(ea, "RepetitionMandatory"), ea), ta, yt = (ta = class extends jt {
  constructor(e) {
    super(e.definition), this.idx = 1, Object.assign(this, St(e));
  }
}, s(ta, "RepetitionMandatoryWithSeparator"), ta), ra, Pe = (ra = class extends jt {
  constructor(e) {
    super(e.definition), this.idx = 1, Object.assign(this, St(e));
  }
}, s(ra, "Repetition"), ra), na, ut = (na = class extends jt {
  constructor(e) {
    super(e.definition), this.idx = 1, Object.assign(this, St(e));
  }
}, s(na, "RepetitionWithSeparator"), na), aa, ct = (aa = class extends jt {
  get definition() {
    return this._definition;
  }
  set definition(e) {
    this._definition = e;
  }
  constructor(e) {
    super(e.definition), this.idx = 1, this.ignoreAmbiguities = !1, this.hasPredicates = !1, Object.assign(this, St(e));
  }
}, s(aa, "Alternation"), aa), ia, $e = (ia = class {
  constructor(e) {
    this.idx = 1, Object.assign(this, St(e));
  }
  accept(e) {
    e.visit(this);
  }
}, s(ia, "Terminal"), ia);
function kg(t) {
  return t.map(Uo);
}
s(kg, "serializeGrammar");
function Uo(t) {
  function e(r) {
    return r.map(Uo);
  }
  if (s(e, "convertDefinition"), t instanceof et) {
    const r = {
      type: "NonTerminal",
      name: t.nonTerminalName,
      idx: t.idx
    };
    return typeof t.label == "string" && (r.label = t.label), r;
  } else {
    if (t instanceof lt)
      return {
        type: "Alternative",
        definition: e(t.definition)
      };
    if (t instanceof Ve)
      return {
        type: "Option",
        idx: t.idx,
        definition: e(t.definition)
      };
    if (t instanceof ht)
      return {
        type: "RepetitionMandatory",
        idx: t.idx,
        definition: e(t.definition)
      };
    if (t instanceof yt)
      return {
        type: "RepetitionMandatoryWithSeparator",
        idx: t.idx,
        separator: Uo(new $e({ terminalType: t.separator })),
        definition: e(t.definition)
      };
    if (t instanceof ut)
      return {
        type: "RepetitionWithSeparator",
        idx: t.idx,
        separator: Uo(new $e({ terminalType: t.separator })),
        definition: e(t.definition)
      };
    if (t instanceof Pe)
      return {
        type: "Repetition",
        idx: t.idx,
        definition: e(t.definition)
      };
    if (t instanceof ct)
      return {
        type: "Alternation",
        idx: t.idx,
        definition: e(t.definition)
      };
    if (t instanceof $e) {
      const r = {
        type: "Terminal",
        name: t.terminalType.name,
        label: Pg(t.terminalType),
        idx: t.idx
      };
      typeof t.label == "string" && (r.terminalLabel = t.label);
      const a = t.terminalType.PATTERN;
      return t.terminalType.PATTERN && (r.pattern = a instanceof RegExp ? a.source : a), r;
    } else {
      if (t instanceof Ds)
        return {
          type: "Rule",
          name: t.name,
          orgText: t.orgText,
          definition: e(t.definition)
        };
      throw Error("non exhaustive match");
    }
  }
}
s(Uo, "serializeProduction");
function St(t) {
  return Object.fromEntries(Object.entries(t).filter(([, e]) => e !== void 0));
}
s(St, "pickOnlyDefined");
var sa, xs = (sa = class {
  visit(e) {
    const r = e;
    switch (r.constructor) {
      case et:
        return this.visitNonTerminal(r);
      case lt:
        return this.visitAlternative(r);
      case Ve:
        return this.visitOption(r);
      case ht:
        return this.visitRepetitionMandatory(r);
      case yt:
        return this.visitRepetitionMandatoryWithSeparator(r);
      case ut:
        return this.visitRepetitionWithSeparator(r);
      case Pe:
        return this.visitRepetition(r);
      case ct:
        return this.visitAlternation(r);
      case $e:
        return this.visitTerminal(r);
      case Ds:
        return this.visitRule(r);
      /* c8 ignore next 2 */
      default:
        throw Error("non exhaustive match");
    }
  }
  /* c8 ignore next */
  visitNonTerminal(e) {
  }
  /* c8 ignore next */
  visitAlternative(e) {
  }
  /* c8 ignore next */
  visitOption(e) {
  }
  /* c8 ignore next */
  visitRepetition(e) {
  }
  /* c8 ignore next */
  visitRepetitionMandatory(e) {
  }
  /* c8 ignore next 3 */
  visitRepetitionMandatoryWithSeparator(e) {
  }
  /* c8 ignore next */
  visitRepetitionWithSeparator(e) {
  }
  /* c8 ignore next */
  visitAlternation(e) {
  }
  /* c8 ignore next */
  visitTerminal(e) {
  }
  /* c8 ignore next */
  visitRule(e) {
  }
}, s(sa, "GAstVisitor"), sa);
function Ng(t) {
  return t instanceof lt || t instanceof Ve || t instanceof Pe || t instanceof ht || t instanceof yt || t instanceof ut || t instanceof $e || t instanceof Ds;
}
s(Ng, "isSequenceProd");
function Xo(t, e = []) {
  return t instanceof Ve || t instanceof Pe || t instanceof ut ? !0 : t instanceof ct ? t.definition.some((a) => Xo(a, e)) : t instanceof et && e.includes(t) ? !1 : t instanceof jt ? (t instanceof et && e.push(t), t.definition.every((a) => Xo(a, e))) : !1;
}
s(Xo, "isOptionalProd");
function Og(t) {
  return t instanceof ct;
}
s(Og, "isBranchingProd");
function Ct(t) {
  if (t instanceof et)
    return "SUBRULE";
  if (t instanceof Ve)
    return "OPTION";
  if (t instanceof ct)
    return "OR";
  if (t instanceof ht)
    return "AT_LEAST_ONE";
  if (t instanceof yt)
    return "AT_LEAST_ONE_SEP";
  if (t instanceof ut)
    return "MANY_SEP";
  if (t instanceof Pe)
    return "MANY";
  if (t instanceof $e)
    return "CONSUME";
  throw Error("non exhaustive match");
}
s(Ct, "getProductionDslName");
var oa, Vu = (oa = class {
  walk(e, r = []) {
    e.definition.forEach((a, n) => {
      const i = e.definition.slice(n + 1);
      if (a instanceof et)
        this.walkProdRef(a, i, r);
      else if (a instanceof $e)
        this.walkTerminal(a, i, r);
      else if (a instanceof lt)
        this.walkFlat(a, i, r);
      else if (a instanceof Ve)
        this.walkOption(a, i, r);
      else if (a instanceof ht)
        this.walkAtLeastOne(a, i, r);
      else if (a instanceof yt)
        this.walkAtLeastOneSep(a, i, r);
      else if (a instanceof ut)
        this.walkManySep(a, i, r);
      else if (a instanceof Pe)
        this.walkMany(a, i, r);
      else if (a instanceof ct)
        this.walkOr(a, i, r);
      else
        throw Error("non exhaustive match");
    });
  }
  walkTerminal(e, r, a) {
  }
  walkProdRef(e, r, a) {
  }
  walkFlat(e, r, a) {
    const n = r.concat(a);
    this.walk(e, n);
  }
  walkOption(e, r, a) {
    const n = r.concat(a);
    this.walk(e, n);
  }
  walkAtLeastOne(e, r, a) {
    const n = [
      new Ve({ definition: e.definition })
    ].concat(r, a);
    this.walk(e, n);
  }
  walkAtLeastOneSep(e, r, a) {
    const n = ip(e, r, a);
    this.walk(e, n);
  }
  walkMany(e, r, a) {
    const n = [
      new Ve({ definition: e.definition })
    ].concat(r, a);
    this.walk(e, n);
  }
  walkManySep(e, r, a) {
    const n = ip(e, r, a);
    this.walk(e, n);
  }
  walkOr(e, r, a) {
    const n = r.concat(a);
    e.definition.forEach((i) => {
      const o = new lt({ definition: [i] });
      this.walk(o, n);
    });
  }
}, s(oa, "RestWalker"), oa);
function ip(t, e, r) {
  return [
    new Ve({
      definition: [
        new $e({ terminalType: t.separator })
      ].concat(t.definition)
    })
  ].concat(e, r);
}
s(ip, "restForRepetitionWithSeparator");
function Gs(t) {
  if (t instanceof et)
    return Gs(t.referencedRule);
  if (t instanceof $e)
    return Dg(t);
  if (Ng(t))
    return Mg(t);
  if (Og(t))
    return Lg(t);
  throw Error("non exhaustive match");
}
s(Gs, "first");
function Mg(t) {
  let e = [];
  const r = t.definition;
  let a = 0, n = r.length > a, i, o = !0;
  for (; n && o; )
    i = r[a], o = Xo(i), e = e.concat(Gs(i)), a = a + 1, n = r.length > a;
  return [...new Set(e)];
}
s(Mg, "firstForSequence");
function Lg(t) {
  const e = t.definition.map((r) => Gs(r));
  return [...new Set(e.flat())];
}
s(Lg, "firstForBranching");
function Dg(t) {
  return [t.terminalType];
}
s(Dg, "firstForTerminal");
var xg = "_~IN~_", la, HC = (la = class extends Vu {
  constructor(e) {
    super(), this.topProd = e, this.follows = {};
  }
  startWalking() {
    return this.walk(this.topProd), this.follows;
  }
  walkTerminal(e, r, a) {
  }
  walkProdRef(e, r, a) {
    const n = Fg(e.referencedRule, e.idx) + this.topProd.name, i = r.concat(a), o = new lt({ definition: i }), u = Gs(o);
    this.follows[n] = u;
  }
}, s(la, "ResyncFollowsWalker"), la);
function Gg(t) {
  const e = {};
  return t.forEach((r) => {
    const a = new HC(r).startWalking();
    Object.assign(e, a);
  }), e;
}
s(Gg, "computeAllProdsFollows");
function Fg(t, e) {
  return t.name + e + xg;
}
s(Fg, "buildBetweenProdsFollowPrefix");
var ru = {}, YC = new ug();
function Fs(t) {
  const e = t.toString();
  if (ru.hasOwnProperty(e))
    return ru[e];
  {
    const r = YC.pattern(e);
    return ru[e] = r, r;
  }
}
s(Fs, "getRegExpAst");
function jg() {
  ru = {};
}
s(jg, "clearRegExpParserCache");
var zg = "Complement Sets are not supported for first char optimization", bu = `Unable to use "first char" lexer optimizations:
`;
function Ug(t, e = !1) {
  try {
    const r = Fs(t);
    return _u(r.value, {}, r.flags.ignoreCase);
  } catch (r) {
    if (r.message === zg)
      e && bd(`${bu}	Unable to optimize: < ${t.toString()} >
	Complement Sets cannot be automatically optimized.
	This will disable the lexer's first char optimizations.
	See: https://chevrotain.io/docs/guide/resolving_lexer_errors.html#COMPLEMENT for details.`);
    else {
      let a = "";
      e && (a = `
	This will disable the lexer's first char optimizations.
	See: https://chevrotain.io/docs/guide/resolving_lexer_errors.html#REGEXP_PARSING for details.`), Cu(`${bu}
	Failed parsing: < ${t.toString()} >
	Using the @chevrotain/regexp-to-ast library
	Please open an issue at: https://github.com/chevrotain/chevrotain/issues` + a);
    }
  }
  return [];
}
s(Ug, "getOptimizedStartCodesIndices");
function _u(t, e, r) {
  switch (t.type) {
    case "Disjunction":
      for (let n = 0; n < t.value.length; n++)
        _u(t.value[n], e, r);
      break;
    case "Alternative":
      const a = t.value;
      for (let n = 0; n < a.length; n++) {
        const i = a[n];
        switch (i.type) {
          case "EndAnchor":
          // A group back reference cannot affect potential starting char.
          // because if a back reference is the first production than automatically
          // the group being referenced has had to come BEFORE so its codes have already been added
          case "GroupBackReference":
          // assertions do not affect potential starting codes
          case "Lookahead":
          case "NegativeLookahead":
          case "Lookbehind":
          case "NegativeLookbehind":
          case "StartAnchor":
          case "WordBoundary":
          case "NonWordBoundary":
            continue;
        }
        const o = i;
        switch (o.type) {
          case "Character":
            Lo(o.value, e, r);
            break;
          case "Set":
            if (o.complement === !0)
              throw Error(zg);
            o.value.forEach((l) => {
              if (typeof l == "number")
                Lo(l, e, r);
              else {
                const c = l;
                if (r === !0)
                  for (let f = c.from; f <= c.to; f++)
                    Lo(f, e, r);
                else {
                  for (let f = c.from; f <= c.to && f < xo; f++)
                    Lo(f, e, r);
                  if (c.to >= xo) {
                    const f = c.from >= xo ? c.from : xo, p = c.to, h = tr(f), y = tr(p);
                    for (let A = h; A <= y; A++)
                      e[A] = A;
                  }
                }
              }
            });
            break;
          case "Group":
            _u(o.value, e, r);
            break;
          /* istanbul ignore next */
          default:
            throw Error("Non Exhaustive Match");
        }
        const u = o.quantifier !== void 0 && o.quantifier.atLeast === 0;
        if (
          // A group may be optional due to empty contents /(?:)/
          // or if everything inside it is optional /((a)?)/
          o.type === "Group" && Su(o) === !1 || // If this term is not a group it may only be optional if it has an optional quantifier
          o.type !== "Group" && u === !1
        )
          break;
      }
      break;
    /* istanbul ignore next */
    default:
      throw Error("non exhaustive match!");
  }
  return Object.values(e);
}
s(_u, "firstCharOptimizedIndices");
function Lo(t, e, r) {
  const a = tr(t);
  e[a] = a, r === !0 && Bg(t, e);
}
s(Lo, "addOptimizedIdxToResult");
function Bg(t, e) {
  const r = String.fromCharCode(t), a = r.toUpperCase();
  if (a !== r) {
    const n = tr(a.charCodeAt(0));
    e[n] = n;
  } else {
    const n = r.toLowerCase();
    if (n !== r) {
      const i = tr(n.charCodeAt(0));
      e[i] = i;
    }
  }
}
s(Bg, "handleIgnoreCase");
function sp(t, e) {
  return t.value.find((r) => {
    if (typeof r == "number")
      return e.includes(r);
    {
      const a = r;
      return e.find((n) => a.from <= n && n <= a.to) !== void 0;
    }
  });
}
s(sp, "findCode");
function Su(t) {
  const e = t.quantifier;
  return e && e.atLeast === 0 ? !0 : t.value ? Array.isArray(t.value) ? t.value.every(Su) : Su(t.value) : !1;
}
s(Su, "isWholeOptional");
var ua, XC = (ua = class extends zu {
  constructor(e) {
    super(), this.targetCharCodes = e, this.found = !1;
  }
  visitChildren(e) {
    if (this.found !== !0) {
      switch (e.type) {
        case "Lookahead":
          this.visitLookahead(e);
          return;
        case "NegativeLookahead":
          this.visitNegativeLookahead(e);
          return;
        case "Lookbehind":
          this.visitLookbehind(e);
          return;
        case "NegativeLookbehind":
          this.visitNegativeLookbehind(e);
          return;
      }
      super.visitChildren(e);
    }
  }
  visitCharacter(e) {
    this.targetCharCodes.includes(e.value) && (this.found = !0);
  }
  visitSet(e) {
    e.complement ? sp(e, this.targetCharCodes) === void 0 && (this.found = !0) : sp(e, this.targetCharCodes) !== void 0 && (this.found = !0);
  }
}, s(ua, "CharCodeFinder"), ua);
function Ku(t, e) {
  if (e instanceof RegExp) {
    const r = Fs(e), a = new XC(t);
    return a.visit(r), a.found;
  } else {
    for (const r of e) {
      const a = r.charCodeAt(0);
      if (t.includes(a))
        return !0;
    }
    return !1;
  }
}
s(Ku, "canMatchCharCode");
var Ur = "PATTERN", Do = "defaultMode", Al = "modes", op = 0, nu = 1, lp = 2, up = 3;
function Vg(t, e) {
  e = Object.assign({ safeMode: !1, positionTracking: "full", lineTerminatorCharacters: ["\r", `
`], tracer: /* @__PURE__ */ s((g, E) => E(), "tracer") }, e);
  const r = e.tracer;
  r("initCharCodeToOptimizedIndexMap", () => {
    fv();
  });
  let a;
  r("Reject Lexer.NA", () => {
    a = t.filter((g) => g[Ur] !== ot.NA);
  });
  let n = !1, i;
  r("Transform Patterns", () => {
    n = !1, i = a.map((g) => {
      const E = g[Ur];
      if (E instanceof RegExp) {
        const _ = E.source;
        return _.length === 1 && // only these regExp meta characters which can appear in a length one regExp
        _ !== "^" && _ !== "$" && _ !== "." && !E.ignoreCase ? _ : _.length === 2 && _[0] === "\\" && // not a meta character
        ![
          "d",
          "D",
          "s",
          "S",
          "t",
          "r",
          "n",
          "t",
          "0",
          "c",
          "b",
          "B",
          "f",
          "v",
          "w",
          "W"
        ].includes(_[1]) ? _[1] : cp(E);
      } else {
        if (typeof E == "function")
          return n = !0, { exec: E };
        if (typeof E == "object")
          return n = !0, E;
        if (typeof E == "string") {
          if (E.length === 1)
            return E;
          {
            const _ = E.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&"), P = new RegExp(_);
            return cp(P);
          }
        } else
          throw Error("non exhaustive match");
      }
    });
  });
  let o, u, l, c, f;
  r("misc mapping", () => {
    o = a.map((g) => g.tokenTypeIdx), u = a.map((g) => {
      const E = g.GROUP;
      if (E !== ot.SKIPPED) {
        if (typeof E == "string")
          return E;
        if (E === void 0)
          return !1;
        throw Error("non exhaustive match");
      }
    }), l = a.map((g) => {
      const E = g.LONGER_ALT;
      if (E)
        return Array.isArray(E) ? E.map((P) => a.indexOf(P)) : [a.indexOf(E)];
    }), c = a.map((g) => g.PUSH_MODE), f = a.map((g) => Object.hasOwn(g, "POP_MODE"));
  });
  let p;
  r("Line Terminator Handling", () => {
    const g = Id(e.lineTerminatorCharacters);
    p = a.map((E) => !1), e.positionTracking !== "onlyOffset" && (p = a.map((E) => Object.hasOwn(E, "LINE_BREAKS") ? !!E.LINE_BREAKS : Pd(E, g) === !1 && Ku(g, E.PATTERN)));
  });
  let h, y, A, v;
  r("Misc Mapping #2", () => {
    h = a.map(wd), y = i.map(uv), A = a.reduce((g, E) => {
      const _ = E.GROUP;
      return typeof _ == "string" && _ !== ot.SKIPPED && (g[_] = []), g;
    }, {}), v = i.map((g, E) => {
      const _ = u[E] === void 0 && l[E] === void 0 ? Kg(a[E].PATTERN) : void 0;
      return {
        pattern: i[E],
        asciiClass: _,
        longerAlt: l[E],
        canLineTerminator: p[E],
        matchType: _ !== void 0 ? up : y[E] !== !1 ? op : h[E] ? nu : lp,
        short: y[E],
        group: u[E],
        push: c[E],
        pop: f[E],
        tokenTypeIdx: o[E],
        tokenType: a[E]
      };
    });
  });
  let R = !0, m = [];
  return e.safeMode || r("First Char Optimization", () => {
    m = a.reduce((g, E, _) => {
      if (typeof E.PATTERN == "string") {
        const P = E.PATTERN.charCodeAt(0), F = tr(P);
        au(g, F, v[_]);
      } else if (Array.isArray(E.START_CHARS_HINT)) {
        let P;
        E.START_CHARS_HINT.forEach((F) => {
          const W = typeof F == "string" ? F.charCodeAt(0) : F, le = tr(W);
          P !== le && (P = le, au(g, le, v[_]));
        });
      } else if (E.PATTERN instanceof RegExp)
        if (E.PATTERN.unicode)
          R = !1, e.ensureOptimizations && Cu(`${bu}	Unable to analyze < ${E.PATTERN.toString()} > pattern.
	The regexp unicode flag is not currently supported by the regexp-to-ast library.
	This will disable the lexer's first char optimizations.
	For details See: https://chevrotain.io/docs/guide/resolving_lexer_errors.html#UNICODE_OPTIMIZE`);
        else {
          const P = Ug(E.PATTERN, e.ensureOptimizations);
          P.length === 0 && (R = !1), P.forEach((F) => {
            au(g, F, v[_]);
          });
        }
      else
        e.ensureOptimizations && Cu(`${bu}	TokenType: <${E.name}> is using a custom token pattern without providing <start_chars_hint> parameter.
	This will disable the lexer's first char optimizations.
	For details See: https://chevrotain.io/docs/guide/resolving_lexer_errors.html#CUSTOM_OPTIMIZE`), R = !1;
      return g;
    }, []);
  }), {
    emptyGroups: A,
    patternIdxToConfig: v,
    charCodeToPatternIdxToConfig: m,
    hasCustom: n,
    canBeOptimized: R
  };
}
s(Vg, "analyzeTokenTypes");
function Kg(t) {
  var e, r;
  if (!(t instanceof RegExp) || t.flags !== "")
    return;
  let a;
  try {
    a = Fs(t);
  } catch {
    return;
  }
  if (a.value.value.length !== 1 || a.value.value[0].value.length !== 1)
    return;
  let n = a.value.value[0].value[0], i;
  for (; n.type === "Group"; ) {
    if (n.capturing || n.quantifier !== void 0 && i !== void 0 || n.value.value.length !== 1 || n.value.value[0].value.length !== 1)
      return;
    i = (e = n.quantifier) !== null && e !== void 0 ? e : i, n = n.value.value[0].value[0];
  }
  if (n.type !== "Set" || n.complement || n.quantifier !== void 0 && i !== void 0 || (i = (r = n.quantifier) !== null && r !== void 0 ? r : i, (i == null ? void 0 : i.atLeast) !== 1 || i.atMost !== 1 / 0 || !i.greedy))
    return;
  const o = new Uint8Array(128);
  for (const u of n.value) {
    const l = typeof u == "number" ? u : u.from, c = typeof u == "number" ? u : u.to;
    if (l < 0 || c >= o.length)
      return;
    o.fill(1, l, c + 1);
  }
  return o;
}
s(Kg, "getAsciiClass");
function Wg(t, e) {
  let r = [];
  const a = Hg(t);
  r = r.concat(a.errors);
  const n = Yg(a.valid), i = n.valid;
  return r = r.concat(n.errors), r = r.concat(qg(i)), r = r.concat(tv(i)), r = r.concat(rv(i, e)), r = r.concat(nv(i)), r;
}
s(Wg, "validatePatterns");
function qg(t) {
  let e = [];
  const r = t.filter((a) => a[Ur] instanceof RegExp);
  return e = e.concat(Xg(r)), e = e.concat(Zg(r)), e = e.concat(Qg(r)), e = e.concat(ev(r)), e = e.concat(Jg(r)), e;
}
s(qg, "validateRegExpPattern");
function Hg(t) {
  const e = t.filter((n) => !Object.hasOwn(n, Ur)), r = e.map((n) => ({
    message: "Token Type: ->" + n.name + "<- missing static 'PATTERN' property",
    type: Ie.MISSING_PATTERN,
    tokenTypes: [n]
  })), a = t.filter((n) => !e.includes(n));
  return { errors: r, valid: a };
}
s(Hg, "findMissingPatterns");
function Yg(t) {
  const e = t.filter((n) => {
    const i = n[Ur];
    return !(i instanceof RegExp) && typeof i != "function" && !Object.hasOwn(i, "exec") && typeof i != "string";
  }), r = e.map((n) => ({
    message: "Token Type: ->" + n.name + "<- static 'PATTERN' can only be a RegExp, a Function matching the {CustomPatternMatcherFunc} type or an Object matching the {ICustomPattern} interface.",
    type: Ie.INVALID_PATTERN,
    tokenTypes: [n]
  })), a = t.filter((n) => !e.includes(n));
  return { errors: r, valid: a };
}
s(Yg, "findInvalidPatterns");
var JC = /[^\\][$]/;
function Xg(t) {
  const n = class n extends zu {
    constructor() {
      super(...arguments), this.found = !1;
    }
    visitEndAnchor(o) {
      this.found = !0;
    }
  };
  s(n, "EndAnchorFinder");
  let e = n;
  return t.filter((i) => {
    const o = i.PATTERN;
    try {
      const u = Fs(o), l = new e();
      return l.visit(u), l.found;
    } catch {
      return JC.test(o.source);
    }
  }).map((i) => ({
    message: `Unexpected RegExp Anchor Error:
	Token Type: ->` + i.name + `<- static 'PATTERN' cannot contain end of input anchor '$'
	See chevrotain.io/docs/guide/resolving_lexer_errors.html#ANCHORS	for details.`,
    type: Ie.EOI_ANCHOR_FOUND,
    tokenTypes: [i]
  }));
}
s(Xg, "findEndOfInputAnchor");
function Jg(t) {
  return t.filter((a) => a.PATTERN.test("")).map((a) => ({
    message: "Token Type: ->" + a.name + "<- static 'PATTERN' must not match an empty string",
    type: Ie.EMPTY_MATCH_PATTERN,
    tokenTypes: [a]
  }));
}
s(Jg, "findEmptyMatchRegExps");
var ZC = /[^\\[][\^]|^\^/;
function Zg(t) {
  const n = class n extends zu {
    constructor() {
      super(...arguments), this.found = !1;
    }
    visitStartAnchor(o) {
      this.found = !0;
    }
  };
  s(n, "StartAnchorFinder");
  let e = n;
  return t.filter((i) => {
    const o = i.PATTERN;
    try {
      const u = Fs(o), l = new e();
      return l.visit(u), l.found;
    } catch {
      return ZC.test(o.source);
    }
  }).map((i) => ({
    message: `Unexpected RegExp Anchor Error:
	Token Type: ->` + i.name + `<- static 'PATTERN' cannot contain start of input anchor '^'
	See https://chevrotain.io/docs/guide/resolving_lexer_errors.html#ANCHORS	for details.`,
    type: Ie.SOI_ANCHOR_FOUND,
    tokenTypes: [i]
  }));
}
s(Zg, "findStartOfInputAnchor");
function Qg(t) {
  return t.filter((a) => {
    const n = a[Ur];
    return n instanceof RegExp && (n.multiline || n.global);
  }).map((a) => ({
    message: "Token Type: ->" + a.name + "<- static 'PATTERN' may NOT contain global('g') or multiline('m')",
    type: Ie.UNSUPPORTED_FLAGS_FOUND,
    tokenTypes: [a]
  }));
}
s(Qg, "findUnsupportedFlags");
function ev(t) {
  const e = [];
  let r = t.map((i) => t.reduce((o, u) => (i.PATTERN.source === u.PATTERN.source && !e.includes(u) && u.PATTERN !== ot.NA && (e.push(u), o.push(u)), o), []));
  return r = r.filter(Boolean), r.filter((i) => i.length > 1).map((i) => {
    const o = i.map((l) => l.name);
    return {
      message: `The same RegExp pattern ->${i[0].PATTERN}<-has been used in all of the following Token Types: ${o.join(", ")} <-`,
      type: Ie.DUPLICATE_PATTERNS_FOUND,
      tokenTypes: i
    };
  });
}
s(ev, "findDuplicatePatterns");
function tv(t) {
  return t.filter((a) => {
    if (!Object.hasOwn(a, "GROUP"))
      return !1;
    const n = a.GROUP;
    return n !== ot.SKIPPED && n !== ot.NA && typeof n != "string";
  }).map((a) => ({
    message: "Token Type: ->" + a.name + "<- static 'GROUP' can only be Lexer.SKIPPED/Lexer.NA/A String",
    type: Ie.INVALID_GROUP_TYPE_FOUND,
    tokenTypes: [a]
  }));
}
s(tv, "findInvalidGroupType");
function rv(t, e) {
  return t.filter((n) => n.PUSH_MODE !== void 0 && !e.includes(n.PUSH_MODE)).map((n) => ({
    message: `Token Type: ->${n.name}<- static 'PUSH_MODE' value cannot refer to a Lexer Mode ->${n.PUSH_MODE}<-which does not exist`,
    type: Ie.PUSH_MODE_DOES_NOT_EXIST,
    tokenTypes: [n]
  }));
}
s(rv, "findModesThatDoNotExist");
function nv(t) {
  const e = [], r = t.reduce((a, n, i) => {
    const o = n.PATTERN;
    return o === ot.NA || (typeof o == "string" ? a.push({ str: o, idx: i, tokenType: n }) : o instanceof RegExp && iv(o) && a.push({ str: o.source, idx: i, tokenType: n })), a;
  }, []);
  return t.forEach((a, n) => {
    r.forEach(({ str: i, idx: o, tokenType: u }) => {
      if (n < o && av(i, a.PATTERN)) {
        const l = `Token: ->${u.name}<- can never be matched.
Because it appears AFTER the Token Type ->${a.name}<-in the lexer's definition.
See https://chevrotain.io/docs/guide/resolving_lexer_errors.html#UNREACHABLE`;
        e.push({
          message: l,
          type: Ie.UNREACHABLE_PATTERN,
          tokenTypes: [a, u]
        });
      }
    });
  }), e;
}
s(nv, "findUnreachablePatterns");
function av(t, e) {
  if (e instanceof RegExp) {
    if (sv(e))
      return !1;
    const r = e.exec(t);
    return r !== null && r.index === 0;
  } else {
    if (typeof e == "function")
      return e(t, 0, [], {});
    if (Object.hasOwn(e, "exec"))
      return e.exec(t, 0, [], {});
    if (typeof e == "string")
      return e === t;
    throw Error("non exhaustive match");
  }
}
s(av, "tryToMatchStrToPattern");
function iv(t) {
  return [
    ".",
    "\\",
    "[",
    "]",
    "|",
    "^",
    "$",
    "(",
    ")",
    "?",
    "*",
    "+",
    "{"
  ].find((r) => t.source.indexOf(r) !== -1) === void 0;
}
s(iv, "noMetaChar");
function sv(t) {
  return /(\(\?=)|(\(\?!)|(\(\?<=)|(\(\?<!)/.test(t.source);
}
s(sv, "usesLookAheadOrBehind");
function cp(t) {
  const e = t.ignoreCase ? "iy" : "y";
  return new RegExp(`${t.source}`, e);
}
s(cp, "addStickyFlag");
function ov(t, e, r) {
  const a = [];
  return Object.hasOwn(t, Do) || a.push({
    message: "A MultiMode Lexer cannot be initialized without a <" + Do + `> property in its definition
`,
    type: Ie.MULTI_MODE_LEXER_WITHOUT_DEFAULT_MODE
  }), Object.hasOwn(t, Al) || a.push({
    message: "A MultiMode Lexer cannot be initialized without a <" + Al + `> property in its definition
`,
    type: Ie.MULTI_MODE_LEXER_WITHOUT_MODES_PROPERTY
  }), Object.hasOwn(t, Al) && Object.hasOwn(t, Do) && !Object.hasOwn(t.modes, t.defaultMode) && a.push({
    message: `A MultiMode Lexer cannot be initialized with a ${Do}: <${t.defaultMode}>which does not exist
`,
    type: Ie.MULTI_MODE_LEXER_DEFAULT_MODE_VALUE_DOES_NOT_EXIST
  }), Object.hasOwn(t, Al) && Object.keys(t.modes).forEach((n) => {
    const i = t.modes[n];
    i.forEach((o, u) => {
      o === void 0 ? a.push({
        message: `A Lexer cannot be initialized using an undefined Token Type. Mode:<${n}> at index: <${u}>
`,
        type: Ie.LEXER_DEFINITION_CANNOT_CONTAIN_UNDEFINED
      }) : Object.hasOwn(o, "LONGER_ALT") && (Array.isArray(o.LONGER_ALT) ? o.LONGER_ALT : [o.LONGER_ALT]).forEach((c) => {
        c !== void 0 && !i.includes(c) && a.push({
          message: `A MultiMode Lexer cannot be initialized with a longer_alt <${c.name}> on token <${o.name}> outside of mode <${n}>
`,
          type: Ie.MULTI_MODE_LEXER_LONGER_ALT_NOT_IN_CURRENT_MODE
        });
      });
    });
  }), a;
}
s(ov, "performRuntimeChecks");
function lv(t, e, r) {
  const a = [];
  let n = !1;
  const o = Object.values(t.modes || {}).flat().filter(Boolean).filter((l) => l[Ur] !== ot.NA), u = Id(r);
  return e && o.forEach((l) => {
    const c = Pd(l, u);
    if (c !== !1) {
      const p = {
        message: cv(l, c),
        type: c.issue,
        tokenType: l
      };
      a.push(p);
    } else
      Object.hasOwn(l, "LINE_BREAKS") ? l.LINE_BREAKS === !0 && (n = !0) : Ku(u, l.PATTERN) && (n = !0);
  }), e && !n && a.push({
    message: `Warning: No LINE_BREAKS Found.
	This Lexer has been defined to track line and column information,
	But none of the Token Types can be identified as matching a line terminator.
	See https://chevrotain.io/docs/guide/resolving_lexer_errors.html#LINE_BREAKS 
	for details.`,
    type: Ie.NO_LINE_BREAKS_FLAGS
  }), a;
}
s(lv, "performWarningRuntimeChecks");
function wd(t) {
  const e = t.PATTERN;
  if (e instanceof RegExp)
    return !1;
  if (typeof e == "function")
    return !0;
  if (Object.hasOwn(e, "exec"))
    return !0;
  if (typeof e == "string")
    return !1;
  throw Error("non exhaustive match");
}
s(wd, "isCustomPattern");
function uv(t) {
  return typeof t == "string" && t.length === 1 ? t.charCodeAt(0) : !1;
}
s(uv, "isShortPattern");
var QC = {
  // implements /\n|\r\n?/g.test
  test: /* @__PURE__ */ s(function(t) {
    const e = t.length;
    for (let r = this.lastIndex; r < e; r++) {
      const a = t.charCodeAt(r);
      if (a === 10)
        return this.lastIndex = r + 1, !0;
      if (a === 13)
        return t.charCodeAt(r + 1) === 10 ? this.lastIndex = r + 2 : this.lastIndex = r + 1, !0;
    }
    return !1;
  }, "test"),
  lastIndex: 0
};
function Pd(t, e) {
  if (Object.hasOwn(t, "LINE_BREAKS"))
    return !1;
  if (t.PATTERN instanceof RegExp) {
    try {
      Ku(e, t.PATTERN);
    } catch (r) {
      return {
        issue: Ie.IDENTIFY_TERMINATOR,
        errMsg: r.message
      };
    }
    return !1;
  } else {
    if (typeof t.PATTERN == "string")
      return !1;
    if (wd(t))
      return { issue: Ie.CUSTOM_LINE_BREAK };
    throw Error("non exhaustive match");
  }
}
s(Pd, "checkLineBreaksIssues");
function cv(t, e) {
  if (e.issue === Ie.IDENTIFY_TERMINATOR)
    return `Warning: unable to identify line terminator usage in pattern.
	The problem is in the <${t.name}> Token Type
	 Root cause: ${e.errMsg}.
	For details See: https://chevrotain.io/docs/guide/resolving_lexer_errors.html#IDENTIFY_TERMINATOR`;
  if (e.issue === Ie.CUSTOM_LINE_BREAK)
    return `Warning: A Custom Token Pattern should specify the <line_breaks> option.
	The problem is in the <${t.name}> Token Type
	For details See: https://chevrotain.io/docs/guide/resolving_lexer_errors.html#CUSTOM_LINE_BREAK`;
  throw Error("non exhaustive match");
}
s(cv, "buildLineBreakIssueMessage");
function Id(t) {
  return t.map((r) => typeof r == "string" ? r.charCodeAt(0) : r);
}
s(Id, "getCharCodes");
function au(t, e, r) {
  t[e] === void 0 ? t[e] = [r] : t[e].push(r);
}
s(au, "addToMapOfArrays");
var xo = 256, iu = [];
function tr(t) {
  return t < xo ? t : iu[t];
}
s(tr, "charCodeToOptimizedIndex");
function fv() {
  if (iu.length === 0) {
    iu = new Array(65536);
    for (let t = 0; t < 65536; t++)
      iu[t] = t > 255 ? 255 + ~~(t / 255) : t;
  }
}
s(fv, "initCharCodeToOptimizedIndexMap");
function js(t, e) {
  const r = t.tokenTypeIdx;
  return r === e.tokenTypeIdx ? !0 : e.isParent === !0 && e.categoryMatchesMap[r] === !0;
}
s(js, "tokenStructuredMatcher");
function Jo(t, e) {
  return t.tokenTypeIdx === e.tokenTypeIdx;
}
s(Jo, "tokenStructuredMatcherNoCategories");
var wm = 1, pv = {};
function zs(t) {
  const e = dv(t);
  mv(e), yv(e), hv(e), e.forEach((r) => {
    r.isParent = r.categoryMatches.length > 0;
  });
}
s(zs, "augmentTokenTypes");
function dv(t) {
  let e = [...t], r = t, a = !0;
  for (; a; ) {
    r = r.map((i) => i.CATEGORIES).flat().filter(Boolean);
    const n = r.filter((i) => !e.includes(i));
    e = e.concat(n), n.length === 0 ? a = !1 : r = n;
  }
  return e;
}
s(dv, "expandCategories");
function mv(t) {
  t.forEach((e) => {
    Nd(e) || (pv[wm] = e, e.tokenTypeIdx = wm++), fp(e) && !Array.isArray(e.CATEGORIES) && (e.CATEGORIES = [e.CATEGORIES]), fp(e) || (e.CATEGORIES = []), gv(e) || (e.categoryMatches = []), vv(e) || (e.categoryMatchesMap = {});
  });
}
s(mv, "assignTokenDefaultProps");
function hv(t) {
  t.forEach((e) => {
    e.categoryMatches = [], Object.keys(e.categoryMatchesMap).forEach((r) => {
      e.categoryMatches.push(pv[r].tokenTypeIdx);
    });
  });
}
s(hv, "assignCategoriesTokensProp");
function yv(t) {
  t.forEach((e) => {
    kd([], e);
  });
}
s(yv, "assignCategoriesMapProp");
function kd(t, e) {
  t.forEach((r) => {
    e.categoryMatchesMap[r.tokenTypeIdx] = !0;
  }), e.CATEGORIES.forEach((r) => {
    const a = t.concat(e);
    a.includes(r) || kd(a, r);
  });
}
s(kd, "singleAssignCategoriesToksMap");
function Nd(t) {
  return Object.hasOwn(t ?? {}, "tokenTypeIdx");
}
s(Nd, "hasShortKeyProperty");
function fp(t) {
  return Object.hasOwn(t ?? {}, "CATEGORIES");
}
s(fp, "hasCategoriesProperty");
function gv(t) {
  return Object.hasOwn(t ?? {}, "categoryMatches");
}
s(gv, "hasExtendingTokensTypesProperty");
function vv(t) {
  return Object.hasOwn(t ?? {}, "categoryMatchesMap");
}
s(vv, "hasExtendingTokensTypesMapProperty");
function Tv(t) {
  return Object.hasOwn(t ?? {}, "tokenTypeIdx");
}
s(Tv, "isTokenType");
var pp = {
  buildUnableToPopLexerModeMessage(t) {
    return `Unable to pop Lexer Mode after encountering Token ->${t.image}<- The Mode Stack is empty`;
  },
  buildUnexpectedCharactersMessage(t, e, r, a, n, i) {
    return `unexpected character: ->${t.charAt(e)}<- at offset: ${e}, skipped ${r} characters.`;
  }
}, Ie;
(function(t) {
  t[t.MISSING_PATTERN = 0] = "MISSING_PATTERN", t[t.INVALID_PATTERN = 1] = "INVALID_PATTERN", t[t.EOI_ANCHOR_FOUND = 2] = "EOI_ANCHOR_FOUND", t[t.UNSUPPORTED_FLAGS_FOUND = 3] = "UNSUPPORTED_FLAGS_FOUND", t[t.DUPLICATE_PATTERNS_FOUND = 4] = "DUPLICATE_PATTERNS_FOUND", t[t.INVALID_GROUP_TYPE_FOUND = 5] = "INVALID_GROUP_TYPE_FOUND", t[t.PUSH_MODE_DOES_NOT_EXIST = 6] = "PUSH_MODE_DOES_NOT_EXIST", t[t.MULTI_MODE_LEXER_WITHOUT_DEFAULT_MODE = 7] = "MULTI_MODE_LEXER_WITHOUT_DEFAULT_MODE", t[t.MULTI_MODE_LEXER_WITHOUT_MODES_PROPERTY = 8] = "MULTI_MODE_LEXER_WITHOUT_MODES_PROPERTY", t[t.MULTI_MODE_LEXER_DEFAULT_MODE_VALUE_DOES_NOT_EXIST = 9] = "MULTI_MODE_LEXER_DEFAULT_MODE_VALUE_DOES_NOT_EXIST", t[t.LEXER_DEFINITION_CANNOT_CONTAIN_UNDEFINED = 10] = "LEXER_DEFINITION_CANNOT_CONTAIN_UNDEFINED", t[t.SOI_ANCHOR_FOUND = 11] = "SOI_ANCHOR_FOUND", t[t.EMPTY_MATCH_PATTERN = 12] = "EMPTY_MATCH_PATTERN", t[t.NO_LINE_BREAKS_FLAGS = 13] = "NO_LINE_BREAKS_FLAGS", t[t.UNREACHABLE_PATTERN = 14] = "UNREACHABLE_PATTERN", t[t.IDENTIFY_TERMINATOR = 15] = "IDENTIFY_TERMINATOR", t[t.CUSTOM_LINE_BREAK = 16] = "CUSTOM_LINE_BREAK", t[t.MULTI_MODE_LEXER_LONGER_ALT_NOT_IN_CURRENT_MODE = 17] = "MULTI_MODE_LEXER_LONGER_ALT_NOT_IN_CURRENT_MODE";
})(Ie || (Ie = {}));
var Go = {
  deferDefinitionErrorsHandling: !1,
  positionTracking: "full",
  lineTerminatorsPattern: /\n|\r\n?/g,
  lineTerminatorCharacters: [`
`, "\r"],
  ensureOptimizations: !1,
  safeMode: !1,
  errorMessageProvider: pp,
  traceInitPerf: !1,
  skipValidations: !1,
  recoveryEnabled: !0
};
Object.freeze(Go);
var ca, ot = (ca = class {
  constructor(e, r = Go) {
    if (this.lexerDefinition = e, this.lexerDefinitionErrors = [], this.lexerDefinitionWarning = [], this.patternIdxToConfig = {}, this.charCodeToPatternIdxToConfig = {}, this.modes = [], this.emptyGroups = {}, this.cachedGroupKeys = [], this.trackStartLines = !0, this.trackEndLines = !0, this.hasCustom = !1, this.canModeBeOptimized = {}, this.TRACE_INIT = (n, i) => {
      if (this.traceInitPerf === !0) {
        this.traceInitIndent++;
        const o = new Array(this.traceInitIndent + 1).join("	");
        this.traceInitIndent < this.traceInitMaxIdent && console.log(`${o}--> <${n}>`);
        const { time: u, value: l } = _d(i), c = u > 10 ? console.warn : console.log;
        return this.traceInitIndent < this.traceInitMaxIdent && c(`${o}<-- <${n}> time: ${u}ms`), this.traceInitIndent--, l;
      } else
        return i();
    }, typeof r == "boolean")
      throw Error(`The second argument to the Lexer constructor is now an ILexerConfig Object.
a boolean 2nd argument is no longer supported`);
    this.config = Object.assign({}, Go, r);
    const a = this.config.traceInitPerf;
    a === !0 ? (this.traceInitMaxIdent = 1 / 0, this.traceInitPerf = !0) : typeof a == "number" && (this.traceInitMaxIdent = a, this.traceInitPerf = !0), this.traceInitIndent = -1, this.TRACE_INIT("Lexer Constructor", () => {
      let n, i = !0;
      this.TRACE_INIT("Lexer Config handling", () => {
        if (this.config.lineTerminatorsPattern === Go.lineTerminatorsPattern)
          this.config.lineTerminatorsPattern = QC;
        else if (this.config.lineTerminatorCharacters === Go.lineTerminatorCharacters)
          throw Error(`Error: Missing <lineTerminatorCharacters> property on the Lexer config.
	For details See: https://chevrotain.io/docs/guide/resolving_lexer_errors.html#MISSING_LINE_TERM_CHARS`);
        if (r.safeMode && r.ensureOptimizations)
          throw Error('"safeMode" and "ensureOptimizations" flags are mutually exclusive.');
        this.trackStartLines = /full|onlyStart/i.test(this.config.positionTracking), this.trackEndLines = /full/i.test(this.config.positionTracking), Array.isArray(e) ? n = {
          modes: { defaultMode: [...e] },
          defaultMode: Do
        } : (i = !1, n = Object.assign({}, e));
      }), this.config.skipValidations === !1 && (this.TRACE_INIT("performRuntimeChecks", () => {
        this.lexerDefinitionErrors = this.lexerDefinitionErrors.concat(ov(n, this.trackStartLines, this.config.lineTerminatorCharacters));
      }), this.TRACE_INIT("performWarningRuntimeChecks", () => {
        this.lexerDefinitionWarning = this.lexerDefinitionWarning.concat(lv(n, this.trackStartLines, this.config.lineTerminatorCharacters));
      })), n.modes = n.modes ? n.modes : {}, Object.entries(n.modes).forEach(([u, l]) => {
        n.modes[u] = l.filter((c) => c !== void 0);
      });
      const o = Object.keys(n.modes);
      if (Object.entries(n.modes).forEach(([u, l]) => {
        this.TRACE_INIT(`Mode: <${u}> processing`, () => {
          if (this.modes.push(u), this.config.skipValidations === !1 && this.TRACE_INIT("validatePatterns", () => {
            this.lexerDefinitionErrors = this.lexerDefinitionErrors.concat(Wg(l, o));
          }), this.lexerDefinitionErrors.length === 0) {
            zs(l);
            let c;
            this.TRACE_INIT("analyzeTokenTypes", () => {
              c = Vg(l, {
                lineTerminatorCharacters: this.config.lineTerminatorCharacters,
                positionTracking: r.positionTracking,
                ensureOptimizations: r.ensureOptimizations,
                safeMode: r.safeMode,
                tracer: this.TRACE_INIT
              });
            }), this.patternIdxToConfig[u] = c.patternIdxToConfig, this.charCodeToPatternIdxToConfig[u] = c.charCodeToPatternIdxToConfig, this.emptyGroups = Object.assign({}, this.emptyGroups, c.emptyGroups), this.hasCustom = c.hasCustom || this.hasCustom, this.canModeBeOptimized[u] = c.canBeOptimized;
          }
        });
      }), this.defaultMode = n.defaultMode, this.cachedGroupKeys = Object.keys(this.emptyGroups), this.lexerDefinitionErrors.length > 0 && !this.config.deferDefinitionErrorsHandling) {
        const l = this.lexerDefinitionErrors.map((c) => c.message).join(`-----------------------
`);
        throw new Error(`Errors detected in definition of Lexer:
` + l);
      }
      this.lexerDefinitionWarning.forEach((u) => {
        bd(u.message);
      }), this.TRACE_INIT("Choosing sub-methods implementations", () => {
        if (i && (this.handleModes = () => {
        }), this.trackStartLines === !1 && (this.computeNewColumn = (u) => u), this.trackEndLines === !1 && (this.updateTokenEndLineColumnLocation = () => {
        }), /full/i.test(this.config.positionTracking))
          this.createTokenInstance = this.createFullToken;
        else if (/onlyStart/i.test(this.config.positionTracking))
          this.createTokenInstance = this.createStartOnlyToken;
        else if (/onlyOffset/i.test(this.config.positionTracking))
          this.createTokenInstance = this.createOffsetOnlyToken;
        else
          throw Error(`Invalid <positionTracking> config option: "${this.config.positionTracking}"`);
        this.hasCustom ? (this.addToken = this.addTokenUsingPush, this.handlePayload = this.handlePayloadWithCustom) : (this.addToken = this.addTokenUsingMemberAccess, this.handlePayload = this.handlePayloadNoCustom);
      }), this.TRACE_INIT("Failed Optimization Warnings", () => {
        const u = Object.entries(this.canModeBeOptimized).reduce((l, [c, f]) => (f === !1 && l.push(c), l), []);
        if (r.ensureOptimizations && u.length > 0)
          throw Error(`Lexer Modes: < ${u.join(", ")} > cannot be optimized.
	 Disable the "ensureOptimizations" lexer config flag to silently ignore this and run the lexer in an un-optimized mode.
	 Or inspect the console log for details on how to resolve these issues.`);
      }), this.TRACE_INIT("clearRegExpParserCache", () => {
        jg();
      }), this.TRACE_INIT("toFastProperties", () => {
        Sd(this);
      });
    });
  }
  tokenize(e, r = this.defaultMode) {
    if (this.lexerDefinitionErrors.length > 0) {
      const n = this.lexerDefinitionErrors.map((i) => i.message).join(`-----------------------
`);
      throw new Error(`Unable to Tokenize because Errors detected in definition of Lexer:
` + n);
    }
    return this.tokenizeInternal(e, r);
  }
  // There is quite a bit of duplication between this and "tokenizeInternalLazy"
  // This is intentional due to performance considerations.
  // this method also used quite a bit of `!` none null assertions because it is too optimized
  // for `tsc` to always understand it is "safe"
  tokenizeInternal(e, r) {
    let a, n, i, o, u, l, c, f, p, h, y, A, v, R, m;
    const g = e, E = g.length;
    let _ = 0, P = 0;
    const F = this.hasCustom ? 0 : Math.floor(e.length / 10), W = new Array(F), le = [];
    let ge = this.trackStartLines ? 1 : void 0, X = this.trackStartLines ? 1 : void 0;
    const ve = {};
    for (let U = 0; U < this.cachedGroupKeys.length; U++)
      ve[this.cachedGroupKeys[U]] = [];
    const Le = this.trackStartLines, D = this.config.lineTerminatorsPattern;
    let N = 0, M = [], G = [];
    const S = [], I = [];
    Object.freeze(I);
    let T = !1;
    const w = /* @__PURE__ */ s((U) => {
      if (S.length === 1 && // if we have both a POP_MODE and a PUSH_MODE this is in-fact a "transition"
      // So no error should occur.
      U.tokenType.PUSH_MODE === void 0) {
        const Z = this.config.errorMessageProvider.buildUnableToPopLexerModeMessage(U);
        le.push({
          offset: U.startOffset,
          line: U.startLine,
          column: U.startColumn,
          length: U.image.length,
          message: Z
        });
      } else {
        S.pop();
        const Z = S.at(-1);
        M = this.patternIdxToConfig[Z], G = this.charCodeToPatternIdxToConfig[Z], N = M.length;
        const Q = this.canModeBeOptimized[Z] && this.config.safeMode === !1;
        G && Q ? T = !0 : T = !1;
      }
    }, "pop_mode");
    function k(U) {
      S.push(U), G = this.charCodeToPatternIdxToConfig[U], M = this.patternIdxToConfig[U], N = M.length;
      const Z = this.canModeBeOptimized[U] && this.config.safeMode === !1;
      G && Z ? T = !0 : T = !1;
    }
    s(k, "push_mode"), k.call(this, r);
    let b;
    const x = this.config.recoveryEnabled;
    for (; _ < E; ) {
      l = null, p = -1;
      const U = g.charCodeAt(_);
      let Z;
      if (T) {
        const ee = tr(U), ae = G[ee];
        Z = ae !== void 0 ? ae : I;
      } else
        Z = M;
      const Q = Z.length;
      for (a = 0; a < Q; a++) {
        b = Z[a];
        const ee = b.pattern;
        switch (c = null, b.matchType) {
          case op:
            U === b.short && (p = 1, l = ee);
            break;
          case nu:
            m = ee.exec(g, _, W, ve), m !== null ? (l = m[0], p = l.length, m.payload !== void 0 && (c = m.payload)) : l = null;
            break;
          case up: {
            const ae = b.asciiClass;
            if (ae[U] !== 1) {
              ee.lastIndex = 0;
              break;
            }
            let pe = _ + 1;
            for (; ae[g.charCodeAt(pe)] === 1; )
              pe++;
            p = pe - _, ee.lastIndex = pe;
            break;
          }
          case lp:
            ee.lastIndex = _, p = this.matchLength(ee, e, _);
            break;
        }
        if (p !== -1) {
          if (u = b.longerAlt, u !== void 0) {
            l = e.substring(_, _ + p);
            const ae = u.length;
            for (i = 0; i < ae; i++) {
              const pe = M[u[i]], ye = pe.pattern;
              if (f = null, pe.matchType === nu ? (m = ye.exec(g, _, W, ve), m !== null ? (o = m[0], m.payload !== void 0 && (f = m.payload)) : o = null) : (ye.lastIndex = _, o = this.match(ye, e, _)), o && o.length > l.length) {
                l = o, p = o.length, c = f, b = pe;
                break;
              }
            }
          }
          break;
        }
      }
      if (p !== -1) {
        if (h = b.group, h !== void 0 && (l = l !== null ? l : e.substring(_, _ + p), y = b.tokenTypeIdx, A = this.createTokenInstance(l, _, y, b.tokenType, ge, X, p), this.handlePayload(A, c), h === !1 ? P = this.addToken(W, P, A) : ve[h].push(A)), Le === !0 && b.canLineTerminator === !0) {
          let ee = 0, ae, pe;
          D.lastIndex = 0;
          do
            l = l !== null ? l : e.substring(_, _ + p), ae = D.test(l), ae === !0 && (pe = D.lastIndex - 1, ee++);
          while (ae === !0);
          ee !== 0 ? (ge = ge + ee, X = p - pe, this.updateTokenEndLineColumnLocation(A, h, pe, ee, ge, X, p)) : X = this.computeNewColumn(X, p);
        } else
          X = this.computeNewColumn(X, p);
        _ = _ + p, this.handleModes(b, w, k, A);
      } else {
        const ee = _, ae = ge, pe = X;
        let ye = x === !1;
        for (; ye === !1 && _ < E; )
          for (_++, n = 0; n < N; n++) {
            const De = M[n], Oe = De.pattern;
            switch (De.matchType) {
              case op:
                g.charCodeAt(_) === De.short && (ye = !0);
                break;
              case nu:
                ye = Oe.exec(g, _, W, ve) !== null;
                break;
              case up:
              case lp:
                Oe.lastIndex = _, ye = Oe.exec(e) !== null;
                break;
            }
            if (ye === !0)
              break;
          }
        if (v = _ - ee, X = this.computeNewColumn(X, v), R = this.config.errorMessageProvider.buildUnexpectedCharactersMessage(g, ee, v, ae, pe, S.at(-1)), le.push({
          offset: ee,
          line: ae,
          column: pe,
          length: v,
          message: R
        }), x === !1)
          break;
      }
    }
    return this.hasCustom || (W.length = P), {
      tokens: W,
      groups: ve,
      errors: le
    };
  }
  handleModes(e, r, a, n) {
    if (e.pop === !0) {
      const i = e.push;
      r(n), i !== void 0 && a.call(this, i);
    } else e.push !== void 0 && a.call(this, e.push);
  }
  // TODO: decrease this under 600 characters? inspect stripping comments option in TSC compiler
  updateTokenEndLineColumnLocation(e, r, a, n, i, o, u) {
    let l, c;
    r !== void 0 && (l = a === u - 1, c = l ? -1 : 0, n === 1 && l === !0 || (e.endLine = i + c, e.endColumn = o - 1 + -c));
  }
  computeNewColumn(e, r) {
    return e + r;
  }
  createOffsetOnlyToken(e, r, a, n) {
    return {
      image: e,
      startOffset: r,
      tokenTypeIdx: a,
      tokenType: n
    };
  }
  createStartOnlyToken(e, r, a, n, i, o) {
    return {
      image: e,
      startOffset: r,
      startLine: i,
      startColumn: o,
      tokenTypeIdx: a,
      tokenType: n
    };
  }
  createFullToken(e, r, a, n, i, o, u) {
    return {
      image: e,
      startOffset: r,
      endOffset: r + u - 1,
      startLine: i,
      endLine: i,
      startColumn: o,
      endColumn: o + u - 1,
      tokenTypeIdx: a,
      tokenType: n
    };
  }
  addTokenUsingPush(e, r, a) {
    return e.push(a), r;
  }
  addTokenUsingMemberAccess(e, r, a) {
    return e[r] = a, r++, r;
  }
  handlePayloadNoCustom(e, r) {
  }
  handlePayloadWithCustom(e, r) {
    r !== null && (e.payload = r);
  }
  match(e, r, a) {
    return e.test(r) === !0 ? r.substring(a, e.lastIndex) : null;
  }
  matchLength(e, r, a) {
    return e.test(r) === !0 ? e.lastIndex - a : -1;
  }
}, s(ca, "Lexer"), ca);
ot.SKIPPED = "This marks a skipped Token pattern, this means each token identified by it will be consumed and then thrown into oblivion, this can be used to for example to completely ignore whitespace.";
ot.NA = /NOT_APPLICABLE/;
function jr(t) {
  return Od(t) ? t.LABEL : t.name;
}
s(jr, "tokenLabel");
function Od(t) {
  return typeof t.LABEL == "string" && t.LABEL !== "";
}
s(Od, "hasTokenLabel");
var eb = "parent", Pm = "categories", Im = "label", km = "group", Nm = "push_mode", Om = "pop_mode", Mm = "longer_alt", Lm = "line_breaks", Dm = "start_chars_hint";
function Md(t) {
  return $v(t);
}
s(Md, "createToken");
function $v(t) {
  const e = t.pattern, r = {};
  if (r.name = t.name, e !== void 0 && (r.PATTERN = e), Object.hasOwn(t, eb))
    throw `The parent property is no longer supported.
See: https://github.com/chevrotain/chevrotain/issues/564#issuecomment-349062346 for details.`;
  return Object.hasOwn(t, Pm) && (r.CATEGORIES = t[Pm]), zs([r]), Object.hasOwn(t, Im) && (r.LABEL = t[Im]), Object.hasOwn(t, km) && (r.GROUP = t[km]), Object.hasOwn(t, Om) && (r.POP_MODE = t[Om]), Object.hasOwn(t, Nm) && (r.PUSH_MODE = t[Nm]), Object.hasOwn(t, Mm) && (r.LONGER_ALT = t[Mm]), Object.hasOwn(t, Lm) && (r.LINE_BREAKS = t[Lm]), Object.hasOwn(t, Dm) && (r.START_CHARS_HINT = t[Dm]), r;
}
s($v, "createTokenInternal");
var rr = Md({ name: "EOF", pattern: ot.NA });
zs([rr]);
function Wu(t, e, r, a, n, i, o, u) {
  return {
    image: e,
    startOffset: r,
    endOffset: a,
    startLine: n,
    endLine: i,
    startColumn: o,
    endColumn: u,
    tokenTypeIdx: t.tokenTypeIdx,
    tokenType: t
  };
}
s(Wu, "createTokenInstance");
function qu(t, e) {
  return js(t, e);
}
s(qu, "tokenMatcher");
var Gn = {
  buildMismatchTokenMessage({ expected: t, actual: e, previous: r, ruleName: a }) {
    return `Expecting ${Od(t) ? `--> ${jr(t)} <--` : `token of type --> ${t.name} <--`} but found --> '${e.image}' <--`;
  },
  buildNotAllInputParsedMessage({ firstRedundant: t, ruleName: e }) {
    return "Redundant input, expecting EOF but found: " + t.image;
  },
  buildNoViableAltMessage({ expectedPathsPerAlt: t, actual: e, previous: r, customUserDescription: a, ruleName: n }) {
    const i = "Expecting: ", u = `
but found: '` + e[0].image + "'";
    if (a)
      return i + a + u;
    {
      const p = `one of these possible Token sequences:
${t.reduce((h, y) => h.concat(y), []).map((h) => `[${h.map((y) => jr(y)).join(", ")}]`).map((h, y) => `  ${y + 1}. ${h}`).join(`
`)}`;
      return i + p + u;
    }
  },
  buildEarlyExitMessage({ expectedIterationPaths: t, actual: e, customUserDescription: r, ruleName: a }) {
    const n = "Expecting: ", o = `
but found: '` + e[0].image + "'";
    if (r)
      return n + r + o;
    {
      const l = `expecting at least one iteration which starts with one of these possible Token sequences::
  <${t.map((c) => `[${c.map((f) => jr(f)).join(",")}]`).join(" ,")}>`;
      return n + l + o;
    }
  }
};
Object.freeze(Gn);
var tb = {
  buildRuleNotFoundError(t, e) {
    return "Invalid grammar, reference to a rule which is not defined: ->" + e.nonTerminalName + `<-
inside top level rule: ->` + t.name + "<-";
  }
}, Fr = {
  buildDuplicateFoundError(t, e) {
    function r(f) {
      return f instanceof $e ? f.terminalType.name : f instanceof et ? f.nonTerminalName : "";
    }
    s(r, "getExtraProductionArgument");
    const a = t.name, n = e[0], i = n.idx, o = Ct(n), u = r(n), l = i > 0;
    let c = `->${o}${l ? i : ""}<- ${u ? `with argument: ->${u}<-` : ""}
                  appears more than once (${e.length} times) in the top level rule: ->${a}<-.                  
                  For further details see: https://chevrotain.io/docs/FAQ.html#NUMERICAL_SUFFIXES 
                  `;
    return c = c.replace(/[ \t]+/g, " "), c = c.replace(/\s\s+/g, `
`), c;
  },
  buildNamespaceConflictError(t) {
    return `Namespace conflict found in grammar.
The grammar has both a Terminal(Token) and a Non-Terminal(Rule) named: <${t.name}>.
To resolve this make sure each Terminal and Non-Terminal names are unique
This is easy to accomplish by using the convention that Terminal names start with an uppercase letter
and Non-Terminal names start with a lower case letter.`;
  },
  buildAlternationPrefixAmbiguityError(t) {
    const e = t.prefixPath.map((n) => jr(n)).join(", "), r = t.alternation.idx === 0 ? "" : t.alternation.idx;
    return `Ambiguous alternatives: <${t.ambiguityIndices.join(" ,")}> due to common lookahead prefix
in <OR${r}> inside <${t.topLevelRule.name}> Rule,
<${e}> may appears as a prefix path in all these alternatives.
See: https://chevrotain.io/docs/guide/resolving_grammar_errors.html#COMMON_PREFIX
For Further details.`;
  },
  buildAlternationAmbiguityError(t) {
    const e = t.alternation.idx === 0 ? "" : t.alternation.idx, r = t.prefixPath.length === 0;
    let a = `Ambiguous Alternatives Detected: <${t.ambiguityIndices.join(" ,")}> in <OR${e}> inside <${t.topLevelRule.name}> Rule,
`;
    if (r)
      a += `These alternatives are all empty (match no tokens), making them indistinguishable.
Only the last alternative may be empty.
`;
    else {
      const n = t.prefixPath.map((i) => jr(i)).join(", ");
      a += `<${n}> may appears as a prefix path in all these alternatives.
`;
    }
    return a += `See: https://chevrotain.io/docs/guide/resolving_grammar_errors.html#AMBIGUOUS_ALTERNATIVES
For Further details.`, a;
  },
  buildEmptyRepetitionError(t) {
    let e = Ct(t.repetition);
    return t.repetition.idx !== 0 && (e += t.repetition.idx), `The repetition <${e}> within Rule <${t.topLevelRule.name}> can never consume any tokens.
This could lead to an infinite loop.`;
  },
  // TODO: remove - `errors_public` from nyc.config.js exclude
  //       once this method is fully removed from this file
  buildTokenNameError(t) {
    return "deprecated";
  },
  buildEmptyAlternationError(t) {
    return `Ambiguous empty alternative: <${t.emptyChoiceIdx + 1}> in <OR${t.alternation.idx}> inside <${t.topLevelRule.name}> Rule.
Only the last alternative may be an empty alternative.`;
  },
  buildTooManyAlternativesError(t) {
    return `An Alternation cannot have more than 256 alternatives:
<OR${t.alternation.idx}> inside <${t.topLevelRule.name}> Rule.
 has ${t.alternation.definition.length + 1} alternatives.`;
  },
  buildLeftRecursionError(t) {
    const e = t.topLevelRule.name, r = t.leftRecursionPath.map((i) => i.name), a = `${e} --> ${r.concat([e]).join(" --> ")}`;
    return `Left Recursion found in grammar.
rule: <${e}> can be invoked from itself (directly or indirectly)
without consuming any Tokens. The grammar path that causes this is: 
 ${a}
 To fix this refactor your grammar to remove the left recursion.
see: https://en.wikipedia.org/wiki/LL_parser#Left_factoring.`;
  },
  // TODO: remove - `errors_public` from nyc.config.js exclude
  //       once this method is fully removed from this file
  buildInvalidRuleNameError(t) {
    return "deprecated";
  },
  buildDuplicateRuleNameError(t) {
    let e;
    return t.topLevelRule instanceof Ds ? e = t.topLevelRule.name : e = t.topLevelRule, `Duplicate definition, rule: ->${e}<- is already defined in the grammar: ->${t.grammarName}<-`;
  }
};
function Rv(t, e) {
  const r = new rb(t, e);
  return r.resolveRefs(), r.errors;
}
s(Rv, "resolveGrammar");
var fa, rb = (fa = class extends xs {
  constructor(e, r) {
    super(), this.nameToTopRule = e, this.errMsgProvider = r, this.errors = [];
  }
  resolveRefs() {
    Object.values(this.nameToTopRule).forEach((e) => {
      this.currTopLevel = e, e.accept(this);
    });
  }
  visitNonTerminal(e) {
    const r = this.nameToTopRule[e.nonTerminalName];
    if (r)
      e.referencedRule = r;
    else {
      const a = this.errMsgProvider.buildRuleNotFoundError(this.currTopLevel, e);
      this.errors.push({
        message: a,
        type: tt.UNRESOLVED_SUBRULE_REF,
        ruleName: this.currTopLevel.name,
        unresolvedRefName: e.nonTerminalName
      });
    }
  }
}, s(fa, "GastRefResolverVisitor"), fa), pa, nb = (pa = class extends Vu {
  constructor(e, r) {
    super(), this.topProd = e, this.path = r, this.possibleTokTypes = [], this.nextProductionName = "", this.nextProductionOccurrence = 0, this.found = !1, this.isAtEndOfPath = !1;
  }
  startWalking() {
    if (this.found = !1, this.path.ruleStack[0] !== this.topProd.name)
      throw Error("The path does not start with the walker's top Rule!");
    return this.ruleStack = [...this.path.ruleStack].reverse(), this.occurrenceStack = [...this.path.occurrenceStack].reverse(), this.ruleStack.pop(), this.occurrenceStack.pop(), this.updateExpectedNext(), this.walk(this.topProd), this.possibleTokTypes;
  }
  walk(e, r = []) {
    this.found || super.walk(e, r);
  }
  walkProdRef(e, r, a) {
    if (e.referencedRule.name === this.nextProductionName && e.idx === this.nextProductionOccurrence) {
      const n = r.concat(a);
      this.updateExpectedNext(), this.walk(e.referencedRule, n);
    }
  }
  updateExpectedNext() {
    this.ruleStack.length === 0 ? (this.nextProductionName = "", this.nextProductionOccurrence = 0, this.isAtEndOfPath = !0) : (this.nextProductionName = this.ruleStack.pop(), this.nextProductionOccurrence = this.occurrenceStack.pop());
  }
}, s(pa, "AbstractNextPossibleTokensWalker"), pa), da, ab = (da = class extends nb {
  constructor(e, r) {
    super(e, r), this.path = r, this.nextTerminalName = "", this.nextTerminalOccurrence = 0, this.nextTerminalName = this.path.lastTok.name, this.nextTerminalOccurrence = this.path.lastTokOccurrence;
  }
  walkTerminal(e, r, a) {
    if (this.isAtEndOfPath && e.terminalType.name === this.nextTerminalName && e.idx === this.nextTerminalOccurrence && !this.found) {
      const n = r.concat(a), i = new lt({ definition: n });
      this.possibleTokTypes = Gs(i), this.found = !0;
    }
  }
}, s(da, "NextAfterTokenWalker"), da), ma, Hu = (ma = class extends Vu {
  constructor(e, r) {
    super(), this.topRule = e, this.occurrence = r, this.result = {
      token: void 0,
      occurrence: void 0,
      isEndOfRule: void 0
    };
  }
  startWalking() {
    return this.walk(this.topRule), this.result;
  }
}, s(ma, "AbstractNextTerminalAfterProductionWalker"), ma), ha, ib = (ha = class extends Hu {
  walkMany(e, r, a) {
    if (e.idx === this.occurrence) {
      const n = r.concat(a)[0];
      this.result.isEndOfRule = n === void 0, n instanceof $e && (this.result.token = n.terminalType, this.result.occurrence = n.idx);
    } else
      super.walkMany(e, r, a);
  }
}, s(ha, "NextTerminalAfterManyWalker"), ha), ya, xm = (ya = class extends Hu {
  walkManySep(e, r, a) {
    if (e.idx === this.occurrence) {
      const n = r.concat(a)[0];
      this.result.isEndOfRule = n === void 0, n instanceof $e && (this.result.token = n.terminalType, this.result.occurrence = n.idx);
    } else
      super.walkManySep(e, r, a);
  }
}, s(ya, "NextTerminalAfterManySepWalker"), ya), ga, sb = (ga = class extends Hu {
  walkAtLeastOne(e, r, a) {
    if (e.idx === this.occurrence) {
      const n = r.concat(a)[0];
      this.result.isEndOfRule = n === void 0, n instanceof $e && (this.result.token = n.terminalType, this.result.occurrence = n.idx);
    } else
      super.walkAtLeastOne(e, r, a);
  }
}, s(ga, "NextTerminalAfterAtLeastOneWalker"), ga), va, Gm = (va = class extends Hu {
  walkAtLeastOneSep(e, r, a) {
    if (e.idx === this.occurrence) {
      const n = r.concat(a)[0];
      this.result.isEndOfRule = n === void 0, n instanceof $e && (this.result.token = n.terminalType, this.result.occurrence = n.idx);
    } else
      super.walkAtLeastOneSep(e, r, a);
  }
}, s(va, "NextTerminalAfterAtLeastOneSepWalker"), va);
function wu(t, e, r = []) {
  r = [...r];
  let a = [], n = 0;
  function i(u) {
    return u.concat(t.slice(n + 1));
  }
  s(i, "remainingPathWith");
  function o(u) {
    const l = wu(i(u), e, r);
    return a.concat(l);
  }
  for (s(o, "getAlternativesForProd"); r.length < e && n < t.length; ) {
    const u = t[n];
    if (u instanceof lt)
      return o(u.definition);
    if (u instanceof et)
      return o(u.definition);
    if (u instanceof Ve)
      a = o(u.definition);
    else if (u instanceof ht) {
      const l = u.definition.concat([
        new Pe({
          definition: u.definition
        })
      ]);
      return o(l);
    } else if (u instanceof yt) {
      const l = [
        new lt({ definition: u.definition }),
        new Pe({
          definition: [new $e({ terminalType: u.separator })].concat(u.definition)
        })
      ];
      return o(l);
    } else if (u instanceof ut) {
      const l = u.definition.concat([
        new Pe({
          definition: [new $e({ terminalType: u.separator })].concat(u.definition)
        })
      ]);
      a = o(l);
    } else if (u instanceof Pe) {
      const l = u.definition.concat([
        new Pe({
          definition: u.definition
        })
      ]);
      a = o(l);
    } else {
      if (u instanceof ct)
        return u.definition.forEach((l) => {
          l.definition.length !== 0 && (a = o(l.definition));
        }), a;
      if (u instanceof $e)
        r.push(u.terminalType);
      else
        throw Error("non exhaustive match");
    }
    n++;
  }
  return a.push({
    partialPath: r,
    suffixDef: t.slice(n)
  }), a;
}
s(wu, "possiblePathsFrom");
function Av(t, e, r, a) {
  const n = "EXIT_NONE_TERMINAL", i = [n], o = "EXIT_ALTERNATIVE";
  let u = !1;
  const l = e.length, c = l - a - 1, f = [], p = [];
  for (p.push({
    idx: -1,
    def: t,
    ruleStack: [],
    occurrenceStack: []
  }); p.length !== 0; ) {
    const h = p.pop();
    if (h === o) {
      u && p.at(-1).idx <= c && p.pop();
      continue;
    }
    const y = h.def, A = h.idx, v = h.ruleStack, R = h.occurrenceStack;
    if (y.length === 0)
      continue;
    const m = y[0];
    if (m === n) {
      const g = {
        idx: A,
        def: y.slice(1),
        ruleStack: v.slice(0, -1),
        occurrenceStack: R.slice(0, -1)
      };
      p.push(g);
    } else if (m instanceof $e)
      if (A < l - 1) {
        const g = A + 1, E = e[g];
        if (r(E, m.terminalType)) {
          const _ = {
            idx: g,
            def: y.slice(1),
            ruleStack: v,
            occurrenceStack: R
          };
          p.push(_);
        }
      } else if (A === l - 1)
        f.push({
          nextTokenType: m.terminalType,
          nextTokenOccurrence: m.idx,
          ruleStack: v,
          occurrenceStack: R
        }), u = !0;
      else
        throw Error("non exhaustive match");
    else if (m instanceof et) {
      const g = [...v];
      g.push(m.nonTerminalName);
      const E = [...R];
      E.push(m.idx);
      const _ = {
        idx: A,
        def: m.definition.concat(i, y.slice(1)),
        ruleStack: g,
        occurrenceStack: E
      };
      p.push(_);
    } else if (m instanceof Ve) {
      const g = {
        idx: A,
        def: y.slice(1),
        ruleStack: v,
        occurrenceStack: R
      };
      p.push(g), p.push(o);
      const E = {
        idx: A,
        def: m.definition.concat(y.slice(1)),
        ruleStack: v,
        occurrenceStack: R
      };
      p.push(E);
    } else if (m instanceof ht) {
      const g = new Pe({
        definition: m.definition,
        idx: m.idx
      }), E = m.definition.concat([g], y.slice(1)), _ = {
        idx: A,
        def: E,
        ruleStack: v,
        occurrenceStack: R
      };
      p.push(_);
    } else if (m instanceof yt) {
      const g = new $e({
        terminalType: m.separator
      }), E = new Pe({
        definition: [g].concat(m.definition),
        idx: m.idx
      }), _ = m.definition.concat([E], y.slice(1)), P = {
        idx: A,
        def: _,
        ruleStack: v,
        occurrenceStack: R
      };
      p.push(P);
    } else if (m instanceof ut) {
      const g = {
        idx: A,
        def: y.slice(1),
        ruleStack: v,
        occurrenceStack: R
      };
      p.push(g), p.push(o);
      const E = new $e({
        terminalType: m.separator
      }), _ = new Pe({
        definition: [E].concat(m.definition),
        idx: m.idx
      }), P = m.definition.concat([_], y.slice(1)), F = {
        idx: A,
        def: P,
        ruleStack: v,
        occurrenceStack: R
      };
      p.push(F);
    } else if (m instanceof Pe) {
      const g = {
        idx: A,
        def: y.slice(1),
        ruleStack: v,
        occurrenceStack: R
      };
      p.push(g), p.push(o);
      const E = new Pe({
        definition: m.definition,
        idx: m.idx
      }), _ = m.definition.concat([E], y.slice(1)), P = {
        idx: A,
        def: _,
        ruleStack: v,
        occurrenceStack: R
      };
      p.push(P);
    } else if (m instanceof ct)
      for (let g = m.definition.length - 1; g >= 0; g--) {
        const E = m.definition[g], _ = {
          idx: A,
          def: E.definition.concat(y.slice(1)),
          ruleStack: v,
          occurrenceStack: R
        };
        p.push(_), p.push(o);
      }
    else if (m instanceof lt)
      p.push({
        idx: A,
        def: m.definition.concat(y.slice(1)),
        ruleStack: v,
        occurrenceStack: R
      });
    else if (m instanceof Ds)
      p.push(Ev(m, A, v, R));
    else
      throw Error("non exhaustive match");
  }
  return f;
}
s(Av, "nextPossibleTokensAfter");
function Ev(t, e, r, a) {
  const n = [...r];
  n.push(t.name);
  const i = [...a];
  return i.push(1), {
    idx: e,
    def: t.definition,
    ruleStack: n,
    occurrenceStack: i
  };
}
s(Ev, "expandTopLevelRule");
var Ce;
(function(t) {
  t[t.OPTION = 0] = "OPTION", t[t.REPETITION = 1] = "REPETITION", t[t.REPETITION_MANDATORY = 2] = "REPETITION_MANDATORY", t[t.REPETITION_MANDATORY_WITH_SEPARATOR = 3] = "REPETITION_MANDATORY_WITH_SEPARATOR", t[t.REPETITION_WITH_SEPARATOR = 4] = "REPETITION_WITH_SEPARATOR", t[t.ALTERNATION = 5] = "ALTERNATION";
})(Ce || (Ce = {}));
function Yu(t) {
  if (t instanceof Ve || t === "Option")
    return Ce.OPTION;
  if (t instanceof Pe || t === "Repetition")
    return Ce.REPETITION;
  if (t instanceof ht || t === "RepetitionMandatory")
    return Ce.REPETITION_MANDATORY;
  if (t instanceof yt || t === "RepetitionMandatoryWithSeparator")
    return Ce.REPETITION_MANDATORY_WITH_SEPARATOR;
  if (t instanceof ut || t === "RepetitionWithSeparator")
    return Ce.REPETITION_WITH_SEPARATOR;
  if (t instanceof ct || t === "Alternation")
    return Ce.ALTERNATION;
  throw Error("non exhaustive match");
}
s(Yu, "getProdType");
function dp(t) {
  const { occurrence: e, rule: r, prodType: a, maxLookahead: n } = t, i = Yu(a);
  return i === Ce.ALTERNATION ? ml(e, r, n) : hl(e, r, i, n);
}
s(dp, "getLookaheadPaths");
function Cv(t, e, r, a, n, i) {
  const o = ml(t, e, r), u = Dd(o) ? Jo : js;
  return i(o, a, u, n);
}
s(Cv, "buildLookaheadFuncForOr");
function bv(t, e, r, a, n, i) {
  const o = hl(t, e, n, r), u = Dd(o) ? Jo : js;
  return i(o[0], u, a);
}
s(bv, "buildLookaheadFuncForOptionalProd");
function _v(t, e, r, a) {
  const n = t.length, i = t.every((o) => o.every((u) => u.length === 1));
  if (e)
    return function(o) {
      const u = o.map((l) => l.GATE);
      for (let l = 0; l < n; l++) {
        const c = t[l], f = c.length, p = u[l];
        if (!(p !== void 0 && p.call(this) === !1))
          e: for (let h = 0; h < f; h++) {
            const y = c[h], A = y.length;
            for (let v = 0; v < A; v++) {
              const R = this.LA_FAST(v + 1);
              if (r(R, y[v]) === !1)
                continue e;
            }
            return l;
          }
      }
    };
  if (i && !a) {
    const u = t.map((l) => l.flat()).reduce((l, c, f) => (c.forEach((p) => {
      p.tokenTypeIdx in l || (l[p.tokenTypeIdx] = f), p.categoryMatches.forEach((h) => {
        Object.hasOwn(l, h) || (l[h] = f);
      });
    }), l), {});
    return function() {
      const l = this.LA_FAST(1);
      return u[l.tokenTypeIdx];
    };
  } else
    return function() {
      for (let o = 0; o < n; o++) {
        const u = t[o], l = u.length;
        e: for (let c = 0; c < l; c++) {
          const f = u[c], p = f.length;
          for (let h = 0; h < p; h++) {
            const y = this.LA_FAST(h + 1);
            if (r(y, f[h]) === !1)
              continue e;
          }
          return o;
        }
      }
    };
}
s(_v, "buildAlternativesLookAheadFunc");
function Sv(t, e, r) {
  const a = t.every((i) => i.length === 1), n = t.length;
  if (a && !r) {
    const i = t.flat();
    if (i.length === 1 && i[0].categoryMatches.length === 0) {
      const u = i[0].tokenTypeIdx;
      return function() {
        return this.LA_FAST(1).tokenTypeIdx === u;
      };
    } else {
      const o = i.reduce((u, l, c) => (u[l.tokenTypeIdx] = !0, l.categoryMatches.forEach((f) => {
        u[f] = !0;
      }), u), []);
      return function() {
        const u = this.LA_FAST(1);
        return o[u.tokenTypeIdx] === !0;
      };
    }
  } else
    return function() {
      e: for (let i = 0; i < n; i++) {
        const o = t[i], u = o.length;
        for (let l = 0; l < u; l++) {
          const c = this.LA_FAST(l + 1);
          if (e(c, o[l]) === !1)
            continue e;
        }
        return !0;
      }
      return !1;
    };
}
s(Sv, "buildSingleAlternativeLookaheadFunction");
var Ta, ob = (Ta = class extends Vu {
  constructor(e, r, a) {
    super(), this.topProd = e, this.targetOccurrence = r, this.targetProdType = a;
  }
  startWalking() {
    return this.walk(this.topProd), this.restDef;
  }
  checkIsTarget(e, r, a, n) {
    return e.idx === this.targetOccurrence && this.targetProdType === r ? (this.restDef = a.concat(n), !0) : !1;
  }
  walkOption(e, r, a) {
    this.checkIsTarget(e, Ce.OPTION, r, a) || super.walkOption(e, r, a);
  }
  walkAtLeastOne(e, r, a) {
    this.checkIsTarget(e, Ce.REPETITION_MANDATORY, r, a) || super.walkOption(e, r, a);
  }
  walkAtLeastOneSep(e, r, a) {
    this.checkIsTarget(e, Ce.REPETITION_MANDATORY_WITH_SEPARATOR, r, a) || super.walkOption(e, r, a);
  }
  walkMany(e, r, a) {
    this.checkIsTarget(e, Ce.REPETITION, r, a) || super.walkOption(e, r, a);
  }
  walkManySep(e, r, a) {
    this.checkIsTarget(e, Ce.REPETITION_WITH_SEPARATOR, r, a) || super.walkOption(e, r, a);
  }
}, s(Ta, "RestDefinitionFinderWalker"), Ta), $a, wv = ($a = class extends xs {
  constructor(e, r, a) {
    super(), this.targetOccurrence = e, this.targetProdType = r, this.targetRef = a, this.result = [];
  }
  checkIsTarget(e, r) {
    e.idx === this.targetOccurrence && this.targetProdType === r && (this.targetRef === void 0 || e === this.targetRef) && (this.result = e.definition);
  }
  visitOption(e) {
    this.checkIsTarget(e, Ce.OPTION);
  }
  visitRepetition(e) {
    this.checkIsTarget(e, Ce.REPETITION);
  }
  visitRepetitionMandatory(e) {
    this.checkIsTarget(e, Ce.REPETITION_MANDATORY);
  }
  visitRepetitionMandatoryWithSeparator(e) {
    this.checkIsTarget(e, Ce.REPETITION_MANDATORY_WITH_SEPARATOR);
  }
  visitRepetitionWithSeparator(e) {
    this.checkIsTarget(e, Ce.REPETITION_WITH_SEPARATOR);
  }
  visitAlternation(e) {
    this.checkIsTarget(e, Ce.ALTERNATION);
  }
}, s($a, "InsideDefinitionFinderVisitor"), $a);
function mp(t) {
  const e = new Array(t);
  for (let r = 0; r < t; r++)
    e[r] = [];
  return e;
}
s(mp, "initializeArrayOfArrays");
function su(t) {
  let e = [""];
  for (let r = 0; r < t.length; r++) {
    const a = t[r], n = [];
    for (let i = 0; i < e.length; i++) {
      const o = e[i];
      n.push(o + "_" + a.tokenTypeIdx);
      for (let u = 0; u < a.categoryMatches.length; u++) {
        const l = "_" + a.categoryMatches[u];
        n.push(o + l);
      }
    }
    e = n;
  }
  return e;
}
s(su, "pathToHashKeys");
function Pv(t, e, r) {
  for (let a = 0; a < t.length; a++) {
    if (a === r)
      continue;
    const n = t[a];
    for (let i = 0; i < e.length; i++) {
      const o = e[i];
      if (n[o] === !0)
        return !1;
    }
  }
  return !0;
}
s(Pv, "isUniquePrefixHash");
function Ld(t, e) {
  const r = t.map((o) => wu([o], 1)), a = mp(r.length), n = r.map((o) => {
    const u = {};
    return o.forEach((l) => {
      su(l.partialPath).forEach((f) => {
        u[f] = !0;
      });
    }), u;
  });
  let i = r;
  for (let o = 1; o <= e; o++) {
    const u = i;
    i = mp(u.length);
    for (let l = 0; l < u.length; l++) {
      const c = u[l];
      for (let f = 0; f < c.length; f++) {
        const p = c[f].partialPath, h = c[f].suffixDef, y = su(p);
        if (Pv(n, y, l) || h.length === 0 || p.length === e) {
          const v = a[l];
          if (Pu(v, p) === !1) {
            v.push(p);
            for (let R = 0; R < y.length; R++) {
              const m = y[R];
              n[l][m] = !0;
            }
          }
        } else {
          const v = wu(h, o + 1, p);
          i[l] = i[l].concat(v), v.forEach((R) => {
            su(R.partialPath).forEach((g) => {
              n[l][g] = !0;
            });
          });
        }
      }
    }
  }
  return a;
}
s(Ld, "lookAheadSequenceFromAlternatives");
function ml(t, e, r, a) {
  const n = new wv(t, Ce.ALTERNATION, a);
  return e.accept(n), Ld(n.result, r);
}
s(ml, "getLookaheadPathsForOr");
function hl(t, e, r, a) {
  const n = new wv(t, r);
  e.accept(n);
  const i = n.result, u = new ob(e, t, r).startWalking(), l = new lt({ definition: i }), c = new lt({ definition: u });
  return Ld([l, c], a);
}
s(hl, "getLookaheadPathsForOptionalProd");
function Pu(t, e) {
  e: for (let r = 0; r < t.length; r++) {
    const a = t[r];
    if (a.length === e.length) {
      for (let n = 0; n < a.length; n++) {
        const i = e[n], o = a[n];
        if ((i === o || o.categoryMatchesMap[i.tokenTypeIdx] !== void 0) === !1)
          continue e;
      }
      return !0;
    }
  }
  return !1;
}
s(Pu, "containsPath");
function Iv(t, e) {
  return t.length < e.length && t.every((r, a) => {
    const n = e[a];
    return r === n || n.categoryMatchesMap[r.tokenTypeIdx];
  });
}
s(Iv, "isStrictPrefixOfPath");
function Dd(t) {
  return t.every((e) => e.every((r) => r.every((a) => a.categoryMatches.length === 0)));
}
s(Dd, "areTokenCategoriesNotUsed");
function kv(t) {
  return t.lookaheadStrategy.validate({
    rules: t.rules,
    tokenTypes: t.tokenTypes,
    grammarName: t.grammarName
  }).map((r) => Object.assign({ type: tt.CUSTOM_LOOKAHEAD_VALIDATION }, r));
}
s(kv, "validateLookahead");
function Nv(t, e, r, a) {
  const n = t.flatMap((l) => Ov(l, r)), i = Bv(t, e, r), o = t.flatMap((l) => Fv(l, r)), u = t.flatMap((l) => Lv(l, t, a, r));
  return n.concat(i, o, u);
}
s(Nv, "validateGrammar");
function Ov(t, e) {
  const r = new lb();
  t.accept(r);
  const a = r.allProductions, n = Object.groupBy(a, Mv), i = Object.fromEntries(Object.entries(n).filter(([u, l]) => l.length > 1));
  return Object.values(i).map((u) => {
    const l = u[0], c = e.buildDuplicateFoundError(t, u), f = Ct(l), p = {
      message: c,
      type: tt.DUPLICATE_PRODUCTIONS,
      ruleName: t.name,
      dslName: f,
      occurrence: l.idx
    }, h = xd(l);
    return h && (p.parameter = h), p;
  });
}
s(Ov, "validateDuplicateProductions");
function Mv(t) {
  return `${Ct(t)}_#_${t.idx}_#_${xd(t)}`;
}
s(Mv, "identifyProductionForDuplicates");
function xd(t) {
  return t instanceof $e ? t.terminalType.name : t instanceof et ? t.nonTerminalName : "";
}
s(xd, "getExtraProductionArgument");
var Ra, lb = (Ra = class extends xs {
  constructor() {
    super(...arguments), this.allProductions = [];
  }
  visitNonTerminal(e) {
    this.allProductions.push(e);
  }
  visitOption(e) {
    this.allProductions.push(e);
  }
  visitRepetitionWithSeparator(e) {
    this.allProductions.push(e);
  }
  visitRepetitionMandatory(e) {
    this.allProductions.push(e);
  }
  visitRepetitionMandatoryWithSeparator(e) {
    this.allProductions.push(e);
  }
  visitRepetition(e) {
    this.allProductions.push(e);
  }
  visitAlternation(e) {
    this.allProductions.push(e);
  }
  visitTerminal(e) {
    this.allProductions.push(e);
  }
}, s(Ra, "OccurrenceValidationCollector"), Ra);
function Lv(t, e, r, a) {
  const n = [];
  if (e.reduce((o, u) => u.name === t.name ? o + 1 : o, 0) > 1) {
    const o = a.buildDuplicateRuleNameError({
      topLevelRule: t,
      grammarName: r
    });
    n.push({
      message: o,
      type: tt.DUPLICATE_RULE_NAME,
      ruleName: t.name
    });
  }
  return n;
}
s(Lv, "validateRuleDoesNotAlreadyExist");
function Dv(t, e, r) {
  const a = [];
  let n;
  return e.includes(t) || (n = `Invalid rule override, rule: ->${t}<- cannot be overridden in the grammar: ->${r}<-as it is not defined in any of the super grammars `, a.push({
    message: n,
    type: tt.INVALID_RULE_OVERRIDE,
    ruleName: t
  })), a;
}
s(Dv, "validateRuleIsOverridden");
function Gd(t, e, r, a = []) {
  const n = [], i = Bo(e.definition);
  if (i.length === 0)
    return [];
  {
    const o = t.name;
    i.includes(t) && n.push({
      message: r.buildLeftRecursionError({
        topLevelRule: t,
        leftRecursionPath: a
      }),
      type: tt.LEFT_RECURSION,
      ruleName: o
    });
    const l = a.concat([t]), f = i.filter((p) => !l.includes(p)).flatMap((p) => {
      const h = [...a];
      return h.push(p), Gd(t, p, r, h);
    });
    return n.concat(f);
  }
}
s(Gd, "validateNoLeftRecursion");
function Bo(t) {
  let e = [];
  if (t.length === 0)
    return e;
  const r = t[0];
  if (r instanceof et)
    e.push(r.referencedRule);
  else if (r instanceof lt || r instanceof Ve || r instanceof ht || r instanceof yt || r instanceof ut || r instanceof Pe)
    e = e.concat(Bo(r.definition));
  else if (r instanceof ct)
    e = r.definition.map((i) => Bo(i.definition)).flat();
  else if (!(r instanceof $e)) throw Error("non exhaustive match");
  const a = Xo(r), n = t.length > 1;
  if (a && n) {
    const i = t.slice(1);
    return e.concat(Bo(i));
  } else
    return e;
}
s(Bo, "getFirstNoneTerminal");
var Aa, Fd = (Aa = class extends xs {
  constructor() {
    super(...arguments), this.alternations = [];
  }
  visitAlternation(e) {
    this.alternations.push(e);
  }
}, s(Aa, "OrCollector"), Aa);
function xv(t, e) {
  const r = new Fd();
  return t.accept(r), r.alternations.flatMap((i) => i.definition.slice(0, -1).flatMap((u, l) => Av([u], [], js, 1).length === 0 ? [
    {
      message: e.buildEmptyAlternationError({
        topLevelRule: t,
        alternation: i,
        emptyChoiceIdx: l
      }),
      type: tt.NONE_LAST_EMPTY_ALT,
      ruleName: t.name,
      occurrence: i.idx,
      alternative: l + 1
    }
  ] : []));
}
s(xv, "validateEmptyOrAlternative");
function Gv(t, e, r) {
  const a = new Fd();
  t.accept(a);
  let n = a.alternations;
  return n = n.filter((o) => o.ignoreAmbiguities !== !0), n.flatMap((o) => {
    const u = o.idx, l = o.maxLookahead || e, c = ml(u, t, l, o), f = zv(c, o, t, r), p = Uv(c, o, t, r);
    return f.concat(p);
  });
}
s(Gv, "validateAmbiguousAlternationAlternatives");
var Ea, ub = (Ea = class extends xs {
  constructor() {
    super(...arguments), this.allProductions = [];
  }
  visitRepetitionWithSeparator(e) {
    this.allProductions.push(e);
  }
  visitRepetitionMandatory(e) {
    this.allProductions.push(e);
  }
  visitRepetitionMandatoryWithSeparator(e) {
    this.allProductions.push(e);
  }
  visitRepetition(e) {
    this.allProductions.push(e);
  }
}, s(Ea, "RepetitionCollector"), Ea);
function Fv(t, e) {
  const r = new Fd();
  return t.accept(r), r.alternations.flatMap((i) => i.definition.length > 255 ? [
    {
      message: e.buildTooManyAlternativesError({
        topLevelRule: t,
        alternation: i
      }),
      type: tt.TOO_MANY_ALTS,
      ruleName: t.name,
      occurrence: i.idx
    }
  ] : []);
}
s(Fv, "validateTooManyAlts");
function jv(t, e, r) {
  const a = [];
  return t.forEach((n) => {
    const i = new ub();
    n.accept(i), i.allProductions.forEach((u) => {
      const l = Yu(u), c = u.maxLookahead || e, f = u.idx;
      if (hl(f, n, l, c)[0].flat().length === 0) {
        const y = r.buildEmptyRepetitionError({
          topLevelRule: n,
          repetition: u
        });
        a.push({
          message: y,
          type: tt.NO_NON_EMPTY_LOOKAHEAD,
          ruleName: n.name
        });
      }
    });
  }), a;
}
s(jv, "validateSomeNonEmptyLookaheadPath");
function zv(t, e, r, a) {
  const n = [];
  return t.reduce((u, l, c) => (e.definition[c].ignoreAmbiguities === !0 || l.forEach((f) => {
    const p = [c];
    t.forEach((h, y) => {
      c !== y && Pu(h, f) && // ignore (skip) ambiguities with this "other" alternative
      e.definition[y].ignoreAmbiguities !== !0 && p.push(y);
    }), p.length > 1 && !Pu(n, f) && (n.push(f), u.push({
      alts: p,
      path: f
    }));
  }), u), []).map((u) => {
    const l = u.alts.map((f) => f + 1);
    return {
      message: a.buildAlternationAmbiguityError({
        topLevelRule: r,
        alternation: e,
        ambiguityIndices: l,
        prefixPath: u.path
      }),
      type: tt.AMBIGUOUS_ALTS,
      ruleName: r.name,
      occurrence: e.idx,
      alternatives: u.alts
    };
  });
}
s(zv, "checkAlternativesAmbiguities");
function Uv(t, e, r, a) {
  const n = t.reduce((o, u, l) => {
    const c = u.map((f) => ({ idx: l, path: f }));
    return o.concat(c);
  }, []);
  return n.flatMap((o) => {
    if (e.definition[o.idx].ignoreAmbiguities === !0)
      return [];
    const l = o.idx, c = o.path;
    return n.filter((h) => (
      // ignore (skip) ambiguities with this "other" alternative
      e.definition[h.idx].ignoreAmbiguities !== !0 && h.idx < l && // checking for strict prefix because identical lookaheads
      // will be be detected using a different validation.
      Iv(h.path, c)
    )).map((h) => {
      const y = [h.idx + 1, l + 1], A = e.idx === 0 ? "" : e.idx;
      return {
        message: a.buildAlternationPrefixAmbiguityError({
          topLevelRule: r,
          alternation: e,
          ambiguityIndices: y,
          prefixPath: h.path
        }),
        type: tt.AMBIGUOUS_PREFIX_ALTS,
        ruleName: r.name,
        occurrence: A,
        alternatives: y
      };
    });
  });
}
s(Uv, "checkPrefixAlternativesAmbiguities");
function Bv(t, e, r) {
  const a = [], n = e.map((i) => i.name);
  return t.forEach((i) => {
    const o = i.name;
    if (n.includes(o)) {
      const u = r.buildNamespaceConflictError(i);
      a.push({
        message: u,
        type: tt.CONFLICT_TOKENS_RULES_NAMESPACE,
        ruleName: o
      });
    }
  }), a;
}
s(Bv, "checkTerminalAndNoneTerminalsNameSpace");
function Vv(t) {
  const e = Object.assign({ errMsgProvider: tb }, t), r = {};
  return t.rules.forEach((a) => {
    r[a.name] = a;
  }), Rv(r, e.errMsgProvider);
}
s(Vv, "resolveGrammar");
function Kv(t) {
  var e;
  const r = (e = t.errMsgProvider) !== null && e !== void 0 ? e : Fr;
  return Nv(t.rules, t.tokenTypes, r, t.grammarName);
}
s(Kv, "validateGrammar");
var Wv = "MismatchedTokenException", qv = "NoViableAltException", Hv = "EarlyExitException", Yv = "NotAllInputParsedException", Xv = [
  Wv,
  qv,
  Hv,
  Yv
];
Object.freeze(Xv);
function Zo(t) {
  return Xv.includes(t.name);
}
s(Zo, "isRecognitionException");
var Ca, Xu = (Ca = class extends Error {
  constructor(e, r) {
    super(e), this.token = r, this.resyncedTokens = [], Object.setPrototypeOf(this, new.target.prototype), Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}, s(Ca, "RecognitionException"), Ca), ba, Jv = (ba = class extends Xu {
  constructor(e, r, a) {
    super(e, r), this.previousToken = a, this.name = Wv;
  }
}, s(ba, "MismatchedTokenException"), ba), _a, cb = (_a = class extends Xu {
  constructor(e, r, a) {
    super(e, r), this.previousToken = a, this.name = qv;
  }
}, s(_a, "NoViableAltException"), _a), Sa, fb = (Sa = class extends Xu {
  constructor(e, r) {
    super(e, r), this.name = Yv;
  }
}, s(Sa, "NotAllInputParsedException"), Sa), wa, pb = (wa = class extends Xu {
  constructor(e, r, a) {
    super(e, r), this.previousToken = a, this.name = Hv;
  }
}, s(wa, "EarlyExitException"), wa), Tc = {}, Zv = "InRuleRecoveryException", Pa, db = (Pa = class extends Error {
  constructor(e) {
    super(e), this.name = Zv;
  }
}, s(Pa, "InRuleRecoveryException"), Pa), Ia, mb = (Ia = class {
  initRecoverable(e) {
    this.firstAfterRepMap = [], this.resyncFollows = {}, this.recoveryEnabled = Object.hasOwn(e, "recoveryEnabled") ? e.recoveryEnabled : nr.recoveryEnabled, this.recoveryEnabled && (this.attemptInRepetitionRecovery = Qv);
  }
  getTokenToInsert(e) {
    const r = Wu(e, "", -1, -1, -1, -1, -1, -1);
    return r.isInsertedInRecovery = !0, r;
  }
  canTokenTypeBeInsertedInRecovery(e) {
    return !0;
  }
  canTokenTypeBeDeletedInRecovery(e) {
    return !0;
  }
  tryInRepetitionRecovery(e, r, a, n) {
    const i = this.findReSyncTokenType(), o = this.exportLexerState(), u = [];
    let l = !1;
    const c = this.LA_FAST(1);
    let f = this.LA_FAST(1);
    const p = /* @__PURE__ */ s(() => {
      const h = this.LA(0), y = this.errorMessageProvider.buildMismatchTokenMessage({
        expected: n,
        actual: c,
        previous: h,
        ruleName: this.getCurrRuleFullName()
      }), A = new Jv(y, c, this.LA(0));
      A.resyncedTokens = u.slice(0, -1), this.SAVE_ERROR(A);
    }, "generateErrorMessage");
    for (; !l; )
      if (this.tokenMatcher(f, n)) {
        p();
        return;
      } else if (a.call(this)) {
        p(), e.apply(this, r);
        return;
      } else this.tokenMatcher(f, i) ? l = !0 : (f = this.SKIP_TOKEN(), this.addToResyncTokens(f, u));
    this.importLexerState(o);
  }
  shouldInRepetitionRecoveryBeTried(e, r, a) {
    return !(a === !1 || this.tokenMatcher(this.LA_FAST(1), e) || this.isBackTracking() || this.canPerformInRuleRecovery(e, this.getFollowsForInRuleRecovery(e, r)));
  }
  // TODO: should this be a member method or a utility? it does not have any state or usage of 'this'...
  // TODO: should this be more explicitly part of the public API?
  getNextPossibleTokenTypes(e) {
    const r = e.ruleStack[0], n = this.getGAstProductions()[r];
    return new ab(n, e).startWalking();
  }
  // Error Recovery functionality
  getFollowsForInRuleRecovery(e, r) {
    const a = this.getCurrentGrammarPath(e, r);
    return this.getNextPossibleTokenTypes(a);
  }
  tryInRuleRecovery(e, r) {
    if (this.canRecoverWithSingleTokenInsertion(e, r))
      return this.getTokenToInsert(e);
    if (this.canRecoverWithSingleTokenDeletion(e)) {
      const a = this.SKIP_TOKEN();
      return this.consumeToken(), a;
    }
    throw new db("sad sad panda");
  }
  canPerformInRuleRecovery(e, r) {
    return this.canRecoverWithSingleTokenInsertion(e, r) || this.canRecoverWithSingleTokenDeletion(e);
  }
  canRecoverWithSingleTokenInsertion(e, r) {
    if (!this.canTokenTypeBeInsertedInRecovery(e) || r.length === 0)
      return !1;
    const a = this.LA_FAST(1);
    return r.find((i) => this.tokenMatcher(a, i)) !== void 0;
  }
  canRecoverWithSingleTokenDeletion(e) {
    return this.canTokenTypeBeDeletedInRecovery(e) ? this.tokenMatcher(
      // not using LA_FAST because LA(2) might be un-safe with maxLookahead=1
      // in some edge cases (?)
      this.LA(2),
      e
    ) : !1;
  }
  isInCurrentRuleReSyncSet(e) {
    const r = this.getCurrFollowKey();
    return this.getFollowSetFromFollowKey(r).includes(e);
  }
  findReSyncTokenType() {
    const e = this.flattenFollowSet();
    let r = this.LA_FAST(1), a = 2;
    for (; ; ) {
      const n = e.find((i) => qu(r, i));
      if (n !== void 0)
        return n;
      r = this.LA(a), a++;
    }
  }
  getCurrFollowKey() {
    if (this.RULE_STACK_IDX === 0)
      return Tc;
    const e = this.currRuleShortName, r = this.getLastExplicitRuleOccurrenceIndex(), a = this.getPreviousExplicitRuleShortName();
    return {
      ruleName: this.shortRuleNameToFullName(e),
      idxInCallingRule: r,
      inRule: this.shortRuleNameToFullName(a)
    };
  }
  buildFullFollowKeyStack() {
    const e = this.RULE_STACK, r = this.RULE_OCCURRENCE_STACK, a = this.RULE_STACK_IDX + 1, n = new Array(a);
    for (let i = 0; i < a; i++)
      i === 0 ? n[i] = Tc : n[i] = {
        ruleName: this.shortRuleNameToFullName(e[i]),
        idxInCallingRule: r[i],
        inRule: this.shortRuleNameToFullName(e[i - 1])
      };
    return n;
  }
  flattenFollowSet() {
    return this.buildFullFollowKeyStack().map((r) => this.getFollowSetFromFollowKey(r)).flat();
  }
  getFollowSetFromFollowKey(e) {
    if (e === Tc)
      return [rr];
    const r = e.ruleName + e.idxInCallingRule + xg + e.inRule;
    return this.resyncFollows[r];
  }
  // It does not make any sense to include a virtual EOF token in the list of resynced tokens
  // as EOF does not really exist and thus does not contain any useful information (line/column numbers)
  addToResyncTokens(e, r) {
    return this.tokenMatcher(e, rr) || r.push(e), r;
  }
  reSyncTo(e) {
    const r = [];
    let a = this.LA_FAST(1);
    for (; this.tokenMatcher(a, e) === !1; )
      a = this.SKIP_TOKEN(), this.addToResyncTokens(a, r);
    return r.slice(0, -1);
  }
  attemptInRepetitionRecovery(e, r, a, n, i, o, u) {
  }
  getCurrentGrammarPath(e, r) {
    const a = this.getHumanReadableRuleStack(), n = this.RULE_OCCURRENCE_STACK.slice(0, this.RULE_OCCURRENCE_STACK_IDX + 1);
    return {
      ruleStack: a,
      occurrenceStack: n,
      lastTok: e,
      lastTokOccurrence: r
    };
  }
  getHumanReadableRuleStack() {
    const e = this.RULE_STACK_IDX + 1, r = new Array(e);
    for (let a = 0; a < e; a++)
      r[a] = this.shortRuleNameToFullName(this.RULE_STACK[a]);
    return r;
  }
}, s(Ia, "Recoverable"), Ia);
function Qv(t, e, r, a, n, i, o) {
  var u, l, c;
  const f = a | n, p = (u = (l = this.firstAfterRepMap)[c = this.currRuleShortName]) !== null && u !== void 0 ? u : l[c] = [];
  let h = p[f];
  if (h === void 0) {
    const R = this.getCurrRuleFullName(), m = this.getGAstProductions()[R];
    h = new i(m, n).startWalking(), p[f] = h;
  }
  let y = h.token, A = h.occurrence;
  const v = h.isEndOfRule;
  this.RULE_STACK_IDX === 0 && v && y === void 0 && (y = rr, A = 1), !(y === void 0 || A === void 0) && this.shouldInRepetitionRecoveryBeTried(y, A, o) && this.tryInRepetitionRecovery(t, e, r, y);
}
s(Qv, "attemptInRepetitionRecovery");
var Us = 8, eT = 1 << Us, tT = 2 << Us, hp = 3 << Us, yp = 4 << Us, gp = 5 << Us, ou = 6 << Us, ka, jd = (ka = class {
  constructor(e) {
    var r;
    this.maxLookahead = (r = e == null ? void 0 : e.maxLookahead) !== null && r !== void 0 ? r : nr.maxLookahead;
  }
  validate(e) {
    const r = this.validateNoLeftRecursion(e.rules);
    if (r.length === 0) {
      const a = this.validateEmptyOrAlternatives(e.rules), n = this.validateAmbiguousAlternationAlternatives(e.rules, this.maxLookahead), i = this.validateSomeNonEmptyLookaheadPath(e.rules, this.maxLookahead);
      return [
        ...r,
        ...a,
        ...n,
        ...i
      ];
    }
    return r;
  }
  validateNoLeftRecursion(e) {
    return e.flatMap((r) => Gd(r, r, Fr));
  }
  validateEmptyOrAlternatives(e) {
    return e.flatMap((r) => xv(r, Fr));
  }
  validateAmbiguousAlternationAlternatives(e, r) {
    return e.flatMap((a) => Gv(a, r, Fr));
  }
  validateSomeNonEmptyLookaheadPath(e, r) {
    return jv(e, r, Fr);
  }
  buildLookaheadForAlternation(e) {
    return Cv(e.prodOccurrence, e.rule, e.maxLookahead, e.hasPredicates, e.dynamicTokensEnabled, _v);
  }
  buildLookaheadForOptional(e) {
    return bv(e.prodOccurrence, e.rule, e.maxLookahead, e.dynamicTokensEnabled, Yu(e.prodType), Sv);
  }
}, s(ka, "LLkLookaheadStrategy"), ka), Na, hb = (Na = class {
  initLooksAhead(e) {
    this.dynamicTokensEnabled = Object.hasOwn(e, "dynamicTokensEnabled") ? e.dynamicTokensEnabled : nr.dynamicTokensEnabled, this.maxLookahead = Object.hasOwn(e, "maxLookahead") ? e.maxLookahead : nr.maxLookahead, this.lookaheadStrategy = Object.hasOwn(e, "lookaheadStrategy") ? e.lookaheadStrategy : new jd({ maxLookahead: this.maxLookahead }), this.lookAheadFuncsCache = [], this.currRuleLookaheadFuncs = [];
  }
  preComputeLookaheadFunctions(e) {
    e.forEach((r) => {
      this.TRACE_INIT(`${r.name} Rule Lookahead`, () => {
        const { alternation: a, repetition: n, option: i, repetitionMandatory: o, repetitionMandatoryWithSeparator: u, repetitionWithSeparator: l } = rT(r);
        a.forEach((c) => {
          const f = c.idx === 0 ? "" : c.idx;
          this.TRACE_INIT(`${Ct(c)}${f}`, () => {
            const p = this.lookaheadStrategy.buildLookaheadForAlternation({
              prodOccurrence: c.idx,
              rule: r,
              maxLookahead: c.maxLookahead || this.maxLookahead,
              hasPredicates: c.hasPredicates,
              dynamicTokensEnabled: this.dynamicTokensEnabled
            });
            this.setLaFuncCache(this.fullRuleNameToShort[r.name], eT | c.idx, p);
          });
        }), n.forEach((c) => {
          this.computeLookaheadFunc(r, c.idx, hp, "Repetition", c.maxLookahead, Ct(c));
        }), i.forEach((c) => {
          this.computeLookaheadFunc(r, c.idx, tT, "Option", c.maxLookahead, Ct(c));
        }), o.forEach((c) => {
          this.computeLookaheadFunc(r, c.idx, yp, "RepetitionMandatory", c.maxLookahead, Ct(c));
        }), u.forEach((c) => {
          this.computeLookaheadFunc(r, c.idx, ou, "RepetitionMandatoryWithSeparator", c.maxLookahead, Ct(c));
        }), l.forEach((c) => {
          this.computeLookaheadFunc(r, c.idx, gp, "RepetitionWithSeparator", c.maxLookahead, Ct(c));
        });
      });
    });
  }
  computeLookaheadFunc(e, r, a, n, i, o) {
    this.TRACE_INIT(`${o}${r === 0 ? "" : r}`, () => {
      const u = this.lookaheadStrategy.buildLookaheadForOptional({
        prodOccurrence: r,
        rule: e,
        maxLookahead: i || this.maxLookahead,
        dynamicTokensEnabled: this.dynamicTokensEnabled,
        prodType: n
      });
      this.setLaFuncCache(this.fullRuleNameToShort[e.name], a | r, u);
    });
  }
  setLaFuncCache(e, r, a) {
    let n = this.lookAheadFuncsCache[e];
    n === void 0 && (n = [], this.lookAheadFuncsCache[e] = n), n[r] = a;
  }
}, s(Na, "LooksAhead"), Na), Oa, yb = (Oa = class extends xs {
  constructor() {
    super(...arguments), this.dslMethods = {
      option: [],
      alternation: [],
      repetition: [],
      repetitionWithSeparator: [],
      repetitionMandatory: [],
      repetitionMandatoryWithSeparator: []
    };
  }
  reset() {
    this.dslMethods = {
      option: [],
      alternation: [],
      repetition: [],
      repetitionWithSeparator: [],
      repetitionMandatory: [],
      repetitionMandatoryWithSeparator: []
    };
  }
  visitOption(e) {
    this.dslMethods.option.push(e);
  }
  visitRepetitionWithSeparator(e) {
    this.dslMethods.repetitionWithSeparator.push(e);
  }
  visitRepetitionMandatory(e) {
    this.dslMethods.repetitionMandatory.push(e);
  }
  visitRepetitionMandatoryWithSeparator(e) {
    this.dslMethods.repetitionMandatoryWithSeparator.push(e);
  }
  visitRepetition(e) {
    this.dslMethods.repetition.push(e);
  }
  visitAlternation(e) {
    this.dslMethods.alternation.push(e);
  }
}, s(Oa, "DslMethodsCollectorVisitor"), Oa), El = new yb();
function rT(t) {
  El.reset(), t.accept(El);
  const e = El.dslMethods;
  return El.reset(), e;
}
s(rT, "collectMethods");
function vp(t, e) {
  t.startOffset === -1 ? (t.startOffset = e.startOffset, t.endOffset = e.endOffset) : t.endOffset < e.endOffset && (t.endOffset = e.endOffset);
}
s(vp, "setNodeLocationOnlyOffset");
function Tp(t, e) {
  t.startOffset === -1 ? (t.startOffset = e.startOffset, t.startColumn = e.startColumn, t.startLine = e.startLine, t.endOffset = e.endOffset, t.endColumn = e.endColumn, t.endLine = e.endLine) : t.endOffset < e.endOffset && (t.endOffset = e.endOffset, t.endColumn = e.endColumn, t.endLine = e.endLine);
}
s(Tp, "setNodeLocationFull");
function nT(t, e, r) {
  t.children[r] === void 0 ? t.children[r] = [e] : t.children[r].push(e);
}
s(nT, "addTerminalToCst");
function aT(t, e, r) {
  t.children[e] === void 0 ? t.children[e] = [r] : t.children[e].push(r);
}
s(aT, "addNoneTerminalToCst");
var gb = "name";
function zd(t, e) {
  Object.defineProperty(t, gb, {
    enumerable: !1,
    configurable: !0,
    writable: !1,
    value: e
  });
}
s(zd, "defineNameProp");
function iT(t, e) {
  const r = Object.keys(t), a = r.length;
  for (let n = 0; n < a; n++) {
    const i = r[n], o = t[i], u = o.length;
    for (let l = 0; l < u; l++) {
      const c = o[l];
      c.tokenTypeIdx === void 0 && this[c.name](c.children, e);
    }
  }
}
s(iT, "defaultVisit");
function sT(t, e) {
  const r = /* @__PURE__ */ s(function() {
  }, "derivedConstructor");
  zd(r, t + "BaseSemantics");
  const a = {
    visit: /* @__PURE__ */ s(function(n, i) {
      if (Array.isArray(n) && (n = n[0]), n !== void 0)
        return this[n.name](n.children, i);
    }, "visit"),
    validateVisitor: /* @__PURE__ */ s(function() {
      const n = lT(this, e);
      if (n.length !== 0) {
        const i = n.map((o) => o.msg);
        throw Error(`Errors Detected in CST Visitor <${this.constructor.name}>:
	${i.join(`

`).replace(/\n/g, `
	`)}`);
      }
    }, "validateVisitor")
  };
  return r.prototype = a, r.prototype.constructor = r, r._RULE_NAMES = e, r;
}
s(sT, "createBaseSemanticVisitorConstructor");
function oT(t, e, r) {
  const a = /* @__PURE__ */ s(function() {
  }, "derivedConstructor");
  zd(a, t + "BaseSemanticsWithDefaults");
  const n = Object.create(r.prototype);
  return e.forEach((i) => {
    n[i] = iT;
  }), a.prototype = n, a.prototype.constructor = a, a;
}
s(oT, "createBaseVisitorConstructorWithDefaults");
var $p;
(function(t) {
  t[t.REDUNDANT_METHOD = 0] = "REDUNDANT_METHOD", t[t.MISSING_METHOD = 1] = "MISSING_METHOD";
})($p || ($p = {}));
function lT(t, e) {
  return uT(t, e);
}
s(lT, "validateVisitor");
function uT(t, e) {
  return e.filter((n) => typeof t[n] != "function").map((n) => ({
    msg: `Missing visitor method: <${n}> on ${t.constructor.name} CST Visitor.`,
    type: $p.MISSING_METHOD,
    methodName: n
  })).filter(Boolean);
}
s(uT, "validateMissingCstMethods");
var Ma, vb = (Ma = class {
  initTreeBuilder(e) {
    if (this.CST_STACK = [], this.outputCst = e.outputCst, this.nodeLocationTracking = Object.hasOwn(e, "nodeLocationTracking") ? e.nodeLocationTracking : nr.nodeLocationTracking, !this.outputCst)
      this.cstInvocationStateUpdate = () => {
      }, this.cstFinallyStateUpdate = () => {
      }, this.cstPostTerminal = () => {
      }, this.cstPostNonTerminal = () => {
      }, this.cstPostRule = () => {
      };
    else if (/full/i.test(this.nodeLocationTracking))
      this.recoveryEnabled ? (this.setNodeLocationFromToken = Tp, this.setNodeLocationFromNode = Tp, this.cstPostRule = () => {
      }, this.setInitialNodeLocation = this.setInitialNodeLocationFullRecovery) : (this.setNodeLocationFromToken = () => {
      }, this.setNodeLocationFromNode = () => {
      }, this.cstPostRule = this.cstPostRuleFull, this.setInitialNodeLocation = this.setInitialNodeLocationFullRegular);
    else if (/onlyOffset/i.test(this.nodeLocationTracking))
      this.recoveryEnabled ? (this.setNodeLocationFromToken = vp, this.setNodeLocationFromNode = vp, this.cstPostRule = () => {
      }, this.setInitialNodeLocation = this.setInitialNodeLocationOnlyOffsetRecovery) : (this.setNodeLocationFromToken = () => {
      }, this.setNodeLocationFromNode = () => {
      }, this.cstPostRule = this.cstPostRuleOnlyOffset, this.setInitialNodeLocation = this.setInitialNodeLocationOnlyOffsetRegular);
    else if (/none/i.test(this.nodeLocationTracking))
      this.setNodeLocationFromToken = () => {
      }, this.setNodeLocationFromNode = () => {
      }, this.cstPostRule = () => {
      }, this.setInitialNodeLocation = () => {
      };
    else
      throw Error(`Invalid <nodeLocationTracking> config option: "${e.nodeLocationTracking}"`);
  }
  setInitialNodeLocationOnlyOffsetRecovery(e) {
    e.location = {
      startOffset: -1,
      endOffset: -1
    };
  }
  setInitialNodeLocationOnlyOffsetRegular(e) {
    e.location = {
      // without error recovery the starting Location of a new CstNode is guaranteed
      // To be the next Token's startOffset (for valid inputs).
      // For invalid inputs there won't be any CSTOutput so this potential
      // inaccuracy does not matter
      startOffset: this.LA_FAST(1).startOffset,
      endOffset: -1
    };
  }
  setInitialNodeLocationFullRecovery(e) {
    e.location = {
      startOffset: -1,
      startLine: -1,
      startColumn: -1,
      endOffset: -1,
      endLine: -1,
      endColumn: -1
    };
  }
  /**
       *  @see setInitialNodeLocationOnlyOffsetRegular for explanation why this work
  
       * @param cstNode
       */
  setInitialNodeLocationFullRegular(e) {
    const r = this.LA_FAST(1);
    e.location = {
      startOffset: r.startOffset,
      startLine: r.startLine,
      startColumn: r.startColumn,
      endOffset: -1,
      endLine: -1,
      endColumn: -1
    };
  }
  cstInvocationStateUpdate(e) {
    const r = {
      name: e,
      children: /* @__PURE__ */ Object.create(null)
    };
    this.setInitialNodeLocation(r), this.CST_STACK.push(r);
  }
  cstFinallyStateUpdate() {
    this.CST_STACK.pop();
  }
  cstPostRuleFull(e) {
    const r = this.LA(0), a = e.location;
    a.startOffset !== -1 && a.startOffset <= r.startOffset ? (a.endOffset = r.endOffset, a.endLine = r.endLine, a.endColumn = r.endColumn) : (a.startOffset = -1, a.startLine = -1, a.startColumn = -1);
  }
  cstPostRuleOnlyOffset(e) {
    const r = this.LA(0), a = e.location;
    a.startOffset !== -1 && a.startOffset <= r.startOffset ? a.endOffset = r.endOffset : a.startOffset = -1;
  }
  cstPostTerminal(e, r) {
    const a = this.CST_STACK[this.CST_STACK.length - 1];
    nT(a, r, e), this.setNodeLocationFromToken(a.location, r);
  }
  cstPostNonTerminal(e, r) {
    const a = this.CST_STACK[this.CST_STACK.length - 1];
    aT(a, r, e), this.setNodeLocationFromNode(a.location, e.location);
  }
  get currCSTNode() {
    const e = this;
    return e.CST_STACK[e.CST_STACK.length - 1];
  }
  getBaseCstVisitorConstructor() {
    if (this.baseCstVisitorConstructor === void 0) {
      const e = sT(this.className, Object.keys(this.gastProductionsCache));
      return this.baseCstVisitorConstructor = e, e;
    }
    return this.baseCstVisitorConstructor;
  }
  getBaseCstVisitorConstructorWithDefaults() {
    if (this.baseCstVisitorWithDefaultsConstructor === void 0) {
      const e = oT(this.className, Object.keys(this.gastProductionsCache), this.getBaseCstVisitorConstructor());
      return this.baseCstVisitorWithDefaultsConstructor = e, e;
    }
    return this.baseCstVisitorWithDefaultsConstructor;
  }
  getPreviousExplicitRuleShortName() {
    return this.RULE_STACK[this.RULE_STACK_IDX - 1];
  }
  getLastExplicitRuleOccurrenceIndex() {
    return this.RULE_OCCURRENCE_STACK[this.RULE_OCCURRENCE_STACK_IDX];
  }
}, s(Ma, "TreeBuilder"), Ma), La, Tb = (La = class {
  initLexerAdapter() {
    this.tokVector = [], this.tokVectorLength = 0, this.currIdx = -1;
  }
  set input(e) {
    if (this.selfAnalysisDone !== !0)
      throw Error("Missing <performSelfAnalysis> invocation at the end of the Parser's constructor.");
    this.reset(), this.tokVector = e, this.tokVectorLength = e.length;
  }
  get input() {
    return this.tokVector;
  }
  // skips a token and returns the next token
  SKIP_TOKEN() {
    return this.currIdx <= this.tokVectorLength - 2 ? (this.consumeToken(), this.LA_FAST(1)) : Is;
  }
  // Lexer (accessing Token vector) related methods which can be overridden to implement lazy lexers
  // or lexers dependent on parser context.
  // Performance Optimized version of LA without bound checks
  // note that token beyond the end of the token vector EOF Token will still be returned
  // due to using sentinels at the end of the token vector. (for K=max lookahead)
  LA_FAST(e) {
    const r = this.currIdx + e;
    return this.tokVector[r];
  }
  LA(e) {
    const r = this.currIdx + e;
    return r < 0 || this.tokVectorLength <= r ? Is : this.tokVector[r];
  }
  consumeToken() {
    this.currIdx++;
  }
  exportLexerState() {
    return this.currIdx;
  }
  importLexerState(e) {
    this.currIdx = e;
  }
  resetLexerState() {
    this.currIdx = -1;
  }
  moveToTerminatedState() {
    this.currIdx = this.tokVectorLength - 1;
  }
  getLexerPosition() {
    return this.exportLexerState();
  }
}, s(La, "LexerAdapter"), La), Da, $b = (Da = class {
  ACTION(e) {
    return e.call(this);
  }
  consume(e, r, a) {
    return this.consumeInternal(r, e, a);
  }
  subrule(e, r, a) {
    return this.subruleInternal(r, e, a);
  }
  option(e, r) {
    return this.optionInternal(r, e);
  }
  or(e, r) {
    return this.orInternal(r, e);
  }
  many(e, r) {
    return this.manyInternal(e, r);
  }
  atLeastOne(e, r) {
    return this.atLeastOneInternal(e, r);
  }
  CONSUME(e, r) {
    return this.consumeInternal(e, 0, r);
  }
  CONSUME1(e, r) {
    return this.consumeInternal(e, 1, r);
  }
  CONSUME2(e, r) {
    return this.consumeInternal(e, 2, r);
  }
  CONSUME3(e, r) {
    return this.consumeInternal(e, 3, r);
  }
  CONSUME4(e, r) {
    return this.consumeInternal(e, 4, r);
  }
  CONSUME5(e, r) {
    return this.consumeInternal(e, 5, r);
  }
  CONSUME6(e, r) {
    return this.consumeInternal(e, 6, r);
  }
  CONSUME7(e, r) {
    return this.consumeInternal(e, 7, r);
  }
  CONSUME8(e, r) {
    return this.consumeInternal(e, 8, r);
  }
  CONSUME9(e, r) {
    return this.consumeInternal(e, 9, r);
  }
  SUBRULE(e, r) {
    return this.subruleInternal(e, 0, r);
  }
  SUBRULE1(e, r) {
    return this.subruleInternal(e, 1, r);
  }
  SUBRULE2(e, r) {
    return this.subruleInternal(e, 2, r);
  }
  SUBRULE3(e, r) {
    return this.subruleInternal(e, 3, r);
  }
  SUBRULE4(e, r) {
    return this.subruleInternal(e, 4, r);
  }
  SUBRULE5(e, r) {
    return this.subruleInternal(e, 5, r);
  }
  SUBRULE6(e, r) {
    return this.subruleInternal(e, 6, r);
  }
  SUBRULE7(e, r) {
    return this.subruleInternal(e, 7, r);
  }
  SUBRULE8(e, r) {
    return this.subruleInternal(e, 8, r);
  }
  SUBRULE9(e, r) {
    return this.subruleInternal(e, 9, r);
  }
  OPTION(e) {
    return this.optionInternal(e, 0);
  }
  OPTION1(e) {
    return this.optionInternal(e, 1);
  }
  OPTION2(e) {
    return this.optionInternal(e, 2);
  }
  OPTION3(e) {
    return this.optionInternal(e, 3);
  }
  OPTION4(e) {
    return this.optionInternal(e, 4);
  }
  OPTION5(e) {
    return this.optionInternal(e, 5);
  }
  OPTION6(e) {
    return this.optionInternal(e, 6);
  }
  OPTION7(e) {
    return this.optionInternal(e, 7);
  }
  OPTION8(e) {
    return this.optionInternal(e, 8);
  }
  OPTION9(e) {
    return this.optionInternal(e, 9);
  }
  OR(e) {
    return this.orInternal(e, 0);
  }
  OR1(e) {
    return this.orInternal(e, 1);
  }
  OR2(e) {
    return this.orInternal(e, 2);
  }
  OR3(e) {
    return this.orInternal(e, 3);
  }
  OR4(e) {
    return this.orInternal(e, 4);
  }
  OR5(e) {
    return this.orInternal(e, 5);
  }
  OR6(e) {
    return this.orInternal(e, 6);
  }
  OR7(e) {
    return this.orInternal(e, 7);
  }
  OR8(e) {
    return this.orInternal(e, 8);
  }
  OR9(e) {
    return this.orInternal(e, 9);
  }
  MANY(e) {
    this.manyInternal(0, e);
  }
  MANY1(e) {
    this.manyInternal(1, e);
  }
  MANY2(e) {
    this.manyInternal(2, e);
  }
  MANY3(e) {
    this.manyInternal(3, e);
  }
  MANY4(e) {
    this.manyInternal(4, e);
  }
  MANY5(e) {
    this.manyInternal(5, e);
  }
  MANY6(e) {
    this.manyInternal(6, e);
  }
  MANY7(e) {
    this.manyInternal(7, e);
  }
  MANY8(e) {
    this.manyInternal(8, e);
  }
  MANY9(e) {
    this.manyInternal(9, e);
  }
  MANY_SEP(e) {
    this.manySepFirstInternal(0, e);
  }
  MANY_SEP1(e) {
    this.manySepFirstInternal(1, e);
  }
  MANY_SEP2(e) {
    this.manySepFirstInternal(2, e);
  }
  MANY_SEP3(e) {
    this.manySepFirstInternal(3, e);
  }
  MANY_SEP4(e) {
    this.manySepFirstInternal(4, e);
  }
  MANY_SEP5(e) {
    this.manySepFirstInternal(5, e);
  }
  MANY_SEP6(e) {
    this.manySepFirstInternal(6, e);
  }
  MANY_SEP7(e) {
    this.manySepFirstInternal(7, e);
  }
  MANY_SEP8(e) {
    this.manySepFirstInternal(8, e);
  }
  MANY_SEP9(e) {
    this.manySepFirstInternal(9, e);
  }
  AT_LEAST_ONE(e) {
    this.atLeastOneInternal(0, e);
  }
  AT_LEAST_ONE1(e) {
    return this.atLeastOneInternal(1, e);
  }
  AT_LEAST_ONE2(e) {
    this.atLeastOneInternal(2, e);
  }
  AT_LEAST_ONE3(e) {
    this.atLeastOneInternal(3, e);
  }
  AT_LEAST_ONE4(e) {
    this.atLeastOneInternal(4, e);
  }
  AT_LEAST_ONE5(e) {
    this.atLeastOneInternal(5, e);
  }
  AT_LEAST_ONE6(e) {
    this.atLeastOneInternal(6, e);
  }
  AT_LEAST_ONE7(e) {
    this.atLeastOneInternal(7, e);
  }
  AT_LEAST_ONE8(e) {
    this.atLeastOneInternal(8, e);
  }
  AT_LEAST_ONE9(e) {
    this.atLeastOneInternal(9, e);
  }
  AT_LEAST_ONE_SEP(e) {
    this.atLeastOneSepFirstInternal(0, e);
  }
  AT_LEAST_ONE_SEP1(e) {
    this.atLeastOneSepFirstInternal(1, e);
  }
  AT_LEAST_ONE_SEP2(e) {
    this.atLeastOneSepFirstInternal(2, e);
  }
  AT_LEAST_ONE_SEP3(e) {
    this.atLeastOneSepFirstInternal(3, e);
  }
  AT_LEAST_ONE_SEP4(e) {
    this.atLeastOneSepFirstInternal(4, e);
  }
  AT_LEAST_ONE_SEP5(e) {
    this.atLeastOneSepFirstInternal(5, e);
  }
  AT_LEAST_ONE_SEP6(e) {
    this.atLeastOneSepFirstInternal(6, e);
  }
  AT_LEAST_ONE_SEP7(e) {
    this.atLeastOneSepFirstInternal(7, e);
  }
  AT_LEAST_ONE_SEP8(e) {
    this.atLeastOneSepFirstInternal(8, e);
  }
  AT_LEAST_ONE_SEP9(e) {
    this.atLeastOneSepFirstInternal(9, e);
  }
  RULE(e, r, a = Iu) {
    if (this.definedRulesNames.includes(e)) {
      const o = {
        message: Fr.buildDuplicateRuleNameError({
          topLevelRule: e,
          grammarName: this.className
        }),
        type: tt.DUPLICATE_RULE_NAME,
        ruleName: e
      };
      this.definitionErrors.push(o);
    }
    this.definedRulesNames.push(e);
    const n = this.defineRule(e, r, a);
    return this[e] = n, n;
  }
  OVERRIDE_RULE(e, r, a = Iu) {
    const n = Dv(e, this.definedRulesNames, this.className);
    this.definitionErrors = this.definitionErrors.concat(n);
    const i = this.defineRule(e, r, a);
    return this[e] = i, i;
  }
  BACKTRACK(e, r) {
    var a;
    const n = (a = e.coreRule) !== null && a !== void 0 ? a : e;
    return function() {
      this.isBackTrackingStack.push(1);
      const i = this.saveRecogState();
      try {
        return n.apply(this, r), !0;
      } catch (o) {
        if (Zo(o))
          return !1;
        throw o;
      } finally {
        this.reloadRecogState(i), this.isBackTrackingStack.pop();
      }
    };
  }
  // GAST export APIs
  getGAstProductions() {
    return this.gastProductionsCache;
  }
  getSerializedGastProductions() {
    return kg(Object.values(this.gastProductionsCache));
  }
}, s(Da, "RecognizerApi"), Da), xa, Rb = (xa = class {
  initRecognizerEngine(e, r) {
    if (this.className = this.constructor.name, this.shortRuleNameToFull = [], this.fullRuleNameToShort = {}, this.ruleShortNameIdx = 0, this.tokenMatcher = Jo, this.subruleIdx = 0, this.currRuleShortName = -1, this.definedRulesNames = [], this.tokensMap = {}, this.isBackTrackingStack = [], this.RULE_STACK = [], this.RULE_STACK_IDX = -1, this.RULE_OCCURRENCE_STACK = [], this.RULE_OCCURRENCE_STACK_IDX = -1, this.gastProductionsCache = {}, Object.hasOwn(r, "serializedGrammar"))
      throw Error(`The Parser's configuration can no longer contain a <serializedGrammar> property.
	See: https://chevrotain.io/docs/changes/BREAKING_CHANGES.html#_6-0-0
	For Further details.`);
    if (Array.isArray(e)) {
      if (e.length === 0)
        throw Error(`A Token Vocabulary cannot be empty.
	Note that the first argument for the parser constructor
	is no longer a Token vector (since v4.0).`);
      if (typeof e[0].startOffset == "number")
        throw Error(`The Parser constructor no longer accepts a token vector as the first argument.
	See: https://chevrotain.io/docs/changes/BREAKING_CHANGES.html#_4-0-0
	For Further details.`);
    }
    if (Array.isArray(e))
      this.tokensMap = e.reduce((i, o) => (i[o.name] = o, i), {});
    else if (Object.hasOwn(e, "modes") && Object.values(e.modes).flat().every(Tv)) {
      const i = Object.values(e.modes).flat(), o = [...new Set(i)];
      this.tokensMap = o.reduce((u, l) => (u[l.name] = l, u), {});
    } else if (typeof e == "object" && e !== null)
      this.tokensMap = Object.assign({}, e);
    else
      throw new Error("<tokensDictionary> argument must be An Array of Token constructors, A dictionary of Token constructors or an IMultiModeLexerDefinition");
    this.tokensMap.EOF = rr;
    const n = (Object.hasOwn(e, "modes") ? Object.values(e.modes).flat() : Object.values(e)).every(
      // intentional "==" to also cover "undefined"
      (i) => {
        var o;
        return ((o = i.categoryMatches) === null || o === void 0 ? void 0 : o.length) == 0;
      }
    );
    this.tokenMatcher = n ? Jo : js, zs(Object.values(this.tokensMap));
  }
  defineRule(e, r, a) {
    if (this.selfAnalysisDone)
      throw Error(`Grammar rule <${e}> may not be defined after the 'performSelfAnalysis' method has been called'
Make sure that all grammar rule definitions are done before 'performSelfAnalysis' is called.`);
    const n = Object.hasOwn(a, "resyncEnabled") ? a.resyncEnabled : Iu.resyncEnabled, i = Object.hasOwn(a, "recoveryValueFunc") ? a.recoveryValueFunc : Iu.recoveryValueFunc, o = this.ruleShortNameIdx++;
    this.shortRuleNameToFull[o] = e, this.fullRuleNameToShort[e] = o;
    let u;
    return this.outputCst === !0 ? u = /* @__PURE__ */ s(function(...p) {
      try {
        this.ruleInvocationStateUpdate(o, e, this.subruleIdx), r.apply(this, p);
        const h = this.CST_STACK[this.CST_STACK.length - 1];
        return this.cstPostRule(h), h;
      } catch (h) {
        return this.invokeRuleCatch(h, n, i);
      } finally {
        this.ruleFinallyStateUpdate();
      }
    }, "invokeRuleWithTry") : u = /* @__PURE__ */ s(function(...p) {
      try {
        return this.ruleInvocationStateUpdate(o, e, this.subruleIdx), r.apply(this, p);
      } catch (h) {
        return this.invokeRuleCatch(h, n, i);
      } finally {
        this.ruleFinallyStateUpdate();
      }
    }, "invokeRuleWithTryCst"), Object.assign(/* @__PURE__ */ s(function(...p) {
      this.onBeforeParse(e);
      try {
        return u.apply(this, p);
      } finally {
        this.onAfterParse(e);
      }
    }, "rootRule"), { ruleName: e, originalGrammarAction: r, coreRule: u });
  }
  invokeRuleCatch(e, r, a) {
    const n = this.RULE_STACK_IDX === 0, i = r && !this.isBackTracking() && this.recoveryEnabled;
    if (Zo(e)) {
      const o = e;
      if (i) {
        const u = this.findReSyncTokenType();
        if (this.isInCurrentRuleReSyncSet(u))
          if (o.resyncedTokens = this.reSyncTo(u), this.outputCst) {
            const l = this.CST_STACK[this.CST_STACK.length - 1];
            return l.recoveredNode = !0, l;
          } else
            return a(e);
        else {
          if (this.outputCst) {
            const l = this.CST_STACK[this.CST_STACK.length - 1];
            l.recoveredNode = !0, o.partialCstResult = l;
          }
          throw o;
        }
      } else {
        if (n)
          return this.moveToTerminatedState(), a(e);
        throw o;
      }
    } else
      throw e;
  }
  // Implementation of parsing DSL
  optionInternal(e, r) {
    const a = tT | r;
    return this.optionInternalLogic(e, r, a);
  }
  optionInternalLogic(e, r, a) {
    let n = this.currRuleLookaheadFuncs[a], i;
    if (typeof e != "function") {
      i = e.DEF;
      const o = e.GATE;
      if (o !== void 0) {
        const u = n;
        n = /* @__PURE__ */ s(() => o.call(this) && u.call(this), "lookAheadFunc");
      }
    } else
      i = e;
    if (n.call(this) === !0)
      return i.call(this);
  }
  atLeastOneInternal(e, r) {
    const a = yp | e;
    return this.atLeastOneInternalLogic(e, r, a);
  }
  atLeastOneInternalLogic(e, r, a) {
    let n = this.currRuleLookaheadFuncs[a], i;
    if (typeof r != "function") {
      i = r.DEF;
      const o = r.GATE;
      if (o !== void 0) {
        const u = n;
        n = /* @__PURE__ */ s(() => o.call(this) && u.call(this), "lookAheadFunc");
      }
    } else
      i = r;
    if (n.call(this) === !0) {
      let o = this.doSingleRepetition(i);
      for (; n.call(this) === !0 && o === !0; )
        o = this.doSingleRepetition(i);
    } else
      throw this.raiseEarlyExitException(e, Ce.REPETITION_MANDATORY, r.ERR_MSG);
    this.attemptInRepetitionRecovery(this.atLeastOneInternal, [e, r], n, yp, e, sb);
  }
  atLeastOneSepFirstInternal(e, r) {
    const a = ou | e;
    this.atLeastOneSepFirstInternalLogic(e, r, a);
  }
  atLeastOneSepFirstInternalLogic(e, r, a) {
    const n = r.DEF, i = r.SEP;
    if (this.currRuleLookaheadFuncs[a].call(this) === !0) {
      n.call(this);
      const u = /* @__PURE__ */ s(() => this.tokenMatcher(this.LA_FAST(1), i), "separatorLookAheadFunc");
      for (; this.tokenMatcher(this.LA_FAST(1), i) === !0; )
        this.CONSUME(i), n.call(this);
      this.attemptInRepetitionRecovery(this.repetitionSepSecondInternal, [
        e,
        i,
        u,
        n,
        Gm
      ], u, ou, e, Gm);
    } else
      throw this.raiseEarlyExitException(e, Ce.REPETITION_MANDATORY_WITH_SEPARATOR, r.ERR_MSG);
  }
  manyInternal(e, r) {
    const a = hp | e;
    return this.manyInternalLogic(e, r, a);
  }
  manyInternalLogic(e, r, a) {
    let n = this.currRuleLookaheadFuncs[a], i;
    if (typeof r != "function") {
      i = r.DEF;
      const u = r.GATE;
      if (u !== void 0) {
        const l = n;
        n = /* @__PURE__ */ s(() => u.call(this) && l.call(this), "lookaheadFunction");
      }
    } else
      i = r;
    let o = !0;
    for (; n.call(this) === !0 && o === !0; )
      o = this.doSingleRepetition(i);
    this.attemptInRepetitionRecovery(
      this.manyInternal,
      [e, r],
      n,
      hp,
      e,
      ib,
      // The notStuck parameter is only relevant when "attemptInRepetitionRecovery"
      // is invoked from manyInternal, in the MANY_SEP case and AT_LEAST_ONE[_SEP]
      // An infinite loop cannot occur as:
      // - Either the lookahead is guaranteed to consume something (Single Token Separator)
      // - AT_LEAST_ONE by definition is guaranteed to consume something (or error out).
      o
    );
  }
  manySepFirstInternal(e, r) {
    const a = gp | e;
    this.manySepFirstInternalLogic(e, r, a);
  }
  manySepFirstInternalLogic(e, r, a) {
    const n = r.DEF, i = r.SEP;
    if (this.currRuleLookaheadFuncs[a].call(this) === !0) {
      n.call(this);
      const u = /* @__PURE__ */ s(() => this.tokenMatcher(this.LA_FAST(1), i), "separatorLookAheadFunc");
      for (; this.tokenMatcher(this.LA_FAST(1), i) === !0; )
        this.CONSUME(i), n.call(this);
      this.attemptInRepetitionRecovery(this.repetitionSepSecondInternal, [
        e,
        i,
        u,
        n,
        xm
      ], u, gp, e, xm);
    }
  }
  repetitionSepSecondInternal(e, r, a, n, i) {
    for (; a(); )
      this.CONSUME(r), n.call(this);
    this.attemptInRepetitionRecovery(this.repetitionSepSecondInternal, [
      e,
      r,
      a,
      n,
      i
    ], a, ou, e, i);
  }
  doSingleRepetition(e) {
    const r = this.getLexerPosition();
    return e.call(this), this.getLexerPosition() > r;
  }
  orInternal(e, r) {
    const a = eT | r, n = Array.isArray(e) ? e : e.DEF, o = this.currRuleLookaheadFuncs[a].call(this, n);
    if (o !== void 0)
      return n[o].ALT.call(this);
    this.raiseNoAltException(r, e.ERR_MSG);
  }
  ruleFinallyStateUpdate() {
    this.RULE_STACK_IDX--, this.RULE_OCCURRENCE_STACK_IDX--, this.RULE_STACK_IDX >= 0 && (this.currRuleShortName = this.RULE_STACK[this.RULE_STACK_IDX], this.currRuleLookaheadFuncs = this.lookAheadFuncsCache[this.currRuleShortName]), this.cstFinallyStateUpdate();
  }
  subruleInternal(e, r, a) {
    let n;
    try {
      const i = a !== void 0 ? a.ARGS : void 0;
      return this.subruleIdx = r, n = e.coreRule.apply(this, i), this.cstPostNonTerminal(n, a !== void 0 && a.LABEL !== void 0 ? a.LABEL : e.ruleName), n;
    } catch (i) {
      throw this.subruleInternalError(i, a, e.ruleName);
    }
  }
  subruleInternalError(e, r, a) {
    throw Zo(e) && e.partialCstResult !== void 0 && (this.cstPostNonTerminal(e.partialCstResult, r !== void 0 && r.LABEL !== void 0 ? r.LABEL : a), delete e.partialCstResult), e;
  }
  consumeInternal(e, r, a) {
    let n;
    try {
      const i = this.LA_FAST(1);
      this.tokenMatcher(i, e) === !0 ? (this.consumeToken(), n = i) : this.consumeInternalError(e, i, a);
    } catch (i) {
      n = this.consumeInternalRecovery(e, r, i);
    }
    return this.cstPostTerminal(a !== void 0 && a.LABEL !== void 0 ? a.LABEL : e.name, n), n;
  }
  consumeInternalError(e, r, a) {
    let n;
    const i = this.LA(0);
    throw a !== void 0 && a.ERR_MSG ? n = a.ERR_MSG : n = this.errorMessageProvider.buildMismatchTokenMessage({
      expected: e,
      actual: r,
      previous: i,
      ruleName: this.getCurrRuleFullName()
    }), this.SAVE_ERROR(new Jv(n, r, i));
  }
  consumeInternalRecovery(e, r, a) {
    if (this.recoveryEnabled && // TODO: more robust checking of the exception type. Perhaps Typescript extending expressions?
    a.name === "MismatchedTokenException" && !this.isBackTracking()) {
      const n = this.getFollowsForInRuleRecovery(e, r);
      try {
        return this.tryInRuleRecovery(e, n);
      } catch (i) {
        throw i.name === Zv ? a : i;
      }
    } else
      throw a;
  }
  saveRecogState() {
    const e = this.errors, r = this.RULE_STACK.slice(0, this.RULE_STACK_IDX + 1);
    return {
      errors: e,
      lexerState: this.exportLexerState(),
      RULE_STACK: r,
      CST_STACK: this.CST_STACK
    };
  }
  reloadRecogState(e) {
    this.errors = e.errors, this.importLexerState(e.lexerState);
    const r = e.RULE_STACK;
    for (let a = 0; a < r.length; a++)
      this.RULE_STACK[a] = r[a];
    this.RULE_STACK_IDX = r.length - 1, this.RULE_STACK_IDX >= 0 && (this.currRuleShortName = this.RULE_STACK[this.RULE_STACK_IDX], this.currRuleLookaheadFuncs = this.lookAheadFuncsCache[this.currRuleShortName]);
  }
  ruleInvocationStateUpdate(e, r, a) {
    this.RULE_OCCURRENCE_STACK[++this.RULE_OCCURRENCE_STACK_IDX] = a, this.RULE_STACK[++this.RULE_STACK_IDX] = e, this.currRuleShortName = e, this.currRuleLookaheadFuncs = this.lookAheadFuncsCache[e], this.cstInvocationStateUpdate(r);
  }
  isBackTracking() {
    return this.isBackTrackingStack.length !== 0;
  }
  getCurrRuleFullName() {
    const e = this.currRuleShortName;
    return this.shortRuleNameToFull[e];
  }
  shortRuleNameToFullName(e) {
    return this.shortRuleNameToFull[e];
  }
  isAtEndOfInput() {
    return this.tokenMatcher(this.LA(1), rr);
  }
  reset() {
    this.resetLexerState(), this.subruleIdx = 0, this.currRuleShortName = -1, this.currRuleLookaheadFuncs = [], this.isBackTrackingStack = [], this.errors = [], this.RULE_STACK_IDX = -1, this.RULE_OCCURRENCE_STACK_IDX = -1, this.CST_STACK = [];
  }
  /**
   * Hook called before the root-level parsing rule is invoked.
   * This is only called when a rule is invoked directly by the consumer
   * (e.g., `parser.json()`), not when invoked as a sub-rule via SUBRULE.
   *
   * Override this method to perform actions before parsing begins.
   * The default implementation is a no-op.
   *
   * @param ruleName - The name of the root rule being invoked.
   */
  onBeforeParse(e) {
    for (let r = 0; r < this.maxLookahead + 1; r++)
      this.tokVector.push(Is);
  }
  /**
   * Hook called after the root-level parsing rule has completed (or thrown).
   * This is only called when a rule is invoked directly by the consumer
   * (e.g., `parser.json()`), not when invoked as a sub-rule via SUBRULE.
   *
   * This hook is called in a `finally` block, so it executes regardless of
   * whether parsing succeeded or threw an error.
   *
   * Override this method to perform actions after parsing completes.
   * The default implementation is a no-op.
   *
   * @param ruleName - The name of the root rule that was invoked.
   */
  onAfterParse(e) {
    if (this.isAtEndOfInput() === !1) {
      const r = this.LA(1), a = this.errorMessageProvider.buildNotAllInputParsedMessage({
        firstRedundant: r,
        ruleName: this.getCurrRuleFullName()
      });
      this.SAVE_ERROR(new fb(a, r));
    }
    for (; this.tokVector.at(-1) === Is; )
      this.tokVector.pop();
  }
}, s(xa, "RecognizerEngine"), xa), Ga, Ab = (Ga = class {
  initErrorHandler(e) {
    this._errors = [], this.errorMessageProvider = Object.hasOwn(e, "errorMessageProvider") ? e.errorMessageProvider : nr.errorMessageProvider;
  }
  SAVE_ERROR(e) {
    if (Zo(e))
      return e.context = {
        ruleStack: this.getHumanReadableRuleStack(),
        ruleOccurrenceStack: this.RULE_OCCURRENCE_STACK.slice(0, this.RULE_OCCURRENCE_STACK_IDX + 1)
      }, this._errors.push(e), e;
    throw Error("Trying to save an Error which is not a RecognitionException");
  }
  get errors() {
    return [...this._errors];
  }
  set errors(e) {
    this._errors = e;
  }
  // TODO: consider caching the error message computed information
  raiseEarlyExitException(e, r, a) {
    const n = this.getCurrRuleFullName(), i = this.getGAstProductions()[n], u = hl(e, i, r, this.maxLookahead)[0], l = [];
    for (let f = 1; f <= this.maxLookahead; f++)
      l.push(this.LA(f));
    const c = this.errorMessageProvider.buildEarlyExitMessage({
      expectedIterationPaths: u,
      actual: l,
      previous: this.LA(0),
      customUserDescription: a,
      ruleName: n
    });
    throw this.SAVE_ERROR(new pb(c, this.LA(1), this.LA(0)));
  }
  // TODO: consider caching the error message computed information
  raiseNoAltException(e, r) {
    const a = this.getCurrRuleFullName(), n = this.getGAstProductions()[a], i = ml(e, n, this.maxLookahead), o = [];
    for (let c = 1; c <= this.maxLookahead; c++)
      o.push(this.LA(c));
    const u = this.LA(0), l = this.errorMessageProvider.buildNoViableAltMessage({
      expectedPathsPerAlt: i,
      actual: o,
      previous: u,
      customUserDescription: r,
      ruleName: this.getCurrRuleFullName()
    });
    throw this.SAVE_ERROR(new cb(l, this.LA(1), u));
  }
}, s(Ga, "ErrorHandler"), Ga), Ju = {
  description: "This Object indicates the Parser is during Recording Phase"
};
Object.freeze(Ju);
var Fm = !0, jm = 255, cT = Md({ name: "RECORDING_PHASE_TOKEN", pattern: ot.NA });
zs([cT]);
var fT = Wu(
  cT,
  `This IToken indicates the Parser is in Recording Phase
	See: https://chevrotain.io/docs/guide/internals.html#grammar-recording for details`,
  // Negative positions are less likely to cause errors if the output of LA or CONSUME
  // is incorrectly used during the recording phase.
  -1,
  -1,
  -1,
  -1,
  -1,
  -1
);
Object.freeze(fT);
var Eb = {
  name: `This CSTNode indicates the Parser is in Recording Phase
	See: https://chevrotain.io/docs/guide/internals.html#grammar-recording for details`,
  children: {}
}, Fa, Cb = (Fa = class {
  initGastRecorder(e) {
    this.recordingProdStack = [], this.RECORDING_PHASE = !1;
  }
  enableRecording() {
    this.RECORDING_PHASE = !0, this.TRACE_INIT("Enable Recording", () => {
      for (let e = 0; e < 10; e++) {
        const r = e > 0 ? e : "";
        this[`CONSUME${r}`] = function(a, n) {
          return this.consumeInternalRecord(a, e, n);
        }, this[`SUBRULE${r}`] = function(a, n) {
          return this.subruleInternalRecord(a, e, n);
        }, this[`OPTION${r}`] = function(a) {
          return this.optionInternalRecord(a, e);
        }, this[`OR${r}`] = function(a) {
          return this.orInternalRecord(a, e);
        }, this[`MANY${r}`] = function(a) {
          this.manyInternalRecord(e, a);
        }, this[`MANY_SEP${r}`] = function(a) {
          this.manySepFirstInternalRecord(e, a);
        }, this[`AT_LEAST_ONE${r}`] = function(a) {
          this.atLeastOneInternalRecord(e, a);
        }, this[`AT_LEAST_ONE_SEP${r}`] = function(a) {
          this.atLeastOneSepFirstInternalRecord(e, a);
        };
      }
      this.consume = function(e, r, a) {
        return this.consumeInternalRecord(r, e, a);
      }, this.subrule = function(e, r, a) {
        return this.subruleInternalRecord(r, e, a);
      }, this.option = function(e, r) {
        return this.optionInternalRecord(r, e);
      }, this.or = function(e, r) {
        return this.orInternalRecord(r, e);
      }, this.many = function(e, r) {
        this.manyInternalRecord(e, r);
      }, this.atLeastOne = function(e, r) {
        this.atLeastOneInternalRecord(e, r);
      }, this.ACTION = this.ACTION_RECORD, this.BACKTRACK = this.BACKTRACK_RECORD, this.LA = this.LA_RECORD;
    });
  }
  disableRecording() {
    this.RECORDING_PHASE = !1, this.TRACE_INIT("Deleting Recording methods", () => {
      const e = this;
      for (let r = 0; r < 10; r++) {
        const a = r > 0 ? r : "";
        delete e[`CONSUME${a}`], delete e[`SUBRULE${a}`], delete e[`OPTION${a}`], delete e[`OR${a}`], delete e[`MANY${a}`], delete e[`MANY_SEP${a}`], delete e[`AT_LEAST_ONE${a}`], delete e[`AT_LEAST_ONE_SEP${a}`];
      }
      delete e.consume, delete e.subrule, delete e.option, delete e.or, delete e.many, delete e.atLeastOne, delete e.ACTION, delete e.BACKTRACK, delete e.LA;
    });
  }
  //   Parser methods are called inside an ACTION?
  //   Maybe try/catch/finally on ACTIONS while disabling the recorders state changes?
  // @ts-expect-error -- noop place holder
  ACTION_RECORD(e) {
  }
  // Executing backtracking logic will break our recording logic assumptions
  BACKTRACK_RECORD(e, r) {
    return () => !0;
  }
  // LA is part of the official API and may be used for custom lookahead logic
  // by end users who may forget to wrap it in ACTION or inside a GATE
  LA_RECORD(e) {
    return Is;
  }
  topLevelRuleRecord(e, r) {
    try {
      const a = new Ds({ definition: [], name: e });
      return a.name = e, this.recordingProdStack.push(a), r.call(this), this.recordingProdStack.pop(), a;
    } catch (a) {
      if (a.KNOWN_RECORDER_ERROR !== !0)
        try {
          a.message = a.message + `
	 This error was thrown during the "grammar recording phase" For more info see:
	https://chevrotain.io/docs/guide/internals.html#grammar-recording`;
        } catch {
          throw a;
        }
      throw a;
    }
  }
  // Implementation of parsing DSL
  optionInternalRecord(e, r) {
    return Sn.call(this, Ve, e, r);
  }
  atLeastOneInternalRecord(e, r) {
    Sn.call(this, ht, r, e);
  }
  atLeastOneSepFirstInternalRecord(e, r) {
    Sn.call(this, yt, r, e, Fm);
  }
  manyInternalRecord(e, r) {
    Sn.call(this, Pe, r, e);
  }
  manySepFirstInternalRecord(e, r) {
    Sn.call(this, ut, r, e, Fm);
  }
  orInternalRecord(e, r) {
    return pT.call(this, e, r);
  }
  subruleInternalRecord(e, r, a) {
    if (Qo(r), !e || !Object.hasOwn(e, "ruleName")) {
      const u = new Error(`<SUBRULE${Rp(r)}> argument is invalid expecting a Parser method reference but got: <${JSON.stringify(e)}>
 inside top level rule: <${this.recordingProdStack[0].name}>`);
      throw u.KNOWN_RECORDER_ERROR = !0, u;
    }
    const n = this.recordingProdStack.at(-1), i = e.ruleName, o = new et({
      idx: r,
      nonTerminalName: i,
      label: a == null ? void 0 : a.LABEL,
      // The resolving of the `referencedRule` property will be done once all the Rule's GASTs have been created
      referencedRule: void 0
    });
    return n.definition.push(o), this.outputCst ? Eb : Ju;
  }
  consumeInternalRecord(e, r, a) {
    if (Qo(r), !Nd(e)) {
      const o = new Error(`<CONSUME${Rp(r)}> argument is invalid expecting a TokenType reference but got: <${JSON.stringify(e)}>
 inside top level rule: <${this.recordingProdStack[0].name}>`);
      throw o.KNOWN_RECORDER_ERROR = !0, o;
    }
    const n = this.recordingProdStack.at(-1), i = new $e({
      idx: r,
      terminalType: e,
      label: a == null ? void 0 : a.LABEL
    });
    return n.definition.push(i), fT;
  }
}, s(Fa, "GastRecorder"), Fa);
function Sn(t, e, r, a = !1) {
  Qo(r);
  const n = this.recordingProdStack.at(-1), i = typeof e == "function" ? e : e.DEF, o = new t({ definition: [], idx: r });
  return a && (o.separator = e.SEP), Object.hasOwn(e, "MAX_LOOKAHEAD") && (o.maxLookahead = e.MAX_LOOKAHEAD), this.recordingProdStack.push(o), i.call(this), n.definition.push(o), this.recordingProdStack.pop(), Ju;
}
s(Sn, "recordProd");
function pT(t, e) {
  Qo(e);
  const r = this.recordingProdStack.at(-1), a = Array.isArray(t) === !1, n = a === !1 ? t : t.DEF, i = new ct({
    definition: [],
    idx: e,
    ignoreAmbiguities: a && t.IGNORE_AMBIGUITIES === !0
  });
  Object.hasOwn(t, "MAX_LOOKAHEAD") && (i.maxLookahead = t.MAX_LOOKAHEAD);
  const o = n.some((u) => typeof u.GATE == "function");
  return i.hasPredicates = o, r.definition.push(i), n.forEach((u) => {
    const l = new lt({ definition: [] });
    i.definition.push(l), Object.hasOwn(u, "IGNORE_AMBIGUITIES") ? l.ignoreAmbiguities = u.IGNORE_AMBIGUITIES : Object.hasOwn(u, "GATE") && (l.ignoreAmbiguities = !0), this.recordingProdStack.push(l), u.ALT.call(this), this.recordingProdStack.pop();
  }), Ju;
}
s(pT, "recordOrProd");
function Rp(t) {
  return t === 0 ? "" : `${t}`;
}
s(Rp, "getIdxSuffix");
function Qo(t) {
  if (t < 0 || t > jm) {
    const e = new Error(
      // The stack trace will contain all the needed details
      `Invalid DSL Method idx value: <${t}>
	Idx value must be a none negative value smaller than ${jm + 1}`
    );
    throw e.KNOWN_RECORDER_ERROR = !0, e;
  }
}
s(Qo, "assertMethodIdxIsValid");
var ja, bb = (ja = class {
  initPerformanceTracer(e) {
    if (Object.hasOwn(e, "traceInitPerf")) {
      const r = e.traceInitPerf, a = typeof r == "number";
      this.traceInitMaxIdent = a ? r : 1 / 0, this.traceInitPerf = a ? r > 0 : r;
    } else
      this.traceInitMaxIdent = 0, this.traceInitPerf = nr.traceInitPerf;
    this.traceInitIndent = -1;
  }
  TRACE_INIT(e, r) {
    if (this.traceInitPerf === !0) {
      this.traceInitIndent++;
      const a = new Array(this.traceInitIndent + 1).join("	");
      this.traceInitIndent < this.traceInitMaxIdent && console.log(`${a}--> <${e}>`);
      const { time: n, value: i } = _d(r), o = n > 10 ? console.warn : console.log;
      return this.traceInitIndent < this.traceInitMaxIdent && o(`${a}<-- <${e}> time: ${n}ms`), this.traceInitIndent--, i;
    } else
      return r();
  }
}, s(ja, "PerformanceTracer"), ja);
function dT(t, e) {
  e.forEach((r) => {
    const a = r.prototype;
    Object.getOwnPropertyNames(a).forEach((n) => {
      if (n === "constructor")
        return;
      const i = Object.getOwnPropertyDescriptor(a, n);
      i && (i.get || i.set) ? Object.defineProperty(t.prototype, n, i) : t.prototype[n] = r.prototype[n];
    });
  });
}
s(dT, "applyMixins");
var Is = Wu(rr, "", -1, -1, -1, -1, -1, -1);
Object.freeze(Is);
var nr = Object.freeze({
  recoveryEnabled: !1,
  maxLookahead: 3,
  dynamicTokensEnabled: !1,
  outputCst: !0,
  errorMessageProvider: Gn,
  nodeLocationTracking: "none",
  traceInitPerf: !1,
  skipValidations: !1
}), Iu = Object.freeze({
  recoveryValueFunc: /* @__PURE__ */ s(() => {
  }, "recoveryValueFunc"),
  resyncEnabled: !0
}), tt;
(function(t) {
  t[t.INVALID_RULE_NAME = 0] = "INVALID_RULE_NAME", t[t.DUPLICATE_RULE_NAME = 1] = "DUPLICATE_RULE_NAME", t[t.INVALID_RULE_OVERRIDE = 2] = "INVALID_RULE_OVERRIDE", t[t.DUPLICATE_PRODUCTIONS = 3] = "DUPLICATE_PRODUCTIONS", t[t.UNRESOLVED_SUBRULE_REF = 4] = "UNRESOLVED_SUBRULE_REF", t[t.LEFT_RECURSION = 5] = "LEFT_RECURSION", t[t.NONE_LAST_EMPTY_ALT = 6] = "NONE_LAST_EMPTY_ALT", t[t.AMBIGUOUS_ALTS = 7] = "AMBIGUOUS_ALTS", t[t.CONFLICT_TOKENS_RULES_NAMESPACE = 8] = "CONFLICT_TOKENS_RULES_NAMESPACE", t[t.INVALID_TOKEN_NAME = 9] = "INVALID_TOKEN_NAME", t[t.NO_NON_EMPTY_LOOKAHEAD = 10] = "NO_NON_EMPTY_LOOKAHEAD", t[t.AMBIGUOUS_PREFIX_ALTS = 11] = "AMBIGUOUS_PREFIX_ALTS", t[t.TOO_MANY_ALTS = 12] = "TOO_MANY_ALTS", t[t.CUSTOM_LOOKAHEAD_VALIDATION = 13] = "CUSTOM_LOOKAHEAD_VALIDATION";
})(tt || (tt = {}));
function Ap(t = void 0) {
  return function() {
    return t;
  };
}
s(Ap, "EMPTY_ALT");
var zr, Ud = (zr = class {
  /**
   *  @deprecated use the **instance** method with the same name instead
   */
  static performSelfAnalysis(e) {
    throw Error("The **static** `performSelfAnalysis` method has been deprecated.	\nUse the **instance** method with the same name instead.");
  }
  performSelfAnalysis() {
    this.TRACE_INIT("performSelfAnalysis", () => {
      let e;
      this.selfAnalysisDone = !0;
      const r = this.className;
      this.TRACE_INIT("toFastProps", () => {
        Sd(this);
      }), this.TRACE_INIT("Grammar Recording", () => {
        try {
          this.enableRecording(), this.definedRulesNames.forEach((n) => {
            const o = this[n].originalGrammarAction;
            let u;
            this.TRACE_INIT(`${n} Rule`, () => {
              u = this.topLevelRuleRecord(n, o);
            }), this.gastProductionsCache[n] = u;
          });
        } finally {
          this.disableRecording();
        }
      });
      let a = [];
      if (this.TRACE_INIT("Grammar Resolving", () => {
        a = Vv({
          rules: Object.values(this.gastProductionsCache)
        }), this.definitionErrors = this.definitionErrors.concat(a);
      }), this.TRACE_INIT("Grammar Validations", () => {
        if (a.length === 0 && this.skipValidations === !1) {
          const n = Kv({
            rules: Object.values(this.gastProductionsCache),
            tokenTypes: Object.values(this.tokensMap),
            errMsgProvider: Fr,
            grammarName: r
          }), i = kv({
            lookaheadStrategy: this.lookaheadStrategy,
            rules: Object.values(this.gastProductionsCache),
            tokenTypes: Object.values(this.tokensMap),
            grammarName: r
          });
          this.definitionErrors = this.definitionErrors.concat(n, i);
        }
      }), this.definitionErrors.length === 0 && (this.recoveryEnabled && this.TRACE_INIT("computeAllProdsFollows", () => {
        const n = Gg(Object.values(this.gastProductionsCache));
        this.resyncFollows = n;
      }), this.TRACE_INIT("ComputeLookaheadFunctions", () => {
        var n, i;
        (i = (n = this.lookaheadStrategy).initialize) === null || i === void 0 || i.call(n, {
          rules: Object.values(this.gastProductionsCache)
        }), this.preComputeLookaheadFunctions(Object.values(this.gastProductionsCache));
      })), !zr.DEFER_DEFINITION_ERRORS_HANDLING && this.definitionErrors.length !== 0)
        throw e = this.definitionErrors.map((n) => n.message), new Error(`Parser Definition Errors detected:
 ${e.join(`
-------------------------------
`)}`);
    });
  }
  constructor(e, r) {
    this.definitionErrors = [], this.selfAnalysisDone = !1;
    const a = this;
    if (a.initErrorHandler(r), a.initLexerAdapter(), a.initLooksAhead(r), a.initRecognizerEngine(e, r), a.initRecoverable(r), a.initTreeBuilder(r), a.initGastRecorder(r), a.initPerformanceTracer(r), Object.hasOwn(r, "ignoredIssues"))
      throw new Error(`The <ignoredIssues> IParserConfig property has been deprecated.
	Please use the <IGNORE_AMBIGUITIES> flag on the relevant DSL method instead.
	See: https://chevrotain.io/docs/guide/resolving_grammar_errors.html#IGNORING_AMBIGUITIES
	For further details.`);
    this.skipValidations = Object.hasOwn(r, "skipValidations") ? r.skipValidations : nr.skipValidations;
  }
}, s(zr, "Parser"), zr);
Ud.DEFER_DEFINITION_ERRORS_HANDLING = !1;
dT(Ud, [
  mb,
  hb,
  vb,
  Tb,
  Rb,
  $b,
  Ab,
  Cb,
  bb
]);
var za, _b = (za = class extends Ud {
  constructor(e, r = nr) {
    const a = Object.assign({}, r);
    a.outputCst = !1, super(e, a);
  }
}, s(za, "EmbeddedActionsParser"), za);
function mT(t, e) {
  for (var r = -1, a = t == null ? 0 : t.length, n = Array(a); ++r < a; )
    n[r] = e(t[r], r, t);
  return n;
}
s(mT, "arrayMap");
var hT = mT;
function yT() {
  this.__data__ = [], this.size = 0;
}
s(yT, "listCacheClear");
var Sb = yT;
function gT(t, e) {
  return t === e || t !== t && e !== e;
}
s(gT, "eq");
var vT = gT;
function TT(t, e) {
  for (var r = t.length; r--; )
    if (vT(t[r][0], e))
      return r;
  return -1;
}
s(TT, "assocIndexOf");
var Zu = TT, wb = Array.prototype, Pb = wb.splice;
function $T(t) {
  var e = this.__data__, r = Zu(e, t);
  if (r < 0)
    return !1;
  var a = e.length - 1;
  return r == a ? e.pop() : Pb.call(e, r, 1), --this.size, !0;
}
s($T, "listCacheDelete");
var Ib = $T;
function RT(t) {
  var e = this.__data__, r = Zu(e, t);
  return r < 0 ? void 0 : e[r][1];
}
s(RT, "listCacheGet");
var kb = RT;
function AT(t) {
  return Zu(this.__data__, t) > -1;
}
s(AT, "listCacheHas");
var Nb = AT;
function ET(t, e) {
  var r = this.__data__, a = Zu(r, t);
  return a < 0 ? (++this.size, r.push([t, e])) : r[a][1] = e, this;
}
s(ET, "listCacheSet");
var Ob = ET;
function Wr(t) {
  var e = -1, r = t == null ? 0 : t.length;
  for (this.clear(); ++e < r; ) {
    var a = t[e];
    this.set(a[0], a[1]);
  }
}
s(Wr, "ListCache");
Wr.prototype.clear = Sb;
Wr.prototype.delete = Ib;
Wr.prototype.get = kb;
Wr.prototype.has = Nb;
Wr.prototype.set = Ob;
var Qu = Wr;
function CT() {
  this.__data__ = new Qu(), this.size = 0;
}
s(CT, "stackClear");
var Mb = CT;
function bT(t) {
  var e = this.__data__, r = e.delete(t);
  return this.size = e.size, r;
}
s(bT, "stackDelete");
var Lb = bT;
function _T(t) {
  return this.__data__.get(t);
}
s(_T, "stackGet");
var Db = _T;
function ST(t) {
  return this.__data__.has(t);
}
s(ST, "stackHas");
var xb = ST, Gb = typeof global == "object" && global && global.Object === Object && global, wT = Gb, Fb = typeof self == "object" && self && self.Object === Object && self, jb = wT || Fb || Function("return this")(), ar = jb, zb = ar.Symbol, xt = zb, PT = Object.prototype, Ub = PT.hasOwnProperty, Bb = PT.toString, mo = xt ? xt.toStringTag : void 0;
function IT(t) {
  var e = Ub.call(t, mo), r = t[mo];
  try {
    t[mo] = void 0;
    var a = !0;
  } catch {
  }
  var n = Bb.call(t);
  return a && (e ? t[mo] = r : delete t[mo]), n;
}
s(IT, "getRawTag");
var Vb = IT, Kb = Object.prototype, Wb = Kb.toString;
function kT(t) {
  return Wb.call(t);
}
s(kT, "objectToString");
var qb = kT, Hb = "[object Null]", Yb = "[object Undefined]", zm = xt ? xt.toStringTag : void 0;
function NT(t) {
  return t == null ? t === void 0 ? Yb : Hb : zm && zm in Object(t) ? Vb(t) : qb(t);
}
s(NT, "baseGetTag");
var Bs = NT;
function OT(t) {
  var e = typeof t;
  return t != null && (e == "object" || e == "function");
}
s(OT, "isObject");
var Bd = OT, Xb = "[object AsyncFunction]", Jb = "[object Function]", Zb = "[object GeneratorFunction]", Qb = "[object Proxy]";
function MT(t) {
  if (!Bd(t))
    return !1;
  var e = Bs(t);
  return e == Jb || e == Zb || e == Xb || e == Qb;
}
s(MT, "isFunction");
var LT = MT, e_ = ar["__core-js_shared__"], $c = e_, Um = (function() {
  var t = /[^.]+$/.exec($c && $c.keys && $c.keys.IE_PROTO || "");
  return t ? "Symbol(src)_1." + t : "";
})();
function DT(t) {
  return !!Um && Um in t;
}
s(DT, "isMasked");
var t_ = DT, r_ = Function.prototype, n_ = r_.toString;
function xT(t) {
  if (t != null) {
    try {
      return n_.call(t);
    } catch {
    }
    try {
      return t + "";
    } catch {
    }
  }
  return "";
}
s(xT, "toSource");
var qr = xT, a_ = /[\\^$.*+?()[\]{}|]/g, i_ = /^\[object .+?Constructor\]$/, s_ = Function.prototype, o_ = Object.prototype, l_ = s_.toString, u_ = o_.hasOwnProperty, c_ = RegExp(
  "^" + l_.call(u_).replace(a_, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
);
function GT(t) {
  if (!Bd(t) || t_(t))
    return !1;
  var e = LT(t) ? c_ : i_;
  return e.test(qr(t));
}
s(GT, "baseIsNative");
var f_ = GT;
function FT(t, e) {
  return t == null ? void 0 : t[e];
}
s(FT, "getValue");
var p_ = FT;
function jT(t, e) {
  var r = p_(t, e);
  return f_(r) ? r : void 0;
}
s(jT, "getNative");
var Vs = jT, d_ = Vs(ar, "Map"), el = d_, m_ = Vs(Object, "create"), tl = m_;
function zT() {
  this.__data__ = tl ? tl(null) : {}, this.size = 0;
}
s(zT, "hashClear");
var h_ = zT;
function UT(t) {
  var e = this.has(t) && delete this.__data__[t];
  return this.size -= e ? 1 : 0, e;
}
s(UT, "hashDelete");
var y_ = UT, g_ = "__lodash_hash_undefined__", v_ = Object.prototype, T_ = v_.hasOwnProperty;
function BT(t) {
  var e = this.__data__;
  if (tl) {
    var r = e[t];
    return r === g_ ? void 0 : r;
  }
  return T_.call(e, t) ? e[t] : void 0;
}
s(BT, "hashGet");
var $_ = BT, R_ = Object.prototype, A_ = R_.hasOwnProperty;
function VT(t) {
  var e = this.__data__;
  return tl ? e[t] !== void 0 : A_.call(e, t);
}
s(VT, "hashHas");
var E_ = VT, C_ = "__lodash_hash_undefined__";
function KT(t, e) {
  var r = this.__data__;
  return this.size += this.has(t) ? 0 : 1, r[t] = tl && e === void 0 ? C_ : e, this;
}
s(KT, "hashSet");
var b_ = KT;
function Hr(t) {
  var e = -1, r = t == null ? 0 : t.length;
  for (this.clear(); ++e < r; ) {
    var a = t[e];
    this.set(a[0], a[1]);
  }
}
s(Hr, "Hash");
Hr.prototype.clear = h_;
Hr.prototype.delete = y_;
Hr.prototype.get = $_;
Hr.prototype.has = E_;
Hr.prototype.set = b_;
var Bm = Hr;
function WT() {
  this.size = 0, this.__data__ = {
    hash: new Bm(),
    map: new (el || Qu)(),
    string: new Bm()
  };
}
s(WT, "mapCacheClear");
var __ = WT;
function qT(t) {
  var e = typeof t;
  return e == "string" || e == "number" || e == "symbol" || e == "boolean" ? t !== "__proto__" : t === null;
}
s(qT, "isKeyable");
var S_ = qT;
function HT(t, e) {
  var r = t.__data__;
  return S_(e) ? r[typeof e == "string" ? "string" : "hash"] : r.map;
}
s(HT, "getMapData");
var ec = HT;
function YT(t) {
  var e = ec(this, t).delete(t);
  return this.size -= e ? 1 : 0, e;
}
s(YT, "mapCacheDelete");
var w_ = YT;
function XT(t) {
  return ec(this, t).get(t);
}
s(XT, "mapCacheGet");
var P_ = XT;
function JT(t) {
  return ec(this, t).has(t);
}
s(JT, "mapCacheHas");
var I_ = JT;
function ZT(t, e) {
  var r = ec(this, t), a = r.size;
  return r.set(t, e), this.size += r.size == a ? 0 : 1, this;
}
s(ZT, "mapCacheSet");
var k_ = ZT;
function Yr(t) {
  var e = -1, r = t == null ? 0 : t.length;
  for (this.clear(); ++e < r; ) {
    var a = t[e];
    this.set(a[0], a[1]);
  }
}
s(Yr, "MapCache");
Yr.prototype.clear = __;
Yr.prototype.delete = w_;
Yr.prototype.get = P_;
Yr.prototype.has = I_;
Yr.prototype.set = k_;
var tc = Yr, N_ = 200;
function QT(t, e) {
  var r = this.__data__;
  if (r instanceof Qu) {
    var a = r.__data__;
    if (!el || a.length < N_ - 1)
      return a.push([t, e]), this.size = ++r.size, this;
    r = this.__data__ = new tc(a);
  }
  return r.set(t, e), this.size = r.size, this;
}
s(QT, "stackSet");
var O_ = QT;
function Xr(t) {
  var e = this.__data__ = new Qu(t);
  this.size = e.size;
}
s(Xr, "Stack");
Xr.prototype.clear = Mb;
Xr.prototype.delete = Lb;
Xr.prototype.get = Db;
Xr.prototype.has = xb;
Xr.prototype.set = O_;
var lu = Xr, M_ = "__lodash_hash_undefined__";
function e$(t) {
  return this.__data__.set(t, M_), this;
}
s(e$, "setCacheAdd");
var L_ = e$;
function t$(t) {
  return this.__data__.has(t);
}
s(t$, "setCacheHas");
var D_ = t$;
function rl(t) {
  var e = -1, r = t == null ? 0 : t.length;
  for (this.__data__ = new tc(); ++e < r; )
    this.add(t[e]);
}
s(rl, "SetCache");
rl.prototype.add = rl.prototype.push = L_;
rl.prototype.has = D_;
var r$ = rl;
function n$(t, e) {
  for (var r = -1, a = t == null ? 0 : t.length; ++r < a; )
    if (e(t[r], r, t))
      return !0;
  return !1;
}
s(n$, "arraySome");
var x_ = n$;
function a$(t, e) {
  return t.has(e);
}
s(a$, "cacheHas");
var i$ = a$, G_ = 1, F_ = 2;
function s$(t, e, r, a, n, i) {
  var o = r & G_, u = t.length, l = e.length;
  if (u != l && !(o && l > u))
    return !1;
  var c = i.get(t), f = i.get(e);
  if (c && f)
    return c == e && f == t;
  var p = -1, h = !0, y = r & F_ ? new r$() : void 0;
  for (i.set(t, e), i.set(e, t); ++p < u; ) {
    var A = t[p], v = e[p];
    if (a)
      var R = o ? a(v, A, p, e, t, i) : a(A, v, p, t, e, i);
    if (R !== void 0) {
      if (R)
        continue;
      h = !1;
      break;
    }
    if (y) {
      if (!x_(e, function(m, g) {
        if (!i$(y, g) && (A === m || n(A, m, r, a, i)))
          return y.push(g);
      })) {
        h = !1;
        break;
      }
    } else if (!(A === v || n(A, v, r, a, i))) {
      h = !1;
      break;
    }
  }
  return i.delete(t), i.delete(e), h;
}
s(s$, "equalArrays");
var o$ = s$, j_ = ar.Uint8Array, Vm = j_;
function l$(t) {
  var e = -1, r = Array(t.size);
  return t.forEach(function(a, n) {
    r[++e] = [n, a];
  }), r;
}
s(l$, "mapToArray");
var z_ = l$;
function u$(t) {
  var e = -1, r = Array(t.size);
  return t.forEach(function(a) {
    r[++e] = a;
  }), r;
}
s(u$, "setToArray");
var Vd = u$, U_ = 1, B_ = 2, V_ = "[object Boolean]", K_ = "[object Date]", W_ = "[object Error]", q_ = "[object Map]", H_ = "[object Number]", Y_ = "[object RegExp]", X_ = "[object Set]", J_ = "[object String]", Z_ = "[object Symbol]", Q_ = "[object ArrayBuffer]", eS = "[object DataView]", Km = xt ? xt.prototype : void 0, Rc = Km ? Km.valueOf : void 0;
function c$(t, e, r, a, n, i, o) {
  switch (r) {
    case eS:
      if (t.byteLength != e.byteLength || t.byteOffset != e.byteOffset)
        return !1;
      t = t.buffer, e = e.buffer;
    case Q_:
      return !(t.byteLength != e.byteLength || !i(new Vm(t), new Vm(e)));
    case V_:
    case K_:
    case H_:
      return vT(+t, +e);
    case W_:
      return t.name == e.name && t.message == e.message;
    case Y_:
    case J_:
      return t == e + "";
    case q_:
      var u = z_;
    case X_:
      var l = a & U_;
      if (u || (u = Vd), t.size != e.size && !l)
        return !1;
      var c = o.get(t);
      if (c)
        return c == e;
      a |= B_, o.set(t, e);
      var f = o$(u(t), u(e), a, n, i, o);
      return o.delete(t), f;
    case Z_:
      if (Rc)
        return Rc.call(t) == Rc.call(e);
  }
  return !1;
}
s(c$, "equalByTag");
var tS = c$;
function f$(t, e) {
  for (var r = -1, a = e.length, n = t.length; ++r < a; )
    t[n + r] = e[r];
  return t;
}
s(f$, "arrayPush");
var p$ = f$, rS = Array.isArray, rt = rS;
function d$(t, e, r) {
  var a = e(t);
  return rt(t) ? a : p$(a, r(t));
}
s(d$, "baseGetAllKeys");
var nS = d$;
function m$(t, e) {
  for (var r = -1, a = t == null ? 0 : t.length, n = 0, i = []; ++r < a; ) {
    var o = t[r];
    e(o, r, t) && (i[n++] = o);
  }
  return i;
}
s(m$, "arrayFilter");
var h$ = m$;
function y$() {
  return [];
}
s(y$, "stubArray");
var aS = y$, iS = Object.prototype, sS = iS.propertyIsEnumerable, Wm = Object.getOwnPropertySymbols, oS = Wm ? function(t) {
  return t == null ? [] : (t = Object(t), h$(Wm(t), function(e) {
    return sS.call(t, e);
  }));
} : aS, lS = oS;
function g$(t, e) {
  for (var r = -1, a = Array(t); ++r < t; )
    a[r] = e(r);
  return a;
}
s(g$, "baseTimes");
var uS = g$;
function v$(t) {
  return t != null && typeof t == "object";
}
s(v$, "isObjectLike");
var ks = v$, cS = "[object Arguments]";
function T$(t) {
  return ks(t) && Bs(t) == cS;
}
s(T$, "baseIsArguments");
var qm = T$, $$ = Object.prototype, fS = $$.hasOwnProperty, pS = $$.propertyIsEnumerable, dS = qm(/* @__PURE__ */ (function() {
  return arguments;
})()) ? qm : function(t) {
  return ks(t) && fS.call(t, "callee") && !pS.call(t, "callee");
}, rc = dS;
function R$() {
  return !1;
}
s(R$, "stubFalse");
var mS = R$, A$ = typeof exports == "object" && exports && !exports.nodeType && exports, Hm = A$ && typeof module == "object" && module && !module.nodeType && module, hS = Hm && Hm.exports === A$, Ym = hS ? ar.Buffer : void 0, yS = Ym ? Ym.isBuffer : void 0, gS = yS || mS, ku = gS, vS = 9007199254740991, TS = /^(?:0|[1-9]\d*)$/;
function E$(t, e) {
  var r = typeof t;
  return e = e ?? vS, !!e && (r == "number" || r != "symbol" && TS.test(t)) && t > -1 && t % 1 == 0 && t < e;
}
s(E$, "isIndex");
var C$ = E$, $S = 9007199254740991;
function b$(t) {
  return typeof t == "number" && t > -1 && t % 1 == 0 && t <= $S;
}
s(b$, "isLength");
var Kd = b$, RS = "[object Arguments]", AS = "[object Array]", ES = "[object Boolean]", CS = "[object Date]", bS = "[object Error]", _S = "[object Function]", SS = "[object Map]", wS = "[object Number]", PS = "[object Object]", IS = "[object RegExp]", kS = "[object Set]", NS = "[object String]", OS = "[object WeakMap]", MS = "[object ArrayBuffer]", LS = "[object DataView]", DS = "[object Float32Array]", xS = "[object Float64Array]", GS = "[object Int8Array]", FS = "[object Int16Array]", jS = "[object Int32Array]", zS = "[object Uint8Array]", US = "[object Uint8ClampedArray]", BS = "[object Uint16Array]", VS = "[object Uint32Array]", Te = {};
Te[DS] = Te[xS] = Te[GS] = Te[FS] = Te[jS] = Te[zS] = Te[US] = Te[BS] = Te[VS] = !0;
Te[RS] = Te[AS] = Te[MS] = Te[ES] = Te[LS] = Te[CS] = Te[bS] = Te[_S] = Te[SS] = Te[wS] = Te[PS] = Te[IS] = Te[kS] = Te[NS] = Te[OS] = !1;
function _$(t) {
  return ks(t) && Kd(t.length) && !!Te[Bs(t)];
}
s(_$, "baseIsTypedArray");
var KS = _$;
function S$(t) {
  return function(e) {
    return t(e);
  };
}
s(S$, "baseUnary");
var WS = S$, w$ = typeof exports == "object" && exports && !exports.nodeType && exports, Vo = w$ && typeof module == "object" && module && !module.nodeType && module, qS = Vo && Vo.exports === w$, Ac = qS && wT.process, HS = (function() {
  try {
    var t = Vo && Vo.require && Vo.require("util").types;
    return t || Ac && Ac.binding && Ac.binding("util");
  } catch {
  }
})(), Xm = HS, Jm = Xm && Xm.isTypedArray, YS = Jm ? WS(Jm) : KS, Wd = YS, XS = Object.prototype, JS = XS.hasOwnProperty;
function P$(t, e) {
  var r = rt(t), a = !r && rc(t), n = !r && !a && ku(t), i = !r && !a && !n && Wd(t), o = r || a || n || i, u = o ? uS(t.length, String) : [], l = u.length;
  for (var c in t)
    (e || JS.call(t, c)) && !(o && // Safari 9 has enumerable `arguments.length` in strict mode.
    (c == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
    n && (c == "offset" || c == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
    i && (c == "buffer" || c == "byteLength" || c == "byteOffset") || // Skip index properties.
    C$(c, l))) && u.push(c);
  return u;
}
s(P$, "arrayLikeKeys");
var ZS = P$, QS = Object.prototype;
function I$(t) {
  var e = t && t.constructor, r = typeof e == "function" && e.prototype || QS;
  return t === r;
}
s(I$, "isPrototype");
var k$ = I$;
function N$(t, e) {
  return function(r) {
    return t(e(r));
  };
}
s(N$, "overArg");
var ew = N$, tw = ew(Object.keys, Object), rw = tw, nw = Object.prototype, aw = nw.hasOwnProperty;
function O$(t) {
  if (!k$(t))
    return rw(t);
  var e = [];
  for (var r in Object(t))
    aw.call(t, r) && r != "constructor" && e.push(r);
  return e;
}
s(O$, "baseKeys");
var M$ = O$;
function L$(t) {
  return t != null && Kd(t.length) && !LT(t);
}
s(L$, "isArrayLike");
var nc = L$;
function D$(t) {
  return nc(t) ? ZS(t) : M$(t);
}
s(D$, "keys");
var qd = D$;
function x$(t) {
  return nS(t, qd, lS);
}
s(x$, "getAllKeys");
var Zm = x$, iw = 1, sw = Object.prototype, ow = sw.hasOwnProperty;
function G$(t, e, r, a, n, i) {
  var o = r & iw, u = Zm(t), l = u.length, c = Zm(e), f = c.length;
  if (l != f && !o)
    return !1;
  for (var p = l; p--; ) {
    var h = u[p];
    if (!(o ? h in e : ow.call(e, h)))
      return !1;
  }
  var y = i.get(t), A = i.get(e);
  if (y && A)
    return y == e && A == t;
  var v = !0;
  i.set(t, e), i.set(e, t);
  for (var R = o; ++p < l; ) {
    h = u[p];
    var m = t[h], g = e[h];
    if (a)
      var E = o ? a(g, m, h, e, t, i) : a(m, g, h, t, e, i);
    if (!(E === void 0 ? m === g || n(m, g, r, a, i) : E)) {
      v = !1;
      break;
    }
    R || (R = h == "constructor");
  }
  if (v && !R) {
    var _ = t.constructor, P = e.constructor;
    _ != P && "constructor" in t && "constructor" in e && !(typeof _ == "function" && _ instanceof _ && typeof P == "function" && P instanceof P) && (v = !1);
  }
  return i.delete(t), i.delete(e), v;
}
s(G$, "equalObjects");
var lw = G$, uw = Vs(ar, "DataView"), Ep = uw, cw = Vs(ar, "Promise"), Cp = cw, fw = Vs(ar, "Set"), zn = fw, pw = Vs(ar, "WeakMap"), bp = pw, Qm = "[object Map]", dw = "[object Object]", eh = "[object Promise]", th = "[object Set]", rh = "[object WeakMap]", nh = "[object DataView]", mw = qr(Ep), hw = qr(el), yw = qr(Cp), gw = qr(zn), vw = qr(bp), Mr = Bs;
(Ep && Mr(new Ep(new ArrayBuffer(1))) != nh || el && Mr(new el()) != Qm || Cp && Mr(Cp.resolve()) != eh || zn && Mr(new zn()) != th || bp && Mr(new bp()) != rh) && (Mr = /* @__PURE__ */ s(function(t) {
  var e = Bs(t), r = e == dw ? t.constructor : void 0, a = r ? qr(r) : "";
  if (a)
    switch (a) {
      case mw:
        return nh;
      case hw:
        return Qm;
      case yw:
        return eh;
      case gw:
        return th;
      case vw:
        return rh;
    }
  return e;
}, "getTag"));
var _p = Mr, Tw = 1, ah = "[object Arguments]", ih = "[object Array]", Cl = "[object Object]", $w = Object.prototype, sh = $w.hasOwnProperty;
function F$(t, e, r, a, n, i) {
  var o = rt(t), u = rt(e), l = o ? ih : _p(t), c = u ? ih : _p(e);
  l = l == ah ? Cl : l, c = c == ah ? Cl : c;
  var f = l == Cl, p = c == Cl, h = l == c;
  if (h && ku(t)) {
    if (!ku(e))
      return !1;
    o = !0, f = !1;
  }
  if (h && !f)
    return i || (i = new lu()), o || Wd(t) ? o$(t, e, r, a, n, i) : tS(t, e, l, r, a, n, i);
  if (!(r & Tw)) {
    var y = f && sh.call(t, "__wrapped__"), A = p && sh.call(e, "__wrapped__");
    if (y || A) {
      var v = y ? t.value() : t, R = A ? e.value() : e;
      return i || (i = new lu()), n(v, R, r, a, i);
    }
  }
  return h ? (i || (i = new lu()), lw(t, e, r, a, n, i)) : !1;
}
s(F$, "baseIsEqualDeep");
var Rw = F$;
function Hd(t, e, r, a, n) {
  return t === e ? !0 : t == null || e == null || !ks(t) && !ks(e) ? t !== t && e !== e : Rw(t, e, r, a, Hd, n);
}
s(Hd, "baseIsEqual");
var j$ = Hd, Aw = 1, Ew = 2;
function z$(t, e, r, a) {
  var n = r.length, i = n, o = !a;
  if (t == null)
    return !i;
  for (t = Object(t); n--; ) {
    var u = r[n];
    if (o && u[2] ? u[1] !== t[u[0]] : !(u[0] in t))
      return !1;
  }
  for (; ++n < i; ) {
    u = r[n];
    var l = u[0], c = t[l], f = u[1];
    if (o && u[2]) {
      if (c === void 0 && !(l in t))
        return !1;
    } else {
      var p = new lu();
      if (a)
        var h = a(c, f, l, t, e, p);
      if (!(h === void 0 ? j$(f, c, Aw | Ew, a, p) : h))
        return !1;
    }
  }
  return !0;
}
s(z$, "baseIsMatch");
var Cw = z$;
function U$(t) {
  return t === t && !Bd(t);
}
s(U$, "isStrictComparable");
var B$ = U$;
function V$(t) {
  for (var e = qd(t), r = e.length; r--; ) {
    var a = e[r], n = t[a];
    e[r] = [a, n, B$(n)];
  }
  return e;
}
s(V$, "getMatchData");
var bw = V$;
function K$(t, e) {
  return function(r) {
    return r == null ? !1 : r[t] === e && (e !== void 0 || t in Object(r));
  };
}
s(K$, "matchesStrictComparable");
var W$ = K$;
function q$(t) {
  var e = bw(t);
  return e.length == 1 && e[0][2] ? W$(e[0][0], e[0][1]) : function(r) {
    return r === t || Cw(r, t, e);
  };
}
s(q$, "baseMatches");
var _w = q$, Sw = "[object Symbol]";
function H$(t) {
  return typeof t == "symbol" || ks(t) && Bs(t) == Sw;
}
s(H$, "isSymbol");
var ac = H$, ww = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, Pw = /^\w*$/;
function Y$(t, e) {
  if (rt(t))
    return !1;
  var r = typeof t;
  return r == "number" || r == "symbol" || r == "boolean" || t == null || ac(t) ? !0 : Pw.test(t) || !ww.test(t) || e != null && t in Object(e);
}
s(Y$, "isKey");
var Yd = Y$, Iw = "Expected a function";
function ic(t, e) {
  if (typeof t != "function" || e != null && typeof e != "function")
    throw new TypeError(Iw);
  var r = /* @__PURE__ */ s(function() {
    var a = arguments, n = e ? e.apply(this, a) : a[0], i = r.cache;
    if (i.has(n))
      return i.get(n);
    var o = t.apply(this, a);
    return r.cache = i.set(n, o) || i, o;
  }, "memoized");
  return r.cache = new (ic.Cache || tc)(), r;
}
s(ic, "memoize");
ic.Cache = tc;
var kw = ic, Nw = 500;
function X$(t) {
  var e = kw(t, function(a) {
    return r.size === Nw && r.clear(), a;
  }), r = e.cache;
  return e;
}
s(X$, "memoizeCapped");
var Ow = X$, Mw = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, Lw = /\\(\\)?/g, Dw = Ow(function(t) {
  var e = [];
  return t.charCodeAt(0) === 46 && e.push(""), t.replace(Mw, function(r, a, n, i) {
    e.push(n ? i.replace(Lw, "$1") : a || r);
  }), e;
}), xw = Dw, oh = xt ? xt.prototype : void 0, lh = oh ? oh.toString : void 0;
function Xd(t) {
  if (typeof t == "string")
    return t;
  if (rt(t))
    return hT(t, Xd) + "";
  if (ac(t))
    return lh ? lh.call(t) : "";
  var e = t + "";
  return e == "0" && 1 / t == -1 / 0 ? "-0" : e;
}
s(Xd, "baseToString");
var Gw = Xd;
function J$(t) {
  return t == null ? "" : Gw(t);
}
s(J$, "toString");
var Fw = J$;
function Z$(t, e) {
  return rt(t) ? t : Yd(t, e) ? [t] : xw(Fw(t));
}
s(Z$, "castPath");
var Q$ = Z$;
function eR(t) {
  if (typeof t == "string" || ac(t))
    return t;
  var e = t + "";
  return e == "0" && 1 / t == -1 / 0 ? "-0" : e;
}
s(eR, "toKey");
var sc = eR;
function tR(t, e) {
  e = Q$(e, t);
  for (var r = 0, a = e.length; t != null && r < a; )
    t = t[sc(e[r++])];
  return r && r == a ? t : void 0;
}
s(tR, "baseGet");
var rR = tR;
function nR(t, e, r) {
  var a = t == null ? void 0 : rR(t, e);
  return a === void 0 ? r : a;
}
s(nR, "get");
var jw = nR;
function aR(t, e) {
  return t != null && e in Object(t);
}
s(aR, "baseHasIn");
var zw = aR;
function iR(t, e, r) {
  e = Q$(e, t);
  for (var a = -1, n = e.length, i = !1; ++a < n; ) {
    var o = sc(e[a]);
    if (!(i = t != null && r(t, o)))
      break;
    t = t[o];
  }
  return i || ++a != n ? i : (n = t == null ? 0 : t.length, !!n && Kd(n) && C$(o, n) && (rt(t) || rc(t)));
}
s(iR, "hasPath");
var Uw = iR;
function sR(t, e) {
  return t != null && Uw(t, e, zw);
}
s(sR, "hasIn");
var Bw = sR, Vw = 1, Kw = 2;
function oR(t, e) {
  return Yd(t) && B$(e) ? W$(sc(t), e) : function(r) {
    var a = jw(r, t);
    return a === void 0 && a === e ? Bw(r, t) : j$(e, a, Vw | Kw);
  };
}
s(oR, "baseMatchesProperty");
var Ww = oR;
function lR(t) {
  return t;
}
s(lR, "identity");
var Jd = lR;
function uR(t) {
  return function(e) {
    return e == null ? void 0 : e[t];
  };
}
s(uR, "baseProperty");
var qw = uR;
function cR(t) {
  return function(e) {
    return rR(e, t);
  };
}
s(cR, "basePropertyDeep");
var Hw = cR;
function fR(t) {
  return Yd(t) ? qw(sc(t)) : Hw(t);
}
s(fR, "property");
var Yw = fR;
function pR(t) {
  return typeof t == "function" ? t : t == null ? Jd : typeof t == "object" ? rt(t) ? Ww(t[0], t[1]) : _w(t) : Yw(t);
}
s(pR, "baseIteratee");
var oc = pR;
function dR(t) {
  return function(e, r, a) {
    for (var n = -1, i = Object(e), o = a(e), u = o.length; u--; ) {
      var l = o[t ? u : ++n];
      if (r(i[l], l, i) === !1)
        break;
    }
    return e;
  };
}
s(dR, "createBaseFor");
var Xw = dR, Jw = Xw(), Zw = Jw;
function mR(t, e) {
  return t && Zw(t, e, qd);
}
s(mR, "baseForOwn");
var Qw = mR;
function hR(t, e) {
  return function(r, a) {
    if (r == null)
      return r;
    if (!nc(r))
      return t(r, a);
    for (var n = r.length, i = e ? n : -1, o = Object(r); (e ? i-- : ++i < n) && a(o[i], i, o) !== !1; )
      ;
    return r;
  };
}
s(hR, "createBaseEach");
var eP = hR, tP = eP(Qw), lc = tP;
function yR(t, e) {
  var r = -1, a = nc(t) ? Array(t.length) : [];
  return lc(t, function(n, i, o) {
    a[++r] = e(n, i, o);
  }), a;
}
s(yR, "baseMap");
var rP = yR;
function gR(t, e) {
  var r = rt(t) ? hT : rP;
  return r(t, oc(e));
}
s(gR, "map");
var Qt = gR;
function vR(t, e) {
  var r = [];
  return lc(t, function(a, n, i) {
    e(a, n, i) && r.push(a);
  }), r;
}
s(vR, "baseFilter");
var nP = vR;
function TR(t, e) {
  var r = rt(t) ? h$ : nP;
  return r(t, oc(e));
}
s(TR, "filter");
var aP = TR;
function Br(t, e, r) {
  return `${t.name}_${e}_${r}`;
}
s(Br, "buildATNKey");
var hr = 1, iP = 2, $R = 4, RR = 5, Jr = 7, sP = 8, oP = 9, lP = 10, uP = 11, AR = 12, Ua, Zd = (Ua = class {
  constructor(e) {
    this.target = e;
  }
  isEpsilon() {
    return !1;
  }
}, s(Ua, "AbstractTransition"), Ua), Ba, uc = (Ba = class extends Zd {
  constructor(e, r) {
    super(e), this.tokenType = r;
  }
}, s(Ba, "AtomTransition"), Ba), Va, ER = (Va = class extends Zd {
  constructor(e) {
    super(e);
  }
  isEpsilon() {
    return !0;
  }
}, s(Va, "EpsilonTransition"), Va), Ka, cc = (Ka = class extends Zd {
  constructor(e, r, a) {
    super(e), this.rule = r, this.followState = a;
  }
  isEpsilon() {
    return !0;
  }
}, s(Ka, "RuleTransition"), Ka);
function CR(t) {
  const e = {
    decisionMap: {},
    decisionStates: [],
    ruleToStartState: /* @__PURE__ */ new Map(),
    ruleToStopState: /* @__PURE__ */ new Map(),
    states: []
  };
  bR(e, t);
  const r = t.length;
  for (let a = 0; a < r; a++) {
    const n = t[a], i = gr(e, n, n);
    i !== void 0 && DR(e, n, i);
  }
  return e;
}
s(CR, "createATN");
function bR(t, e) {
  const r = e.length;
  for (let a = 0; a < r; a++) {
    const n = e[a], i = xe(t, n, void 0, {
      type: iP
    }), o = xe(t, n, void 0, {
      type: Jr
    });
    i.stop = o, t.ruleToStartState.set(n, i), t.ruleToStopState.set(n, o);
  }
}
s(bR, "createRuleStartAndStopATNStates");
function Qd(t, e, r) {
  return r instanceof $e ? fc(t, e, r.terminalType, r) : r instanceof et ? LR(t, e, r) : r instanceof ct ? IR(t, e, r) : r instanceof Ve ? kR(t, e, r) : r instanceof Pe ? _R(t, e, r) : r instanceof ut ? SR(t, e, r) : r instanceof ht ? wR(t, e, r) : r instanceof yt ? PR(t, e, r) : gr(t, e, r);
}
s(Qd, "atom");
function _R(t, e, r) {
  const a = xe(t, e, r, {
    type: RR
  });
  ir(t, a);
  const n = Zr(t, e, a, r, gr(t, e, r));
  return tm(t, e, r, n);
}
s(_R, "repetition");
function SR(t, e, r) {
  const a = xe(t, e, r, {
    type: RR
  });
  ir(t, a);
  const n = Zr(t, e, a, r, gr(t, e, r)), i = fc(t, e, r.separator, r);
  return tm(t, e, r, n, i);
}
s(SR, "repetitionSep");
function wR(t, e, r) {
  const a = xe(t, e, r, {
    type: $R
  });
  ir(t, a);
  const n = Zr(t, e, a, r, gr(t, e, r));
  return em(t, e, r, n);
}
s(wR, "repetitionMandatory");
function PR(t, e, r) {
  const a = xe(t, e, r, {
    type: $R
  });
  ir(t, a);
  const n = Zr(t, e, a, r, gr(t, e, r)), i = fc(t, e, r.separator, r);
  return em(t, e, r, n, i);
}
s(PR, "repetitionMandatorySep");
function IR(t, e, r) {
  const a = xe(t, e, r, {
    type: hr
  });
  ir(t, a);
  const n = Qt(r.definition, (o) => Qd(t, e, o));
  return Zr(t, e, a, r, ...n);
}
s(IR, "alternation");
function kR(t, e, r) {
  const a = xe(t, e, r, {
    type: hr
  });
  ir(t, a);
  const n = Zr(t, e, a, r, gr(t, e, r));
  return NR(t, e, r, n);
}
s(kR, "option");
function gr(t, e, r) {
  const a = aP(Qt(r.definition, (n) => Qd(t, e, n)), (n) => n !== void 0);
  return a.length === 1 ? a[0] : a.length === 0 ? void 0 : MR(t, a);
}
s(gr, "block");
function em(t, e, r, a, n) {
  const i = a.left, o = a.right, u = xe(t, e, r, {
    type: uP
  });
  ir(t, u);
  const l = xe(t, e, r, {
    type: AR
  });
  return i.loopback = u, l.loopback = u, t.decisionMap[Br(e, n ? "RepetitionMandatoryWithSeparator" : "RepetitionMandatory", r.idx)] = u, ke(o, u), n === void 0 ? (ke(u, i), ke(u, l)) : (ke(u, l), ke(u, n.left), ke(n.right, i)), {
    left: i,
    right: l
  };
}
s(em, "plus");
function tm(t, e, r, a, n) {
  const i = a.left, o = a.right, u = xe(t, e, r, {
    type: lP
  });
  ir(t, u);
  const l = xe(t, e, r, {
    type: AR
  }), c = xe(t, e, r, {
    type: oP
  });
  return u.loopback = c, l.loopback = c, ke(u, i), ke(u, l), ke(o, c), n !== void 0 ? (ke(c, l), ke(c, n.left), ke(n.right, i)) : ke(c, u), t.decisionMap[Br(e, n ? "RepetitionWithSeparator" : "Repetition", r.idx)] = u, {
    left: u,
    right: l
  };
}
s(tm, "star");
function NR(t, e, r, a) {
  const n = a.left, i = a.right;
  return ke(n, i), t.decisionMap[Br(e, "Option", r.idx)] = n, a;
}
s(NR, "optional");
function ir(t, e) {
  return t.decisionStates.push(e), e.decision = t.decisionStates.length - 1, e.decision;
}
s(ir, "defineDecisionState");
function Zr(t, e, r, a, ...n) {
  const i = xe(t, e, a, {
    type: sP,
    start: r
  });
  r.end = i;
  for (const u of n)
    u !== void 0 ? (ke(r, u.left), ke(u.right, i)) : ke(r, i);
  const o = {
    left: r,
    right: i
  };
  return t.decisionMap[Br(e, OR(a), a.idx)] = r, o;
}
s(Zr, "makeAlts");
function OR(t) {
  if (t instanceof ct)
    return "Alternation";
  if (t instanceof Ve)
    return "Option";
  if (t instanceof Pe)
    return "Repetition";
  if (t instanceof ut)
    return "RepetitionWithSeparator";
  if (t instanceof ht)
    return "RepetitionMandatory";
  if (t instanceof yt)
    return "RepetitionMandatoryWithSeparator";
  throw new Error("Invalid production type encountered");
}
s(OR, "getProdType");
function MR(t, e) {
  const r = e.length;
  for (let i = 0; i < r - 1; i++) {
    const o = e[i];
    let u;
    o.left.transitions.length === 1 && (u = o.left.transitions[0]);
    const l = u instanceof cc, c = u, f = e[i + 1].left;
    o.left.type === hr && o.right.type === hr && u !== void 0 && (l && c.followState === o.right || u.target === o.right) ? (l ? c.followState = f : u.target = f, xR(t, o.right)) : ke(o.right, f);
  }
  const a = e[0], n = e[r - 1];
  return {
    left: a.left,
    right: n.right
  };
}
s(MR, "makeBlock");
function fc(t, e, r, a) {
  const n = xe(t, e, a, {
    type: hr
  }), i = xe(t, e, a, {
    type: hr
  });
  return pc(n, new uc(i, r)), {
    left: n,
    right: i
  };
}
s(fc, "tokenRef");
function LR(t, e, r) {
  const a = r.referencedRule, n = t.ruleToStartState.get(a), i = xe(t, e, r, {
    type: hr
  }), o = xe(t, e, r, {
    type: hr
  }), u = new cc(n, a, o);
  return pc(i, u), {
    left: i,
    right: o
  };
}
s(LR, "ruleRef");
function DR(t, e, r) {
  const a = t.ruleToStartState.get(e);
  ke(a, r.left);
  const n = t.ruleToStopState.get(e);
  return ke(r.right, n), {
    left: a,
    right: n
  };
}
s(DR, "buildRuleHandle");
function ke(t, e) {
  const r = new ER(e);
  pc(t, r);
}
s(ke, "epsilon");
function xe(t, e, r, a) {
  const n = Object.assign({
    atn: t,
    production: r,
    epsilonOnlyTransitions: !1,
    rule: e,
    transitions: [],
    nextTokenWithinRule: [],
    stateNumber: t.states.length
  }, a);
  return t.states.push(n), n;
}
s(xe, "newState");
function pc(t, e) {
  t.transitions.length === 0 && (t.epsilonOnlyTransitions = e.isEpsilon()), t.transitions.push(e);
}
s(pc, "addTransition");
function xR(t, e) {
  t.states.splice(t.states.indexOf(e), 1);
}
s(xR, "removeState");
var Nu = {}, Wa, Sp = (Wa = class {
  constructor() {
    this.map = {}, this.configs = [];
  }
  get size() {
    return this.configs.length;
  }
  finalize() {
    this.map = {};
  }
  add(e) {
    const r = rm(e);
    r in this.map || (this.map[r] = this.configs.length, this.configs.push(e));
  }
  get elements() {
    return this.configs;
  }
  get alts() {
    return Qt(this.configs, (e) => e.alt);
  }
  get key() {
    let e = "";
    for (const r in this.map)
      e += r + ":";
    return e;
  }
}, s(Wa, "ATNConfigSet"), Wa);
function rm(t, e = !0) {
  return `${e ? `a${t.alt}` : ""}s${t.state.stateNumber}:${t.stack.map((r) => r.stateNumber.toString()).join("_")}`;
}
s(rm, "getATNConfigKey");
function GR(t, e, r) {
  for (var a = -1, n = t.length; ++a < n; ) {
    var i = t[a], o = e(i);
    if (o != null && (u === void 0 ? o === o && !ac(o) : r(o, u)))
      var u = o, l = i;
  }
  return l;
}
s(GR, "baseExtremum");
var cP = GR;
function FR(t, e) {
  return t < e;
}
s(FR, "baseLt");
var fP = FR;
function jR(t) {
  return t && t.length ? cP(t, Jd, fP) : void 0;
}
s(jR, "min");
var pP = jR, uh = xt ? xt.isConcatSpreadable : void 0;
function zR(t) {
  return rt(t) || rc(t) || !!(uh && t && t[uh]);
}
s(zR, "isFlattenable");
var dP = zR;
function nm(t, e, r, a, n) {
  var i = -1, o = t.length;
  for (r || (r = dP), n || (n = []); ++i < o; ) {
    var u = t[i];
    e > 0 && r(u) ? e > 1 ? nm(u, e - 1, r, a, n) : p$(n, u) : a || (n[n.length] = u);
  }
  return n;
}
s(nm, "baseFlatten");
var UR = nm;
function BR(t, e) {
  return UR(Qt(t, e), 1);
}
s(BR, "flatMap");
var mP = BR;
function VR(t, e, r, a) {
  for (var n = t.length, i = r + (a ? 1 : -1); a ? i-- : ++i < n; )
    if (e(t[i], i, t))
      return i;
  return -1;
}
s(VR, "baseFindIndex");
var hP = VR;
function KR(t) {
  return t !== t;
}
s(KR, "baseIsNaN");
var yP = KR;
function WR(t, e, r) {
  for (var a = r - 1, n = t.length; ++a < n; )
    if (t[a] === e)
      return a;
  return -1;
}
s(WR, "strictIndexOf");
var gP = WR;
function qR(t, e, r) {
  return e === e ? gP(t, e, r) : hP(t, yP, r);
}
s(qR, "baseIndexOf");
var vP = qR;
function HR(t, e) {
  var r = t == null ? 0 : t.length;
  return !!r && vP(t, e, 0) > -1;
}
s(HR, "arrayIncludes");
var TP = HR;
function YR(t, e, r) {
  for (var a = -1, n = t == null ? 0 : t.length; ++a < n; )
    if (r(e, t[a]))
      return !0;
  return !1;
}
s(YR, "arrayIncludesWith");
var $P = YR;
function XR() {
}
s(XR, "noop");
var RP = XR, AP = 1 / 0, EP = zn && 1 / Vd(new zn([, -0]))[1] == AP ? function(t) {
  return new zn(t);
} : RP, CP = EP, bP = 200;
function JR(t, e, r) {
  var a = -1, n = TP, i = t.length, o = !0, u = [], l = u;
  if (r)
    o = !1, n = $P;
  else if (i >= bP) {
    var c = e ? null : CP(t);
    if (c)
      return Vd(c);
    o = !1, n = i$, l = new r$();
  } else
    l = e ? [] : u;
  e:
    for (; ++a < i; ) {
      var f = t[a], p = e ? e(f) : f;
      if (f = r || f !== 0 ? f : 0, o && p === p) {
        for (var h = l.length; h--; )
          if (l[h] === p)
            continue e;
        e && l.push(p), u.push(f);
      } else n(l, p, r) || (l !== u && l.push(p), u.push(f));
    }
  return u;
}
s(JR, "baseUniq");
var _P = JR;
function ZR(t, e) {
  return t && t.length ? _P(t, oc(e)) : [];
}
s(ZR, "uniqBy");
var SP = ZR;
function QR(t) {
  var e = t == null ? 0 : t.length;
  return e ? UR(t, 1) : [];
}
s(QR, "flatten");
var wP = QR;
function eA(t, e) {
  for (var r = -1, a = t == null ? 0 : t.length; ++r < a && e(t[r], r, t) !== !1; )
    ;
  return t;
}
s(eA, "arrayEach");
var PP = eA;
function tA(t) {
  return typeof t == "function" ? t : Jd;
}
s(tA, "castFunction");
var IP = tA;
function rA(t, e) {
  var r = rt(t) ? PP : lc;
  return r(t, IP(e));
}
s(rA, "forEach");
var Ec = rA, kP = "[object Map]", NP = "[object Set]", OP = Object.prototype, MP = OP.hasOwnProperty;
function nA(t) {
  if (t == null)
    return !0;
  if (nc(t) && (rt(t) || typeof t == "string" || typeof t.splice == "function" || ku(t) || Wd(t) || rc(t)))
    return !t.length;
  var e = _p(t);
  if (e == kP || e == NP)
    return !t.size;
  if (k$(t))
    return !M$(t).length;
  for (var r in t)
    if (MP.call(t, r))
      return !1;
  return !0;
}
s(nA, "isEmpty");
var LP = nA;
function aA(t, e, r, a) {
  var n = -1, i = t == null ? 0 : t.length;
  for (a && i && (r = t[++n]); ++n < i; )
    r = e(r, t[n], n, t);
  return r;
}
s(aA, "arrayReduce");
var DP = aA;
function iA(t, e, r, a, n) {
  return n(t, function(i, o, u) {
    r = a ? (a = !1, i) : e(r, i, o, u);
  }), r;
}
s(iA, "baseReduce");
var xP = iA;
function sA(t, e, r) {
  var a = rt(t) ? DP : xP, n = arguments.length < 3;
  return a(t, oc(e), r, n, lc);
}
s(sA, "reduce");
var ch = sA;
function oA(t, e) {
  const r = {};
  return (a) => {
    const n = a.toString();
    let i = r[n];
    return i !== void 0 || (i = {
      atnStartState: t,
      decision: e,
      states: {}
    }, r[n] = i), i;
  };
}
s(oA, "createDFACache");
var qa, lA = (qa = class {
  constructor() {
    this.predicates = [];
  }
  is(e) {
    return e >= this.predicates.length || this.predicates[e];
  }
  set(e, r) {
    this.predicates[e] = r;
  }
  toString() {
    let e = "";
    const r = this.predicates.length;
    for (let a = 0; a < r; a++)
      e += this.predicates[a] === !0 ? "1" : "0";
    return e;
  }
}, s(qa, "PredicateSet"), qa), fh = new lA(), Ha, GP = (Ha = class extends jd {
  constructor(e) {
    var r, a;
    super(), this.logging = (r = e == null ? void 0 : e.logging) !== null && r !== void 0 ? r : ((n) => console.log(n)), this.incomplete = (a = e == null ? void 0 : e.incomplete) !== null && a !== void 0 ? a : !1;
  }
  initialize(e) {
    this.atn = CR(e.rules), this.dfas = fA(this.atn), this.callers = uA(this.atn);
  }
  validateAmbiguousAlternationAlternatives() {
    return [];
  }
  validateEmptyOrAlternatives() {
    return [];
  }
  buildLookaheadForAlternation(e) {
    const { prodOccurrence: r, rule: a, hasPredicates: n, dynamicTokensEnabled: i } = e, o = this.dfas, u = this.logging, l = this.incomplete, c = Br(a, "Alternation", r), p = this.atn.decisionMap[c].decision, h = Qt(dp({
      maxLookahead: 1,
      occurrence: r,
      prodType: "Alternation",
      rule: a
    }), (y) => Qt(y, (A) => A[0]));
    if (wp(h, !1) && !i) {
      const y = ch(h, (A, v, R) => (Ec(v, (m) => {
        m && (A[m.tokenTypeIdx] = R, Ec(m.categoryMatches, (g) => {
          A[g] = R;
        }));
      }), A), {});
      return n ? function(A) {
        var v;
        const R = this.LA_FAST(1), m = y[R.tokenTypeIdx];
        if (A !== void 0 && m !== void 0) {
          const g = (v = A[m]) === null || v === void 0 ? void 0 : v.GATE;
          if (g !== void 0 && g.call(this) === !1)
            return;
        }
        return m;
      } : function() {
        const A = this.LA_FAST(1);
        return y[A.tokenTypeIdx];
      };
    } else return n ? function(y) {
      const A = new lA(), v = y === void 0 ? 0 : y.length;
      for (let m = 0; m < v; m++) {
        const g = y == null ? void 0 : y[m].GATE;
        A.set(m, g === void 0 || g.call(this));
      }
      const R = uu.call(this, o, p, A, u, l);
      return typeof R == "number" ? R : void 0;
    } : function() {
      const y = uu.call(this, o, p, fh, u, l);
      return typeof y == "number" ? y : void 0;
    };
  }
  buildLookaheadForOptional(e) {
    const { prodOccurrence: r, rule: a, prodType: n, dynamicTokensEnabled: i } = e, o = this.dfas, u = this.logging, l = this.incomplete, c = this.callers, f = Br(a, n, r), p = this.atn.decisionMap[f], h = p.decision, y = Qt(dp({
      maxLookahead: 1,
      occurrence: r,
      prodType: n,
      rule: a
    }), (A) => Qt(A, (v) => v[0]));
    if (wp(y) && y[0][0] && !i && !cA(p, n, c)) {
      const A = y[0], v = wP(A);
      if (v.length === 1 && LP(v[0].categoryMatches)) {
        const m = v[0].tokenTypeIdx;
        return function() {
          return this.LA_FAST(1).tokenTypeIdx === m;
        };
      } else {
        const R = ch(v, (m, g) => (g !== void 0 && (m[g.tokenTypeIdx] = !0, Ec(g.categoryMatches, (E) => {
          m[E] = !0;
        })), m), {});
        return function() {
          const m = this.LA_FAST(1);
          return R[m.tokenTypeIdx] === !0;
        };
      }
    }
    return function() {
      const A = uu.call(this, o, h, fh, u, l);
      return typeof A == "object" ? !1 : A === 0;
    };
  }
}, s(Ha, "LLStarLookaheadStrategy"), Ha);
function wp(t, e = !0) {
  const r = /* @__PURE__ */ new Set();
  for (const a of t) {
    const n = /* @__PURE__ */ new Set();
    for (const i of a) {
      if (i === void 0) {
        if (e)
          break;
        return !1;
      }
      const o = [i.tokenTypeIdx].concat(i.categoryMatches);
      for (const u of o)
        if (r.has(u)) {
          if (!n.has(u))
            return !1;
        } else
          r.add(u), n.add(u);
    }
  }
  return !0;
}
s(wp, "isLL1Sequence");
function uA(t) {
  const e = /* @__PURE__ */ new Map();
  for (const r of t.states)
    for (const a of r.transitions)
      if (a instanceof cc) {
        let n = e.get(a.rule);
        n === void 0 && (n = [], e.set(a.rule, n)), n.push(a.followState);
      }
  return e;
}
s(uA, "buildCallers");
function Pp(t, e) {
  const r = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), n = [t];
  for (; n.length > 0; ) {
    const i = n.shift();
    if (!a.has(i)) {
      if (a.add(i), i.type === Jr) {
        if (e !== void 0) {
          const o = e.get(i.rule);
          o !== void 0 && n.push(...o);
        }
        continue;
      }
      for (const o of i.transitions)
        if (o instanceof uc) {
          r.add(o.tokenType.tokenTypeIdx);
          for (const u of o.tokenType.categoryMatches)
            r.add(u);
        } else
          n.push(o.target);
    }
  }
  return r;
}
s(Pp, "firstSet");
function cA(t, e, r) {
  const a = e === "RepetitionMandatoryWithSeparator", n = t.transitions[a ? 1 : 0], i = t.transitions[a ? 0 : 1];
  if (n === void 0 || i === void 0)
    return !1;
  const o = Pp(n.target), u = Pp(i.target, r);
  for (const l of o)
    if (u.has(l))
      return !0;
  return !1;
}
s(cA, "optionalHasFollowConflict");
function fA(t) {
  const e = t.decisionStates.length, r = Array(e);
  for (let a = 0; a < e; a++)
    r[a] = oA(t.decisionStates[a], a);
  return r;
}
s(fA, "initATNSimulator");
function uu(t, e, r, a, n) {
  const i = t[e](r);
  let o = i.start;
  if (o === void 0) {
    const l = AA(i.atnStartState);
    o = im(i, am(l)), i.start = o;
  }
  return pA.apply(this, [i, o, r, a, n]);
}
s(uu, "adaptivePredict");
function pA(t, e, r, a, n) {
  let i = e, o = 1;
  const u = [];
  let l = this.LA_FAST(o++);
  for (; ; ) {
    let c = vA(i, l);
    if (c === void 0 && (c = dA.apply(this, [t, i, l, o, r, a])), c === Nu)
      return gA(u, i, l);
    if (c.isAcceptState === !0) {
      if (n === !0 && qu(l, rr)) {
        const f = IA(i, r);
        if (f !== void 0)
          return f;
      }
      return c.prediction;
    }
    i = c, u.push(l), l = this.LA(o++);
  }
}
s(pA, "performLookahead");
function dA(t, e, r, a, n, i) {
  const o = TA(e.configs, r, n);
  if (o.size === 0)
    return Ip(t, e, r, Nu), Nu;
  let u = am(o);
  const l = RA(o, n);
  if (l !== void 0)
    u.isAcceptState = !0, u.prediction = l, u.configs.uniqueAlt = l;
  else if (_A(o)) {
    const c = pP(o.alts);
    u.isAcceptState = !0, u.prediction = c, u.configs.uniqueAlt = c, mA.apply(this, [t, a, o.alts, i]);
  }
  return u = Ip(t, e, r, u), u;
}
s(dA, "computeLookaheadTarget");
function mA(t, e, r, a) {
  const n = [];
  for (let c = 1; c <= e; c++)
    n.push(this.LA(c).tokenType);
  const i = t.atnStartState, o = i.rule, u = i.production, l = hA({
    topLevelRule: o,
    ambiguityIndices: r,
    production: u,
    prefixPath: n
  });
  a(l);
}
s(mA, "reportLookaheadAmbiguity");
function hA(t) {
  const e = Qt(t.prefixPath, (n) => jr(n)).join(", "), r = t.production.idx === 0 ? "" : t.production.idx;
  let a = `Ambiguous Alternatives Detected: <${t.ambiguityIndices.join(", ")}> in <${yA(t.production)}${r}> inside <${t.topLevelRule.name}> Rule,
<${e}> may appears as a prefix path in all these alternatives.
`;
  return a = a + `See: https://chevrotain.io/docs/guide/resolving_grammar_errors.html#AMBIGUOUS_ALTERNATIVES
For Further details.`, a;
}
s(hA, "buildAmbiguityError");
function yA(t) {
  if (t instanceof et)
    return "SUBRULE";
  if (t instanceof Ve)
    return "OPTION";
  if (t instanceof ct)
    return "OR";
  if (t instanceof ht)
    return "AT_LEAST_ONE";
  if (t instanceof yt)
    return "AT_LEAST_ONE_SEP";
  if (t instanceof ut)
    return "MANY_SEP";
  if (t instanceof Pe)
    return "MANY";
  if (t instanceof $e)
    return "CONSUME";
  throw Error("non exhaustive match");
}
s(yA, "getProductionDslName");
function gA(t, e, r) {
  const a = mP(e.configs.elements, (i) => i.state.transitions), n = SP(a.filter((i) => i instanceof uc).map((i) => i.tokenType), (i) => i.tokenTypeIdx);
  return {
    actualToken: r,
    possibleTokenTypes: n,
    tokenPath: t
  };
}
s(gA, "buildAdaptivePredictError");
function vA(t, e) {
  return t.edges[e.tokenTypeIdx];
}
s(vA, "getExistingTargetState");
function TA(t, e, r) {
  const a = new Sp(), n = [];
  for (const o of t.elements) {
    if (r.is(o.alt) === !1)
      continue;
    if (o.state.type === Jr) {
      n.push(o);
      continue;
    }
    const u = o.state.transitions.length;
    for (let l = 0; l < u; l++) {
      const c = o.state.transitions[l], f = $A(c, e);
      f !== void 0 && a.add({
        state: f,
        alt: o.alt,
        stack: o.stack
      });
    }
  }
  let i;
  if (n.length === 0 && a.size === 1 && (i = a), i === void 0) {
    i = new Sp();
    for (const o of a.elements)
      nl(o, i);
  }
  if (n.length > 0 && !CA(i))
    for (const o of n)
      i.add(o);
  return i;
}
s(TA, "computeReachSet");
function $A(t, e) {
  if (t instanceof uc && qu(e, t.tokenType))
    return t.target;
}
s($A, "getReachableTarget");
function RA(t, e) {
  let r;
  for (const a of t.elements)
    if (e.is(a.alt) === !0) {
      if (r === void 0)
        r = a.alt;
      else if (r !== a.alt)
        return;
    }
  return r;
}
s(RA, "getUniqueAlt");
function am(t) {
  return {
    configs: t,
    edges: {},
    isAcceptState: !1,
    prediction: -1
  };
}
s(am, "newDFAState");
function Ip(t, e, r, a) {
  return a = im(t, a), e.edges[r.tokenTypeIdx] = a, a;
}
s(Ip, "addDFAEdge");
function im(t, e) {
  if (e === Nu)
    return e;
  const r = e.configs.key, a = t.states[r];
  return a !== void 0 ? a : (e.configs.finalize(), t.states[r] = e, e);
}
s(im, "addDFAState");
function AA(t) {
  const e = new Sp(), r = t.transitions.length;
  for (let a = 0; a < r; a++) {
    const i = {
      state: t.transitions[a].target,
      alt: a,
      stack: []
    };
    nl(i, e);
  }
  return e;
}
s(AA, "computeStartState");
function nl(t, e) {
  const r = t.state;
  if (r.type === Jr) {
    if (t.stack.length > 0) {
      const n = [...t.stack], o = {
        state: n.pop(),
        alt: t.alt,
        stack: n
      };
      nl(o, e);
    } else
      e.add(t);
    return;
  }
  r.epsilonOnlyTransitions || e.add(t);
  const a = r.transitions.length;
  for (let n = 0; n < a; n++) {
    const i = r.transitions[n], o = EA(t, i);
    o !== void 0 && nl(o, e);
  }
}
s(nl, "closure");
function EA(t, e) {
  if (e instanceof ER)
    return {
      state: e.target,
      alt: t.alt,
      stack: t.stack
    };
  if (e instanceof cc) {
    const r = [...t.stack, e.followState];
    return {
      state: e.target,
      alt: t.alt,
      stack: r
    };
  }
}
s(EA, "getEpsilonTarget");
function CA(t) {
  for (const e of t.elements)
    if (e.state.type === Jr)
      return !0;
  return !1;
}
s(CA, "hasConfigInRuleStopState");
function bA(t) {
  for (const e of t.elements)
    if (e.state.type !== Jr)
      return !1;
  return !0;
}
s(bA, "allConfigsInRuleStopStates");
function _A(t) {
  if (bA(t))
    return !0;
  const e = SA(t.elements);
  return wA(e) && !PA(e);
}
s(_A, "hasConflictTerminatingPrediction");
function SA(t) {
  const e = /* @__PURE__ */ new Map();
  for (const r of t) {
    const a = rm(r, !1);
    let n = e.get(a);
    n === void 0 && (n = {}, e.set(a, n)), n[r.alt] = !0;
  }
  return e;
}
s(SA, "getConflictingAltSets");
function wA(t) {
  for (const e of Array.from(t.values()))
    if (Object.keys(e).length > 1)
      return !0;
  return !1;
}
s(wA, "hasConflictingAltSet");
function PA(t) {
  for (const e of Array.from(t.values()))
    if (Object.keys(e).length === 1)
      return !0;
  return !1;
}
s(PA, "hasStateAssociatedWithOneAlt");
function IA(t, e) {
  let r;
  for (const a of t.configs.elements)
    if (!(e.is(a.alt) === !1 || a.state.type === Jr)) {
      if (r === void 0)
        r = a.alt;
      else if (r !== a.alt)
        return;
    }
  return r;
}
s(IA, "getBestGuess");
var Ya, kA = (Ya = class {
  constructor() {
    this.nodeStack = [];
  }
  /**
   * The composite node currently being built, i.e. the one to which new child nodes are added:
   * the innermost parser rule invocation that has not been completed with `construct` yet.
   */
  get current() {
    return this.nodeStack[this.nodeStack.length - 1] ?? this.rootNode;
  }
  /**
   * Reset the builder and create the root node of a new tree. This must be called once
   * before each parser run; all nodes built afterwards belong to the returned root.
   */
  buildRootNode(e) {
    return this.rootNode = new MA(e), this.nodeStack = [this.rootNode], this.rootNode;
  }
  /**
   * Create a composite node as a child of the current node and make it the new current node.
   * The parser calls this when a rule is invoked that creates its own AST node; the node
   * remains current until the corresponding `construct` call closes it.
   */
  buildCompositeNode(e) {
    const r = new sm();
    return r.grammarSource = e, this.appendChild(this.current, r), this.nodeStack.push(r), r;
  }
  /**
   * Create a leaf node for a consumed token and append it to the current composite node.
   * If no grammar element is given, the token is treated as hidden (e.g. a comment).
   */
  buildLeafNode(e, r) {
    const a = this.createLeafNode(e, !r);
    return r && (a.grammarSource = r), this.appendChild(this.current, a), a;
  }
  /**
   * Create a detached leaf node from a token, translating Chevrotain's position
   * information to the LSP conventions used by the CST.
   */
  createLeafNode(e, r) {
    return new OA(e.startOffset, e.image.length, e.startLine - 1, e.startColumn - 1, e.endLine - 1, e.endColumn, e.tokenType, r);
  }
  /**
   * Append a child node to the content of a composite node and set the child's container reference.
   */
  appendChild(e, r) {
    r.container = e, e.content.push(r);
  }
  /**
   * Append multiple child nodes to the content of a composite node and set their container references.
   */
  appendChildren(e, r) {
    for (const a of r)
      a.container = e;
    e.content.length === 0 ? e.content = r.slice() : e.content.push(...r);
  }
  /**
   * Insert child nodes at the given index into the content of a composite node and set their container references.
   */
  insertChildren(e, r, a) {
    for (const n of a)
      n.container = e;
    e.content.splice(r, 0, ...a);
  }
  /**
   * Remove a node from the content of its container.
   */
  removeNode(e) {
    const r = e.container;
    if (r) {
      const a = r.content.indexOf(e);
      a >= 0 && r.content.splice(a, 1);
    }
  }
  /**
   * Insert leaf nodes for hidden tokens (e.g. comments) into the tree. Since hidden tokens are
   * not part of the parser's token stream, the parser calls this separately: once before each
   * consumed token with the hidden tokens preceding it, and once after parsing for the trailing
   * hidden tokens. The nodes are attached where the tree is currently being built, so hidden
   * nodes end up next to the non-hidden token that follows them.
   */
  addHiddenNodes(e) {
    const r = [];
    for (const i of e)
      r.push(this.createLeafNode(i, !0));
    let a = this.current, n = !1;
    if (a.content.length > 0) {
      this.appendChildren(a, r);
      return;
    }
    for (; a.container; ) {
      const i = a.container.content.indexOf(a);
      if (i > 0) {
        this.insertChildren(a.container, i, r), n = !0;
        break;
      }
      a = a.container;
    }
    n || this.insertChildren(this.rootNode, 0, r);
  }
  /**
   * Close the current composite node and assign it to the given AST node (`item.$cstNode`).
   * The parser calls this when a rule implementation has finished, matching the preceding
   * `buildCompositeNode` (or `buildRootNode`) call; the parent node becomes current again.
   * If the closed node has no content, e.g. due to an unsuccessful optional rule call,
   * it is removed from the tree.
   */
  construct(e) {
    const r = this.current;
    e.$cstNode = r;
    const a = this.nodeStack.pop();
    a && (a.content.length === 0 ? this.removeNode(a) : a.content = a.content.slice());
  }
}, s(Ya, "CstNodeBuilder"), Ya), Xa, NA = (Xa = class {
  constructor() {
    this.container = void 0, this.grammarSource = void 0;
  }
  get root() {
    let e = this;
    for (; e.container; )
      e = e.container;
    return e;
  }
  get text() {
    return this.root.fullText.substring(this.offset, this.end);
  }
}, s(Xa, "AbstractCstNode"), Xa), Ja, OA = (Ja = class extends NA {
  get offset() {
    return this._offset;
  }
  get length() {
    return this._length;
  }
  get end() {
    return this._offset + this._length;
  }
  get hidden() {
    return this._hidden;
  }
  get tokenType() {
    return this._tokenType;
  }
  get astNode() {
    const e = this.container;
    if (!e)
      throw new Error("This node has no associated AST element");
    return e.astNode;
  }
  get range() {
    return {
      start: {
        line: this._startLine,
        character: this._startColumn
      },
      end: {
        line: this._endLine,
        character: this._endColumn
      }
    };
  }
  /**
   * All position values are 0-based and the end position is exclusive,
   * following the LSP convention (see the `Range` type).
   */
  constructor(e, r, a, n, i, o, u, l = !1) {
    super(), this._hidden = l, this._offset = Lr(e), this._length = Lr(r), this._startLine = Lr(a), this._startColumn = Lr(n), this._endLine = Lr(i), this._endColumn = Lr(o), this._tokenType = u;
  }
}, s(Ja, "LeafCstNodeImpl"), Ja);
function Lr(t) {
  return t | 0;
}
s(Lr, "toSmi");
var Za, sm = (Za = class extends NA {
  constructor() {
    super(...arguments), this.content = [], this._astNode = void 0, this._rangeCache = void 0;
  }
  get astNode() {
    let e = this;
    for (; e; ) {
      if (e._astNode)
        return e._astNode;
      e = e.container;
    }
    throw new Error("This node has no associated AST element");
  }
  set astNode(e) {
    this._astNode = e;
  }
  get hidden() {
    return !1;
  }
  get offset() {
    var e;
    return ((e = this.firstNonHiddenNode) == null ? void 0 : e.offset) ?? 0;
  }
  get length() {
    return this.end - this.offset;
  }
  get end() {
    var e;
    return ((e = this.lastNonHiddenNode) == null ? void 0 : e.end) ?? 0;
  }
  get range() {
    let e = this._rangeCache;
    if (e === void 0) {
      const r = this.firstNonHiddenNode, a = this.lastNonHiddenNode;
      if (r && a) {
        const { range: n } = r, { range: i } = a;
        this._rangeCache = e = { start: n.start, end: i.end.line < n.start.line ? n.start : i.end };
      } else
        return { start: { line: 0, character: 0 }, end: { line: 0, character: 0 } };
    }
    return e;
  }
  get firstNonHiddenNode() {
    for (const e of this.content)
      if (!e.hidden)
        return e;
    return this.content[0];
  }
  get lastNonHiddenNode() {
    for (let e = this.content.length - 1; e >= 0; e--) {
      const r = this.content[e];
      if (!r.hidden)
        return r;
    }
    return this.content[this.content.length - 1];
  }
}, s(Za, "CompositeCstNodeImpl"), Za), Qa, MA = (Qa = class extends sm {
  get text() {
    return this._text.substring(this.offset, this.end);
  }
  get fullText() {
    return this._text;
  }
  constructor(e) {
    super(), this._text = "", this._text = e ?? "";
  }
}, s(Qa, "RootCstNodeImpl"), Qa), kp = Symbol("Datatype");
function cu(t) {
  return t.$type === kp;
}
s(cu, "isDataTypeNode");
var ph = "​", LA = /* @__PURE__ */ s((t) => t.endsWith(ph) ? t : t + ph, "withRuleSuffix"), ei, DA = (ei = class {
  constructor(e, r) {
    var i;
    this._unorderedGroups = /* @__PURE__ */ new Map(), this.allRules = /* @__PURE__ */ new Map(), this.lexer = e.parser.Lexer;
    const a = this.lexer.definition, n = e.LanguageMetaData.mode === "production";
    (i = e.shared.profilers.LangiumProfiler) != null && i.isActive("parsing") ? this.wrapper = new BP(a, {
      ...e.parser.ParserConfig,
      skipValidations: n,
      errorMessageProvider: e.parser.ParserErrorMessageProvider
    }, r, e.shared.profilers.LangiumProfiler.createTask("parsing", e.LanguageMetaData.languageId)) : this.wrapper = new GA(a, {
      ...e.parser.ParserConfig,
      skipValidations: n,
      errorMessageProvider: e.parser.ParserErrorMessageProvider
    }, r);
  }
  alternatives(e, r) {
    this.wrapper.wrapOr(e, r);
  }
  optional(e, r) {
    this.wrapper.wrapOption(e, r);
  }
  many(e, r) {
    this.wrapper.wrapMany(e, r);
  }
  atLeastOne(e, r) {
    this.wrapper.wrapAtLeastOne(e, r);
  }
  getRule(e) {
    return this.allRules.get(e);
  }
  isRecording() {
    return this.wrapper.IS_RECORDING;
  }
  get unorderedGroups() {
    return this._unorderedGroups;
  }
  getRuleStack() {
    return this.wrapper.RULE_STACK;
  }
  finalize() {
    this.wrapper.wrapSelfAnalysis();
  }
}, s(ei, "AbstractLangiumParser"), ei), ti, FP = (ti = class extends DA {
  get current() {
    return this.stack[this.stack.length - 1];
  }
  constructor(e) {
    super(e, !1), this.nodeBuilder = new kA(), this.stack = [], this.assignmentMap = /* @__PURE__ */ new Map(), this.operatorPrecedence = /* @__PURE__ */ new Map(), this.linker = e.references.Linker, this.converter = e.parser.ValueConverter, this.astReflection = e.shared.AstReflection;
  }
  rule(e, r) {
    const a = this.computeRuleType(e);
    let n;
    Ho(e) && (n = e.name, this.registerPrecedenceMap(e));
    const i = this.wrapper.DEFINE_RULE(LA(e.name), this.startImplementation(a, n, r).bind(this));
    return this.allRules.set(e.name, i), Gt(e) && e.entry && (this.mainRule = i), i;
  }
  registerPrecedenceMap(e) {
    const r = e.name, a = /* @__PURE__ */ new Map();
    for (let n = 0; n < e.operators.precedences.length; n++) {
      const i = e.operators.precedences[n];
      for (const o of i.operators)
        a.set(o.value, {
          precedence: n,
          rightAssoc: i.associativity === "right"
        });
    }
    this.operatorPrecedence.set(r, a);
  }
  computeRuleType(e) {
    return Ho(e) ? Ps(e) : e.fragment ? void 0 : Rd(e) ? kp : Ps(e);
  }
  parse(e, r = {}) {
    this.nodeBuilder.buildRootNode(e);
    const a = this.lexerResult = this.lexer.tokenize(e);
    this.wrapper.input = a.tokens;
    const n = r.rule ? this.allRules.get(r.rule) : this.mainRule;
    if (!n)
      throw new Error(r.rule ? `No rule found with name '${r.rule}'` : "No main rule available.");
    const i = this.doParse(n);
    return this.nodeBuilder.addHiddenNodes(a.hidden), this.unorderedGroups.clear(), this.lexerResult = void 0, vu(i, { deep: !0 }), {
      value: i,
      lexerErrors: a.errors,
      lexerReport: a.report,
      parserErrors: this.wrapper.errors
    };
  }
  doParse(e) {
    let r = this.wrapper.rule(e);
    if (this.stack.length > 0 && (r = this.construct()), r === void 0)
      throw new Error("No result from parser");
    if (this.stack.length > 0)
      throw new Error("Parser stack is not empty after parsing");
    return this.linkCstNode(r), r;
  }
  /**
   * Assigns the CST-to-AST backlink for the given AST node. The link is stored only on the
   * CST node that is directly associated with an AST node (i.e. its `$cstNode`); all other
   * CST nodes find their AST node by walking up the container hierarchy in the `astNode`
   * getter. This method is called once per AST node as soon as its `$cstNode` is final:
   * for the parse result root here in `doParse`, for all other nodes in `assign`.
   */
  linkCstNode(e) {
    je(e) && e.$cstNode && (e.$cstNode.astNode = e);
  }
  startImplementation(e, r, a) {
    return (n) => {
      const i = !this.isRecording() && e !== void 0;
      if (i) {
        const o = { $type: e };
        this.stack.push(o), e === kp ? o.value = "" : r !== void 0 && (o.$infixName = r);
      }
      return a(n), i ? this.construct() : void 0;
    };
  }
  extractHiddenTokens(e) {
    const r = this.lexerResult.hidden;
    if (!r.length)
      return [];
    const a = e.startOffset;
    for (let n = 0; n < r.length; n++)
      if (r[n].startOffset > a)
        return r.splice(0, n);
    return r.splice(0, r.length);
  }
  consume(e, r, a) {
    const n = this.wrapper.wrapConsume(e, r);
    if (!this.isRecording() && this.isValidToken(n)) {
      const i = this.extractHiddenTokens(n);
      this.nodeBuilder.addHiddenNodes(i);
      const o = this.nodeBuilder.buildLeafNode(n, a), { assignment: u, crossRef: l } = this.getAssignment(a), c = this.current;
      if (u) {
        const f = dr(a) ? n.image : this.converter.convert(n.image, o);
        this.assign(u.operator, u.feature, f, o, l);
      } else if (cu(c)) {
        let f = n.image;
        dr(a) || (f = this.converter.convert(f, o).toString()), c.value += f;
      }
    }
  }
  /**
   * Most consumed parser tokens are valid. However there are two cases in which they are not valid:
   *
   * 1. They were inserted during error recovery by the parser. These tokens don't really exist and should not be further processed
   * 2. They contain invalid token ranges. This might include the special EOF token, or other tokens produced by invalid token builders.
   */
  isValidToken(e) {
    return !e.isInsertedInRecovery && Ru(e);
  }
  subrule(e, r, a, n, i) {
    let o;
    !this.isRecording() && !a && (o = this.nodeBuilder.buildCompositeNode(n));
    let u;
    try {
      u = this.wrapper.wrapSubrule(e, r, i);
    } finally {
      this.isRecording() || (u === void 0 && !a && (u = this.construct()), u !== void 0 && o && o.length > 0 && this.performSubruleAssignment(u, n, o));
    }
  }
  performSubruleAssignment(e, r, a) {
    const { assignment: n, crossRef: i } = this.getAssignment(r);
    if (n)
      this.assign(n.operator, n.feature, e, a, i);
    else if (!n) {
      const o = this.current;
      if (cu(o))
        o.value += e.toString();
      else if (typeof e == "object" && e) {
        const l = this.assignWithoutOverride(e, o);
        this.stack.pop(), this.stack.push(l);
      }
    }
  }
  action(e, r) {
    if (!this.isRecording()) {
      let a = this.current;
      if (r.feature && r.operator) {
        a = this.construct(), this.nodeBuilder.removeNode(a.$cstNode);
        const n = this.nodeBuilder.buildCompositeNode(r);
        this.nodeBuilder.appendChild(n, a.$cstNode);
        const i = { $type: e };
        this.stack.push(i), this.assign(r.operator, r.feature, a, a.$cstNode);
      } else
        a.$type = e;
    }
  }
  construct() {
    if (this.isRecording())
      return;
    const e = this.stack.pop();
    return this.nodeBuilder.construct(e), "$infixName" in e ? this.constructInfix(e, this.operatorPrecedence.get(e.$infixName)) : cu(e) ? this.converter.convert(e.value, e.$cstNode) : (Ly(this.astReflection, e), e);
  }
  constructInfix(e, r) {
    const a = e.parts;
    if (!Array.isArray(a) || a.length === 0)
      return;
    const n = e.operators;
    if (!Array.isArray(n) || a.length < 2)
      return a[0];
    let i = 0, o = -1;
    for (let v = 0; v < n.length; v++) {
      const R = n[v], m = r.get(R) ?? {
        precedence: 1 / 0,
        rightAssoc: !1
      };
      m.precedence > o ? (o = m.precedence, i = v) : m.precedence === o && (m.rightAssoc || (i = v));
    }
    const u = n.slice(0, i), l = n.slice(i + 1), c = a.slice(0, i + 1), f = a.slice(i + 1), p = {
      $infixName: e.$infixName,
      $type: e.$type,
      $cstNode: e.$cstNode,
      parts: c,
      operators: u
    }, h = {
      $infixName: e.$infixName,
      $type: e.$type,
      $cstNode: e.$cstNode,
      parts: f,
      operators: l
    }, y = this.constructInfix(p, r), A = this.constructInfix(h, r);
    return {
      $type: e.$type,
      $cstNode: e.$cstNode,
      left: y,
      operator: n[i],
      right: A
    };
  }
  getAssignment(e) {
    if (!this.assignmentMap.has(e)) {
      const r = cl(e, pr);
      this.assignmentMap.set(e, {
        assignment: r,
        crossRef: r && pl(r.terminal) ? r.terminal.isMulti ? "multi" : "single" : void 0
      });
    }
    return this.assignmentMap.get(e);
  }
  assign(e, r, a, n, i) {
    const o = this.current;
    let u;
    switch (i === "single" && typeof a == "string" ? u = this.linker.buildReference(o, r, n, a) : i === "multi" && typeof a == "string" ? u = this.linker.buildMultiReference(o, r, n, a) : u = a, this.linkCstNode(u), e) {
      case "=": {
        o[r] = u;
        break;
      }
      case "?=": {
        o[r] = !0;
        break;
      }
      case "+=":
        Array.isArray(o[r]) || (o[r] = []), o[r].push(u);
    }
  }
  assignWithoutOverride(e, r) {
    for (const [a, n] of Object.entries(r)) {
      const i = e[a];
      i === void 0 ? e[a] = n : Array.isArray(i) && Array.isArray(n) && (n.push(...i), e[a] = n);
    }
    return e.$cstNode = void 0, e;
  }
  get definitionErrors() {
    return this.wrapper.definitionErrors;
  }
}, s(ti, "LangiumParser"), ti), ri, jP = (ri = class {
  buildMismatchTokenMessage(e) {
    return Gn.buildMismatchTokenMessage(e);
  }
  buildNotAllInputParsedMessage(e) {
    return Gn.buildNotAllInputParsedMessage(e);
  }
  buildNoViableAltMessage(e) {
    return Gn.buildNoViableAltMessage(e);
  }
  buildEarlyExitMessage(e) {
    return Gn.buildEarlyExitMessage(e);
  }
}, s(ri, "AbstractParserErrorMessageProvider"), ri), ni, xA = (ni = class extends jP {
  buildMismatchTokenMessage({ expected: e, actual: r }) {
    return `Expecting ${e.LABEL ? "`" + e.LABEL + "`" : e.name.endsWith(":KW") ? `keyword '${e.name.substring(0, e.name.length - 3)}'` : `token of type '${e.name}'`} but found \`${r.image}\`.`;
  }
  buildNotAllInputParsedMessage({ firstRedundant: e }) {
    return `Expecting end of file but found \`${e.image}\`.`;
  }
}, s(ni, "LangiumParserErrorMessageProvider"), ni), ai, zP = (ai = class extends DA {
  constructor(e) {
    super(e, !0), this.tokens = [], this.elementStack = [], this.lastElementStack = [], this.nextTokenIndex = 0, this.stackSize = 0;
  }
  action() {
  }
  construct() {
  }
  parse(e) {
    this.resetState();
    const r = this.lexer.tokenize(e, { mode: "partial" });
    return this.tokens = r.tokens, this.wrapper.input = [...this.tokens], this.mainRule.call(this.wrapper, {}), this.unorderedGroups.clear(), {
      tokens: this.tokens,
      elementStack: [...this.lastElementStack],
      tokenIndex: this.nextTokenIndex
    };
  }
  rule(e, r) {
    const a = this.wrapper.DEFINE_RULE(LA(e.name), this.startImplementation(r).bind(this));
    return this.allRules.set(e.name, a), e.entry && (this.mainRule = a), a;
  }
  resetState() {
    this.elementStack = [], this.lastElementStack = [], this.nextTokenIndex = 0, this.stackSize = 0;
  }
  startImplementation(e) {
    return (r) => {
      const a = this.keepStackSize();
      try {
        e(r);
      } finally {
        this.resetStackSize(a);
      }
    };
  }
  removeUnexpectedElements() {
    this.elementStack.splice(this.stackSize);
  }
  keepStackSize() {
    const e = this.elementStack.length;
    return this.stackSize = e, e;
  }
  resetStackSize(e) {
    this.removeUnexpectedElements(), this.stackSize = e;
  }
  consume(e, r, a) {
    this.wrapper.wrapConsume(e, r), this.isRecording() || (this.lastElementStack = [...this.elementStack, a], this.nextTokenIndex = this.currIdx + 1);
  }
  subrule(e, r, a, n, i) {
    this.before(n), this.wrapper.wrapSubrule(e, r, i), this.after(n);
  }
  before(e) {
    this.isRecording() || this.elementStack.push(e);
  }
  after(e) {
    if (!this.isRecording()) {
      const r = this.elementStack.lastIndexOf(e);
      r >= 0 && this.elementStack.splice(r);
    }
  }
  get currIdx() {
    return this.wrapper.currIdx;
  }
}, s(ai, "LangiumCompletionParser"), ai), UP = {
  recoveryEnabled: !0,
  nodeLocationTracking: "full",
  skipValidations: !0,
  errorMessageProvider: new xA()
}, ii, GA = (ii = class extends _b {
  constructor(e, r, a) {
    const n = r && "maxLookahead" in r;
    super(e, {
      ...UP,
      lookaheadStrategy: n ? new jd({ maxLookahead: r.maxLookahead }) : new GP({
        // If validations are skipped, don't log the lookahead warnings
        logging: r.skipValidations ? () => {
        } : void 0,
        incomplete: a
      }),
      ...r
    });
  }
  get IS_RECORDING() {
    return this.RECORDING_PHASE;
  }
  DEFINE_RULE(e, r, a) {
    return this.RULE(e, r, a);
  }
  wrapSelfAnalysis() {
    this.performSelfAnalysis();
  }
  wrapConsume(e, r) {
    return this.consume(e, r, void 0);
  }
  wrapSubrule(e, r, a) {
    return this.subrule(e, r, {
      ARGS: [a]
    });
  }
  wrapOr(e, r) {
    this.or(e, r);
  }
  wrapOption(e, r) {
    this.option(e, r);
  }
  wrapMany(e, r) {
    this.many(e, r);
  }
  wrapAtLeastOne(e, r) {
    this.atLeastOne(e, r);
  }
  rule(e) {
    return e.call(this, {});
  }
}, s(ii, "ChevrotainWrapper"), ii), si, BP = (si = class extends GA {
  constructor(e, r, a, n) {
    super(e, r, a), this.task = n;
  }
  rule(e) {
    this.task.start(), this.task.startSubTask(this.ruleName(e));
    try {
      return super.rule(e);
    } finally {
      this.task.stopSubTask(this.ruleName(e)), this.task.stop();
    }
  }
  ruleName(e) {
    return e.ruleName;
  }
  subrule(e, r, a) {
    this.task.startSubTask(this.ruleName(r));
    try {
      return super.subrule(e, r, a);
    } finally {
      this.task.stopSubTask(this.ruleName(r));
    }
  }
}, s(si, "ProfilerWrapper"), si);
function om(t, e, r) {
  return FA({
    parser: e,
    tokens: r,
    ruleNames: /* @__PURE__ */ new Map()
  }, t), e;
}
s(om, "createParser");
function FA(t, e) {
  const r = yd(e, !1), a = Re(e.rules).filter(Gt).filter((i) => r.has(i));
  for (const i of a) {
    const o = {
      ...t,
      consume: 1,
      optional: 1,
      subrule: 1,
      many: 1,
      or: 1
    };
    t.parser.rule(i, yr(o, i.definition));
  }
  const n = Re(e.rules).filter(Ho).filter((i) => r.has(i));
  for (const i of n)
    t.parser.rule(i, jA(t, i));
}
s(FA, "buildRules");
function jA(t, e) {
  const r = e.call.rule.ref;
  if (!r)
    throw new Error("Could not resolve reference to infix operator rule: " + e.call.rule.$refText);
  if (Ft(r))
    throw new Error("Cannot use terminal rule in infix expression");
  const a = e.operators.precedences.flatMap((y) => y.operators), n = {
    $type: "Group",
    elements: []
  }, i = {
    $container: n,
    $type: "Assignment",
    feature: "parts",
    operator: "+=",
    terminal: e.call
  }, o = {
    $container: n,
    $type: "Group",
    elements: [],
    cardinality: "*"
  };
  n.elements.push(i, o);
  const l = {
    $container: o,
    $type: "Assignment",
    feature: "operators",
    operator: "+=",
    terminal: {
      $type: "Alternatives",
      elements: a
    }
  }, c = {
    ...i,
    $container: o
  };
  o.elements.push(l, c);
  const p = a.map((y) => t.tokens[y.value]).map((y, A) => ({
    ALT: /* @__PURE__ */ s(() => t.parser.consume(A, y, l), "ALT")
  }));
  let h;
  return (y) => {
    h ?? (h = dc(t, r)), t.parser.subrule(0, h, !1, i, y), t.parser.many(0, {
      DEF: /* @__PURE__ */ s(() => {
        t.parser.alternatives(0, p), t.parser.subrule(1, h, !1, c, y);
      }, "DEF")
    });
  };
}
s(jA, "buildInfixRule");
function yr(t, e, r = !1) {
  let a;
  if (dr(e))
    a = qA(t, e);
  else if (fl(e))
    a = zA(t, e);
  else if (pr(e))
    a = yr(t, e.terminal);
  else if (pl(e))
    a = lm(t, e);
  else if (mr(e))
    a = UA(t, e);
  else if (fd(e))
    a = VA(t, e);
  else if (md(e))
    a = KA(t, e);
  else if (ju(e))
    a = WA(t, e);
  else if (zy(e)) {
    const n = t.consume++;
    a = /* @__PURE__ */ s(() => t.parser.consume(n, rr, e), "method");
  } else
    throw new og(e.$cstNode, `Unexpected element type: ${e.$type}`);
  return um(t, r ? void 0 : al(e), a, e.cardinality);
}
s(yr, "buildElement");
function zA(t, e) {
  const r = Ps(e);
  return () => t.parser.action(r, e);
}
s(zA, "buildAction");
function UA(t, e) {
  const r = e.rule.ref;
  if (Ms(r)) {
    const a = t.subrule++, n = Gt(r) && r.fragment, i = e.arguments.length > 0 ? BA(r, e.arguments) : () => ({});
    let o;
    return (u) => {
      o ?? (o = dc(t, r)), t.parser.subrule(a, o, n, e, i(u));
    };
  } else if (Ft(r)) {
    const a = t.consume++, n = Ou(t, r.name);
    return () => t.parser.consume(a, n, e);
  } else if (r)
    Ls();
  else
    throw new og(e.$cstNode, `Undefined rule: ${e.rule.$refText}`);
}
s(UA, "buildRuleCall");
function BA(t, e) {
  if (e.some((a) => a.calledByName)) {
    const a = e.map((n) => {
      var i, o;
      return {
        parameterName: (o = (i = n.parameter) == null ? void 0 : i.ref) == null ? void 0 : o.name,
        predicate: bt(n.value)
      };
    });
    return (n) => {
      const i = {};
      for (const { parameterName: o, predicate: u } of a)
        o && (i[o] = u(n));
      return i;
    };
  } else {
    const a = e.map((n) => bt(n.value));
    return (n) => {
      const i = {};
      for (let o = 0; o < a.length; o++)
        if (o < t.parameters.length) {
          const u = t.parameters[o].name, l = a[o];
          i[u] = l(n);
        }
      return i;
    };
  }
}
s(BA, "buildRuleCallPredicate");
function bt(t) {
  if (jy(t)) {
    const e = bt(t.left), r = bt(t.right);
    return (a) => e(a) || r(a);
  } else if (Fy(t)) {
    const e = bt(t.left), r = bt(t.right);
    return (a) => e(a) && r(a);
  } else if (Vy(t)) {
    const e = bt(t.value);
    return (r) => !e(r);
  } else if (Ky(t)) {
    const e = t.parameter.ref.name;
    return (r) => r !== void 0 && r[e] === !0;
  } else if (xy(t)) {
    const e = !!t.true;
    return () => e;
  }
  Ls();
}
s(bt, "buildPredicate");
function VA(t, e) {
  if (e.elements.length === 1)
    return yr(t, e.elements[0]);
  {
    const r = [];
    for (const n of e.elements) {
      const i = {
        // Since we handle the guard condition in the alternative already
        // We can ignore the group guard condition inside
        ALT: yr(t, n, !0)
      }, o = al(n);
      o && (i.GATE = bt(o)), r.push(i);
    }
    const a = t.or++;
    return (n) => t.parser.alternatives(a, r.map((i) => {
      const o = {
        ALT: /* @__PURE__ */ s(() => i.ALT(n), "ALT")
      }, u = i.GATE;
      return u && (o.GATE = () => u(n)), o;
    }));
  }
}
s(VA, "buildAlternatives");
function KA(t, e) {
  if (e.elements.length === 1)
    return yr(t, e.elements[0]);
  const r = [];
  for (const u of e.elements) {
    const l = {
      // Since we handle the guard condition in the alternative already
      // We can ignore the group guard condition inside
      ALT: yr(t, u, !0)
    }, c = al(u);
    c && (l.GATE = bt(c)), r.push(l);
  }
  const a = t.or++, n = /* @__PURE__ */ s((u, l) => {
    const c = l.getRuleStack().join("-");
    return `uGroup_${u}_${c}`;
  }, "idFunc"), i = /* @__PURE__ */ s((u) => t.parser.alternatives(a, r.map((l, c) => {
    const f = { ALT: /* @__PURE__ */ s(() => !0, "ALT") }, p = t.parser;
    f.ALT = () => {
      if (l.ALT(u), !p.isRecording()) {
        const y = n(a, p);
        p.unorderedGroups.get(y) || p.unorderedGroups.set(y, []);
        const A = p.unorderedGroups.get(y);
        typeof (A == null ? void 0 : A[c]) > "u" && (A[c] = !0);
      }
    };
    const h = l.GATE;
    return h ? f.GATE = () => h(u) : f.GATE = () => {
      const y = p.unorderedGroups.get(n(a, p));
      return !(y != null && y[c]);
    }, f;
  })), "alternatives"), o = um(t, al(e), i, "*");
  return (u) => {
    o(u), t.parser.isRecording() || t.parser.unorderedGroups.delete(n(a, t.parser));
  };
}
s(KA, "buildUnorderedGroup");
function WA(t, e) {
  const r = e.elements.map((a) => yr(t, a));
  return (a) => r.forEach((n) => n(a));
}
s(WA, "buildGroup");
function al(t) {
  if (ju(t))
    return t.guardCondition;
}
s(al, "getGuardCondition");
function lm(t, e, r = e.terminal) {
  if (r)
    if (mr(r) && Gt(r.rule.ref)) {
      const a = r.rule.ref, n = t.subrule++;
      let i;
      return (o) => {
        i ?? (i = dc(t, a)), t.parser.subrule(n, i, !1, e, o);
      };
    } else if (mr(r) && Ft(r.rule.ref)) {
      const a = t.consume++, n = Ou(t, r.rule.ref.name);
      return () => t.parser.consume(a, n, e);
    } else if (dr(r)) {
      const a = t.consume++, n = Ou(t, r.value);
      return () => t.parser.consume(a, n, e);
    } else
      throw new Error("Could not build cross reference parser");
  else {
    if (!e.type.ref)
      throw new Error("Could not resolve reference to type: " + e.type.$refText);
    const a = Td(e.type.ref), n = a == null ? void 0 : a.terminal;
    if (!n)
      throw new Error("Could not find name assignment for type: " + Ps(e.type.ref));
    return lm(t, e, n);
  }
}
s(lm, "buildCrossReference");
function qA(t, e) {
  const r = t.consume++, a = t.tokens[e.value];
  if (!a)
    throw new Error("Could not find token for keyword: " + e.value);
  return () => t.parser.consume(r, a, e);
}
s(qA, "buildKeyword");
function um(t, e, r, a) {
  const n = e && bt(e);
  if (!a)
    if (n) {
      const i = t.or++;
      return (o) => t.parser.alternatives(i, [
        {
          ALT: /* @__PURE__ */ s(() => r(o), "ALT"),
          GATE: /* @__PURE__ */ s(() => n(o), "GATE")
        },
        {
          ALT: Ap(),
          GATE: /* @__PURE__ */ s(() => !n(o), "GATE")
        }
      ]);
    } else
      return r;
  if (a === "*") {
    const i = t.many++;
    return (o) => t.parser.many(i, {
      DEF: /* @__PURE__ */ s(() => r(o), "DEF"),
      GATE: n ? () => n(o) : void 0
    });
  } else if (a === "+") {
    const i = t.many++;
    if (n) {
      const o = t.or++;
      return (u) => t.parser.alternatives(o, [
        {
          ALT: /* @__PURE__ */ s(() => t.parser.atLeastOne(i, {
            DEF: /* @__PURE__ */ s(() => r(u), "DEF")
          }), "ALT"),
          GATE: /* @__PURE__ */ s(() => n(u), "GATE")
        },
        {
          ALT: Ap(),
          GATE: /* @__PURE__ */ s(() => !n(u), "GATE")
        }
      ]);
    } else
      return (o) => t.parser.atLeastOne(i, {
        DEF: /* @__PURE__ */ s(() => r(o), "DEF")
      });
  } else if (a === "?") {
    const i = t.optional++;
    return (o) => t.parser.optional(i, {
      DEF: /* @__PURE__ */ s(() => r(o), "DEF"),
      GATE: n ? () => n(o) : void 0
    });
  } else
    Ls();
}
s(um, "wrap");
function dc(t, e) {
  const r = HA(t, e), a = t.parser.getRule(r);
  if (!a)
    throw new Error(`Rule "${r}" not found."`);
  return a;
}
s(dc, "getRule");
function HA(t, e) {
  if (Ms(e))
    return e.name;
  if (t.ruleNames.has(e))
    return t.ruleNames.get(e);
  {
    let r = e, a = r.$container, n = e.$type;
    for (; !Gt(a); )
      (ju(a) || fd(a) || md(a)) && (n = a.elements.indexOf(r).toString() + ":" + n), r = a, a = a.$container;
    return n = a.name + ":" + n, t.ruleNames.set(e, n), n;
  }
}
s(HA, "getRuleName");
function Ou(t, e) {
  const r = t.tokens[e];
  if (!r)
    throw new Error(`Token "${e}" not found."`);
  return r;
}
s(Ou, "getToken");
function YA(t) {
  const e = t.Grammar, r = t.parser.Lexer, a = new zP(t);
  return om(e, a, r.definition), a.finalize(), a;
}
s(YA, "createCompletionParser");
function XA(t) {
  const e = JA(t);
  return e.finalize(), e;
}
s(XA, "createLangiumParser");
function JA(t) {
  const e = t.Grammar, r = t.parser.Lexer, a = new FP(t);
  return om(e, a, r.definition);
}
s(JA, "prepareLangiumParser");
var oi, ZA = (oi = class {
  constructor() {
    this.diagnostics = [];
  }
  buildTokens(e, r) {
    const a = Re(yd(e, !1)), n = this.buildTerminalTokens(a), i = this.buildKeywordTokens(a, n, r);
    return i.push(...n), i;
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  flushLexingReport(e) {
    return { diagnostics: this.popDiagnostics() };
  }
  popDiagnostics() {
    const e = [...this.diagnostics];
    return this.diagnostics = [], e;
  }
  buildTerminalTokens(e) {
    return e.filter(Ft).filter((r) => !r.fragment).map((r) => this.buildTerminalToken(r)).toArray();
  }
  buildTerminalToken(e) {
    const r = Bu(e), a = this.requiresCustomPattern(r) ? this.regexPatternFunction(r) : r, n = {
      name: e.name,
      PATTERN: a
    };
    return typeof a == "function" && (n.LINE_BREAKS = !0), e.hidden && (n.GROUP = hd(r) ? ot.SKIPPED : "hidden"), n;
  }
  requiresCustomPattern(e) {
    return !!(e.flags.includes("u") || e.flags.includes("s"));
  }
  regexPatternFunction(e) {
    const r = new RegExp(e, e.flags + "y");
    return (a, n) => (r.lastIndex = n, r.exec(a));
  }
  buildKeywordTokens(e, r, a) {
    return e.filter(Ms).flatMap((n) => Os(n).filter(dr)).distinct((n) => n.value).toArray().sort((n, i) => i.value.length - n.value.length).map((n) => this.buildKeywordToken(n, r, !!(a != null && a.caseInsensitive)));
  }
  buildKeywordToken(e, r, a) {
    const n = this.buildKeywordPattern(e, a), i = {
      name: e.value,
      PATTERN: n,
      LONGER_ALT: this.findLongerAlt(e, r)
    };
    return typeof n == "function" && (i.LINE_BREAKS = !0), i;
  }
  buildKeywordPattern(e, r) {
    return r ? new RegExp(dl(e.value), "i") : e.value;
  }
  findLongerAlt(e, r) {
    return r.reduce((a, n) => {
      const i = n == null ? void 0 : n.PATTERN;
      return i != null && i.source && fg("^" + i.source + "$", e.value) && a.push(n), a;
    }, []);
  }
}, s(oi, "DefaultTokenBuilder"), oi), li, QA = (li = class {
  convert(e, r) {
    let a = r.grammarSource;
    if (pl(a) && (a = hg(a)), mr(a)) {
      const n = a.rule.ref;
      if (!n)
        throw new Error("This cst node was not parsed by a rule.");
      return this.runConverter(n, e, r);
    }
    return e;
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  runConverter(e, r, a) {
    var n;
    switch (e.name.toUpperCase()) {
      case "INT":
        return Jt.convertInt(r);
      case "STRING":
        return Jt.convertString(r);
      case "ID":
        return Jt.convertID(r);
    }
    switch ((n = Ag(e)) == null ? void 0 : n.toLowerCase()) {
      case "number":
        return Jt.convertNumber(r);
      case "boolean":
        return Jt.convertBoolean(r);
      case "bigint":
        return Jt.convertBigint(r);
      case "date":
        return Jt.convertDate(r);
      default:
        return r;
    }
  }
}, s(li, "DefaultValueConverter"), li), Jt;
(function(t) {
  function e(c) {
    let f = "";
    for (let p = 1; p < c.length - 1; p++) {
      const h = c.charAt(p);
      if (h === "\\") {
        const y = c.charAt(++p);
        f += r(y);
      } else
        f += h;
    }
    return f;
  }
  s(e, "convertString"), t.convertString = e;
  function r(c) {
    switch (c) {
      case "b":
        return "\b";
      case "f":
        return "\f";
      case "n":
        return `
`;
      case "r":
        return "\r";
      case "t":
        return "	";
      case "v":
        return "\v";
      case "0":
        return "\0";
      default:
        return c;
    }
  }
  s(r, "convertEscapeCharacter");
  function a(c) {
    return c.charAt(0) === "^" ? c.substring(1) : c;
  }
  s(a, "convertID"), t.convertID = a;
  function n(c) {
    return parseInt(c);
  }
  s(n, "convertInt"), t.convertInt = n;
  function i(c) {
    return BigInt(c);
  }
  s(i, "convertBigint"), t.convertBigint = i;
  function o(c) {
    return new Date(c);
  }
  s(o, "convertDate"), t.convertDate = o;
  function u(c) {
    return Number(c);
  }
  s(u, "convertNumber"), t.convertNumber = u;
  function l(c) {
    return c.toLowerCase() === "true";
  }
  s(l, "convertBoolean"), t.convertBoolean = l;
})(Jt || (Jt = {}));
var be = nd(od());
function eE() {
  return new Promise((t) => {
    typeof setImmediate > "u" ? setTimeout(t, 0) : setImmediate(t);
  });
}
s(eE, "delayNextTick");
var fu = 0, VP = 10;
function tE() {
  return fu = performance.now(), new be.CancellationTokenSource();
}
s(tE, "startCancelableOperation");
var Fn = Symbol("OperationCancelled");
function yl(t) {
  return t === Fn;
}
s(yl, "isOperationCancelled");
async function He(t) {
  if (t === be.CancellationToken.None)
    return;
  const e = performance.now();
  if (e - fu >= VP && (fu = e, await eE(), fu = performance.now()), t.isCancellationRequested)
    throw Fn;
}
s(He, "interruptAndCheck");
var ui, cm = (ui = class {
  constructor() {
    this.promise = new Promise((e, r) => {
      this.resolve = (a) => (e(a), this), this.reject = (a) => (r(a), this);
    });
  }
}, s(ui, "Deferred"), ui), fr, dh = (fr = class {
  constructor(e, r, a, n) {
    this._uri = e, this._languageId = r, this._version = a, this._content = n, this._lineOffsets = void 0;
  }
  get uri() {
    return this._uri;
  }
  get languageId() {
    return this._languageId;
  }
  get version() {
    return this._version;
  }
  getText(e) {
    if (e) {
      const r = this.offsetAt(e.start), a = this.offsetAt(e.end);
      return this._content.substring(r, a);
    }
    return this._content;
  }
  update(e, r) {
    for (const a of e)
      if (fr.isIncremental(a)) {
        const n = pm(a.range), i = this.offsetAt(n.start), o = this.offsetAt(n.end);
        this._content = this._content.substring(0, i) + a.text + this._content.substring(o, this._content.length);
        const u = Math.max(n.start.line, 0), l = Math.max(n.end.line, 0);
        let c = this._lineOffsets;
        const f = Op(a.text, !1, i);
        if (l - u === f.length)
          for (let h = 0, y = f.length; h < y; h++)
            c[h + u + 1] = f[h];
        else
          f.length < 1e4 ? c.splice(u + 1, l - u, ...f) : this._lineOffsets = c = c.slice(0, u + 1).concat(f, c.slice(l + 1));
        const p = a.text.length - (o - i);
        if (p !== 0)
          for (let h = u + 1 + f.length, y = c.length; h < y; h++)
            c[h] = c[h] + p;
      } else if (fr.isFull(a))
        this._content = a.text, this._lineOffsets = void 0;
      else
        throw new Error("Unknown change event received");
    this._version = r;
  }
  getLineOffsets() {
    return this._lineOffsets === void 0 && (this._lineOffsets = Op(this._content, !0)), this._lineOffsets;
  }
  positionAt(e) {
    e = Math.max(Math.min(e, this._content.length), 0);
    const r = this.getLineOffsets();
    let a = 0, n = r.length;
    if (n === 0)
      return { line: 0, character: e };
    for (; a < n; ) {
      const o = Math.floor((a + n) / 2);
      r[o] > e ? n = o : a = o + 1;
    }
    const i = a - 1;
    return e = this.ensureBeforeEOL(e, r[i]), { line: i, character: e - r[i] };
  }
  offsetAt(e) {
    const r = this.getLineOffsets();
    if (e.line >= r.length)
      return this._content.length;
    if (e.line < 0)
      return 0;
    const a = r[e.line];
    if (e.character <= 0)
      return a;
    const n = e.line + 1 < r.length ? r[e.line + 1] : this._content.length, i = Math.min(a + e.character, n);
    return this.ensureBeforeEOL(i, a);
  }
  getLineRange(e) {
    const r = this.getLineOffsets();
    if (e >= r.length) {
      const o = r.length - 1;
      return { start: { line: o, character: 0 }, end: { line: o, character: this._content.length - r[o] } };
    } else if (e < 0)
      return { start: { line: 0, character: 0 }, end: { line: 0, character: 0 } };
    const a = r[e], n = e + 1 < r.length ? r[e + 1] : this._content.length, i = this.ensureBeforeEOL(n, a);
    return { start: { line: e, character: 0 }, end: { line: e, character: i - a } };
  }
  getEOLCharacters(e) {
    const r = this.getLineOffsets();
    if (e >= r.length)
      return "";
    if (e < 0)
      return "";
    const a = e + 1 < r.length ? r[e + 1] : this._content.length, n = this.ensureBeforeEOL(a, r[e]);
    return this._content.substring(n, a);
  }
  ensureBeforeEOL(e, r) {
    for (; e > r && fm(this._content.charCodeAt(e - 1)); )
      e--;
    return e;
  }
  get lineCount() {
    return this.getLineOffsets().length;
  }
  static isIncremental(e) {
    const r = e;
    return r != null && typeof r.text == "string" && r.range !== void 0 && (r.rangeLength === void 0 || typeof r.rangeLength == "number");
  }
  static isFull(e) {
    const r = e;
    return r != null && typeof r.text == "string" && r.range === void 0 && r.rangeLength === void 0;
  }
}, s(fr, "FullTextDocument"), fr), Np;
(function(t) {
  function e(n, i, o, u) {
    return new dh(n, i, o, u);
  }
  s(e, "create"), t.create = e;
  function r(n, i, o) {
    if (n instanceof dh)
      return n.update(i, o), n;
    throw new Error("TextDocument.update: document must be created by TextDocument.create");
  }
  s(r, "update"), t.update = r;
  function a(n, i) {
    const o = n.getText(), u = Mu(i.map(rE), (f, p) => {
      const h = f.range.start.line - p.range.start.line;
      return h === 0 ? f.range.start.character - p.range.start.character : h;
    });
    let l = 0;
    const c = [];
    for (const f of u) {
      const p = n.offsetAt(f.range.start);
      if (p < l)
        throw new Error("Overlapping edit");
      p > l && c.push(o.substring(l, p)), f.newText.length && c.push(f.newText), l = n.offsetAt(f.range.end);
    }
    return c.push(o.substr(l)), c.join("");
  }
  s(a, "applyEdits"), t.applyEdits = a;
})(Np || (Np = {}));
function Mu(t, e) {
  if (t.length <= 1)
    return t;
  const r = t.length / 2 | 0, a = t.slice(0, r), n = t.slice(r);
  Mu(a, e), Mu(n, e);
  let i = 0, o = 0, u = 0;
  for (; i < a.length && o < n.length; )
    e(a[i], n[o]) <= 0 ? t[u++] = a[i++] : t[u++] = n[o++];
  for (; i < a.length; )
    t[u++] = a[i++];
  for (; o < n.length; )
    t[u++] = n[o++];
  return t;
}
s(Mu, "mergeSort");
function Op(t, e, r = 0) {
  const a = e ? [r] : [];
  for (let n = 0; n < t.length; n++) {
    const i = t.charCodeAt(n);
    fm(i) && (i === 13 && n + 1 < t.length && t.charCodeAt(n + 1) === 10 && n++, a.push(r + n + 1));
  }
  return a;
}
s(Op, "computeLineOffsets");
function fm(t) {
  return t === 13 || t === 10;
}
s(fm, "isEOL");
function pm(t) {
  const e = t.start, r = t.end;
  return e.line > r.line || e.line === r.line && e.character > r.character ? { start: r, end: e } : t;
}
s(pm, "getWellformedRange");
function rE(t) {
  const e = pm(t.range);
  return e !== t.range ? { newText: t.newText, range: e } : t;
}
s(rE, "getWellformedEdit");
var nE;
(() => {
  var t = { 975: (D) => {
    function N(S) {
      if (typeof S != "string") throw new TypeError("Path must be a string. Received " + JSON.stringify(S));
    }
    s(N, "e");
    function M(S, I) {
      for (var T, w = "", k = 0, b = -1, x = 0, U = 0; U <= S.length; ++U) {
        if (U < S.length) T = S.charCodeAt(U);
        else {
          if (T === 47) break;
          T = 47;
        }
        if (T === 47) {
          if (!(b === U - 1 || x === 1)) if (b !== U - 1 && x === 2) {
            if (w.length < 2 || k !== 2 || w.charCodeAt(w.length - 1) !== 46 || w.charCodeAt(w.length - 2) !== 46) {
              if (w.length > 2) {
                var Z = w.lastIndexOf("/");
                if (Z !== w.length - 1) {
                  Z === -1 ? (w = "", k = 0) : k = (w = w.slice(0, Z)).length - 1 - w.lastIndexOf("/"), b = U, x = 0;
                  continue;
                }
              } else if (w.length === 2 || w.length === 1) {
                w = "", k = 0, b = U, x = 0;
                continue;
              }
            }
            I && (w.length > 0 ? w += "/.." : w = "..", k = 2);
          } else w.length > 0 ? w += "/" + S.slice(b + 1, U) : w = S.slice(b + 1, U), k = U - b - 1;
          b = U, x = 0;
        } else T === 46 && x !== -1 ? ++x : x = -1;
      }
      return w;
    }
    s(M, "r");
    var G = { resolve: /* @__PURE__ */ s(function() {
      for (var S, I = "", T = !1, w = arguments.length - 1; w >= -1 && !T; w--) {
        var k;
        w >= 0 ? k = arguments[w] : (S === void 0 && (S = process.cwd()), k = S), N(k), k.length !== 0 && (I = k + "/" + I, T = k.charCodeAt(0) === 47);
      }
      return I = M(I, !T), T ? I.length > 0 ? "/" + I : "/" : I.length > 0 ? I : ".";
    }, "resolve"), normalize: /* @__PURE__ */ s(function(S) {
      if (N(S), S.length === 0) return ".";
      var I = S.charCodeAt(0) === 47, T = S.charCodeAt(S.length - 1) === 47;
      return (S = M(S, !I)).length !== 0 || I || (S = "."), S.length > 0 && T && (S += "/"), I ? "/" + S : S;
    }, "normalize"), isAbsolute: /* @__PURE__ */ s(function(S) {
      return N(S), S.length > 0 && S.charCodeAt(0) === 47;
    }, "isAbsolute"), join: /* @__PURE__ */ s(function() {
      if (arguments.length === 0) return ".";
      for (var S, I = 0; I < arguments.length; ++I) {
        var T = arguments[I];
        N(T), T.length > 0 && (S === void 0 ? S = T : S += "/" + T);
      }
      return S === void 0 ? "." : G.normalize(S);
    }, "join"), relative: /* @__PURE__ */ s(function(S, I) {
      if (N(S), N(I), S === I || (S = G.resolve(S)) === (I = G.resolve(I))) return "";
      for (var T = 1; T < S.length && S.charCodeAt(T) === 47; ++T) ;
      for (var w = S.length, k = w - T, b = 1; b < I.length && I.charCodeAt(b) === 47; ++b) ;
      for (var x = I.length - b, U = k < x ? k : x, Z = -1, Q = 0; Q <= U; ++Q) {
        if (Q === U) {
          if (x > U) {
            if (I.charCodeAt(b + Q) === 47) return I.slice(b + Q + 1);
            if (Q === 0) return I.slice(b + Q);
          } else k > U && (S.charCodeAt(T + Q) === 47 ? Z = Q : Q === 0 && (Z = 0));
          break;
        }
        var ee = S.charCodeAt(T + Q);
        if (ee !== I.charCodeAt(b + Q)) break;
        ee === 47 && (Z = Q);
      }
      var ae = "";
      for (Q = T + Z + 1; Q <= w; ++Q) Q !== w && S.charCodeAt(Q) !== 47 || (ae.length === 0 ? ae += ".." : ae += "/..");
      return ae.length > 0 ? ae + I.slice(b + Z) : (b += Z, I.charCodeAt(b) === 47 && ++b, I.slice(b));
    }, "relative"), _makeLong: /* @__PURE__ */ s(function(S) {
      return S;
    }, "_makeLong"), dirname: /* @__PURE__ */ s(function(S) {
      if (N(S), S.length === 0) return ".";
      for (var I = S.charCodeAt(0), T = I === 47, w = -1, k = !0, b = S.length - 1; b >= 1; --b) if ((I = S.charCodeAt(b)) === 47) {
        if (!k) {
          w = b;
          break;
        }
      } else k = !1;
      return w === -1 ? T ? "/" : "." : T && w === 1 ? "//" : S.slice(0, w);
    }, "dirname"), basename: /* @__PURE__ */ s(function(S, I) {
      if (I !== void 0 && typeof I != "string") throw new TypeError('"ext" argument must be a string');
      N(S);
      var T, w = 0, k = -1, b = !0;
      if (I !== void 0 && I.length > 0 && I.length <= S.length) {
        if (I.length === S.length && I === S) return "";
        var x = I.length - 1, U = -1;
        for (T = S.length - 1; T >= 0; --T) {
          var Z = S.charCodeAt(T);
          if (Z === 47) {
            if (!b) {
              w = T + 1;
              break;
            }
          } else U === -1 && (b = !1, U = T + 1), x >= 0 && (Z === I.charCodeAt(x) ? --x == -1 && (k = T) : (x = -1, k = U));
        }
        return w === k ? k = U : k === -1 && (k = S.length), S.slice(w, k);
      }
      for (T = S.length - 1; T >= 0; --T) if (S.charCodeAt(T) === 47) {
        if (!b) {
          w = T + 1;
          break;
        }
      } else k === -1 && (b = !1, k = T + 1);
      return k === -1 ? "" : S.slice(w, k);
    }, "basename"), extname: /* @__PURE__ */ s(function(S) {
      N(S);
      for (var I = -1, T = 0, w = -1, k = !0, b = 0, x = S.length - 1; x >= 0; --x) {
        var U = S.charCodeAt(x);
        if (U !== 47) w === -1 && (k = !1, w = x + 1), U === 46 ? I === -1 ? I = x : b !== 1 && (b = 1) : I !== -1 && (b = -1);
        else if (!k) {
          T = x + 1;
          break;
        }
      }
      return I === -1 || w === -1 || b === 0 || b === 1 && I === w - 1 && I === T + 1 ? "" : S.slice(I, w);
    }, "extname"), format: /* @__PURE__ */ s(function(S) {
      if (S === null || typeof S != "object") throw new TypeError('The "pathObject" argument must be of type Object. Received type ' + typeof S);
      return (function(I, T) {
        var w = T.dir || T.root, k = T.base || (T.name || "") + (T.ext || "");
        return w ? w === T.root ? w + k : w + "/" + k : k;
      })(0, S);
    }, "format"), parse: /* @__PURE__ */ s(function(S) {
      N(S);
      var I = { root: "", dir: "", base: "", ext: "", name: "" };
      if (S.length === 0) return I;
      var T, w = S.charCodeAt(0), k = w === 47;
      k ? (I.root = "/", T = 1) : T = 0;
      for (var b = -1, x = 0, U = -1, Z = !0, Q = S.length - 1, ee = 0; Q >= T; --Q) if ((w = S.charCodeAt(Q)) !== 47) U === -1 && (Z = !1, U = Q + 1), w === 46 ? b === -1 ? b = Q : ee !== 1 && (ee = 1) : b !== -1 && (ee = -1);
      else if (!Z) {
        x = Q + 1;
        break;
      }
      return b === -1 || U === -1 || ee === 0 || ee === 1 && b === U - 1 && b === x + 1 ? U !== -1 && (I.base = I.name = x === 0 && k ? S.slice(1, U) : S.slice(x, U)) : (x === 0 && k ? (I.name = S.slice(1, b), I.base = S.slice(1, U)) : (I.name = S.slice(x, b), I.base = S.slice(x, U)), I.ext = S.slice(b, U)), x > 0 ? I.dir = S.slice(0, x - 1) : k && (I.dir = "/"), I;
    }, "parse"), sep: "/", delimiter: ":", win32: null, posix: null };
    G.posix = G, D.exports = G;
  } }, e = {};
  function r(D) {
    var N = e[D];
    if (N !== void 0) return N.exports;
    var M = e[D] = { exports: {} };
    return t[D](M, M.exports, r), M.exports;
  }
  s(r, "r"), r.d = (D, N) => {
    for (var M in N) r.o(N, M) && !r.o(D, M) && Object.defineProperty(D, M, { enumerable: !0, get: N[M] });
  }, r.o = (D, N) => Object.prototype.hasOwnProperty.call(D, N), r.r = (D) => {
    typeof Symbol < "u" && Symbol.toStringTag && Object.defineProperty(D, Symbol.toStringTag, { value: "Module" }), Object.defineProperty(D, "__esModule", { value: !0 });
  };
  var a = {};
  let n;
  r.r(a), r.d(a, { URI: /* @__PURE__ */ s(() => h, "URI"), Utils: /* @__PURE__ */ s(() => X, "Utils") }), typeof process == "object" ? n = process.platform === "win32" : typeof navigator == "object" && (n = navigator.userAgent.indexOf("Windows") >= 0);
  const i = /^\w[\w\d+.-]*$/, o = /^\//, u = /^\/\//;
  function l(D, N) {
    if (!D.scheme && N) throw new Error(`[UriError]: Scheme is missing: {scheme: "", authority: "${D.authority}", path: "${D.path}", query: "${D.query}", fragment: "${D.fragment}"}`);
    if (D.scheme && !i.test(D.scheme)) throw new Error("[UriError]: Scheme contains illegal characters.");
    if (D.path) {
      if (D.authority) {
        if (!o.test(D.path)) throw new Error('[UriError]: If a URI contains an authority component, then the path component must either be empty or begin with a slash ("/") character');
      } else if (u.test(D.path)) throw new Error('[UriError]: If a URI does not contain an authority component, then the path cannot begin with two slash characters ("//")');
    }
  }
  s(l, "a");
  const c = "", f = "/", p = /^(([^:/?#]+?):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/, ve = class ve {
    constructor(N, M, G, S, I, T = !1) {
      L(this, "scheme");
      L(this, "authority");
      L(this, "path");
      L(this, "query");
      L(this, "fragment");
      typeof N == "object" ? (this.scheme = N.scheme || c, this.authority = N.authority || c, this.path = N.path || c, this.query = N.query || c, this.fragment = N.fragment || c) : (this.scheme = /* @__PURE__ */ (function(w, k) {
        return w || k ? w : "file";
      })(N, T), this.authority = M || c, this.path = (function(w, k) {
        switch (w) {
          case "https":
          case "http":
          case "file":
            k ? k[0] !== f && (k = f + k) : k = f;
        }
        return k;
      })(this.scheme, G || c), this.query = S || c, this.fragment = I || c, l(this, T));
    }
    static isUri(N) {
      return N instanceof ve || !!N && typeof N.authority == "string" && typeof N.fragment == "string" && typeof N.path == "string" && typeof N.query == "string" && typeof N.scheme == "string" && typeof N.fsPath == "string" && typeof N.with == "function" && typeof N.toString == "function";
    }
    get fsPath() {
      return g(this, !1);
    }
    with(N) {
      if (!N) return this;
      let { scheme: M, authority: G, path: S, query: I, fragment: T } = N;
      return M === void 0 ? M = this.scheme : M === null && (M = c), G === void 0 ? G = this.authority : G === null && (G = c), S === void 0 ? S = this.path : S === null && (S = c), I === void 0 ? I = this.query : I === null && (I = c), T === void 0 ? T = this.fragment : T === null && (T = c), M === this.scheme && G === this.authority && S === this.path && I === this.query && T === this.fragment ? this : new A(M, G, S, I, T);
    }
    static parse(N, M = !1) {
      const G = p.exec(N);
      return G ? new A(G[2] || c, F(G[4] || c), F(G[5] || c), F(G[7] || c), F(G[9] || c), M) : new A(c, c, c, c, c);
    }
    static file(N) {
      let M = c;
      if (n && (N = N.replace(/\\/g, f)), N[0] === f && N[1] === f) {
        const G = N.indexOf(f, 2);
        G === -1 ? (M = N.substring(2), N = f) : (M = N.substring(2, G), N = N.substring(G) || f);
      }
      return new A("file", M, N, c, c);
    }
    static from(N) {
      const M = new A(N.scheme, N.authority, N.path, N.query, N.fragment);
      return l(M, !0), M;
    }
    toString(N = !1) {
      return E(this, N);
    }
    toJSON() {
      return this;
    }
    static revive(N) {
      if (N) {
        if (N instanceof ve) return N;
        {
          const M = new A(N);
          return M._formatted = N.external, M._fsPath = N._sep === y ? N.fsPath : null, M;
        }
      }
      return N;
    }
  };
  s(ve, "l");
  let h = ve;
  const y = n ? 1 : void 0, Le = class Le extends h {
    constructor() {
      super(...arguments);
      L(this, "_formatted", null);
      L(this, "_fsPath", null);
    }
    get fsPath() {
      return this._fsPath || (this._fsPath = g(this, !1)), this._fsPath;
    }
    toString(M = !1) {
      return M ? E(this, !0) : (this._formatted || (this._formatted = E(this, !1)), this._formatted);
    }
    toJSON() {
      const M = { $mid: 1 };
      return this._fsPath && (M.fsPath = this._fsPath, M._sep = y), this._formatted && (M.external = this._formatted), this.path && (M.path = this.path), this.scheme && (M.scheme = this.scheme), this.authority && (M.authority = this.authority), this.query && (M.query = this.query), this.fragment && (M.fragment = this.fragment), M;
    }
  };
  s(Le, "d");
  let A = Le;
  const v = { 58: "%3A", 47: "%2F", 63: "%3F", 35: "%23", 91: "%5B", 93: "%5D", 64: "%40", 33: "%21", 36: "%24", 38: "%26", 39: "%27", 40: "%28", 41: "%29", 42: "%2A", 43: "%2B", 44: "%2C", 59: "%3B", 61: "%3D", 32: "%20" };
  function R(D, N, M) {
    let G, S = -1;
    for (let I = 0; I < D.length; I++) {
      const T = D.charCodeAt(I);
      if (T >= 97 && T <= 122 || T >= 65 && T <= 90 || T >= 48 && T <= 57 || T === 45 || T === 46 || T === 95 || T === 126 || N && T === 47 || M && T === 91 || M && T === 93 || M && T === 58) S !== -1 && (G += encodeURIComponent(D.substring(S, I)), S = -1), G !== void 0 && (G += D.charAt(I));
      else {
        G === void 0 && (G = D.substr(0, I));
        const w = v[T];
        w !== void 0 ? (S !== -1 && (G += encodeURIComponent(D.substring(S, I)), S = -1), G += w) : S === -1 && (S = I);
      }
    }
    return S !== -1 && (G += encodeURIComponent(D.substring(S))), G !== void 0 ? G : D;
  }
  s(R, "m");
  function m(D) {
    let N;
    for (let M = 0; M < D.length; M++) {
      const G = D.charCodeAt(M);
      G === 35 || G === 63 ? (N === void 0 && (N = D.substr(0, M)), N += v[G]) : N !== void 0 && (N += D[M]);
    }
    return N !== void 0 ? N : D;
  }
  s(m, "y");
  function g(D, N) {
    let M;
    return M = D.authority && D.path.length > 1 && D.scheme === "file" ? `//${D.authority}${D.path}` : D.path.charCodeAt(0) === 47 && (D.path.charCodeAt(1) >= 65 && D.path.charCodeAt(1) <= 90 || D.path.charCodeAt(1) >= 97 && D.path.charCodeAt(1) <= 122) && D.path.charCodeAt(2) === 58 ? N ? D.path.substr(1) : D.path[1].toLowerCase() + D.path.substr(2) : D.path, n && (M = M.replace(/\//g, "\\")), M;
  }
  s(g, "v");
  function E(D, N) {
    const M = N ? m : R;
    let G = "", { scheme: S, authority: I, path: T, query: w, fragment: k } = D;
    if (S && (G += S, G += ":"), (I || S === "file") && (G += f, G += f), I) {
      let b = I.indexOf("@");
      if (b !== -1) {
        const x = I.substr(0, b);
        I = I.substr(b + 1), b = x.lastIndexOf(":"), b === -1 ? G += M(x, !1, !1) : (G += M(x.substr(0, b), !1, !1), G += ":", G += M(x.substr(b + 1), !1, !0)), G += "@";
      }
      I = I.toLowerCase(), b = I.lastIndexOf(":"), b === -1 ? G += M(I, !1, !0) : (G += M(I.substr(0, b), !1, !0), G += I.substr(b));
    }
    if (T) {
      if (T.length >= 3 && T.charCodeAt(0) === 47 && T.charCodeAt(2) === 58) {
        const b = T.charCodeAt(1);
        b >= 65 && b <= 90 && (T = `/${String.fromCharCode(b + 32)}:${T.substr(3)}`);
      } else if (T.length >= 2 && T.charCodeAt(1) === 58) {
        const b = T.charCodeAt(0);
        b >= 65 && b <= 90 && (T = `${String.fromCharCode(b + 32)}:${T.substr(2)}`);
      }
      G += M(T, !0, !1);
    }
    return w && (G += "?", G += M(w, !1, !1)), k && (G += "#", G += N ? k : R(k, !1, !1)), G;
  }
  s(E, "b");
  function _(D) {
    try {
      return decodeURIComponent(D);
    } catch {
      return D.length > 3 ? D.substr(0, 3) + _(D.substr(3)) : D;
    }
  }
  s(_, "C");
  const P = /(%[0-9A-Za-z][0-9A-Za-z])+/g;
  function F(D) {
    return D.match(P) ? D.replace(P, ((N) => _(N))) : D;
  }
  s(F, "w");
  var W = r(975);
  const le = W.posix || W, ge = "/";
  var X;
  (function(D) {
    D.joinPath = function(N, ...M) {
      return N.with({ path: le.join(N.path, ...M) });
    }, D.resolvePath = function(N, ...M) {
      let G = N.path, S = !1;
      G[0] !== ge && (G = ge + G, S = !0);
      let I = le.resolve(G, ...M);
      return S && I[0] === ge && !N.authority && (I = I.substring(1)), N.with({ path: I });
    }, D.dirname = function(N) {
      if (N.path.length === 0 || N.path === ge) return N;
      let M = le.dirname(N.path);
      return M.length === 1 && M.charCodeAt(0) === 46 && (M = ""), N.with({ path: M });
    }, D.basename = function(N) {
      return le.basename(N.path);
    }, D.extname = function(N) {
      return le.extname(N.path);
    };
  })(X || (X = {})), nE = a;
})();
var { URI: mt, Utils: ho } = nE, Rt;
(function(t) {
  t.basename = ho.basename, t.dirname = ho.dirname, t.extname = ho.extname, t.joinPath = ho.joinPath, t.resolvePath = ho.resolvePath;
  const e = typeof process == "object" && (process == null ? void 0 : process.platform) === "win32";
  function r(o, u) {
    return (o == null ? void 0 : o.toString()) === (u == null ? void 0 : u.toString());
  }
  s(r, "equals"), t.equals = r;
  function a(o, u) {
    const l = typeof o == "string" ? mt.parse(o).path : o.path, c = typeof u == "string" ? mt.parse(u).path : u.path, f = l.split("/").filter((v) => v.length > 0), p = c.split("/").filter((v) => v.length > 0);
    if (e) {
      const v = /^[A-Z]:$/;
      if (f[0] && v.test(f[0]) && (f[0] = f[0].toLowerCase()), p[0] && v.test(p[0]) && (p[0] = p[0].toLowerCase()), f[0] !== p[0])
        return c.substring(1);
    }
    let h = 0;
    for (; h < f.length && f[h] === p[h]; h++)
      ;
    const y = "../".repeat(f.length - h), A = p.slice(h).join("/");
    return y + A;
  }
  s(a, "relative"), t.relative = a;
  function n(o) {
    return mt.parse(o.toString()).toString();
  }
  s(n, "normalize"), t.normalize = n;
  function i(o, u) {
    const l = typeof o == "string" ? mt.parse(o) : o, c = typeof u == "string" ? mt.parse(u) : u;
    if (l.scheme !== c.scheme)
      return !1;
    let f = l.path, p = c.path;
    return p.charAt(p.length - 1) === "/" && (p = p.slice(0, -1)), f.charAt(f.length - 1) === "/" && (f = f.slice(0, -1)), p === f ? !0 : p.length < f.length || p.charAt(f.length) !== "/" ? !1 : p.startsWith(f);
  }
  s(i, "contains"), t.contains = i;
})(Rt || (Rt = {}));
var ci, KP = (ci = class {
  constructor() {
    this.root = { name: "", children: /* @__PURE__ */ new Map() };
  }
  normalizeUri(e) {
    return Rt.normalize(e);
  }
  clear() {
    this.root.children.clear();
  }
  insert(e, r) {
    const a = this.getNode(this.normalizeUri(e), !0);
    a.element = r;
  }
  delete(e) {
    const r = this.getNode(this.normalizeUri(e), !1);
    r != null && r.parent && r.parent.children.delete(r.name);
  }
  has(e) {
    var r;
    return ((r = this.getNode(this.normalizeUri(e), !1)) == null ? void 0 : r.element) !== void 0;
  }
  hasNode(e) {
    return this.getNode(this.normalizeUri(e), !1) !== void 0;
  }
  find(e) {
    var r;
    return (r = this.getNode(this.normalizeUri(e), !1)) == null ? void 0 : r.element;
  }
  findNode(e) {
    const r = this.normalizeUri(e), a = this.getNode(r, !1);
    if (a)
      return {
        name: a.name,
        uri: Rt.joinPath(mt.parse(r), a.name).toString(),
        element: a.element
      };
  }
  findChildren(e) {
    const r = this.normalizeUri(e), a = this.getNode(r, !1);
    return a ? Array.from(a.children.values()).map((n) => ({
      name: n.name,
      uri: Rt.joinPath(mt.parse(r), n.name).toString(),
      element: n.element
    })) : [];
  }
  all() {
    return this.collectValues(this.root);
  }
  findAll(e) {
    const r = this.getNode(this.normalizeUri(e), !1);
    return r ? this.collectValues(r) : [];
  }
  getNode(e, r) {
    const a = e.split("/");
    e.charAt(e.length - 1) === "/" && a.pop();
    let n = this.root;
    for (const i of a) {
      let o = n.children.get(i);
      if (!o)
        if (r)
          o = {
            name: i,
            children: /* @__PURE__ */ new Map(),
            parent: n
          }, n.children.set(i, o);
        else
          return;
      n = o;
    }
    return n;
  }
  collectValues(e) {
    const r = [];
    e.element && r.push(e.element);
    for (const a of e.children.values())
      r.push(...this.collectValues(a));
    return r;
  }
}, s(ci, "UriTrie"), ci), ne;
(function(t) {
  t[t.Changed = 0] = "Changed", t[t.Parsed = 1] = "Parsed", t[t.IndexedContent = 2] = "IndexedContent", t[t.ComputedScopes = 3] = "ComputedScopes", t[t.Linked = 4] = "Linked", t[t.IndexedReferences = 5] = "IndexedReferences", t[t.Validated = 6] = "Validated";
})(ne || (ne = {}));
var fi, WP = (fi = class {
  constructor(e) {
    this.serviceRegistry = e.ServiceRegistry, this.textDocuments = e.workspace.TextDocuments, this.fileSystemProvider = e.workspace.FileSystemProvider;
  }
  async fromUri(e, r = be.CancellationToken.None) {
    const a = await this.getInitialText(e, r);
    return this.createAsync(e, a, r);
  }
  async getInitialText(e, r) {
    return this.fileSystemProvider.readFile(e);
  }
  fromTextDocument(e, r, a) {
    return r = r ?? mt.parse(e.uri), be.CancellationToken.is(a) ? this.createAsync(r, e, a) : this.create(r, e, a);
  }
  fromString(e, r, a) {
    return be.CancellationToken.is(a) ? this.createAsync(r, e, a) : this.create(r, e, a);
  }
  fromModel(e, r) {
    return this.create(r, { $model: e });
  }
  create(e, r, a) {
    if (typeof r == "string") {
      const n = this.parse(e, r, a);
      return this.createLangiumDocument(n, e, void 0, r);
    } else if ("$model" in r) {
      const n = { value: r.$model, parserErrors: [], lexerErrors: [] };
      return this.createLangiumDocument(n, e);
    } else {
      const n = this.parse(e, r.getText(), a);
      return this.createLangiumDocument(n, e, r);
    }
  }
  async createAsync(e, r, a) {
    if (typeof r == "string") {
      const n = await this.parseAsync(e, r, a);
      return this.createLangiumDocument(n, e, void 0, r);
    } else {
      const n = await this.parseAsync(e, r.getText(), a);
      return this.createLangiumDocument(n, e, r);
    }
  }
  /**
   * Create a LangiumDocument from a given parse result.
   *
   * A TextDocument is created on demand if it is not provided as argument here. Usually this
   * should not be necessary because the main purpose of the TextDocument is to convert between
   * text ranges and offsets, which is done solely in LSP request handling.
   *
   * With the introduction of {@link update} below this method is supposed to be mainly called
   * during workspace initialization and on addition/recognition of new files, while changes in
   * existing documents are processed via {@link update}.
   */
  createLangiumDocument(e, r, a, n) {
    let i;
    if (a)
      i = {
        parseResult: e,
        uri: r,
        state: ne.Parsed,
        references: [],
        textDocument: a
      };
    else {
      const o = this.createTextDocumentGetter(r, n);
      i = {
        parseResult: e,
        uri: r,
        state: ne.Parsed,
        references: [],
        get textDocument() {
          return o();
        }
      };
    }
    return e.value.$document = i, i;
  }
  async update(e, r) {
    var o, u;
    const a = (o = e.parseResult.value.$cstNode) == null ? void 0 : o.root.fullText, n = (u = this.textDocuments) == null ? void 0 : u.get(e.uri.toString()), i = await this.getUpdatedText(e, n, r);
    if (n)
      Object.defineProperty(e, "textDocument", {
        value: n
      });
    else {
      const l = this.createTextDocumentGetter(e.uri, i);
      Object.defineProperty(e, "textDocument", {
        get: l
      });
    }
    return a !== i && (e.parseResult = await this.parseAsync(e.uri, i, r), e.parseResult.value.$document = e), e.state = ne.Parsed, e;
  }
  async getUpdatedText(e, r, a) {
    return r ? r.getText() : await this.fileSystemProvider.readFile(e.uri);
  }
  parse(e, r, a) {
    return this.serviceRegistry.getServices(e).parser.LangiumParser.parse(r, a);
  }
  parseAsync(e, r, a) {
    return this.serviceRegistry.getServices(e).parser.AsyncParser.parse(r, a);
  }
  createTextDocumentGetter(e, r) {
    const a = this.serviceRegistry;
    let n;
    return () => n ?? (n = Np.create(e.toString(), a.getServices(e).LanguageMetaData.languageId, 0, r ?? ""));
  }
}, s(fi, "DefaultLangiumDocumentFactory"), fi), pi, qP = (pi = class {
  constructor(e) {
    this.documentTrie = new KP(), this.services = e, this.langiumDocumentFactory = e.workspace.LangiumDocumentFactory, this.documentBuilder = () => e.workspace.DocumentBuilder;
  }
  get all() {
    return Re(this.documentTrie.all());
  }
  addDocument(e) {
    const r = e.uri.toString();
    if (this.documentTrie.has(r))
      throw new Error(`A document with the URI '${r}' is already present.`);
    this.documentTrie.insert(r, e);
  }
  getDocument(e) {
    const r = e.toString();
    return this.documentTrie.find(r);
  }
  getDocuments(e) {
    const r = e.toString();
    return this.documentTrie.findAll(r);
  }
  async getOrCreateDocument(e, r) {
    let a = this.getDocument(e);
    return a || (a = await this.langiumDocumentFactory.fromUri(e, r), this.addDocument(a), a);
  }
  createDocument(e, r, a) {
    if (a)
      return this.langiumDocumentFactory.fromString(r, e, a).then((n) => (this.addDocument(n), n));
    {
      const n = this.langiumDocumentFactory.fromString(r, e);
      return this.addDocument(n), n;
    }
  }
  hasDocument(e) {
    return this.documentTrie.has(e.toString());
  }
  /**
   * @deprecated Since 4.2 use `DocumentBuilder.resetToState(DocumentState.Changed)` instead
   * TODO remove this for the next major release
   */
  invalidateDocument(e) {
    const r = e.toString(), a = this.documentTrie.find(r);
    return a && this.documentBuilder().resetToState(a, ne.Changed), a;
  }
  deleteDocument(e) {
    const r = e.toString(), a = this.documentTrie.find(r);
    return a && (a.state = ne.Changed, this.documentTrie.delete(r)), a;
  }
  deleteDocuments(e) {
    const r = e.toString(), a = this.documentTrie.findAll(r);
    for (const n of a)
      n.state = ne.Changed;
    return this.documentTrie.delete(r), a;
  }
}, s(pi, "DefaultLangiumDocuments"), pi), ln = Symbol("RefResolving"), di, HP = (di = class {
  constructor(e, r, a, n, i) {
    this.resolver = e, this.node = r, this.property = a, this._ref = void 0, this.$refNode = n, this.$refText = i;
  }
  get ref() {
    return this.resolver.resolveReference(this, this.node, this.property);
  }
  get $nodeDescription() {
    return this._nodeDescription;
  }
  get error() {
    return xn(this._ref) ? this._ref : void 0;
  }
}, s(di, "DefaultReferenceImpl"), di), mi, YP = (mi = class {
  constructor(e, r, a, n, i) {
    this.resolver = e, this.node = r, this.property = a, this._items = void 0, this.$refNode = n, this.$refText = i;
  }
  get items() {
    return this.resolver.resolveMultiReference(this, this.node, this.property);
  }
  get error() {
    return this._linkingError;
  }
}, s(mi, "DefaultMultiReferenceImpl"), mi), hi, XP = (hi = class {
  constructor(e) {
    this.reflection = e.shared.AstReflection, this.langiumDocuments = () => e.shared.workspace.LangiumDocuments, this.scopeProvider = e.references.ScopeProvider, this.astNodeLocator = e.workspace.AstNodeLocator, this.profiler = e.shared.profilers.LangiumProfiler, this.languageId = e.LanguageMetaData.languageId, this.referenceResolver = {
      resolveReference: this.resolveReference.bind(this),
      resolveMultiReference: this.resolveMultiReference.bind(this)
    };
  }
  async link(e, r = be.CancellationToken.None) {
    var a;
    if ((a = this.profiler) != null && a.isActive("linking")) {
      const n = this.profiler.createTask("linking", this.languageId);
      n.start();
      try {
        for (const i of Lt(e.parseResult.value))
          await He(r), qo(i).forEach((o) => {
            const u = `${i.$type}:${o.property}`;
            n.startSubTask(u);
            try {
              this.doLink(o, e);
            } finally {
              n.stopSubTask(u);
            }
          });
      } finally {
        n.stop();
      }
    } else
      for (const n of Lt(e.parseResult.value))
        await He(r), qo(n).forEach((i) => this.doLink(i, e));
  }
  doLink(e, r) {
    const a = e.reference;
    if ("_ref" in a && a._ref === void 0) {
      a._ref = ln;
      try {
        const n = this.getCandidate(e);
        if (xn(n))
          a._ref = n;
        else {
          a._nodeDescription = n;
          const i = this.loadAstNode(n);
          a._ref = i ?? this.createLinkingError(e, n);
        }
      } catch (n) {
        console.error(`An error occurred while resolving reference to '${a.$refText}':`, n);
        const i = n.message ?? String(n);
        a._ref = {
          info: e,
          message: `An error occurred while resolving reference to '${a.$refText}': ${i}`
        };
      }
      r.references.push(a);
    } else if ("_items" in a && a._items === void 0) {
      a._items = ln;
      try {
        const n = this.getCandidates(e), i = [];
        if (xn(n))
          a._linkingError = n;
        else
          for (const o of n) {
            const u = this.loadAstNode(o);
            u && i.push({ ref: u, $nodeDescription: o });
          }
        a._items = i;
      } catch (n) {
        a._linkingError = {
          info: e,
          message: `An error occurred while resolving reference to '${a.$refText}': ${n}`
        }, a._items = [];
      }
      r.references.push(a);
    }
  }
  unlink(e) {
    for (const r of e.references)
      "_ref" in r ? (r._ref = void 0, delete r._nodeDescription) : "_items" in r && (r._items = void 0, delete r._linkingError);
    e.references = [];
  }
  getCandidate(e) {
    return this.scopeProvider.getScope(e).getElement(e.reference.$refText) ?? this.createLinkingError(e);
  }
  getCandidates(e) {
    const a = this.scopeProvider.getScope(e).getElements(e.reference.$refText).distinct((n) => `${n.documentUri}#${n.path}`).toArray();
    return a.length > 0 ? a : this.createLinkingError(e);
  }
  buildReference(e, r, a, n) {
    return new HP(this.referenceResolver, e, r, a, n);
  }
  buildMultiReference(e, r, a, n) {
    return new YP(this.referenceResolver, e, r, a, n);
  }
  resolveReference(e, r, a) {
    if (je(e._ref))
      return e._ref;
    if (ky(e._nodeDescription)) {
      const n = this.loadAstNode(e._nodeDescription);
      e._ref = n ?? this.createLinkingError({ reference: e, container: r, property: a }, e._nodeDescription);
    } else if (e._ref === void 0) {
      e._ref = ln;
      const n = zo(r).$document, i = this.getLinkedNode({ reference: e, container: r, property: a });
      if (i.error && n && n.state < ne.ComputedScopes)
        return e._ref = void 0;
      e._ref = i.node ?? i.error, e._nodeDescription = i.descr, n == null || n.references.push(e);
    } else e._ref === ln && this.throwCyclicReferenceError(r, a, e.$refText);
    return je(e._ref) ? e._ref : void 0;
  }
  resolveMultiReference(e, r, a) {
    if (Array.isArray(e._items))
      return e._items;
    if (e._items === void 0) {
      e._items = ln;
      const n = zo(r).$document, i = this.getCandidates({
        reference: e,
        container: r,
        property: a
      }), o = [];
      if (xn(i))
        e._linkingError = i;
      else {
        for (const u of i) {
          const l = this.loadAstNode(u);
          l && o.push({ ref: l, $nodeDescription: u });
        }
        o.length === 0 && (e._linkingError = this.createLinkingError({ reference: e, container: r, property: a }));
      }
      e._items = o, n == null || n.references.push(e);
    } else e._items === ln && this.throwCyclicReferenceError(r, a, e.$refText);
    return Array.isArray(e._items) ? e._items : [];
  }
  throwCyclicReferenceError(e, r, a) {
    throw new Error(`Cyclic reference resolution detected: ${this.astNodeLocator.getAstNodePath(e)}/${r} (symbol '${a}')`);
  }
  getLinkedNode(e) {
    try {
      const r = this.getCandidate(e);
      if (xn(r))
        return { error: r };
      const a = this.loadAstNode(r);
      return a ? { node: a, descr: r } : {
        descr: r,
        error: this.createLinkingError(e, r)
      };
    } catch (r) {
      console.error(`An error occurred while resolving reference to '${e.reference.$refText}':`, r);
      const a = r.message ?? String(r);
      return {
        error: {
          info: e,
          message: `An error occurred while resolving reference to '${e.reference.$refText}': ${a}`
        }
      };
    }
  }
  loadAstNode(e) {
    if (e.node)
      return e.node;
    const r = this.langiumDocuments().getDocument(e.documentUri);
    if (r)
      return this.astNodeLocator.getAstNode(r.parseResult.value, e.path);
  }
  createLinkingError(e, r) {
    const a = zo(e.container).$document;
    a && a.state < ne.ComputedScopes && console.warn(`Attempted reference resolution before document reached ComputedScopes state (${a.uri}).`);
    const n = this.reflection.getReferenceType(e);
    return {
      info: e,
      message: `Could not resolve reference to ${n} named '${e.reference.$refText}'.`,
      targetDescription: r
    };
  }
}, s(hi, "DefaultLinker"), hi);
function aE(t) {
  return typeof t.name == "string";
}
s(aE, "isNamed");
var yi, JP = (yi = class {
  getName(e) {
    if (aE(e))
      return e.name;
  }
  getNameNode(e) {
    return vd(e.$cstNode, "name");
  }
}, s(yi, "DefaultNameProvider"), yi), gi, ZP = (gi = class {
  constructor(e) {
    this.nameProvider = e.references.NameProvider, this.index = e.shared.workspace.IndexManager, this.nodeLocator = e.workspace.AstNodeLocator, this.documents = e.shared.workspace.LangiumDocuments, this.hasMultiReference = Lt(e.Grammar).some((r) => pl(r) && r.isMulti);
  }
  findDeclarations(e) {
    if (e) {
      const r = $g(e), a = e.astNode;
      if (r && a) {
        const n = a[r.feature];
        if ($t(n) || er(n))
          return Xf(n);
        if (Array.isArray(n)) {
          for (const i of n)
            if (($t(i) || er(i)) && i.$refNode && i.$refNode.offset <= e.offset && i.$refNode.end >= e.end)
              return Xf(i);
        }
      }
      if (a) {
        const n = this.nameProvider.getNameNode(a);
        if (n && (n === e || tg(e, n)))
          return this.getSelfNodes(a);
      }
    }
    return [];
  }
  /**
   * Returns all self-references for the specified node.
   * Since the node can be part of a multi-reference, this method returns all nodes that are part of the same multi-reference.
   */
  getSelfNodes(e) {
    if (this.hasMultiReference) {
      const r = this.index.findAllReferences(e, this.nodeLocator.getAstNodePath(e)), a = this.getNodeFromReferenceDescription(r.head());
      if (a) {
        for (const n of qo(a))
          if (er(n.reference) && n.reference.items.some((i) => i.ref === e))
            return n.reference.items.map((i) => i.ref);
      }
      return [e];
    } else
      return [e];
  }
  getNodeFromReferenceDescription(e) {
    if (!e)
      return;
    const r = this.documents.getDocument(e.sourceUri);
    if (r)
      return this.nodeLocator.getAstNode(r.parseResult.value, e.sourcePath);
  }
  findDeclarationNodes(e) {
    const r = this.findDeclarations(e), a = [];
    for (const n of r) {
      const i = this.nameProvider.getNameNode(n) ?? n.$cstNode;
      i && a.push(i);
    }
    return a;
  }
  findReferences(e, r) {
    const a = [];
    r.includeDeclaration && a.push(...this.getSelfReferences(e));
    let n = this.index.findAllReferences(e, this.nodeLocator.getAstNodePath(e));
    return r.documentUri && (n = n.filter((i) => Rt.equals(i.sourceUri, r.documentUri))), a.push(...n), Re(a);
  }
  getSelfReferences(e) {
    const r = this.getSelfNodes(e), a = [];
    for (const n of r) {
      const i = this.nameProvider.getNameNode(n);
      if (i) {
        const o = Mt(n), u = this.nodeLocator.getAstNodePath(n);
        a.push({
          sourceUri: o.uri,
          sourcePath: u,
          targetUri: o.uri,
          targetPath: u,
          segment: Yo(i),
          local: !0
        });
      }
    }
    return a;
  }
}, s(gi, "DefaultReferences"), gi), vi, il = (vi = class {
  constructor(e) {
    if (this.map = /* @__PURE__ */ new Map(), e)
      for (const [r, a] of e)
        this.add(r, a);
  }
  /**
   * The total number of values in the multimap.
   */
  get size() {
    return Yf.sum(Re(this.map.values()).map((e) => e.length));
  }
  /**
   * Clear all entries in the multimap.
   */
  clear() {
    this.map.clear();
  }
  /**
   * Operates differently depending on whether a `value` is given:
   *  * With a value, this method deletes the specific key / value pair from the multimap.
   *  * Without a value, all values associated with the given key are deleted.
   *
   * @returns `true` if a value existed and has been removed, or `false` if the specified
   *     key / value does not exist.
   */
  delete(e, r) {
    if (r === void 0)
      return this.map.delete(e);
    {
      const a = this.map.get(e);
      if (a) {
        const n = a.indexOf(r);
        if (n >= 0)
          return a.length === 1 ? this.map.delete(e) : a.splice(n, 1), !0;
      }
      return !1;
    }
  }
  /**
   * Returns an array of all values associated with the given key. If no value exists,
   * an empty array is returned.
   *
   * _Note:_ The returned array is assumed not to be modified. Use the `set` method to add a
   * value and `delete` to remove a value from the multimap.
   */
  get(e) {
    return this.map.get(e) ?? [];
  }
  /**
   * Returns a stream of all values associated with the given key. If no value exists,
   * {@link EMPTY_STREAM} is returned.
   */
  getStream(e) {
    const r = this.map.get(e);
    return r ? Re(r) : My;
  }
  /**
   * Operates differently depending on whether a `value` is given:
   *  * With a value, this method returns `true` if the specific key / value pair is present in the multimap.
   *  * Without a value, this method returns `true` if the given key is present in the multimap.
   */
  has(e, r) {
    if (r === void 0)
      return this.map.has(e);
    {
      const a = this.map.get(e);
      return a ? a.indexOf(r) >= 0 : !1;
    }
  }
  /**
   * Add the given key / value pair to the multimap.
   */
  add(e, r) {
    return this.map.has(e) ? this.map.get(e).push(r) : this.map.set(e, [r]), this;
  }
  /**
   * Add the given set of key / value pairs to the multimap.
   */
  addAll(e, r) {
    return this.map.has(e) ? this.map.get(e).push(...r) : this.map.set(e, Array.from(r)), this;
  }
  /**
   * Invokes the given callback function for every key / value pair in the multimap.
   */
  forEach(e) {
    this.map.forEach((r, a) => r.forEach((n) => e(n, a, this)));
  }
  /**
   * Returns an iterator of key, value pairs for every entry in the map.
   */
  [Symbol.iterator]() {
    return this.entries().iterator();
  }
  /**
   * Returns a stream of key, value pairs for every entry in the map.
   */
  entries() {
    return Re(this.map.entries()).flatMap(([e, r]) => r.map((a) => [e, a]));
  }
  /**
   * Returns a stream of keys in the map.
   */
  keys() {
    return Re(this.map.keys());
  }
  /**
   * Returns a stream of values in the map.
   */
  values() {
    return Re(this.map.values()).flat();
  }
  /**
   * Returns a stream of key, value set pairs for every key in the map.
   */
  entriesGroupedByKey() {
    return Re(this.map.entries());
  }
}, s(vi, "MultiMap"), vi), Ti, mh = (Ti = class {
  get size() {
    return this.map.size;
  }
  constructor(e) {
    if (this.map = /* @__PURE__ */ new Map(), this.inverse = /* @__PURE__ */ new Map(), e)
      for (const [r, a] of e)
        this.set(r, a);
  }
  clear() {
    this.map.clear(), this.inverse.clear();
  }
  set(e, r) {
    return this.map.set(e, r), this.inverse.set(r, e), this;
  }
  get(e) {
    return this.map.get(e);
  }
  getKey(e) {
    return this.inverse.get(e);
  }
  delete(e) {
    const r = this.map.get(e);
    return r !== void 0 ? (this.map.delete(e), this.inverse.delete(r), !0) : !1;
  }
}, s(Ti, "BiMap"), Ti), $i, QP = ($i = class {
  constructor(e) {
    this.nameProvider = e.references.NameProvider, this.descriptions = e.workspace.AstNodeDescriptionProvider;
  }
  async collectExportedSymbols(e, r = be.CancellationToken.None) {
    return this.collectExportedSymbolsForNode(e.parseResult.value, e, void 0, r);
  }
  /**
   * Creates {@link AstNodeDescription AstNodeDescriptions} for the given {@link AstNode parentNode} and its children.
   * The list of children to be considered is determined by the function parameter {@link children}.
   * By default only the direct children of {@link parentNode} are visited, nested nodes are not exported.
   *
   * @param parentNode AST node to be exported, i.e., of which an {@link AstNodeDescription} shall be added to the returned list.
   * @param document The document containing the AST node to be exported.
   * @param children A function called with {@link parentNode} as single argument and returning an {@link Iterable} supplying the children to be visited, which must be directly or transitively contained in {@link parentNode}.
   * @param cancelToken Indicates when to cancel the current operation.
   * @throws `OperationCancelled` if a user action occurs during execution.
   * @returns A list of {@link AstNodeDescription AstNodeDescriptions} to be published to index.
   */
  async collectExportedSymbolsForNode(e, r, a = Fu, n = be.CancellationToken.None) {
    const i = [];
    this.addExportedSymbol(e, i, r);
    for (const o of a(e))
      await He(n), this.addExportedSymbol(o, i, r);
    return i;
  }
  /**
   * Adds a single node to the list of exports if it has a name. Override this method to change how
   * symbols are exported, e.g. by modifying their exported name.
   */
  addExportedSymbol(e, r, a) {
    const n = this.nameProvider.getName(e);
    n && r.push(this.descriptions.createDescription(e, n, a));
  }
  // --- local symbols gathering ---
  async collectLocalSymbols(e, r = be.CancellationToken.None) {
    const a = e.parseResult.value, n = new il();
    for (const i of Os(a))
      await He(r), this.addLocalSymbol(i, e, n);
    return n;
  }
  /**
   * Adds a single node to the local symbols of its containing document if it has a name.
   * The default implementation makes the node visible in the subtree of its container if it does have a container.
   * Override this method to change this, e.g. by increasing the visibility to a higher level in the AST.
   */
  addLocalSymbol(e, r, a) {
    const n = e.$container;
    if (n) {
      const i = this.nameProvider.getName(e);
      i && a.add(n, this.descriptions.createDescription(e, i, r));
    }
  }
}, s($i, "DefaultScopeComputation"), $i), Ri, hh = (Ri = class {
  constructor(e, r, a) {
    this.elements = e, this.outerScope = r, this.caseInsensitive = (a == null ? void 0 : a.caseInsensitive) ?? !1, this.concatOuterScope = (a == null ? void 0 : a.concatOuterScope) ?? !0;
  }
  getAllElements() {
    return this.outerScope ? this.elements.concat(this.outerScope.getAllElements()) : this.elements;
  }
  getElement(e) {
    const r = this.caseInsensitive ? e.toLowerCase() : e, a = this.caseInsensitive ? this.elements.find((n) => n.name.toLowerCase() === r) : this.elements.find((n) => n.name === e);
    if (a)
      return a;
    if (this.outerScope)
      return this.outerScope.getElement(e);
  }
  getElements(e) {
    const r = this.caseInsensitive ? e.toLowerCase() : e, a = this.caseInsensitive ? this.elements.filter((n) => n.name.toLowerCase() === r) : this.elements.filter((n) => n.name === e);
    return (this.concatOuterScope || a.isEmpty()) && this.outerScope ? a.concat(this.outerScope.getElements(e)) : a;
  }
}, s(Ri, "StreamScope"), Ri), Ai, eI = (Ai = class {
  constructor(e, r, a) {
    this.elements = new il(), this.caseInsensitive = (a == null ? void 0 : a.caseInsensitive) ?? !1, this.concatOuterScope = (a == null ? void 0 : a.concatOuterScope) ?? !0;
    for (const n of e) {
      const i = this.caseInsensitive ? n.name.toLowerCase() : n.name;
      this.elements.add(i, n);
    }
    this.outerScope = r;
  }
  getElement(e) {
    const r = this.caseInsensitive ? e.toLowerCase() : e, a = this.elements.get(r)[0];
    if (a)
      return a;
    if (this.outerScope)
      return this.outerScope.getElement(e);
  }
  getElements(e) {
    const r = this.caseInsensitive ? e.toLowerCase() : e, a = this.elements.get(r);
    return (this.concatOuterScope || a.length === 0) && this.outerScope ? Re(a).concat(this.outerScope.getElements(e)) : Re(a);
  }
  getAllElements() {
    let e = Re(this.elements.values());
    return this.outerScope && (e = e.concat(this.outerScope.getAllElements())), e;
  }
}, s(Ai, "MultiMapScope"), Ai), Ei, iE = (Ei = class {
  constructor() {
    this.toDispose = [], this.isDisposed = !1;
  }
  onDispose(e) {
    this.toDispose.push(e);
  }
  dispose() {
    this.throwIfDisposed(), this.clear(), this.isDisposed = !0, this.toDispose.forEach((e) => e.dispose());
  }
  throwIfDisposed() {
    if (this.isDisposed)
      throw new Error("This cache has already been disposed");
  }
}, s(Ei, "DisposableCache"), Ei), Ci, tI = (Ci = class extends iE {
  constructor() {
    super(...arguments), this.cache = /* @__PURE__ */ new Map();
  }
  has(e) {
    return this.throwIfDisposed(), this.cache.has(e);
  }
  set(e, r) {
    this.throwIfDisposed(), this.cache.set(e, r);
  }
  get(e, r) {
    if (this.throwIfDisposed(), this.cache.has(e))
      return this.cache.get(e);
    if (r) {
      const a = r();
      return this.cache.set(e, a), a;
    } else
      return;
  }
  delete(e) {
    return this.throwIfDisposed(), this.cache.delete(e);
  }
  clear() {
    this.throwIfDisposed(), this.cache.clear();
  }
}, s(Ci, "SimpleCache"), Ci), bi, rI = (bi = class extends iE {
  constructor(e) {
    super(), this.cache = /* @__PURE__ */ new Map(), this.converter = e ?? ((r) => r);
  }
  has(e, r) {
    return this.throwIfDisposed(), this.cacheForContext(e).has(r);
  }
  set(e, r, a) {
    this.throwIfDisposed(), this.cacheForContext(e).set(r, a);
  }
  get(e, r, a) {
    this.throwIfDisposed();
    const n = this.cacheForContext(e);
    if (n.has(r))
      return n.get(r);
    if (a) {
      const i = a();
      return n.set(r, i), i;
    } else
      return;
  }
  delete(e, r) {
    return this.throwIfDisposed(), this.cacheForContext(e).delete(r);
  }
  clear(e) {
    if (this.throwIfDisposed(), e) {
      const r = this.converter(e);
      this.cache.delete(r);
    } else
      this.cache.clear();
  }
  cacheForContext(e) {
    const r = this.converter(e);
    let a = this.cache.get(r);
    return a || (a = /* @__PURE__ */ new Map(), this.cache.set(r, a)), a;
  }
}, s(bi, "ContextCache"), bi), _i, nI = (_i = class extends tI {
  /**
   * Creates a new workspace cache.
   *
   * @param sharedServices Service container instance to hook into document lifecycle events.
   * @param state Optional document state on which the cache should evict.
   * If not provided, the cache will evict on `DocumentBuilder#onUpdate`.
   * *Deleted* documents are considered in both cases.
   */
  constructor(e, r) {
    super(), r ? (this.toDispose.push(e.workspace.DocumentBuilder.onBuildPhase(r, () => {
      this.clear();
    })), this.toDispose.push(e.workspace.DocumentBuilder.onUpdate((a, n) => {
      n.length > 0 && this.clear();
    }))) : this.toDispose.push(e.workspace.DocumentBuilder.onUpdate(() => {
      this.clear();
    }));
  }
}, s(_i, "WorkspaceCache"), _i), Si, aI = (Si = class {
  constructor(e) {
    this.reflection = e.shared.AstReflection, this.nameProvider = e.references.NameProvider, this.descriptions = e.workspace.AstNodeDescriptionProvider, this.indexManager = e.shared.workspace.IndexManager, this.globalScopeCache = new nI(e.shared);
  }
  getScope(e) {
    const r = [], a = this.reflection.getReferenceType(e), n = Mt(e.container).localSymbols;
    if (n) {
      let o = e.container;
      do
        n.has(o) && r.push(n.getStream(o).filter((u) => this.reflection.isSubtype(u.type, a))), o = o.$container;
      while (o);
    }
    let i = this.getGlobalScope(a, e);
    for (let o = r.length - 1; o >= 0; o--)
      i = this.createScope(r[o], i);
    return i;
  }
  /**
   * Create a scope for the given collection of AST node descriptions.
   */
  createScope(e, r, a) {
    return new hh(Re(e), r, a);
  }
  /**
   * Create a scope for the given collection of AST nodes, which need to be transformed into respective
   * descriptions first. This is done using the `NameProvider` and `AstNodeDescriptionProvider` services.
   */
  createScopeForNodes(e, r, a) {
    const n = Re(e).map((i) => {
      const o = this.nameProvider.getName(i);
      if (o)
        return this.descriptions.createDescription(i, o);
    }).nonNullable();
    return new hh(n, r, a);
  }
  /**
   * Create a global scope filtered for the given reference type.
   */
  getGlobalScope(e, r) {
    return this.globalScopeCache.get(e, () => new eI(this.indexManager.allElements(e)));
  }
}, s(Si, "DefaultScopeProvider"), Si);
function sE(t) {
  return typeof t.$comment == "string";
}
s(sE, "isAstNodeWithComment");
function Mp(t) {
  return typeof t == "object" && !!t && ("$ref" in t || "$refs" in t || "$error" in t);
}
s(Mp, "isIntermediateReference");
var wi, iI = (wi = class {
  constructor(e) {
    this.ignoreProperties = /* @__PURE__ */ new Set(["$container", "$containerProperty", "$containerIndex", "$document", "$cstNode"]), this.langiumDocuments = e.shared.workspace.LangiumDocuments, this.astNodeLocator = e.workspace.AstNodeLocator, this.nameProvider = e.references.NameProvider, this.commentProvider = e.documentation.CommentProvider;
  }
  serialize(e, r) {
    const a = r ?? {}, n = r == null ? void 0 : r.replacer, i = /* @__PURE__ */ s((u, l) => this.replacer(u, l, a), "defaultReplacer"), o = n ? (u, l) => n(u, l, i) : i;
    try {
      return this.currentDocument = Mt(e), JSON.stringify(e, o, r == null ? void 0 : r.space);
    } finally {
      this.currentDocument = void 0;
    }
  }
  deserialize(e, r) {
    const a = r ?? {}, n = JSON.parse(e);
    return this.linkNode(n, n, a), n;
  }
  replacer(e, r, { refText: a, sourceText: n, textRegions: i, comments: o, uriConverter: u }) {
    var l, c, f;
    if (!this.ignoreProperties.has(e))
      if ($t(r)) {
        const p = r.ref, h = a ? r.$refText : void 0;
        if (p) {
          const y = Mt(p);
          let A = "";
          this.currentDocument && this.currentDocument !== y && (u ? A = u(y.uri, p) : A = y.uri.toString());
          const v = this.astNodeLocator.getAstNodePath(p);
          return {
            $ref: `${A}#${v}`,
            $refText: h
          };
        } else
          return {
            $error: ((l = r.error) == null ? void 0 : l.message) ?? "Could not resolve reference",
            $refText: h
          };
      } else if (er(r)) {
        const p = a ? r.$refText : void 0, h = [];
        for (const y of r.items) {
          const A = y.ref, v = Mt(y.ref);
          let R = "";
          this.currentDocument && this.currentDocument !== v && (u ? R = u(v.uri, A) : R = v.uri.toString());
          const m = this.astNodeLocator.getAstNodePath(A);
          h.push(`${R}#${m}`);
        }
        return {
          $refs: h,
          $refText: p
        };
      } else if (je(r)) {
        let p;
        if (i && (p = this.addAstNodeRegionWithAssignmentsTo({ ...r }), (!e || r.$document) && (p != null && p.$textRegion) && (p.$textRegion.documentURI = (c = this.currentDocument) == null ? void 0 : c.uri.toString())), n && !e && (p ?? (p = { ...r }), p.$sourceText = (f = r.$cstNode) == null ? void 0 : f.text), o) {
          p ?? (p = { ...r });
          const h = this.commentProvider.getComment(r);
          h && (p.$comment = h.replace(/\r/g, ""));
        }
        return p ?? r;
      } else
        return r;
  }
  addAstNodeRegionWithAssignmentsTo(e) {
    const r = /* @__PURE__ */ s((a) => ({
      offset: a.offset,
      end: a.end,
      length: a.length,
      range: a.range
    }), "createDocumentSegment");
    if (e.$cstNode) {
      const a = e.$textRegion = r(e.$cstNode), n = a.assignments = {};
      return Object.keys(e).filter((i) => !i.startsWith("$")).forEach((i) => {
        const o = gg(e.$cstNode, i).map(r);
        o.length !== 0 && (n[i] = o);
      }), e;
    }
  }
  linkNode(e, r, a, n, i, o) {
    for (const [l, c] of Object.entries(e))
      if (Array.isArray(c))
        for (let f = 0; f < c.length; f++) {
          const p = c[f];
          Mp(p) ? c[f] = this.reviveReference(e, l, r, p, a) : je(p) && this.linkNode(p, r, a, e, l, f);
        }
      else Mp(c) ? e[l] = this.reviveReference(e, l, r, c, a) : je(c) && this.linkNode(c, r, a, e, l);
    const u = e;
    u.$container = n, u.$containerProperty = i, u.$containerIndex = o;
  }
  reviveReference(e, r, a, n, i) {
    let o = n.$refText, u = n.$error, l;
    if (n.$ref) {
      const c = this.getRefNode(a, n.$ref, i.uriConverter);
      if (je(c))
        return o || (o = this.nameProvider.getName(c)), {
          $refText: o ?? "",
          ref: c
        };
      u = c;
    } else if (n.$refs) {
      const c = [];
      for (const f of n.$refs) {
        const p = this.getRefNode(a, f, i.uriConverter);
        je(p) && c.push({ ref: p });
      }
      if (c.length === 0)
        l = {
          $refText: o ?? "",
          items: c
        }, u ?? (u = "Could not resolve multi-reference");
      else
        return {
          $refText: o ?? "",
          items: c
        };
    }
    if (u)
      return l ?? (l = {
        $refText: o ?? "",
        ref: void 0
      }), l.error = {
        info: {
          container: e,
          property: r,
          reference: l
        },
        message: u
      }, l;
  }
  getRefNode(e, r, a) {
    try {
      const n = r.indexOf("#");
      if (n === 0) {
        const l = this.astNodeLocator.getAstNode(e, r.substring(1));
        return l || "Could not resolve path: " + r;
      }
      if (n < 0) {
        const l = a ? a(r) : mt.parse(r), c = this.langiumDocuments.getDocument(l);
        return c ? c.parseResult.value : "Could not find document for URI: " + r;
      }
      const i = a ? a(r.substring(0, n)) : mt.parse(r.substring(0, n)), o = this.langiumDocuments.getDocument(i);
      if (!o)
        return "Could not find document for URI: " + r;
      if (n === r.length - 1)
        return o.parseResult.value;
      const u = this.astNodeLocator.getAstNode(o.parseResult.value, r.substring(n + 1));
      return u || "Could not resolve URI: " + r;
    } catch (n) {
      return String(n);
    }
  }
}, s(wi, "DefaultJsonSerializer"), wi), Pi, sI = (Pi = class {
  /**
   * @deprecated Since 3.1.0. Use the new `fileExtensionMap` (or `languageIdMap`) property instead.
   */
  get map() {
    return this.fileExtensionMap;
  }
  constructor(e) {
    this.languageIdMap = /* @__PURE__ */ new Map(), this.fileExtensionMap = /* @__PURE__ */ new Map(), this.fileNameMap = /* @__PURE__ */ new Map(), this.textDocuments = e == null ? void 0 : e.workspace.TextDocuments;
  }
  register(e) {
    const r = e.LanguageMetaData;
    for (const a of r.fileExtensions)
      this.fileExtensionMap.has(a) && console.warn(`The file extension ${a} is used by multiple languages. It is now assigned to '${r.languageId}'.`), this.fileExtensionMap.set(a, e);
    if (r.fileNames)
      for (const a of r.fileNames)
        this.fileNameMap.has(a) && console.warn(`The file name ${a} is used by multiple languages. It is now assigned to '${r.languageId}'.`), this.fileNameMap.set(a, e);
    this.languageIdMap.set(r.languageId, e);
  }
  getServices(e) {
    var o, u;
    if (this.languageIdMap.size === 0)
      throw new Error("The service registry is empty. Use `register` to register the services of a language.");
    const r = (u = (o = this.textDocuments) == null ? void 0 : o.get(e)) == null ? void 0 : u.languageId;
    if (r !== void 0) {
      const l = this.languageIdMap.get(r);
      if (l)
        return l;
    }
    const a = Rt.extname(e), n = Rt.basename(e), i = this.fileNameMap.get(n) ?? this.fileExtensionMap.get(a);
    if (!i)
      throw r ? new Error(`The service registry contains no services for the extension '${a}' for language '${r}'.`) : new Error(`The service registry contains no services for the extension '${a}'.`);
    return i;
  }
  hasServices(e) {
    try {
      return this.getServices(e), !0;
    } catch {
      return !1;
    }
  }
  get all() {
    return Array.from(this.languageIdMap.values());
  }
}, s(Pi, "DefaultServiceRegistry"), Pi);
function jn(t) {
  return { code: t };
}
s(jn, "diagnosticData");
var Lp;
(function(t) {
  t.defaults = ["fast", "slow", "built-in"], t.all = t.defaults;
})(Lp || (Lp = {}));
var Ii, oI = (Ii = class {
  constructor(e) {
    this.entries = new il(), this.knownCategories = new Set(Lp.defaults), this.entriesBefore = [], this.entriesAfter = [], this.reflection = e.shared.AstReflection;
  }
  /**
   * Register a set of validation checks. Each value in the record can be either a single validation check (i.e. a function)
   * or an array of validation checks.
   *
   * @param checksRecord Set of validation checks to register.
   * @param thisObj Optional object to be used as `this` when calling the validation check functions.
   * @param category Optional category for the validation checks (defaults to `'fast'`).
   */
  register(e, r = this, a = "fast") {
    if (a === "built-in")
      throw new Error("The 'built-in' category is reserved for lexer, parser, and linker errors.");
    this.knownCategories.add(a);
    for (const [n, i] of Object.entries(e)) {
      const o = i;
      if (Array.isArray(o))
        for (const u of o) {
          const l = {
            check: this.wrapValidationException(u, r),
            category: a
          };
          this.addEntry(n, l);
        }
      else if (typeof o == "function") {
        const u = {
          check: this.wrapValidationException(o, r),
          category: a
        };
        this.addEntry(n, u);
      } else
        Ls();
    }
  }
  wrapValidationException(e, r) {
    return async (a, n, i) => {
      await this.handleException(() => e.call(r, a, n, i), "An error occurred during validation", n, a);
    };
  }
  async handleException(e, r, a, n) {
    try {
      await e();
    } catch (i) {
      if (yl(i))
        throw i;
      console.error(`${r}:`, i), i instanceof Error && i.stack && console.error(i.stack);
      const o = i instanceof Error ? i.message : String(i);
      a("error", `${r}: ${o}`, { node: n });
    }
  }
  addEntry(e, r) {
    if (e === "AstNode") {
      this.entries.add("AstNode", r);
      return;
    }
    for (const a of this.reflection.getAllSubTypes(e))
      this.entries.add(a, r);
  }
  getChecks(e, r) {
    let a = Re(this.entries.get(e)).concat(this.entries.get("AstNode"));
    return r && (a = a.filter((n) => r.includes(n.category))), a.map((n) => n.check);
  }
  /**
   * Register logic which will be executed once before validating all the nodes of an AST/Langium document.
   * This helps to prepare or initialize some information which are required or reusable for the following checks on the AstNodes.
   *
   * As an example, for validating unique fully-qualified names of nodes in the AST,
   * here the map for mapping names to nodes could be established.
   * During the usual checks on the nodes, they are put into this map with their name.
   *
   * Note that this approach makes validations stateful, which is relevant e.g. when cancelling the validation.
   * Therefore it is recommended to clear stored information
   * _before_ validating an AST to validate each AST unaffected from other ASTs
   * AND _after_ validating the AST to free memory by information which are no longer used.
   *
   * @param checkBefore a set-up function which will be called once before actually validating an AST
   * @param thisObj Optional object to be used as `this` when calling the validation check functions.
   */
  registerBeforeDocument(e, r = this) {
    this.entriesBefore.push(this.wrapPreparationException(e, "An error occurred during set-up of the validation", r));
  }
  /**
   * Register logic which will be executed once after validating all the nodes of an AST/Langium document.
   * This helps to finally evaluate information which are collected during the checks on the AstNodes.
   *
   * As an example, for validating unique fully-qualified names of nodes in the AST,
   * here the map with all the collected nodes and their names is checked
   * and validation hints are created for all nodes with the same name.
   *
   * Note that this approach makes validations stateful, which is relevant e.g. when cancelling the validation.
   * Therefore it is recommended to clear stored information
   * _before_ validating an AST to validate each AST unaffected from other ASTs
   * AND _after_ validating the AST to free memory by information which are no longer used.
   *
   * @param checkBefore a set-up function which will be called once before actually validating an AST
   * @param thisObj Optional object to be used as `this` when calling the validation check functions.
   */
  registerAfterDocument(e, r = this) {
    this.entriesAfter.push(this.wrapPreparationException(e, "An error occurred during tear-down of the validation", r));
  }
  wrapPreparationException(e, r, a) {
    return async (n, i, o, u) => {
      await this.handleException(() => e.call(a, n, i, o, u), r, i, n);
    };
  }
  get checksBefore() {
    return this.entriesBefore;
  }
  get checksAfter() {
    return this.entriesAfter;
  }
  getAllValidationCategories(e) {
    return this.knownCategories;
  }
}, s(Ii, "ValidationRegistry"), Ii), lI = Object.freeze({
  validateNode: !0,
  validateChildren: !0
}), ki, uI = (ki = class {
  constructor(e) {
    this.validationRegistry = e.validation.ValidationRegistry, this.metadata = e.LanguageMetaData, this.profiler = e.shared.profilers.LangiumProfiler, this.languageId = e.LanguageMetaData.languageId;
  }
  async validateDocument(e, r = {}, a = be.CancellationToken.None) {
    const n = e.parseResult, i = [];
    if (await He(a), (!r.categories || r.categories.includes("built-in")) && (this.processLexingErrors(n, i, r), r.stopAfterLexingErrors && i.some((o) => {
      var u;
      return ((u = o.data) == null ? void 0 : u.code) === _t.LexingError;
    }) || (this.processParsingErrors(n, i, r), r.stopAfterParsingErrors && i.some((o) => {
      var u;
      return ((u = o.data) == null ? void 0 : u.code) === _t.ParsingError;
    })) || (this.processLinkingErrors(e, i, r), r.stopAfterLinkingErrors && i.some((o) => {
      var u;
      return ((u = o.data) == null ? void 0 : u.code) === _t.LinkingError;
    }))))
      return i;
    try {
      i.push(...await this.validateAst(n.value, r, a));
    } catch (o) {
      if (yl(o))
        throw o;
      console.error("An error occurred during validation:", o);
    }
    return await He(a), i;
  }
  processLexingErrors(e, r, a) {
    var i;
    const n = [...e.lexerErrors, ...((i = e.lexerReport) == null ? void 0 : i.diagnostics) ?? []];
    for (const o of n) {
      const u = o.severity ?? "error", l = {
        severity: pu(u),
        range: {
          start: {
            line: o.line - 1,
            character: o.column - 1
          },
          end: {
            line: o.line - 1,
            character: o.column + o.length - 1
          }
        },
        message: o.message,
        data: lE(u),
        source: this.getSource()
      };
      r.push(l);
    }
  }
  processParsingErrors(e, r, a) {
    for (const n of e.parserErrors) {
      let i;
      if (Ru(n.token))
        i = rg(n.token);
      else if ("previousToken" in n) {
        const o = n.previousToken;
        if (Ru(o)) {
          const u = { line: o.endLine - 1, character: o.endColumn };
          i = { start: u, end: u };
        } else {
          const u = { line: 0, character: 0 };
          i = { start: u, end: u };
        }
      }
      if (i) {
        const o = {
          severity: pu("error"),
          range: i,
          message: n.message,
          data: jn(_t.ParsingError),
          source: this.getSource()
        };
        r.push(o);
      }
    }
  }
  processLinkingErrors(e, r, a) {
    var n;
    for (const i of e.references) {
      const o = i.error;
      if (o) {
        const u = {
          node: o.info.container,
          range: (n = i.$refNode) == null ? void 0 : n.range,
          property: o.info.property,
          index: o.info.index,
          data: {
            code: _t.LinkingError,
            containerType: o.info.container.$type,
            property: o.info.property,
            refText: o.info.reference.$refText
          }
        };
        r.push(this.toDiagnostic("error", o.message, u));
      }
    }
  }
  async validateAst(e, r, a = be.CancellationToken.None) {
    const n = [], i = /* @__PURE__ */ s((o, u, l) => {
      n.push(this.toDiagnostic(o, u, l));
    }, "acceptor");
    return await this.validateAstBefore(e, r, i, a), await this.validateAstNodes(e, r, i, a), await this.validateAstAfter(e, r, i, a), n;
  }
  async validateAstBefore(e, r, a, n = be.CancellationToken.None) {
    const i = this.validationRegistry.checksBefore;
    for (const o of i)
      await He(n), await o(e, a, r.categories ?? [], n);
  }
  async validateAstNodes(e, r, a, n = be.CancellationToken.None) {
    var i;
    if ((i = this.profiler) != null && i.isActive("validating")) {
      const o = this.profiler.createTask("validating", this.languageId);
      o.start();
      try {
        const u = Lt(e).iterator();
        for (const l of u) {
          o.startSubTask(l.$type);
          const c = this.validateSingleNodeOptions(l, r);
          if (c.validateNode)
            try {
              const f = this.validationRegistry.getChecks(l.$type, r.categories);
              for (const p of f)
                await p(l, a, n);
            } finally {
              o.stopSubTask(l.$type);
            }
          c.validateChildren || u.prune();
        }
      } finally {
        o.stop();
      }
    } else {
      const o = Lt(e).iterator();
      for (const u of o) {
        await He(n);
        const l = this.validateSingleNodeOptions(u, r);
        if (l.validateNode) {
          const c = this.validationRegistry.getChecks(u.$type, r.categories);
          for (const f of c)
            await f(u, a, n);
        }
        l.validateChildren || o.prune();
      }
    }
  }
  validateSingleNodeOptions(e, r) {
    return lI;
  }
  async validateAstAfter(e, r, a, n = be.CancellationToken.None) {
    const i = this.validationRegistry.checksAfter;
    for (const o of i)
      await He(n), await o(e, a, r.categories ?? [], n);
  }
  toDiagnostic(e, r, a) {
    return {
      message: r,
      range: oE(a),
      severity: pu(e),
      code: a.code,
      codeDescription: a.codeDescription,
      tags: a.tags,
      relatedInformation: a.relatedInformation,
      data: a.data,
      source: this.getSource()
    };
  }
  getSource() {
    return this.metadata.languageId;
  }
}, s(ki, "DefaultDocumentValidator"), ki);
function oE(t) {
  if (t.range)
    return t.range;
  let e;
  return typeof t.property == "string" ? e = vd(t.node.$cstNode, t.property, t.index) : typeof t.keyword == "string" && (e = vg(t.node.$cstNode, t.keyword, t.index)), e ?? (e = t.node.$cstNode), e ? e.range : {
    start: { line: 0, character: 0 },
    end: { line: 0, character: 0 }
  };
}
s(oE, "getDiagnosticRange");
function pu(t) {
  switch (t) {
    case "error":
      return 1;
    case "warning":
      return 2;
    case "info":
      return 3;
    case "hint":
      return 4;
    default:
      throw new Error("Invalid diagnostic severity: " + t);
  }
}
s(pu, "toDiagnosticSeverity");
function lE(t) {
  switch (t) {
    case "error":
      return jn(_t.LexingError);
    case "warning":
      return jn(_t.LexingWarning);
    case "info":
      return jn(_t.LexingInfo);
    case "hint":
      return jn(_t.LexingHint);
    default:
      throw new Error("Invalid diagnostic severity: " + t);
  }
}
s(lE, "toDiagnosticData");
var _t;
(function(t) {
  t.LexingError = "lexing-error", t.LexingWarning = "lexing-warning", t.LexingInfo = "lexing-info", t.LexingHint = "lexing-hint", t.ParsingError = "parsing-error", t.LinkingError = "linking-error";
})(_t || (_t = {}));
var Ni, cI = (Ni = class {
  constructor(e) {
    this.astNodeLocator = e.workspace.AstNodeLocator, this.nameProvider = e.references.NameProvider;
  }
  createDescription(e, r, a) {
    const n = a ?? Mt(e);
    r ?? (r = this.nameProvider.getName(e));
    const i = this.astNodeLocator.getAstNodePath(e);
    if (!r)
      throw new Error(`Node at path ${i} has no name.`);
    let o;
    const u = /* @__PURE__ */ s(() => o ?? (o = Yo(this.nameProvider.getNameNode(e) ?? e.$cstNode)), "nameSegmentGetter");
    return {
      node: e,
      name: r,
      get nameSegment() {
        return u();
      },
      selectionSegment: Yo(e.$cstNode),
      type: e.$type,
      documentUri: n.uri,
      path: i
    };
  }
}, s(Ni, "DefaultAstNodeDescriptionProvider"), Ni), Oi, fI = (Oi = class {
  constructor(e) {
    this.nodeLocator = e.workspace.AstNodeLocator;
  }
  async createDescriptions(e, r = be.CancellationToken.None) {
    const a = [], n = e.parseResult.value;
    for (const i of Lt(n))
      await He(r), qo(i).forEach((o) => {
        o.reference.error || a.push(...this.createInfoDescriptions(o));
      });
    return a;
  }
  createInfoDescriptions(e) {
    const r = e.reference;
    if (r.error || !r.$refNode)
      return [];
    let a = [];
    $t(r) && r.$nodeDescription ? a = [r.$nodeDescription] : er(r) && (a = r.items.map((l) => l.$nodeDescription).filter((l) => l !== void 0));
    const n = Mt(e.container).uri, i = this.nodeLocator.getAstNodePath(e.container), o = [], u = Yo(r.$refNode);
    for (const l of a)
      o.push({
        sourceUri: n,
        sourcePath: i,
        targetUri: l.documentUri,
        targetPath: l.path,
        segment: u,
        local: Rt.equals(l.documentUri, n)
      });
    return o;
  }
}, s(Oi, "DefaultReferenceDescriptionProvider"), Oi), Mi, pI = (Mi = class {
  constructor() {
    this.segmentSeparator = "/", this.indexSeparator = "@";
  }
  getAstNodePath(e) {
    if (e.$container) {
      const r = this.getAstNodePath(e.$container), a = this.getPathSegment(e);
      return r + this.segmentSeparator + a;
    }
    return "";
  }
  getPathSegment({ $containerProperty: e, $containerIndex: r }) {
    if (!e)
      throw new Error("Missing '$containerProperty' in AST node.");
    return r !== void 0 ? e + this.indexSeparator + r : e;
  }
  getAstNode(e, r) {
    return r.split(this.segmentSeparator).reduce((n, i) => {
      if (!n || i.length === 0)
        return n;
      const o = i.indexOf(this.indexSeparator);
      if (o > 0) {
        const u = i.substring(0, o), l = parseInt(i.substring(o + 1)), c = n[u];
        return c == null ? void 0 : c[l];
      }
      return n[i];
    }, e);
  }
}, s(Mi, "DefaultAstNodeLocator"), Mi), dI = nd(od()), Li, mI = (Li = class {
  constructor(e) {
    this._ready = new cm(), this.onConfigurationSectionUpdateEmitter = new dI.Emitter(), this.settings = {}, this.workspaceConfig = !1, this.serviceRegistry = e.ServiceRegistry;
  }
  get ready() {
    return this._ready.promise;
  }
  initialize(e) {
    var r;
    this.workspaceConfig = ((r = e.capabilities.workspace) == null ? void 0 : r.configuration) ?? !1;
  }
  async initialized(e) {
    if (this.workspaceConfig) {
      if (e.register) {
        const r = this.serviceRegistry.all;
        e.register({
          // Listen to configuration changes for all languages
          section: r.map((a) => this.toSectionName(a.LanguageMetaData.languageId))
        });
      }
      if (e.fetchConfiguration) {
        const r = this.serviceRegistry.all.map((n) => ({
          // Fetch the configuration changes for all languages
          section: this.toSectionName(n.LanguageMetaData.languageId)
        })), a = await e.fetchConfiguration(r);
        r.forEach((n, i) => {
          this.updateSectionConfiguration(n.section, a[i]);
        });
      }
    }
    this._ready.resolve();
  }
  /**
   *  Updates the cached configurations using the `change` notification parameters.
   *
   * @param change The parameters of a change configuration notification.
   * `settings` property of the change object could be expressed as `Record<string, Record<string, any>>`
   */
  updateConfiguration(e) {
    typeof e.settings != "object" || e.settings === null || Object.entries(e.settings).forEach(([r, a]) => {
      this.updateSectionConfiguration(r, a), this.onConfigurationSectionUpdateEmitter.fire({ section: r, configuration: a });
    });
  }
  updateSectionConfiguration(e, r) {
    this.settings[e] = r;
  }
  /**
  * Returns a configuration value stored for the given language.
  *
  * @param language The language id
  * @param configuration Configuration name
  */
  async getConfiguration(e, r) {
    await this.ready;
    const a = this.toSectionName(e);
    if (this.settings[a])
      return this.settings[a][r];
  }
  toSectionName(e) {
    return `${e}`;
  }
  get onConfigurationSectionUpdate() {
    return this.onConfigurationSectionUpdateEmitter.event;
  }
}, s(Li, "DefaultConfigurationProvider"), Li), bl = nd(od()), Ko;
(function(t) {
  function e(r) {
    return {
      dispose: /* @__PURE__ */ s(async () => await r(), "dispose")
    };
  }
  s(e, "create"), t.create = e;
})(Ko || (Ko = {}));
var Di, hI = (Di = class {
  constructor(e) {
    this.updateBuildOptions = {
      // Default: run only the built-in validation checks and those in the _fast_ category (includes those without category)
      validation: {
        categories: ["built-in", "fast"]
      }
    }, this.updateListeners = [], this.buildPhaseListeners = new il(), this.documentPhaseListeners = new il(), this.buildState = /* @__PURE__ */ new Map(), this.documentBuildWaiters = /* @__PURE__ */ new Map(), this.currentState = ne.Changed, this.langiumDocuments = e.workspace.LangiumDocuments, this.langiumDocumentFactory = e.workspace.LangiumDocumentFactory, this.textDocuments = e.workspace.TextDocuments, this.indexManager = e.workspace.IndexManager, this.fileSystemProvider = e.workspace.FileSystemProvider, this.workspaceManager = () => e.workspace.WorkspaceManager, this.serviceRegistry = e.ServiceRegistry;
  }
  async build(e, r = {}, a = be.CancellationToken.None) {
    var n;
    for (const i of e) {
      const o = i.uri.toString();
      if (i.state === ne.Validated) {
        if (typeof r.validation == "boolean" && r.validation)
          this.resetToState(i, ne.IndexedReferences);
        else if (typeof r.validation == "object") {
          const u = this.findMissingValidationCategories(i, r);
          u.length > 0 && (this.buildState.set(o, {
            completed: !1,
            options: {
              validation: {
                categories: u
              }
            },
            result: (n = this.buildState.get(o)) == null ? void 0 : n.result
          }), i.state = ne.IndexedReferences);
        }
      } else
        this.buildState.delete(o);
    }
    this.currentState = ne.Changed, await this.emitUpdate(e.map((i) => i.uri), []), await this.buildDocuments(e, r, a);
  }
  async update(e, r, a = be.CancellationToken.None) {
    this.currentState = ne.Changed;
    const n = [];
    for (const l of r) {
      const c = this.langiumDocuments.deleteDocuments(l);
      for (const f of c)
        n.push(f.uri), this.cleanUpDeleted(f);
    }
    const i = (await Promise.all(e.map((l) => this.findChangedUris(l)))).flat();
    for (const l of i) {
      let c = this.langiumDocuments.getDocument(l);
      c === void 0 && (c = this.langiumDocumentFactory.fromModel({ $type: "INVALID" }, l), c.state = ne.Changed, this.langiumDocuments.addDocument(c)), this.resetToState(c, ne.Changed);
    }
    const o = Re(i).concat(n).map((l) => l.toString()).toSet();
    this.langiumDocuments.all.filter((l) => !o.has(l.uri.toString()) && this.shouldRelink(l, o)).forEach((l) => this.resetToState(l, ne.ComputedScopes)), await this.emitUpdate(i, n), await He(a);
    const u = this.sortDocuments(this.langiumDocuments.all.filter((l) => {
      var c;
      return (
        // This includes those that were reported as changed and those that we selected for relinking
        l.state < ne.Validated || !((c = this.buildState.get(l.uri.toString())) != null && c.completed) || this.resultsAreIncomplete(l, this.updateBuildOptions)
      );
    }).toArray());
    await this.buildDocuments(u, this.updateBuildOptions, a);
  }
  resultsAreIncomplete(e, r) {
    return this.findMissingValidationCategories(e, r).length >= 1;
  }
  findMissingValidationCategories(e, r) {
    var u, l;
    const a = this.buildState.get(e.uri.toString()), n = this.serviceRegistry.getServices(e.uri).validation.ValidationRegistry.getAllValidationCategories(e), i = (u = a == null ? void 0 : a.result) != null && u.validationChecks ? new Set((l = a == null ? void 0 : a.result) == null ? void 0 : l.validationChecks) : a != null && a.completed ? n : /* @__PURE__ */ new Set(), o = r === void 0 || r.validation === !0 ? n : typeof r.validation == "object" ? r.validation.categories ?? n : [];
    return Re(o).filter((c) => !i.has(c)).toArray();
  }
  async findChangedUris(e) {
    var a;
    if (this.langiumDocuments.getDocument(e) ?? ((a = this.textDocuments) == null ? void 0 : a.get(e)))
      return [e];
    try {
      const n = await this.fileSystemProvider.stat(e);
      if (n.isDirectory)
        return await this.workspaceManager().searchFolder(e);
      if (this.workspaceManager().shouldIncludeEntry(n))
        return [e];
    } catch {
    }
    return [];
  }
  async emitUpdate(e, r) {
    await Promise.all(this.updateListeners.map((a) => a(e, r)));
  }
  /**
   * Sort the given documents by priority. By default, documents with an open text document are prioritized.
   * This is useful to ensure that visible documents show their diagnostics before all other documents.
   *
   * This improves the responsiveness in large workspaces as users usually don't care about diagnostics
   * in files that are currently not opened in the editor.
   */
  sortDocuments(e) {
    let r = 0, a = e.length - 1;
    for (; r < a; ) {
      for (; r < e.length && this.hasTextDocument(e[r]); )
        r++;
      for (; a >= 0 && !this.hasTextDocument(e[a]); )
        a--;
      r < a && ([e[r], e[a]] = [e[a], e[r]]);
    }
    return e;
  }
  hasTextDocument(e) {
    var r;
    return !!((r = this.textDocuments) != null && r.get(e.uri));
  }
  /**
   * Check whether the given document should be relinked after changes were found in the given URIs.
   */
  shouldRelink(e, r) {
    return e.references.some((a) => a.error !== void 0) ? !0 : this.indexManager.isAffected(e, r);
  }
  onUpdate(e) {
    return this.updateListeners.push(e), Ko.create(() => {
      const r = this.updateListeners.indexOf(e);
      r >= 0 && this.updateListeners.splice(r, 1);
    });
  }
  resetToState(e, r) {
    switch (r) {
      case ne.Changed:
      case ne.Parsed:
        this.indexManager.removeContent(e.uri);
      // Fall through
      case ne.IndexedContent:
        e.localSymbols = void 0;
      // Fall through
      case ne.ComputedScopes:
        this.serviceRegistry.getServices(e.uri).references.Linker.unlink(e);
      case ne.Linked:
        this.indexManager.removeReferences(e.uri);
      // Fall through
      case ne.IndexedReferences:
        e.diagnostics = void 0, this.buildState.delete(e.uri.toString());
      // Fall through
      case ne.Validated:
    }
    e.state > r && (e.state = r);
  }
  cleanUpDeleted(e) {
    this.buildState.delete(e.uri.toString()), this.indexManager.remove(e.uri), e.state = ne.Changed;
  }
  /**
   * Build the given documents by stepping through all build phases. If a document's state indicates
   * that a certain build phase is already done, the phase is skipped for that document.
   *
   * @param documents The documents to build.
   * @param options the {@link BuildOptions} to use.
   * @param cancelToken A cancellation token that can be used to cancel the build.
   * @returns A promise that resolves when the build is done.
   */
  async buildDocuments(e, r, a) {
    this.prepareBuild(e, r), await this.runCancelable(e, ne.Parsed, a, (o) => this.langiumDocumentFactory.update(o, a)), await this.runCancelable(e, ne.IndexedContent, a, (o) => this.indexManager.updateContent(o, a)), await this.runCancelable(e, ne.ComputedScopes, a, async (o) => {
      const u = this.serviceRegistry.getServices(o.uri).references.ScopeComputation;
      o.localSymbols = await u.collectLocalSymbols(o, a);
    });
    const n = e.filter((o) => this.shouldLink(o));
    await this.runCancelable(n, ne.Linked, a, (o) => this.serviceRegistry.getServices(o.uri).references.Linker.link(o, a)), await this.runCancelable(n, ne.IndexedReferences, a, (o) => this.indexManager.updateReferences(o, a));
    const i = e.filter((o) => this.shouldValidate(o) ? !0 : (this.markAsCompleted(o), !1));
    await this.runCancelable(i, ne.Validated, a, async (o) => {
      await this.validate(o, a), this.markAsCompleted(o);
    });
  }
  markAsCompleted(e) {
    const r = this.buildState.get(e.uri.toString());
    r && (r.completed = !0);
  }
  /**
   * Runs prior to beginning the build process to update the {@link DocumentBuildState} for each document
   *
   * @param documents collection of documents to be built
   * @param options the {@link BuildOptions} to use
   */
  prepareBuild(e, r) {
    for (const a of e) {
      const n = a.uri.toString(), i = this.buildState.get(n);
      (!i || i.completed) && this.buildState.set(n, {
        completed: !1,
        options: r,
        result: i == null ? void 0 : i.result
      });
    }
  }
  /**
   * Runs a cancelable operation on a set of documents to bring them to a specified {@link DocumentState}.
   *
   * @param documents The array of documents to process.
   * @param targetState The target {@link DocumentState} to bring the documents to.
   * @param cancelToken A token that can be used to cancel the operation.
   * @param callback A function to be called for each document.
   * @returns A promise that resolves when all documents have been processed or the operation is canceled.
   * @throws Will throw `OperationCancelled` if the operation is canceled via a `CancellationToken`.
   */
  async runCancelable(e, r, a, n) {
    for (const o of e)
      o.state < r && (await He(a), await n(o), o.state = r, await this.notifyDocumentPhase(o, r, a));
    const i = e.filter((o) => o.state === r);
    await this.notifyBuildPhase(i, r, a), this.currentState = r;
  }
  onBuildPhase(e, r) {
    return this.buildPhaseListeners.add(e, r), Ko.create(() => {
      this.buildPhaseListeners.delete(e, r);
    });
  }
  onDocumentPhase(e, r) {
    return this.documentPhaseListeners.add(e, r), Ko.create(() => {
      this.documentPhaseListeners.delete(e, r);
    });
  }
  waitUntil(e, r, a) {
    let n;
    return r && "path" in r ? n = r : a = r, a ?? (a = be.CancellationToken.None), n ? this.awaitDocumentState(e, n, a) : this.awaitBuilderState(e, a);
  }
  awaitDocumentState(e, r, a) {
    const n = this.langiumDocuments.getDocument(r);
    if (n) {
      if (n.state >= e)
        return Promise.resolve(r);
      if (a.isCancellationRequested)
        return Promise.reject(Fn);
      if (this.currentState >= e && e > n.state)
        return Promise.reject(new bl.ResponseError(bl.LSPErrorCodes.RequestFailed, `Document state of ${r.toString()} is ${ne[n.state]}, requiring ${ne[e]}, but workspace state is already ${ne[this.currentState]}. Returning undefined.`));
    } else return Promise.reject(new bl.ResponseError(bl.LSPErrorCodes.ServerCancelled, `No document found for URI: ${r.toString()}`));
    return new Promise((i, o) => {
      const u = this.onDocumentPhase(e, (c) => {
        Rt.equals(c.uri, r) && (u.dispose(), l.dispose(), i(c.uri));
      }), l = a.onCancellationRequested(() => {
        u.dispose(), l.dispose(), o(Fn);
      });
    });
  }
  awaitBuilderState(e, r) {
    return this.currentState >= e ? Promise.resolve() : r.isCancellationRequested ? Promise.reject(Fn) : new Promise((a, n) => {
      const i = this.onBuildPhase(e, () => {
        i.dispose(), o.dispose(), a();
      }), o = r.onCancellationRequested(() => {
        i.dispose(), o.dispose(), n(Fn);
      });
    });
  }
  async notifyDocumentPhase(e, r, a) {
    const i = this.documentPhaseListeners.get(r).slice();
    for (const o of i)
      try {
        await He(a), await o(e, a);
      } catch (u) {
        if (!yl(u))
          throw u;
      }
  }
  async notifyBuildPhase(e, r, a) {
    if (e.length === 0)
      return;
    const i = this.buildPhaseListeners.get(r).slice();
    for (const o of i)
      await He(a), await o(e, a);
  }
  /**
   * Determine whether the given document should be linked during a build. The default
   * implementation checks the `eagerLinking` property of the build options. If it's set to `true`
   * or `undefined`, the document is included in the linking phase. This also affects the
   * references indexing phase, which depends on eager linking.
   */
  shouldLink(e) {
    return this.getBuildOptions(e).eagerLinking ?? !0;
  }
  /**
   * Determine whether the given document should be validated during a build. The default
   * implementation checks the `validation` property of the build options. If it's set to `true`
   * or a `ValidationOptions` object, the document is included in the validation phase.
   */
  shouldValidate(e) {
    return !!this.getBuildOptions(e).validation;
  }
  /**
   * Run validation checks on the given document and store the resulting diagnostics in the document.
   * If the document already contains diagnostics, the new ones are added to the list.
   */
  async validate(e, r) {
    const a = this.serviceRegistry.getServices(e.uri).validation.DocumentValidator, n = this.getBuildOptions(e), i = typeof n.validation == "object" ? { ...n.validation } : {};
    i.categories = this.findMissingValidationCategories(e, n);
    const o = await a.validateDocument(e, i, r);
    e.diagnostics ? e.diagnostics.push(...o) : e.diagnostics = o;
    const u = this.buildState.get(e.uri.toString());
    u && (u.result ?? (u.result = {}), u.result.validationChecks ? u.result.validationChecks = Re(u.result.validationChecks).concat(i.categories).distinct().toArray() : u.result.validationChecks = [...i.categories]);
  }
  getBuildOptions(e) {
    var r;
    return ((r = this.buildState.get(e.uri.toString())) == null ? void 0 : r.options) ?? {};
  }
}, s(Di, "DefaultDocumentBuilder"), Di), xi, yI = (xi = class {
  constructor(e) {
    this.symbolIndex = /* @__PURE__ */ new Map(), this.symbolByTypeIndex = new rI(), this.referenceIndex = /* @__PURE__ */ new Map(), this.documents = e.workspace.LangiumDocuments, this.serviceRegistry = e.ServiceRegistry, this.astReflection = e.AstReflection;
  }
  findAllReferences(e, r) {
    const a = Mt(e).uri, n = [];
    return this.referenceIndex.forEach((i) => {
      i.forEach((o) => {
        Rt.equals(o.targetUri, a) && o.targetPath === r && n.push(o);
      });
    }), Re(n);
  }
  allElements(e, r) {
    let a = Re(this.symbolIndex.keys());
    return r && (a = a.filter((n) => !r || r.has(n))), a.map((n) => this.getFileDescriptions(n, e)).flat();
  }
  getFileDescriptions(e, r) {
    return r ? this.symbolByTypeIndex.get(e, r, () => (this.symbolIndex.get(e) ?? []).filter((i) => this.astReflection.isSubtype(i.type, r))) : this.symbolIndex.get(e) ?? [];
  }
  remove(e) {
    this.removeContent(e), this.removeReferences(e);
  }
  removeContent(e) {
    const r = e.toString();
    this.symbolIndex.delete(r), this.symbolByTypeIndex.clear(r);
  }
  removeReferences(e) {
    const r = e.toString();
    this.referenceIndex.delete(r);
  }
  async updateContent(e, r = be.CancellationToken.None) {
    const n = await this.serviceRegistry.getServices(e.uri).references.ScopeComputation.collectExportedSymbols(e, r), i = e.uri.toString();
    this.symbolIndex.set(i, n), this.symbolByTypeIndex.clear(i);
  }
  async updateReferences(e, r = be.CancellationToken.None) {
    const n = await this.serviceRegistry.getServices(e.uri).workspace.ReferenceDescriptionProvider.createDescriptions(e, r);
    this.referenceIndex.set(e.uri.toString(), n);
  }
  isAffected(e, r) {
    const a = this.referenceIndex.get(e.uri.toString());
    return a ? a.some((n) => !n.local && r.has(n.targetUri.toString())) : !1;
  }
}, s(xi, "DefaultIndexManager"), xi), Gi, gI = (Gi = class {
  constructor(e) {
    this.initialBuildOptions = {}, this._ready = new cm(), this.serviceRegistry = e.ServiceRegistry, this.langiumDocuments = e.workspace.LangiumDocuments, this.documentBuilder = e.workspace.DocumentBuilder, this.fileSystemProvider = e.workspace.FileSystemProvider, this.mutex = e.workspace.WorkspaceLock;
  }
  get ready() {
    return this._ready.promise;
  }
  get workspaceFolders() {
    return this.folders;
  }
  initialize(e) {
    this.folders = e.workspaceFolders ?? void 0;
  }
  initialized(e) {
    return this.mutex.write((r) => this.initializeWorkspace(this.folders ?? [], r));
  }
  async initializeWorkspace(e, r = be.CancellationToken.None) {
    const a = await this.performStartup(e);
    await He(r), await this.documentBuilder.build(a, this.initialBuildOptions, r);
  }
  /**
   * Performs the uninterruptable startup sequence of the workspace manager.
   * This methods loads all documents in the workspace and other documents and returns them.
   */
  async performStartup(e) {
    const r = [], a = /* @__PURE__ */ s((o) => {
      r.push(o), this.langiumDocuments.hasDocument(o.uri) || this.langiumDocuments.addDocument(o);
    }, "collector");
    await this.loadAdditionalDocuments(e, a);
    const n = [];
    await Promise.all(e.map((o) => this.getRootFolder(o)).map(async (o) => this.traverseFolder(o, n)));
    const i = Re(n).distinct((o) => o.toString()).filter((o) => !this.langiumDocuments.hasDocument(o));
    return await this.loadWorkspaceDocuments(i, a), this._ready.resolve(), r;
  }
  async loadWorkspaceDocuments(e, r) {
    await Promise.all(e.map(async (a) => {
      const n = await this.langiumDocuments.getOrCreateDocument(a);
      r(n);
    }));
  }
  /**
   * Load all additional documents that shall be visible in the context of the given workspace
   * folders and add them to the collector. This can be used to include built-in libraries of
   * your language, which can be either loaded from provided files or constructed in memory.
   */
  loadAdditionalDocuments(e, r) {
    return Promise.resolve();
  }
  /**
   * Determine the root folder of the source documents in the given workspace folder.
   * The default implementation returns the URI of the workspace folder, but you can override
   * this to return a subfolder like `src` instead.
   */
  getRootFolder(e) {
    return mt.parse(e.uri);
  }
  /**
   * Traverse the file system folder identified by the given URI and its subfolders. All
   * contained files that match the file extensions are added to the `uris` array.
   */
  async traverseFolder(e, r) {
    try {
      const a = await this.fileSystemProvider.readDirectory(e);
      await Promise.all(a.map(async (n) => {
        this.shouldIncludeEntry(n) && (n.isDirectory ? await this.traverseFolder(n.uri, r) : n.isFile && r.push(n.uri));
      }));
    } catch (a) {
      console.error("Failure to read directory content of " + e.toString(!0), a);
    }
  }
  async searchFolder(e) {
    const r = [];
    return await this.traverseFolder(e, r), r;
  }
  /**
   * Determine whether the given folder entry shall be included while indexing the workspace.
   */
  shouldIncludeEntry(e) {
    const r = Rt.basename(e.uri);
    return r.startsWith(".") ? !1 : e.isDirectory ? r !== "node_modules" && r !== "out" : e.isFile ? this.serviceRegistry.hasServices(e.uri) : !1;
  }
}, s(Gi, "DefaultWorkspaceManager"), Gi), Fi, vI = (Fi = class {
  buildUnexpectedCharactersMessage(e, r, a, n, i) {
    return pp.buildUnexpectedCharactersMessage(e, r, a, n, i);
  }
  buildUnableToPopLexerModeMessage(e) {
    return pp.buildUnableToPopLexerModeMessage(e);
  }
}, s(Fi, "DefaultLexerErrorMessageProvider"), Fi), TI = { mode: "full" }, ji, $I = (ji = class {
  constructor(e) {
    this.errorMessageProvider = e.parser.LexerErrorMessageProvider, this.tokenBuilder = e.parser.TokenBuilder;
    const r = this.tokenBuilder.buildTokens(e.Grammar, {
      caseInsensitive: e.LanguageMetaData.caseInsensitive
    });
    this.tokenTypes = this.toTokenTypeDictionary(r);
    const a = Dp(r) ? Object.values(r) : r, n = e.LanguageMetaData.mode === "production";
    this.chevrotainLexer = new ot(a, {
      positionTracking: "full",
      skipValidations: n,
      errorMessageProvider: this.errorMessageProvider
    });
  }
  get definition() {
    return this.tokenTypes;
  }
  tokenize(e, r = TI) {
    var n, i;
    const a = this.chevrotainLexer.tokenize(e);
    return {
      tokens: a.tokens,
      errors: a.errors,
      hidden: a.groups.hidden ?? [],
      report: (i = (n = this.tokenBuilder).flushLexingReport) == null ? void 0 : i.call(n, e)
    };
  }
  toTokenTypeDictionary(e) {
    if (Dp(e))
      return e;
    const r = dm(e) ? Object.values(e.modes).flat() : e, a = {};
    return r.forEach((n) => a[n.name] = n), a;
  }
}, s(ji, "DefaultLexer"), ji);
function uE(t) {
  return Array.isArray(t) && (t.length === 0 || "name" in t[0]);
}
s(uE, "isTokenTypeArray");
function dm(t) {
  return t && "modes" in t && "defaultMode" in t;
}
s(dm, "isIMultiModeLexerDefinition");
function Dp(t) {
  return !uE(t) && !dm(t);
}
s(Dp, "isTokenTypeDictionary");
Gu();
function cE(t, e, r) {
  let a, n;
  typeof t == "string" ? (n = e, a = r) : (n = t.range.start, a = e), n || (n = me.create(0, 0));
  const i = mm(t), o = mc(a), u = pE({
    lines: i,
    position: n,
    options: o
  });
  return hE({
    index: 0,
    tokens: u,
    position: n
  });
}
s(cE, "parseJSDoc");
function fE(t, e) {
  const r = mc(e), a = mm(t);
  if (a.length === 0)
    return !1;
  const n = a[0], i = a[a.length - 1], o = r.start, u = r.end;
  return !!(o != null && o.exec(n)) && !!(u != null && u.exec(i));
}
s(fE, "isJSDoc");
function mm(t) {
  let e = "";
  return typeof t == "string" ? e = t : e = t.text, e.split(VC);
}
s(mm, "getLines");
var yh = /\s*(@([\p{L}][\p{L}\p{N}]*)?)/uy, RI = /\{(@[\p{L}][\p{L}\p{N}]*)(\s*)([^\r\n}]+)?\}/gu;
function pE(t) {
  var n, i, o;
  const e = [];
  let r = t.position.line, a = t.position.character;
  for (let u = 0; u < t.lines.length; u++) {
    const l = u === 0, c = u === t.lines.length - 1;
    let f = t.lines[u], p = 0;
    if (l && t.options.start) {
      const y = (n = t.options.start) == null ? void 0 : n.exec(f);
      y && (p = y.index + y[0].length);
    } else {
      const y = (i = t.options.line) == null ? void 0 : i.exec(f);
      y && (p = y.index + y[0].length);
    }
    if (c) {
      const y = (o = t.options.end) == null ? void 0 : o.exec(f);
      y && (f = f.substring(0, y.index));
    }
    if (f = f.substring(0, mE(f)), Lu(f, p) >= f.length) {
      if (e.length > 0) {
        const y = me.create(r, a);
        e.push({
          type: "break",
          content: "",
          range: ie.create(y, y)
        });
      }
    } else {
      yh.lastIndex = p;
      const y = yh.exec(f);
      if (y) {
        const A = y[0], v = y[1], R = me.create(r, a + p), m = me.create(r, a + p + A.length);
        e.push({
          type: "tag",
          content: v,
          range: ie.create(R, m)
        }), p += A.length, p = Lu(f, p);
      }
      if (p < f.length) {
        const A = f.substring(p), v = Array.from(A.matchAll(RI));
        e.push(...dE(v, A, r, a + p));
      }
    }
    r++, a = 0;
  }
  return e.length > 0 && e[e.length - 1].type === "break" ? e.slice(0, -1) : e;
}
s(pE, "tokenize");
function dE(t, e, r, a) {
  const n = [];
  if (t.length === 0) {
    const i = me.create(r, a), o = me.create(r, a + e.length);
    n.push({
      type: "text",
      content: e,
      range: ie.create(i, o)
    });
  } else {
    let i = 0;
    for (const u of t) {
      const l = u.index, c = e.substring(i, l);
      c.length > 0 && n.push({
        type: "text",
        content: e.substring(i, l),
        range: ie.create(me.create(r, i + a), me.create(r, l + a))
      });
      let f = c.length + 1;
      const p = u[1];
      if (n.push({
        type: "inline-tag",
        content: p,
        range: ie.create(me.create(r, i + f + a), me.create(r, i + f + p.length + a))
      }), f += p.length, u.length === 4) {
        f += u[2].length;
        const h = u[3];
        n.push({
          type: "text",
          content: h,
          range: ie.create(me.create(r, i + f + a), me.create(r, i + f + h.length + a))
        });
      } else
        n.push({
          type: "text",
          content: "",
          range: ie.create(me.create(r, i + f + a), me.create(r, i + f + a))
        });
      i = l + u[0].length;
    }
    const o = e.substring(i);
    o.length > 0 && n.push({
      type: "text",
      content: o,
      range: ie.create(me.create(r, i + a), me.create(r, i + a + o.length))
    });
  }
  return n;
}
s(dE, "buildInlineTokens");
var AI = /\S/, EI = /\s*$/;
function Lu(t, e) {
  const r = t.substring(e).match(AI);
  return r ? e + r.index : t.length;
}
s(Lu, "skipWhitespace");
function mE(t) {
  const e = t.match(EI);
  if (e && typeof e.index == "number")
    return e.index;
}
s(mE, "lastCharacter");
function hE(t) {
  var i, o;
  const e = me.create(t.position.line, t.position.character);
  if (t.tokens.length === 0)
    return new gh([], ie.create(e, e));
  const r = [];
  for (; t.index < t.tokens.length; ) {
    const u = yE(t, r[r.length - 1]);
    u && r.push(u);
  }
  const a = ((i = r[0]) == null ? void 0 : i.range.start) ?? e, n = ((o = r[r.length - 1]) == null ? void 0 : o.range.end) ?? e;
  return new gh(r, ie.create(a, n));
}
s(hE, "parseJSDocComment");
function yE(t, e) {
  const r = t.tokens[t.index];
  if (r.type === "tag")
    return ym(t, !1);
  if (r.type === "text" || r.type === "inline-tag")
    return hm(t);
  gE(r, e), t.index++;
}
s(yE, "parseJSDocElement");
function gE(t, e) {
  if (e) {
    const r = new RE("", t.range);
    "inlines" in e ? e.inlines.push(r) : e.content.inlines.push(r);
  }
}
s(gE, "appendEmptyLine");
function hm(t) {
  let e = t.tokens[t.index];
  const r = e;
  let a = e;
  const n = [];
  for (; e && e.type !== "break" && e.type !== "tag"; )
    n.push(vE(t)), a = e, e = t.tokens[t.index];
  return new xp(n, ie.create(r.range.start, a.range.end));
}
s(hm, "parseJSDocText");
function vE(t) {
  return t.tokens[t.index].type === "inline-tag" ? ym(t, !0) : gm(t);
}
s(vE, "parseJSDocInline");
function ym(t, e) {
  const r = t.tokens[t.index++], a = r.content.substring(1), n = t.tokens[t.index];
  if ((n == null ? void 0 : n.type) === "text")
    if (e) {
      const i = gm(t);
      return new Cc(a, new xp([i], i.range), e, ie.create(r.range.start, i.range.end));
    } else {
      const i = hm(t);
      return new Cc(a, i, e, ie.create(r.range.start, i.range.end));
    }
  else {
    const i = r.range;
    return new Cc(a, new xp([], i), e, i);
  }
}
s(ym, "parseJSDocTag");
function gm(t) {
  const e = t.tokens[t.index++];
  return new RE(e.content, e.range);
}
s(gm, "parseJSDocLine");
function mc(t) {
  if (!t)
    return mc({
      start: "/**",
      end: "*/",
      line: "*"
    });
  const { start: e, end: r, line: a } = t;
  return {
    start: du(e, !0),
    end: du(r, !1),
    line: du(a, !0)
  };
}
s(mc, "normalizeOptions");
function du(t, e) {
  if (typeof t == "string" || typeof t == "object") {
    const r = typeof t == "string" ? dl(t) : t.source;
    return e ? new RegExp(`^\\s*${r}`) : new RegExp(`\\s*${r}\\s*$`);
  } else
    return t;
}
s(du, "normalizeOption");
var zi, gh = (zi = class {
  constructor(e, r) {
    this.elements = e, this.range = r;
  }
  getTag(e) {
    return this.getAllTags().find((r) => r.name === e);
  }
  getTags(e) {
    return this.getAllTags().filter((r) => r.name === e);
  }
  getAllTags() {
    return this.elements.filter((e) => "name" in e);
  }
  toString() {
    let e = "";
    for (const r of this.elements)
      if (e.length === 0)
        e = r.toString();
      else {
        const a = r.toString();
        e += Gp(e) + a;
      }
    return e.trim();
  }
  toMarkdown(e) {
    let r = "";
    for (const a of this.elements)
      if (r.length === 0)
        r = a.toMarkdown(e);
      else {
        const n = a.toMarkdown(e);
        r += Gp(r) + n;
      }
    return r.trim();
  }
}, s(zi, "JSDocCommentImpl"), zi), Ui, Cc = (Ui = class {
  constructor(e, r, a, n) {
    this.name = e, this.content = r, this.inline = a, this.range = n;
  }
  toString() {
    let e = `@${this.name}`;
    const r = this.content.toString();
    return this.content.inlines.length === 1 ? e = `${e} ${r}` : this.content.inlines.length > 1 && (e = `${e}
${r}`), this.inline ? `{${e}}` : e;
  }
  toMarkdown(e) {
    var r;
    return ((r = e == null ? void 0 : e.renderTag) == null ? void 0 : r.call(e, this)) ?? this.toMarkdownDefault(e);
  }
  toMarkdownDefault(e) {
    const r = this.content.toMarkdown(e);
    if (this.inline) {
      const i = TE(this.name, r, e ?? {});
      if (typeof i == "string")
        return i;
    }
    let a = "";
    (e == null ? void 0 : e.tag) === "italic" || (e == null ? void 0 : e.tag) === void 0 ? a = "*" : (e == null ? void 0 : e.tag) === "bold" ? a = "**" : (e == null ? void 0 : e.tag) === "bold-italic" && (a = "***");
    let n = `${a}@${this.name}${a}`;
    return this.content.inlines.length === 1 ? n = `${n} — ${r}` : this.content.inlines.length > 1 && (n = `${n}
${r}`), this.inline ? `{${n}}` : n;
  }
}, s(Ui, "JSDocTagImpl"), Ui);
function TE(t, e, r) {
  var a;
  if (t === "linkplain" || t === "linkcode" || t === "link") {
    const n = e.indexOf(" ");
    let i = e;
    if (n > 0) {
      const u = Lu(e, n);
      i = e.substring(u), e = e.substring(0, n);
    }
    return (t === "linkcode" || t === "link" && r.link === "code") && (i = `\`${i}\``), ((a = r.renderLink) == null ? void 0 : a.call(r, e, i)) ?? $E(e, i);
  }
}
s(TE, "renderInlineTag");
function $E(t, e) {
  try {
    return mt.parse(t, !0), `[${e}](${t})`;
  } catch {
    return t;
  }
}
s($E, "renderLinkDefault");
var Bi, xp = (Bi = class {
  constructor(e, r) {
    this.inlines = e, this.range = r;
  }
  toString() {
    let e = "";
    for (let r = 0; r < this.inlines.length; r++) {
      const a = this.inlines[r], n = this.inlines[r + 1];
      e += a.toString(), n && n.range.start.line > a.range.start.line && (e += `
`);
    }
    return e;
  }
  toMarkdown(e) {
    let r = "";
    for (let a = 0; a < this.inlines.length; a++) {
      const n = this.inlines[a], i = this.inlines[a + 1];
      r += n.toMarkdown(e), i && i.range.start.line > n.range.start.line && (r += `
`);
    }
    return r;
  }
}, s(Bi, "JSDocTextImpl"), Bi), Vi, RE = (Vi = class {
  constructor(e, r) {
    this.text = e, this.range = r;
  }
  toString() {
    return this.text;
  }
  toMarkdown() {
    return this.text;
  }
}, s(Vi, "JSDocLineImpl"), Vi);
function Gp(t) {
  return t.endsWith(`
`) ? `
` : `

`;
}
s(Gp, "fillNewlines");
var Ki, CI = (Ki = class {
  constructor(e) {
    this.indexManager = e.shared.workspace.IndexManager, this.commentProvider = e.documentation.CommentProvider;
  }
  getDocumentation(e) {
    const r = this.commentProvider.getComment(e);
    if (r && fE(r))
      return cE(r).toMarkdown({
        renderLink: /* @__PURE__ */ s((n, i) => this.documentationLinkRenderer(e, n, i), "renderLink"),
        renderTag: /* @__PURE__ */ s((n) => this.documentationTagRenderer(e, n), "renderTag")
      });
  }
  documentationLinkRenderer(e, r, a) {
    const n = this.findNameInLocalSymbols(e, r) ?? this.findNameInGlobalScope(e, r);
    if (n && n.nameSegment) {
      const i = n.nameSegment.range.start.line + 1, o = n.nameSegment.range.start.character + 1, u = n.documentUri.with({ fragment: `L${i},${o}` });
      return `[${a}](${u.toString()})`;
    } else
      return;
  }
  documentationTagRenderer(e, r) {
  }
  findNameInLocalSymbols(e, r) {
    const n = Mt(e).localSymbols;
    if (!n)
      return;
    let i = e;
    do {
      const u = n.getStream(i).find((l) => l.name === r);
      if (u)
        return u;
      i = i.$container;
    } while (i);
  }
  findNameInGlobalScope(e, r) {
    return this.indexManager.allElements().find((n) => n.name === r);
  }
}, s(Ki, "JSDocDocumentationProvider"), Ki), Wi, bI = (Wi = class {
  constructor(e) {
    this.grammarConfig = () => e.parser.GrammarConfig;
  }
  getComment(e) {
    var r;
    return sE(e) ? e.$comment : (r = ig(e.$cstNode, this.grammarConfig().multilineCommentRules)) == null ? void 0 : r.text;
  }
}, s(Wi, "DefaultCommentProvider"), Wi), qi, _I = (qi = class {
  constructor(e) {
    this.syncParser = e.parser.LangiumParser;
  }
  parse(e, r) {
    return Promise.resolve(this.syncParser.parse(e));
  }
}, s(qi, "DefaultAsyncParser"), qi), Du;
(function(t) {
  t[t.Normal = 0] = "Normal", t[t.Immediate = 1] = "Immediate";
})(Du || (Du = {}));
var Hi, SI = (Hi = class {
  constructor() {
    this.previousTokenSource = new be.CancellationTokenSource(), this.writeQueue = [], this.readQueue = [], this.immediateReads = [], this.done = !0;
  }
  write(e) {
    this.cancelWrite();
    const r = tE();
    return this.previousTokenSource = r, this.enqueue(this.writeQueue, e, r.token);
  }
  read(e, r = Du.Normal) {
    if (r === Du.Immediate) {
      const a = Promise.resolve().then(() => e());
      this.immediateReads.push(a);
      const n = /* @__PURE__ */ s(() => {
        this.immediateReads.splice(this.immediateReads.indexOf(a), 1);
      }, "remove");
      return a.then(n, n), a;
    }
    return this.enqueue(this.readQueue, e);
  }
  enqueue(e, r, a = be.CancellationToken.None) {
    const n = new cm(), i = {
      action: r,
      deferred: n,
      cancellationToken: a
    };
    return e.push(i), this.performNextOperation(), n.promise;
  }
  async performNextOperation() {
    if (!this.done)
      return;
    const e = [];
    if (this.writeQueue.length > 0)
      for (e.push(this.writeQueue.shift()), this.done = !1; this.immediateReads.length > 0; )
        await Promise.allSettled(this.immediateReads.slice());
    else if (this.readQueue.length > 0)
      e.push(...this.readQueue.splice(0, this.readQueue.length)), this.done = !1;
    else
      return;
    await Promise.all(e.map(async ({ action: r, deferred: a, cancellationToken: n }) => {
      try {
        const i = await Promise.resolve().then(() => r(n));
        a.resolve(i);
      } catch (i) {
        yl(i) ? a.resolve(void 0) : a.reject(i);
      }
    })), this.done = !0, this.performNextOperation();
  }
  cancelWrite() {
    this.previousTokenSource.cancel();
  }
}, s(Hi, "DefaultWorkspaceLock"), Hi), Yi, wI = (Yi = class {
  constructor(e) {
    this.grammarElementIdMap = new mh(), this.tokenTypeIdMap = new mh(), this.cstNodeBuilder = new kA(), this.grammar = e.Grammar, this.lexer = e.parser.Lexer, this.linker = e.references.Linker;
  }
  dehydrate(e) {
    return {
      lexerErrors: e.lexerErrors,
      lexerReport: e.lexerReport ? this.dehydrateLexerReport(e.lexerReport) : void 0,
      // We need to create shallow copies of the errors
      // The original errors inherit from the `Error` class, which is not transferable across worker threads
      parserErrors: e.parserErrors.map((r) => ({ ...r, message: r.message })),
      value: this.dehydrateAstNode(e.value, this.createDehyrationContext(e.value))
    };
  }
  dehydrateLexerReport(e) {
    return e;
  }
  createDehyrationContext(e) {
    const r = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
    for (const n of Lt(e))
      r.set(n, {});
    if (e.$cstNode)
      for (const n of $u(e.$cstNode))
        a.set(n, {});
    return {
      astNodes: r,
      cstNodes: a
    };
  }
  dehydrateAstNode(e, r) {
    const a = r.astNodes.get(e);
    a.$type = e.$type, a.$containerIndex = e.$containerIndex, a.$containerProperty = e.$containerProperty, e.$cstNode !== void 0 && (a.$cstNode = this.dehydrateCstNode(e.$cstNode, r));
    for (const [n, i] of Object.entries(e))
      if (!n.startsWith("$"))
        if (Array.isArray(i)) {
          const o = [];
          a[n] = o;
          for (const u of i)
            je(u) ? o.push(this.dehydrateAstNode(u, r)) : $t(u) ? o.push(this.dehydrateReference(u, r)) : o.push(u);
        } else je(i) ? a[n] = this.dehydrateAstNode(i, r) : $t(i) ? a[n] = this.dehydrateReference(i, r) : i !== void 0 && (a[n] = i);
    return a;
  }
  dehydrateReference(e, r) {
    const a = {};
    return a.$refText = e.$refText, e.$refNode && (a.$refNode = r.cstNodes.get(e.$refNode)), a;
  }
  dehydrateCstNode(e, r) {
    const a = r.cstNodes.get(e);
    if (ud(e) ? a.fullText = e.fullText : a.grammarSource = this.getGrammarElementId(e.grammarSource), a.hidden = e.hidden, ws(e))
      a.content = e.content.map((n) => this.dehydrateCstNode(n, r));
    else if (ld(e)) {
      a.tokenType = e.tokenType.name, a.offset = e.offset, a.length = e.length;
      const { start: n, end: i } = e.range;
      a.startLine = n.line, a.startColumn = n.character, a.endLine = i.line, a.endColumn = i.character;
    }
    return a;
  }
  hydrate(e) {
    const r = e.value, a = this.createHydrationContext(r);
    return "$cstNode" in r && this.hydrateCstNode(r.$cstNode, a), {
      lexerErrors: e.lexerErrors,
      lexerReport: e.lexerReport,
      parserErrors: e.parserErrors,
      value: this.hydrateAstNode(r, a)
    };
  }
  createHydrationContext(e) {
    const r = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
    for (const n of Lt(e))
      r.set(n, {});
    if (e.$cstNode)
      for (const n of $u(e.$cstNode)) {
        let i;
        "fullText" in n ? i = new MA(n.fullText) : "content" in n ? i = new sm() : "tokenType" in n && (i = this.hydrateCstLeafNode(n)), i && a.set(n, i);
      }
    return {
      astNodes: r,
      cstNodes: a,
      linkedCstNodes: /* @__PURE__ */ new Set()
    };
  }
  hydrateAstNode(e, r) {
    const a = r.astNodes.get(e);
    if (a.$type = e.$type, a.$containerIndex = e.$containerIndex, a.$containerProperty = e.$containerProperty, e.$cstNode) {
      const n = r.cstNodes.get(e.$cstNode);
      a.$cstNode = n, n && !r.linkedCstNodes.has(n) && (r.linkedCstNodes.add(n), n.astNode = a);
    }
    for (const [n, i] of Object.entries(e))
      if (!n.startsWith("$"))
        if (Array.isArray(i)) {
          const o = [];
          a[n] = o;
          for (const u of i)
            je(u) ? o.push(this.setParent(this.hydrateAstNode(u, r), a)) : $t(u) ? o.push(this.hydrateReference(u, a, n, r)) : o.push(u);
        } else je(i) ? a[n] = this.setParent(this.hydrateAstNode(i, r), a) : $t(i) ? a[n] = this.hydrateReference(i, a, n, r) : i !== void 0 && (a[n] = i);
    return a;
  }
  setParent(e, r) {
    return e.$container = r, e;
  }
  hydrateReference(e, r, a, n) {
    return this.linker.buildReference(r, a, n.cstNodes.get(e.$refNode), e.$refText);
  }
  hydrateCstNode(e, r, a = 0) {
    const n = r.cstNodes.get(e);
    if (typeof e.grammarSource == "number" && (n.grammarSource = this.getGrammarElement(e.grammarSource)), ws(n)) {
      const i = [];
      for (const o of e.content)
        i.push(this.hydrateCstNode(o, r, a++));
      this.cstNodeBuilder.appendChildren(n, i);
    }
    return n;
  }
  hydrateCstLeafNode(e) {
    const r = this.getTokenType(e.tokenType);
    return new OA(e.offset, e.length, e.startLine, e.startColumn, e.endLine, e.endColumn, r, e.hidden);
  }
  getTokenType(e) {
    return this.lexer.definition[e];
  }
  getGrammarElementId(e) {
    if (e)
      return this.grammarElementIdMap.size === 0 && this.createGrammarElementIdMap(), this.grammarElementIdMap.get(e);
  }
  getGrammarElement(e) {
    return this.grammarElementIdMap.size === 0 && this.createGrammarElementIdMap(), this.grammarElementIdMap.getKey(e);
  }
  createGrammarElementIdMap() {
    let e = 0;
    for (const r of Lt(this.grammar))
      Dy(r) && this.grammarElementIdMap.set(r, e++);
  }
}, s(Yi, "DefaultHydrator"), Yi);
function Ke(t) {
  return {
    documentation: {
      CommentProvider: /* @__PURE__ */ s((e) => new bI(e), "CommentProvider"),
      DocumentationProvider: /* @__PURE__ */ s((e) => new CI(e), "DocumentationProvider")
    },
    parser: {
      AsyncParser: /* @__PURE__ */ s((e) => new _I(e), "AsyncParser"),
      GrammarConfig: /* @__PURE__ */ s((e) => wg(e), "GrammarConfig"),
      LangiumParser: /* @__PURE__ */ s((e) => XA(e), "LangiumParser"),
      CompletionParser: /* @__PURE__ */ s((e) => YA(e), "CompletionParser"),
      ValueConverter: /* @__PURE__ */ s(() => new QA(), "ValueConverter"),
      TokenBuilder: /* @__PURE__ */ s(() => new ZA(), "TokenBuilder"),
      Lexer: /* @__PURE__ */ s((e) => new $I(e), "Lexer"),
      ParserErrorMessageProvider: /* @__PURE__ */ s(() => new xA(), "ParserErrorMessageProvider"),
      LexerErrorMessageProvider: /* @__PURE__ */ s(() => new vI(), "LexerErrorMessageProvider")
    },
    workspace: {
      AstNodeLocator: /* @__PURE__ */ s(() => new pI(), "AstNodeLocator"),
      AstNodeDescriptionProvider: /* @__PURE__ */ s((e) => new cI(e), "AstNodeDescriptionProvider"),
      ReferenceDescriptionProvider: /* @__PURE__ */ s((e) => new fI(e), "ReferenceDescriptionProvider")
    },
    references: {
      Linker: /* @__PURE__ */ s((e) => new XP(e), "Linker"),
      NameProvider: /* @__PURE__ */ s(() => new JP(), "NameProvider"),
      ScopeProvider: /* @__PURE__ */ s((e) => new aI(e), "ScopeProvider"),
      ScopeComputation: /* @__PURE__ */ s((e) => new QP(e), "ScopeComputation"),
      References: /* @__PURE__ */ s((e) => new ZP(e), "References")
    },
    serializer: {
      Hydrator: /* @__PURE__ */ s((e) => new wI(e), "Hydrator"),
      JsonSerializer: /* @__PURE__ */ s((e) => new iI(e), "JsonSerializer")
    },
    validation: {
      DocumentValidator: /* @__PURE__ */ s((e) => new uI(e), "DocumentValidator"),
      ValidationRegistry: /* @__PURE__ */ s((e) => new oI(e), "ValidationRegistry")
    },
    shared: /* @__PURE__ */ s(() => t.shared, "shared")
  };
}
s(Ke, "createDefaultCoreModule");
function We(t) {
  return {
    ServiceRegistry: /* @__PURE__ */ s((e) => new sI(e), "ServiceRegistry"),
    workspace: {
      LangiumDocuments: /* @__PURE__ */ s((e) => new qP(e), "LangiumDocuments"),
      LangiumDocumentFactory: /* @__PURE__ */ s((e) => new WP(e), "LangiumDocumentFactory"),
      DocumentBuilder: /* @__PURE__ */ s((e) => new hI(e), "DocumentBuilder"),
      IndexManager: /* @__PURE__ */ s((e) => new yI(e), "IndexManager"),
      WorkspaceManager: /* @__PURE__ */ s((e) => new gI(e), "WorkspaceManager"),
      FileSystemProvider: /* @__PURE__ */ s((e) => t.fileSystemProvider(e), "FileSystemProvider"),
      WorkspaceLock: /* @__PURE__ */ s(() => new SI(), "WorkspaceLock"),
      ConfigurationProvider: /* @__PURE__ */ s((e) => new mI(e), "ConfigurationProvider")
    },
    profilers: {}
  };
}
s(We, "createDefaultSharedCoreModule");
var vh;
(function(t) {
  t.merge = (e, r) => Ns(Ns({}, e), r);
})(vh || (vh = {}));
function ce(t, e, r, a, n, i, o, u, l) {
  const c = [t, e, r, a, n, i, o, u, l].reduce(Ns, {});
  return vm(c);
}
s(ce, "inject");
var PI = Symbol("isProxy");
function vm(t, e) {
  const r = new Proxy({}, {
    deleteProperty: /* @__PURE__ */ s(() => !1, "deleteProperty"),
    set: /* @__PURE__ */ s(() => {
      throw new Error("Cannot set property on injected service container");
    }, "set"),
    get: /* @__PURE__ */ s((a, n) => n === PI ? !0 : Fp(a, n, t, e || r), "get"),
    getOwnPropertyDescriptor: /* @__PURE__ */ s((a, n) => (Fp(a, n, t, e || r), Object.getOwnPropertyDescriptor(a, n)), "getOwnPropertyDescriptor"),
    // used by for..in
    has: /* @__PURE__ */ s((a, n) => n in t, "has"),
    // used by ..in..
    ownKeys: /* @__PURE__ */ s(() => [...Object.getOwnPropertyNames(t)], "ownKeys")
    // used by for..in
  });
  return r;
}
s(vm, "_inject");
var Th = Symbol();
function Fp(t, e, r, a) {
  if (e in t) {
    if (t[e] instanceof Error)
      throw new Error("Construction failure. Please make sure that your dependencies are constructable. Cause: " + t[e]);
    if (t[e] === Th)
      throw new Error('Cycle detected. Please make "' + String(e) + '" lazy. Visit https://langium.org/docs/reference/configuration-services/#resolving-cyclic-dependencies');
    return t[e];
  } else if (e in r) {
    const n = r[e];
    t[e] = Th;
    try {
      t[e] = typeof n == "function" ? n(a) : vm(n, a);
    } catch (i) {
      throw t[e] = i instanceof Error ? i : void 0, i;
    }
    return t[e];
  } else
    return;
}
s(Fp, "_resolve");
function Ns(t, e) {
  if (e) {
    for (const [r, a] of Object.entries(e))
      if (!(r === "__proto__" || r === "constructor" || r === "prototype") && a != null)
        if (typeof a == "object") {
          const n = t[r];
          typeof n == "object" && n !== null ? t[r] = Ns(n, a) : t[r] = Ns({}, a);
        } else
          t[r] = a;
  }
  return t;
}
s(Ns, "_merge");
var Xi, II = (Xi = class {
  stat(e) {
    throw new Error("No file system is available.");
  }
  statSync(e) {
    throw new Error("No file system is available.");
  }
  async exists() {
    return !1;
  }
  existsSync() {
    return !1;
  }
  readBinary() {
    throw new Error("No file system is available.");
  }
  readBinarySync() {
    throw new Error("No file system is available.");
  }
  readFile() {
    throw new Error("No file system is available.");
  }
  readFileSync() {
    throw new Error("No file system is available.");
  }
  async readDirectory() {
    return [];
  }
  readDirectorySync() {
    return [];
  }
}, s(Xi, "EmptyFileSystemProvider"), Xi), Ye = {
  fileSystemProvider: /* @__PURE__ */ s(() => new II(), "fileSystemProvider")
}, kI = {
  Grammar: /* @__PURE__ */ s(() => {
  }, "Grammar"),
  LanguageMetaData: /* @__PURE__ */ s(() => ({
    caseInsensitive: !1,
    fileExtensions: [".langium"],
    languageId: "langium"
  }), "LanguageMetaData")
}, NI = {
  AstReflection: /* @__PURE__ */ s(() => new eg(), "AstReflection")
};
function AE() {
  const t = ce(We(Ye), NI), e = ce(Ke({ shared: t }), kI);
  return t.ServiceRegistry.register(e), e;
}
s(AE, "createMinimalGrammarServices");
function Xe(t) {
  const e = AE(), r = e.serializer.JsonSerializer.deserialize(t);
  return e.shared.workspace.LangiumDocumentFactory.fromModel(r, mt.parse(`memory:/${r.name ?? "grammar"}.langium`)), r;
}
s(Xe, "loadGrammarFromJson");
var jp;
((t) => {
  t.Terminals = {
    ARROW_DIRECTION: /L|R|T|B/,
    ARROW_GROUP: /\{group\}/,
    ARROW_INTO: /<|>/,
    ACC_DESCR: /[\t ]*accDescr(?:[\t ]*:([^\n\r]*?(?=%%)|[^\n\r]*)|\s*{([^}]*)})/,
    ACC_TITLE: /[\t ]*accTitle[\t ]*:(?:[^\n\r]*?(?=%%)|[^\n\r]*)/,
    TITLE: /[\t ]*title(?:[\t ][^\n\r]*?(?=%%)|[\t ][^\n\r]*|)/,
    STRING: /"([^"\\]|\\.)*"|'([^'\\]|\\.)*'/,
    ID: /[\w]([-\w]*\w)?/,
    NEWLINE: /\r?\n/,
    WHITESPACE: /[\t ]+/,
    YAML: /---[\t ]*\r?\n(?:[\S\s]*?\r?\n)?---(?:\r?\n|(?!\S))/,
    DIRECTIVE: /[\t ]*%%{[\S\s]*?}%%(?:\r?\n|(?!\S))/,
    SINGLE_LINE_COMMENT: /[\t ]*%%[^\n\r]*/,
    ARCH_ICON: /\([\w-:]+\)/,
    ARCH_TITLE: /\[(?:"([^"\\]|\\.)*"|'([^'\\]|\\.)*'|[^\[\]\r\n]+)\]/
  };
})(jp || (jp = {}));
var zp;
((t) => {
  t.Terminals = {
    DOMAIN_NAME: /complex|complicated|clear|chaotic|confusion/,
    ACC_DESCR: /[\t ]*accDescr(?:[\t ]*:([^\n\r]*?(?=%%)|[^\n\r]*)|\s*{([^}]*)})/,
    ACC_TITLE: /[\t ]*accTitle[\t ]*:(?:[^\n\r]*?(?=%%)|[^\n\r]*)/,
    TITLE: /[\t ]*title(?:[\t ][^\n\r]*?(?=%%)|[\t ][^\n\r]*|)/,
    STRING: /"([^"\\]|\\.)*"|'([^'\\]|\\.)*'/,
    NEWLINE: /\r?\n/,
    WHITESPACE: /[\t ]+/,
    YAML: /---[\t ]*\r?\n(?:[\S\s]*?\r?\n)?---(?:\r?\n|(?!\S))/,
    DIRECTIVE: /[\t ]*%%{[\S\s]*?}%%(?:\r?\n|(?!\S))/,
    SINGLE_LINE_COMMENT: /[\t ]*%%[^\n\r]*/
  };
})(zp || (zp = {}));
var Up;
((t) => {
  t.Terminals = {
    EM_ID: /[_a-zA-Z][\w_]*/,
    EM_FID: /\d{1,3}/,
    EM_DATA_INLINE: /\{(.*)\}|"(.*)"|'(.*)'/,
    EM_DATA_BLOCK: /\{[\t ]*\r?\n(?:[\S\s]*?\r?\n)?\}(?:\r?\n|(?!\S))/,
    EM_ACC_DESCR: /[\t ]*accDescr(?:[\t ]*:([^\n\r]*?(?=%%)|[^\n\r]*)|\s*{([^}]*)})/,
    EM_ACC_TITLE: /[\t ]*accTitle[\t ]*:(?:[^\n\r]*?(?=%%)|[^\n\r]*)/,
    EM_TITLE: /[\t ]*title(?:[\t ][^\n\r]*?(?=%%)|[\t ][^\n\r]*|)/,
    EM_WS: /\s+/,
    EM_YAML: /---[\t ]*\r?\n(?:[\S\s]*?\r?\n)?---(?:\r?\n|(?!\S))/,
    EM_DIRECTIVE: /[\t ]*%%{[\S\s]*?}%%(?:\r?\n|(?!\S))/,
    EM_SINGLE_LINE_COMMENT: /[\t ]*%%[^\n\r]*/,
    EM_ML_COMMENT: /\/\*[\s\S]*?\*\//,
    EM_SL_COMMENT: /\/\/[^\n\r]*/
  };
})(Up || (Up = {}));
var Bp;
((t) => {
  t.Terminals = {
    ACC_DESCR: /[\t ]*accDescr(?:[\t ]*:([^\n\r]*?(?=%%)|[^\n\r]*)|\s*{([^}]*)})/,
    ACC_TITLE: /[\t ]*accTitle[\t ]*:(?:[^\n\r]*?(?=%%)|[^\n\r]*)/,
    TITLE: /[\t ]*title(?:[\t ][^\n\r]*?(?=%%)|[\t ][^\n\r]*|)/,
    INT: /0|[1-9][0-9]*(?!\.)/,
    STRING: /"([^"\\]|\\.)*"|'([^'\\]|\\.)*'/,
    NEWLINE: /\r?\n/,
    WHITESPACE: /[\t ]+/,
    YAML: /---[\t ]*\r?\n(?:[\S\s]*?\r?\n)?---(?:\r?\n|(?!\S))/,
    DIRECTIVE: /[\t ]*%%{[\S\s]*?}%%(?:\r?\n|(?!\S))/,
    SINGLE_LINE_COMMENT: /[\t ]*%%[^\n\r]*/,
    REFERENCE: /\w([-\./\w]*[-\w])?/
  };
})(Bp || (Bp = {}));
var Vp;
((t) => {
  t.Terminals = {
    ACC_DESCR: /[\t ]*accDescr(?:[\t ]*:([^\n\r]*?(?=%%)|[^\n\r]*)|\s*{([^}]*)})/,
    ACC_TITLE: /[\t ]*accTitle[\t ]*:(?:[^\n\r]*?(?=%%)|[^\n\r]*)/,
    TITLE: /[\t ]*title(?:[\t ][^\n\r]*?(?=%%)|[\t ][^\n\r]*|)/,
    NEWLINE: /\r?\n/,
    WHITESPACE: /[\t ]+/,
    YAML: /---[\t ]*\r?\n(?:[\S\s]*?\r?\n)?---(?:\r?\n|(?!\S))/,
    DIRECTIVE: /[\t ]*%%{[\S\s]*?}%%(?:\r?\n|(?!\S))/,
    SINGLE_LINE_COMMENT: /[\t ]*%%[^\n\r]*/
  };
})(Vp || (Vp = {}));
var Kp;
((t) => {
  t.Terminals = {
    ACC_DESCR: /[\t ]*accDescr(?:[\t ]*:([^\n\r]*?(?=%%)|[^\n\r]*)|\s*{([^}]*)})/,
    ACC_TITLE: /[\t ]*accTitle[\t ]*:(?:[^\n\r]*?(?=%%)|[^\n\r]*)/,
    TITLE: /[\t ]*title(?:[\t ][^\n\r]*?(?=%%)|[\t ][^\n\r]*|)/,
    INT: /0|[1-9][0-9]*(?!\.)/,
    STRING: /"([^"\\]|\\.)*"|'([^'\\]|\\.)*'/,
    NEWLINE: /\r?\n/,
    WHITESPACE: /[\t ]+/,
    YAML: /---[\t ]*\r?\n(?:[\S\s]*?\r?\n)?---(?:\r?\n|(?!\S))/,
    DIRECTIVE: /[\t ]*%%{[\S\s]*?}%%(?:\r?\n|(?!\S))/,
    SINGLE_LINE_COMMENT: /[\t ]*%%[^\n\r]*/
  };
})(Kp || (Kp = {}));
var Wp;
((t) => {
  t.Terminals = {
    NUMBER_PIE: /(?:-?[0-9]+\.[0-9]+(?!\.))|(?:-?(0|[1-9][0-9]*)(?!\.))/,
    ACC_DESCR: /[\t ]*accDescr(?:[\t ]*:([^\n\r]*?(?=%%)|[^\n\r]*)|\s*{([^}]*)})/,
    ACC_TITLE: /[\t ]*accTitle[\t ]*:(?:[^\n\r]*?(?=%%)|[^\n\r]*)/,
    TITLE: /[\t ]*title(?:[\t ][^\n\r]*?(?=%%)|[\t ][^\n\r]*|)/,
    STRING: /"([^"\\]|\\.)*"|'([^'\\]|\\.)*'/,
    NEWLINE: /\r?\n/,
    WHITESPACE: /[\t ]+/,
    YAML: /---[\t ]*\r?\n(?:[\S\s]*?\r?\n)?---(?:\r?\n|(?!\S))/,
    DIRECTIVE: /[\t ]*%%{[\S\s]*?}%%(?:\r?\n|(?!\S))/,
    SINGLE_LINE_COMMENT: /[\t ]*%%[^\n\r]*/
  };
})(Wp || (Wp = {}));
var qp;
((t) => {
  t.Terminals = {
    GRATICULE: /circle|polygon/,
    BOOLEAN: /true|false/,
    ACC_DESCR: /[\t ]*accDescr(?:[\t ]*:([^\n\r]*?(?=%%)|[^\n\r]*)|\s*{([^}]*)})/,
    ACC_TITLE: /[\t ]*accTitle[\t ]*:(?:[^\n\r]*?(?=%%)|[^\n\r]*)/,
    TITLE: /[\t ]*title(?:[\t ][^\n\r]*?(?=%%)|[\t ][^\n\r]*|)/,
    NUMBER: /(?:[0-9]+\.[0-9]+(?!\.))|(?:0|[1-9][0-9]*(?!\.))/,
    STRING: /"([^"\\]|\\.)*"|'([^'\\]|\\.)*'/,
    ID: /[\w]([-\w]*\w)?/,
    NEWLINE: /\r?\n/,
    WHITESPACE: /[\t ]+/,
    YAML: /---[\t ]*\r?\n(?:[\S\s]*?\r?\n)?---(?:\r?\n|(?!\S))/,
    DIRECTIVE: /[\t ]*%%{[\S\s]*?}%%(?:\r?\n|(?!\S))/,
    SINGLE_LINE_COMMENT: /[\t ]*%%[^\n\r]*/
  };
})(qp || (qp = {}));
var Hp;
((t) => {
  t.Terminals = {
    TITLE: /title(?:[\t ][^\n\r]*?(?=%%)|[\t ][^\n\r]*|)/,
    ACC_TITLE: /accTitle[\t ]*:(?:[^\n\r]*?(?=%%)|[^\n\r]*)/,
    ACC_DESCR: /accDescr(?:[\t ]*:([^\n\r]*?(?=%%)|[^\n\r]*)|\s*{([^}]*)})/,
    ABNF_RULENAME: /[A-Za-z][A-Za-z0-9-]*/,
    ABNF_STRING: /"[^"]*"/,
    ABNF_NUMVAL: /%[xXdDbB][0-9A-Fa-f]+(?:-[0-9A-Fa-f]+|\.[0-9A-Fa-f]+)*/,
    ABNF_REPEAT: /[0-9]*\*[0-9]*/,
    ABNF_EXACT_REPEAT: /[0-9]+/,
    ABNF_WHITESPACE: /[\t \r\n]+/,
    ABNF_YAML: /---[\t ]*\r?\n(?:[\S\s]*?\r?\n)?---(?:\r?\n|(?!\S))/,
    ABNF_DIRECTIVE: /[\t ]*%%{[\S\s]*?}%%(?:\r?\n|(?!\S))/,
    ABNF_SINGLE_LINE_COMMENT: /[\t ]*%%[^\n\r]*/,
    ABNF_COMMENT: /;[^\n\r]*/
  };
})(Hp || (Hp = {}));
var Yp;
((t) => {
  t.Terminals = {
    TITLE: /title(?:[\t ][^\n\r]*?(?=%%)|[\t ][^\n\r]*|)/,
    ACC_TITLE: /accTitle[\t ]*:(?:[^\n\r]*?(?=%%)|[^\n\r]*)/,
    ACC_DESCR: /accDescr(?:[\t ]*:([^\n\r]*?(?=%%)|[^\n\r]*)|\s*{([^}]*)})/,
    EBNF_ID: /[A-Z_a-z][\w-]*/,
    EBNF_STRING: /"([^"\\]|\\.)*"|'([^'\\]|\\.)*'/,
    EBNF_SPECIAL_SEQUENCE: /\?(?=[^?;]*[^?\s;][^?;]*\?)[^?;]*\?/,
    EBNF_WHITESPACE: /[\t \r\n]+/,
    EBNF_YAML: /---[\t ]*\r?\n(?:[\S\s]*?\r?\n)?---(?:\r?\n|(?!\S))/,
    EBNF_DIRECTIVE: /[\t ]*%%{[\S\s]*?}%%(?:\r?\n|(?!\S))/,
    EBNF_SINGLE_LINE_COMMENT: /[\t ]*%%[^\n\r]*/,
    EBNF_BLOCK_COMMENT: /\/\*[\s\S]*?\*\//,
    EBNF_ISO_COMMENT: /\(\*[\s\S]*?\*\)/
  };
})(Yp || (Yp = {}));
var Xp;
((t) => {
  t.Terminals = {
    TITLE: /title(?:[\t ][^\n\r]*?(?=%%)|[\t ][^\n\r]*|)/,
    ACC_TITLE: /accTitle[\t ]*:(?:[^\n\r]*?(?=%%)|[^\n\r]*)/,
    ACC_DESCR: /accDescr(?:[\t ]*:([^\n\r]*?(?=%%)|[^\n\r]*)|\s*{([^}]*)})/,
    RR_ID: /[A-Z_a-z][\w-]*/,
    RR_STRING: /"([^"\\]|\\.)*"|'([^'\\]|\\.)*'/,
    RR_WHITESPACE: /[\t \r\n]+/,
    RR_YAML: /---[\t ]*\r?\n(?:[\S\s]*?\r?\n)?---(?:\r?\n|(?!\S))/,
    RR_DIRECTIVE: /[\t ]*%%{[\S\s]*?}%%(?:\r?\n|(?!\S))/,
    RR_SINGLE_LINE_COMMENT: /[\t ]*%%[^\n\r]*/,
    RR_BLOCK_COMMENT: /\/\*[\s\S]*?\*\//
  };
})(Xp || (Xp = {}));
var Jp;
((t) => {
  t.Terminals = {
    TITLE: /title(?:[\t ][^\n\r]*?(?=%%)|[\t ][^\n\r]*|)/,
    ACC_TITLE: /accTitle[\t ]*:(?:[^\n\r]*?(?=%%)|[^\n\r]*)/,
    ACC_DESCR: /accDescr(?:[\t ]*:([^\n\r]*?(?=%%)|[^\n\r]*)|\s*{([^}]*)})/,
    PEG_ID: /[A-Z_a-z][\w-]*/,
    PEG_STRING: /"([^"\\]|\\.)*"|'([^'\\]|\\.)*'/,
    PEG_WHITESPACE: /[\t \r\n]+/,
    PEG_YAML: /---[\t ]*\r?\n(?:[\S\s]*?\r?\n)?---(?:\r?\n|(?!\S))/,
    PEG_DIRECTIVE: /[\t ]*%%{[\S\s]*?}%%(?:\r?\n|(?!\S))/,
    PEG_SINGLE_LINE_COMMENT: /[\t ]*%%[^\n\r]*/,
    PEG_LINE_COMMENT: /#[^\n\r]*/
  };
})(Jp || (Jp = {}));
var Zp;
((t) => {
  t.Terminals = {
    ACC_DESCR: /[\t ]*accDescr(?:[\t ]*:([^\n\r]*?(?=%%)|[^\n\r]*)|\s*{([^}]*)})/,
    ACC_TITLE: /[\t ]*accTitle[\t ]*:(?:[^\n\r]*?(?=%%)|[^\n\r]*)/,
    TITLE: /[\t ]*title(?:[\t ][^\n\r]*?(?=%%)|[\t ][^\n\r]*|)/,
    TREEMAP_KEYWORD: /treemap-beta|treemap/,
    CLASS_DEF: /classDef\s+([a-zA-Z_][a-zA-Z0-9_]+)(?:\s+([^;\r\n]*))?(?:;)?/,
    STYLE_SEPARATOR: /:::/,
    SEPARATOR: /:/,
    COMMA: /,/,
    INDENTATION: /[ \t]{1,}/,
    WS: /[ \t]+/,
    ML_COMMENT: /\%\%[^\n]*/,
    NL: /\r?\n/,
    ID2: /[a-zA-Z_][a-zA-Z0-9_]*/,
    NUMBER2: /[0-9_\.\,]+/,
    STRING2: /"[^"]*"|'[^']*'/
  };
})(Zp || (Zp = {}));
var Qp;
((t) => {
  t.Terminals = {
    ACC_DESCR: /[\t ]*accDescr(?:[\t ]*:([^\n\r]*?(?=%%)|[^\n\r]*)|\s*{([^}]*)})/,
    ACC_TITLE: /[\t ]*accTitle[\t ]*:(?:[^\n\r]*?(?=%%)|[^\n\r]*)/,
    TITLE: /[\t ]*title(?:[\t ][^\n\r]*?(?=%%)|[\t ][^\n\r]*|)/,
    CLASS_ANNOTATION: /[ \t]+:::[ \t]*[A-Za-z_][\w-]*/,
    ICON_ANNOTATION: /[ \t]+icon\([\w-]*(?::[\w-]+)?\)/,
    DESC_ANNOTATION: /[ \t]+##[^\n\r]*/,
    INDENTATION: /[ \t]{1,}/,
    QUOTED_NAME: /"[^"]*"|'[^']*'/,
    WS: /[ \t]+/,
    ML_COMMENT: /\%\%[^\n]*/,
    NL: /\r?\n/,
    BARE_NAME: /(?!:::|icon\(|##)[^ \t\n\r"'](?:(?![ \t]+:::[ \t]*[A-Za-z_]|[ \t]+icon\(|[ \t]+##)[^\n\r])*/
  };
})(Qp || (Qp = {}));
var ed;
((t) => {
  t.Terminals = {
    WARDLEY_NUMBER: /[0-9]+\.[0-9]+/,
    ARROW: /->/,
    LINK_PORT: /\+<>|\+>|\+</,
    LINK_ARROW: /-->|-\.->|>|\+'[^']*'<>|\+'[^']*'<|\+'[^']*'>/,
    LINK_LABEL: /;[^\n\r]+/,
    STRATEGY: /build|buy|outsource|market/,
    KW_WARDLEY: /wardley-beta/,
    KW_SIZE: /size/,
    KW_EVOLUTION: /evolution/,
    KW_ANCHOR: /anchor/,
    KW_COMPONENT: /component/,
    KW_LABEL: /label/,
    KW_INERTIA: /inertia/,
    KW_EVOLVE: /evolve/,
    KW_PIPELINE: /pipeline/,
    KW_NOTE: /note/,
    KW_ANNOTATIONS: /annotations/,
    KW_ANNOTATION: /annotation/,
    KW_ACCELERATOR: /accelerator/,
    KW_DEACCELERATOR: /deaccelerator/,
    NAME_WITH_SPACES: /(?!title\s|accTitle|accDescr)[A-Za-z](?:[A-Za-z0-9_()&]|-(?!>))*(?:[ \t]+[A-Za-z(](?:[A-Za-z0-9_()&]|-(?!>))*)*/,
    WS: /[ \t]+/,
    ACC_DESCR: /[\t ]*accDescr(?:[\t ]*:([^\n\r]*?(?=%%)|[^\n\r]*)|\s*{([^}]*)})/,
    ACC_TITLE: /[\t ]*accTitle[\t ]*:(?:[^\n\r]*?(?=%%)|[^\n\r]*)/,
    TITLE: /[\t ]*title(?:[\t ][^\n\r]*?(?=%%)|[\t ][^\n\r]*|)/,
    INT: /0|[1-9][0-9]*(?!\.)/,
    STRING: /"([^"\\]|\\.)*"|'([^'\\]|\\.)*'/,
    ID: /[\w]([-\w]*\w)?/,
    NEWLINE: /\r?\n/,
    WHITESPACE: /[\t ]+/,
    YAML: /---[\t ]*\r?\n(?:[\S\s]*?\r?\n)?---(?:\r?\n|(?!\S))/,
    DIRECTIVE: /[\t ]*%%{[\S\s]*?}%%(?:\r?\n|(?!\S))/,
    SINGLE_LINE_COMMENT: /[\t ]*%%[^\n\r]*/
  };
})(ed || (ed = {}));
({
  ...jp.Terminals,
  ...zp.Terminals,
  ...Up.Terminals,
  ...Bp.Terminals,
  ...Vp.Terminals,
  ...Kp.Terminals,
  ...Wp.Terminals,
  ...qp.Terminals,
  ...Hp.Terminals,
  ...Yp.Terminals,
  ...Xp.Terminals,
  ...Jp.Terminals,
  ...Qp.Terminals,
  ...Zp.Terminals,
  ...ed.Terminals
});
var $h = {
  $type: "AbnfAlternation",
  alternatives: "alternatives"
}, Rh = {
  $type: "AbnfConcatenation",
  elements: "elements"
}, bc = {
  $type: "AbnfElement",
  primary: "primary",
  repeat: "repeat"
}, Ah = {
  $type: "AbnfGroup",
  element: "element"
}, Eh = {
  $type: "AbnfNumVal",
  value: "value"
}, Ch = {
  $type: "AbnfOptionalGroup",
  element: "element"
}, un = {
  $type: "AbnfPrimary"
}, _c = {
  $type: "AbnfRule",
  definition: "definition",
  name: "name"
}, bh = {
  $type: "AbnfRuleName",
  name: "name"
}, _h = {
  $type: "AbnfStringLiteral",
  value: "value"
}, _l = {
  $type: "Accelerator",
  name: "name",
  x: "x",
  y: "y"
}, Sc = {
  $type: "Alignment",
  direction: "direction",
  members: "members"
}, Sl = {
  $type: "Anchor",
  evolution: "evolution",
  name: "name",
  visibility: "visibility"
}, yo = {
  $type: "Annotation",
  number: "number",
  text: "text",
  x: "x",
  y: "y"
}, wc = {
  $type: "Annotations",
  x: "x",
  y: "y"
}, Ot = {
  $type: "Architecture",
  accDescr: "accDescr",
  accTitle: "accTitle",
  alignments: "alignments",
  edges: "edges",
  groups: "groups",
  junctions: "junctions",
  services: "services",
  title: "title"
};
function OI(t) {
  return Ne.isInstance(t, Ot.$type);
}
s(OI, "isArchitecture");
var wl = {
  $type: "Axis",
  label: "label",
  name: "name"
}, mu = {
  $type: "Branch",
  name: "name",
  order: "order"
};
function MI(t) {
  return Ne.isInstance(t, mu.$type);
}
s(MI, "isBranch");
var Sh = {
  $type: "Checkout",
  branch: "branch"
}, Pl = {
  $type: "CherryPicking",
  id: "id",
  parent: "parent",
  tags: "tags"
}, Pc = {
  $type: "ClassDefStatement",
  className: "className",
  styleText: "styleText"
}, wn = {
  $type: "Commit",
  id: "id",
  message: "message",
  tags: "tags",
  type: "type"
};
function LI(t) {
  return Ne.isInstance(t, wn.$type);
}
s(LI, "isCommit");
var Il = {
  $type: "Common",
  accDescr: "accDescr",
  accTitle: "accTitle",
  title: "title"
}, Er = {
  $type: "Component",
  decorator: "decorator",
  evolution: "evolution",
  inertia: "inertia",
  label: "label",
  name: "name",
  visibility: "visibility"
}, kl = {
  $type: "Curve",
  entries: "entries",
  label: "label",
  name: "name"
}, Dr = {
  $type: "Cynefin",
  accDescr: "accDescr",
  accTitle: "accTitle",
  domains: "domains",
  title: "title",
  transitions: "transitions"
};
function DI(t) {
  return Ne.isInstance(t, Dr.$type);
}
s(DI, "isCynefin");
var Nl = {
  $type: "Deaccelerator",
  name: "name",
  x: "x",
  y: "y"
}, wh = {
  $type: "Decorator",
  strategy: "strategy"
}, cn = {
  $type: "Direction",
  accDescr: "accDescr",
  accTitle: "accTitle",
  dir: "dir",
  statements: "statements",
  title: "title"
}, hu = {
  $type: "DomainBlock",
  domain: "domain",
  items: "items"
};
function xI(t) {
  return Ne.isInstance(t, hu.$type);
}
s(xI, "isDomainBlock");
var td = {
  $type: "DomainItem",
  label: "label"
};
function GI(t) {
  return Ne.isInstance(t, td.$type);
}
s(GI, "isDomainItem");
var Ph = {
  $type: "EbnfChoice",
  alternatives: "alternatives"
}, Ih = {
  $type: "EbnfExceptionPostfix",
  except: "except"
}, kh = {
  $type: "EbnfGroup",
  element: "element"
}, Nh = {
  $type: "EbnfNonTerminal",
  name: "name"
}, Oh = {
  $type: "EbnfOneOrMorePostfix",
  operator: "operator"
}, Mh = {
  $type: "EbnfOptional",
  element: "element"
}, Lh = {
  $type: "EbnfOptionalPostfix",
  operator: "operator"
}, go = {
  $type: "EbnfPostfix"
}, Cr = {
  $type: "EbnfPrimary"
}, Dh = {
  $type: "EbnfRepetition",
  element: "element"
}, Ic = {
  $type: "EbnfRule",
  definition: "definition",
  name: "name"
}, xh = {
  $type: "EbnfSequence",
  elements: "elements"
}, Gh = {
  $type: "EbnfSpecial",
  text: "text"
}, kc = {
  $type: "EbnfTerm",
  base: "base",
  postfixes: "postfixes"
}, Fh = {
  $type: "EbnfTerminal",
  value: "value"
}, jh = {
  $type: "EbnfZeroOrMorePostfix",
  operator: "operator"
}, It = {
  $type: "Edge",
  lhsDir: "lhsDir",
  lhsGroup: "lhsGroup",
  lhsId: "lhsId",
  lhsInto: "lhsInto",
  rhsDir: "rhsDir",
  rhsGroup: "rhsGroup",
  rhsId: "rhsId",
  rhsInto: "rhsInto",
  title: "title"
}, fn = {
  $type: "EmDataEntity",
  dataBlockValue: "dataBlockValue",
  dataType: "dataType",
  name: "name"
}, br = {
  $type: "EmFrame"
}, vo = {
  $type: "EmGwt",
  givenStatements: "givenStatements",
  sourceFrame: "sourceFrame",
  thenStatements: "thenStatements",
  whenStatements: "whenStatements"
}, zh = {
  $type: "EmGwtStatement",
  entityIdentifier: "entityIdentifier"
}, Nc = {
  $type: "EmModelEntity",
  name: "name"
};
function FI(t) {
  return t === "rmo" || t === "readmodel" || t === "ui" || t === "cmd" || t === "command" || t === "evt" || t === "event" || t === "pcr" || t === "processor";
}
s(FI, "isEmModelEntityType");
var Ol = {
  $type: "EmNoteEntity",
  dataBlockValue: "dataBlockValue",
  dataType: "dataType",
  sourceFrame: "sourceFrame"
}, Xt = {
  $type: "EmResetFrame",
  dataInlineValue: "dataInlineValue",
  dataReference: "dataReference",
  dataType: "dataType",
  entityIdentifier: "entityIdentifier",
  modelEntityType: "modelEntityType",
  name: "name",
  sourceFrames: "sourceFrames"
};
function jI(t) {
  return Ne.isInstance(t, Xt.$type);
}
s(jI, "isEmResetFrame");
var sr = {
  $type: "EmTimeFrame",
  dataInlineValue: "dataInlineValue",
  dataReference: "dataReference",
  dataType: "dataType",
  entityIdentifier: "entityIdentifier",
  modelEntityType: "modelEntityType",
  name: "name",
  sourceFrames: "sourceFrames"
}, Oc = {
  $type: "Entry",
  axis: "axis",
  value: "value"
}, Wt = {
  $type: "EventModel",
  accDescr: "accDescr",
  accTitle: "accTitle",
  dataEntities: "dataEntities",
  frames: "frames",
  gwtEntities: "gwtEntities",
  modelEntities: "modelEntities",
  noteEntities: "noteEntities",
  title: "title"
}, Uh = {
  $type: "Evolution",
  stages: "stages"
}, Ml = {
  $type: "EvolutionStage",
  boundary: "boundary",
  name: "name",
  secondName: "secondName"
}, Mc = {
  $type: "Evolve",
  component: "component",
  target: "target"
}, xr = {
  $type: "GitGraph",
  accDescr: "accDescr",
  accTitle: "accTitle",
  statements: "statements",
  title: "title"
};
function zI(t) {
  return Ne.isInstance(t, xr.$type);
}
s(zI, "isGitGraph");
var To = {
  $type: "Group",
  icon: "icon",
  id: "id",
  in: "in",
  title: "title"
}, Fo = {
  $type: "Info",
  accDescr: "accDescr",
  accTitle: "accTitle",
  title: "title"
};
function UI(t) {
  return Ne.isInstance(t, Fo.$type);
}
s(UI, "isInfo");
var $o = {
  $type: "Item",
  classSelector: "classSelector",
  name: "name"
}, Lc = {
  $type: "Junction",
  id: "id",
  in: "in"
}, Ro = {
  $type: "Label",
  negX: "negX",
  negY: "negY",
  offsetX: "offsetX",
  offsetY: "offsetY"
}, Ll = {
  $type: "Leaf",
  classSelector: "classSelector",
  name: "name",
  value: "value"
}, _r = {
  $type: "Link",
  arrow: "arrow",
  from: "from",
  fromPort: "fromPort",
  linkLabel: "linkLabel",
  to: "to",
  toPort: "toPort"
}, Pn = {
  $type: "Merge",
  branch: "branch",
  id: "id",
  tags: "tags",
  type: "type"
};
function BI(t) {
  return Ne.isInstance(t, Pn.$type);
}
s(BI, "isMerge");
var Dl = {
  $type: "Note",
  evolution: "evolution",
  text: "text",
  visibility: "visibility"
}, Dc = {
  $type: "Option",
  name: "name",
  value: "value"
}, In = {
  $type: "Packet",
  accDescr: "accDescr",
  accTitle: "accTitle",
  blocks: "blocks",
  title: "title"
};
function VI(t) {
  return Ne.isInstance(t, In.$type);
}
s(VI, "isPacket");
var kn = {
  $type: "PacketBlock",
  bits: "bits",
  end: "end",
  label: "label",
  start: "start"
};
function KI(t) {
  return Ne.isInstance(t, kn.$type);
}
s(KI, "isPacketBlock");
var Bh = {
  $type: "PegAny",
  dot: "dot"
}, Vh = {
  $type: "PegGroup",
  element: "element"
}, Kh = {
  $type: "PegIdentifier",
  name: "name"
}, Wh = {
  $type: "PegLiteral",
  value: "value"
}, qh = {
  $type: "PegOrderedChoice",
  alternatives: "alternatives"
}, xc = {
  $type: "PegPrefix",
  operator: "operator",
  suffix: "suffix"
}, Ao = {
  $type: "PegPrimary"
}, Gc = {
  $type: "PegRule",
  definition: "definition",
  name: "name"
}, Hh = {
  $type: "PegSequence",
  elements: "elements"
}, Fc = {
  $type: "PegSuffix",
  operator: "operator",
  primary: "primary"
}, Gr = {
  $type: "Pie",
  accDescr: "accDescr",
  accTitle: "accTitle",
  sections: "sections",
  showData: "showData",
  title: "title"
};
function WI(t) {
  return Ne.isInstance(t, Gr.$type);
}
s(WI, "isPie");
var yu = {
  $type: "PieSection",
  label: "label",
  value: "value"
};
function qI(t) {
  return Ne.isInstance(t, yu.$type);
}
s(qI, "isPieSection");
var jc = {
  $type: "Pipeline",
  components: "components",
  parent: "parent"
}, xl = {
  $type: "PipelineComponent",
  evolution: "evolution",
  label: "label",
  name: "name"
}, Sr = {
  $type: "Radar",
  accDescr: "accDescr",
  accTitle: "accTitle",
  axes: "axes",
  curves: "curves",
  options: "options",
  title: "title"
}, Nn = {
  $type: "Railroad",
  accDescr: "accDescr",
  accTitle: "accTitle",
  rules: "rules",
  title: "title"
};
function HI(t) {
  return Ne.isInstance(t, Nn.$type);
}
s(HI, "isRailroad");
var On = {
  $type: "RailroadAbnf",
  accDescr: "accDescr",
  accTitle: "accTitle",
  rules: "rules",
  title: "title"
};
function YI(t) {
  return Ne.isInstance(t, On.$type);
}
s(YI, "isRailroadAbnf");
var Yh = {
  $type: "RailroadChoiceExpr",
  alternatives: "alternatives"
}, Mn = {
  $type: "RailroadEbnf",
  accDescr: "accDescr",
  accTitle: "accTitle",
  rules: "rules",
  title: "title"
};
function XI(t) {
  return Ne.isInstance(t, Mn.$type);
}
s(XI, "isRailroadEbnf");
var qt = {
  $type: "RailroadExpression"
}, Xh = {
  $type: "RailroadNonTerminalExpr",
  name: "name"
}, Jh = {
  $type: "RailroadOneOrMoreExpr",
  element: "element"
}, Zh = {
  $type: "RailroadOptionalExpr",
  element: "element"
}, Ln = {
  $type: "RailroadPeg",
  accDescr: "accDescr",
  accTitle: "accTitle",
  rules: "rules",
  title: "title"
};
function JI(t) {
  return Ne.isInstance(t, Ln.$type);
}
s(JI, "isRailroadPeg");
var zc = {
  $type: "RailroadRule",
  definition: "definition",
  name: "name"
}, Qh = {
  $type: "RailroadSequenceExpr",
  elements: "elements"
}, ey = {
  $type: "RailroadSpecialExpr",
  text: "text"
}, ty = {
  $type: "RailroadTerminalExpr",
  value: "value"
}, ry = {
  $type: "RailroadZeroOrMoreExpr",
  element: "element"
}, Uc = {
  $type: "Section",
  classSelector: "classSelector",
  name: "name"
}, pn = {
  $type: "Service",
  icon: "icon",
  iconText: "iconText",
  id: "id",
  in: "in",
  title: "title"
}, Bc = {
  $type: "Size",
  height: "height",
  width: "width"
}, dn = {
  $type: "Statement"
}, jo = {
  $type: "Transition",
  from: "from",
  label: "label",
  to: "to"
};
function ZI(t) {
  return Ne.isInstance(t, jo.$type);
}
s(ZI, "isTransition");
var Dn = {
  $type: "Treemap",
  accDescr: "accDescr",
  accTitle: "accTitle",
  title: "title",
  TreemapRows: "TreemapRows"
};
function QI(t) {
  return Ne.isInstance(t, Dn.$type);
}
s(QI, "isTreemap");
var Vc = {
  $type: "TreemapRow",
  indent: "indent",
  item: "item"
}, mn = {
  $type: "TreeNode",
  classAnnotation: "classAnnotation",
  descAnnotation: "descAnnotation",
  iconAnnotation: "iconAnnotation",
  indent: "indent",
  name: "name"
}, Eo = {
  $type: "TreeView",
  accDescr: "accDescr",
  accTitle: "accTitle",
  nodes: "nodes",
  title: "title"
}, Ue = {
  $type: "Wardley",
  accDescr: "accDescr",
  accelerators: "accelerators",
  accTitle: "accTitle",
  anchors: "anchors",
  annotation: "annotation",
  annotations: "annotations",
  components: "components",
  deaccelerators: "deaccelerators",
  evolution: "evolution",
  evolves: "evolves",
  links: "links",
  notes: "notes",
  pipelines: "pipelines",
  size: "size",
  title: "title"
};
function ek(t) {
  return Ne.isInstance(t, Ue.$type);
}
s(ek, "isWardley");
var Ji, EE = (Ji = class extends Ny {
  constructor() {
    super(...arguments), this.types = {
      AbnfAlternation: {
        name: $h.$type,
        properties: {
          alternatives: {
            name: $h.alternatives,
            defaultValue: []
          }
        },
        superTypes: []
      },
      AbnfConcatenation: {
        name: Rh.$type,
        properties: {
          elements: {
            name: Rh.elements,
            defaultValue: []
          }
        },
        superTypes: []
      },
      AbnfElement: {
        name: bc.$type,
        properties: {
          primary: {
            name: bc.primary
          },
          repeat: {
            name: bc.repeat,
            optional: !0
          }
        },
        superTypes: []
      },
      AbnfGroup: {
        name: Ah.$type,
        properties: {
          element: {
            name: Ah.element
          }
        },
        superTypes: [un.$type]
      },
      AbnfNumVal: {
        name: Eh.$type,
        properties: {
          value: {
            name: Eh.value
          }
        },
        superTypes: [un.$type]
      },
      AbnfOptionalGroup: {
        name: Ch.$type,
        properties: {
          element: {
            name: Ch.element
          }
        },
        superTypes: [un.$type]
      },
      AbnfPrimary: {
        name: un.$type,
        properties: {},
        superTypes: []
      },
      AbnfRule: {
        name: _c.$type,
        properties: {
          definition: {
            name: _c.definition
          },
          name: {
            name: _c.name
          }
        },
        superTypes: []
      },
      AbnfRuleName: {
        name: bh.$type,
        properties: {
          name: {
            name: bh.name
          }
        },
        superTypes: [un.$type]
      },
      AbnfStringLiteral: {
        name: _h.$type,
        properties: {
          value: {
            name: _h.value
          }
        },
        superTypes: [un.$type]
      },
      Accelerator: {
        name: _l.$type,
        properties: {
          name: {
            name: _l.name
          },
          x: {
            name: _l.x
          },
          y: {
            name: _l.y
          }
        },
        superTypes: []
      },
      Alignment: {
        name: Sc.$type,
        properties: {
          direction: {
            name: Sc.direction
          },
          members: {
            name: Sc.members,
            defaultValue: []
          }
        },
        superTypes: []
      },
      Anchor: {
        name: Sl.$type,
        properties: {
          evolution: {
            name: Sl.evolution
          },
          name: {
            name: Sl.name
          },
          visibility: {
            name: Sl.visibility
          }
        },
        superTypes: []
      },
      Annotation: {
        name: yo.$type,
        properties: {
          number: {
            name: yo.number
          },
          text: {
            name: yo.text
          },
          x: {
            name: yo.x
          },
          y: {
            name: yo.y
          }
        },
        superTypes: []
      },
      Annotations: {
        name: wc.$type,
        properties: {
          x: {
            name: wc.x
          },
          y: {
            name: wc.y
          }
        },
        superTypes: []
      },
      Architecture: {
        name: Ot.$type,
        properties: {
          accDescr: {
            name: Ot.accDescr,
            optional: !0
          },
          accTitle: {
            name: Ot.accTitle,
            optional: !0
          },
          alignments: {
            name: Ot.alignments,
            defaultValue: [],
            optional: !0
          },
          edges: {
            name: Ot.edges,
            defaultValue: [],
            optional: !0
          },
          groups: {
            name: Ot.groups,
            defaultValue: [],
            optional: !0
          },
          junctions: {
            name: Ot.junctions,
            defaultValue: [],
            optional: !0
          },
          services: {
            name: Ot.services,
            defaultValue: [],
            optional: !0
          },
          title: {
            name: Ot.title,
            optional: !0
          }
        },
        superTypes: []
      },
      Axis: {
        name: wl.$type,
        properties: {
          label: {
            name: wl.label,
            optional: !0
          },
          name: {
            name: wl.name
          }
        },
        superTypes: []
      },
      Branch: {
        name: mu.$type,
        properties: {
          name: {
            name: mu.name
          },
          order: {
            name: mu.order
          }
        },
        superTypes: [dn.$type]
      },
      Checkout: {
        name: Sh.$type,
        properties: {
          branch: {
            name: Sh.branch
          }
        },
        superTypes: [dn.$type]
      },
      CherryPicking: {
        name: Pl.$type,
        properties: {
          id: {
            name: Pl.id
          },
          parent: {
            name: Pl.parent
          },
          tags: {
            name: Pl.tags,
            defaultValue: []
          }
        },
        superTypes: [dn.$type]
      },
      ClassDefStatement: {
        name: Pc.$type,
        properties: {
          className: {
            name: Pc.className
          },
          styleText: {
            name: Pc.styleText
          }
        },
        superTypes: []
      },
      Commit: {
        name: wn.$type,
        properties: {
          id: {
            name: wn.id
          },
          message: {
            name: wn.message
          },
          tags: {
            name: wn.tags,
            defaultValue: []
          },
          type: {
            name: wn.type
          }
        },
        superTypes: [dn.$type]
      },
      Common: {
        name: Il.$type,
        properties: {
          accDescr: {
            name: Il.accDescr,
            optional: !0
          },
          accTitle: {
            name: Il.accTitle,
            optional: !0
          },
          title: {
            name: Il.title,
            optional: !0
          }
        },
        superTypes: []
      },
      Component: {
        name: Er.$type,
        properties: {
          decorator: {
            name: Er.decorator,
            optional: !0
          },
          evolution: {
            name: Er.evolution
          },
          inertia: {
            name: Er.inertia,
            defaultValue: !1
          },
          label: {
            name: Er.label,
            optional: !0
          },
          name: {
            name: Er.name
          },
          visibility: {
            name: Er.visibility
          }
        },
        superTypes: []
      },
      Curve: {
        name: kl.$type,
        properties: {
          entries: {
            name: kl.entries,
            defaultValue: []
          },
          label: {
            name: kl.label,
            optional: !0
          },
          name: {
            name: kl.name
          }
        },
        superTypes: []
      },
      Cynefin: {
        name: Dr.$type,
        properties: {
          accDescr: {
            name: Dr.accDescr,
            optional: !0
          },
          accTitle: {
            name: Dr.accTitle,
            optional: !0
          },
          domains: {
            name: Dr.domains,
            defaultValue: [],
            optional: !0
          },
          title: {
            name: Dr.title,
            optional: !0
          },
          transitions: {
            name: Dr.transitions,
            defaultValue: [],
            optional: !0
          }
        },
        superTypes: []
      },
      Deaccelerator: {
        name: Nl.$type,
        properties: {
          name: {
            name: Nl.name
          },
          x: {
            name: Nl.x
          },
          y: {
            name: Nl.y
          }
        },
        superTypes: []
      },
      Decorator: {
        name: wh.$type,
        properties: {
          strategy: {
            name: wh.strategy
          }
        },
        superTypes: []
      },
      Direction: {
        name: cn.$type,
        properties: {
          accDescr: {
            name: cn.accDescr
          },
          accTitle: {
            name: cn.accTitle
          },
          dir: {
            name: cn.dir
          },
          statements: {
            name: cn.statements,
            defaultValue: []
          },
          title: {
            name: cn.title
          }
        },
        superTypes: [xr.$type]
      },
      DomainBlock: {
        name: hu.$type,
        properties: {
          domain: {
            name: hu.domain
          },
          items: {
            name: hu.items,
            defaultValue: [],
            optional: !0
          }
        },
        superTypes: []
      },
      DomainItem: {
        name: td.$type,
        properties: {
          label: {
            name: td.label
          }
        },
        superTypes: []
      },
      EbnfChoice: {
        name: Ph.$type,
        properties: {
          alternatives: {
            name: Ph.alternatives,
            defaultValue: []
          }
        },
        superTypes: []
      },
      EbnfExceptionPostfix: {
        name: Ih.$type,
        properties: {
          except: {
            name: Ih.except
          }
        },
        superTypes: [go.$type]
      },
      EbnfGroup: {
        name: kh.$type,
        properties: {
          element: {
            name: kh.element
          }
        },
        superTypes: [Cr.$type]
      },
      EbnfNonTerminal: {
        name: Nh.$type,
        properties: {
          name: {
            name: Nh.name
          }
        },
        superTypes: [Cr.$type]
      },
      EbnfOneOrMorePostfix: {
        name: Oh.$type,
        properties: {
          operator: {
            name: Oh.operator
          }
        },
        superTypes: [go.$type]
      },
      EbnfOptional: {
        name: Mh.$type,
        properties: {
          element: {
            name: Mh.element
          }
        },
        superTypes: [Cr.$type]
      },
      EbnfOptionalPostfix: {
        name: Lh.$type,
        properties: {
          operator: {
            name: Lh.operator
          }
        },
        superTypes: [go.$type]
      },
      EbnfPostfix: {
        name: go.$type,
        properties: {},
        superTypes: []
      },
      EbnfPrimary: {
        name: Cr.$type,
        properties: {},
        superTypes: []
      },
      EbnfRepetition: {
        name: Dh.$type,
        properties: {
          element: {
            name: Dh.element
          }
        },
        superTypes: [Cr.$type]
      },
      EbnfRule: {
        name: Ic.$type,
        properties: {
          definition: {
            name: Ic.definition
          },
          name: {
            name: Ic.name
          }
        },
        superTypes: []
      },
      EbnfSequence: {
        name: xh.$type,
        properties: {
          elements: {
            name: xh.elements,
            defaultValue: []
          }
        },
        superTypes: []
      },
      EbnfSpecial: {
        name: Gh.$type,
        properties: {
          text: {
            name: Gh.text
          }
        },
        superTypes: [Cr.$type]
      },
      EbnfTerm: {
        name: kc.$type,
        properties: {
          base: {
            name: kc.base
          },
          postfixes: {
            name: kc.postfixes,
            defaultValue: []
          }
        },
        superTypes: []
      },
      EbnfTerminal: {
        name: Fh.$type,
        properties: {
          value: {
            name: Fh.value
          }
        },
        superTypes: [Cr.$type]
      },
      EbnfZeroOrMorePostfix: {
        name: jh.$type,
        properties: {
          operator: {
            name: jh.operator
          }
        },
        superTypes: [go.$type]
      },
      Edge: {
        name: It.$type,
        properties: {
          lhsDir: {
            name: It.lhsDir
          },
          lhsGroup: {
            name: It.lhsGroup,
            defaultValue: !1,
            optional: !0
          },
          lhsId: {
            name: It.lhsId
          },
          lhsInto: {
            name: It.lhsInto,
            defaultValue: !1,
            optional: !0
          },
          rhsDir: {
            name: It.rhsDir
          },
          rhsGroup: {
            name: It.rhsGroup,
            defaultValue: !1,
            optional: !0
          },
          rhsId: {
            name: It.rhsId
          },
          rhsInto: {
            name: It.rhsInto,
            defaultValue: !1,
            optional: !0
          },
          title: {
            name: It.title,
            optional: !0
          }
        },
        superTypes: []
      },
      EmDataEntity: {
        name: fn.$type,
        properties: {
          dataBlockValue: {
            name: fn.dataBlockValue
          },
          dataType: {
            name: fn.dataType,
            optional: !0
          },
          name: {
            name: fn.name
          }
        },
        superTypes: []
      },
      EmFrame: {
        name: br.$type,
        properties: {},
        superTypes: []
      },
      EmGwt: {
        name: vo.$type,
        properties: {
          givenStatements: {
            name: vo.givenStatements,
            defaultValue: []
          },
          sourceFrame: {
            name: vo.sourceFrame,
            referenceType: br.$type
          },
          thenStatements: {
            name: vo.thenStatements,
            defaultValue: []
          },
          whenStatements: {
            name: vo.whenStatements,
            defaultValue: [],
            optional: !0
          }
        },
        superTypes: []
      },
      EmGwtStatement: {
        name: zh.$type,
        properties: {
          entityIdentifier: {
            name: zh.entityIdentifier,
            referenceType: Nc.$type
          }
        },
        superTypes: []
      },
      EmModelEntity: {
        name: Nc.$type,
        properties: {
          name: {
            name: Nc.name
          }
        },
        superTypes: []
      },
      EmNoteEntity: {
        name: Ol.$type,
        properties: {
          dataBlockValue: {
            name: Ol.dataBlockValue
          },
          dataType: {
            name: Ol.dataType,
            optional: !0
          },
          sourceFrame: {
            name: Ol.sourceFrame,
            referenceType: br.$type
          }
        },
        superTypes: []
      },
      EmResetFrame: {
        name: Xt.$type,
        properties: {
          dataInlineValue: {
            name: Xt.dataInlineValue,
            optional: !0
          },
          dataReference: {
            name: Xt.dataReference,
            referenceType: fn.$type,
            optional: !0
          },
          dataType: {
            name: Xt.dataType,
            optional: !0
          },
          entityIdentifier: {
            name: Xt.entityIdentifier
          },
          modelEntityType: {
            name: Xt.modelEntityType
          },
          name: {
            name: Xt.name
          },
          sourceFrames: {
            name: Xt.sourceFrames,
            defaultValue: [],
            referenceType: br.$type,
            optional: !0
          }
        },
        superTypes: [br.$type]
      },
      EmTimeFrame: {
        name: sr.$type,
        properties: {
          dataInlineValue: {
            name: sr.dataInlineValue,
            optional: !0
          },
          dataReference: {
            name: sr.dataReference,
            referenceType: fn.$type,
            optional: !0
          },
          dataType: {
            name: sr.dataType,
            optional: !0
          },
          entityIdentifier: {
            name: sr.entityIdentifier
          },
          modelEntityType: {
            name: sr.modelEntityType
          },
          name: {
            name: sr.name
          },
          sourceFrames: {
            name: sr.sourceFrames,
            defaultValue: [],
            referenceType: br.$type,
            optional: !0
          }
        },
        superTypes: [br.$type]
      },
      Entry: {
        name: Oc.$type,
        properties: {
          axis: {
            name: Oc.axis,
            referenceType: wl.$type,
            optional: !0
          },
          value: {
            name: Oc.value
          }
        },
        superTypes: []
      },
      EventModel: {
        name: Wt.$type,
        properties: {
          accDescr: {
            name: Wt.accDescr,
            optional: !0
          },
          accTitle: {
            name: Wt.accTitle,
            optional: !0
          },
          dataEntities: {
            name: Wt.dataEntities,
            defaultValue: [],
            optional: !0
          },
          frames: {
            name: Wt.frames,
            defaultValue: [],
            optional: !0
          },
          gwtEntities: {
            name: Wt.gwtEntities,
            defaultValue: [],
            optional: !0
          },
          modelEntities: {
            name: Wt.modelEntities,
            defaultValue: [],
            optional: !0
          },
          noteEntities: {
            name: Wt.noteEntities,
            defaultValue: [],
            optional: !0
          },
          title: {
            name: Wt.title,
            optional: !0
          }
        },
        superTypes: []
      },
      Evolution: {
        name: Uh.$type,
        properties: {
          stages: {
            name: Uh.stages,
            defaultValue: []
          }
        },
        superTypes: []
      },
      EvolutionStage: {
        name: Ml.$type,
        properties: {
          boundary: {
            name: Ml.boundary,
            optional: !0
          },
          name: {
            name: Ml.name
          },
          secondName: {
            name: Ml.secondName,
            optional: !0
          }
        },
        superTypes: []
      },
      Evolve: {
        name: Mc.$type,
        properties: {
          component: {
            name: Mc.component
          },
          target: {
            name: Mc.target
          }
        },
        superTypes: []
      },
      GitGraph: {
        name: xr.$type,
        properties: {
          accDescr: {
            name: xr.accDescr
          },
          accTitle: {
            name: xr.accTitle
          },
          statements: {
            name: xr.statements,
            defaultValue: []
          },
          title: {
            name: xr.title
          }
        },
        superTypes: []
      },
      Group: {
        name: To.$type,
        properties: {
          icon: {
            name: To.icon,
            optional: !0
          },
          id: {
            name: To.id
          },
          in: {
            name: To.in
          },
          title: {
            name: To.title,
            optional: !0
          }
        },
        superTypes: []
      },
      Info: {
        name: Fo.$type,
        properties: {
          accDescr: {
            name: Fo.accDescr,
            optional: !0
          },
          accTitle: {
            name: Fo.accTitle,
            optional: !0
          },
          title: {
            name: Fo.title,
            optional: !0
          }
        },
        superTypes: []
      },
      Item: {
        name: $o.$type,
        properties: {
          classSelector: {
            name: $o.classSelector,
            optional: !0
          },
          name: {
            name: $o.name
          }
        },
        superTypes: []
      },
      Junction: {
        name: Lc.$type,
        properties: {
          id: {
            name: Lc.id
          },
          in: {
            name: Lc.in
          }
        },
        superTypes: []
      },
      Label: {
        name: Ro.$type,
        properties: {
          negX: {
            name: Ro.negX,
            defaultValue: !1,
            optional: !0
          },
          negY: {
            name: Ro.negY,
            defaultValue: !1,
            optional: !0
          },
          offsetX: {
            name: Ro.offsetX
          },
          offsetY: {
            name: Ro.offsetY
          }
        },
        superTypes: []
      },
      Leaf: {
        name: Ll.$type,
        properties: {
          classSelector: {
            name: Ll.classSelector,
            optional: !0
          },
          name: {
            name: Ll.name
          },
          value: {
            name: Ll.value
          }
        },
        superTypes: [$o.$type]
      },
      Link: {
        name: _r.$type,
        properties: {
          arrow: {
            name: _r.arrow,
            optional: !0
          },
          from: {
            name: _r.from
          },
          fromPort: {
            name: _r.fromPort,
            optional: !0
          },
          linkLabel: {
            name: _r.linkLabel,
            optional: !0
          },
          to: {
            name: _r.to
          },
          toPort: {
            name: _r.toPort,
            optional: !0
          }
        },
        superTypes: []
      },
      Merge: {
        name: Pn.$type,
        properties: {
          branch: {
            name: Pn.branch
          },
          id: {
            name: Pn.id
          },
          tags: {
            name: Pn.tags,
            defaultValue: []
          },
          type: {
            name: Pn.type
          }
        },
        superTypes: [dn.$type]
      },
      Note: {
        name: Dl.$type,
        properties: {
          evolution: {
            name: Dl.evolution
          },
          text: {
            name: Dl.text
          },
          visibility: {
            name: Dl.visibility
          }
        },
        superTypes: []
      },
      Option: {
        name: Dc.$type,
        properties: {
          name: {
            name: Dc.name
          },
          value: {
            name: Dc.value,
            defaultValue: !1
          }
        },
        superTypes: []
      },
      Packet: {
        name: In.$type,
        properties: {
          accDescr: {
            name: In.accDescr,
            optional: !0
          },
          accTitle: {
            name: In.accTitle,
            optional: !0
          },
          blocks: {
            name: In.blocks,
            defaultValue: [],
            optional: !0
          },
          title: {
            name: In.title,
            optional: !0
          }
        },
        superTypes: []
      },
      PacketBlock: {
        name: kn.$type,
        properties: {
          bits: {
            name: kn.bits
          },
          end: {
            name: kn.end,
            optional: !0
          },
          label: {
            name: kn.label
          },
          start: {
            name: kn.start
          }
        },
        superTypes: []
      },
      PegAny: {
        name: Bh.$type,
        properties: {
          dot: {
            name: Bh.dot
          }
        },
        superTypes: [Ao.$type]
      },
      PegGroup: {
        name: Vh.$type,
        properties: {
          element: {
            name: Vh.element
          }
        },
        superTypes: [Ao.$type]
      },
      PegIdentifier: {
        name: Kh.$type,
        properties: {
          name: {
            name: Kh.name
          }
        },
        superTypes: [Ao.$type]
      },
      PegLiteral: {
        name: Wh.$type,
        properties: {
          value: {
            name: Wh.value
          }
        },
        superTypes: [Ao.$type]
      },
      PegOrderedChoice: {
        name: qh.$type,
        properties: {
          alternatives: {
            name: qh.alternatives,
            defaultValue: []
          }
        },
        superTypes: []
      },
      PegPrefix: {
        name: xc.$type,
        properties: {
          operator: {
            name: xc.operator,
            optional: !0
          },
          suffix: {
            name: xc.suffix
          }
        },
        superTypes: []
      },
      PegPrimary: {
        name: Ao.$type,
        properties: {},
        superTypes: []
      },
      PegRule: {
        name: Gc.$type,
        properties: {
          definition: {
            name: Gc.definition
          },
          name: {
            name: Gc.name
          }
        },
        superTypes: []
      },
      PegSequence: {
        name: Hh.$type,
        properties: {
          elements: {
            name: Hh.elements,
            defaultValue: []
          }
        },
        superTypes: []
      },
      PegSuffix: {
        name: Fc.$type,
        properties: {
          operator: {
            name: Fc.operator,
            optional: !0
          },
          primary: {
            name: Fc.primary
          }
        },
        superTypes: []
      },
      Pie: {
        name: Gr.$type,
        properties: {
          accDescr: {
            name: Gr.accDescr,
            optional: !0
          },
          accTitle: {
            name: Gr.accTitle,
            optional: !0
          },
          sections: {
            name: Gr.sections,
            defaultValue: [],
            optional: !0
          },
          showData: {
            name: Gr.showData,
            defaultValue: !1,
            optional: !0
          },
          title: {
            name: Gr.title,
            optional: !0
          }
        },
        superTypes: []
      },
      PieSection: {
        name: yu.$type,
        properties: {
          label: {
            name: yu.label
          },
          value: {
            name: yu.value
          }
        },
        superTypes: []
      },
      Pipeline: {
        name: jc.$type,
        properties: {
          components: {
            name: jc.components,
            defaultValue: []
          },
          parent: {
            name: jc.parent
          }
        },
        superTypes: []
      },
      PipelineComponent: {
        name: xl.$type,
        properties: {
          evolution: {
            name: xl.evolution
          },
          label: {
            name: xl.label,
            optional: !0
          },
          name: {
            name: xl.name
          }
        },
        superTypes: []
      },
      Radar: {
        name: Sr.$type,
        properties: {
          accDescr: {
            name: Sr.accDescr,
            optional: !0
          },
          accTitle: {
            name: Sr.accTitle,
            optional: !0
          },
          axes: {
            name: Sr.axes,
            defaultValue: [],
            optional: !0
          },
          curves: {
            name: Sr.curves,
            defaultValue: [],
            optional: !0
          },
          options: {
            name: Sr.options,
            defaultValue: [],
            optional: !0
          },
          title: {
            name: Sr.title,
            optional: !0
          }
        },
        superTypes: []
      },
      Railroad: {
        name: Nn.$type,
        properties: {
          accDescr: {
            name: Nn.accDescr,
            optional: !0
          },
          accTitle: {
            name: Nn.accTitle,
            optional: !0
          },
          rules: {
            name: Nn.rules,
            defaultValue: []
          },
          title: {
            name: Nn.title,
            optional: !0
          }
        },
        superTypes: []
      },
      RailroadAbnf: {
        name: On.$type,
        properties: {
          accDescr: {
            name: On.accDescr,
            optional: !0
          },
          accTitle: {
            name: On.accTitle,
            optional: !0
          },
          rules: {
            name: On.rules,
            defaultValue: []
          },
          title: {
            name: On.title,
            optional: !0
          }
        },
        superTypes: []
      },
      RailroadChoiceExpr: {
        name: Yh.$type,
        properties: {
          alternatives: {
            name: Yh.alternatives,
            defaultValue: []
          }
        },
        superTypes: [qt.$type]
      },
      RailroadEbnf: {
        name: Mn.$type,
        properties: {
          accDescr: {
            name: Mn.accDescr,
            optional: !0
          },
          accTitle: {
            name: Mn.accTitle,
            optional: !0
          },
          rules: {
            name: Mn.rules,
            defaultValue: []
          },
          title: {
            name: Mn.title,
            optional: !0
          }
        },
        superTypes: []
      },
      RailroadExpression: {
        name: qt.$type,
        properties: {},
        superTypes: []
      },
      RailroadNonTerminalExpr: {
        name: Xh.$type,
        properties: {
          name: {
            name: Xh.name
          }
        },
        superTypes: [qt.$type]
      },
      RailroadOneOrMoreExpr: {
        name: Jh.$type,
        properties: {
          element: {
            name: Jh.element
          }
        },
        superTypes: [qt.$type]
      },
      RailroadOptionalExpr: {
        name: Zh.$type,
        properties: {
          element: {
            name: Zh.element
          }
        },
        superTypes: [qt.$type]
      },
      RailroadPeg: {
        name: Ln.$type,
        properties: {
          accDescr: {
            name: Ln.accDescr,
            optional: !0
          },
          accTitle: {
            name: Ln.accTitle,
            optional: !0
          },
          rules: {
            name: Ln.rules,
            defaultValue: []
          },
          title: {
            name: Ln.title,
            optional: !0
          }
        },
        superTypes: []
      },
      RailroadRule: {
        name: zc.$type,
        properties: {
          definition: {
            name: zc.definition
          },
          name: {
            name: zc.name
          }
        },
        superTypes: []
      },
      RailroadSequenceExpr: {
        name: Qh.$type,
        properties: {
          elements: {
            name: Qh.elements,
            defaultValue: []
          }
        },
        superTypes: [qt.$type]
      },
      RailroadSpecialExpr: {
        name: ey.$type,
        properties: {
          text: {
            name: ey.text
          }
        },
        superTypes: [qt.$type]
      },
      RailroadTerminalExpr: {
        name: ty.$type,
        properties: {
          value: {
            name: ty.value
          }
        },
        superTypes: [qt.$type]
      },
      RailroadZeroOrMoreExpr: {
        name: ry.$type,
        properties: {
          element: {
            name: ry.element
          }
        },
        superTypes: [qt.$type]
      },
      Section: {
        name: Uc.$type,
        properties: {
          classSelector: {
            name: Uc.classSelector,
            optional: !0
          },
          name: {
            name: Uc.name
          }
        },
        superTypes: [$o.$type]
      },
      Service: {
        name: pn.$type,
        properties: {
          icon: {
            name: pn.icon,
            optional: !0
          },
          iconText: {
            name: pn.iconText,
            optional: !0
          },
          id: {
            name: pn.id
          },
          in: {
            name: pn.in
          },
          title: {
            name: pn.title,
            optional: !0
          }
        },
        superTypes: []
      },
      Size: {
        name: Bc.$type,
        properties: {
          height: {
            name: Bc.height
          },
          width: {
            name: Bc.width
          }
        },
        superTypes: []
      },
      Statement: {
        name: dn.$type,
        properties: {},
        superTypes: []
      },
      Transition: {
        name: jo.$type,
        properties: {
          from: {
            name: jo.from
          },
          label: {
            name: jo.label
          },
          to: {
            name: jo.to
          }
        },
        superTypes: []
      },
      TreeNode: {
        name: mn.$type,
        properties: {
          classAnnotation: {
            name: mn.classAnnotation,
            optional: !0
          },
          descAnnotation: {
            name: mn.descAnnotation,
            optional: !0
          },
          iconAnnotation: {
            name: mn.iconAnnotation,
            optional: !0
          },
          indent: {
            name: mn.indent,
            optional: !0
          },
          name: {
            name: mn.name
          }
        },
        superTypes: []
      },
      TreeView: {
        name: Eo.$type,
        properties: {
          accDescr: {
            name: Eo.accDescr,
            optional: !0
          },
          accTitle: {
            name: Eo.accTitle,
            optional: !0
          },
          nodes: {
            name: Eo.nodes,
            defaultValue: []
          },
          title: {
            name: Eo.title,
            optional: !0
          }
        },
        superTypes: []
      },
      Treemap: {
        name: Dn.$type,
        properties: {
          accDescr: {
            name: Dn.accDescr,
            optional: !0
          },
          accTitle: {
            name: Dn.accTitle,
            optional: !0
          },
          title: {
            name: Dn.title,
            optional: !0
          },
          TreemapRows: {
            name: Dn.TreemapRows,
            defaultValue: []
          }
        },
        superTypes: []
      },
      TreemapRow: {
        name: Vc.$type,
        properties: {
          indent: {
            name: Vc.indent,
            optional: !0
          },
          item: {
            name: Vc.item
          }
        },
        superTypes: []
      },
      Wardley: {
        name: Ue.$type,
        properties: {
          accDescr: {
            name: Ue.accDescr,
            optional: !0
          },
          accelerators: {
            name: Ue.accelerators,
            defaultValue: [],
            optional: !0
          },
          accTitle: {
            name: Ue.accTitle,
            optional: !0
          },
          anchors: {
            name: Ue.anchors,
            defaultValue: [],
            optional: !0
          },
          annotation: {
            name: Ue.annotation,
            defaultValue: [],
            optional: !0
          },
          annotations: {
            name: Ue.annotations,
            defaultValue: [],
            optional: !0
          },
          components: {
            name: Ue.components,
            defaultValue: [],
            optional: !0
          },
          deaccelerators: {
            name: Ue.deaccelerators,
            defaultValue: [],
            optional: !0
          },
          evolution: {
            name: Ue.evolution,
            optional: !0
          },
          evolves: {
            name: Ue.evolves,
            defaultValue: [],
            optional: !0
          },
          links: {
            name: Ue.links,
            defaultValue: [],
            optional: !0
          },
          notes: {
            name: Ue.notes,
            defaultValue: [],
            optional: !0
          },
          pipelines: {
            name: Ue.pipelines,
            defaultValue: [],
            optional: !0
          },
          size: {
            name: Ue.size,
            optional: !0
          },
          title: {
            name: Ue.title,
            optional: !0
          }
        },
        superTypes: []
      }
    };
  }
}, s(Ji, "MermaidAstReflection"), Ji), Ne = new EE(), ny, tk = /* @__PURE__ */ s(() => ny ?? (ny = Xe(`{"$type":"Grammar","isDeclared":true,"name":"ArchitectureGrammar","imports":[],"rules":[{"$type":"ParserRule","entry":true,"name":"Architecture","definition":{"$type":"Group","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@24"},"arguments":[],"cardinality":"*"},{"$type":"Keyword","value":"architecture-beta"},{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@24"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@14"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@1"},"arguments":[]}],"cardinality":"*"}]},"fragment":false,"parameters":[]},{"$type":"ParserRule","fragment":true,"name":"Statement","definition":{"$type":"Alternatives","elements":[{"$type":"Assignment","feature":"groups","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@5"},"arguments":[]}},{"$type":"Assignment","feature":"services","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@6"},"arguments":[]}},{"$type":"Assignment","feature":"junctions","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@7"},"arguments":[]}},{"$type":"Assignment","feature":"edges","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@8"},"arguments":[]}},{"$type":"Assignment","feature":"alignments","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@9"},"arguments":[]}}]},"entry":false,"parameters":[]},{"$type":"ParserRule","fragment":true,"name":"LeftPort","definition":{"$type":"Group","elements":[{"$type":"Keyword","value":":"},{"$type":"Assignment","feature":"lhsDir","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@10"},"arguments":[]}}]},"entry":false,"parameters":[]},{"$type":"ParserRule","fragment":true,"name":"RightPort","definition":{"$type":"Group","elements":[{"$type":"Assignment","feature":"rhsDir","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@10"},"arguments":[]}},{"$type":"Keyword","value":":"}]},"entry":false,"parameters":[]},{"$type":"ParserRule","fragment":true,"name":"Arrow","definition":{"$type":"Group","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@2"},"arguments":[]},{"$type":"Assignment","feature":"lhsInto","operator":"?=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@12"},"arguments":[]},"cardinality":"?"},{"$type":"Alternatives","elements":[{"$type":"Keyword","value":"--"},{"$type":"Group","elements":[{"$type":"Keyword","value":"-"},{"$type":"Assignment","feature":"title","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@30"},"arguments":[]}},{"$type":"Keyword","value":"-"}]}]},{"$type":"Assignment","feature":"rhsInto","operator":"?=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@12"},"arguments":[]},"cardinality":"?"},{"$type":"RuleCall","rule":{"$ref":"#/rules@3"},"arguments":[]}]},"entry":false,"parameters":[]},{"$type":"ParserRule","name":"Group","definition":{"$type":"Group","elements":[{"$type":"Keyword","value":"group"},{"$type":"Assignment","feature":"id","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@23"},"arguments":[]}},{"$type":"Assignment","feature":"icon","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@29"},"arguments":[]},"cardinality":"?"},{"$type":"Assignment","feature":"title","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@30"},"arguments":[]},"cardinality":"?"},{"$type":"Group","elements":[{"$type":"Keyword","value":"in"},{"$type":"Assignment","feature":"in","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@23"},"arguments":[]}}],"cardinality":"?"},{"$type":"RuleCall","rule":{"$ref":"#/rules@13"},"arguments":[]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"Service","definition":{"$type":"Group","elements":[{"$type":"Keyword","value":"service"},{"$type":"Assignment","feature":"id","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@23"},"arguments":[]}},{"$type":"Alternatives","elements":[{"$type":"Assignment","feature":"iconText","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@22"},"arguments":[]}},{"$type":"Assignment","feature":"icon","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@29"},"arguments":[]}}],"cardinality":"?"},{"$type":"Assignment","feature":"title","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@30"},"arguments":[]},"cardinality":"?"},{"$type":"Group","elements":[{"$type":"Keyword","value":"in"},{"$type":"Assignment","feature":"in","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@23"},"arguments":[]}}],"cardinality":"?"},{"$type":"RuleCall","rule":{"$ref":"#/rules@13"},"arguments":[]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"Junction","definition":{"$type":"Group","elements":[{"$type":"Keyword","value":"junction"},{"$type":"Assignment","feature":"id","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@23"},"arguments":[]}},{"$type":"Group","elements":[{"$type":"Keyword","value":"in"},{"$type":"Assignment","feature":"in","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@23"},"arguments":[]}}],"cardinality":"?"},{"$type":"RuleCall","rule":{"$ref":"#/rules@13"},"arguments":[]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"Edge","definition":{"$type":"Group","elements":[{"$type":"Assignment","feature":"lhsId","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@23"},"arguments":[]}},{"$type":"Assignment","feature":"lhsGroup","operator":"?=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@11"},"arguments":[]},"cardinality":"?"},{"$type":"RuleCall","rule":{"$ref":"#/rules@4"},"arguments":[]},{"$type":"Assignment","feature":"rhsId","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@23"},"arguments":[]}},{"$type":"Assignment","feature":"rhsGroup","operator":"?=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@11"},"arguments":[]},"cardinality":"?"},{"$type":"RuleCall","rule":{"$ref":"#/rules@13"},"arguments":[]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"Alignment","definition":{"$type":"Group","elements":[{"$type":"Keyword","value":"align"},{"$type":"Assignment","feature":"direction","operator":"=","terminal":{"$type":"Alternatives","elements":[{"$type":"Keyword","value":"row"},{"$type":"Keyword","value":"column"}]}},{"$type":"Assignment","feature":"members","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@23"},"arguments":[]}},{"$type":"Assignment","feature":"members","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@23"},"arguments":[]},"cardinality":"+"},{"$type":"RuleCall","rule":{"$ref":"#/rules@13"},"arguments":[]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"TerminalRule","name":"ARROW_DIRECTION","definition":{"$type":"TerminalAlternatives","elements":[{"$type":"TerminalAlternatives","elements":[{"$type":"TerminalAlternatives","elements":[{"$type":"CharacterRange","left":{"$type":"Keyword","value":"L"},"parenthesized":false},{"$type":"CharacterRange","left":{"$type":"Keyword","value":"R"},"parenthesized":false}],"parenthesized":false},{"$type":"CharacterRange","left":{"$type":"Keyword","value":"T"},"parenthesized":false}],"parenthesized":false},{"$type":"CharacterRange","left":{"$type":"Keyword","value":"B"},"parenthesized":false}],"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ARROW_GROUP","definition":{"$type":"RegexToken","regex":"/\\\\{group\\\\}/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ARROW_INTO","definition":{"$type":"RegexToken","regex":"/<|>/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"ParserRule","name":"EOL","dataType":"string","definition":{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@24"},"arguments":[],"cardinality":"+"},{"$type":"EndOfFile"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","fragment":true,"name":"TitleAndAccessibilities","definition":{"$type":"Group","elements":[{"$type":"Alternatives","elements":[{"$type":"Assignment","feature":"accDescr","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@16"},"arguments":[]}},{"$type":"Assignment","feature":"accTitle","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@17"},"arguments":[]}},{"$type":"Assignment","feature":"title","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@18"},"arguments":[]}}]},{"$type":"RuleCall","rule":{"$ref":"#/rules@13"},"arguments":[]}],"cardinality":"+"},"entry":false,"parameters":[]},{"$type":"TerminalRule","name":"BOOLEAN","type":{"$type":"ReturnType","name":"boolean"},"definition":{"$type":"TerminalAlternatives","elements":[{"$type":"CharacterRange","left":{"$type":"Keyword","value":"true"},"parenthesized":false},{"$type":"CharacterRange","left":{"$type":"Keyword","value":"false"},"parenthesized":false}],"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ACC_DESCR","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*accDescr(?:[\\\\t ]*:([^\\\\n\\\\r]*?(?=%%)|[^\\\\n\\\\r]*)|\\\\s*{([^}]*)})/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ACC_TITLE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*accTitle[\\\\t ]*:(?:[^\\\\n\\\\r]*?(?=%%)|[^\\\\n\\\\r]*)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"TITLE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*title(?:[\\\\t ][^\\\\n\\\\r]*?(?=%%)|[\\\\t ][^\\\\n\\\\r]*|)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"FLOAT","type":{"$type":"ReturnType","name":"number"},"definition":{"$type":"RegexToken","regex":"/[0-9]+\\\\.[0-9]+(?!\\\\.)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"INT","type":{"$type":"ReturnType","name":"number"},"definition":{"$type":"RegexToken","regex":"/0|[1-9][0-9]*(?!\\\\.)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"NUMBER","type":{"$type":"ReturnType","name":"number"},"definition":{"$type":"TerminalAlternatives","elements":[{"$type":"TerminalRuleCall","rule":{"$ref":"#/rules@19"},"parenthesized":false},{"$type":"TerminalRuleCall","rule":{"$ref":"#/rules@20"},"parenthesized":false}],"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"STRING","type":{"$type":"ReturnType","name":"string"},"definition":{"$type":"RegexToken","regex":"/\\"([^\\"\\\\\\\\]|\\\\\\\\.)*\\"|'([^'\\\\\\\\]|\\\\\\\\.)*'/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ID","type":{"$type":"ReturnType","name":"string"},"definition":{"$type":"RegexToken","regex":"/[\\\\w]([-\\\\w]*\\\\w)?/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"NEWLINE","definition":{"$type":"RegexToken","regex":"/\\\\r?\\\\n/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","hidden":true,"name":"WHITESPACE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]+/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"YAML","definition":{"$type":"RegexToken","regex":"/---[\\\\t ]*\\\\r?\\\\n(?:[\\\\S\\\\s]*?\\\\r?\\\\n)?---(?:\\\\r?\\\\n|(?!\\\\S))/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"DIRECTIVE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*%%{[\\\\S\\\\s]*?}%%(?:\\\\r?\\\\n|(?!\\\\S))/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"SINGLE_LINE_COMMENT","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*%%[^\\\\n\\\\r]*/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","name":"ARCH_ICON","definition":{"$type":"RegexToken","regex":"/\\\\([\\\\w-:]+\\\\)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ARCH_TITLE","definition":{"$type":"RegexToken","regex":"/\\\\[(?:\\"([^\\"\\\\\\\\]|\\\\\\\\.)*\\"|'([^'\\\\\\\\]|\\\\\\\\.)*'|[^\\\\[\\\\]\\\\r\\\\n]+)\\\\]/","parenthesized":false},"fragment":false,"hidden":false}],"interfaces":[],"types":[]}`)), "ArchitectureGrammarGrammar"), ay, rk = /* @__PURE__ */ s(() => ay ?? (ay = Xe(`{"$type":"Grammar","isDeclared":true,"name":"CynefinGrammar","imports":[],"rules":[{"$type":"ParserRule","entry":true,"name":"Cynefin","definition":{"$type":"Group","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@16"},"arguments":[],"cardinality":"*"},{"$type":"Alternatives","elements":[{"$type":"Keyword","value":"cynefin-beta"},{"$type":"Keyword","value":"cynefin-beta:"}]},{"$type":"RuleCall","rule":{"$ref":"#/rules@16"},"arguments":[],"cardinality":"*"},{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@6"},"arguments":[]},{"$type":"Assignment","feature":"domains","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@1"},"arguments":[]}},{"$type":"Assignment","feature":"transitions","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@3"},"arguments":[]}},{"$type":"RuleCall","rule":{"$ref":"#/rules@16"},"arguments":[]}],"cardinality":"*"}]},"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"DomainBlock","definition":{"$type":"Group","elements":[{"$type":"Assignment","feature":"domain","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@4"},"arguments":[]}},{"$type":"RuleCall","rule":{"$ref":"#/rules@16"},"arguments":[],"cardinality":"*"},{"$type":"Group","elements":[{"$type":"Assignment","feature":"items","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@2"},"arguments":[]}},{"$type":"RuleCall","rule":{"$ref":"#/rules@16"},"arguments":[],"cardinality":"*"}],"cardinality":"*"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"DomainItem","definition":{"$type":"Assignment","feature":"label","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@14"},"arguments":[]}},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"Transition","definition":{"$type":"Group","elements":[{"$type":"Assignment","feature":"from","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@4"},"arguments":[]}},{"$type":"Keyword","value":"-->"},{"$type":"Assignment","feature":"to","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@4"},"arguments":[]}},{"$type":"Group","elements":[{"$type":"Keyword","value":":"},{"$type":"Assignment","feature":"label","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@14"},"arguments":[]}}],"cardinality":"?"},{"$type":"RuleCall","rule":{"$ref":"#/rules@5"},"arguments":[]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"TerminalRule","name":"DOMAIN_NAME","type":{"$type":"ReturnType","name":"string"},"definition":{"$type":"TerminalAlternatives","elements":[{"$type":"TerminalAlternatives","elements":[{"$type":"TerminalAlternatives","elements":[{"$type":"TerminalAlternatives","elements":[{"$type":"CharacterRange","left":{"$type":"Keyword","value":"complex"},"parenthesized":false},{"$type":"CharacterRange","left":{"$type":"Keyword","value":"complicated"},"parenthesized":false}],"parenthesized":false},{"$type":"CharacterRange","left":{"$type":"Keyword","value":"clear"},"parenthesized":false}],"parenthesized":false},{"$type":"CharacterRange","left":{"$type":"Keyword","value":"chaotic"},"parenthesized":false}],"parenthesized":false},{"$type":"CharacterRange","left":{"$type":"Keyword","value":"confusion"},"parenthesized":false}],"parenthesized":false},"fragment":false,"hidden":false},{"$type":"ParserRule","name":"EOL","dataType":"string","definition":{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@16"},"arguments":[],"cardinality":"+"},{"$type":"EndOfFile"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","fragment":true,"name":"TitleAndAccessibilities","definition":{"$type":"Group","elements":[{"$type":"Alternatives","elements":[{"$type":"Assignment","feature":"accDescr","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@8"},"arguments":[]}},{"$type":"Assignment","feature":"accTitle","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@9"},"arguments":[]}},{"$type":"Assignment","feature":"title","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@10"},"arguments":[]}}]},{"$type":"RuleCall","rule":{"$ref":"#/rules@5"},"arguments":[]}],"cardinality":"+"},"entry":false,"parameters":[]},{"$type":"TerminalRule","name":"BOOLEAN","type":{"$type":"ReturnType","name":"boolean"},"definition":{"$type":"TerminalAlternatives","elements":[{"$type":"CharacterRange","left":{"$type":"Keyword","value":"true"},"parenthesized":false},{"$type":"CharacterRange","left":{"$type":"Keyword","value":"false"},"parenthesized":false}],"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ACC_DESCR","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*accDescr(?:[\\\\t ]*:([^\\\\n\\\\r]*?(?=%%)|[^\\\\n\\\\r]*)|\\\\s*{([^}]*)})/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ACC_TITLE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*accTitle[\\\\t ]*:(?:[^\\\\n\\\\r]*?(?=%%)|[^\\\\n\\\\r]*)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"TITLE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*title(?:[\\\\t ][^\\\\n\\\\r]*?(?=%%)|[\\\\t ][^\\\\n\\\\r]*|)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"FLOAT","type":{"$type":"ReturnType","name":"number"},"definition":{"$type":"RegexToken","regex":"/[0-9]+\\\\.[0-9]+(?!\\\\.)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"INT","type":{"$type":"ReturnType","name":"number"},"definition":{"$type":"RegexToken","regex":"/0|[1-9][0-9]*(?!\\\\.)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"NUMBER","type":{"$type":"ReturnType","name":"number"},"definition":{"$type":"TerminalAlternatives","elements":[{"$type":"TerminalRuleCall","rule":{"$ref":"#/rules@11"},"parenthesized":false},{"$type":"TerminalRuleCall","rule":{"$ref":"#/rules@12"},"parenthesized":false}],"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"STRING","type":{"$type":"ReturnType","name":"string"},"definition":{"$type":"RegexToken","regex":"/\\"([^\\"\\\\\\\\]|\\\\\\\\.)*\\"|'([^'\\\\\\\\]|\\\\\\\\.)*'/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ID","type":{"$type":"ReturnType","name":"string"},"definition":{"$type":"RegexToken","regex":"/[\\\\w]([-\\\\w]*\\\\w)?/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"NEWLINE","definition":{"$type":"RegexToken","regex":"/\\\\r?\\\\n/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","hidden":true,"name":"WHITESPACE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]+/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"YAML","definition":{"$type":"RegexToken","regex":"/---[\\\\t ]*\\\\r?\\\\n(?:[\\\\S\\\\s]*?\\\\r?\\\\n)?---(?:\\\\r?\\\\n|(?!\\\\S))/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"DIRECTIVE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*%%{[\\\\S\\\\s]*?}%%(?:\\\\r?\\\\n|(?!\\\\S))/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"SINGLE_LINE_COMMENT","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*%%[^\\\\n\\\\r]*/","parenthesized":false},"fragment":false}],"interfaces":[],"types":[]}`)), "CynefinGrammarGrammar"), iy, nk = /* @__PURE__ */ s(() => iy ?? (iy = Xe('{"$type":"Grammar","isDeclared":true,"name":"EventModeling","interfaces":[{"$type":"Interface","name":"Common","attributes":[{"$type":"TypeAttribute","name":"accDescr","isOptional":true,"type":{"$type":"SimpleType","primitiveType":"string"}},{"$type":"TypeAttribute","name":"accTitle","isOptional":true,"type":{"$type":"SimpleType","primitiveType":"string"}},{"$type":"TypeAttribute","name":"title","isOptional":true,"type":{"$type":"SimpleType","primitiveType":"string"}}],"superTypes":[]}],"rules":[{"$type":"ParserRule","entry":true,"name":"EventModel","definition":{"$type":"Group","elements":[{"$type":"Keyword","value":"eventmodeling"},{"$type":"Alternatives","elements":[{"$type":"Assignment","feature":"accDescr","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@20"},"arguments":[]}},{"$type":"Assignment","feature":"accTitle","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@21"},"arguments":[]}},{"$type":"Assignment","feature":"title","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@22"},"arguments":[]}},{"$type":"Assignment","feature":"modelEntities","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@9"},"arguments":[]}},{"$type":"Assignment","feature":"frames","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@8"},"arguments":[]}},{"$type":"Assignment","feature":"dataEntities","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@10"},"arguments":[]}},{"$type":"Assignment","feature":"noteEntities","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@11"},"arguments":[]}},{"$type":"Assignment","feature":"gwtEntities","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@12"},"arguments":[]}}],"cardinality":"*"}]},"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"EmModelEntityType","dataType":"string","definition":{"$type":"Alternatives","elements":[{"$type":"Keyword","value":"rmo"},{"$type":"Keyword","value":"readmodel"},{"$type":"Keyword","value":"ui"},{"$type":"Keyword","value":"cmd"},{"$type":"Keyword","value":"command"},{"$type":"Keyword","value":"evt"},{"$type":"Keyword","value":"event"},{"$type":"Keyword","value":"pcr"},{"$type":"Keyword","value":"processor"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"EmDataType","dataType":"string","definition":{"$type":"Alternatives","elements":[{"$type":"Keyword","value":"json"},{"$type":"Keyword","value":"jsobj"},{"$type":"Keyword","value":"figma"},{"$type":"Keyword","value":"salt"},{"$type":"Keyword","value":"uri"},{"$type":"Keyword","value":"md"},{"$type":"Keyword","value":"html"},{"$type":"Keyword","value":"text"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","fragment":true,"name":"EmDataInline","definition":{"$type":"Group","elements":[{"$type":"Group","elements":[{"$type":"Keyword","value":"`"},{"$type":"Assignment","feature":"dataType","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@2"},"arguments":[]}},{"$type":"Keyword","value":"`"}],"cardinality":"?"},{"$type":"Assignment","feature":"dataInlineValue","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@18"},"arguments":[]}}]},"entry":false,"parameters":[]},{"$type":"ParserRule","fragment":true,"name":"EmDataBlock","definition":{"$type":"Group","elements":[{"$type":"Group","elements":[{"$type":"Keyword","value":"`"},{"$type":"Assignment","feature":"dataType","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@2"},"arguments":[]}},{"$type":"Keyword","value":"`"}],"cardinality":"?"},{"$type":"Assignment","feature":"dataBlockValue","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@19"},"arguments":[]}}]},"entry":false,"parameters":[]},{"$type":"ParserRule","name":"QualifiedName","dataType":"string","definition":{"$type":"Group","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@14"},"arguments":[]},{"$type":"Group","elements":[{"$type":"Keyword","value":"."},{"$type":"RuleCall","rule":{"$ref":"#/rules@14"},"arguments":[]}],"cardinality":"*"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"EmTimeFrame","definition":{"$type":"Group","elements":[{"$type":"Alternatives","elements":[{"$type":"Keyword","value":"tf"},{"$type":"Keyword","value":"timeframe"}]},{"$type":"Assignment","feature":"name","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@15"},"arguments":[]}},{"$type":"Assignment","feature":"modelEntityType","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@1"},"arguments":[]}},{"$type":"Assignment","feature":"entityIdentifier","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@5"},"arguments":[]}},{"$type":"Group","elements":[{"$type":"Keyword","value":"->>"},{"$type":"Assignment","feature":"sourceFrames","operator":"+=","terminal":{"$type":"CrossReference","type":{"$ref":"#/rules@8"},"terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@15"},"arguments":[]},"deprecatedSyntax":false,"isMulti":false}}],"cardinality":"*"},{"$type":"Group","elements":[{"$type":"Keyword","value":"[["},{"$type":"Assignment","feature":"dataReference","operator":"=","terminal":{"$type":"CrossReference","type":{"$ref":"#/rules@10"},"terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@14"},"arguments":[]},"deprecatedSyntax":false,"isMulti":false}},{"$type":"Keyword","value":"]]"}],"cardinality":"?"},{"$type":"RuleCall","rule":{"$ref":"#/rules@3"},"arguments":[],"cardinality":"?"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"EmResetFrame","definition":{"$type":"Group","elements":[{"$type":"Alternatives","elements":[{"$type":"Keyword","value":"rf"},{"$type":"Keyword","value":"resetframe"}]},{"$type":"Assignment","feature":"name","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@15"},"arguments":[]}},{"$type":"Assignment","feature":"modelEntityType","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@1"},"arguments":[]}},{"$type":"Assignment","feature":"entityIdentifier","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@5"},"arguments":[]}},{"$type":"Group","elements":[{"$type":"Keyword","value":"->>"},{"$type":"Assignment","feature":"sourceFrames","operator":"+=","terminal":{"$type":"CrossReference","type":{"$ref":"#/rules@8"},"terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@15"},"arguments":[]},"deprecatedSyntax":false,"isMulti":false}}],"cardinality":"*"},{"$type":"Group","elements":[{"$type":"Keyword","value":"[["},{"$type":"Assignment","feature":"dataReference","operator":"=","terminal":{"$type":"CrossReference","type":{"$ref":"#/rules@10"},"terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@14"},"arguments":[]},"deprecatedSyntax":false,"isMulti":false}},{"$type":"Keyword","value":"]]"}],"cardinality":"?"},{"$type":"RuleCall","rule":{"$ref":"#/rules@3"},"arguments":[],"cardinality":"?"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"EmFrame","definition":{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@6"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@7"},"arguments":[]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"EmModelEntity","definition":{"$type":"Group","elements":[{"$type":"Keyword","value":"entity"},{"$type":"Assignment","feature":"name","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@5"},"arguments":[]}}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"EmDataEntity","definition":{"$type":"Group","elements":[{"$type":"Keyword","value":"data"},{"$type":"Assignment","feature":"name","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@14"},"arguments":[]}},{"$type":"RuleCall","rule":{"$ref":"#/rules@4"},"arguments":[]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"EmNoteEntity","definition":{"$type":"Group","elements":[{"$type":"Keyword","value":"note"},{"$type":"Assignment","feature":"sourceFrame","operator":"=","terminal":{"$type":"CrossReference","type":{"$ref":"#/rules@8"},"terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@15"},"arguments":[]},"deprecatedSyntax":false,"isMulti":false}},{"$type":"RuleCall","rule":{"$ref":"#/rules@4"},"arguments":[]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"EmGwt","definition":{"$type":"Group","elements":[{"$type":"Keyword","value":"gwt"},{"$type":"Assignment","feature":"sourceFrame","operator":"=","terminal":{"$type":"CrossReference","type":{"$ref":"#/rules@8"},"terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@15"},"arguments":[]},"deprecatedSyntax":false,"isMulti":false}},{"$type":"Keyword","value":"given"},{"$type":"Assignment","feature":"givenStatements","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@13"},"arguments":[]},"cardinality":"+"},{"$type":"Group","elements":[{"$type":"Keyword","value":"when"},{"$type":"Assignment","feature":"whenStatements","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@13"},"arguments":[]},"cardinality":"+"}],"cardinality":"?"},{"$type":"Keyword","value":"then"},{"$type":"Assignment","feature":"thenStatements","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@13"},"arguments":[]},"cardinality":"+"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"EmGwtStatement","definition":{"$type":"Group","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@1"},"arguments":[]},{"$type":"Assignment","feature":"entityIdentifier","operator":"=","terminal":{"$type":"CrossReference","type":{"$ref":"#/rules@9"},"terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@14"},"arguments":[]},"deprecatedSyntax":false,"isMulti":false}}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"EM_EID","dataType":"string","definition":{"$type":"RuleCall","rule":{"$ref":"#/rules@16"},"arguments":[]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"EM_FI","dataType":"string","definition":{"$type":"RuleCall","rule":{"$ref":"#/rules@17"},"arguments":[]},"entry":false,"fragment":false,"parameters":[]},{"$type":"TerminalRule","name":"EM_ID","definition":{"$type":"RegexToken","regex":"/[_a-zA-Z][\\\\w_]*/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"EM_FID","definition":{"$type":"RegexToken","regex":"/\\\\d{1,3}/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"EM_DATA_INLINE","definition":{"$type":"RegexToken","regex":"/\\\\{(.*)\\\\}|\\"(.*)\\"|\'(.*)\'/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"EM_DATA_BLOCK","definition":{"$type":"RegexToken","regex":"/\\\\{[\\\\t ]*\\\\r?\\\\n(?:[\\\\S\\\\s]*?\\\\r?\\\\n)?\\\\}(?:\\\\r?\\\\n|(?!\\\\S))/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"EM_ACC_DESCR","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*accDescr(?:[\\\\t ]*:([^\\\\n\\\\r]*?(?=%%)|[^\\\\n\\\\r]*)|\\\\s*{([^}]*)})/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"EM_ACC_TITLE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*accTitle[\\\\t ]*:(?:[^\\\\n\\\\r]*?(?=%%)|[^\\\\n\\\\r]*)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"EM_TITLE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*title(?:[\\\\t ][^\\\\n\\\\r]*?(?=%%)|[\\\\t ][^\\\\n\\\\r]*|)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","hidden":true,"name":"EM_WS","definition":{"$type":"RegexToken","regex":"/\\\\s+/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"EM_YAML","definition":{"$type":"RegexToken","regex":"/---[\\\\t ]*\\\\r?\\\\n(?:[\\\\S\\\\s]*?\\\\r?\\\\n)?---(?:\\\\r?\\\\n|(?!\\\\S))/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"EM_DIRECTIVE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*%%{[\\\\S\\\\s]*?}%%(?:\\\\r?\\\\n|(?!\\\\S))/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"EM_SINGLE_LINE_COMMENT","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*%%[^\\\\n\\\\r]*/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"EM_ML_COMMENT","definition":{"$type":"RegexToken","regex":"/\\\\/\\\\*[\\\\s\\\\S]*?\\\\*\\\\//","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"EM_SL_COMMENT","definition":{"$type":"RegexToken","regex":"/\\\\/\\\\/[^\\\\n\\\\r]*/","parenthesized":false},"fragment":false}],"imports":[],"types":[]}')), "EventModelingGrammar"), sy, ak = /* @__PURE__ */ s(() => sy ?? (sy = Xe(`{"$type":"Grammar","isDeclared":true,"name":"GitGraphGrammar","imports":[],"rules":[{"$type":"ParserRule","entry":true,"name":"GitGraph","definition":{"$type":"Group","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@19"},"arguments":[],"cardinality":"*"},{"$type":"Alternatives","elements":[{"$type":"Keyword","value":"gitGraph"},{"$type":"Group","elements":[{"$type":"Keyword","value":"gitGraph"},{"$type":"Keyword","value":":"}]},{"$type":"Keyword","value":"gitGraph:"},{"$type":"Group","elements":[{"$type":"Keyword","value":"gitGraph"},{"$type":"RuleCall","rule":{"$ref":"#/rules@2"},"arguments":[]},{"$type":"Keyword","value":":"}]}]},{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@19"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@9"},"arguments":[]},{"$type":"Assignment","feature":"statements","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@1"},"arguments":[]}}],"cardinality":"*"}]},"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"Statement","definition":{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@3"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@4"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@5"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@6"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@7"},"arguments":[]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"Direction","definition":{"$type":"Assignment","feature":"dir","operator":"=","terminal":{"$type":"Alternatives","elements":[{"$type":"Keyword","value":"LR"},{"$type":"Keyword","value":"TB"},{"$type":"Keyword","value":"BT"}]}},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"Commit","definition":{"$type":"Group","elements":[{"$type":"Keyword","value":"commit"},{"$type":"Alternatives","elements":[{"$type":"Group","elements":[{"$type":"Keyword","value":"id:"},{"$type":"Assignment","feature":"id","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@17"},"arguments":[]}}]},{"$type":"Group","elements":[{"$type":"Keyword","value":"msg:","cardinality":"?"},{"$type":"Assignment","feature":"message","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@17"},"arguments":[]}}]},{"$type":"Group","elements":[{"$type":"Keyword","value":"tag:"},{"$type":"Assignment","feature":"tags","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@17"},"arguments":[]}}]},{"$type":"Group","elements":[{"$type":"Keyword","value":"type:"},{"$type":"Assignment","feature":"type","operator":"=","terminal":{"$type":"Alternatives","elements":[{"$type":"Keyword","value":"NORMAL"},{"$type":"Keyword","value":"REVERSE"},{"$type":"Keyword","value":"HIGHLIGHT"}]}}]}],"cardinality":"*"},{"$type":"RuleCall","rule":{"$ref":"#/rules@8"},"arguments":[]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"Branch","definition":{"$type":"Group","elements":[{"$type":"Keyword","value":"branch"},{"$type":"Assignment","feature":"name","operator":"=","terminal":{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@24"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@17"},"arguments":[]}]}},{"$type":"Group","elements":[{"$type":"Keyword","value":"order:"},{"$type":"Assignment","feature":"order","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@15"},"arguments":[]}}],"cardinality":"?"},{"$type":"RuleCall","rule":{"$ref":"#/rules@8"},"arguments":[]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"Merge","definition":{"$type":"Group","elements":[{"$type":"Keyword","value":"merge"},{"$type":"Assignment","feature":"branch","operator":"=","terminal":{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@24"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@17"},"arguments":[]}]}},{"$type":"Alternatives","elements":[{"$type":"Group","elements":[{"$type":"Keyword","value":"id:"},{"$type":"Assignment","feature":"id","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@17"},"arguments":[]}}]},{"$type":"Group","elements":[{"$type":"Keyword","value":"tag:"},{"$type":"Assignment","feature":"tags","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@17"},"arguments":[]}}]},{"$type":"Group","elements":[{"$type":"Keyword","value":"type:"},{"$type":"Assignment","feature":"type","operator":"=","terminal":{"$type":"Alternatives","elements":[{"$type":"Keyword","value":"NORMAL"},{"$type":"Keyword","value":"REVERSE"},{"$type":"Keyword","value":"HIGHLIGHT"}]}}]}],"cardinality":"*"},{"$type":"RuleCall","rule":{"$ref":"#/rules@8"},"arguments":[]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"Checkout","definition":{"$type":"Group","elements":[{"$type":"Alternatives","elements":[{"$type":"Keyword","value":"checkout"},{"$type":"Keyword","value":"switch"}]},{"$type":"Assignment","feature":"branch","operator":"=","terminal":{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@24"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@17"},"arguments":[]}]}},{"$type":"RuleCall","rule":{"$ref":"#/rules@8"},"arguments":[]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"CherryPicking","definition":{"$type":"Group","elements":[{"$type":"Keyword","value":"cherry-pick"},{"$type":"Alternatives","elements":[{"$type":"Group","elements":[{"$type":"Keyword","value":"id:"},{"$type":"Assignment","feature":"id","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@17"},"arguments":[]}}]},{"$type":"Group","elements":[{"$type":"Keyword","value":"tag:"},{"$type":"Assignment","feature":"tags","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@17"},"arguments":[]}}]},{"$type":"Group","elements":[{"$type":"Keyword","value":"parent:"},{"$type":"Assignment","feature":"parent","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@17"},"arguments":[]}}]}],"cardinality":"*"},{"$type":"RuleCall","rule":{"$ref":"#/rules@8"},"arguments":[]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"EOL","dataType":"string","definition":{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@19"},"arguments":[],"cardinality":"+"},{"$type":"EndOfFile"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","fragment":true,"name":"TitleAndAccessibilities","definition":{"$type":"Group","elements":[{"$type":"Alternatives","elements":[{"$type":"Assignment","feature":"accDescr","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@11"},"arguments":[]}},{"$type":"Assignment","feature":"accTitle","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@12"},"arguments":[]}},{"$type":"Assignment","feature":"title","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@13"},"arguments":[]}}]},{"$type":"RuleCall","rule":{"$ref":"#/rules@8"},"arguments":[]}],"cardinality":"+"},"entry":false,"parameters":[]},{"$type":"TerminalRule","name":"BOOLEAN","type":{"$type":"ReturnType","name":"boolean"},"definition":{"$type":"TerminalAlternatives","elements":[{"$type":"CharacterRange","left":{"$type":"Keyword","value":"true"},"parenthesized":false},{"$type":"CharacterRange","left":{"$type":"Keyword","value":"false"},"parenthesized":false}],"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ACC_DESCR","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*accDescr(?:[\\\\t ]*:([^\\\\n\\\\r]*?(?=%%)|[^\\\\n\\\\r]*)|\\\\s*{([^}]*)})/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ACC_TITLE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*accTitle[\\\\t ]*:(?:[^\\\\n\\\\r]*?(?=%%)|[^\\\\n\\\\r]*)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"TITLE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*title(?:[\\\\t ][^\\\\n\\\\r]*?(?=%%)|[\\\\t ][^\\\\n\\\\r]*|)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"FLOAT","type":{"$type":"ReturnType","name":"number"},"definition":{"$type":"RegexToken","regex":"/[0-9]+\\\\.[0-9]+(?!\\\\.)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"INT","type":{"$type":"ReturnType","name":"number"},"definition":{"$type":"RegexToken","regex":"/0|[1-9][0-9]*(?!\\\\.)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"NUMBER","type":{"$type":"ReturnType","name":"number"},"definition":{"$type":"TerminalAlternatives","elements":[{"$type":"TerminalRuleCall","rule":{"$ref":"#/rules@14"},"parenthesized":false},{"$type":"TerminalRuleCall","rule":{"$ref":"#/rules@15"},"parenthesized":false}],"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"STRING","type":{"$type":"ReturnType","name":"string"},"definition":{"$type":"RegexToken","regex":"/\\"([^\\"\\\\\\\\]|\\\\\\\\.)*\\"|'([^'\\\\\\\\]|\\\\\\\\.)*'/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ID","type":{"$type":"ReturnType","name":"string"},"definition":{"$type":"RegexToken","regex":"/[\\\\w]([-\\\\w]*\\\\w)?/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"NEWLINE","definition":{"$type":"RegexToken","regex":"/\\\\r?\\\\n/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","hidden":true,"name":"WHITESPACE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]+/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"YAML","definition":{"$type":"RegexToken","regex":"/---[\\\\t ]*\\\\r?\\\\n(?:[\\\\S\\\\s]*?\\\\r?\\\\n)?---(?:\\\\r?\\\\n|(?!\\\\S))/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"DIRECTIVE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*%%{[\\\\S\\\\s]*?}%%(?:\\\\r?\\\\n|(?!\\\\S))/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"SINGLE_LINE_COMMENT","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*%%[^\\\\n\\\\r]*/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","name":"REFERENCE","type":{"$type":"ReturnType","name":"string"},"definition":{"$type":"RegexToken","regex":"/\\\\w([-\\\\./\\\\w]*[-\\\\w])?/","parenthesized":false},"fragment":false,"hidden":false}],"interfaces":[],"types":[]}`)), "GitGraphGrammarGrammar"), oy, ik = /* @__PURE__ */ s(() => oy ?? (oy = Xe(`{"$type":"Grammar","isDeclared":true,"name":"InfoGrammar","imports":[],"rules":[{"$type":"ParserRule","entry":true,"name":"Info","definition":{"$type":"Group","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@12"},"arguments":[],"cardinality":"*"},{"$type":"Keyword","value":"info"},{"$type":"RuleCall","rule":{"$ref":"#/rules@12"},"arguments":[],"cardinality":"*"},{"$type":"Group","elements":[{"$type":"Keyword","value":"showInfo"},{"$type":"RuleCall","rule":{"$ref":"#/rules@12"},"arguments":[],"cardinality":"*"}],"cardinality":"?"},{"$type":"RuleCall","rule":{"$ref":"#/rules@2"},"arguments":[],"cardinality":"?"}]},"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"EOL","dataType":"string","definition":{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@12"},"arguments":[],"cardinality":"+"},{"$type":"EndOfFile"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","fragment":true,"name":"TitleAndAccessibilities","definition":{"$type":"Group","elements":[{"$type":"Alternatives","elements":[{"$type":"Assignment","feature":"accDescr","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@4"},"arguments":[]}},{"$type":"Assignment","feature":"accTitle","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@5"},"arguments":[]}},{"$type":"Assignment","feature":"title","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@6"},"arguments":[]}}]},{"$type":"RuleCall","rule":{"$ref":"#/rules@1"},"arguments":[]}],"cardinality":"+"},"entry":false,"parameters":[]},{"$type":"TerminalRule","name":"BOOLEAN","type":{"$type":"ReturnType","name":"boolean"},"definition":{"$type":"TerminalAlternatives","elements":[{"$type":"CharacterRange","left":{"$type":"Keyword","value":"true"},"parenthesized":false},{"$type":"CharacterRange","left":{"$type":"Keyword","value":"false"},"parenthesized":false}],"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ACC_DESCR","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*accDescr(?:[\\\\t ]*:([^\\\\n\\\\r]*?(?=%%)|[^\\\\n\\\\r]*)|\\\\s*{([^}]*)})/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ACC_TITLE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*accTitle[\\\\t ]*:(?:[^\\\\n\\\\r]*?(?=%%)|[^\\\\n\\\\r]*)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"TITLE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*title(?:[\\\\t ][^\\\\n\\\\r]*?(?=%%)|[\\\\t ][^\\\\n\\\\r]*|)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"FLOAT","type":{"$type":"ReturnType","name":"number"},"definition":{"$type":"RegexToken","regex":"/[0-9]+\\\\.[0-9]+(?!\\\\.)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"INT","type":{"$type":"ReturnType","name":"number"},"definition":{"$type":"RegexToken","regex":"/0|[1-9][0-9]*(?!\\\\.)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"NUMBER","type":{"$type":"ReturnType","name":"number"},"definition":{"$type":"TerminalAlternatives","elements":[{"$type":"TerminalRuleCall","rule":{"$ref":"#/rules@7"},"parenthesized":false},{"$type":"TerminalRuleCall","rule":{"$ref":"#/rules@8"},"parenthesized":false}],"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"STRING","type":{"$type":"ReturnType","name":"string"},"definition":{"$type":"RegexToken","regex":"/\\"([^\\"\\\\\\\\]|\\\\\\\\.)*\\"|'([^'\\\\\\\\]|\\\\\\\\.)*'/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ID","type":{"$type":"ReturnType","name":"string"},"definition":{"$type":"RegexToken","regex":"/[\\\\w]([-\\\\w]*\\\\w)?/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"NEWLINE","definition":{"$type":"RegexToken","regex":"/\\\\r?\\\\n/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","hidden":true,"name":"WHITESPACE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]+/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"YAML","definition":{"$type":"RegexToken","regex":"/---[\\\\t ]*\\\\r?\\\\n(?:[\\\\S\\\\s]*?\\\\r?\\\\n)?---(?:\\\\r?\\\\n|(?!\\\\S))/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"DIRECTIVE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*%%{[\\\\S\\\\s]*?}%%(?:\\\\r?\\\\n|(?!\\\\S))/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"SINGLE_LINE_COMMENT","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*%%[^\\\\n\\\\r]*/","parenthesized":false},"fragment":false}],"interfaces":[],"types":[]}`)), "InfoGrammarGrammar"), ly, sk = /* @__PURE__ */ s(() => ly ?? (ly = Xe(`{"$type":"Grammar","isDeclared":true,"name":"PacketGrammar","imports":[],"rules":[{"$type":"ParserRule","entry":true,"name":"Packet","definition":{"$type":"Group","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@13"},"arguments":[],"cardinality":"*"},{"$type":"Alternatives","elements":[{"$type":"Keyword","value":"packet"},{"$type":"Keyword","value":"packet-beta"}]},{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@3"},"arguments":[]},{"$type":"Assignment","feature":"blocks","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@1"},"arguments":[]}},{"$type":"RuleCall","rule":{"$ref":"#/rules@13"},"arguments":[]}],"cardinality":"*"}]},"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"PacketBlock","definition":{"$type":"Group","elements":[{"$type":"Alternatives","elements":[{"$type":"Group","elements":[{"$type":"Assignment","feature":"start","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@9"},"arguments":[]}},{"$type":"Group","elements":[{"$type":"Keyword","value":"-"},{"$type":"Assignment","feature":"end","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@9"},"arguments":[]}}],"cardinality":"?"}]},{"$type":"Group","elements":[{"$type":"Keyword","value":"+"},{"$type":"Assignment","feature":"bits","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@9"},"arguments":[]}}]}]},{"$type":"Keyword","value":":"},{"$type":"Assignment","feature":"label","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@11"},"arguments":[]}},{"$type":"RuleCall","rule":{"$ref":"#/rules@2"},"arguments":[]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"EOL","dataType":"string","definition":{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@13"},"arguments":[],"cardinality":"+"},{"$type":"EndOfFile"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","fragment":true,"name":"TitleAndAccessibilities","definition":{"$type":"Group","elements":[{"$type":"Alternatives","elements":[{"$type":"Assignment","feature":"accDescr","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@5"},"arguments":[]}},{"$type":"Assignment","feature":"accTitle","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@6"},"arguments":[]}},{"$type":"Assignment","feature":"title","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@7"},"arguments":[]}}]},{"$type":"RuleCall","rule":{"$ref":"#/rules@2"},"arguments":[]}],"cardinality":"+"},"entry":false,"parameters":[]},{"$type":"TerminalRule","name":"BOOLEAN","type":{"$type":"ReturnType","name":"boolean"},"definition":{"$type":"TerminalAlternatives","elements":[{"$type":"CharacterRange","left":{"$type":"Keyword","value":"true"},"parenthesized":false},{"$type":"CharacterRange","left":{"$type":"Keyword","value":"false"},"parenthesized":false}],"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ACC_DESCR","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*accDescr(?:[\\\\t ]*:([^\\\\n\\\\r]*?(?=%%)|[^\\\\n\\\\r]*)|\\\\s*{([^}]*)})/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ACC_TITLE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*accTitle[\\\\t ]*:(?:[^\\\\n\\\\r]*?(?=%%)|[^\\\\n\\\\r]*)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"TITLE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*title(?:[\\\\t ][^\\\\n\\\\r]*?(?=%%)|[\\\\t ][^\\\\n\\\\r]*|)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"FLOAT","type":{"$type":"ReturnType","name":"number"},"definition":{"$type":"RegexToken","regex":"/[0-9]+\\\\.[0-9]+(?!\\\\.)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"INT","type":{"$type":"ReturnType","name":"number"},"definition":{"$type":"RegexToken","regex":"/0|[1-9][0-9]*(?!\\\\.)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"NUMBER","type":{"$type":"ReturnType","name":"number"},"definition":{"$type":"TerminalAlternatives","elements":[{"$type":"TerminalRuleCall","rule":{"$ref":"#/rules@8"},"parenthesized":false},{"$type":"TerminalRuleCall","rule":{"$ref":"#/rules@9"},"parenthesized":false}],"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"STRING","type":{"$type":"ReturnType","name":"string"},"definition":{"$type":"RegexToken","regex":"/\\"([^\\"\\\\\\\\]|\\\\\\\\.)*\\"|'([^'\\\\\\\\]|\\\\\\\\.)*'/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ID","type":{"$type":"ReturnType","name":"string"},"definition":{"$type":"RegexToken","regex":"/[\\\\w]([-\\\\w]*\\\\w)?/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"NEWLINE","definition":{"$type":"RegexToken","regex":"/\\\\r?\\\\n/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","hidden":true,"name":"WHITESPACE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]+/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"YAML","definition":{"$type":"RegexToken","regex":"/---[\\\\t ]*\\\\r?\\\\n(?:[\\\\S\\\\s]*?\\\\r?\\\\n)?---(?:\\\\r?\\\\n|(?!\\\\S))/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"DIRECTIVE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*%%{[\\\\S\\\\s]*?}%%(?:\\\\r?\\\\n|(?!\\\\S))/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"SINGLE_LINE_COMMENT","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*%%[^\\\\n\\\\r]*/","parenthesized":false},"fragment":false}],"interfaces":[],"types":[]}`)), "PacketGrammarGrammar"), uy, ok = /* @__PURE__ */ s(() => uy ?? (uy = Xe(`{"$type":"Grammar","isDeclared":true,"name":"PieGrammar","imports":[],"rules":[{"$type":"ParserRule","entry":true,"name":"Pie","definition":{"$type":"Group","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@16"},"arguments":[],"cardinality":"*"},{"$type":"Keyword","value":"pie"},{"$type":"Assignment","feature":"showData","operator":"?=","terminal":{"$type":"Keyword","value":"showData"},"cardinality":"?"},{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@6"},"arguments":[]},{"$type":"Assignment","feature":"sections","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@1"},"arguments":[]}},{"$type":"RuleCall","rule":{"$ref":"#/rules@16"},"arguments":[]}],"cardinality":"*"}]},"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"PieSection","definition":{"$type":"Group","elements":[{"$type":"Assignment","feature":"label","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@14"},"arguments":[]}},{"$type":"Keyword","value":":"},{"$type":"Assignment","feature":"value","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@4"},"arguments":[]}},{"$type":"RuleCall","rule":{"$ref":"#/rules@5"},"arguments":[]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"TerminalRule","name":"FLOAT_PIE","type":{"$type":"ReturnType","name":"number"},"definition":{"$type":"RegexToken","regex":"/-?[0-9]+\\\\.[0-9]+(?!\\\\.)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"INT_PIE","type":{"$type":"ReturnType","name":"number"},"definition":{"$type":"RegexToken","regex":"/-?(0|[1-9][0-9]*)(?!\\\\.)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"NUMBER_PIE","type":{"$type":"ReturnType","name":"number"},"definition":{"$type":"TerminalAlternatives","elements":[{"$type":"TerminalRuleCall","rule":{"$ref":"#/rules@2"},"parenthesized":false},{"$type":"TerminalRuleCall","rule":{"$ref":"#/rules@3"},"parenthesized":false}],"parenthesized":false},"fragment":false,"hidden":false},{"$type":"ParserRule","name":"EOL","dataType":"string","definition":{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@16"},"arguments":[],"cardinality":"+"},{"$type":"EndOfFile"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","fragment":true,"name":"TitleAndAccessibilities","definition":{"$type":"Group","elements":[{"$type":"Alternatives","elements":[{"$type":"Assignment","feature":"accDescr","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@8"},"arguments":[]}},{"$type":"Assignment","feature":"accTitle","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@9"},"arguments":[]}},{"$type":"Assignment","feature":"title","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@10"},"arguments":[]}}]},{"$type":"RuleCall","rule":{"$ref":"#/rules@5"},"arguments":[]}],"cardinality":"+"},"entry":false,"parameters":[]},{"$type":"TerminalRule","name":"BOOLEAN","type":{"$type":"ReturnType","name":"boolean"},"definition":{"$type":"TerminalAlternatives","elements":[{"$type":"CharacterRange","left":{"$type":"Keyword","value":"true"},"parenthesized":false},{"$type":"CharacterRange","left":{"$type":"Keyword","value":"false"},"parenthesized":false}],"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ACC_DESCR","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*accDescr(?:[\\\\t ]*:([^\\\\n\\\\r]*?(?=%%)|[^\\\\n\\\\r]*)|\\\\s*{([^}]*)})/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ACC_TITLE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*accTitle[\\\\t ]*:(?:[^\\\\n\\\\r]*?(?=%%)|[^\\\\n\\\\r]*)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"TITLE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*title(?:[\\\\t ][^\\\\n\\\\r]*?(?=%%)|[\\\\t ][^\\\\n\\\\r]*|)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"FLOAT","type":{"$type":"ReturnType","name":"number"},"definition":{"$type":"RegexToken","regex":"/[0-9]+\\\\.[0-9]+(?!\\\\.)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"INT","type":{"$type":"ReturnType","name":"number"},"definition":{"$type":"RegexToken","regex":"/0|[1-9][0-9]*(?!\\\\.)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"NUMBER","type":{"$type":"ReturnType","name":"number"},"definition":{"$type":"TerminalAlternatives","elements":[{"$type":"TerminalRuleCall","rule":{"$ref":"#/rules@11"},"parenthesized":false},{"$type":"TerminalRuleCall","rule":{"$ref":"#/rules@12"},"parenthesized":false}],"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"STRING","type":{"$type":"ReturnType","name":"string"},"definition":{"$type":"RegexToken","regex":"/\\"([^\\"\\\\\\\\]|\\\\\\\\.)*\\"|'([^'\\\\\\\\]|\\\\\\\\.)*'/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ID","type":{"$type":"ReturnType","name":"string"},"definition":{"$type":"RegexToken","regex":"/[\\\\w]([-\\\\w]*\\\\w)?/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"NEWLINE","definition":{"$type":"RegexToken","regex":"/\\\\r?\\\\n/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","hidden":true,"name":"WHITESPACE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]+/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"YAML","definition":{"$type":"RegexToken","regex":"/---[\\\\t ]*\\\\r?\\\\n(?:[\\\\S\\\\s]*?\\\\r?\\\\n)?---(?:\\\\r?\\\\n|(?!\\\\S))/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"DIRECTIVE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*%%{[\\\\S\\\\s]*?}%%(?:\\\\r?\\\\n|(?!\\\\S))/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"SINGLE_LINE_COMMENT","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*%%[^\\\\n\\\\r]*/","parenthesized":false},"fragment":false}],"interfaces":[],"types":[]}`)), "PieGrammarGrammar"), cy, lk = /* @__PURE__ */ s(() => cy ?? (cy = Xe(`{"$type":"Grammar","isDeclared":true,"name":"RadarGrammar","imports":[],"rules":[{"$type":"ParserRule","entry":true,"name":"Radar","definition":{"$type":"Group","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@20"},"arguments":[],"cardinality":"*"},{"$type":"Alternatives","elements":[{"$type":"Keyword","value":"radar-beta"},{"$type":"Keyword","value":"radar-beta:"},{"$type":"Group","elements":[{"$type":"Keyword","value":"radar-beta"},{"$type":"Keyword","value":":"}]}]},{"$type":"RuleCall","rule":{"$ref":"#/rules@20"},"arguments":[],"cardinality":"*"},{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@10"},"arguments":[]},{"$type":"Group","elements":[{"$type":"Keyword","value":"axis"},{"$type":"Assignment","feature":"axes","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@2"},"arguments":[]}},{"$type":"Group","elements":[{"$type":"Keyword","value":","},{"$type":"Assignment","feature":"axes","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@2"},"arguments":[]}}],"cardinality":"*"}]},{"$type":"Group","elements":[{"$type":"Keyword","value":"curve"},{"$type":"Assignment","feature":"curves","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@3"},"arguments":[]}},{"$type":"Group","elements":[{"$type":"Keyword","value":","},{"$type":"Assignment","feature":"curves","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@3"},"arguments":[]}}],"cardinality":"*"}]},{"$type":"Group","elements":[{"$type":"Assignment","feature":"options","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@7"},"arguments":[]}},{"$type":"Group","elements":[{"$type":"Keyword","value":","},{"$type":"Assignment","feature":"options","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@7"},"arguments":[]}}],"cardinality":"*"}]},{"$type":"RuleCall","rule":{"$ref":"#/rules@20"},"arguments":[]}],"cardinality":"*"}]},"fragment":false,"parameters":[]},{"$type":"ParserRule","fragment":true,"name":"Label","definition":{"$type":"Group","elements":[{"$type":"Keyword","value":"["},{"$type":"Assignment","feature":"label","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@18"},"arguments":[]}},{"$type":"Keyword","value":"]"}]},"entry":false,"parameters":[]},{"$type":"ParserRule","name":"Axis","definition":{"$type":"Group","elements":[{"$type":"Assignment","feature":"name","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@19"},"arguments":[]}},{"$type":"RuleCall","rule":{"$ref":"#/rules@1"},"arguments":[],"cardinality":"?"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"Curve","definition":{"$type":"Group","elements":[{"$type":"Assignment","feature":"name","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@19"},"arguments":[]}},{"$type":"RuleCall","rule":{"$ref":"#/rules@1"},"arguments":[],"cardinality":"?"},{"$type":"Keyword","value":"{"},{"$type":"RuleCall","rule":{"$ref":"#/rules@4"},"arguments":[]},{"$type":"Keyword","value":"}"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","fragment":true,"name":"Entries","definition":{"$type":"Alternatives","elements":[{"$type":"Group","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@20"},"arguments":[],"cardinality":"*"},{"$type":"Assignment","feature":"entries","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@6"},"arguments":[]}},{"$type":"Group","elements":[{"$type":"Keyword","value":","},{"$type":"RuleCall","rule":{"$ref":"#/rules@20"},"arguments":[],"cardinality":"*"},{"$type":"Assignment","feature":"entries","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@6"},"arguments":[]}}],"cardinality":"*"},{"$type":"RuleCall","rule":{"$ref":"#/rules@20"},"arguments":[],"cardinality":"*"}]},{"$type":"Group","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@20"},"arguments":[],"cardinality":"*"},{"$type":"Assignment","feature":"entries","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@5"},"arguments":[]}},{"$type":"Group","elements":[{"$type":"Keyword","value":","},{"$type":"RuleCall","rule":{"$ref":"#/rules@20"},"arguments":[],"cardinality":"*"},{"$type":"Assignment","feature":"entries","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@5"},"arguments":[]}}],"cardinality":"*"},{"$type":"RuleCall","rule":{"$ref":"#/rules@20"},"arguments":[],"cardinality":"*"}]}]},"entry":false,"parameters":[]},{"$type":"ParserRule","name":"DetailedEntry","returnType":{"$ref":"#/interfaces@0"},"definition":{"$type":"Group","elements":[{"$type":"Assignment","feature":"axis","operator":"=","terminal":{"$type":"CrossReference","type":{"$ref":"#/rules@2"},"terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@19"},"arguments":[]},"deprecatedSyntax":false,"isMulti":false}},{"$type":"Keyword","value":":","cardinality":"?"},{"$type":"Assignment","feature":"value","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@17"},"arguments":[]}}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"NumberEntry","returnType":{"$ref":"#/interfaces@0"},"definition":{"$type":"Assignment","feature":"value","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@17"},"arguments":[]}},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"Option","definition":{"$type":"Alternatives","elements":[{"$type":"Group","elements":[{"$type":"Assignment","feature":"name","operator":"=","terminal":{"$type":"Keyword","value":"showLegend"}},{"$type":"Assignment","feature":"value","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@11"},"arguments":[]}}]},{"$type":"Group","elements":[{"$type":"Assignment","feature":"name","operator":"=","terminal":{"$type":"Keyword","value":"ticks"}},{"$type":"Assignment","feature":"value","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@17"},"arguments":[]}}]},{"$type":"Group","elements":[{"$type":"Assignment","feature":"name","operator":"=","terminal":{"$type":"Keyword","value":"max"}},{"$type":"Assignment","feature":"value","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@17"},"arguments":[]}}]},{"$type":"Group","elements":[{"$type":"Assignment","feature":"name","operator":"=","terminal":{"$type":"Keyword","value":"min"}},{"$type":"Assignment","feature":"value","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@17"},"arguments":[]}}]},{"$type":"Group","elements":[{"$type":"Assignment","feature":"name","operator":"=","terminal":{"$type":"Keyword","value":"graticule"}},{"$type":"Assignment","feature":"value","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@8"},"arguments":[]}}]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"TerminalRule","name":"GRATICULE","type":{"$type":"ReturnType","name":"string"},"definition":{"$type":"TerminalAlternatives","elements":[{"$type":"CharacterRange","left":{"$type":"Keyword","value":"circle"},"parenthesized":false},{"$type":"CharacterRange","left":{"$type":"Keyword","value":"polygon"},"parenthesized":false}],"parenthesized":false},"fragment":false,"hidden":false},{"$type":"ParserRule","name":"EOL","dataType":"string","definition":{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@20"},"arguments":[],"cardinality":"+"},{"$type":"EndOfFile"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","fragment":true,"name":"TitleAndAccessibilities","definition":{"$type":"Group","elements":[{"$type":"Alternatives","elements":[{"$type":"Assignment","feature":"accDescr","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@12"},"arguments":[]}},{"$type":"Assignment","feature":"accTitle","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@13"},"arguments":[]}},{"$type":"Assignment","feature":"title","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@14"},"arguments":[]}}]},{"$type":"RuleCall","rule":{"$ref":"#/rules@9"},"arguments":[]}],"cardinality":"+"},"entry":false,"parameters":[]},{"$type":"TerminalRule","name":"BOOLEAN","type":{"$type":"ReturnType","name":"boolean"},"definition":{"$type":"TerminalAlternatives","elements":[{"$type":"CharacterRange","left":{"$type":"Keyword","value":"true"},"parenthesized":false},{"$type":"CharacterRange","left":{"$type":"Keyword","value":"false"},"parenthesized":false}],"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ACC_DESCR","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*accDescr(?:[\\\\t ]*:([^\\\\n\\\\r]*?(?=%%)|[^\\\\n\\\\r]*)|\\\\s*{([^}]*)})/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ACC_TITLE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*accTitle[\\\\t ]*:(?:[^\\\\n\\\\r]*?(?=%%)|[^\\\\n\\\\r]*)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"TITLE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*title(?:[\\\\t ][^\\\\n\\\\r]*?(?=%%)|[\\\\t ][^\\\\n\\\\r]*|)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"FLOAT","type":{"$type":"ReturnType","name":"number"},"definition":{"$type":"RegexToken","regex":"/[0-9]+\\\\.[0-9]+(?!\\\\.)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"INT","type":{"$type":"ReturnType","name":"number"},"definition":{"$type":"RegexToken","regex":"/0|[1-9][0-9]*(?!\\\\.)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"NUMBER","type":{"$type":"ReturnType","name":"number"},"definition":{"$type":"TerminalAlternatives","elements":[{"$type":"TerminalRuleCall","rule":{"$ref":"#/rules@15"},"parenthesized":false},{"$type":"TerminalRuleCall","rule":{"$ref":"#/rules@16"},"parenthesized":false}],"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"STRING","type":{"$type":"ReturnType","name":"string"},"definition":{"$type":"RegexToken","regex":"/\\"([^\\"\\\\\\\\]|\\\\\\\\.)*\\"|'([^'\\\\\\\\]|\\\\\\\\.)*'/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ID","type":{"$type":"ReturnType","name":"string"},"definition":{"$type":"RegexToken","regex":"/[\\\\w]([-\\\\w]*\\\\w)?/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"NEWLINE","definition":{"$type":"RegexToken","regex":"/\\\\r?\\\\n/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","hidden":true,"name":"WHITESPACE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]+/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"YAML","definition":{"$type":"RegexToken","regex":"/---[\\\\t ]*\\\\r?\\\\n(?:[\\\\S\\\\s]*?\\\\r?\\\\n)?---(?:\\\\r?\\\\n|(?!\\\\S))/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"DIRECTIVE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*%%{[\\\\S\\\\s]*?}%%(?:\\\\r?\\\\n|(?!\\\\S))/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"SINGLE_LINE_COMMENT","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*%%[^\\\\n\\\\r]*/","parenthesized":false},"fragment":false}],"interfaces":[{"$type":"Interface","name":"Entry","attributes":[{"$type":"TypeAttribute","name":"axis","isOptional":true,"type":{"$type":"ReferenceType","referenceType":{"$type":"SimpleType","typeRef":{"$ref":"#/rules@2"}},"isMulti":false}},{"$type":"TypeAttribute","name":"value","type":{"$type":"SimpleType","primitiveType":"number"},"isOptional":false}],"superTypes":[]}],"types":[]}`)), "RadarGrammarGrammar"), fy, uk = /* @__PURE__ */ s(() => fy ?? (fy = Xe('{"$type":"Grammar","isDeclared":true,"name":"RailroadAbnfGrammar","rules":[{"$type":"TerminalRule","name":"TITLE","definition":{"$type":"RegexToken","regex":"/title(?:[\\\\t ][^\\\\n\\\\r]*?(?=%%)|[\\\\t ][^\\\\n\\\\r]*|)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ACC_TITLE","definition":{"$type":"RegexToken","regex":"/accTitle[\\\\t ]*:(?:[^\\\\n\\\\r]*?(?=%%)|[^\\\\n\\\\r]*)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ACC_DESCR","definition":{"$type":"RegexToken","regex":"/accDescr(?:[\\\\t ]*:([^\\\\n\\\\r]*?(?=%%)|[^\\\\n\\\\r]*)|\\\\s*{([^}]*)})/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ABNF_RULENAME","type":{"$type":"ReturnType","name":"string"},"definition":{"$type":"RegexToken","regex":"/[A-Za-z][A-Za-z0-9-]*/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ABNF_STRING","type":{"$type":"ReturnType","name":"string"},"definition":{"$type":"RegexToken","regex":"/\\"[^\\"]*\\"/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ABNF_NUMVAL","type":{"$type":"ReturnType","name":"string"},"definition":{"$type":"RegexToken","regex":"/%[xXdDbB][0-9A-Fa-f]+(?:-[0-9A-Fa-f]+|\\\\.[0-9A-Fa-f]+)*/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ABNF_REPEAT","type":{"$type":"ReturnType","name":"string"},"definition":{"$type":"RegexToken","regex":"/[0-9]*\\\\*[0-9]*/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ABNF_EXACT_REPEAT","type":{"$type":"ReturnType","name":"string"},"definition":{"$type":"RegexToken","regex":"/[0-9]+/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","hidden":true,"name":"ABNF_WHITESPACE","definition":{"$type":"RegexToken","regex":"/[\\\\t \\\\r\\\\n]+/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"ABNF_YAML","definition":{"$type":"RegexToken","regex":"/---[\\\\t ]*\\\\r?\\\\n(?:[\\\\S\\\\s]*?\\\\r?\\\\n)?---(?:\\\\r?\\\\n|(?!\\\\S))/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"ABNF_DIRECTIVE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*%%{[\\\\S\\\\s]*?}%%(?:\\\\r?\\\\n|(?!\\\\S))/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"ABNF_SINGLE_LINE_COMMENT","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*%%[^\\\\n\\\\r]*/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"ABNF_COMMENT","definition":{"$type":"RegexToken","regex":"/;[^\\\\n\\\\r]*/","parenthesized":false},"fragment":false},{"$type":"ParserRule","entry":true,"name":"RailroadAbnf","returnType":{"$ref":"#/interfaces@0"},"definition":{"$type":"Group","elements":[{"$type":"Keyword","value":"railroad-abnf-beta"},{"$type":"Alternatives","elements":[{"$type":"Assignment","feature":"title","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@0"},"arguments":[]}},{"$type":"Assignment","feature":"accTitle","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@1"},"arguments":[]}},{"$type":"Assignment","feature":"accDescr","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@2"},"arguments":[]}}],"cardinality":"*"},{"$type":"Assignment","feature":"rules","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@14"},"arguments":[]},"cardinality":"*"}]},"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"AbnfRule","returnType":{"$ref":"#/interfaces@1"},"definition":{"$type":"Group","elements":[{"$type":"Assignment","feature":"name","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@3"},"arguments":[]}},{"$type":"Keyword","value":"="},{"$type":"Assignment","feature":"definition","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@15"},"arguments":[]}},{"$type":"Keyword","value":";"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"AbnfAlternation","returnType":{"$ref":"#/interfaces@2"},"definition":{"$type":"Group","elements":[{"$type":"Assignment","feature":"alternatives","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@16"},"arguments":[]}},{"$type":"Group","elements":[{"$type":"Keyword","value":"/"},{"$type":"Assignment","feature":"alternatives","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@16"},"arguments":[]}}],"cardinality":"*"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"AbnfConcatenation","returnType":{"$ref":"#/interfaces@3"},"definition":{"$type":"Assignment","feature":"elements","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@17"},"arguments":[]},"cardinality":"+"},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"AbnfElement","returnType":{"$ref":"#/interfaces@4"},"definition":{"$type":"Group","elements":[{"$type":"Alternatives","elements":[{"$type":"Assignment","feature":"repeat","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@6"},"arguments":[]}},{"$type":"Assignment","feature":"repeat","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@7"},"arguments":[]}}],"cardinality":"?"},{"$type":"Assignment","feature":"primary","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@18"},"arguments":[]}}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"AbnfPrimary","returnType":{"$ref":"#/interfaces@5"},"definition":{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@19"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@20"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@21"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@22"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@23"},"arguments":[]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"AbnfStringLiteral","returnType":{"$ref":"#/interfaces@6"},"definition":{"$type":"Assignment","feature":"value","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@4"},"arguments":[]}},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"AbnfNumVal","returnType":{"$ref":"#/interfaces@7"},"definition":{"$type":"Assignment","feature":"value","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@5"},"arguments":[]}},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"AbnfRuleName","returnType":{"$ref":"#/interfaces@8"},"definition":{"$type":"Assignment","feature":"name","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@3"},"arguments":[]}},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"AbnfGroup","returnType":{"$ref":"#/interfaces@9"},"definition":{"$type":"Group","elements":[{"$type":"Keyword","value":"("},{"$type":"Assignment","feature":"element","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@15"},"arguments":[]}},{"$type":"Keyword","value":")"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"AbnfOptionalGroup","returnType":{"$ref":"#/interfaces@10"},"definition":{"$type":"Group","elements":[{"$type":"Keyword","value":"["},{"$type":"Assignment","feature":"element","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@15"},"arguments":[]}},{"$type":"Keyword","value":"]"}]},"entry":false,"fragment":false,"parameters":[]}],"interfaces":[{"$type":"Interface","name":"RailroadAbnf","attributes":[{"$type":"TypeAttribute","name":"title","isOptional":true,"type":{"$type":"SimpleType","primitiveType":"string"}},{"$type":"TypeAttribute","name":"accTitle","isOptional":true,"type":{"$type":"SimpleType","primitiveType":"string"}},{"$type":"TypeAttribute","name":"accDescr","isOptional":true,"type":{"$type":"SimpleType","primitiveType":"string"}},{"$type":"TypeAttribute","name":"rules","type":{"$type":"ArrayType","elementType":{"$type":"SimpleType","typeRef":{"$ref":"#/interfaces@1"}}},"isOptional":false}],"superTypes":[]},{"$type":"Interface","name":"AbnfRule","attributes":[{"$type":"TypeAttribute","name":"name","type":{"$type":"SimpleType","primitiveType":"string"},"isOptional":false},{"$type":"TypeAttribute","name":"definition","type":{"$type":"SimpleType","typeRef":{"$ref":"#/interfaces@2"}},"isOptional":false}],"superTypes":[]},{"$type":"Interface","name":"AbnfAlternation","attributes":[{"$type":"TypeAttribute","name":"alternatives","type":{"$type":"ArrayType","elementType":{"$type":"SimpleType","typeRef":{"$ref":"#/interfaces@3"}}},"isOptional":false}],"superTypes":[]},{"$type":"Interface","name":"AbnfConcatenation","attributes":[{"$type":"TypeAttribute","name":"elements","type":{"$type":"ArrayType","elementType":{"$type":"SimpleType","typeRef":{"$ref":"#/interfaces@4"}}},"isOptional":false}],"superTypes":[]},{"$type":"Interface","name":"AbnfElement","attributes":[{"$type":"TypeAttribute","name":"repeat","isOptional":true,"type":{"$type":"SimpleType","primitiveType":"string"}},{"$type":"TypeAttribute","name":"primary","type":{"$type":"SimpleType","typeRef":{"$ref":"#/interfaces@5"}},"isOptional":false}],"superTypes":[]},{"$type":"Interface","name":"AbnfPrimary","attributes":[],"superTypes":[]},{"$type":"Interface","name":"AbnfStringLiteral","superTypes":[{"$ref":"#/interfaces@5"}],"attributes":[{"$type":"TypeAttribute","name":"value","type":{"$type":"SimpleType","primitiveType":"string"},"isOptional":false}]},{"$type":"Interface","name":"AbnfNumVal","superTypes":[{"$ref":"#/interfaces@5"}],"attributes":[{"$type":"TypeAttribute","name":"value","type":{"$type":"SimpleType","primitiveType":"string"},"isOptional":false}]},{"$type":"Interface","name":"AbnfRuleName","superTypes":[{"$ref":"#/interfaces@5"}],"attributes":[{"$type":"TypeAttribute","name":"name","type":{"$type":"SimpleType","primitiveType":"string"},"isOptional":false}]},{"$type":"Interface","name":"AbnfGroup","superTypes":[{"$ref":"#/interfaces@5"}],"attributes":[{"$type":"TypeAttribute","name":"element","type":{"$type":"SimpleType","typeRef":{"$ref":"#/interfaces@2"}},"isOptional":false}]},{"$type":"Interface","name":"AbnfOptionalGroup","superTypes":[{"$ref":"#/interfaces@5"}],"attributes":[{"$type":"TypeAttribute","name":"element","type":{"$type":"SimpleType","typeRef":{"$ref":"#/interfaces@2"}},"isOptional":false}]}],"imports":[],"types":[]}')), "RailroadAbnfGrammarGrammar"), py, ck = /* @__PURE__ */ s(() => py ?? (py = Xe(`{"$type":"Grammar","isDeclared":true,"name":"RailroadEbnfGrammar","rules":[{"$type":"TerminalRule","name":"TITLE","definition":{"$type":"RegexToken","regex":"/title(?:[\\\\t ][^\\\\n\\\\r]*?(?=%%)|[\\\\t ][^\\\\n\\\\r]*|)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ACC_TITLE","definition":{"$type":"RegexToken","regex":"/accTitle[\\\\t ]*:(?:[^\\\\n\\\\r]*?(?=%%)|[^\\\\n\\\\r]*)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ACC_DESCR","definition":{"$type":"RegexToken","regex":"/accDescr(?:[\\\\t ]*:([^\\\\n\\\\r]*?(?=%%)|[^\\\\n\\\\r]*)|\\\\s*{([^}]*)})/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"EBNF_ID","type":{"$type":"ReturnType","name":"string"},"definition":{"$type":"RegexToken","regex":"/[A-Z_a-z][\\\\w-]*/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"EBNF_STRING","type":{"$type":"ReturnType","name":"string"},"definition":{"$type":"RegexToken","regex":"/\\"([^\\"\\\\\\\\]|\\\\\\\\.)*\\"|'([^'\\\\\\\\]|\\\\\\\\.)*'/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"EBNF_SPECIAL_SEQUENCE","type":{"$type":"ReturnType","name":"string"},"definition":{"$type":"RegexToken","regex":"/\\\\?(?=[^?;]*[^?\\\\s;][^?;]*\\\\?)[^?;]*\\\\?/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","hidden":true,"name":"EBNF_WHITESPACE","definition":{"$type":"RegexToken","regex":"/[\\\\t \\\\r\\\\n]+/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"EBNF_YAML","definition":{"$type":"RegexToken","regex":"/---[\\\\t ]*\\\\r?\\\\n(?:[\\\\S\\\\s]*?\\\\r?\\\\n)?---(?:\\\\r?\\\\n|(?!\\\\S))/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"EBNF_DIRECTIVE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*%%{[\\\\S\\\\s]*?}%%(?:\\\\r?\\\\n|(?!\\\\S))/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"EBNF_SINGLE_LINE_COMMENT","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*%%[^\\\\n\\\\r]*/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"EBNF_BLOCK_COMMENT","definition":{"$type":"RegexToken","regex":"/\\\\/\\\\*[\\\\s\\\\S]*?\\\\*\\\\//","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"EBNF_ISO_COMMENT","definition":{"$type":"RegexToken","regex":"/\\\\(\\\\*[\\\\s\\\\S]*?\\\\*\\\\)/","parenthesized":false},"fragment":false},{"$type":"ParserRule","entry":true,"name":"RailroadEbnf","returnType":{"$ref":"#/interfaces@0"},"definition":{"$type":"Group","elements":[{"$type":"Keyword","value":"railroad-ebnf-beta"},{"$type":"Alternatives","elements":[{"$type":"Assignment","feature":"title","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@0"},"arguments":[]}},{"$type":"Assignment","feature":"accTitle","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@1"},"arguments":[]}},{"$type":"Assignment","feature":"accDescr","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@2"},"arguments":[]}}],"cardinality":"*"},{"$type":"Assignment","feature":"rules","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@13"},"arguments":[]},"cardinality":"*"}]},"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"EbnfRule","returnType":{"$ref":"#/interfaces@1"},"definition":{"$type":"Group","elements":[{"$type":"Assignment","feature":"name","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@3"},"arguments":[]}},{"$type":"Alternatives","elements":[{"$type":"Keyword","value":"="},{"$type":"Keyword","value":"::="}]},{"$type":"Assignment","feature":"definition","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@14"},"arguments":[]}},{"$type":"Keyword","value":";"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"EbnfChoice","returnType":{"$ref":"#/interfaces@2"},"definition":{"$type":"Group","elements":[{"$type":"Assignment","feature":"alternatives","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@15"},"arguments":[]}},{"$type":"Group","elements":[{"$type":"Keyword","value":"|"},{"$type":"Assignment","feature":"alternatives","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@15"},"arguments":[]}}],"cardinality":"*"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"EbnfSequence","returnType":{"$ref":"#/interfaces@3"},"definition":{"$type":"Group","elements":[{"$type":"Assignment","feature":"elements","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@16"},"arguments":[]}},{"$type":"Group","elements":[{"$type":"Keyword","value":",","cardinality":"?"},{"$type":"Assignment","feature":"elements","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@16"},"arguments":[]}}],"cardinality":"*"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"EbnfTerm","returnType":{"$ref":"#/interfaces@4"},"definition":{"$type":"Group","elements":[{"$type":"Assignment","feature":"base","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@17"},"arguments":[]}},{"$type":"Assignment","feature":"postfixes","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@24"},"arguments":[]},"cardinality":"*"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"EbnfPrimary","returnType":{"$ref":"#/interfaces@5"},"definition":{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@18"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@20"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@19"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@21"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@22"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@23"},"arguments":[]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"EbnfTerminal","returnType":{"$ref":"#/interfaces@7"},"definition":{"$type":"Assignment","feature":"value","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@4"},"arguments":[]}},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"EbnfNonTerminal","returnType":{"$ref":"#/interfaces@8"},"definition":{"$type":"Assignment","feature":"name","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@3"},"arguments":[]}},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"EbnfSpecial","returnType":{"$ref":"#/interfaces@9"},"definition":{"$type":"Assignment","feature":"text","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@5"},"arguments":[]}},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"EbnfGroup","returnType":{"$ref":"#/interfaces@10"},"definition":{"$type":"Group","elements":[{"$type":"Keyword","value":"("},{"$type":"Assignment","feature":"element","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@14"},"arguments":[]}},{"$type":"Keyword","value":")"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"EbnfOptional","returnType":{"$ref":"#/interfaces@11"},"definition":{"$type":"Group","elements":[{"$type":"Keyword","value":"["},{"$type":"Assignment","feature":"element","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@14"},"arguments":[]}},{"$type":"Keyword","value":"]"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"EbnfRepetition","returnType":{"$ref":"#/interfaces@12"},"definition":{"$type":"Group","elements":[{"$type":"Keyword","value":"{"},{"$type":"Assignment","feature":"element","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@14"},"arguments":[]}},{"$type":"Keyword","value":"}"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"EbnfPostfix","returnType":{"$ref":"#/interfaces@6"},"definition":{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@25"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@26"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@27"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@28"},"arguments":[]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"EbnfOptionalPostfix","returnType":{"$ref":"#/interfaces@13"},"definition":{"$type":"Assignment","feature":"operator","operator":"=","terminal":{"$type":"Keyword","value":"?"}},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"EbnfZeroOrMorePostfix","returnType":{"$ref":"#/interfaces@14"},"definition":{"$type":"Assignment","feature":"operator","operator":"=","terminal":{"$type":"Keyword","value":"*"}},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"EbnfOneOrMorePostfix","returnType":{"$ref":"#/interfaces@15"},"definition":{"$type":"Assignment","feature":"operator","operator":"=","terminal":{"$type":"Keyword","value":"+"}},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"EbnfExceptionPostfix","returnType":{"$ref":"#/interfaces@16"},"definition":{"$type":"Group","elements":[{"$type":"Keyword","value":"-"},{"$type":"Assignment","feature":"except","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@17"},"arguments":[]}}]},"entry":false,"fragment":false,"parameters":[]}],"interfaces":[{"$type":"Interface","name":"RailroadEbnf","attributes":[{"$type":"TypeAttribute","name":"title","isOptional":true,"type":{"$type":"SimpleType","primitiveType":"string"}},{"$type":"TypeAttribute","name":"accTitle","isOptional":true,"type":{"$type":"SimpleType","primitiveType":"string"}},{"$type":"TypeAttribute","name":"accDescr","isOptional":true,"type":{"$type":"SimpleType","primitiveType":"string"}},{"$type":"TypeAttribute","name":"rules","type":{"$type":"ArrayType","elementType":{"$type":"SimpleType","typeRef":{"$ref":"#/interfaces@1"}}},"isOptional":false}],"superTypes":[]},{"$type":"Interface","name":"EbnfRule","attributes":[{"$type":"TypeAttribute","name":"name","type":{"$type":"SimpleType","primitiveType":"string"},"isOptional":false},{"$type":"TypeAttribute","name":"definition","type":{"$type":"SimpleType","typeRef":{"$ref":"#/interfaces@2"}},"isOptional":false}],"superTypes":[]},{"$type":"Interface","name":"EbnfChoice","attributes":[{"$type":"TypeAttribute","name":"alternatives","type":{"$type":"ArrayType","elementType":{"$type":"SimpleType","typeRef":{"$ref":"#/interfaces@3"}}},"isOptional":false}],"superTypes":[]},{"$type":"Interface","name":"EbnfSequence","attributes":[{"$type":"TypeAttribute","name":"elements","type":{"$type":"ArrayType","elementType":{"$type":"SimpleType","typeRef":{"$ref":"#/interfaces@4"}}},"isOptional":false}],"superTypes":[]},{"$type":"Interface","name":"EbnfTerm","attributes":[{"$type":"TypeAttribute","name":"base","type":{"$type":"SimpleType","typeRef":{"$ref":"#/interfaces@5"}},"isOptional":false},{"$type":"TypeAttribute","name":"postfixes","type":{"$type":"ArrayType","elementType":{"$type":"SimpleType","typeRef":{"$ref":"#/interfaces@6"}}},"isOptional":false}],"superTypes":[]},{"$type":"Interface","name":"EbnfPrimary","attributes":[],"superTypes":[]},{"$type":"Interface","name":"EbnfPostfix","attributes":[],"superTypes":[]},{"$type":"Interface","name":"EbnfTerminal","superTypes":[{"$ref":"#/interfaces@5"}],"attributes":[{"$type":"TypeAttribute","name":"value","type":{"$type":"SimpleType","primitiveType":"string"},"isOptional":false}]},{"$type":"Interface","name":"EbnfNonTerminal","superTypes":[{"$ref":"#/interfaces@5"}],"attributes":[{"$type":"TypeAttribute","name":"name","type":{"$type":"SimpleType","primitiveType":"string"},"isOptional":false}]},{"$type":"Interface","name":"EbnfSpecial","superTypes":[{"$ref":"#/interfaces@5"}],"attributes":[{"$type":"TypeAttribute","name":"text","type":{"$type":"SimpleType","primitiveType":"string"},"isOptional":false}]},{"$type":"Interface","name":"EbnfGroup","superTypes":[{"$ref":"#/interfaces@5"}],"attributes":[{"$type":"TypeAttribute","name":"element","type":{"$type":"SimpleType","typeRef":{"$ref":"#/interfaces@2"}},"isOptional":false}]},{"$type":"Interface","name":"EbnfOptional","superTypes":[{"$ref":"#/interfaces@5"}],"attributes":[{"$type":"TypeAttribute","name":"element","type":{"$type":"SimpleType","typeRef":{"$ref":"#/interfaces@2"}},"isOptional":false}]},{"$type":"Interface","name":"EbnfRepetition","superTypes":[{"$ref":"#/interfaces@5"}],"attributes":[{"$type":"TypeAttribute","name":"element","type":{"$type":"SimpleType","typeRef":{"$ref":"#/interfaces@2"}},"isOptional":false}]},{"$type":"Interface","name":"EbnfOptionalPostfix","superTypes":[{"$ref":"#/interfaces@6"}],"attributes":[{"$type":"TypeAttribute","name":"operator","type":{"$type":"SimpleType","primitiveType":"string"},"isOptional":false}]},{"$type":"Interface","name":"EbnfZeroOrMorePostfix","superTypes":[{"$ref":"#/interfaces@6"}],"attributes":[{"$type":"TypeAttribute","name":"operator","type":{"$type":"SimpleType","primitiveType":"string"},"isOptional":false}]},{"$type":"Interface","name":"EbnfOneOrMorePostfix","superTypes":[{"$ref":"#/interfaces@6"}],"attributes":[{"$type":"TypeAttribute","name":"operator","type":{"$type":"SimpleType","primitiveType":"string"},"isOptional":false}]},{"$type":"Interface","name":"EbnfExceptionPostfix","superTypes":[{"$ref":"#/interfaces@6"}],"attributes":[{"$type":"TypeAttribute","name":"except","type":{"$type":"SimpleType","typeRef":{"$ref":"#/interfaces@5"}},"isOptional":false}]}],"imports":[],"types":[]}`)), "RailroadEbnfGrammarGrammar"), dy, fk = /* @__PURE__ */ s(() => dy ?? (dy = Xe(`{"$type":"Grammar","isDeclared":true,"name":"RailroadGrammar","rules":[{"$type":"TerminalRule","name":"TITLE","definition":{"$type":"RegexToken","regex":"/title(?:[\\\\t ][^\\\\n\\\\r]*?(?=%%)|[\\\\t ][^\\\\n\\\\r]*|)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ACC_TITLE","definition":{"$type":"RegexToken","regex":"/accTitle[\\\\t ]*:(?:[^\\\\n\\\\r]*?(?=%%)|[^\\\\n\\\\r]*)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ACC_DESCR","definition":{"$type":"RegexToken","regex":"/accDescr(?:[\\\\t ]*:([^\\\\n\\\\r]*?(?=%%)|[^\\\\n\\\\r]*)|\\\\s*{([^}]*)})/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"RR_ID","type":{"$type":"ReturnType","name":"string"},"definition":{"$type":"RegexToken","regex":"/[A-Z_a-z][\\\\w-]*/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"RR_STRING","type":{"$type":"ReturnType","name":"string"},"definition":{"$type":"RegexToken","regex":"/\\"([^\\"\\\\\\\\]|\\\\\\\\.)*\\"|'([^'\\\\\\\\]|\\\\\\\\.)*'/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","hidden":true,"name":"RR_WHITESPACE","definition":{"$type":"RegexToken","regex":"/[\\\\t \\\\r\\\\n]+/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"RR_YAML","definition":{"$type":"RegexToken","regex":"/---[\\\\t ]*\\\\r?\\\\n(?:[\\\\S\\\\s]*?\\\\r?\\\\n)?---(?:\\\\r?\\\\n|(?!\\\\S))/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"RR_DIRECTIVE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*%%{[\\\\S\\\\s]*?}%%(?:\\\\r?\\\\n|(?!\\\\S))/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"RR_SINGLE_LINE_COMMENT","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*%%[^\\\\n\\\\r]*/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"RR_BLOCK_COMMENT","definition":{"$type":"RegexToken","regex":"/\\\\/\\\\*[\\\\s\\\\S]*?\\\\*\\\\//","parenthesized":false},"fragment":false},{"$type":"ParserRule","entry":true,"name":"Railroad","returnType":{"$ref":"#/interfaces@0"},"definition":{"$type":"Group","elements":[{"$type":"Keyword","value":"railroad-beta"},{"$type":"Alternatives","elements":[{"$type":"Assignment","feature":"title","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@0"},"arguments":[]}},{"$type":"Assignment","feature":"accTitle","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@1"},"arguments":[]}},{"$type":"Assignment","feature":"accDescr","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@2"},"arguments":[]}}],"cardinality":"*"},{"$type":"Assignment","feature":"rules","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@11"},"arguments":[]},"cardinality":"*"}]},"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"RailroadRule","returnType":{"$ref":"#/interfaces@1"},"definition":{"$type":"Group","elements":[{"$type":"Assignment","feature":"name","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@3"},"arguments":[]}},{"$type":"Keyword","value":"="},{"$type":"Assignment","feature":"definition","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@12"},"arguments":[]}},{"$type":"Keyword","value":";"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"RailroadExpression","returnType":{"$ref":"#/interfaces@2"},"definition":{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@13"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@14"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@15"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@16"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@17"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@18"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@19"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@20"},"arguments":[]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"RailroadSequenceExpr","returnType":{"$ref":"#/interfaces@3"},"definition":{"$type":"Group","elements":[{"$type":"Keyword","value":"sequence"},{"$type":"Keyword","value":"("},{"$type":"Assignment","feature":"elements","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@12"},"arguments":[]}},{"$type":"Group","elements":[{"$type":"Keyword","value":","},{"$type":"Assignment","feature":"elements","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@12"},"arguments":[]}}],"cardinality":"*"},{"$type":"Keyword","value":")"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"RailroadChoiceExpr","returnType":{"$ref":"#/interfaces@4"},"definition":{"$type":"Group","elements":[{"$type":"Keyword","value":"choice"},{"$type":"Keyword","value":"("},{"$type":"Assignment","feature":"alternatives","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@12"},"arguments":[]}},{"$type":"Group","elements":[{"$type":"Keyword","value":","},{"$type":"Assignment","feature":"alternatives","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@12"},"arguments":[]}}],"cardinality":"*"},{"$type":"Keyword","value":")"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"RailroadOptionalExpr","returnType":{"$ref":"#/interfaces@5"},"definition":{"$type":"Group","elements":[{"$type":"Keyword","value":"optional"},{"$type":"Keyword","value":"("},{"$type":"Assignment","feature":"element","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@12"},"arguments":[]}},{"$type":"Keyword","value":")"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"RailroadOneOrMoreExpr","returnType":{"$ref":"#/interfaces@6"},"definition":{"$type":"Group","elements":[{"$type":"Keyword","value":"oneOrMore"},{"$type":"Keyword","value":"("},{"$type":"Assignment","feature":"element","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@12"},"arguments":[]}},{"$type":"Keyword","value":")"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"RailroadZeroOrMoreExpr","returnType":{"$ref":"#/interfaces@7"},"definition":{"$type":"Group","elements":[{"$type":"Keyword","value":"zeroOrMore"},{"$type":"Keyword","value":"("},{"$type":"Assignment","feature":"element","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@12"},"arguments":[]}},{"$type":"Keyword","value":")"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"RailroadTerminalExpr","returnType":{"$ref":"#/interfaces@8"},"definition":{"$type":"Group","elements":[{"$type":"Keyword","value":"terminal"},{"$type":"Keyword","value":"("},{"$type":"Assignment","feature":"value","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@4"},"arguments":[]}},{"$type":"Keyword","value":")"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"RailroadNonTerminalExpr","returnType":{"$ref":"#/interfaces@9"},"definition":{"$type":"Group","elements":[{"$type":"Keyword","value":"nonterminal"},{"$type":"Keyword","value":"("},{"$type":"Assignment","feature":"name","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@4"},"arguments":[]}},{"$type":"Keyword","value":")"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"RailroadSpecialExpr","returnType":{"$ref":"#/interfaces@10"},"definition":{"$type":"Group","elements":[{"$type":"Keyword","value":"special"},{"$type":"Keyword","value":"("},{"$type":"Assignment","feature":"text","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@4"},"arguments":[]}},{"$type":"Keyword","value":")"}]},"entry":false,"fragment":false,"parameters":[]}],"interfaces":[{"$type":"Interface","name":"Railroad","attributes":[{"$type":"TypeAttribute","name":"title","isOptional":true,"type":{"$type":"SimpleType","primitiveType":"string"}},{"$type":"TypeAttribute","name":"accTitle","isOptional":true,"type":{"$type":"SimpleType","primitiveType":"string"}},{"$type":"TypeAttribute","name":"accDescr","isOptional":true,"type":{"$type":"SimpleType","primitiveType":"string"}},{"$type":"TypeAttribute","name":"rules","type":{"$type":"ArrayType","elementType":{"$type":"SimpleType","typeRef":{"$ref":"#/interfaces@1"}}},"isOptional":false}],"superTypes":[]},{"$type":"Interface","name":"RailroadRule","attributes":[{"$type":"TypeAttribute","name":"name","type":{"$type":"SimpleType","primitiveType":"string"},"isOptional":false},{"$type":"TypeAttribute","name":"definition","type":{"$type":"SimpleType","typeRef":{"$ref":"#/interfaces@2"}},"isOptional":false}],"superTypes":[]},{"$type":"Interface","name":"RailroadExpression","attributes":[],"superTypes":[]},{"$type":"Interface","name":"RailroadSequenceExpr","superTypes":[{"$ref":"#/interfaces@2"}],"attributes":[{"$type":"TypeAttribute","name":"elements","type":{"$type":"ArrayType","elementType":{"$type":"SimpleType","typeRef":{"$ref":"#/interfaces@2"}}},"isOptional":false}]},{"$type":"Interface","name":"RailroadChoiceExpr","superTypes":[{"$ref":"#/interfaces@2"}],"attributes":[{"$type":"TypeAttribute","name":"alternatives","type":{"$type":"ArrayType","elementType":{"$type":"SimpleType","typeRef":{"$ref":"#/interfaces@2"}}},"isOptional":false}]},{"$type":"Interface","name":"RailroadOptionalExpr","superTypes":[{"$ref":"#/interfaces@2"}],"attributes":[{"$type":"TypeAttribute","name":"element","type":{"$type":"SimpleType","typeRef":{"$ref":"#/interfaces@2"}},"isOptional":false}]},{"$type":"Interface","name":"RailroadOneOrMoreExpr","superTypes":[{"$ref":"#/interfaces@2"}],"attributes":[{"$type":"TypeAttribute","name":"element","type":{"$type":"SimpleType","typeRef":{"$ref":"#/interfaces@2"}},"isOptional":false}]},{"$type":"Interface","name":"RailroadZeroOrMoreExpr","superTypes":[{"$ref":"#/interfaces@2"}],"attributes":[{"$type":"TypeAttribute","name":"element","type":{"$type":"SimpleType","typeRef":{"$ref":"#/interfaces@2"}},"isOptional":false}]},{"$type":"Interface","name":"RailroadTerminalExpr","superTypes":[{"$ref":"#/interfaces@2"}],"attributes":[{"$type":"TypeAttribute","name":"value","type":{"$type":"SimpleType","primitiveType":"string"},"isOptional":false}]},{"$type":"Interface","name":"RailroadNonTerminalExpr","superTypes":[{"$ref":"#/interfaces@2"}],"attributes":[{"$type":"TypeAttribute","name":"name","type":{"$type":"SimpleType","primitiveType":"string"},"isOptional":false}]},{"$type":"Interface","name":"RailroadSpecialExpr","superTypes":[{"$ref":"#/interfaces@2"}],"attributes":[{"$type":"TypeAttribute","name":"text","type":{"$type":"SimpleType","primitiveType":"string"},"isOptional":false}]}],"imports":[],"types":[]}`)), "RailroadGrammarGrammar"), my, pk = /* @__PURE__ */ s(() => my ?? (my = Xe(`{"$type":"Grammar","isDeclared":true,"name":"RailroadPegGrammar","rules":[{"$type":"TerminalRule","name":"TITLE","definition":{"$type":"RegexToken","regex":"/title(?:[\\\\t ][^\\\\n\\\\r]*?(?=%%)|[\\\\t ][^\\\\n\\\\r]*|)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ACC_TITLE","definition":{"$type":"RegexToken","regex":"/accTitle[\\\\t ]*:(?:[^\\\\n\\\\r]*?(?=%%)|[^\\\\n\\\\r]*)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ACC_DESCR","definition":{"$type":"RegexToken","regex":"/accDescr(?:[\\\\t ]*:([^\\\\n\\\\r]*?(?=%%)|[^\\\\n\\\\r]*)|\\\\s*{([^}]*)})/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"PEG_ID","type":{"$type":"ReturnType","name":"string"},"definition":{"$type":"RegexToken","regex":"/[A-Z_a-z][\\\\w-]*/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"PEG_STRING","type":{"$type":"ReturnType","name":"string"},"definition":{"$type":"RegexToken","regex":"/\\"([^\\"\\\\\\\\]|\\\\\\\\.)*\\"|'([^'\\\\\\\\]|\\\\\\\\.)*'/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","hidden":true,"name":"PEG_WHITESPACE","definition":{"$type":"RegexToken","regex":"/[\\\\t \\\\r\\\\n]+/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"PEG_YAML","definition":{"$type":"RegexToken","regex":"/---[\\\\t ]*\\\\r?\\\\n(?:[\\\\S\\\\s]*?\\\\r?\\\\n)?---(?:\\\\r?\\\\n|(?!\\\\S))/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"PEG_DIRECTIVE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*%%{[\\\\S\\\\s]*?}%%(?:\\\\r?\\\\n|(?!\\\\S))/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"PEG_SINGLE_LINE_COMMENT","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*%%[^\\\\n\\\\r]*/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"PEG_LINE_COMMENT","definition":{"$type":"RegexToken","regex":"/#[^\\\\n\\\\r]*/","parenthesized":false},"fragment":false},{"$type":"ParserRule","entry":true,"name":"RailroadPeg","returnType":{"$ref":"#/interfaces@0"},"definition":{"$type":"Group","elements":[{"$type":"Keyword","value":"railroad-peg-beta"},{"$type":"Alternatives","elements":[{"$type":"Assignment","feature":"title","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@0"},"arguments":[]}},{"$type":"Assignment","feature":"accTitle","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@1"},"arguments":[]}},{"$type":"Assignment","feature":"accDescr","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@2"},"arguments":[]}}],"cardinality":"*"},{"$type":"Assignment","feature":"rules","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@11"},"arguments":[]},"cardinality":"*"}]},"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"PegRule","returnType":{"$ref":"#/interfaces@1"},"definition":{"$type":"Group","elements":[{"$type":"Assignment","feature":"name","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@3"},"arguments":[]}},{"$type":"Keyword","value":"<-"},{"$type":"Assignment","feature":"definition","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@12"},"arguments":[]}},{"$type":"Keyword","value":";"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"PegOrderedChoice","returnType":{"$ref":"#/interfaces@2"},"definition":{"$type":"Group","elements":[{"$type":"Assignment","feature":"alternatives","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@13"},"arguments":[]}},{"$type":"Group","elements":[{"$type":"Keyword","value":"/"},{"$type":"Assignment","feature":"alternatives","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@13"},"arguments":[]}}],"cardinality":"*"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"PegSequence","returnType":{"$ref":"#/interfaces@3"},"definition":{"$type":"Assignment","feature":"elements","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@14"},"arguments":[]},"cardinality":"+"},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"PegPrefix","returnType":{"$ref":"#/interfaces@4"},"definition":{"$type":"Group","elements":[{"$type":"Alternatives","elements":[{"$type":"Assignment","feature":"operator","operator":"=","terminal":{"$type":"Keyword","value":"&"}},{"$type":"Assignment","feature":"operator","operator":"=","terminal":{"$type":"Keyword","value":"!"}}],"cardinality":"?"},{"$type":"Assignment","feature":"suffix","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@15"},"arguments":[]}}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"PegSuffix","returnType":{"$ref":"#/interfaces@5"},"definition":{"$type":"Group","elements":[{"$type":"Assignment","feature":"primary","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@16"},"arguments":[]}},{"$type":"Alternatives","elements":[{"$type":"Assignment","feature":"operator","operator":"=","terminal":{"$type":"Keyword","value":"?"}},{"$type":"Assignment","feature":"operator","operator":"=","terminal":{"$type":"Keyword","value":"*"}},{"$type":"Assignment","feature":"operator","operator":"=","terminal":{"$type":"Keyword","value":"+"}}],"cardinality":"?"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"PegPrimary","returnType":{"$ref":"#/interfaces@6"},"definition":{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@17"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@18"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@19"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@20"},"arguments":[]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"PegLiteral","returnType":{"$ref":"#/interfaces@7"},"definition":{"$type":"Assignment","feature":"value","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@4"},"arguments":[]}},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"PegIdentifier","returnType":{"$ref":"#/interfaces@8"},"definition":{"$type":"Assignment","feature":"name","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@3"},"arguments":[]}},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"PegGroup","returnType":{"$ref":"#/interfaces@9"},"definition":{"$type":"Group","elements":[{"$type":"Keyword","value":"("},{"$type":"Assignment","feature":"element","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@12"},"arguments":[]}},{"$type":"Keyword","value":")"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"PegAny","returnType":{"$ref":"#/interfaces@10"},"definition":{"$type":"Assignment","feature":"dot","operator":"=","terminal":{"$type":"Keyword","value":"."}},"entry":false,"fragment":false,"parameters":[]}],"interfaces":[{"$type":"Interface","name":"RailroadPeg","attributes":[{"$type":"TypeAttribute","name":"title","isOptional":true,"type":{"$type":"SimpleType","primitiveType":"string"}},{"$type":"TypeAttribute","name":"accTitle","isOptional":true,"type":{"$type":"SimpleType","primitiveType":"string"}},{"$type":"TypeAttribute","name":"accDescr","isOptional":true,"type":{"$type":"SimpleType","primitiveType":"string"}},{"$type":"TypeAttribute","name":"rules","type":{"$type":"ArrayType","elementType":{"$type":"SimpleType","typeRef":{"$ref":"#/interfaces@1"}}},"isOptional":false}],"superTypes":[]},{"$type":"Interface","name":"PegRule","attributes":[{"$type":"TypeAttribute","name":"name","type":{"$type":"SimpleType","primitiveType":"string"},"isOptional":false},{"$type":"TypeAttribute","name":"definition","type":{"$type":"SimpleType","typeRef":{"$ref":"#/interfaces@2"}},"isOptional":false}],"superTypes":[]},{"$type":"Interface","name":"PegOrderedChoice","attributes":[{"$type":"TypeAttribute","name":"alternatives","type":{"$type":"ArrayType","elementType":{"$type":"SimpleType","typeRef":{"$ref":"#/interfaces@3"}}},"isOptional":false}],"superTypes":[]},{"$type":"Interface","name":"PegSequence","attributes":[{"$type":"TypeAttribute","name":"elements","type":{"$type":"ArrayType","elementType":{"$type":"SimpleType","typeRef":{"$ref":"#/interfaces@4"}}},"isOptional":false}],"superTypes":[]},{"$type":"Interface","name":"PegPrefix","attributes":[{"$type":"TypeAttribute","name":"operator","isOptional":true,"type":{"$type":"SimpleType","primitiveType":"string"}},{"$type":"TypeAttribute","name":"suffix","type":{"$type":"SimpleType","typeRef":{"$ref":"#/interfaces@5"}},"isOptional":false}],"superTypes":[]},{"$type":"Interface","name":"PegSuffix","attributes":[{"$type":"TypeAttribute","name":"primary","type":{"$type":"SimpleType","typeRef":{"$ref":"#/interfaces@6"}},"isOptional":false},{"$type":"TypeAttribute","name":"operator","isOptional":true,"type":{"$type":"SimpleType","primitiveType":"string"}}],"superTypes":[]},{"$type":"Interface","name":"PegPrimary","attributes":[],"superTypes":[]},{"$type":"Interface","name":"PegLiteral","superTypes":[{"$ref":"#/interfaces@6"}],"attributes":[{"$type":"TypeAttribute","name":"value","type":{"$type":"SimpleType","primitiveType":"string"},"isOptional":false}]},{"$type":"Interface","name":"PegIdentifier","superTypes":[{"$ref":"#/interfaces@6"}],"attributes":[{"$type":"TypeAttribute","name":"name","type":{"$type":"SimpleType","primitiveType":"string"},"isOptional":false}]},{"$type":"Interface","name":"PegGroup","superTypes":[{"$ref":"#/interfaces@6"}],"attributes":[{"$type":"TypeAttribute","name":"element","type":{"$type":"SimpleType","typeRef":{"$ref":"#/interfaces@2"}},"isOptional":false}]},{"$type":"Interface","name":"PegAny","superTypes":[{"$ref":"#/interfaces@6"}],"attributes":[{"$type":"TypeAttribute","name":"dot","type":{"$type":"SimpleType","primitiveType":"string"},"isOptional":false}]}],"imports":[],"types":[]}`)), "RailroadPegGrammarGrammar"), hy, dk = /* @__PURE__ */ s(() => hy ?? (hy = Xe(`{"$type":"Grammar","isDeclared":true,"name":"TreemapGrammar","rules":[{"$type":"ParserRule","fragment":true,"name":"TitleAndAccessibilities","definition":{"$type":"Alternatives","elements":[{"$type":"Assignment","feature":"accDescr","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@2"},"arguments":[]}},{"$type":"Assignment","feature":"accTitle","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@3"},"arguments":[]}},{"$type":"Assignment","feature":"title","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@4"},"arguments":[]}}],"cardinality":"+"},"entry":false,"parameters":[]},{"$type":"TerminalRule","name":"BOOLEAN","type":{"$type":"ReturnType","name":"boolean"},"definition":{"$type":"TerminalAlternatives","elements":[{"$type":"CharacterRange","left":{"$type":"Keyword","value":"true"},"parenthesized":false},{"$type":"CharacterRange","left":{"$type":"Keyword","value":"false"},"parenthesized":false}],"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ACC_DESCR","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*accDescr(?:[\\\\t ]*:([^\\\\n\\\\r]*?(?=%%)|[^\\\\n\\\\r]*)|\\\\s*{([^}]*)})/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ACC_TITLE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*accTitle[\\\\t ]*:(?:[^\\\\n\\\\r]*?(?=%%)|[^\\\\n\\\\r]*)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"TITLE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*title(?:[\\\\t ][^\\\\n\\\\r]*?(?=%%)|[\\\\t ][^\\\\n\\\\r]*|)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"ParserRule","entry":true,"name":"Treemap","returnType":{"$ref":"#/interfaces@4"},"definition":{"$type":"Group","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@6"},"arguments":[]},{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@0"},"arguments":[]},{"$type":"Assignment","feature":"TreemapRows","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@15"},"arguments":[]}}],"cardinality":"*"}]},"fragment":false,"parameters":[]},{"$type":"TerminalRule","name":"TREEMAP_KEYWORD","definition":{"$type":"TerminalAlternatives","elements":[{"$type":"CharacterRange","left":{"$type":"Keyword","value":"treemap-beta"},"parenthesized":false},{"$type":"CharacterRange","left":{"$type":"Keyword","value":"treemap"},"parenthesized":false}],"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"CLASS_DEF","definition":{"$type":"RegexToken","regex":"/classDef\\\\s+([a-zA-Z_][a-zA-Z0-9_]+)(?:\\\\s+([^;\\\\r\\\\n]*))?(?:;)?/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"STYLE_SEPARATOR","definition":{"$type":"CharacterRange","left":{"$type":"Keyword","value":":::"},"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"SEPARATOR","definition":{"$type":"CharacterRange","left":{"$type":"Keyword","value":":"},"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"COMMA","definition":{"$type":"CharacterRange","left":{"$type":"Keyword","value":","},"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"INDENTATION","definition":{"$type":"RegexToken","regex":"/[ \\\\t]{1,}/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","hidden":true,"name":"WS","definition":{"$type":"RegexToken","regex":"/[ \\\\t]+/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"ML_COMMENT","definition":{"$type":"RegexToken","regex":"/\\\\%\\\\%[^\\\\n]*/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"NL","definition":{"$type":"RegexToken","regex":"/\\\\r?\\\\n/","parenthesized":false},"fragment":false},{"$type":"ParserRule","name":"TreemapRow","definition":{"$type":"Group","elements":[{"$type":"Assignment","feature":"indent","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@11"},"arguments":[]},"cardinality":"?"},{"$type":"Alternatives","elements":[{"$type":"Assignment","feature":"item","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@17"},"arguments":[]}},{"$type":"RuleCall","rule":{"$ref":"#/rules@16"},"arguments":[]}]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"ClassDef","dataType":"string","definition":{"$type":"RuleCall","rule":{"$ref":"#/rules@7"},"arguments":[]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"Item","returnType":{"$ref":"#/interfaces@0"},"definition":{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@19"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@18"},"arguments":[]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"Section","returnType":{"$ref":"#/interfaces@1"},"definition":{"$type":"Group","elements":[{"$type":"Assignment","feature":"name","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@23"},"arguments":[]}},{"$type":"Group","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@8"},"arguments":[]},{"$type":"Assignment","feature":"classSelector","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@20"},"arguments":[]}}],"cardinality":"?"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"Leaf","returnType":{"$ref":"#/interfaces@2"},"definition":{"$type":"Group","elements":[{"$type":"Assignment","feature":"name","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@23"},"arguments":[]}},{"$type":"RuleCall","rule":{"$ref":"#/rules@11"},"arguments":[],"cardinality":"?"},{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@9"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@10"},"arguments":[]}]},{"$type":"RuleCall","rule":{"$ref":"#/rules@11"},"arguments":[],"cardinality":"?"},{"$type":"Assignment","feature":"value","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@22"},"arguments":[]}},{"$type":"Group","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@8"},"arguments":[]},{"$type":"Assignment","feature":"classSelector","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@20"},"arguments":[]}}],"cardinality":"?"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"TerminalRule","name":"ID2","definition":{"$type":"RegexToken","regex":"/[a-zA-Z_][a-zA-Z0-9_]*/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"NUMBER2","definition":{"$type":"RegexToken","regex":"/[0-9_\\\\.\\\\,]+/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"ParserRule","name":"MyNumber","dataType":"number","definition":{"$type":"RuleCall","rule":{"$ref":"#/rules@21"},"arguments":[]},"entry":false,"fragment":false,"parameters":[]},{"$type":"TerminalRule","name":"STRING2","definition":{"$type":"RegexToken","regex":"/\\"[^\\"]*\\"|'[^']*'/","parenthesized":false},"fragment":false,"hidden":false}],"interfaces":[{"$type":"Interface","name":"Item","attributes":[{"$type":"TypeAttribute","name":"name","type":{"$type":"SimpleType","primitiveType":"string"},"isOptional":false},{"$type":"TypeAttribute","name":"classSelector","isOptional":true,"type":{"$type":"SimpleType","primitiveType":"string"}}],"superTypes":[]},{"$type":"Interface","name":"Section","superTypes":[{"$ref":"#/interfaces@0"}],"attributes":[]},{"$type":"Interface","name":"Leaf","superTypes":[{"$ref":"#/interfaces@0"}],"attributes":[{"$type":"TypeAttribute","name":"value","type":{"$type":"SimpleType","primitiveType":"number"},"isOptional":false}]},{"$type":"Interface","name":"ClassDefStatement","attributes":[{"$type":"TypeAttribute","name":"className","type":{"$type":"SimpleType","primitiveType":"string"},"isOptional":false},{"$type":"TypeAttribute","name":"styleText","type":{"$type":"SimpleType","primitiveType":"string"},"isOptional":false}],"superTypes":[]},{"$type":"Interface","name":"Treemap","attributes":[{"$type":"TypeAttribute","name":"TreemapRows","type":{"$type":"ArrayType","elementType":{"$type":"SimpleType","typeRef":{"$ref":"#/rules@15"}}},"isOptional":false},{"$type":"TypeAttribute","name":"title","isOptional":true,"type":{"$type":"SimpleType","primitiveType":"string"}},{"$type":"TypeAttribute","name":"accTitle","isOptional":true,"type":{"$type":"SimpleType","primitiveType":"string"}},{"$type":"TypeAttribute","name":"accDescr","isOptional":true,"type":{"$type":"SimpleType","primitiveType":"string"}}],"superTypes":[]}],"imports":[],"types":[],"$comment":"/**\\n * Treemap grammar for Langium\\n * Converted from mindmap grammar\\n *\\n * The ML_COMMENT and NL hidden terminals handle whitespace, comments, and newlines\\n * before the treemap keyword, allowing for empty lines and comments before the\\n * treemap declaration.\\n */"}`)), "TreemapGrammarGrammar"), yy, mk = /* @__PURE__ */ s(() => yy ?? (yy = Xe(`{"$type":"Grammar","isDeclared":true,"name":"TreeViewGrammar","rules":[{"$type":"TerminalRule","name":"ACC_DESCR","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*accDescr(?:[\\\\t ]*:([^\\\\n\\\\r]*?(?=%%)|[^\\\\n\\\\r]*)|\\\\s*{([^}]*)})/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ACC_TITLE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*accTitle[\\\\t ]*:(?:[^\\\\n\\\\r]*?(?=%%)|[^\\\\n\\\\r]*)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"TITLE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*title(?:[\\\\t ][^\\\\n\\\\r]*?(?=%%)|[\\\\t ][^\\\\n\\\\r]*|)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"ParserRule","entry":true,"name":"TreeView","returnType":{"$ref":"#/interfaces@0"},"definition":{"$type":"Group","elements":[{"$type":"Keyword","value":"treeView-beta"},{"$type":"RuleCall","rule":{"$ref":"#/rules@4"},"arguments":[],"cardinality":"?"},{"$type":"Assignment","feature":"nodes","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@14"},"arguments":[]},"cardinality":"*"}]},"fragment":false,"parameters":[]},{"$type":"ParserRule","fragment":true,"name":"TitleAndAccessibilities","definition":{"$type":"Alternatives","elements":[{"$type":"Assignment","feature":"accDescr","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@0"},"arguments":[]}},{"$type":"Assignment","feature":"accTitle","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@1"},"arguments":[]}},{"$type":"Assignment","feature":"title","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@2"},"arguments":[]}}],"cardinality":"+"},"entry":false,"parameters":[]},{"$type":"TerminalRule","name":"CLASS_ANNOTATION","definition":{"$type":"RegexToken","regex":"/[ \\\\t]+:::[ \\\\t]*[A-Za-z_][\\\\w-]*/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ICON_ANNOTATION","definition":{"$type":"RegexToken","regex":"/[ \\\\t]+icon\\\\([\\\\w-]*(?::[\\\\w-]+)?\\\\)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"DESC_ANNOTATION","definition":{"$type":"RegexToken","regex":"/[ \\\\t]+##[^\\\\n\\\\r]*/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"INDENTATION","definition":{"$type":"RegexToken","regex":"/[ \\\\t]{1,}/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"QUOTED_NAME","definition":{"$type":"RegexToken","regex":"/\\"[^\\"]*\\"|'[^']*'/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","hidden":true,"name":"WS","definition":{"$type":"RegexToken","regex":"/[ \\\\t]+/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"ML_COMMENT","definition":{"$type":"RegexToken","regex":"/\\\\%\\\\%[^\\\\n]*/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"NL","definition":{"$type":"RegexToken","regex":"/\\\\r?\\\\n/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","name":"BARE_NAME","definition":{"$type":"RegexToken","regex":"/(?!:::|icon\\\\(|##)[^ \\\\t\\\\n\\\\r\\"'](?:(?![ \\\\t]+:::[ \\\\t]*[A-Za-z_]|[ \\\\t]+icon\\\\(|[ \\\\t]+##)[^\\\\n\\\\r])*/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"ParserRule","name":"TreeNode","definition":{"$type":"Group","elements":[{"$type":"Assignment","feature":"indent","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@8"},"arguments":[]},"cardinality":"?"},{"$type":"Alternatives","elements":[{"$type":"Assignment","feature":"name","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@9"},"arguments":[]}},{"$type":"Assignment","feature":"name","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@13"},"arguments":[]}}]},{"$type":"Alternatives","elements":[{"$type":"Assignment","feature":"classAnnotation","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@5"},"arguments":[]}},{"$type":"Assignment","feature":"iconAnnotation","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@6"},"arguments":[]}},{"$type":"Assignment","feature":"descAnnotation","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@7"},"arguments":[]}}],"cardinality":"*"}]},"entry":false,"fragment":false,"parameters":[]}],"interfaces":[{"$type":"Interface","name":"TreeView","attributes":[{"$type":"TypeAttribute","name":"nodes","type":{"$type":"ArrayType","elementType":{"$type":"SimpleType","typeRef":{"$ref":"#/rules@14"}}},"isOptional":false},{"$type":"TypeAttribute","name":"title","isOptional":true,"type":{"$type":"SimpleType","primitiveType":"string"}},{"$type":"TypeAttribute","name":"accTitle","isOptional":true,"type":{"$type":"SimpleType","primitiveType":"string"}},{"$type":"TypeAttribute","name":"accDescr","isOptional":true,"type":{"$type":"SimpleType","primitiveType":"string"}}],"superTypes":[]}],"imports":[],"types":[],"$comment":"/**\\n * TreeView grammar for Langium\\n *\\n * Supports both quoted labels (\\"my file\\") and bare labels (index.js).\\n * Annotations (:::class, icon(), ## description) are parsed directly into\\n * AST fields by the grammar. Value conversion for stripping quotes, extracting\\n * class names, icon names, and description text happens in valueConverter.ts.\\n *\\n * The ML_COMMENT and NL hidden terminals handle whitespace, comments, and newlines\\n * before the treeView keyword, allowing for empty lines and comments before the\\n * treeView declaration.\\n */"}`)), "TreeViewGrammarGrammar"), gy, hk = /* @__PURE__ */ s(() => gy ?? (gy = Xe(`{"$type":"Grammar","isDeclared":true,"name":"WardleyGrammar","imports":[],"rules":[{"$type":"ParserRule","entry":true,"name":"Wardley","definition":{"$type":"Group","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@52"},"arguments":[],"cardinality":"*"},{"$type":"RuleCall","rule":{"$ref":"#/rules@25"},"arguments":[]},{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@52"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@42"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@1"},"arguments":[]}],"cardinality":"*"}]},"fragment":false,"parameters":[]},{"$type":"ParserRule","fragment":true,"name":"Statement","definition":{"$type":"Alternatives","elements":[{"$type":"Assignment","feature":"size","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@2"},"arguments":[]}},{"$type":"Assignment","feature":"evolution","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@3"},"arguments":[]}},{"$type":"Assignment","feature":"anchors","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@5"},"arguments":[]}},{"$type":"Assignment","feature":"components","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@6"},"arguments":[]}},{"$type":"Assignment","feature":"links","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@9"},"arguments":[]}},{"$type":"Assignment","feature":"evolves","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@10"},"arguments":[]}},{"$type":"Assignment","feature":"pipelines","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@11"},"arguments":[]}},{"$type":"Assignment","feature":"notes","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@13"},"arguments":[]}},{"$type":"Assignment","feature":"annotations","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@14"},"arguments":[]}},{"$type":"Assignment","feature":"annotation","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@15"},"arguments":[]}},{"$type":"Assignment","feature":"accelerators","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@17"},"arguments":[]}},{"$type":"Assignment","feature":"deaccelerators","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@18"},"arguments":[]}}]},"entry":false,"parameters":[]},{"$type":"ParserRule","name":"Size","definition":{"$type":"Group","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@26"},"arguments":[]},{"$type":"Keyword","value":"["},{"$type":"Assignment","feature":"width","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@48"},"arguments":[]}},{"$type":"Keyword","value":","},{"$type":"Assignment","feature":"height","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@48"},"arguments":[]}},{"$type":"Keyword","value":"]"},{"$type":"RuleCall","rule":{"$ref":"#/rules@41"},"arguments":[]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"Evolution","definition":{"$type":"Group","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@27"},"arguments":[]},{"$type":"Assignment","feature":"stages","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@4"},"arguments":[]}},{"$type":"Group","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@20"},"arguments":[]},{"$type":"Assignment","feature":"stages","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@4"},"arguments":[]}}],"cardinality":"+"},{"$type":"RuleCall","rule":{"$ref":"#/rules@41"},"arguments":[]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"EvolutionStage","definition":{"$type":"Group","elements":[{"$type":"Assignment","feature":"name","operator":"=","terminal":{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@51"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@50"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@39"},"arguments":[]}]}},{"$type":"Group","elements":[{"$type":"Keyword","value":"@"},{"$type":"Assignment","feature":"boundary","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@19"},"arguments":[]}}],"cardinality":"?"},{"$type":"Group","elements":[{"$type":"Keyword","value":"/"},{"$type":"Assignment","feature":"secondName","operator":"=","terminal":{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@51"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@50"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@39"},"arguments":[]}]}}],"cardinality":"?"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"Anchor","definition":{"$type":"Group","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@28"},"arguments":[]},{"$type":"Assignment","feature":"name","operator":"=","terminal":{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@50"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@51"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@39"},"arguments":[]}]}},{"$type":"Keyword","value":"["},{"$type":"Assignment","feature":"visibility","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@19"},"arguments":[]}},{"$type":"Keyword","value":","},{"$type":"Assignment","feature":"evolution","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@19"},"arguments":[]}},{"$type":"Keyword","value":"]"},{"$type":"RuleCall","rule":{"$ref":"#/rules@41"},"arguments":[]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"Component","definition":{"$type":"Group","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@29"},"arguments":[]},{"$type":"Assignment","feature":"name","operator":"=","terminal":{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@50"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@51"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@39"},"arguments":[]}]}},{"$type":"Keyword","value":"["},{"$type":"Assignment","feature":"visibility","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@19"},"arguments":[]}},{"$type":"Keyword","value":","},{"$type":"Assignment","feature":"evolution","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@19"},"arguments":[]}},{"$type":"Keyword","value":"]"},{"$type":"Assignment","feature":"label","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@7"},"arguments":[]},"cardinality":"?"},{"$type":"Assignment","feature":"decorator","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@8"},"arguments":[]},"cardinality":"?"},{"$type":"Alternatives","elements":[{"$type":"Assignment","feature":"inertia","operator":"?=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@31"},"arguments":[]}},{"$type":"Group","elements":[{"$type":"Keyword","value":"("},{"$type":"Assignment","feature":"inertia","operator":"?=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@31"},"arguments":[]}},{"$type":"Keyword","value":")"}]}],"cardinality":"?"},{"$type":"RuleCall","rule":{"$ref":"#/rules@41"},"arguments":[]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"Label","definition":{"$type":"Group","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@30"},"arguments":[]},{"$type":"Keyword","value":"["},{"$type":"Assignment","feature":"negX","operator":"?=","terminal":{"$type":"Keyword","value":"-"},"cardinality":"?"},{"$type":"Assignment","feature":"offsetX","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@48"},"arguments":[]}},{"$type":"Keyword","value":","},{"$type":"Assignment","feature":"negY","operator":"?=","terminal":{"$type":"Keyword","value":"-"},"cardinality":"?"},{"$type":"Assignment","feature":"offsetY","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@48"},"arguments":[]}},{"$type":"Keyword","value":"]"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"Decorator","definition":{"$type":"Group","elements":[{"$type":"Keyword","value":"("},{"$type":"Assignment","feature":"strategy","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@24"},"arguments":[]}},{"$type":"Keyword","value":")"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"Link","definition":{"$type":"Group","elements":[{"$type":"Assignment","feature":"from","operator":"=","terminal":{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@50"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@51"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@39"},"arguments":[]}]}},{"$type":"Assignment","feature":"fromPort","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@21"},"arguments":[]},"cardinality":"?"},{"$type":"Assignment","feature":"arrow","operator":"=","terminal":{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@22"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@20"},"arguments":[]}]},"cardinality":"?"},{"$type":"Assignment","feature":"to","operator":"=","terminal":{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@50"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@51"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@39"},"arguments":[]}]}},{"$type":"Assignment","feature":"toPort","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@21"},"arguments":[]},"cardinality":"?"},{"$type":"Assignment","feature":"linkLabel","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@23"},"arguments":[]},"cardinality":"?"},{"$type":"RuleCall","rule":{"$ref":"#/rules@41"},"arguments":[]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"Evolve","definition":{"$type":"Group","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@32"},"arguments":[]},{"$type":"Assignment","feature":"component","operator":"=","terminal":{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@50"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@51"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@39"},"arguments":[]}]}},{"$type":"Assignment","feature":"target","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@19"},"arguments":[]}},{"$type":"RuleCall","rule":{"$ref":"#/rules@41"},"arguments":[]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"Pipeline","definition":{"$type":"Group","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@33"},"arguments":[]},{"$type":"Assignment","feature":"parent","operator":"=","terminal":{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@50"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@51"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@39"},"arguments":[]}]}},{"$type":"Keyword","value":"{"},{"$type":"RuleCall","rule":{"$ref":"#/rules@52"},"arguments":[],"cardinality":"+"},{"$type":"Assignment","feature":"components","operator":"+=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@12"},"arguments":[]},"cardinality":"+"},{"$type":"Keyword","value":"}"},{"$type":"RuleCall","rule":{"$ref":"#/rules@41"},"arguments":[]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"PipelineComponent","definition":{"$type":"Group","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@29"},"arguments":[]},{"$type":"Assignment","feature":"name","operator":"=","terminal":{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@50"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@51"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@39"},"arguments":[]}]}},{"$type":"Keyword","value":"["},{"$type":"Assignment","feature":"evolution","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@19"},"arguments":[]}},{"$type":"Keyword","value":"]"},{"$type":"Assignment","feature":"label","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@7"},"arguments":[]},"cardinality":"?"},{"$type":"RuleCall","rule":{"$ref":"#/rules@41"},"arguments":[]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"Note","definition":{"$type":"Group","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@34"},"arguments":[]},{"$type":"Assignment","feature":"text","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@50"},"arguments":[]}},{"$type":"Keyword","value":"["},{"$type":"Assignment","feature":"visibility","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@19"},"arguments":[]}},{"$type":"Keyword","value":","},{"$type":"Assignment","feature":"evolution","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@19"},"arguments":[]}},{"$type":"Keyword","value":"]"},{"$type":"RuleCall","rule":{"$ref":"#/rules@41"},"arguments":[]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"Annotations","definition":{"$type":"Group","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@35"},"arguments":[]},{"$type":"Keyword","value":"["},{"$type":"Assignment","feature":"x","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@16"},"arguments":[]}},{"$type":"Keyword","value":","},{"$type":"Assignment","feature":"y","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@16"},"arguments":[]}},{"$type":"Keyword","value":"]"},{"$type":"RuleCall","rule":{"$ref":"#/rules@41"},"arguments":[]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"Annotation","definition":{"$type":"Group","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@36"},"arguments":[]},{"$type":"Assignment","feature":"number","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@48"},"arguments":[]}},{"$type":"Keyword","value":","},{"$type":"Keyword","value":"["},{"$type":"Assignment","feature":"x","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@16"},"arguments":[]}},{"$type":"Keyword","value":","},{"$type":"Assignment","feature":"y","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@16"},"arguments":[]}},{"$type":"Keyword","value":"]"},{"$type":"Assignment","feature":"text","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@50"},"arguments":[]}},{"$type":"RuleCall","rule":{"$ref":"#/rules@41"},"arguments":[]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"CoordinateValue","dataType":"number","definition":{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@19"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@48"},"arguments":[]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"Accelerator","definition":{"$type":"Group","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@37"},"arguments":[]},{"$type":"Assignment","feature":"name","operator":"=","terminal":{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@50"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@51"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@39"},"arguments":[]}]}},{"$type":"Keyword","value":"["},{"$type":"Assignment","feature":"x","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@19"},"arguments":[]}},{"$type":"Keyword","value":","},{"$type":"Assignment","feature":"y","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@19"},"arguments":[]}},{"$type":"Keyword","value":"]"},{"$type":"RuleCall","rule":{"$ref":"#/rules@41"},"arguments":[]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","name":"Deaccelerator","definition":{"$type":"Group","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@38"},"arguments":[]},{"$type":"Assignment","feature":"name","operator":"=","terminal":{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@50"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@51"},"arguments":[]},{"$type":"RuleCall","rule":{"$ref":"#/rules@39"},"arguments":[]}]}},{"$type":"Keyword","value":"["},{"$type":"Assignment","feature":"x","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@19"},"arguments":[]}},{"$type":"Keyword","value":","},{"$type":"Assignment","feature":"y","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@19"},"arguments":[]}},{"$type":"Keyword","value":"]"},{"$type":"RuleCall","rule":{"$ref":"#/rules@41"},"arguments":[]}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"TerminalRule","name":"WARDLEY_NUMBER","type":{"$type":"ReturnType","name":"number"},"definition":{"$type":"RegexToken","regex":"/[0-9]+\\\\.[0-9]+/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ARROW","definition":{"$type":"CharacterRange","left":{"$type":"Keyword","value":"->"},"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"LINK_PORT","definition":{"$type":"TerminalAlternatives","elements":[{"$type":"TerminalAlternatives","elements":[{"$type":"CharacterRange","left":{"$type":"Keyword","value":"+<>"},"parenthesized":false},{"$type":"CharacterRange","left":{"$type":"Keyword","value":"+>"},"parenthesized":false}],"parenthesized":false},{"$type":"CharacterRange","left":{"$type":"Keyword","value":"+<"},"parenthesized":false}],"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"LINK_ARROW","definition":{"$type":"TerminalAlternatives","elements":[{"$type":"TerminalAlternatives","elements":[{"$type":"TerminalAlternatives","elements":[{"$type":"TerminalAlternatives","elements":[{"$type":"TerminalAlternatives","elements":[{"$type":"CharacterRange","left":{"$type":"Keyword","value":"-->"},"parenthesized":false},{"$type":"CharacterRange","left":{"$type":"Keyword","value":"-.->"},"parenthesized":false}],"parenthesized":false},{"$type":"CharacterRange","left":{"$type":"Keyword","value":">"},"parenthesized":false}],"parenthesized":false},{"$type":"RegexToken","regex":"/\\\\+'[^']*'<>/","parenthesized":false}],"parenthesized":false},{"$type":"RegexToken","regex":"/\\\\+'[^']*'</","parenthesized":false}],"parenthesized":false},{"$type":"RegexToken","regex":"/\\\\+'[^']*'>/","parenthesized":false}],"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"LINK_LABEL","definition":{"$type":"RegexToken","regex":"/;[^\\\\n\\\\r]+/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"STRATEGY","definition":{"$type":"TerminalAlternatives","elements":[{"$type":"TerminalAlternatives","elements":[{"$type":"TerminalAlternatives","elements":[{"$type":"CharacterRange","left":{"$type":"Keyword","value":"build"},"parenthesized":false},{"$type":"CharacterRange","left":{"$type":"Keyword","value":"buy"},"parenthesized":false}],"parenthesized":false},{"$type":"CharacterRange","left":{"$type":"Keyword","value":"outsource"},"parenthesized":false}],"parenthesized":false},{"$type":"CharacterRange","left":{"$type":"Keyword","value":"market"},"parenthesized":false}],"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"KW_WARDLEY","definition":{"$type":"CharacterRange","left":{"$type":"Keyword","value":"wardley-beta"},"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"KW_SIZE","definition":{"$type":"CharacterRange","left":{"$type":"Keyword","value":"size"},"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"KW_EVOLUTION","definition":{"$type":"CharacterRange","left":{"$type":"Keyword","value":"evolution"},"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"KW_ANCHOR","definition":{"$type":"CharacterRange","left":{"$type":"Keyword","value":"anchor"},"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"KW_COMPONENT","definition":{"$type":"CharacterRange","left":{"$type":"Keyword","value":"component"},"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"KW_LABEL","definition":{"$type":"CharacterRange","left":{"$type":"Keyword","value":"label"},"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"KW_INERTIA","definition":{"$type":"CharacterRange","left":{"$type":"Keyword","value":"inertia"},"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"KW_EVOLVE","definition":{"$type":"CharacterRange","left":{"$type":"Keyword","value":"evolve"},"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"KW_PIPELINE","definition":{"$type":"CharacterRange","left":{"$type":"Keyword","value":"pipeline"},"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"KW_NOTE","definition":{"$type":"CharacterRange","left":{"$type":"Keyword","value":"note"},"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"KW_ANNOTATIONS","definition":{"$type":"CharacterRange","left":{"$type":"Keyword","value":"annotations"},"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"KW_ANNOTATION","definition":{"$type":"CharacterRange","left":{"$type":"Keyword","value":"annotation"},"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"KW_ACCELERATOR","definition":{"$type":"CharacterRange","left":{"$type":"Keyword","value":"accelerator"},"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"KW_DEACCELERATOR","definition":{"$type":"CharacterRange","left":{"$type":"Keyword","value":"deaccelerator"},"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"NAME_WITH_SPACES","definition":{"$type":"RegexToken","regex":"/(?!title\\\\s|accTitle|accDescr)[A-Za-z](?:[A-Za-z0-9_()&]|-(?!>))*(?:[ \\\\t]+[A-Za-z(](?:[A-Za-z0-9_()&]|-(?!>))*)*/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","hidden":true,"name":"WS","definition":{"$type":"RegexToken","regex":"/[ \\\\t]+/","parenthesized":false},"fragment":false},{"$type":"ParserRule","name":"EOL","dataType":"string","definition":{"$type":"Alternatives","elements":[{"$type":"RuleCall","rule":{"$ref":"#/rules@52"},"arguments":[],"cardinality":"+"},{"$type":"EndOfFile"}]},"entry":false,"fragment":false,"parameters":[]},{"$type":"ParserRule","fragment":true,"name":"TitleAndAccessibilities","definition":{"$type":"Group","elements":[{"$type":"Alternatives","elements":[{"$type":"Assignment","feature":"accDescr","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@44"},"arguments":[]}},{"$type":"Assignment","feature":"accTitle","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@45"},"arguments":[]}},{"$type":"Assignment","feature":"title","operator":"=","terminal":{"$type":"RuleCall","rule":{"$ref":"#/rules@46"},"arguments":[]}}]},{"$type":"RuleCall","rule":{"$ref":"#/rules@41"},"arguments":[]}],"cardinality":"+"},"entry":false,"parameters":[]},{"$type":"TerminalRule","name":"BOOLEAN","type":{"$type":"ReturnType","name":"boolean"},"definition":{"$type":"TerminalAlternatives","elements":[{"$type":"CharacterRange","left":{"$type":"Keyword","value":"true"},"parenthesized":false},{"$type":"CharacterRange","left":{"$type":"Keyword","value":"false"},"parenthesized":false}],"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ACC_DESCR","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*accDescr(?:[\\\\t ]*:([^\\\\n\\\\r]*?(?=%%)|[^\\\\n\\\\r]*)|\\\\s*{([^}]*)})/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ACC_TITLE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*accTitle[\\\\t ]*:(?:[^\\\\n\\\\r]*?(?=%%)|[^\\\\n\\\\r]*)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"TITLE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*title(?:[\\\\t ][^\\\\n\\\\r]*?(?=%%)|[\\\\t ][^\\\\n\\\\r]*|)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"FLOAT","type":{"$type":"ReturnType","name":"number"},"definition":{"$type":"RegexToken","regex":"/[0-9]+\\\\.[0-9]+(?!\\\\.)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"INT","type":{"$type":"ReturnType","name":"number"},"definition":{"$type":"RegexToken","regex":"/0|[1-9][0-9]*(?!\\\\.)/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"NUMBER","type":{"$type":"ReturnType","name":"number"},"definition":{"$type":"TerminalAlternatives","elements":[{"$type":"TerminalRuleCall","rule":{"$ref":"#/rules@47"},"parenthesized":false},{"$type":"TerminalRuleCall","rule":{"$ref":"#/rules@48"},"parenthesized":false}],"parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"STRING","type":{"$type":"ReturnType","name":"string"},"definition":{"$type":"RegexToken","regex":"/\\"([^\\"\\\\\\\\]|\\\\\\\\.)*\\"|'([^'\\\\\\\\]|\\\\\\\\.)*'/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"ID","type":{"$type":"ReturnType","name":"string"},"definition":{"$type":"RegexToken","regex":"/[\\\\w]([-\\\\w]*\\\\w)?/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","name":"NEWLINE","definition":{"$type":"RegexToken","regex":"/\\\\r?\\\\n/","parenthesized":false},"fragment":false,"hidden":false},{"$type":"TerminalRule","hidden":true,"name":"WHITESPACE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]+/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"YAML","definition":{"$type":"RegexToken","regex":"/---[\\\\t ]*\\\\r?\\\\n(?:[\\\\S\\\\s]*?\\\\r?\\\\n)?---(?:\\\\r?\\\\n|(?!\\\\S))/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"DIRECTIVE","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*%%{[\\\\S\\\\s]*?}%%(?:\\\\r?\\\\n|(?!\\\\S))/","parenthesized":false},"fragment":false},{"$type":"TerminalRule","hidden":true,"name":"SINGLE_LINE_COMMENT","definition":{"$type":"RegexToken","regex":"/[\\\\t ]*%%[^\\\\n\\\\r]*/","parenthesized":false},"fragment":false}],"interfaces":[],"types":[]}`)), "WardleyGrammarGrammar"), yk = {
  languageId: "architecture",
  fileExtensions: [".mmd", ".mermaid"],
  caseInsensitive: !1,
  mode: "production"
}, gk = {
  languageId: "cynefin",
  fileExtensions: [".mmd", ".mermaid"],
  caseInsensitive: !1,
  mode: "production"
}, vk = {
  languageId: "eventmodeling",
  fileExtensions: [".mmd", ".mermaid"],
  caseInsensitive: !1,
  mode: "production"
}, Tk = {
  languageId: "gitGraph",
  fileExtensions: [".mmd", ".mermaid"],
  caseInsensitive: !1,
  mode: "production"
}, $k = {
  languageId: "info",
  fileExtensions: [".mmd", ".mermaid"],
  caseInsensitive: !1,
  mode: "production"
}, Rk = {
  languageId: "packet",
  fileExtensions: [".mmd", ".mermaid"],
  caseInsensitive: !1,
  mode: "production"
}, Ak = {
  languageId: "pie",
  fileExtensions: [".mmd", ".mermaid"],
  caseInsensitive: !1,
  mode: "production"
}, Ek = {
  languageId: "radar",
  fileExtensions: [".mmd", ".mermaid"],
  caseInsensitive: !1,
  mode: "production"
}, Ck = {
  languageId: "railroadAbnf",
  fileExtensions: [".mmd", ".mermaid"],
  caseInsensitive: !1,
  mode: "production"
}, bk = {
  languageId: "railroadEbnf",
  fileExtensions: [".mmd", ".mermaid"],
  caseInsensitive: !1,
  mode: "production"
}, _k = {
  languageId: "railroad",
  fileExtensions: [".mmd", ".mermaid"],
  caseInsensitive: !1,
  mode: "production"
}, Sk = {
  languageId: "railroadPeg",
  fileExtensions: [".mmd", ".mermaid"],
  caseInsensitive: !1,
  mode: "production"
}, wk = {
  languageId: "treemap",
  fileExtensions: [".mmd", ".mermaid"],
  caseInsensitive: !1,
  mode: "production"
}, Pk = {
  languageId: "treeView",
  fileExtensions: [".mmd", ".mermaid"],
  caseInsensitive: !1,
  mode: "production"
}, Ik = {
  languageId: "wardley",
  fileExtensions: [".mmd", ".mermaid"],
  caseInsensitive: !1,
  mode: "production"
}, nt = {
  AstReflection: /* @__PURE__ */ s(() => new EE(), "AstReflection")
}, kk = {
  Grammar: /* @__PURE__ */ s(() => tk(), "Grammar"),
  LanguageMetaData: /* @__PURE__ */ s(() => yk, "LanguageMetaData"),
  parser: {}
}, Nk = {
  Grammar: /* @__PURE__ */ s(() => rk(), "Grammar"),
  LanguageMetaData: /* @__PURE__ */ s(() => gk, "LanguageMetaData"),
  parser: {}
}, Ok = {
  Grammar: /* @__PURE__ */ s(() => nk(), "Grammar"),
  LanguageMetaData: /* @__PURE__ */ s(() => vk, "LanguageMetaData"),
  parser: {}
}, Mk = {
  Grammar: /* @__PURE__ */ s(() => ak(), "Grammar"),
  LanguageMetaData: /* @__PURE__ */ s(() => Tk, "LanguageMetaData"),
  parser: {}
}, Lk = {
  Grammar: /* @__PURE__ */ s(() => ik(), "Grammar"),
  LanguageMetaData: /* @__PURE__ */ s(() => $k, "LanguageMetaData"),
  parser: {}
}, Dk = {
  Grammar: /* @__PURE__ */ s(() => sk(), "Grammar"),
  LanguageMetaData: /* @__PURE__ */ s(() => Rk, "LanguageMetaData"),
  parser: {}
}, xk = {
  Grammar: /* @__PURE__ */ s(() => ok(), "Grammar"),
  LanguageMetaData: /* @__PURE__ */ s(() => Ak, "LanguageMetaData"),
  parser: {}
}, Gk = {
  Grammar: /* @__PURE__ */ s(() => lk(), "Grammar"),
  LanguageMetaData: /* @__PURE__ */ s(() => Ek, "LanguageMetaData"),
  parser: {}
}, Fk = {
  Grammar: /* @__PURE__ */ s(() => uk(), "Grammar"),
  LanguageMetaData: /* @__PURE__ */ s(() => Ck, "LanguageMetaData"),
  parser: {}
}, jk = {
  Grammar: /* @__PURE__ */ s(() => ck(), "Grammar"),
  LanguageMetaData: /* @__PURE__ */ s(() => bk, "LanguageMetaData"),
  parser: {}
}, zk = {
  Grammar: /* @__PURE__ */ s(() => fk(), "Grammar"),
  LanguageMetaData: /* @__PURE__ */ s(() => _k, "LanguageMetaData"),
  parser: {}
}, Uk = {
  Grammar: /* @__PURE__ */ s(() => pk(), "Grammar"),
  LanguageMetaData: /* @__PURE__ */ s(() => Sk, "LanguageMetaData"),
  parser: {}
}, Bk = {
  Grammar: /* @__PURE__ */ s(() => dk(), "Grammar"),
  LanguageMetaData: /* @__PURE__ */ s(() => wk, "LanguageMetaData"),
  parser: {}
}, Vk = {
  Grammar: /* @__PURE__ */ s(() => mk(), "Grammar"),
  LanguageMetaData: /* @__PURE__ */ s(() => Pk, "LanguageMetaData"),
  parser: {}
}, Kk = {
  Grammar: /* @__PURE__ */ s(() => hk(), "Grammar"),
  LanguageMetaData: /* @__PURE__ */ s(() => Ik, "LanguageMetaData"),
  parser: {}
}, Wk = /accDescr(?:[\t ]*:([^\n\r]*)|\s*{([^}]*)})/, qk = /accTitle[\t ]*:([^\n\r]*)/, Hk = /title([\t ][^\n\r]*|)/, Yk = {
  ACC_DESCR: Wk,
  ACC_TITLE: qk,
  TITLE: Hk
}, Zi, zt = (Zi = class extends QA {
  runConverter(e, r, a) {
    let n = this.runCommonConverter(e, r, a);
    return n === void 0 && (n = this.runCustomConverter(e, r, a)), n === void 0 ? super.runConverter(e, r, a) : n;
  }
  runCommonConverter(e, r, a) {
    const n = Yk[e.name];
    if (n === void 0)
      return;
    const i = n.exec(r);
    if (i !== null) {
      if (i[1] !== void 0)
        return i[1].trim().replace(/[\t ]{2,}/gm, " ");
      if (i[2] !== void 0)
        return i[2].replace(/^\s*/gm, "").replace(/\s+$/gm, "").replace(/[\t ]{2,}/gm, " ").replace(/[\n\r]{2,}/gm, `
`);
    }
  }
}, s(Zi, "AbstractMermaidValueConverter"), Zi), Qi, Ks = (Qi = class extends zt {
  runCustomConverter(e, r, a) {
  }
}, s(Qi, "CommonValueConverter"), Qi), es, at = (es = class extends ZA {
  constructor(e) {
    super(), this.keywords = new Set(e);
  }
  buildKeywordTokens(e, r, a) {
    const n = super.buildKeywordTokens(e, r, a);
    return n.forEach((i) => {
      this.keywords.has(i.name) && i.PATTERN !== void 0 && (i.PATTERN = new RegExp(i.PATTERN.toString() + "(?:(?=%%)|(?!\\S))"));
    }), n;
  }
}, s(es, "AbstractMermaidTokenBuilder"), es), ts;
ts = class extends at {
}, s(ts, "CommonTokenBuilder");
var rs, Xk = (rs = class extends at {
  constructor() {
    super(["radar-beta"]);
  }
}, s(rs, "RadarTokenBuilder"), rs), CE = {
  parser: {
    TokenBuilder: /* @__PURE__ */ s(() => new Xk(), "TokenBuilder"),
    ValueConverter: /* @__PURE__ */ s(() => new Ks(), "ValueConverter")
  }
};
function bE(t = Ye) {
  const e = ce(
    We(t),
    nt
  ), r = ce(
    Ke({ shared: e }),
    Gk,
    CE
  );
  return e.ServiceRegistry.register(r), { shared: e, Radar: r };
}
s(bE, "createRadarServices");
var ns, Jk = (ns = class extends at {
  constructor() {
    super(["railroad-beta"]);
  }
}, s(ns, "RailroadTokenBuilder"), ns), vy = /* @__PURE__ */ s((t) => {
  const e = t.slice(1, -1);
  let r = "";
  for (let a = 0; a < e.length; a++) {
    const n = e[a];
    if (n === "\\" && a + 1 < e.length) {
      a++;
      const i = e[a];
      switch (i) {
        case "n":
          r += `
`;
          break;
        case "r":
          r += "\r";
          break;
        case "t":
          r += "	";
          break;
        default:
          r += i;
      }
      continue;
    }
    r += n;
  }
  return r;
}, "decodeEscapedString"), as, Zk = (as = class extends zt {
  runConverter(e, r, a) {
    const n = super.runConverter(e, r, a);
    if (e.name === "TITLE" && typeof n == "string") {
      const i = n.trim();
      if (i.startsWith('"') && i.endsWith('"') || i.startsWith("'") && i.endsWith("'"))
        return vy(i);
    }
    return n;
  }
  runCustomConverter(e, r, a) {
    if (e.name === "RR_STRING")
      return vy(r);
  }
}, s(as, "RailroadValueConverter"), as), _E = {
  parser: {
    TokenBuilder: /* @__PURE__ */ s(() => new Jk(), "TokenBuilder"),
    ValueConverter: /* @__PURE__ */ s(() => new Zk(), "ValueConverter")
  }
};
function SE(t = Ye) {
  const e = ce(
    We(t),
    nt
  ), r = ce(
    Ke({ shared: e }),
    zk,
    _E
  );
  return e.ServiceRegistry.register(r), { shared: e, Railroad: r };
}
s(SE, "createRailroadServices");
var is, Qk = (is = class extends at {
  constructor() {
    super(["railroad-ebnf-beta"]);
  }
}, s(is, "RailroadEbnfTokenBuilder"), is), Ty = /* @__PURE__ */ s((t) => {
  const e = t.slice(1, -1);
  let r = "";
  for (let a = 0; a < e.length; a++) {
    const n = e[a];
    if (n === "\\" && a + 1 < e.length) {
      a++;
      const i = e[a];
      switch (i) {
        case "n":
          r += `
`;
          break;
        case "r":
          r += "\r";
          break;
        case "t":
          r += "	";
          break;
        default:
          r += i;
      }
      continue;
    }
    r += n;
  }
  return r;
}, "decodeEscapedString"), ss, eN = (ss = class extends zt {
  runConverter(e, r, a) {
    const n = super.runConverter(e, r, a);
    if (e.name === "TITLE" && typeof n == "string") {
      const i = n.trim();
      if (i.startsWith('"') && i.endsWith('"') || i.startsWith("'") && i.endsWith("'"))
        return Ty(i);
    }
    return n;
  }
  runCustomConverter(e, r, a) {
    if (e.name === "EBNF_STRING")
      return Ty(r);
    if (e.name === "EBNF_SPECIAL_SEQUENCE")
      return r.slice(1, -1).trim();
  }
}, s(ss, "RailroadEbnfValueConverter"), ss), wE = {
  parser: {
    TokenBuilder: /* @__PURE__ */ s(() => new Qk(), "TokenBuilder"),
    ValueConverter: /* @__PURE__ */ s(() => new eN(), "ValueConverter")
  }
};
function PE(t = Ye) {
  const e = ce(
    We(t),
    nt
  ), r = ce(
    Ke({ shared: e }),
    jk,
    wE
  );
  return e.ServiceRegistry.register(r), { shared: e, RailroadEbnf: r };
}
s(PE, "createRailroadEbnfServices");
var os, tN = (os = class extends at {
  constructor() {
    super(["railroad-abnf-beta"]);
  }
}, s(os, "RailroadAbnfTokenBuilder"), os), ls, rN = (ls = class extends zt {
  runConverter(e, r, a) {
    const n = super.runConverter(e, r, a);
    if (e.name === "TITLE" && typeof n == "string") {
      const i = n.trim();
      if (i.startsWith('"') && i.endsWith('"') || i.startsWith("'") && i.endsWith("'"))
        return i.slice(1, -1);
    }
    return n;
  }
  runCustomConverter(e, r, a) {
    if (e.name === "ABNF_STRING")
      return r.slice(1, -1);
  }
}, s(ls, "RailroadAbnfValueConverter"), ls), IE = {
  parser: {
    TokenBuilder: /* @__PURE__ */ s(() => new tN(), "TokenBuilder"),
    ValueConverter: /* @__PURE__ */ s(() => new rN(), "ValueConverter")
  }
};
function kE(t = Ye) {
  const e = ce(
    We(t),
    nt
  ), r = ce(
    Ke({ shared: e }),
    Fk,
    IE
  );
  return e.ServiceRegistry.register(r), { shared: e, RailroadAbnf: r };
}
s(kE, "createRailroadAbnfServices");
var us, nN = (us = class extends at {
  constructor() {
    super(["railroad-peg-beta"]);
  }
}, s(us, "RailroadPegTokenBuilder"), us), $y = /* @__PURE__ */ s((t) => {
  const e = t.slice(1, -1);
  let r = "";
  for (let a = 0; a < e.length; a++) {
    const n = e[a];
    if (n === "\\" && a + 1 < e.length) {
      a++;
      const i = e[a];
      switch (i) {
        case "n":
          r += `
`;
          break;
        case "r":
          r += "\r";
          break;
        case "t":
          r += "	";
          break;
        default:
          r += i;
      }
      continue;
    }
    r += n;
  }
  return r;
}, "decodeEscapedString"), cs, aN = (cs = class extends zt {
  runConverter(e, r, a) {
    const n = super.runConverter(e, r, a);
    if (e.name === "TITLE" && typeof n == "string") {
      const i = n.trim();
      if (i.startsWith('"') && i.endsWith('"') || i.startsWith("'") && i.endsWith("'"))
        return $y(i);
    }
    return n;
  }
  runCustomConverter(e, r, a) {
    if (e.name === "PEG_STRING")
      return $y(r);
  }
}, s(cs, "RailroadPegValueConverter"), cs), NE = {
  parser: {
    TokenBuilder: /* @__PURE__ */ s(() => new nN(), "TokenBuilder"),
    ValueConverter: /* @__PURE__ */ s(() => new aN(), "ValueConverter")
  }
};
function OE(t = Ye) {
  const e = ce(
    We(t),
    nt
  ), r = ce(
    Ke({ shared: e }),
    Uk,
    NE
  );
  return e.ServiceRegistry.register(r), { shared: e, RailroadPeg: r };
}
s(OE, "createRailroadPegServices");
var fs, iN = (fs = class extends at {
  constructor() {
    super(["treemap"]);
  }
}, s(fs, "TreemapTokenBuilder"), fs), sN = /classDef\s+([A-Z_a-z]\w+)(?:\s+([^\n\r;]*))?;?/, ps, oN = (ps = class extends zt {
  runCustomConverter(e, r, a) {
    if (e.name === "NUMBER2")
      return parseFloat(r.replace(/,/g, ""));
    if (e.name === "SEPARATOR")
      return r.substring(1, r.length - 1);
    if (e.name === "STRING2")
      return r.substring(1, r.length - 1);
    if (e.name === "INDENTATION")
      return r.length;
    if (e.name === "ClassDef") {
      if (typeof r != "string")
        return r;
      const n = sN.exec(r);
      if (n)
        return {
          $type: "ClassDefStatement",
          className: n[1],
          styleText: n[2] || void 0
        };
    }
  }
}, s(ps, "TreemapValueConverter"), ps);
function ME(t) {
  const e = t.validation.TreemapValidator, r = t.validation.ValidationRegistry;
  if (r) {
    const a = {
      Treemap: e.checkSingleRoot.bind(e)
      // Remove unused validation for TreemapRow
    };
    r.register(a, e);
  }
}
s(ME, "registerValidationChecks");
var ds, lN = (ds = class {
  /**
   * Validates that a treemap has only one root node.
   * A root node is defined as a node that has no indentation.
   */
  checkSingleRoot(e, r) {
    let a;
    for (const n of e.TreemapRows)
      n.item && (a === void 0 && // Check if this is a root node (no indentation)
      n.indent === void 0 ? a = 0 : n.indent === void 0 ? r("error", "Multiple root nodes are not allowed in a treemap.", {
        node: n,
        property: "item"
      }) : a !== void 0 && a >= parseInt(n.indent, 10) && r("error", "Multiple root nodes are not allowed in a treemap.", {
        node: n,
        property: "item"
      }));
  }
}, s(ds, "TreemapValidator"), ds), LE = {
  parser: {
    TokenBuilder: /* @__PURE__ */ s(() => new iN(), "TokenBuilder"),
    ValueConverter: /* @__PURE__ */ s(() => new oN(), "ValueConverter")
  },
  validation: {
    TreemapValidator: /* @__PURE__ */ s(() => new lN(), "TreemapValidator")
  }
};
function DE(t = Ye) {
  const e = ce(
    We(t),
    nt
  ), r = ce(
    Ke({ shared: e }),
    Bk,
    LE
  );
  return e.ServiceRegistry.register(r), ME(r), { shared: e, Treemap: r };
}
s(DE, "createTreemapServices");
var ms, uN = (ms = class extends zt {
  runCustomConverter(e, r, a) {
    switch (e.name.toUpperCase()) {
      case "LINK_LABEL":
        return r.substring(1).trim();
      default:
        return;
    }
  }
}, s(ms, "WardleyValueConverter"), ms), xE = {
  parser: {
    ValueConverter: /* @__PURE__ */ s(() => new uN(), "ValueConverter")
  }
};
function GE(t = Ye) {
  const e = ce(
    We(t),
    nt
  ), r = ce(
    Ke({ shared: e }),
    Kk,
    xE
  );
  return e.ServiceRegistry.register(r), { shared: e, Wardley: r };
}
s(GE, "createWardleyServices");
var hs, cN = (hs = class extends at {
  constructor() {
    super(["cynefin-beta"]);
  }
}, s(hs, "CynefinTokenBuilder"), hs), FE = {
  parser: {
    TokenBuilder: /* @__PURE__ */ s(() => new cN(), "TokenBuilder"),
    ValueConverter: /* @__PURE__ */ s(() => new Ks(), "ValueConverter")
  }
};
function jE(t = Ye) {
  const e = ce(
    We(t),
    nt
  ), r = ce(
    Ke({ shared: e }),
    Nk,
    FE
  );
  return e.ServiceRegistry.register(r), { shared: e, Cynefin: r };
}
s(jE, "createCynefinServices");
var ys, fN = (ys = class extends at {
  constructor() {
    super(["gitGraph"]);
  }
}, s(ys, "GitGraphTokenBuilder"), ys), zE = {
  parser: {
    TokenBuilder: /* @__PURE__ */ s(() => new fN(), "TokenBuilder"),
    ValueConverter: /* @__PURE__ */ s(() => new Ks(), "ValueConverter")
  }
};
function UE(t = Ye) {
  const e = ce(
    We(t),
    nt
  ), r = ce(
    Ke({ shared: e }),
    Mk,
    zE
  );
  return e.ServiceRegistry.register(r), { shared: e, GitGraph: r };
}
s(UE, "createGitGraphServices");
var gs, pN = (gs = class extends at {
  constructor() {
    super(["info", "showInfo"]);
  }
}, s(gs, "InfoTokenBuilder"), gs), BE = {
  parser: {
    TokenBuilder: /* @__PURE__ */ s(() => new pN(), "TokenBuilder"),
    ValueConverter: /* @__PURE__ */ s(() => new Ks(), "ValueConverter")
  }
};
function VE(t = Ye) {
  const e = ce(
    We(t),
    nt
  ), r = ce(
    Ke({ shared: e }),
    Lk,
    BE
  );
  return e.ServiceRegistry.register(r), { shared: e, Info: r };
}
s(VE, "createInfoServices");
var vs, dN = (vs = class extends at {
  constructor() {
    super(["packet"]);
  }
}, s(vs, "PacketTokenBuilder"), vs), KE = {
  parser: {
    TokenBuilder: /* @__PURE__ */ s(() => new dN(), "TokenBuilder"),
    ValueConverter: /* @__PURE__ */ s(() => new Ks(), "ValueConverter")
  }
};
function WE(t = Ye) {
  const e = ce(
    We(t),
    nt
  ), r = ce(
    Ke({ shared: e }),
    Dk,
    KE
  );
  return e.ServiceRegistry.register(r), { shared: e, Packet: r };
}
s(WE, "createPacketServices");
var Ts, mN = (Ts = class extends at {
  constructor() {
    super(["pie", "showData"]);
  }
}, s(Ts, "PieTokenBuilder"), Ts), $s, hN = ($s = class extends zt {
  runCustomConverter(e, r, a) {
    if (e.name === "PIE_SECTION_LABEL")
      return r.replace(/"/g, "").trim();
  }
}, s($s, "PieValueConverter"), $s), qE = {
  parser: {
    TokenBuilder: /* @__PURE__ */ s(() => new mN(), "TokenBuilder"),
    ValueConverter: /* @__PURE__ */ s(() => new hN(), "ValueConverter")
  }
};
function HE(t = Ye) {
  const e = ce(
    We(t),
    nt
  ), r = ce(
    Ke({ shared: e }),
    xk,
    qE
  );
  return e.ServiceRegistry.register(r), { shared: e, Pie: r };
}
s(HE, "createPieServices");
var Rs, yN = (Rs = class extends zt {
  runCustomConverter(e, r, a) {
    if (e.name === "INDENTATION")
      return (r == null ? void 0 : r.length) || 0;
    if (e.name === "QUOTED_NAME")
      return r.substring(1, r.length - 1);
    if (e.name === "BARE_NAME")
      return r.replace(/[\t ]+$/, "");
    if (e.name === "CLASS_ANNOTATION")
      return r.trim().substring(3).trim();
    if (e.name === "ICON_ANNOTATION") {
      const n = r.trim();
      return n.substring(5, n.length - 1);
    }
    if (e.name === "DESC_ANNOTATION")
      return r.trim().substring(2).trim();
  }
}, s(Rs, "TreeViewValueConverter"), Rs), As, gN = (As = class extends at {
  constructor() {
    super(["treeView-beta"]);
  }
}, s(As, "TreeViewTokenBuilder"), As), YE = {
  parser: {
    TokenBuilder: /* @__PURE__ */ s(() => new gN(), "TokenBuilder"),
    ValueConverter: /* @__PURE__ */ s(() => new yN(), "ValueConverter")
  }
};
function XE(t = Ye) {
  const e = ce(
    We(t),
    nt
  ), r = ce(
    Ke({ shared: e }),
    Vk,
    YE
  );
  return e.ServiceRegistry.register(r), { shared: e, TreeView: r };
}
s(XE, "createTreeViewServices");
var Es, vN = (Es = class extends at {
  constructor() {
    super(["architecture"]);
  }
}, s(Es, "ArchitectureTokenBuilder"), Es), Cs, TN = (Cs = class extends zt {
  runCustomConverter(e, r, a) {
    if (e.name === "ARCH_ICON")
      return r.replace(/[()]/g, "").trim();
    if (e.name === "ARCH_TEXT_ICON")
      return r.replace(/["()]/g, "");
    if (e.name === "ARCH_TITLE") {
      let n = r.replace(/^\[|]$/g, "").trim();
      return (n.startsWith('"') && n.endsWith('"') || n.startsWith("'") && n.endsWith("'")) && (n = n.slice(1, -1), n = n.replace(/\\"/g, '"').replace(/\\'/g, "'")), n.trim();
    }
  }
}, s(Cs, "ArchitectureValueConverter"), Cs), JE = {
  parser: {
    TokenBuilder: /* @__PURE__ */ s(() => new vN(), "TokenBuilder"),
    ValueConverter: /* @__PURE__ */ s(() => new TN(), "ValueConverter")
  }
};
function ZE(t = Ye) {
  const e = ce(
    We(t),
    nt
  ), r = ce(
    Ke({ shared: e }),
    kk,
    JE
  );
  return e.ServiceRegistry.register(r), { shared: e, Architecture: r };
}
s(ZE, "createArchitectureServices");
var bs, $N = (bs = class extends at {
  constructor() {
    super(["eventmodeling"]);
  }
}, s(bs, "EventModelingTokenBuilder"), bs), Ry = /* @__PURE__ */ new Set(["cmd", "command"]), Ay = /* @__PURE__ */ new Set(["evt", "event"]), Kc = /* @__PURE__ */ new Set(["rmo", "readmodel"]), Ey = /* @__PURE__ */ new Set(["pcr", "processor"]), Cy = /* @__PURE__ */ new Set(["ui"]);
function QE(t) {
  const e = t.validation.EventModelingValidator, r = t.validation.ValidationRegistry;
  if (r) {
    const a = {
      EmTimeFrame: e.checkSourceFrameTypes.bind(e),
      EmResetFrame: e.checkSourceFrameTypes.bind(e)
    };
    r.register(a, e);
  }
}
s(QE, "registerValidationChecks");
var _s, RN = (_s = class {
  checkSourceFrameTypes(e, r) {
    e.sourceFrames.length !== 0 && (Ry.has(e.modelEntityType) ? this.validateSources(
      e,
      /* @__PURE__ */ new Set([...Cy, ...Ey]),
      "command",
      "ui or processor",
      r
    ) : Ay.has(e.modelEntityType) ? this.validateSources(e, Ry, "event", "command", r) : Kc.has(e.modelEntityType) ? this.validateSources(e, Ay, "read model", "event", r) : Ey.has(e.modelEntityType) ? this.validateSources(e, Kc, "processor", "read model", r) : Cy.has(e.modelEntityType) && this.validateSources(e, Kc, "ui", "read model", r));
  }
  validateSources(e, r, a, n, i) {
    for (const o of e.sourceFrames) {
      const u = o.ref;
      u !== void 0 && !r.has(u.modelEntityType) && i(
        "error",
        `A ${a} can only receive input from a ${n}, not from '${u.modelEntityType}'.`,
        { node: e, property: "sourceFrames" }
      );
    }
  }
}, s(_s, "EventModelingValidator"), _s), eC = {
  parser: {
    TokenBuilder: /* @__PURE__ */ s(() => new $N(), "TokenBuilder"),
    ValueConverter: /* @__PURE__ */ s(() => new Ks(), "ValueConverter")
  },
  validation: {
    EventModelingValidator: /* @__PURE__ */ s(() => new RN(), "EventModelingValidator")
  }
};
function tC(t = Ye) {
  const e = ce(
    We(t),
    nt
  ), r = ce(
    Ke({ shared: e }),
    Ok,
    eC
  );
  return e.ServiceRegistry.register(r), QE(r), { shared: e, EventModel: r };
}
s(tC, "createEventModelingServices");
var Be = {}, AN = {
  info: /* @__PURE__ */ s(async () => {
    const { createInfoServices: t } = await Promise.resolve().then(() => bN), e = t().Info.parser.LangiumParser;
    Be.info = e;
  }, "info"),
  packet: /* @__PURE__ */ s(async () => {
    const { createPacketServices: t } = await Promise.resolve().then(() => _N), e = t().Packet.parser.LangiumParser;
    Be.packet = e;
  }, "packet"),
  pie: /* @__PURE__ */ s(async () => {
    const { createPieServices: t } = await Promise.resolve().then(() => SN), e = t().Pie.parser.LangiumParser;
    Be.pie = e;
  }, "pie"),
  treeView: /* @__PURE__ */ s(async () => {
    const { createTreeViewServices: t } = await Promise.resolve().then(() => wN), e = t().TreeView.parser.LangiumParser;
    Be.treeView = e;
  }, "treeView"),
  architecture: /* @__PURE__ */ s(async () => {
    const { createArchitectureServices: t } = await Promise.resolve().then(() => PN), e = t().Architecture.parser.LangiumParser;
    Be.architecture = e;
  }, "architecture"),
  gitGraph: /* @__PURE__ */ s(async () => {
    const { createGitGraphServices: t } = await Promise.resolve().then(() => IN), e = t().GitGraph.parser.LangiumParser;
    Be.gitGraph = e;
  }, "gitGraph"),
  eventmodeling: /* @__PURE__ */ s(async () => {
    const { createEventModelingServices: t } = await Promise.resolve().then(() => kN), e = t().EventModel.parser.LangiumParser;
    Be.eventmodeling = e;
  }, "eventmodeling"),
  radar: /* @__PURE__ */ s(async () => {
    const { createRadarServices: t } = await Promise.resolve().then(() => NN), e = t().Radar.parser.LangiumParser;
    Be.radar = e;
  }, "radar"),
  railroad: /* @__PURE__ */ s(async () => {
    const { createRailroadServices: t } = await Promise.resolve().then(() => ON), e = t().Railroad.parser.LangiumParser;
    Be.railroad = e;
  }, "railroad"),
  railroadEbnf: /* @__PURE__ */ s(async () => {
    const { createRailroadEbnfServices: t } = await Promise.resolve().then(() => MN), e = t().RailroadEbnf.parser.LangiumParser;
    Be.railroadEbnf = e;
  }, "railroadEbnf"),
  railroadAbnf: /* @__PURE__ */ s(async () => {
    const { createRailroadAbnfServices: t } = await Promise.resolve().then(() => LN), e = t().RailroadAbnf.parser.LangiumParser;
    Be.railroadAbnf = e;
  }, "railroadAbnf"),
  railroadPeg: /* @__PURE__ */ s(async () => {
    const { createRailroadPegServices: t } = await Promise.resolve().then(() => DN), e = t().RailroadPeg.parser.LangiumParser;
    Be.railroadPeg = e;
  }, "railroadPeg"),
  treemap: /* @__PURE__ */ s(async () => {
    const { createTreemapServices: t } = await Promise.resolve().then(() => xN), e = t().Treemap.parser.LangiumParser;
    Be.treemap = e;
  }, "treemap"),
  wardley: /* @__PURE__ */ s(async () => {
    const { createWardleyServices: t } = await Promise.resolve().then(() => GN), e = t().Wardley.parser.LangiumParser;
    Be.wardley = e;
  }, "wardley"),
  cynefin: /* @__PURE__ */ s(async () => {
    const { createCynefinServices: t } = await Promise.resolve().then(() => FN), e = t().Cynefin.parser.LangiumParser;
    Be.cynefin = e;
  }, "cynefin")
};
async function EN(t, e) {
  const r = AN[t];
  if (!r)
    throw new Error(`Unknown diagram type: ${t}`);
  Be[t] || await r();
  const n = Be[t].parse(e);
  if (n.lexerErrors.length > 0 || n.parserErrors.length > 0)
    throw new CN(n);
  return n.value;
}
s(EN, "parse");
var Gl = /* @__PURE__ */ s((t) => t !== void 0 && t >= 0 ? t : "?", "formatLocation"), Ss, CN = (Ss = class extends Error {
  constructor(e) {
    const r = e.lexerErrors.map((n) => {
      const i = Gl(n.line), o = Gl(n.column);
      return `Lexer error on line ${i}, column ${o}: ${n.message}`;
    }).join(`
`), a = e.parserErrors.map((n) => {
      const i = Gl(n.token.startLine), o = Gl(n.token.startColumn);
      return `Parse error on line ${i}, column ${o}: ${n.message}`;
    }).join(`
`);
    super(`Parsing failed: ${r} ${a}`), this.result = e;
  }
}, s(Ss, "MermaidParseError"), Ss);
const bN = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  InfoModule: BE,
  createInfoServices: VE
}, Symbol.toStringTag, { value: "Module" })), _N = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  PacketModule: KE,
  createPacketServices: WE
}, Symbol.toStringTag, { value: "Module" })), SN = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  PieModule: qE,
  createPieServices: HE
}, Symbol.toStringTag, { value: "Module" })), wN = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  TreeViewModule: YE,
  createTreeViewServices: XE
}, Symbol.toStringTag, { value: "Module" })), PN = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  ArchitectureModule: JE,
  createArchitectureServices: ZE
}, Symbol.toStringTag, { value: "Module" })), IN = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  GitGraphModule: zE,
  createGitGraphServices: UE
}, Symbol.toStringTag, { value: "Module" })), kN = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  EventModelingModule: eC,
  createEventModelingServices: tC
}, Symbol.toStringTag, { value: "Module" })), NN = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  RadarModule: CE,
  createRadarServices: bE
}, Symbol.toStringTag, { value: "Module" })), ON = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  RailroadModule: _E,
  createRailroadServices: SE
}, Symbol.toStringTag, { value: "Module" })), MN = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  RailroadEbnfModule: wE,
  createRailroadEbnfServices: PE
}, Symbol.toStringTag, { value: "Module" })), LN = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  RailroadAbnfModule: IE,
  createRailroadAbnfServices: kE
}, Symbol.toStringTag, { value: "Module" })), DN = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  RailroadPegModule: NE,
  createRailroadPegServices: OE
}, Symbol.toStringTag, { value: "Module" })), xN = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  TreemapModule: LE,
  createTreemapServices: DE
}, Symbol.toStringTag, { value: "Module" })), GN = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  WardleyModule: xE,
  createWardleyServices: GE
}, Symbol.toStringTag, { value: "Module" })), FN = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  CynefinModule: FE,
  createCynefinServices: jE
}, Symbol.toStringTag, { value: "Module" }));
export {
  CN as M,
  PE as a,
  kE as b,
  SE as c,
  OE as d,
  jI as i,
  EN as p
};
