var ln = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Yt(s) {
  return s && s.__esModule && Object.prototype.hasOwnProperty.call(s, "default") ? s.default : s;
}
var Re, We;
function Vt() {
  if (We) return Re;
  We = 1;
  function s(e) {
    return e instanceof Map ? e.clear = e.delete = e.set = function() {
      throw new Error("map is read-only");
    } : e instanceof Set && (e.add = e.clear = e.delete = function() {
      throw new Error("set is read-only");
    }), Object.freeze(e), Object.getOwnPropertyNames(e).forEach((t) => {
      const i = e[t], d = typeof i;
      (d === "object" || d === "function") && !Object.isFrozen(i) && s(i);
    }), e;
  }
  class u {
    /**
     * @param {CompiledMode} mode
     */
    constructor(t) {
      t.data === void 0 && (t.data = {}), this.data = t.data, this.isMatchIgnored = !1;
    }
    ignoreMatch() {
      this.isMatchIgnored = !0;
    }
  }
  function h(e) {
    return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");
  }
  function _(e, ...t) {
    const i = /* @__PURE__ */ Object.create(null);
    for (const d in e)
      i[d] = e[d];
    return t.forEach(function(d) {
      for (const R in d)
        i[R] = d[R];
    }), /** @type {T} */
    i;
  }
  const T = "</span>", O = (e) => !!e.scope, y = (e, { prefix: t }) => {
    if (e.startsWith("language:"))
      return e.replace("language:", "language-");
    if (e.includes(".")) {
      const i = e.split(".");
      return [
        `${t}${i.shift()}`,
        ...i.map((d, R) => `${d}${"_".repeat(R + 1)}`)
      ].join(" ");
    }
    return `${t}${e}`;
  };
  class E {
    /**
     * Creates a new HTMLRenderer
     *
     * @param {Tree} parseTree - the parse tree (must support `walk` API)
     * @param {{classPrefix: string}} options
     */
    constructor(t, i) {
      this.buffer = "", this.classPrefix = i.classPrefix, t.walk(this);
    }
    /**
     * Adds texts to the output stream
     *
     * @param {string} text */
    addText(t) {
      this.buffer += h(t);
    }
    /**
     * Adds a node open to the output stream (if needed)
     *
     * @param {Node} node */
    openNode(t) {
      if (!O(t)) return;
      const i = y(
        t.scope,
        { prefix: this.classPrefix }
      );
      this.span(i);
    }
    /**
     * Adds a node close to the output stream (if needed)
     *
     * @param {Node} node */
    closeNode(t) {
      O(t) && (this.buffer += T);
    }
    /**
     * returns the accumulated buffer
    */
    value() {
      return this.buffer;
    }
    // helpers
    /**
     * Builds a span element
     *
     * @param {string} className */
    span(t) {
      this.buffer += `<span class="${t}">`;
    }
  }
  const N = (e = {}) => {
    const t = { children: [] };
    return Object.assign(t, e), t;
  };
  class L {
    constructor() {
      this.rootNode = N(), this.stack = [this.rootNode];
    }
    get top() {
      return this.stack[this.stack.length - 1];
    }
    get root() {
      return this.rootNode;
    }
    /** @param {Node} node */
    add(t) {
      this.top.children.push(t);
    }
    /** @param {string} scope */
    openNode(t) {
      const i = N({ scope: t });
      this.add(i), this.stack.push(i);
    }
    closeNode() {
      if (this.stack.length > 1)
        return this.stack.pop();
    }
    closeAllNodes() {
      for (; this.closeNode(); ) ;
    }
    toJSON() {
      return JSON.stringify(this.rootNode, null, 4);
    }
    /**
     * @typedef { import("./html_renderer").Renderer } Renderer
     * @param {Renderer} builder
     */
    walk(t) {
      return this.constructor._walk(t, this.rootNode);
    }
    /**
     * @param {Renderer} builder
     * @param {Node} node
     */
    static _walk(t, i) {
      return typeof i == "string" ? t.addText(i) : i.children && (t.openNode(i), i.children.forEach((d) => this._walk(t, d)), t.closeNode(i)), t;
    }
    /**
     * @param {Node} node
     */
    static _collapse(t) {
      typeof t != "string" && t.children && (t.children.every((i) => typeof i == "string") ? t.children = [t.children.join("")] : t.children.forEach((i) => {
        L._collapse(i);
      }));
    }
  }
  class $ extends L {
    /**
     * @param {*} options
     */
    constructor(t) {
      super(), this.options = t;
    }
    /**
     * @param {string} text
     */
    addText(t) {
      t !== "" && this.add(t);
    }
    /** @param {string} scope */
    startScope(t) {
      this.openNode(t);
    }
    endScope() {
      this.closeNode();
    }
    /**
     * @param {Emitter & {root: DataNode}} emitter
     * @param {string} name
     */
    __addSublanguage(t, i) {
      const d = t.root;
      i && (d.scope = `language:${i}`), this.add(d);
    }
    toHTML() {
      return new E(this, this.options).value();
    }
    finalize() {
      return this.closeAllNodes(), !0;
    }
  }
  function B(e) {
    return e ? typeof e == "string" ? e : e.source : null;
  }
  function D(e) {
    return v("(?=", e, ")");
  }
  function G(e) {
    return v("(?:", e, ")*");
  }
  function U(e) {
    return v("(?:", e, ")?");
  }
  function v(...e) {
    return e.map((i) => B(i)).join("");
  }
  function F(e) {
    const t = e[e.length - 1];
    return typeof t == "object" && t.constructor === Object ? (e.splice(e.length - 1, 1), t) : {};
  }
  function P(...e) {
    return "(" + (F(e).capture ? "" : "?:") + e.map((d) => B(d)).join("|") + ")";
  }
  function Q(e) {
    return new RegExp(e.toString() + "|").exec("").length - 1;
  }
  function ee(e, t) {
    const i = e && e.exec(t);
    return i && i.index === 0;
  }
  const te = new RegExp(P(
    /\[(?:[^\\\]]|\\.)*\]/,
    // a character class, inside which ( and \ lose their meaning
    /\(\?<(?![=!])[^>]+>/,
    // a named capture group `(?<name>` (not a lookbehind `(?<=` / `(?<!`)
    /\(\?'[^']+'/,
    // a named capture group `(?'name'`
    /\(\??/,
    // an opening parenthesis, capturing or non-capturing / lookahead
    /\\([1-9][0-9]*)/,
    // a backreference like `\1`
    /\\./
    // any other escape sequence
  ));
  function q(e, { joinWith: t }) {
    let i = 0;
    return e.map((d) => {
      i += 1;
      const R = i;
      let A = B(d), a = "";
      for (; A.length > 0; ) {
        const c = te.exec(A);
        if (!c) {
          a += A;
          break;
        }
        a += A.substring(0, c.index), A = A.substring(c.index + c[0].length), c[0][0] === "\\" && c[1] ? a += "\\" + String(Number(c[1]) + R) : (a += c[0], (c[0] === "(" || /^\(\?[<']/.test(c[0])) && i++);
      }
      return a;
    }).map((d) => `(${d})`).join(t);
  }
  const Ye = /\b\B/, Te = "[a-zA-Z]\\w*", be = "[a-zA-Z_]\\w*", Me = "\\b\\d+(\\.\\d+)?", xe = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)", Oe = "\\b(0b[01]+)", Ve = "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~", Je = (e = {}) => {
    const t = /^#![ ]*\//;
    return e.binary && (e.begin = v(
      t,
      /.*\b/,
      e.binary,
      /\b.*/
    )), _({
      scope: "meta",
      begin: t,
      end: /$/,
      relevance: 0,
      /** @type {ModeCallback} */
      "on:begin": (i, d) => {
        i.index !== 0 && d.ignoreMatch();
      }
    }, e);
  }, ie = {
    begin: "\\\\[\\s\\S]",
    relevance: 0
  }, Ze = {
    scope: "string",
    begin: "'",
    end: "'",
    illegal: "\\n",
    contains: [ie]
  }, Qe = {
    scope: "string",
    begin: '"',
    end: '"',
    illegal: "\\n",
    contains: [ie]
  }, et = {
    begin: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
  }, ce = function(e, t, i = {}) {
    const d = _(
      {
        scope: "comment",
        begin: e,
        end: t,
        contains: []
      },
      i
    );
    d.contains.push({
      scope: "doctag",
      // hack to avoid the space from being included. the space is necessary to
      // match here to prevent the plain text rule below from gobbling up doctags
      begin: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
      end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
      excludeBegin: !0,
      relevance: 0
    });
    const R = P(
      // list of common 1 and 2 letter words in English
      "I",
      "a",
      "is",
      "so",
      "us",
      "to",
      "at",
      "if",
      "in",
      "it",
      "on",
      // note: this is not an exhaustive list of contractions, just popular ones
      /[A-Za-z]+['](d|ve|re|ll|t|s|n)/,
      // contractions - can't we'd they're let's, etc
      /[A-Za-z]+[-][a-z]+/,
      // `no-way`, etc.
      /[A-Za-z][a-z]{2,}/
      // allow capitalized words at beginning of sentences
    );
    return d.contains.push(
      {
        // TODO: how to include ", (, ) without breaking grammars that use these for
        // comment delimiters?
        // begin: /[ ]+([()"]?([A-Za-z'-]{3,}|is|a|I|so|us|[tT][oO]|at|if|in|it|on)[.]?[()":]?([.][ ]|[ ]|\))){3}/
        // ---
        // this tries to find sequences of 3 english words in a row (without any
        // "programming" type syntax) this gives us a strong signal that we've
        // TRULY found a comment - vs perhaps scanning with the wrong language.
        // It's possible to find something that LOOKS like the start of the
        // comment - but then if there is no readable text - good chance it is a
        // false match and not a comment.
        //
        // for a visual example please see:
        // https://github.com/highlightjs/highlight.js/issues/2827
        begin: v(
          /[ ]+/,
          // necessary to prevent us gobbling up doctags like /* @author Bob Mcgill */
          "(",
          R,
          /[.]?[:]?([.][ ]|[ ])/,
          "){3}"
        )
        // look for 3 words in a row
      }
    ), d;
  }, tt = ce("//", "$"), nt = ce("/\\*", "\\*/"), st = ce("#", "$"), it = {
    scope: "number",
    begin: Me,
    relevance: 0
  }, rt = {
    scope: "number",
    begin: xe,
    relevance: 0
  }, ct = {
    scope: "number",
    begin: Oe,
    relevance: 0
  }, at = {
    scope: "regexp",
    begin: /\/(?=[^/\n]*\/)/,
    end: /\/[gimuy]*/,
    contains: [
      ie,
      {
        begin: /\[/,
        end: /\]/,
        relevance: 0,
        contains: [ie]
      }
    ]
  }, ot = {
    scope: "title",
    begin: Te,
    relevance: 0
  }, lt = {
    scope: "title",
    begin: be,
    relevance: 0
  }, ut = {
    // excludes method names from keyword processing
    begin: "\\.\\s*" + be,
    relevance: 0
  };
  var ae = /* @__PURE__ */ Object.freeze({
    __proto__: null,
    APOS_STRING_MODE: Ze,
    BACKSLASH_ESCAPE: ie,
    BINARY_NUMBER_MODE: ct,
    BINARY_NUMBER_RE: Oe,
    COMMENT: ce,
    C_BLOCK_COMMENT_MODE: nt,
    C_LINE_COMMENT_MODE: tt,
    C_NUMBER_MODE: rt,
    C_NUMBER_RE: xe,
    END_SAME_AS_BEGIN: function(e) {
      return Object.assign(
        e,
        {
          /** @type {ModeCallback} */
          "on:begin": (t, i) => {
            i.data._beginMatch = t[1];
          },
          /** @type {ModeCallback} */
          "on:end": (t, i) => {
            i.data._beginMatch !== t[1] && i.ignoreMatch();
          }
        }
      );
    },
    HASH_COMMENT_MODE: st,
    IDENT_RE: Te,
    MATCH_NOTHING_RE: Ye,
    METHOD_GUARD: ut,
    NUMBER_MODE: it,
    NUMBER_RE: Me,
    PHRASAL_WORDS_MODE: et,
    QUOTE_STRING_MODE: Qe,
    REGEXP_MODE: at,
    RE_STARTERS_RE: Ve,
    SHEBANG: Je,
    TITLE_MODE: ot,
    UNDERSCORE_IDENT_RE: be,
    UNDERSCORE_TITLE_MODE: lt
  });
  function gt(e, t) {
    e.input[e.index - 1] === "." && t.ignoreMatch();
  }
  function dt(e, t) {
    e.className !== void 0 && (e.scope = e.className, delete e.className);
  }
  function ft(e, t) {
    t && e.beginKeywords && (e.begin = "\\b(" + e.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", e.__beforeBegin = gt, e.keywords = e.keywords || e.beginKeywords, delete e.beginKeywords, e.relevance === void 0 && (e.relevance = 0));
  }
  function pt(e, t) {
    Array.isArray(e.illegal) && (e.illegal = P(...e.illegal));
  }
  function ht(e, t) {
    if (e.match) {
      if (e.begin || e.end) throw new Error("begin & end are not supported with match");
      e.begin = e.match, delete e.match;
    }
  }
  function bt(e, t) {
    e.relevance === void 0 && (e.relevance = 1);
  }
  const Et = (e, t) => {
    if (!e.beforeMatch) return;
    if (e.starts) throw new Error("beforeMatch cannot be used with starts");
    const i = Object.assign({}, e);
    Object.keys(e).forEach((d) => {
      delete e[d];
    }), e.keywords = i.keywords, e.begin = v(i.beforeMatch, D(i.begin)), e.starts = {
      relevance: 0,
      contains: [
        Object.assign(i, { endsParent: !0 })
      ]
    }, e.relevance = 0, delete i.beforeMatch;
  }, _t = [
    "of",
    "and",
    "for",
    "in",
    "not",
    "or",
    "if",
    "then",
    "parent",
    // common variable name
    "list",
    // common variable name
    "value"
    // common variable name
  ], mt = "keyword";
  function ve(e, t, i = mt) {
    const d = /* @__PURE__ */ Object.create(null);
    return typeof e == "string" ? R(i, e.split(" ")) : Array.isArray(e) ? R(i, e) : Object.keys(e).forEach(function(A) {
      Object.assign(
        d,
        ve(e[A], t, A)
      );
    }), d;
    function R(A, a) {
      t && (a = a.map((c) => c.toLowerCase())), a.forEach(function(c) {
        const g = c.split("|");
        d[g[0]] = [A, St(g[0], g[1])];
      });
    }
  }
  function St(e, t) {
    return t ? Number(t) : wt(e) ? 0 : 1;
  }
  function wt(e) {
    return _t.includes(e.toLowerCase());
  }
  const Ce = {}, J = (e) => {
    console.error(e);
  }, ke = (e, ...t) => {
    console.log(`WARN: ${e}`, ...t);
  }, ne = (e, t) => {
    Ce[`${e}/${t}`] || (console.log(`Deprecated as of ${e}. ${t}`), Ce[`${e}/${t}`] = !0);
  }, oe = new Error();
  function Ie(e, t, { key: i }) {
    let d = 0;
    const R = e[i], A = {}, a = {};
    for (let c = 1; c <= t.length; c++)
      a[c + d] = R[c], A[c + d] = !0, d += Q(t[c - 1]);
    e[i] = a, e[i]._emit = A, e[i]._multi = !0;
  }
  function yt(e) {
    if (Array.isArray(e.begin)) {
      if (e.skip || e.excludeBegin || e.returnBegin)
        throw J("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), oe;
      if (typeof e.beginScope != "object" || e.beginScope === null)
        throw J("beginScope must be object"), oe;
      Ie(e, e.begin, { key: "beginScope" }), e.begin = q(e.begin, { joinWith: "" });
    }
  }
  function Nt(e) {
    if (Array.isArray(e.end)) {
      if (e.skip || e.excludeEnd || e.returnEnd)
        throw J("skip, excludeEnd, returnEnd not compatible with endScope: {}"), oe;
      if (typeof e.endScope != "object" || e.endScope === null)
        throw J("endScope must be object"), oe;
      Ie(e, e.end, { key: "endScope" }), e.end = q(e.end, { joinWith: "" });
    }
  }
  function Rt(e) {
    e.scope && typeof e.scope == "object" && e.scope !== null && (e.beginScope = e.scope, delete e.scope);
  }
  function At(e) {
    Rt(e), typeof e.beginScope == "string" && (e.beginScope = { _wrap: e.beginScope }), typeof e.endScope == "string" && (e.endScope = { _wrap: e.endScope }), yt(e), Nt(e);
  }
  function Tt(e) {
    function t(a, c) {
      return new RegExp(
        B(a),
        "m" + (e.case_insensitive ? "i" : "") + (e.unicodeRegex ? "u" : "") + (c ? "g" : "")
      );
    }
    class i {
      constructor() {
        this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0;
      }
      // @ts-ignore
      addRule(c, g) {
        g.position = this.position++, this.matchIndexes[this.matchAt] = g, this.regexes.push([g, c]), this.matchAt += Q(c) + 1;
      }
      compile() {
        this.regexes.length === 0 && (this.exec = () => null);
        const c = this.regexes.map((g) => g[1]);
        this.matcherRe = t(q(c, { joinWith: "|" }), !0), this.lastIndex = 0;
      }
      /** @param {string} s */
      exec(c) {
        this.matcherRe.lastIndex = this.lastIndex;
        const g = this.matcherRe.exec(c);
        if (!g)
          return null;
        const C = g.findIndex((re, _e) => _e > 0 && re !== void 0), M = this.matchIndexes[C];
        return g.splice(0, C), Object.assign(g, M);
      }
    }
    class d {
      constructor() {
        this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0;
      }
      // @ts-ignore
      getMatcher(c) {
        if (this.multiRegexes[c]) return this.multiRegexes[c];
        const g = new i();
        return this.rules.slice(c).forEach(([C, M]) => g.addRule(C, M)), g.compile(), this.multiRegexes[c] = g, g;
      }
      resumingScanAtSamePosition() {
        return this.regexIndex !== 0;
      }
      considerAll() {
        this.regexIndex = 0;
      }
      // @ts-ignore
      addRule(c, g) {
        this.rules.push([c, g]), g.type === "begin" && this.count++;
      }
      /** @param {string} s */
      exec(c) {
        const g = this.getMatcher(this.regexIndex);
        g.lastIndex = this.lastIndex;
        let C = g.exec(c);
        if (this.resumingScanAtSamePosition() && !(C && C.index === this.lastIndex)) {
          const M = this.getMatcher(0);
          M.lastIndex = this.lastIndex + 1, C = M.exec(c);
        }
        return C && (this.regexIndex += C.position + 1, this.regexIndex === this.count && this.considerAll()), C;
      }
    }
    function R(a) {
      const c = new d();
      return a.contains.forEach((g) => c.addRule(g.begin, { rule: g, type: "begin" })), a.terminatorEnd && c.addRule(a.terminatorEnd, { type: "end" }), a.illegal && c.addRule(a.illegal, { type: "illegal" }), c;
    }
    function A(a, c) {
      const g = (
        /** @type CompiledMode */
        a
      );
      if (a.isCompiled) return g;
      [
        dt,
        // do this early so compiler extensions generally don't have to worry about
        // the distinction between match/begin
        ht,
        At,
        Et
      ].forEach((M) => M(a, c)), e.compilerExtensions.forEach((M) => M(a, c)), a.__beforeBegin = null, [
        ft,
        // do this later so compiler extensions that come earlier have access to the
        // raw array if they wanted to perhaps manipulate it, etc.
        pt,
        // default to 1 relevance if not specified
        bt
      ].forEach((M) => M(a, c)), a.isCompiled = !0;
      let C = null;
      return typeof a.keywords == "object" && a.keywords.$pattern && (a.keywords = Object.assign({}, a.keywords), C = a.keywords.$pattern, delete a.keywords.$pattern), C = C || /\w+/, a.keywords && (a.keywords = ve(a.keywords, e.case_insensitive)), g.keywordPatternRe = t(C, !0), c && (a.begin || (a.begin = /\B|\b/), g.beginRe = t(g.begin), !a.end && !a.endsWithParent && (a.end = /\B|\b/), a.end && (g.endRe = t(g.end)), g.terminatorEnd = B(g.end) || "", a.endsWithParent && c.terminatorEnd && (g.terminatorEnd += (a.end ? "|" : "") + c.terminatorEnd)), a.illegal && (g.illegalRe = t(
        /** @type {RegExp | string} */
        a.illegal
      )), a.contains || (a.contains = []), a.contains = [].concat(...a.contains.map(function(M) {
        return Mt(M === "self" ? a : M);
      })), a.contains.forEach(function(M) {
        A(
          /** @type Mode */
          M,
          g
        );
      }), a.starts && A(a.starts, c), g.matcher = R(g), g;
    }
    if (e.compilerExtensions || (e.compilerExtensions = []), e.contains && e.contains.includes("self"))
      throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
    return e.classNameAliases = _(e.classNameAliases || {}), A(
      /** @type Mode */
      e
    );
  }
  function Le(e) {
    return e ? e.endsWithParent || Le(e.starts) : !1;
  }
  function Mt(e) {
    return e.variants && !e.cachedVariants && (e.cachedVariants = e.variants.map(function(t) {
      return _(e, { variants: null }, t);
    })), e.cachedVariants ? e.cachedVariants : Le(e) ? _(e, { starts: e.starts ? _(e.starts) : null }) : Object.isFrozen(e) ? _(e) : e;
  }
  var xt = "11.12.0";
  class Ot extends Error {
    constructor(t, i) {
      super(t), this.name = "HTMLInjectionError", this.html = i;
    }
  }
  const Ee = h, Be = _, De = Symbol("nomatch"), vt = 7, Pe = function(e) {
    const t = /* @__PURE__ */ Object.create(null), i = /* @__PURE__ */ Object.create(null), d = [];
    let R = !0;
    const A = "Could not find the language '{}', did you forget to load/include a language module?", a = { disableAutodetect: !0, name: "Plain text", contains: [] };
    let c = {
      ignoreUnescapedHTML: !1,
      throwUnescapedHTML: !1,
      noHighlightRe: /^(no-?highlight)$/i,
      languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
      classPrefix: "hljs-",
      cssSelector: "pre code",
      languages: null,
      // beta configuration options, subject to change, welcome to discuss
      // https://github.com/highlightjs/highlight.js/issues/1086
      __emitter: $
    };
    function g(n) {
      return c.noHighlightRe.test(n);
    }
    function C(n) {
      let l = n.className + " ";
      l += n.parentNode ? n.parentNode.className : "";
      const b = c.languageDetectRe.exec(l);
      if (b) {
        const S = X(b[1]);
        return S || (ke(A.replace("{}", b[1])), ke("Falling back to no-highlight mode for this block.", n)), S ? b[1] : "no-highlight";
      }
      return l.split(/\s+/).find((S) => g(S) || X(S));
    }
    function M(n, l, b) {
      let S = "", x = "";
      typeof l == "object" ? (S = n, b = l.ignoreIllegals, x = l.language) : (ne("10.7.0", "highlight(lang, code, ...args) has been deprecated."), ne("10.7.0", `Please use highlight(code, options) instead.
https://github.com/highlightjs/highlight.js/issues/2277`), x = n, S = l), b === void 0 && (b = !0);
      const z = {
        code: S,
        language: x
      };
      ue("before:highlight", z);
      const Y = z.result ? z.result : re(z.language, z.code, b);
      return Y.code = z.code, ue("after:highlight", Y), Y;
    }
    function re(n, l, b, S) {
      const x = /* @__PURE__ */ Object.create(null);
      function z(r, o) {
        return r.keywords[o];
      }
      function Y() {
        if (!f.keywords) {
          k.addText(w);
          return;
        }
        let r = 0;
        f.keywordPatternRe.lastIndex = 0;
        let o = f.keywordPatternRe.exec(w), p = "";
        for (; o; ) {
          p += w.substring(r, o.index);
          const m = j.case_insensitive ? o[0].toLowerCase() : o[0], I = z(f, m);
          if (I) {
            const [W, qt] = I;
            if (k.addText(p), p = "", x[m] = (x[m] || 0) + 1, x[m] <= vt && (fe += qt), W.startsWith("_"))
              p += o[0];
            else {
              const Xt = j.classNameAliases[W] || W;
              K(o[0], Xt);
            }
          } else
            p += o[0];
          r = f.keywordPatternRe.lastIndex, o = f.keywordPatternRe.exec(w);
        }
        p += w.substring(r), k.addText(p);
      }
      function ge() {
        if (w === "") return;
        let r = null;
        if (typeof f.subLanguage == "string") {
          if (!t[f.subLanguage]) {
            k.addText(w);
            return;
          }
          r = re(f.subLanguage, w, !0, je[f.subLanguage]), je[f.subLanguage] = /** @type {CompiledMode} */
          r._top;
        } else
          r = me(w, f.subLanguage.length ? f.subLanguage : null);
        f.relevance > 0 && (fe += r.relevance), k.__addSublanguage(r._emitter, r.language);
      }
      function H() {
        f.subLanguage != null ? ge() : Y(), w = "";
      }
      function K(r, o) {
        r !== "" && (k.startScope(o), k.addText(r), k.endScope());
      }
      function Ge(r, o) {
        let p = 1;
        const m = o.length - 1;
        for (; p <= m; ) {
          if (!r._emit[p]) {
            p++;
            continue;
          }
          const I = j.classNameAliases[r[p]] || r[p], W = o[p];
          I ? K(W, I) : (w = W, Y(), w = ""), p++;
        }
      }
      function ze(r, o) {
        return r.scope && typeof r.scope == "string" && k.openNode(j.classNameAliases[r.scope] || r.scope), r.beginScope && (r.beginScope._wrap ? (K(w, j.classNameAliases[r.beginScope._wrap] || r.beginScope._wrap), w = "") : r.beginScope._multi && (Ge(r.beginScope, o), w = "")), f = Object.create(r, { parent: { value: f } }), f;
      }
      function Fe(r, o, p) {
        let m = ee(r.endRe, p);
        if (m) {
          if (r["on:end"]) {
            const I = new u(r);
            r["on:end"](o, I), I.isMatchIgnored && (m = !1);
          }
          if (m) {
            for (; r.endsParent && r.parent; )
              r = r.parent;
            return r;
          }
        }
        if (r.endsWithParent)
          return Fe(r.parent, o, p);
      }
      function zt(r) {
        return f.matcher.regexIndex === 0 ? (w += r[0], 1) : (Ne = !0, 0);
      }
      function Ft(r) {
        const o = r[0], p = r.rule, m = new u(p), I = [p.__beforeBegin, p["on:begin"]];
        for (const W of I)
          if (W && (W(r, m), m.isMatchIgnored))
            return zt(o);
        return p.skip ? w += o : (p.excludeBegin && (w += o), H(), !p.returnBegin && !p.excludeBegin && (w = o)), ze(p, r), p.returnBegin ? 0 : o.length;
      }
      function Kt(r) {
        const o = r[0], p = l.substring(r.index), m = Fe(f, r, p);
        if (!m)
          return De;
        const I = f;
        f.endScope && f.endScope._wrap ? (H(), K(o, f.endScope._wrap)) : f.endScope && f.endScope._multi ? (H(), Ge(f.endScope, r)) : I.skip ? w += o : (I.returnEnd || I.excludeEnd || (w += o), H(), I.excludeEnd && (w = o));
        do
          f.scope && k.closeNode(), !f.skip && !f.subLanguage && (fe += f.relevance), f = f.parent;
        while (f !== m.parent);
        return m.starts && ze(m.starts, r), I.returnEnd ? 0 : o.length;
      }
      function jt() {
        const r = [];
        for (let o = f; o !== j; o = o.parent)
          o.scope && r.unshift(o.scope);
        r.forEach((o) => k.openNode(o));
      }
      let de = {};
      function Ke(r, o) {
        const p = o && o[0];
        if (w += r, p == null)
          return H(), 0;
        if (de.type === "begin" && o.type === "end" && de.index === o.index && p === "") {
          if (w += l.slice(o.index, o.index + 1), !R) {
            const m = new Error(`0 width match regex (${n})`);
            throw m.languageName = n, m.badRule = de.rule, m;
          }
          return 1;
        }
        if (de = o, o.type === "begin")
          return Ft(o);
        if (o.type === "illegal" && !b) {
          const m = new Error('Illegal lexeme "' + p + '" for mode "' + (f.scope || "<unnamed>") + '"');
          throw m.mode = f, m;
        } else if (o.type === "end") {
          const m = Kt(o);
          if (m !== De)
            return m;
        }
        if (o.type === "illegal" && p === "")
          return o.index === l.length || (w += `
`), 1;
        if (ye > 1e5 && ye > o.index * 3)
          throw new Error("potential infinite loop, way more iterations than matches");
        return w += p, p.length;
      }
      const j = X(n);
      if (!j)
        throw J(A.replace("{}", n)), new Error('Unknown language: "' + n + '"');
      const Wt = Tt(j);
      let we = "", f = S || Wt;
      const je = {}, k = new c.__emitter(c);
      jt();
      let w = "", fe = 0, Z = 0, ye = 0, Ne = !1;
      try {
        if (j.__emitTokens)
          j.__emitTokens(l, k);
        else {
          for (f.matcher.considerAll(); ; ) {
            ye++, Ne ? Ne = !1 : f.matcher.considerAll(), f.matcher.lastIndex = Z;
            const r = f.matcher.exec(l);
            if (!r) break;
            const o = l.substring(Z, r.index), p = Ke(o, r);
            Z = r.index + p;
          }
          Ke(l.substring(Z));
        }
        return k.finalize(), we = k.toHTML(), {
          language: n,
          value: we,
          relevance: fe,
          illegal: !1,
          _emitter: k,
          _top: f
        };
      } catch (r) {
        if (r.message && r.message.includes("Illegal"))
          return {
            language: n,
            value: Ee(l),
            illegal: !0,
            relevance: 0,
            _illegalBy: {
              message: r.message,
              index: Z,
              context: l.slice(Z - 100, Z + 100),
              mode: r.mode,
              resultSoFar: we
            },
            _emitter: k
          };
        if (R)
          return {
            language: n,
            value: Ee(l),
            illegal: !1,
            relevance: 0,
            errorRaised: r,
            _emitter: k,
            _top: f
          };
        throw r;
      }
    }
    function _e(n) {
      const l = {
        value: Ee(n),
        illegal: !1,
        relevance: 0,
        _top: a,
        _emitter: new c.__emitter(c)
      };
      return l._emitter.addText(n), l;
    }
    function me(n, l) {
      l = l || c.languages || Object.keys(t);
      const b = _e(n), S = l.filter(X).filter($e).map(
        (H) => re(H, n, !1)
      );
      S.unshift(b);
      const x = S.sort((H, K) => {
        if (H.relevance !== K.relevance) return K.relevance - H.relevance;
        if (H.language && K.language) {
          if (X(H.language).supersetOf === K.language)
            return 1;
          if (X(K.language).supersetOf === H.language)
            return -1;
        }
        return 0;
      }), [z, Y] = x, ge = z;
      return ge.secondBest = Y, ge;
    }
    function Ct(n, l, b) {
      const S = l && i[l] || b;
      n.classList.add("hljs"), n.classList.add(`language-${S}`);
    }
    function Se(n) {
      let l = null;
      const b = C(n);
      if (g(b)) return;
      if (ue(
        "before:highlightElement",
        { el: n, language: b }
      ), n.dataset.highlighted) {
        console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", n);
        return;
      }
      if (n.children.length > 0 && (c.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(n)), c.throwUnescapedHTML))
        throw new Ot(
          "One of your code blocks includes unescaped HTML.",
          n.innerHTML
        );
      l = n;
      const S = l.textContent, x = b ? M(S, { language: b, ignoreIllegals: !0 }) : me(S);
      n.innerHTML = x.value, n.dataset.highlighted = "yes", Ct(n, b, x.language), n.result = {
        language: x.language,
        // TODO: remove with version 11.0
        re: x.relevance,
        relevance: x.relevance
      }, x.secondBest && (n.secondBest = {
        language: x.secondBest.language,
        relevance: x.secondBest.relevance
      }), ue("after:highlightElement", { el: n, result: x, text: S });
    }
    function kt(n) {
      c = Be(c, n);
    }
    const It = () => {
      le(), ne("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.");
    };
    function Lt() {
      le(), ne("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.");
    }
    let Ue = !1;
    function le() {
      function n() {
        le();
      }
      if (document.readyState === "loading") {
        Ue || window.addEventListener("DOMContentLoaded", n, !1), Ue = !0;
        return;
      }
      document.querySelectorAll(c.cssSelector).forEach(Se);
    }
    function Bt(n, l) {
      let b = null;
      try {
        b = l(e);
      } catch (S) {
        if (J("Language definition for '{}' could not be registered.".replace("{}", n)), R)
          J(S);
        else
          throw S;
        b = a;
      }
      b.name || (b.name = n), t[n] = b, b.rawDefinition = l.bind(null, e), b.aliases && He(b.aliases, { languageName: n });
    }
    function Dt(n) {
      delete t[n];
      for (const l of Object.keys(i))
        i[l] === n && delete i[l];
    }
    function Pt() {
      return Object.keys(t);
    }
    function X(n) {
      return n = (n || "").toLowerCase(), t[n] || t[i[n]];
    }
    function He(n, { languageName: l }) {
      typeof n == "string" && (n = [n]), n.forEach((b) => {
        i[b.toLowerCase()] = l;
      });
    }
    function $e(n) {
      const l = X(n);
      return l && !l.disableAutodetect;
    }
    function Ut(n) {
      n["before:highlightBlock"] && !n["before:highlightElement"] && (n["before:highlightElement"] = (l) => {
        n["before:highlightBlock"](
          Object.assign({ block: l.el }, l)
        );
      }), n["after:highlightBlock"] && !n["after:highlightElement"] && (n["after:highlightElement"] = (l) => {
        n["after:highlightBlock"](
          Object.assign({ block: l.el }, l)
        );
      });
    }
    function Ht(n) {
      Ut(n), d.push(n);
    }
    function $t(n) {
      const l = d.indexOf(n);
      l !== -1 && d.splice(l, 1);
    }
    function ue(n, l) {
      const b = n;
      d.forEach(function(S) {
        S[b] && S[b](l);
      });
    }
    function Gt(n) {
      return ne("10.7.0", "highlightBlock will be removed entirely in v12.0"), ne("10.7.0", "Please use highlightElement now."), Se(n);
    }
    Object.assign(e, {
      highlight: M,
      highlightAuto: me,
      highlightAll: le,
      highlightElement: Se,
      // TODO: Remove with v12 API
      highlightBlock: Gt,
      configure: kt,
      initHighlighting: It,
      initHighlightingOnLoad: Lt,
      registerLanguage: Bt,
      unregisterLanguage: Dt,
      listLanguages: Pt,
      getLanguage: X,
      registerAliases: He,
      autoDetection: $e,
      inherit: Be,
      addPlugin: Ht,
      removePlugin: $t
    }), e.debugMode = function() {
      R = !1;
    }, e.safeMode = function() {
      R = !0;
    }, e.versionString = xt, e.regex = {
      concat: v,
      lookahead: D,
      either: P,
      optional: U,
      anyNumberOfTimes: G
    };
    for (const n in ae)
      typeof ae[n] == "object" && s(ae[n]);
    return Object.assign(e, ae), e;
  }, se = Pe({});
  return se.newInstance = () => Pe({}), Re = se, se.HighlightJS = se, se.default = se, Re;
}
var Jt = /* @__PURE__ */ Vt();
const Ae = /* @__PURE__ */ Yt(Jt);
function Zt(s) {
  const u = "true false yes no null", h = "[\\w#;/?:@&=+$,.~*'()[\\]]+", _ = {
    className: "attr",
    variants: [
      // added brackets support and special char support
      { begin: /[\w*@][\w*@ :()\./-]*:(?=[ \t]|$)/ },
      {
        // double quoted keys - with brackets and special char support
        begin: /"[\w*@][\w*@ :()\./-]*":(?=[ \t]|$)/
      },
      {
        // single quoted keys - with brackets and special char support
        begin: /'[\w*@][\w*@ :()\./-]*':(?=[ \t]|$)/
      }
    ]
  }, T = {
    className: "template-variable",
    variants: [
      {
        // jinja templates Ansible
        begin: /\{\{/,
        end: /\}\}/
      },
      {
        // Ruby i18n
        begin: /%\{/,
        end: /\}/
      }
    ]
  }, O = {
    className: "string",
    relevance: 0,
    begin: /'/,
    end: /'/,
    contains: [
      {
        match: /''/,
        scope: "char.escape",
        relevance: 0
      }
    ]
  }, y = {
    className: "string",
    relevance: 0,
    variants: [
      {
        begin: /"/,
        end: /"/
      },
      { begin: /\S+/ }
    ],
    contains: [
      s.BACKSLASH_ESCAPE,
      T
    ]
  }, E = s.inherit(y, { variants: [
    {
      begin: /'/,
      end: /'/,
      contains: [
        {
          begin: /''/,
          relevance: 0
        }
      ]
    },
    {
      begin: /"/,
      end: /"/
    },
    { begin: /[^\s,{}[\]]+/ }
  ] }), D = {
    className: "number",
    begin: "\\b" + "[0-9]{4}(-[0-9][0-9]){0,2}" + "([Tt \\t][0-9][0-9]?(:[0-9][0-9]){2})?" + "(\\.[0-9]*)?" + "([ \\t])*(Z|[-+][0-9][0-9]?(:[0-9][0-9])?)?" + "\\b"
  }, G = {
    end: ",",
    endsWithParent: !0,
    excludeEnd: !0,
    keywords: u,
    relevance: 0
  }, U = {
    begin: /\{/,
    end: /\}/,
    contains: [G],
    illegal: "\\n",
    relevance: 0
  }, v = {
    begin: "\\[",
    end: "\\]",
    contains: [G],
    illegal: "\\n",
    relevance: 0
  }, F = [
    _,
    {
      className: "meta",
      begin: "^---\\s*$",
      relevance: 10
    },
    {
      // multi line string
      // Blocks start with a | or > followed by a newline
      //
      // Indentation of subsequent lines must be the same to
      // be considered part of the block
      className: "string",
      begin: "[\\|>]([1-9]?[+-])?[ ]*\\n( +)[^ ][^\\n]*\\n(\\2[^\\n]+\\n?)*"
    },
    {
      // Ruby/Rails erb
      begin: "<%[%=-]?",
      end: "[%-]?%>",
      subLanguage: "ruby",
      excludeBegin: !0,
      excludeEnd: !0,
      relevance: 0
    },
    {
      // named tags
      className: "type",
      begin: "!\\w+!" + h
    },
    // https://yaml.org/spec/1.2/spec.html#id2784064
    {
      // verbatim tags
      className: "type",
      begin: "!<" + h + ">"
    },
    {
      // primary tags
      className: "type",
      begin: "!" + h
    },
    {
      // secondary tags
      className: "type",
      begin: "!!" + h
    },
    {
      // fragment id &ref
      className: "meta",
      begin: "&" + s.UNDERSCORE_IDENT_RE + "$"
    },
    {
      // fragment reference *ref
      className: "meta",
      begin: "\\*" + s.UNDERSCORE_IDENT_RE + "$"
    },
    {
      // array listing
      className: "bullet",
      // TODO: remove |$ hack when we have proper look-ahead support
      begin: "-(?=[ ]|$)",
      relevance: 0
    },
    s.HASH_COMMENT_MODE,
    {
      beginKeywords: u,
      keywords: { literal: u }
    },
    D,
    // numbers are any valid C-style number that
    // sit isolated from other words
    {
      className: "number",
      begin: s.C_NUMBER_RE + "\\b",
      relevance: 0
    },
    U,
    v,
    O,
    y
  ], P = [...F];
  return P.pop(), P.push(E), G.contains = P, {
    name: "YAML",
    case_insensitive: !0,
    aliases: ["yml"],
    contains: F
  };
}
function Qt(s) {
  const u = s.regex, h = {}, _ = {
    begin: /\$\{/,
    end: /\}/,
    contains: [
      "self",
      {
        begin: /:-/,
        contains: [h]
      }
      // default values
    ]
  };
  Object.assign(h, {
    className: "variable",
    variants: [
      { begin: u.concat(
        /\$[\w\d#@][\w\d_]*/,
        // negative look-ahead tries to avoid matching patterns that are not
        // Perl at all like $ident$, @ident@, etc.
        "(?![\\w\\d])(?![$])"
      ) },
      _
    ]
  });
  const T = {
    className: "subst",
    begin: /\$\(/,
    end: /\)/,
    contains: [s.BACKSLASH_ESCAPE]
  }, O = s.inherit(
    s.COMMENT(),
    {
      match: [
        /(^|\s)/,
        /#.*$/
      ],
      scope: {
        2: "comment"
      }
    }
  ), y = {
    begin: /<<-?\s*(?=\w+)/,
    starts: { contains: [
      s.END_SAME_AS_BEGIN({
        begin: /(\w+)/,
        end: /(\w+)/,
        className: "string"
      })
    ] }
  }, E = {
    className: "string",
    begin: /"/,
    end: /"/,
    contains: [
      s.BACKSLASH_ESCAPE,
      h,
      T
    ]
  };
  T.contains.push(E);
  const N = {
    match: /\\"/
  }, L = {
    className: "string",
    begin: /'/,
    end: /'/
  }, $ = {
    match: /\\'/
  }, B = {
    begin: /\$?\(\(/,
    end: /\)\)/,
    contains: [
      {
        begin: /\d+#[0-9a-f]+/,
        className: "number"
      },
      s.NUMBER_MODE,
      h
    ]
  }, D = [
    "fish",
    "bash",
    "zsh",
    "sh",
    "csh",
    "ksh",
    "tcsh",
    "dash",
    "scsh"
  ], G = s.SHEBANG({
    binary: `(${D.join("|")})`,
    relevance: 10
  }), U = {
    className: "function",
    begin: /\w[\w\d_]*\s*\(\s*\)\s*\{/,
    returnBegin: !0,
    contains: [s.inherit(s.TITLE_MODE, { begin: /\w[\w\d_]*/ })],
    relevance: 0
  }, v = [
    "if",
    "then",
    "else",
    "elif",
    "fi",
    "time",
    "for",
    "while",
    "until",
    "in",
    "do",
    "done",
    "case",
    "esac",
    "coproc",
    "function",
    "select"
  ], F = [
    "true",
    "false"
  ], P = { match: /(\/[a-z._-]+)+/ }, Q = [
    "break",
    "cd",
    "continue",
    "eval",
    "exec",
    "exit",
    "export",
    "getopts",
    "hash",
    "pwd",
    "readonly",
    "return",
    "shift",
    "test",
    "times",
    "trap",
    "umask",
    "unset"
  ], ee = [
    "alias",
    "bind",
    "builtin",
    "caller",
    "command",
    "declare",
    "echo",
    "enable",
    "help",
    "let",
    "local",
    "logout",
    "mapfile",
    "printf",
    "read",
    "readarray",
    "source",
    "sudo",
    "type",
    "typeset",
    "ulimit",
    "unalias"
  ], te = [
    "autoload",
    "bg",
    "bindkey",
    "bye",
    "cap",
    "chdir",
    "clone",
    "comparguments",
    "compcall",
    "compctl",
    "compdescribe",
    "compfiles",
    "compgroups",
    "compquote",
    "comptags",
    "comptry",
    "compvalues",
    "dirs",
    "disable",
    "disown",
    "echotc",
    "echoti",
    "emulate",
    "fc",
    "fg",
    "float",
    "functions",
    "getcap",
    "getln",
    "history",
    "integer",
    "jobs",
    "kill",
    "limit",
    "log",
    "noglob",
    "popd",
    "print",
    "pushd",
    "pushln",
    "rehash",
    "sched",
    "setcap",
    "setopt",
    "stat",
    "suspend",
    "ttyctl",
    "unfunction",
    "unhash",
    "unlimit",
    "unsetopt",
    "vared",
    "wait",
    "whence",
    "where",
    "which",
    "zcompile",
    "zformat",
    "zftp",
    "zle",
    "zmodload",
    "zparseopts",
    "zprof",
    "zpty",
    "zregexparse",
    "zsocket",
    "zstyle",
    "ztcp"
  ], q = [
    "chcon",
    "chgrp",
    "chown",
    "chmod",
    "cp",
    "dd",
    "df",
    "dir",
    "dircolors",
    "ln",
    "ls",
    "mkdir",
    "mkfifo",
    "mknod",
    "mktemp",
    "mv",
    "realpath",
    "rm",
    "rmdir",
    "shred",
    "sync",
    "touch",
    "truncate",
    "vdir",
    "b2sum",
    "base32",
    "base64",
    "cat",
    "cksum",
    "comm",
    "csplit",
    "cut",
    "expand",
    "fmt",
    "fold",
    "head",
    "join",
    "md5sum",
    "nl",
    "numfmt",
    "od",
    "paste",
    "ptx",
    "pr",
    "sha1sum",
    "sha224sum",
    "sha256sum",
    "sha384sum",
    "sha512sum",
    "shuf",
    "sort",
    "split",
    "sum",
    "tac",
    "tail",
    "tr",
    "tsort",
    "unexpand",
    "uniq",
    "wc",
    "arch",
    "basename",
    "chroot",
    "date",
    "dirname",
    "du",
    "echo",
    "env",
    "expr",
    "factor",
    // "false", // keyword literal already
    "groups",
    "hostid",
    "id",
    "link",
    "logname",
    "nice",
    "nohup",
    "nproc",
    "pathchk",
    "pinky",
    "printenv",
    "printf",
    "pwd",
    "readlink",
    "runcon",
    "seq",
    "sleep",
    "stat",
    "stdbuf",
    "stty",
    "tee",
    "test",
    "timeout",
    // "true", // keyword literal already
    "tty",
    "uname",
    "unlink",
    "uptime",
    "users",
    "who",
    "whoami",
    "yes"
  ];
  return {
    name: "Bash",
    aliases: [
      "sh",
      "zsh"
    ],
    keywords: {
      $pattern: /\b[a-z][a-z0-9._-]+\b/,
      keyword: v,
      literal: F,
      built_in: [
        ...Q,
        ...ee,
        // Shell modifiers
        "set",
        "shopt",
        ...te,
        ...q
      ]
    },
    contains: [
      G,
      // to catch known shells and boost relevancy
      s.SHEBANG(),
      // to catch unknown shells but still highlight the shebang
      U,
      B,
      O,
      y,
      P,
      E,
      N,
      L,
      $,
      h
    ]
  };
}
function en(s) {
  const u = [
    "string",
    "char",
    "byte",
    "int",
    "long",
    "bool",
    "decimal",
    "single",
    "double",
    "DateTime",
    "xml",
    "array",
    "hashtable",
    "void"
  ], h = "Add|Clear|Close|Copy|Enter|Exit|Find|Format|Get|Hide|Join|Lock|Move|New|Open|Optimize|Pop|Push|Redo|Remove|Rename|Reset|Resize|Search|Select|Set|Show|Skip|Split|Step|Switch|Undo|Unlock|Watch|Backup|Checkpoint|Compare|Compress|Convert|ConvertFrom|ConvertTo|Dismount|Edit|Expand|Export|Group|Import|Initialize|Limit|Merge|Mount|Out|Publish|Restore|Save|Sync|Unpublish|Update|Approve|Assert|Build|Complete|Confirm|Deny|Deploy|Disable|Enable|Install|Invoke|Register|Request|Restart|Resume|Start|Stop|Submit|Suspend|Uninstall|Unregister|Wait|Debug|Measure|Ping|Repair|Resolve|Test|Trace|Connect|Disconnect|Read|Receive|Send|Write|Block|Grant|Protect|Revoke|Unblock|Unprotect|Use|ForEach|Sort|Tee|Where", _ = "-and|-as|-band|-bnot|-bor|-bxor|-casesensitive|-ccontains|-ceq|-cge|-cgt|-cle|-clike|-clt|-cmatch|-cne|-cnotcontains|-cnotlike|-cnotmatch|-contains|-creplace|-csplit|-eq|-exact|-f|-file|-ge|-gt|-icontains|-ieq|-ige|-igt|-ile|-ilike|-ilt|-imatch|-in|-ine|-inotcontains|-inotlike|-inotmatch|-ireplace|-is|-isnot|-isplit|-join|-le|-like|-lt|-match|-ne|-not|-notcontains|-notin|-notlike|-notmatch|-or|-regex|-replace|-shl|-shr|-split|-wildcard|-xor", T = {
    $pattern: /-?[A-z\.\-]+\b/,
    keyword: "if else foreach return do while until elseif begin for trap data dynamicparam end break throw param continue finally in switch exit filter try process catch hidden static parameter",
    // "echo" relevance has been set to 0 to avoid auto-detect conflicts with shell transcripts
    built_in: "ac asnp cat cd CFS chdir clc clear clhy cli clp cls clv cnsn compare copy cp cpi cpp curl cvpa dbp del diff dir dnsn ebp echo|0 epal epcsv epsn erase etsn exsn fc fhx fl ft fw gal gbp gc gcb gci gcm gcs gdr gerr ghy gi gin gjb gl gm gmo gp gps gpv group gsn gsnp gsv gtz gu gv gwmi h history icm iex ihy ii ipal ipcsv ipmo ipsn irm ise iwmi iwr kill lp ls man md measure mi mount move mp mv nal ndr ni nmo npssc nsn nv ogv oh popd ps pushd pwd r rbp rcjb rcsn rd rdr ren ri rjb rm rmdir rmo rni rnp rp rsn rsnp rujb rv rvpa rwmi sajb sal saps sasv sbp sc scb select set shcm si sl sleep sls sort sp spjb spps spsv start stz sujb sv swmi tee trcm type wget where wjb write"
    // TODO: 'validate[A-Z]+' can't work in keywords
  }, O = /\w[\w\d]*((-)[\w\d]+)*/, y = {
    begin: "`[\\s\\S]",
    relevance: 0
  }, E = {
    className: "variable",
    variants: [
      { begin: /\$\B/ },
      {
        className: "keyword",
        begin: /\$this/
      },
      { begin: /\$[\w\d][\w\d_:]*/ }
    ]
  }, N = {
    className: "literal",
    begin: /\$(null|true|false)\b/
  }, L = {
    className: "string",
    variants: [
      {
        begin: /"/,
        end: /"/
      },
      {
        begin: /@"/,
        end: /^"@/
      }
    ],
    contains: [
      y,
      E,
      {
        className: "variable",
        begin: /\$[A-z]/,
        end: /[^A-z]/
      }
    ]
  }, $ = {
    className: "string",
    variants: [
      {
        begin: /'/,
        end: /'/
      },
      {
        begin: /@'/,
        end: /^'@/
      }
    ]
  }, B = {
    className: "doctag",
    variants: [
      /* no paramater help tags */
      { begin: /\.(synopsis|description|example|inputs|outputs|notes|link|component|role|functionality)/ },
      /* one parameter help tags */
      { begin: /\.(parameter|forwardhelptargetname|forwardhelpcategory|remotehelprunspace|externalhelp)\s+\S+/ }
    ]
  }, D = s.inherit(
    s.COMMENT(null, null),
    {
      variants: [
        /* single-line comment */
        {
          begin: /#/,
          end: /$/
        },
        /* multi-line comment */
        {
          begin: /<#/,
          end: /#>/
        }
      ],
      contains: [B]
    }
  ), G = {
    className: "built_in",
    variants: [{ begin: "(".concat(h, ")+(-)[\\w\\d]+") }]
  }, U = {
    className: "class",
    beginKeywords: "class enum",
    end: /\s*[{]/,
    excludeEnd: !0,
    relevance: 0,
    contains: [s.TITLE_MODE]
  }, v = {
    className: "function",
    begin: /function\s+/,
    end: /\s*\{|$/,
    excludeEnd: !0,
    returnBegin: !0,
    relevance: 0,
    contains: [
      {
        begin: "function",
        relevance: 0,
        className: "keyword"
      },
      {
        className: "title",
        begin: O,
        relevance: 0
      },
      {
        begin: /\(/,
        end: /\)/,
        className: "params",
        relevance: 0,
        contains: [E]
      }
      // CMDLETS
    ]
  }, F = {
    begin: /using\s/,
    end: /$/,
    returnBegin: !0,
    contains: [
      L,
      $,
      {
        className: "keyword",
        begin: /(using|assembly|command|module|namespace|type)/
      }
    ]
  }, P = { variants: [
    // PS literals are pretty verbose so it's a good idea to accent them a bit.
    {
      className: "operator",
      begin: "(".concat(_, ")\\b")
    },
    {
      className: "literal",
      begin: /(-){1,2}[\w\d-]+/,
      relevance: 0
    }
  ] }, Q = {
    className: "selector-tag",
    begin: /@\B/,
    relevance: 0
  }, ee = {
    className: "function",
    begin: /\[.*\]\s*[\w]+[ ]??\(/,
    end: /$/,
    returnBegin: !0,
    relevance: 0,
    contains: [
      {
        className: "keyword",
        begin: "(".concat(
          T.keyword.toString().replace(
            /\s/g,
            "|"
          ),
          ")\\b"
        ),
        endsParent: !0,
        relevance: 0
      },
      s.inherit(s.TITLE_MODE, { endsParent: !0 })
    ]
  }, te = [
    // STATIC_MEMBER,
    ee,
    D,
    y,
    s.NUMBER_MODE,
    L,
    $,
    // PS_NEW_OBJECT_TYPE,
    G,
    E,
    N,
    Q
  ], q = {
    begin: /\[/,
    end: /\]/,
    excludeBegin: !0,
    excludeEnd: !0,
    relevance: 0,
    contains: [].concat(
      "self",
      te,
      {
        begin: "(" + u.join("|") + ")",
        className: "built_in",
        relevance: 0
      },
      {
        className: "type",
        begin: /[\.\w\d]+/,
        relevance: 0
      }
    )
  };
  return ee.contains.unshift(q), {
    name: "PowerShell",
    aliases: [
      "pwsh",
      "ps",
      "ps1"
    ],
    case_insensitive: !0,
    keywords: T,
    contains: te.concat(
      U,
      v,
      F,
      P,
      q
    )
  };
}
const tn = "([-+]?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)|NaN|[-+]?Infinity", nn = {
  scope: "number",
  match: tn,
  relevance: 0
};
function sn(s) {
  const u = {
    className: "attr",
    begin: /(("(\\.|[^\\"\r\n])*")|('(\\.|[^\\'\r\n])*'))(?=\s*:)/,
    relevance: 1.01
  }, h = {
    match: /[{}[\],:]/,
    className: "punctuation",
    relevance: 0
  }, _ = [
    "true",
    "false",
    "null"
  ], T = {
    scope: "literal",
    beginKeywords: _.join(" ")
  };
  return {
    name: "JSON",
    aliases: ["jsonc", "json5"],
    keywords: {
      literal: _
    },
    contains: [
      u,
      h,
      s.APOS_STRING_MODE,
      s.QUOTE_STRING_MODE,
      T,
      nn,
      s.C_LINE_COMMENT_MODE,
      s.C_BLOCK_COMMENT_MODE
    ],
    illegal: "\\S"
  };
}
function rn(s) {
  const u = s.regex, h = new RegExp("[\\p{XID_Start}_]\\p{XID_Continue}*", "u"), _ = [
    "and",
    "as",
    "assert",
    "async",
    "await",
    "break",
    "case",
    "class",
    "continue",
    "def",
    "del",
    "elif",
    "else",
    "except",
    "finally",
    "for",
    "from",
    "global",
    "if",
    "import",
    "in",
    "is",
    "lambda",
    "lazy",
    "match",
    "nonlocal|10",
    "not",
    "or",
    "pass",
    "raise",
    "return",
    "try",
    "while",
    "with",
    "yield"
  ], E = {
    $pattern: /[A-Za-z]\w+|__\w+__/,
    keyword: _,
    built_in: [
      "__import__",
      "abs",
      "aiter",
      "all",
      "anext",
      "any",
      "ascii",
      "bin",
      "bool",
      "breakpoint",
      "bytearray",
      "bytes",
      "callable",
      "chr",
      "classmethod",
      "compile",
      "complex",
      "delattr",
      "dict",
      "dir",
      "divmod",
      "enumerate",
      "eval",
      "exec",
      "filter",
      "float",
      "format",
      "frozendict",
      "frozenset",
      "getattr",
      "globals",
      "hasattr",
      "hash",
      "help",
      "hex",
      "id",
      "input",
      "int",
      "isinstance",
      "issubclass",
      "iter",
      "len",
      "list",
      "locals",
      "map",
      "max",
      "memoryview",
      "min",
      "next",
      "object",
      "oct",
      "open",
      "ord",
      "pow",
      "print",
      "property",
      "range",
      "repr",
      "reversed",
      "round",
      "sentinel",
      "set",
      "setattr",
      "slice",
      "sorted",
      "staticmethod",
      "str",
      "sum",
      "super",
      "tuple",
      "type",
      "vars",
      "zip"
    ],
    literal: [
      "__debug__",
      "Ellipsis",
      "False",
      "None",
      "NotImplemented",
      "True"
    ],
    type: [
      "Any",
      "Callable",
      "Coroutine",
      "Dict",
      "List",
      "Literal",
      "Generic",
      "Optional",
      "Sequence",
      "Set",
      "Tuple",
      "Type",
      "Union"
    ]
  }, N = {
    className: "meta",
    begin: /^(>>>|\.\.\.) /
  }, L = {
    className: "subst",
    begin: /\{/,
    end: /\}/,
    keywords: E,
    illegal: /#/
  }, $ = {
    begin: /\{\{/,
    relevance: 0
  }, B = {
    className: "string",
    contains: [s.BACKSLASH_ESCAPE],
    variants: [
      {
        begin: /([uU]|[bB]|[rR]|[bB][rR]|[rR][bB])?'''/,
        end: /'''/,
        contains: [
          s.BACKSLASH_ESCAPE,
          N
        ],
        relevance: 10
      },
      {
        begin: /([uU]|[bB]|[rR]|[bB][rR]|[rR][bB])?"""/,
        end: /"""/,
        contains: [
          s.BACKSLASH_ESCAPE,
          N
        ],
        relevance: 10
      },
      {
        begin: /([fFtT][rR]|[rR][fFtT]|[fFtT])'''/,
        end: /'''/,
        contains: [
          s.BACKSLASH_ESCAPE,
          N,
          $,
          L
        ]
      },
      {
        begin: /([fFtT][rR]|[rR][fFtT]|[fFtT])"""/,
        end: /"""/,
        contains: [
          s.BACKSLASH_ESCAPE,
          N,
          $,
          L
        ]
      },
      {
        begin: /([uU]|[rR])'/,
        end: /'/,
        relevance: 10
      },
      {
        begin: /([uU]|[rR])"/,
        end: /"/,
        relevance: 10
      },
      {
        begin: /([bB]|[bB][rR]|[rR][bB])'/,
        end: /'/
      },
      {
        begin: /([bB]|[bB][rR]|[rR][bB])"/,
        end: /"/
      },
      {
        begin: /([fFtT][rR]|[rR][fFtT]|[fFtT])'/,
        end: /'/,
        contains: [
          s.BACKSLASH_ESCAPE,
          $,
          L
        ]
      },
      {
        begin: /([fFtT][rR]|[rR][fFtT]|[fFtT])"/,
        end: /"/,
        contains: [
          s.BACKSLASH_ESCAPE,
          $,
          L
        ]
      },
      s.APOS_STRING_MODE,
      s.QUOTE_STRING_MODE
    ]
  }, D = "[0-9](_?[0-9])*", G = `(\\b(${D}))?\\.(${D})|\\b(${D})\\.`, U = `\\b|${_.join("|")}`, v = {
    className: "number",
    relevance: 0,
    variants: [
      // exponentfloat, pointfloat
      // https://docs.python.org/3.9/reference/lexical_analysis.html#floating-point-literals
      // optionally imaginary
      // https://docs.python.org/3.9/reference/lexical_analysis.html#imaginary-literals
      // Note: no leading \b because floats can start with a decimal point
      // and we don't want to mishandle e.g. `fn(.5)`,
      // no trailing \b for pointfloat because it can end with a decimal point
      // and we don't want to mishandle e.g. `0..hex()`; this should be safe
      // because both MUST contain a decimal point and so cannot be confused with
      // the interior part of an identifier
      {
        begin: `(\\b(${D})|(${G}))[eE][+-]?(${D})[jJ]?(?=${U})`
      },
      {
        begin: `(${G})[jJ]?`
      },
      // decinteger, bininteger, octinteger, hexinteger
      // https://docs.python.org/3.9/reference/lexical_analysis.html#integer-literals
      // optionally "long" in Python 2
      // https://docs.python.org/2.7/reference/lexical_analysis.html#integer-and-long-integer-literals
      // decinteger is optionally imaginary
      // https://docs.python.org/3.9/reference/lexical_analysis.html#imaginary-literals
      {
        begin: `\\b([1-9](_?[0-9])*|0+(_?0)*)[lLjJ]?(?=${U})`
      },
      {
        begin: `\\b0[bB](_?[01])+[lL]?(?=${U})`
      },
      {
        begin: `\\b0[oO](_?[0-7])+[lL]?(?=${U})`
      },
      {
        begin: `\\b0[xX](_?[0-9a-fA-F])+[lL]?(?=${U})`
      },
      // imagnumber (digitpart-based)
      // https://docs.python.org/3.9/reference/lexical_analysis.html#imaginary-literals
      {
        begin: `\\b(${D})[jJ](?=${U})`
      }
    ]
  }, F = {
    className: "comment",
    begin: u.lookahead(/# type:/),
    end: /$/,
    keywords: E,
    contains: [
      {
        // prevent keywords from coloring `type`
        begin: /# type:/
      },
      // comment within a datatype comment includes no keywords
      {
        begin: /#/,
        end: /\b\B/,
        endsWithParent: !0
      }
    ]
  }, P = {
    className: "params",
    variants: [
      // Exclude params in functions without params
      {
        className: "",
        begin: /\(\s*\)/,
        skip: !0
      },
      {
        begin: /\(/,
        end: /\)/,
        excludeBegin: !0,
        excludeEnd: !0,
        keywords: E,
        contains: [
          "self",
          N,
          v,
          B,
          s.HASH_COMMENT_MODE
        ]
      }
    ]
  };
  return L.contains = [
    B,
    v,
    N
  ], {
    name: "Python",
    aliases: [
      "py",
      "gyp",
      "ipython"
    ],
    unicodeRegex: !0,
    keywords: E,
    illegal: /(<\/|\?)|=>/,
    contains: [
      N,
      v,
      {
        // very common convention
        scope: "variable.language",
        match: /\bself\b/
      },
      {
        // eat "if" prior to string so that it won't accidentally be
        // labeled as an f-string
        beginKeywords: "if",
        relevance: 0
      },
      { match: /\bor\b/, scope: "keyword" },
      B,
      F,
      s.HASH_COMMENT_MODE,
      {
        match: [
          /\bdef/,
          /\s+/,
          h
        ],
        scope: {
          1: "keyword",
          3: "title.function"
        },
        contains: [P]
      },
      {
        variants: [
          {
            match: [
              /\bclass/,
              /\s+/,
              h,
              /\s*/,
              /\(\s*/,
              h,
              /\s*\)/
            ]
          },
          {
            match: [
              /\bclass/,
              /\s+/,
              h
            ]
          }
        ],
        scope: {
          1: "keyword",
          3: "title.class",
          6: "title.class.inherited"
        }
      },
      {
        className: "meta",
        begin: /^[\t ]*@/,
        end: /(?=#)|$/,
        contains: [
          v,
          P,
          B
        ]
      }
    ]
  };
}
for (const [s, u] of Object.entries({ yaml: Zt, bash: Qt, powershell: en, json: sn, python: rn })) Ae.registerLanguage(s, u);
const qe = new URL(".", new URL(document.querySelector('meta[name="docs-base"]').content, location.href)).href;
for (const s of document.querySelectorAll(".article-body table")) {
  const u = document.createElement("div");
  u.className = "table-scroll", u.tabIndex = 0, u.setAttribute("role", "region"), u.setAttribute("aria-label", "Таблица документа"), s.before(u), u.append(s);
}
for (const s of document.querySelectorAll(".article-body pre:not(.mermaid)")) {
  const u = s.querySelector("code");
  if (!u) continue;
  const h = u.textContent, _ = (u.className.match(/language-([\w-]+)/) || [])[1] || "text";
  Ae.getLanguage(_) && (u.innerHTML = Ae.highlight(h, { language: _ }).value);
  const T = document.createElement("div");
  T.className = "code-block" + (["bash", "shell", "powershell", "console"].includes(_) ? " terminal" : "");
  const O = document.createElement("div");
  O.className = "code-heading";
  const y = document.createElement("span");
  y.textContent = _ + " · " + (T.classList.contains("terminal") ? "Команда / вывод" : "Код");
  const E = document.createElement("button");
  E.type = "button", E.textContent = "Копировать", E.setAttribute("aria-label", "Копировать блок " + _);
  const N = document.createElement("span");
  N.className = "sr-only", N.setAttribute("role", "status"), E.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(h), E.textContent = "Скопировано", N.textContent = "Скопировано";
    } catch {
      N.textContent = "Не удалось скопировать. Выделите текст вручную.";
    }
    setTimeout(() => {
      E.textContent = "Копировать", N.textContent = "";
    }, 3500);
  }), O.append(y, E), s.before(T), T.append(O, s, N);
}
const pe = document.querySelectorAll("pre.mermaid,div.mermaid");
pe.length && import("./mermaid.core-C8NClU5B.js").then((s) => s.bA).then(({ default: s }) => {
  s.initialize({ startOnLoad: !1, securityLevel: "strict", theme: "base", fontFamily: "Inter, sans-serif", flowchart: { htmlLabels: !1 } });
  for (const u of pe) {
    const h = u.querySelector("code");
    h && (u.textContent = h.textContent);
  }
  return s.run({ nodes: pe }).then(() => {
    for (const u of document.querySelectorAll(".mermaid svg")) {
      const h = u.viewBox.baseVal.width;
      h > 0 && (u.style.width = Math.max(600, h) + "px");
    }
  });
}).catch(() => {
  for (const s of pe) {
    const u = document.createElement("p");
    u.textContent = "Схема не отобразилась. Ниже доступен её исходный текст.", s.before(u);
  }
});
const he = document.querySelector(".search input"), V = document.querySelector(".search-results");
let Xe;
async function cn() {
  const s = he.value.trim().toLocaleLowerCase("ru");
  if (V.replaceChildren(), V.hidden = !s, !!s) {
    Xe || (Xe = fetch(qe + "search/search_index.json").then((u) => {
      if (!u.ok) throw Error("search");
      return u.json();
    }));
    try {
      const u = await Xe;
      if (s !== he.value.trim().toLocaleLowerCase("ru")) return;
      const h = s.split(/\s+/), _ = (y) => h.filter((E) => y.title.toLocaleLowerCase("ru").includes(E)).length, T = u.docs.filter((y) => h.every((E) => (y.title + " " + y.text).toLocaleLowerCase("ru").includes(E))).sort((y, E) => _(E) - _(y) || Number(y.location.includes("#")) - Number(E.location.includes("#"))).slice(0, 12), O = document.createElement("p");
      O.className = "search-summary", O.setAttribute("role", "status"), O.textContent = T.length ? "Результаты поиска" : "Документы не найдены", V.append(O);
      for (const y of T) {
        const E = document.createElement("a");
        E.href = qe + y.location, E.textContent = y.title, V.append(E);
      }
    } catch {
      V.textContent = "Поиск недоступен. Используйте разделы документации.";
    }
  }
}
he.addEventListener("input", cn);
he.addEventListener("keydown", (s) => {
  var u;
  s.key === "Escape" && (V.hidden = !0), s.key === "Enter" && (s.preventDefault(), (u = V.querySelector("a")) == null || u.click());
});
document.addEventListener("click", (s) => {
  s.target.closest(".search") || (V.hidden = !0);
});
const an = new IntersectionObserver((s) => {
  for (const u of s) if (u.isIntersecting)
    for (const h of document.querySelectorAll(".contents a"))
      decodeURIComponent(h.hash.slice(1)) === u.target.id ? h.setAttribute("aria-current", "location") : h.removeAttribute("aria-current");
}, { rootMargin: "-10% 0px -65% 0px" });
for (const s of document.querySelectorAll(".article-body h2[id],.article-body h3[id],.article-body h4[id]")) an.observe(s);
export {
  ln as c,
  Yt as g
};
