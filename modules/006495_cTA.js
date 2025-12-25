var cTA = U((m6Z, f31) => {
    function gQ2(A) {
        return Array.isArray(A) ? A : [A]
    }
    var F15 = void 0,
        D70 = "",
        fQ2 = " ",
        H70 = "\\",
        E15 = /^\s+$/,
        z15 = /(?:[^\\]|^)\\$/,
        C15 = /^\\!/,
        $15 = /^\\#/,
        U15 = /\r?\n/g,
        w15 = /^\.{0,2}\/|^\.{1,2}$/,
        q15 = /\/$/,
        xWA = "/",
        uQ2 = "node-ignore";
    if (typeof Symbol < "u") uQ2 = Symbol.for("node-ignore");
    var mQ2 = uQ2,
        yWA = (A, Q, B) => {
            return Object.defineProperty(A, Q, {
                value: B
            }), B
        },
        N15 = /([0-z])-([0-z])/g,
        dQ2 = () => !1,
        L15 = (A) => A.replace(N15, (Q, B, G) => B.charCodeAt(0) <= G.charCodeAt(0) ? Q : D70),
        O15 = (A) => {
            let {
                length: Q
            } = A;
            return A.slice(0, Q - Q % 2)
        },
        M15 = [
            [/^\uFEFF/, () => D70],
            [/((?:\\\\)*?)(\\?\s+)$/, (A, Q, B) => Q + (B.indexOf("\\") === 0 ? fQ2 : D70)],
            [/(\\+?)\s/g, (A, Q) => {
                let {
                    length: B
                } = Q;
                return Q.slice(0, B - B % 2) + fQ2
            }],
            [/[\\$.|*+(){^]/g, (A) => `\\${A}`],
            [/(?!\\)\?/g, () => "[^/]"],
            [/^\//, () => "^"],
            [/\//g, () => "\\/"],
            [/^\^*\\\*\\\*\\\//, () => "^(?:.*\\/)?"],
            [/^(?=[^^])/, function() {
                return !/\/(?!$)/.test(this) ? "(?:^|\\/)" : "^"
            }],
            [/\\\/\\\*\\\*(?=\\\/|$)/g, (A, Q, B) => Q + 6 < B.length ? "(?:\\/[^\\/]+)*" : "\\/.+"],
            [/(^|[^\\]+)(\\\*)+(?=.+)/g, (A, Q, B) => {
                let G = B.replace(/\\\*/g, "[^\\/]*");
                return Q + G
            }],
            [/\\\\\\(?=[$.|*+(){^])/g, () => H70],
            [/\\\\/g, () => H70],
            [/(\\)?\[([^\]/]*?)(\\*)($|\])/g, (A, Q, B, G, Z) => Q === H70 ? `\\[${B}${O15(G)}${Z}` : Z === "]" ? G.length % 2 === 0 ? `[${L15(B)}${G}]` : "[]" : "[]"],
            [/(?:[^*])$/, (A) => /\/$/.test(A) ? `${A}$` : `${A}(?=$|\\/$)`]
        ],
        R15 = /(^|\\\/)?\\\*$/,
        pTA = "regex",
        k31 = "checkRegex",
        hQ2 = "_",
        _15 = {
            [pTA](A, Q) {
                return `${Q?`${Q}[^/]+`:"[^/]*"}(?=$|\\/$)`
            },
            [k31](A, Q) {
                return `${Q?`${Q}[^/]*`:"[^/]*"}(?=$|\\/$)`
            }
        },
        j15 = (A) => M15.reduce((Q, [B, G]) => Q.replace(B, G.bind(A)), A),
        b31 = (A) => typeof A === "string",
        T15 = (A) => A && b31(A) && !E15.test(A) && !z15.test(A) && A.indexOf("#") !== 0,
        P15 = (A) => A.split(U15).filter(Boolean);
    class pQ2 {
        constructor(A, Q, B, G, Z, Y) {
            this.pattern = A, this.mark = Q, this.negative = Z, yWA(this, "body", B), yWA(this, "ignoreCase", G), yWA(this, "regexPrefix", Y)
        }
        get regex() {
            let A = hQ2 + pTA;
            if (this[A]) return this[A];
            return this._make(pTA, A)
        }
        get checkRegex() {
            let A = hQ2 + k31;
            if (this[A]) return this[A];
            return this._make(k31, A)
        }
        _make(A, Q) {
            let B = this.regexPrefix.replace(R15, _15[A]),
                G = this.ignoreCase ? new RegExp(B, "i") : new RegExp(B);
            return yWA(this, Q, G)
        }
    }
    var S15 = ({
        pattern: A,
        mark: Q
    }, B) => {
        let G = !1,
            Z = A;
        if (Z.indexOf("!") === 0) G = !0, Z = Z.substr(1);
        Z = Z.replace(C15, "!").replace($15, "#");
        let Y = j15(Z);
        return new pQ2(A, Q, Z, B, G, Y)
    };
    class cQ2 {
        constructor(A) {
            this._ignoreCase = A, this._rules = []
        }
        _add(A) {
            if (A && A[mQ2]) {
                this._rules = this._rules.concat(A._rules._rules), this._added = !0;
                return
            }
            if (b31(A)) A = {
                pattern: A
            };
            if (T15(A.pattern)) {
                let Q = S15(A, this._ignoreCase);
                this._added = !0, this._rules.push(Q)
            }
        }
        add(A) {
            return this._added = !1, gQ2(b31(A) ? P15(A) : A).forEach(this._add, this), this._added
        }
        test(A, Q, B) {
            let G = !1,
                Z = !1,
                Y;
            this._rules.forEach((X) => {
                let {
                    negative: I
                } = X;
                if (Z === I && G !== Z || I && !G && !Z && !Q) return;
                if (!X[B].test(A)) return;
                G = !I, Z = I, Y = I ? F15 : X
            });
            let J = {
                ignored: G,
                unignored: Z
            };
            if (Y) J.rule = Y;
            return J
        }
    }
    var x15 = (A, Q) => {
            throw new Q(A)
        },
        Dm = (A, Q, B) => {
            if (!b31(A)) return B(`path must be a string, but got \`${Q}\``, TypeError);
            if (!A) return B("path must not be empty", TypeError);
            if (Dm.isNotRelative(A)) return B(`path should be a \`path.relative()\`d string, but got "${Q}"`, RangeError);
            return !0
        },
        lQ2 = (A) => w15.test(A);
    Dm.isNotRelative = lQ2;
    Dm.convert = (A) => A;
    class iQ2 {
        constructor({
            ignorecase: A = !0,
            ignoreCase: Q = A,
            allowRelativePaths: B = !1
        } = {}) {
            yWA(this, mQ2, !0), this._rules = new cQ2(Q), this._strictPathCheck = !B, this._initCache()
        }
        _initCache() {
            this._ignoreCache = Object.create(null), this._testCache = Object.create(null)
        }
        add(A) {
            if (this._rules.add(A)) this._initCache();
            return this
        }
        addPattern(A) {
            return this.add(A)
        }
        _test(A, Q, B, G) {
            let Z = A && Dm.convert(A);
            return Dm(Z, A, this._strictPathCheck ? x15 : dQ2), this._t(Z, Q, B, G)
        }
        checkIgnore(A) {
            if (!q15.test(A)) return this.test(A);
            let Q = A.split(xWA).filter(Boolean);
            if (Q.pop(), Q.length) {
                let B = this._t(Q.join(xWA) + xWA, this._testCache, !0, Q);
                if (B.ignored) return B
            }
            return this._rules.test(A, !1, k31)
        }
        _t(A, Q, B, G) {
            if (A in Q) return Q[A];
            if (!G) G = A.split(xWA).filter(Boolean);
            if (G.pop(), !G.length) return Q[A] = this._rules.test(A, B, pTA);
            let Z = this._t(G.join(xWA) + xWA, Q, B, G);
            return Q[A] = Z.ignored ? Z : this._rules.test(A, B, pTA)
        }
        ignores(A) {
            return this._test(A, this._ignoreCache, !1).ignored
        }
        createFilter() {
            return (A) => !this.ignores(A)
        }
        filter(A) {
            return gQ2(A).filter(this.createFilter())
        }
        test(A) {
            return this._test(A, this._testCache, !0)
        }
    }
    var F70 = (A) => new iQ2(A),
        y15 = (A) => Dm(A && Dm.convert(A), A, dQ2),
        nQ2 = () => {
            let A = (B) => /^\\\\\?\\/.test(B) || /["<>|\u0000-\u001F]+/u.test(B) ? B : B.replace(/\\/g, "/");
            Dm.convert = A;
            let Q = /^[a-z]:\//i;
            Dm.isNotRelative = (B) => Q.test(B) || lQ2(B)
        };
    if (typeof process < "u" && process.platform === "win32") nQ2();
    f31.exports = F70;
    F70.default = F70;
    f31.exports.isPathValid = y15;
    yWA(f31.exports, Symbol.for("setupWindows"), nQ2)
});
