var Vp1 = U((Q7B) => {
    Object.defineProperty(Q7B, "__esModule", {
        value: !0
    });
    Q7B.TraceState = void 0;
    var s5B = r5B(),
        t5B = 32,
        dl8 = 512,
        e5B = ",",
        A7B = "=";
    class Kp1 {
        _internalState = new Map;
        constructor(A) {
            if (A) this._parse(A)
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
                return A.push(Q + A7B + this.get(Q)), A
            }, []).join(e5B)
        }
        _parse(A) {
            if (A.length > dl8) return;
            if (this._internalState = A.split(e5B).reverse().reduce((Q, B) => {
                    let G = B.trim(),
                        Z = G.indexOf(A7B);
                    if (Z !== -1) {
                        let Y = G.slice(0, Z),
                            J = G.slice(Z + 1, B.length);
                        if ((0, s5B.validateKey)(Y) && (0, s5B.validateValue)(J)) Q.set(Y, J)
                    }
                    return Q
                }, new Map), this._internalState.size > t5B) this._internalState = new Map(Array.from(this._internalState.entries()).reverse().slice(0, t5B))
        }
        _keys() {
            return Array.from(this._internalState.keys()).reverse()
        }
        _clone() {
            let A = new Kp1;
            return A._internalState = new Map(this._internalState), A
        }
    }
    Q7B.TraceState = Kp1
});
