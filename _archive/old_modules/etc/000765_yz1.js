var yz1 = U((Fc) => {
    var eT9 = Fc && Fc.__read || function(A, Q) {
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
        AP9 = Fc && Fc.__spreadArray || function(A, Q) {
            for (var B = 0, G = Q.length, Z = A.length; B < G; B++, Z++) A[Z] = Q[B];
            return A
        };
    Object.defineProperty(Fc, "__esModule", {
        value: !0
    });
    Fc.concat = void 0;
    var QP9 = L2(),
        BP9 = pEA(),
        GP9 = KU(),
        ZP9 = lf();

    function YP9() {
        var A = [];
        for (var Q = 0; Q < arguments.length; Q++) A[Q] = arguments[Q];
        var B = GP9.popScheduler(A);
        return QP9.operate(function(G, Z) {
            BP9.concatAll()(ZP9.from(AP9([G], eT9(A)), B)).subscribe(Z)
        })
    }
    Fc.concat = YP9
});
