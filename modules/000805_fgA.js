var fgA = U((Uc) => {
    var zy9 = Uc && Uc.__read || function(A, Q) {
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
        Cy9 = Uc && Uc.__spreadArray || function(A, Q) {
            for (var B = 0, G = Q.length, Z = A.length; B < G; B++, Z++) A[Z] = Q[B];
            return A
        };
    Object.defineProperty(Uc, "__esModule", {
        value: !0
    });
    Uc.raceWith = void 0;
    var $y9 = Cz1(),
        Uy9 = L2(),
        wy9 = pD();

    function qy9() {
        var A = [];
        for (var Q = 0; Q < arguments.length; Q++) A[Q] = arguments[Q];
        return !A.length ? wy9.identity : Uy9.operate(function(B, G) {
            $y9.raceInit(Cy9([B], zy9(A)))(G)
        })
    }
    Uc.raceWith = qy9
});
