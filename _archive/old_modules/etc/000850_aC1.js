var aC1 = U((Nc) => {
    var Qb9 = Nc && Nc.__read || function(A, Q) {
            var B = typeof Symbol === "function" && A[Symbol.iterator];
            if (!B) return A;
            var G = B.call(A),
                Z, Y = [],
                J;
            try {
                while ((Q === void 0 || Q-- > 0) && !(Z = G.next()).done) Y.push(Z.value)
            } catch (X) {
                J = {
                    error: X
                }
            } finally {
                try {
                    if (Z && !Z.done && (B = G.return)) B.call(G)
                } finally {
                    if (J) throw J.error
                }
            }
            return Y
        },
        Bb9 = Nc && Nc.__spreadArray || function(A, Q) {
            for (var B = 0, G = Q.length, Z = A.length; B < G; B++, Z++) A[Z] = Q[B];
            return A
        };
    Object.defineProperty(Nc, "__esModule", {
        value: !0
    });
    Nc.zip = void 0;
    var Gb9 = OgA(),
        Zb9 = L2();

    function Yb9() {
        var A = [];
        for (var Q = 0; Q < arguments.length; Q++) A[Q] = arguments[Q];
        return Zb9.operate(function(B, G) {
            Gb9.zip.apply(void 0, Bb9([B], Qb9(A))).subscribe(G)
        })
    }
    Nc.zip = Yb9
});
