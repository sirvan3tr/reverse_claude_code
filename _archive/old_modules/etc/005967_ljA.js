var ljA = U((goB) => {
    Object.defineProperty(goB, "__esModule", {
        value: !0
    });
    goB.regexpCode = goB.getEsmExportName = goB.getProperty = goB.safeStringify = goB.stringify = goB.strConcat = goB.addCodeArg = goB.str = goB._ = goB.nil = goB._Code = goB.Name = goB.IDENTIFIER = goB._CodeOrName = void 0;
    class M61 {}
    goB._CodeOrName = M61;
    goB.IDENTIFIER = /^[a-z$_][a-z$_0-9]*$/i;
    class hIA extends M61 {
        constructor(A) {
            super();
            if (!goB.IDENTIFIER.test(A)) throw Error("CodeGen: name must be a valid identifier");
            this.str = A
        }
        toString() {
            return this.str
        }
        emptyStr() {
            return !1
        }
        get names() {
            return {
                [this.str]: 1
            }
        }
    }
    goB.Name = hIA;
    class AP extends M61 {
        constructor(A) {
            super();
            this._items = typeof A === "string" ? [A] : A
        }
        toString() {
            return this.str
        }
        emptyStr() {
            if (this._items.length > 1) return !1;
            let A = this._items[0];
            return A === "" || A === '""'
        }
        get str() {
            var A;
            return (A = this._str) !== null && A !== void 0 ? A : this._str = this._items.reduce((Q, B) => `${Q}${B}`, "")
        }
        get names() {
            var A;
            return (A = this._names) !== null && A !== void 0 ? A : this._names = this._items.reduce((Q, B) => {
                if (B instanceof hIA) Q[B.str] = (Q[B.str] || 0) + 1;
                return Q
            }, {})
        }
    }
    goB._Code = AP;
    goB.nil = new AP("");

    function foB(A, ...Q) {
        let B = [A[0]],
            G = 0;
        while (G < Q.length) P80(B, Q[G]), B.push(A[++G]);
        return new AP(B)
    }
    goB._ = foB;
    var T80 = new AP("+");

    function hoB(A, ...Q) {
        let B = [cjA(A[0])],
            G = 0;
        while (G < Q.length) B.push(T80), P80(B, Q[G]), B.push(T80, cjA(A[++G]));
        return rd3(B), new AP(B)
    }
    goB.str = hoB;

    function P80(A, Q) {
        if (Q instanceof AP) A.push(...Q._items);
        else if (Q instanceof hIA) A.push(Q);
        else A.push(ed3(Q))
    }
    goB.addCodeArg = P80;

    function rd3(A) {
        let Q = 1;
        while (Q < A.length - 1) {
            if (A[Q] === T80) {
                let B = sd3(A[Q - 1], A[Q + 1]);
                if (B !== void 0) {
                    A.splice(Q - 1, 3, B);
                    continue
                }
                A[Q++] = "+"
            }
            Q++
        }
    }

    function sd3(A, Q) {
        if (Q === '""') return A;
        if (A === '""') return Q;
        if (typeof A == "string") {
            if (Q instanceof hIA || A[A.length - 1] !== '"') return;
            if (typeof Q != "string") return `${A.slice(0,-1)}${Q}"`;
            if (Q[0] === '"') return A.slice(0, -1) + Q.slice(1);
            return
        }
        if (typeof Q == "string" && Q[0] === '"' && !(A instanceof hIA)) return `"${A}${Q.slice(1)}`;
        return
    }

    function td3(A, Q) {
        return Q.emptyStr() ? A : A.emptyStr() ? Q : hoB`${A}${Q}`
    }
    goB.strConcat = td3;

    function ed3(A) {
        return typeof A == "number" || typeof A == "boolean" || A === null ? A : cjA(Array.isArray(A) ? A.join(",") : A)
    }

    function Ap3(A) {
        return new AP(cjA(A))
    }
    goB.stringify = Ap3;

    function cjA(A) {
        return JSON.stringify(A).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029")
    }
    goB.safeStringify = cjA;

    function Qp3(A) {
        return typeof A == "string" && goB.IDENTIFIER.test(A) ? new AP(`.${A}`) : foB`[${A}]`
    }
    goB.getProperty = Qp3;

    function Bp3(A) {
        if (typeof A == "string" && goB.IDENTIFIER.test(A)) return new AP(`${A}`);
        throw Error(`CodeGen: invalid export name: ${A}, use explicit $id name mapping`)
    }
    goB.getEsmExportName = Bp3;

    function Gp3(A) {
        return new AP(A.toString())
    }
    goB.regexpCode = Gp3
});
