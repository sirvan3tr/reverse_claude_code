var Sp0 = U((jj7, Pp0) => {
    function n$1(A) {
        if (A instanceof Map) A.clear = A.delete = A.set = function() {
            throw Error("map is read-only")
        };
        else if (A instanceof Set) A.add = A.clear = A.delete = function() {
            throw Error("set is read-only")
        };
        return Object.freeze(A), Object.getOwnPropertyNames(A).forEach(function(Q) {
            var B = A[Q];
            if (typeof B == "object" && !Object.isFrozen(B)) n$1(B)
        }), A
    }
    var qp0 = n$1,
        qc9 = n$1;
    qp0.default = qc9;
    class l$1 {
        constructor(A) {
            if (A.data === void 0) A.data = {};
            this.data = A.data, this.isMatchIgnored = !1
        }
        ignoreMatch() {
            this.isMatchIgnored = !0
        }
    }

    function j3A(A) {
        return A.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function _c(A, ...Q) {
        let B = Object.create(null);
        for (let G in A) B[G] = A[G];
        return Q.forEach(function(G) {
            for (let Z in G) B[Z] = G[Z]
        }), B
    }
    var Nc9 = "</span>",
        Ep0 = (A) => {
            return !!A.kind
        };
    class Np0 {
        constructor(A, Q) {
            this.buffer = "", this.classPrefix = Q.classPrefix, A.walk(this)
        }
        addText(A) {
            this.buffer += j3A(A)
        }
        openNode(A) {
            if (!Ep0(A)) return;
            let Q = A.kind;
            if (!A.sublanguage) Q = `${this.classPrefix}${Q}`;
            this.span(Q)
        }
        closeNode(A) {
            if (!Ep0(A)) return;
            this.buffer += Nc9
        }
        value() {
            return this.buffer
        }
        span(A) {
            this.buffer += `<span class="${A}">`
        }
    }
    class a$1 {
        constructor() {
            this.rootNode = {
                children: []
            }, this.stack = [this.rootNode]
        }
        get top() {
            return this.stack[this.stack.length - 1]
        }
        get root() {
            return this.rootNode
        }
        add(A) {
            this.top.children.push(A)
        }
        openNode(A) {
            let Q = {
                kind: A,
                children: []
            };
            this.add(Q), this.stack.push(Q)
        }
        closeNode() {
            if (this.stack.length > 1) return this.stack.pop();
            return
        }
        closeAllNodes() {
            while (this.closeNode());
        }
        toJSON() {
            return JSON.stringify(this.rootNode, null, 4)
        }
        walk(A) {
            return this.constructor._walk(A, this.rootNode)
        }
        static _walk(A, Q) {
            if (typeof Q === "string") A.addText(Q);
            else if (Q.children) A.openNode(Q), Q.children.forEach((B) => this._walk(A, B)), A.closeNode(Q);
            return A
        }
        static _collapse(A) {
            if (typeof A === "string") return;
            if (!A.children) return;
            if (A.children.every((Q) => typeof Q === "string")) A.children = [A.children.join("")];
            else A.children.forEach((Q) => {
                a$1._collapse(Q)
            })
        }
    }
    class Lp0 extends a$1 {
        constructor(A) {
            super();
            this.options = A
        }
        addKeyword(A, Q) {
            if (A === "") return;
            this.openNode(Q), this.addText(A), this.closeNode()
        }
        addText(A) {
            if (A === "") return;
            this.add(A)
        }
        addSublanguage(A, Q) {
            let B = A.root;
            B.kind = Q, B.sublanguage = !0, this.add(B)
        }
        toHTML() {
            return new Np0(this, this.options).value()
        }
        finalize() {
            return !0
        }
    }

    function Lc9(A) {
        return new RegExp(A.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&"), "m")
    }

    function YzA(A) {
        if (!A) return null;
        if (typeof A === "string") return A;
        return A.source
    }

    function Oc9(...A) {
        return A.map((B) => YzA(B)).join("")
    }

    function Mc9(...A) {
        return "(" + A.map((B) => YzA(B)).join("|") + ")"
    }

    function Rc9(A) {
        return new RegExp(A.toString() + "|").exec("").length - 1
    }

    function _c9(A, Q) {
        let B = A && A.exec(Q);
        return B && B.index === 0
    }
    var jc9 = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function Tc9(A, Q = "|") {
        let B = 0;
        return A.map((G) => {
            B += 1;
            let Z = B,
                Y = YzA(G),
                J = "";
            while (Y.length > 0) {
                let X = jc9.exec(Y);
                if (!X) {
                    J += Y;
                    break
                }
                if (J += Y.substring(0, X.index), Y = Y.substring(X.index + X[0].length), X[0][0] === "\\" && X[1]) J += "\\" + String(Number(X[1]) + Z);
                else if (J += X[0], X[0] === "(") B++
            }
            return J
        }).map((G) => `(${G})`).join(Q)
    }
    var Pc9 = /\b\B/,
        Op0 = "[a-zA-Z]\\w*",
        o$1 = "[a-zA-Z_]\\w*",
        r$1 = "\\b\\d+(\\.\\d+)?",
        Mp0 = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
        Rp0 = "\\b(0b[01]+)",
        Sc9 = "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
        xc9 = (A = {}) => {
            let Q = /^#![ ]*\//;
            if (A.binary) A.begin = Oc9(Q, /.*\b/, A.binary, /\b.*/);
            return _c({
                className: "meta",
                begin: Q,
                end: /$/,
                relevance: 0,
                "on:begin": (B, G) => {
                    if (B.index !== 0) G.ignoreMatch()
                }
            }, A)
        },
        JzA = {
            begin: "\\\\[\\s\\S]",
            relevance: 0
        },
        yc9 = {
            className: "string",
            begin: "'",
            end: "'",
            illegal: "\\n",
            contains: [JzA]
        },
        vc9 = {
            className: "string",
            begin: '"',
            end: '"',
            illegal: "\\n",
            contains: [JzA]
        },
        _p0 = {
            begin: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
        },
        FuA = function(A, Q, B = {}) {
            let G = _c({
                className: "comment",
                begin: A,
                end: Q,
                contains: []
            }, B);
            return G.contains.push(_p0), G.contains.push({
                className: "doctag",
                begin: "(?:TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):",
                relevance: 0
            }), G
        },
        kc9 = FuA("//", "$"),
        bc9 = FuA("/\\*", "\\*/"),
        fc9 = FuA("#", "$"),
        hc9 = {
            className: "number",
            begin: r$1,
            relevance: 0
        },
        gc9 = {
            className: "number",
            begin: Mp0,
            relevance: 0
        },
        uc9 = {
            className: "number",
            begin: Rp0,
            relevance: 0
        },
        mc9 = {
            className: "number",
            begin: r$1 + "(%|em|ex|ch|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc|px|deg|grad|rad|turn|s|ms|Hz|kHz|dpi|dpcm|dppx)?",
            relevance: 0
        },
        dc9 = {
            begin: /(?=\/[^/\n]*\/)/,
            contains: [{
                className: "regexp",
                begin: /\//,
                end: /\/[gimuy]*/,
                illegal: /\n/,
                contains: [JzA, {
                    begin: /\[/,
                    end: /\]/,
                    relevance: 0,
                    contains: [JzA]
                }]
            }]
        },
        pc9 = {
            className: "title",
            begin: Op0,
            relevance: 0
        },
        cc9 = {
            className: "title",
            begin: o$1,
            relevance: 0
        },
        lc9 = {
            begin: "\\.\\s*" + o$1,
            relevance: 0
        },
        ic9 = function(A) {
            return Object.assign(A, {
                "on:begin": (Q, B) => {
                    B.data._beginMatch = Q[1]
                },
                "on:end": (Q, B) => {
                    if (B.data._beginMatch !== Q[1]) B.ignoreMatch()
                }
            })
        },
        DuA = Object.freeze({
            __proto__: null,
            MATCH_NOTHING_RE: Pc9,
            IDENT_RE: Op0,
            UNDERSCORE_IDENT_RE: o$1,
            NUMBER_RE: r$1,
            C_NUMBER_RE: Mp0,
            BINARY_NUMBER_RE: Rp0,
            RE_STARTERS_RE: Sc9,
            SHEBANG: xc9,
            BACKSLASH_ESCAPE: JzA,
            APOS_STRING_MODE: yc9,
            QUOTE_STRING_MODE: vc9,
            PHRASAL_WORDS_MODE: _p0,
            COMMENT: FuA,
            C_LINE_COMMENT_MODE: kc9,
            C_BLOCK_COMMENT_MODE: bc9,
            HASH_COMMENT_MODE: fc9,
            NUMBER_MODE: hc9,
            C_NUMBER_MODE: gc9,
            BINARY_NUMBER_MODE: uc9,
            CSS_NUMBER_MODE: mc9,
            REGEXP_MODE: dc9,
            TITLE_MODE: pc9,
            UNDERSCORE_TITLE_MODE: cc9,
            METHOD_GUARD: lc9,
            END_SAME_AS_BEGIN: ic9
        });

    function nc9(A, Q) {
        if (A.input[A.index - 1] === ".") Q.ignoreMatch()
    }

    function ac9(A, Q) {
        if (!Q) return;
        if (!A.beginKeywords) return;
        if (A.begin = "\\b(" + A.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", A.__beforeBegin = nc9, A.keywords = A.keywords || A.beginKeywords, delete A.beginKeywords, A.relevance === void 0) A.relevance = 0
    }

    function oc9(A, Q) {
        if (!Array.isArray(A.illegal)) return;
        A.illegal = Mc9(...A.illegal)
    }

    function rc9(A, Q) {
        if (!A.match) return;
        if (A.begin || A.end) throw Error("begin & end are not supported with match");
        A.begin = A.match, delete A.match
    }

    function sc9(A, Q) {
        if (A.relevance === void 0) A.relevance = 1
    }
    var tc9 = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"],
        ec9 = "keyword";

    function jp0(A, Q, B = ec9) {
        let G = {};
        if (typeof A === "string") Z(B, A.split(" "));
        else if (Array.isArray(A)) Z(B, A);
        else Object.keys(A).forEach(function(Y) {
            Object.assign(G, jp0(A[Y], Q, Y))
        });
        return G;

        function Z(Y, J) {
            if (Q) J = J.map((X) => X.toLowerCase());
            J.forEach(function(X) {
                let I = X.split("|");
                G[I[0]] = [Y, Al9(I[0], I[1])]
            })
        }
    }

    function Al9(A, Q) {
        if (Q) return Number(Q);
        return Ql9(A) ? 0 : 1
    }

    function Ql9(A) {
        return tc9.includes(A.toLowerCase())
    }

    function Bl9(A, {
        plugins: Q
    }) {
        function B(X, I) {
            return new RegExp(YzA(X), "m" + (A.case_insensitive ? "i" : "") + (I ? "g" : ""))
        }
        class G {
            constructor() {
                this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
            }
            addRule(X, I) {
                I.position = this.position++, this.matchIndexes[this.matchAt] = I, this.regexes.push([I, X]), this.matchAt += Rc9(X) + 1
            }
            compile() {
                if (this.regexes.length === 0) this.exec = () => null;
                let X = this.regexes.map((I) => I[1]);
                this.matcherRe = B(Tc9(X), !0), this.lastIndex = 0
            }
            exec(X) {
                this.matcherRe.lastIndex = this.lastIndex;
                let I = this.matcherRe.exec(X);
                if (!I) return null;
                let W = I.findIndex((V, H) => H > 0 && V !== void 0),
                    K = this.matchIndexes[W];
                return I.splice(0, W), Object.assign(I, K)
            }
        }
        class Z {
            constructor() {
                this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
            }
            getMatcher(X) {
                if (this.multiRegexes[X]) return this.multiRegexes[X];
                let I = new G;
                return this.rules.slice(X).forEach(([W, K]) => I.addRule(W, K)), I.compile(), this.multiRegexes[X] = I, I
            }
            resumingScanAtSamePosition() {
                return this.regexIndex !== 0
            }
            considerAll() {
                this.regexIndex = 0
            }
            addRule(X, I) {
                if (this.rules.push([X, I]), I.type === "begin") this.count++
            }
            exec(X) {
                let I = this.getMatcher(this.regexIndex);
                I.lastIndex = this.lastIndex;
                let W = I.exec(X);
                if (this.resumingScanAtSamePosition())
                    if (W && W.index === this.lastIndex);
                    else {
                        let K = this.getMatcher(0);
                        K.lastIndex = this.lastIndex + 1, W = K.exec(X)
                    } if (W) {
                    if (this.regexIndex += W.position + 1, this.regexIndex === this.count) this.considerAll()
                }
                return W
            }
        }

        function Y(X) {
            let I = new Z;
            if (X.contains.forEach((W) => I.addRule(W.begin, {
                    rule: W,
                    type: "begin"
                })), X.terminatorEnd) I.addRule(X.terminatorEnd, {
                type: "end"
            });
            if (X.illegal) I.addRule(X.illegal, {
                type: "illegal"
            });
            return I
        }

        function J(X, I) {
            let W = X;
            if (X.isCompiled) return W;
            [rc9].forEach((V) => V(X, I)), A.compilerExtensions.forEach((V) => V(X, I)), X.__beforeBegin = null, [ac9, oc9, sc9].forEach((V) => V(X, I)), X.isCompiled = !0;
            let K = null;
            if (typeof X.keywords === "object") K = X.keywords.$pattern, delete X.keywords.$pattern;
            if (X.keywords) X.keywords = jp0(X.keywords, A.case_insensitive);
            if (X.lexemes && K) throw Error("ERR: Prefer `keywords.$pattern` to `mode.lexemes`, BOTH are not allowed. (see mode reference) ");
            if (K = K || X.lexemes || /\w+/, W.keywordPatternRe = B(K, !0), I) {
                if (!X.begin) X.begin = /\B|\b/;
                if (W.beginRe = B(X.begin), X.endSameAsBegin) X.end = X.begin;
                if (!X.end && !X.endsWithParent) X.end = /\B|\b/;
                if (X.end) W.endRe = B(X.end);
                if (W.terminatorEnd = YzA(X.end) || "", X.endsWithParent && I.terminatorEnd) W.terminatorEnd += (X.end ? "|" : "") + I.terminatorEnd
            }
            if (X.illegal) W.illegalRe = B(X.illegal);
            if (!X.contains) X.contains = [];
            if (X.contains = [].concat(...X.contains.map(function(V) {
                    return Gl9(V === "self" ? X : V)
                })), X.contains.forEach(function(V) {
                    J(V, W)
                }), X.starts) J(X.starts, I);
            return W.matcher = Y(W), W
        }
        if (!A.compilerExtensions) A.compilerExtensions = [];
        if (A.contains && A.contains.includes("self")) throw Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
        return A.classNameAliases = _c(A.classNameAliases || {}), J(A)
    }

    function Tp0(A) {
        if (!A) return !1;
        return A.endsWithParent || Tp0(A.starts)
    }

    function Gl9(A) {
        if (A.variants && !A.cachedVariants) A.cachedVariants = A.variants.map(function(Q) {
            return _c(A, {
                variants: null
            }, Q)
        });
        if (A.cachedVariants) return A.cachedVariants;
        if (Tp0(A)) return _c(A, {
            starts: A.starts ? _c(A.starts) : null
        });
        if (Object.isFrozen(A)) return _c(A);
        return A
    }
    var Zl9 = "10.7.3";

    function Yl9(A) {
        return Boolean(A || A === "")
    }

    function Jl9(A) {
        let Q = {
            props: ["language", "code", "autodetect"],
            data: function() {
                return {
                    detectedLanguage: "",
                    unknownLanguage: !1
                }
            },
            computed: {
                className() {
                    if (this.unknownLanguage) return "";
                    return "hljs " + this.detectedLanguage
                },
                highlighted() {
                    if (!this.autoDetect && !A.getLanguage(this.language)) return console.warn(`The language "${this.language}" you specified could not be found.`), this.unknownLanguage = !0, j3A(this.code);
                    let G = {};
                    if (this.autoDetect) G = A.highlightAuto(this.code), this.detectedLanguage = G.language;
                    else G = A.highlight(this.language, this.code, this.ignoreIllegals), this.detectedLanguage = this.language;
                    return G.value
                },
                autoDetect() {
                    return !this.language || Yl9(this.autodetect)
                },
                ignoreIllegals() {
                    return !0
                }
            },
            render(G) {
                return G("pre", {}, [G("code", {
                    class: this.className,
                    domProps: {
                        innerHTML: this.highlighted
                    }
                })])
            }
        };
        return {
            Component: Q,
            VuePlugin: {
                install(G) {
                    G.component("highlightjs", Q)
                }
            }
        }
    }
    var Xl9 = {
        "after:highlightElement": ({
            el: A,
            result: Q,
            text: B
        }) => {
            let G = zp0(A);
            if (!G.length) return;
            let Z = document.createElement("div");
            Z.innerHTML = Q.value, Q.value = Il9(G, zp0(Z), B)
        }
    };

    function i$1(A) {
        return A.nodeName.toLowerCase()
    }

    function zp0(A) {
        let Q = [];
        return function B(G, Z) {
            for (let Y = G.firstChild; Y; Y = Y.nextSibling)
                if (Y.nodeType === 3) Z += Y.nodeValue.length;
                else if (Y.nodeType === 1) {
                if (Q.push({
                        event: "start",
                        offset: Z,
                        node: Y
                    }), Z = B(Y, Z), !i$1(Y).match(/br|hr|img|input/)) Q.push({
                    event: "stop",
                    offset: Z,
                    node: Y
                })
            }
            return Z
        }(A, 0), Q
    }

    function Il9(A, Q, B) {
        let G = 0,
            Z = "",
            Y = [];

        function J() {
            if (!A.length || !Q.length) return A.length ? A : Q;
            if (A[0].offset !== Q[0].offset) return A[0].offset < Q[0].offset ? A : Q;
            return Q[0].event === "start" ? A : Q
        }

        function X(K) {
            function V(H) {
                return " " + H.nodeName + '="' + j3A(H.value) + '"'
            }
            Z += "<" + i$1(K) + [].map.call(K.attributes, V).join("") + ">"
        }

        function I(K) {
            Z += "</" + i$1(K) + ">"
        }

        function W(K) {
            (K.event === "start" ? X : I)(K.node)
        }
        while (A.length || Q.length) {
            let K = J();
            if (Z += j3A(B.substring(G, K[0].offset)), G = K[0].offset, K === A) {
                Y.reverse().forEach(I);
                do W(K.splice(0, 1)[0]), K = J(); while (K === A && K.length && K[0].offset === G);
                Y.reverse().forEach(X)
            } else {
                if (K[0].event === "start") Y.push(K[0].node);
                else Y.pop();
                W(K.splice(0, 1)[0])
            }
        }
        return Z + j3A(B.substr(G))
    }
    var Cp0 = {},
        p$1 = (A) => {
            console.error(A)
        },
        $p0 = (A, ...Q) => {
            console.log(`WARN: ${A}`, ...Q)
        },
        TO = (A, Q) => {
            if (Cp0[`${A}/${Q}`]) return;
            console.log(`Deprecated as of ${A}. ${Q}`), Cp0[`${A}/${Q}`] = !0
        },
        c$1 = j3A,
        Up0 = _c,
        wp0 = Symbol("nomatch"),
        Wl9 = function(A) {
            let Q = Object.create(null),
                B = Object.create(null),
                G = [],
                Z = !0,
                Y = /(^(<[^>]+>|\t|)+|\n)/gm,
                J = "Could not find the language '{}', did you forget to load/include a language module?",
                X = {
                    disableAutodetect: !0,
                    name: "Plain text",
                    contains: []
                },
                I = {
                    noHighlightRe: /^(no-?highlight)$/i,
                    languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
                    classPrefix: "hljs-",
                    tabReplace: null,
                    useBR: !1,
                    languages: null,
                    __emitter: Lp0
                };

            function W(YA) {
                return I.noHighlightRe.test(YA)
            }

            function K(YA) {
                let RA = YA.className + " ";
                RA += YA.parentNode ? YA.parentNode.className : "";
                let EA = I.languageDetectRe.exec(RA);
                if (EA) {
                    let xA = d(EA[1]);
                    if (!xA) $p0(J.replace("{}", EA[1])), $p0("Falling back to no-highlight mode for this block.", YA);
                    return xA ? EA[1] : "no-highlight"
                }
                return RA.split(/\s+/).find((xA) => W(xA) || d(xA))
            }

            function V(YA, RA, EA, xA) {
                let DA = "",
                    mA = "";
                if (typeof RA === "object") DA = YA, EA = RA.ignoreIllegals, mA = RA.language, xA = void 0;
                else TO("10.7.0", "highlight(lang, code, ...args) has been deprecated."), TO("10.7.0", `Please use highlight(code, options) instead.
https://github.com/highlightjs/highlight.js/issues/2277`), mA = YA, DA = RA;
                let AA = {
                    code: DA,
                    language: mA
                };
                zA("before:highlight", AA);
                let WA = AA.result ? AA.result : H(AA.language, AA.code, EA, xA);
                return WA.code = AA.code, zA("after:highlight", WA), WA
            }

            function H(YA, RA, EA, xA) {
                function DA($1, a1) {
                    let z0 = MA.case_insensitive ? a1[0].toLowerCase() : a1[0];
                    return Object.prototype.hasOwnProperty.call($1.keywords, z0) && $1.keywords[z0]
                }

                function mA() {
                    if (!_1.keywords) {
                        AQ.addText(l0);
                        return
                    }
                    let $1 = 0;
                    _1.keywordPatternRe.lastIndex = 0;
                    let a1 = _1.keywordPatternRe.exec(l0),
                        z0 = "";
                    while (a1) {
                        z0 += l0.substring($1, a1.index);
                        let m0 = DA(_1, a1);
                        if (m0) {
                            let [j0, FA] = m0;
                            if (AQ.addText(z0), z0 = "", XQ += FA, j0.startsWith("_")) z0 += a1[0];
                            else {
                                let OA = MA.classNameAliases[j0] || j0;
                                AQ.addKeyword(a1[0], OA)
                            }
                        } else z0 += a1[0];
                        $1 = _1.keywordPatternRe.lastIndex, a1 = _1.keywordPatternRe.exec(l0)
                    }
                    z0 += l0.substr($1), AQ.addText(z0)
                }

                function AA() {
                    if (l0 === "") return;
                    let $1 = null;
                    if (typeof _1.subLanguage === "string") {
                        if (!Q[_1.subLanguage]) {
                            AQ.addText(l0);
                            return
                        }
                        $1 = H(_1.subLanguage, l0, !0, H0[_1.subLanguage]), H0[_1.subLanguage] = $1.top
                    } else $1 = F(l0, _1.subLanguage.length ? _1.subLanguage : null);
                    if (_1.relevance > 0) XQ += $1.relevance;
                    AQ.addSublanguage($1.emitter, $1.language)
                }

                function WA() {
                    if (_1.subLanguage != null) AA();
                    else mA();
                    l0 = ""
                }

                function qA($1) {
                    if ($1.className) AQ.openNode(MA.classNameAliases[$1.className] || $1.className);
                    return _1 = Object.create($1, {
                        parent: {
                            value: _1
                        }
                    }), _1
                }

                function $A($1, a1, z0) {
                    let m0 = _c9($1.endRe, z0);
                    if (m0) {
                        if ($1["on:end"]) {
                            let j0 = new l$1($1);
                            if ($1["on:end"](a1, j0), j0.isMatchIgnored) m0 = !1
                        }
                        if (m0) {
                            while ($1.endsParent && $1.parent) $1 = $1.parent;
                            return $1
                        }
                    }
                    if ($1.endsWithParent) return $A($1.parent, a1, z0)
                }

                function KA($1) {
                    if (_1.matcher.regexIndex === 0) return l0 += $1[0], 1;
                    else return F1 = !0, 0
                }

                function CA($1) {
                    let a1 = $1[0],
                        z0 = $1.rule,
                        m0 = new l$1(z0),
                        j0 = [z0.__beforeBegin, z0["on:begin"]];
                    for (let FA of j0) {
                        if (!FA) continue;
                        if (FA($1, m0), m0.isMatchIgnored) return KA(a1)
                    }
                    if (z0 && z0.endSameAsBegin) z0.endRe = Lc9(a1);
                    if (z0.skip) l0 += a1;
                    else {
                        if (z0.excludeBegin) l0 += a1;
                        if (WA(), !z0.returnBegin && !z0.excludeBegin) l0 = a1
                    }
                    return qA(z0), z0.returnBegin ? 0 : a1.length
                }

                function kA($1) {
                    let a1 = $1[0],
                        z0 = RA.substr($1.index),
                        m0 = $A(_1, $1, z0);
                    if (!m0) return wp0;
                    let j0 = _1;
                    if (j0.skip) l0 += a1;
                    else {
                        if (!(j0.returnEnd || j0.excludeEnd)) l0 += a1;
                        if (WA(), j0.excludeEnd) l0 = a1
                    }
                    do {
                        if (_1.className) AQ.closeNode();
                        if (!_1.skip && !_1.subLanguage) XQ += _1.relevance;
                        _1 = _1.parent
                    } while (_1 !== m0.parent);
                    if (m0.starts) {
                        if (m0.endSameAsBegin) m0.starts.endRe = m0.endRe;
                        qA(m0.starts)
                    }
                    return j0.returnEnd ? 0 : a1.length
                }

                function fA() {
                    let $1 = [];
                    for (let a1 = _1; a1 !== MA; a1 = a1.parent)
                        if (a1.className) $1.unshift(a1.className);
                    $1.forEach((a1) => AQ.openNode(a1))
                }
                let Q1 = {};

                function W1($1, a1) {
                    let z0 = a1 && a1[0];
                    if (l0 += $1, z0 == null) return WA(), 0;
                    if (Q1.type === "begin" && a1.type === "end" && Q1.index === a1.index && z0 === "") {
                        if (l0 += RA.slice(a1.index, a1.index + 1), !Z) {
                            let m0 = Error("0 width match regex");
                            throw m0.languageName = YA, m0.badRule = Q1.rule, m0
                        }
                        return 1
                    }
                    if (Q1 = a1, a1.type === "begin") return CA(a1);
                    else if (a1.type === "illegal" && !EA) {
                        let m0 = Error('Illegal lexeme "' + z0 + '" for mode "' + (_1.className || "<unnamed>") + '"');
                        throw m0.mode = _1, m0
                    } else if (a1.type === "end") {
                        let m0 = kA(a1);
                        if (m0 !== wp0) return m0
                    }
                    if (a1.type === "illegal" && z0 === "") return 1;
                    if (MQ > 1e5 && MQ > a1.index * 3) throw Error("potential infinite loop, way more iterations than matches");
                    return l0 += z0, z0.length
                }
                let MA = d(YA);
                if (!MA) throw p$1(J.replace("{}", YA)), Error('Unknown language: "' + YA + '"');
                let tA = Bl9(MA, {
                        plugins: G
                    }),
                    m1 = "",
                    _1 = xA || tA,
                    H0 = {},
                    AQ = new I.__emitter(I);
                fA();
                let l0 = "",
                    XQ = 0,
                    k1 = 0,
                    MQ = 0,
                    F1 = !1;
                try {
                    _1.matcher.considerAll();
                    for (;;) {
                        if (MQ++, F1) F1 = !1;
                        else _1.matcher.considerAll();
                        _1.matcher.lastIndex = k1;
                        let $1 = _1.matcher.exec(RA);
                        if (!$1) break;
                        let a1 = RA.substring(k1, $1.index),
                            z0 = W1(a1, $1);
                        k1 = $1.index + z0
                    }
                    return W1(RA.substr(k1)), AQ.closeAllNodes(), AQ.finalize(), m1 = AQ.toHTML(), {
                        relevance: Math.floor(XQ),
                        value: m1,
                        language: YA,
                        illegal: !1,
                        emitter: AQ,
                        top: _1
                    }
                } catch ($1) {
                    if ($1.message && $1.message.includes("Illegal")) return {
                        illegal: !0,
                        illegalBy: {
                            msg: $1.message,
                            context: RA.slice(k1 - 100, k1 + 100),
                            mode: $1.mode
                        },
                        sofar: m1,
                        relevance: 0,
                        value: c$1(RA),
                        emitter: AQ
                    };
                    else if (Z) return {
                        illegal: !1,
                        relevance: 0,
                        value: c$1(RA),
                        emitter: AQ,
                        language: YA,
                        top: _1,
                        errorRaised: $1
                    };
                    else throw $1
                }
            }

            function D(YA) {
                let RA = {
                    relevance: 0,
                    emitter: new I.__emitter(I),
                    value: c$1(YA),
                    illegal: !1,
                    top: X
                };
                return RA.emitter.addText(YA), RA
            }

            function F(YA, RA) {
                RA = RA || I.languages || Object.keys(Q);
                let EA = D(YA),
                    xA = RA.filter(d).filter(QA).map((qA) => H(qA, YA, !1));
                xA.unshift(EA);
                let DA = xA.sort((qA, $A) => {
                        if (qA.relevance !== $A.relevance) return $A.relevance - qA.relevance;
                        if (qA.language && $A.language) {
                            if (d(qA.language).supersetOf === $A.language) return 1;
                            else if (d($A.language).supersetOf === qA.language) return -1
                        }
                        return 0
                    }),
                    [mA, AA] = DA,
                    WA = mA;
                return WA.second_best = AA, WA
            }

            function E(YA) {
                if (!(I.tabReplace || I.useBR)) return YA;
                return YA.replace(Y, (RA) => {
                    if (RA === `
`) return I.useBR ? "<br>" : RA;
                    else if (I.tabReplace) return RA.replace(/\t/g, I.tabReplace);
                    return RA
                })
            }

            function z(YA, RA, EA) {
                let xA = RA ? B[RA] : EA;
                if (YA.classList.add("hljs"), xA) YA.classList.add(xA)
            }
            let $ = {
                    "before:highlightElement": ({
                        el: YA
                    }) => {
                        if (I.useBR) YA.innerHTML = YA.innerHTML.replace(/\n/g, "").replace(/<br[ /]*>/g, `
`)
                    },
                    "after:highlightElement": ({
                        result: YA
                    }) => {
                        if (I.useBR) YA.value = YA.value.replace(/\n/g, "<br>")
                    }
                },
                L = /^(<[^>]+>|\t)+/gm,
                N = {
                    "after:highlightElement": ({
                        result: YA
                    }) => {
                        if (I.tabReplace) YA.value = YA.value.replace(L, (RA) => RA.replace(/\t/g, I.tabReplace))
                    }
                };

            function M(YA) {
                let RA = null,
                    EA = K(YA);
                if (W(EA)) return;
                zA("before:highlightElement", {
                    el: YA,
                    language: EA
                }), RA = YA;
                let xA = RA.textContent,
                    DA = EA ? V(xA, {
                        language: EA,
                        ignoreIllegals: !0
                    }) : F(xA);
                if (zA("after:highlightElement", {
                        el: YA,
                        result: DA,
                        text: xA
                    }), YA.innerHTML = DA.value, z(YA, EA, DA.language), YA.result = {
                        language: DA.language,
                        re: DA.relevance,
                        relavance: DA.relevance
                    }, DA.second_best) YA.second_best = {
                    language: DA.second_best.language,
                    re: DA.second_best.relevance,
                    relavance: DA.second_best.relevance
                }
            }

            function R(YA) {
                if (YA.useBR) TO("10.3.0", "'useBR' will be removed entirely in v11.0"), TO("10.3.0", "Please see https://github.com/highlightjs/highlight.js/issues/2559");
                I = Up0(I, YA)
            }
            let j = () => {
                if (j.called) return;
                j.called = !0, TO("10.6.0", "initHighlighting() is deprecated.  Use highlightAll() instead."), document.querySelectorAll("pre code").forEach(M)
            };

            function P() {
                TO("10.6.0", "initHighlightingOnLoad() is deprecated.  Use highlightAll() instead."), b = !0
            }
            let b = !1;

            function S() {
                if (document.readyState === "loading") {
                    b = !0;
                    return
                }
                document.querySelectorAll("pre code").forEach(M)
            }

            function u() {
                if (b) S()
            }
            if (typeof window < "u" && window.addEventListener) window.addEventListener("DOMContentLoaded", u, !1);

            function g(YA, RA) {
                let EA = null;
                try {
                    EA = RA(A)
                } catch (xA) {
                    if (p$1("Language definition for '{}' could not be registered.".replace("{}", YA)), !Z) throw xA;
                    else p$1(xA);
                    EA = X
                }
                if (!EA.name) EA.name = YA;
                if (Q[YA] = EA, EA.rawDefinition = RA.bind(null, A), EA.aliases) e(EA.aliases, {
                    languageName: YA
                })
            }

            function s(YA) {
                delete Q[YA];
                for (let RA of Object.keys(B))
                    if (B[RA] === YA) delete B[RA]
            }

            function c() {
                return Object.keys(Q)
            }

            function v(YA) {
                TO("10.4.0", "requireLanguage will be removed entirely in v11."), TO("10.4.0", "Please see https://github.com/highlightjs/highlight.js/pull/2844");
                let RA = d(YA);
                if (RA) return RA;
                throw Error("The '{}' language is required, but not loaded.".replace("{}", YA))
            }

            function d(YA) {
                return YA = (YA || "").toLowerCase(), Q[YA] || Q[B[YA]]
            }

            function e(YA, {
                languageName: RA
            }) {
                if (typeof YA === "string") YA = [YA];
                YA.forEach((EA) => {
                    B[EA.toLowerCase()] = RA
                })
            }

            function QA(YA) {
                let RA = d(YA);
                return RA && !RA.disableAutodetect
            }

            function TA(YA) {
                if (YA["before:highlightBlock"] && !YA["before:highlightElement"]) YA["before:highlightElement"] = (RA) => {
                    YA["before:highlightBlock"](Object.assign({
                        block: RA.el
                    }, RA))
                };
                if (YA["after:highlightBlock"] && !YA["after:highlightElement"]) YA["after:highlightElement"] = (RA) => {
                    YA["after:highlightBlock"](Object.assign({
                        block: RA.el
                    }, RA))
                }
            }

            function wA(YA) {
                TA(YA), G.push(YA)
            }

            function zA(YA, RA) {
                let EA = YA;
                G.forEach(function(xA) {
                    if (xA[EA]) xA[EA](RA)
                })
            }

            function SA(YA) {
                return TO("10.2.0", "fixMarkup will be removed entirely in v11.0"), TO("10.2.0", "Please see https://github.com/highlightjs/highlight.js/issues/2534"), E(YA)
            }

            function _A(YA) {
                return TO("10.7.0", "highlightBlock will be removed entirely in v12.0"), TO("10.7.0", "Please use highlightElement now."), M(YA)
            }
            Object.assign(A, {
                highlight: V,
                highlightAuto: F,
                highlightAll: S,
                fixMarkup: SA,
                highlightElement: M,
                highlightBlock: _A,
                configure: R,
                initHighlighting: j,
                initHighlightingOnLoad: P,
                registerLanguage: g,
                unregisterLanguage: s,
                listLanguages: c,
                getLanguage: d,
                registerAliases: e,
                requireLanguage: v,
                autoDetection: QA,
                inherit: Up0,
                addPlugin: wA,
                vuePlugin: Jl9(A).VuePlugin
            }), A.debugMode = function() {
                Z = !1
            }, A.safeMode = function() {
                Z = !0
            }, A.versionString = Zl9;
            for (let YA in DuA)
                if (typeof DuA[YA] === "object") qp0(DuA[YA]);
            return Object.assign(A, DuA), A.addPlugin($), A.addPlugin(Xl9), A.addPlugin(N), A
        },
        Kl9 = Wl9({});
    Pp0.exports = Kl9
});
