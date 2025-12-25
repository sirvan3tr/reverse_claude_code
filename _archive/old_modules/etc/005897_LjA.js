var LjA = U((WlB) => {
    Object.defineProperty(WlB, "__esModule", {
        value: !0
    });
    WlB.regexpCode = WlB.getEsmExportName = WlB.getProperty = WlB.safeStringify = WlB.stringify = WlB.strConcat = WlB.addCodeArg = WlB.str = WlB._ = WlB.nil = WlB._Code = WlB.Name = WlB.IDENTIFIER = WlB._CodeOrName = void 0;
    class p41 {}
    WlB._CodeOrName = p41;
    WlB.IDENTIFIER = /^[a-z$_][a-z$_0-9]*$/i;
    class jIA extends p41 {
        constructor(A) {
            super();
            if (!WlB.IDENTIFIER.test(A)) throw Error("CodeGen: name must be a valid identifier");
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
    WlB.Name = jIA;
    class oT extends p41 {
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
                if (B instanceof jIA) Q[B.str] = (Q[B.str] || 0) + 1;
                return Q
            }, {})
        }
    }
    WlB._Code = oT;
    WlB.nil = new oT("");

    function XlB(A, ...Q) {
        let B = [A[0]],
            G = 0;
        while (G < Q.length) x60(B, Q[G]), B.push(A[++G]);
        return new oT(B)
    }
    WlB._ = XlB;
    var S60 = new oT("+");

    function IlB(A, ...Q) {
        let B = [NjA(A[0])],
            G = 0;
        while (G < Q.length) B.push(S60), x60(B, Q[G]), B.push(S60, NjA(A[++G]));
        return ov3(B), new oT(B)
    }
    WlB.str = IlB;

    function x60(A, Q) {
        if (Q instanceof oT) A.push(...Q._items);
        else if (Q instanceof jIA) A.push(Q);
        else A.push(tv3(Q))
    }
    WlB.addCodeArg = x60;

    function ov3(A) {
        let Q = 1;
        while (Q < A.length - 1) {
            if (A[Q] === S60) {
                let B = rv3(A[Q - 1], A[Q + 1]);
                if (B !== void 0) {
                    A.splice(Q - 1, 3, B);
                    continue
                }
                A[Q++] = "+"
            }
            Q++
        }
    }

    function rv3(A, Q) {
        if (Q === '""') return A;
        if (A === '""') return Q;
        if (typeof A == "string") {
            if (Q instanceof jIA || A[A.length - 1] !== '"') return;
            if (typeof Q != "string") return `${A.slice(0,-1)}${Q}"`;
            if (Q[0] === '"') return A.slice(0, -1) + Q.slice(1);
            return
        }
        if (typeof Q == "string" && Q[0] === '"' && !(A instanceof jIA)) return `"${A}${Q.slice(1)}`;
        return
    }

    function sv3(A, Q) {
        return Q.emptyStr() ? A : A.emptyStr() ? Q : IlB`${A}${Q}`
    }
    WlB.strConcat = sv3;

    function tv3(A) {
        return typeof A == "number" || typeof A == "boolean" || A === null ? A : NjA(Array.isArray(A) ? A.join(",") : A)
    }

    function ev3(A) {
        return new oT(NjA(A))
    }
    WlB.stringify = ev3;

    function NjA(A) {
        return JSON.stringify(A).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029")
    }
    WlB.safeStringify = NjA;

    function Ak3(A) {
        return typeof A == "string" && WlB.IDENTIFIER.test(A) ? new oT(`.${A}`) : XlB`[${A}]`
    }
    WlB.getProperty = Ak3;

    function Qk3(A) {
        if (typeof A == "string" && WlB.IDENTIFIER.test(A)) return new oT(`${A}`);
        throw Error(`CodeGen: invalid export name: ${A}, use explicit $id name mapping`)
    }
    WlB.getEsmExportName = Qk3;

    function Bk3(A) {
        return new oT(A.toString())
    }
    WlB.regexpCode = Bk3
});
