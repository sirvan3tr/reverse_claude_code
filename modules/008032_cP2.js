var cP2 = U((dP2) => {
    Object.defineProperty(dP2, "__esModule", {
        value: !0
    });
    dP2.lazyJoinStacks = dP2.joinStacks = dP2.isWritableStack = dP2.isLazyStack = void 0;
    var Iv5 = /\r?\n/,
        Wv5 = /\bono[ @]/;

    function Kv5(A) {
        return Boolean(A && A.configurable && typeof A.get === "function")
    }
    dP2.isLazyStack = Kv5;

    function Vv5(A) {
        return Boolean(!A || A.writable || typeof A.set === "function")
    }
    dP2.isWritableStack = Vv5;

    function uP2(A, Q) {
        let B = mP2(A.stack),
            G = Q ? Q.stack : void 0;
        if (B && G) return B + `

` + G;
        else return B || G
    }
    dP2.joinStacks = uP2;

    function Hv5(A, Q, B) {
        if (B) Object.defineProperty(Q, "stack", {
            get: () => {
                let G = A.get.apply(Q);
                return uP2({
                    stack: G
                }, B)
            },
            enumerable: !1,
            configurable: !0
        });
        else Dv5(Q, A)
    }
    dP2.lazyJoinStacks = Hv5;

    function mP2(A) {
        if (A) {
            let Q = A.split(Iv5),
                B;
            for (let G = 0; G < Q.length; G++) {
                let Z = Q[G];
                if (Wv5.test(Z)) {
                    if (B === void 0) B = G
                } else if (B !== void 0) {
                    Q.splice(B, G - B);
                    break
                }
            }
            if (Q.length > 0) return Q.join(`
`)
        }
        return A
    }

    function Dv5(A, Q) {
        Object.defineProperty(A, "stack", {
            get: () => mP2(Q.get.apply(A)),
            enumerable: !1,
            configurable: !0
        })
    }
});
