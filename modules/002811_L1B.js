var L1B = U((q1B) => {
    Object.defineProperty(q1B, "__esModule", {
        value: !0
    });
    q1B.TraceStateImpl = void 0;
    var C1B = z1B(),
        $1B = 32,
        wx8 = 512,
        U1B = ",",
        w1B = "=";
    class jd1 {
        constructor(A) {
            if (this._internalState = new Map, A) this._parse(A)
        }
        set(A, Q) {
            let B = this._clone();
            if (B._internalState.has(A)) B._internalState.delete(A);
            return B._internalState.set(A, Q), B
        }
        unset(A) {
            let Q = this._clone();
            return Q._internalState.delete(A), Q
        }
        get(A) {
            return this._internalState.get(A)
        }
        serialize() {
            return this._keys().reduce((A, Q) => {
                return A.push(Q + w1B + this.get(Q)), A
            }, []).join(U1B)
        }
        _parse(A) {
            if (A.length > wx8) return;
            if (this._internalState = A.split(U1B).reverse().reduce((Q, B) => {
                    let G = B.trim(),
                        Z = G.indexOf(w1B);
                    if (Z !== -1) {
                        let Y = G.slice(0, Z),
                            J = G.slice(Z + 1, B.length);
                        if ((0, C1B.validateKey)(Y) && (0, C1B.validateValue)(J)) Q.set(Y, J)
                    }
                    return Q
                }, new Map), this._internalState.size > $1B) this._internalState = new Map(Array.from(this._internalState.entries()).reverse().slice(0, $1B))
        }
        _keys() {
            return Array.from(this._internalState.keys()).reverse()
        }
        _clone() {
            let A = new jd1;
            return A._internalState = new Map(this._internalState), A
        }
    }
    q1B.TraceStateImpl = jd1
});
