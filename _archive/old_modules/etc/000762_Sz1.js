var Sz1 = U((Dc) => {
    var lT9 = Dc && Dc.__read || function(A, Q) {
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
        iT9 = Dc && Dc.__spreadArray || function(A, Q) {
            for (var B = 0, G = Q.length, Z = A.length; B < G; B++, Z++) A[Z] = Q[B];
            return A
        };
    Object.defineProperty(Dc, "__esModule", {
        value: !0
    });
    Dc.combineLatestWith = void 0;
    var nT9 = Pz1();

    function aT9() {
        var A = [];
        for (var Q = 0; Q < arguments.length; Q++) A[Q] = arguments[Q];
        return nT9.combineLatest.apply(void 0, iT9([], lT9(A)))
    }
    Dc.combineLatestWith = aT9
});
