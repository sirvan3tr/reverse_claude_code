var szA = U((L2Q) => {
    Object.defineProperty(L2Q, "__esModule", {
        value: !0
    });
    var emA = SO();

    function q94(A, Q = 0) {
        if (typeof A !== "string" || Q === 0) return A;
        return A.length <= Q ? A : `${A.slice(0,Q)}...`
    }

    function N94(A, Q) {
        let B = A,
            G = B.length;
        if (G <= 150) return B;
        if (Q > G) Q = G;
        let Z = Math.max(Q - 60, 0);
        if (Z < 5) Z = 0;
        let Y = Math.min(Z + 140, G);
        if (Y > G - 5) Y = G;
        if (Y === G) Z = Math.max(Y - 140, 0);
        if (B = B.slice(Z, Y), Z > 0) B = `'{snip} ${B}`;
        if (Y < G) B += " {snip}";
        return B
    }

    function L94(A, Q) {
        if (!Array.isArray(A)) return "";
        let B = [];
        for (let G = 0; G < A.length; G++) {
            let Z = A[G];
            try {
                if (emA.isVueViewModel(Z)) B.push("[VueViewModel]");
                else B.push(String(Z))
            } catch (Y) {
                B.push("[value cannot be serialized]")
            }
        }
        return B.join(Q)
    }

    function N2Q(A, Q, B = !1) {
        if (!emA.isString(A)) return !1;
        if (emA.isRegExp(Q)) return Q.test(A);
        if (emA.isString(Q)) return B ? A === Q : A.includes(Q);
        return !1
    }

    function O94(A, Q = [], B = !1) {
        return Q.some((G) => N2Q(A, G, B))
    }
    L2Q.isMatchingPattern = N2Q;
    L2Q.safeJoin = L94;
    L2Q.snipLine = N94;
    L2Q.stringMatchesSomePattern = O94;
    L2Q.truncate = q94
});
