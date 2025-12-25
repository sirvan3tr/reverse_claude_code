var YC1 = U((Cc) => {
    var xx9 = Cc && Cc.__read || function(A, Q) {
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
        yx9 = Cc && Cc.__spreadArray || function(A, Q) {
            for (var B = 0, G = Q.length, Z = A.length; B < G; B++, Z++) A[Z] = Q[B];
            return A
        };
    Object.defineProperty(Cc, "__esModule", {
        value: !0
    });
    Cc.merge = void 0;
    var vx9 = L2(),
        kx9 = X3A(),
        bh0 = KU(),
        bx9 = lf();

    function fx9() {
        var A = [];
        for (var Q = 0; Q < arguments.length; Q++) A[Q] = arguments[Q];
        var B = bh0.popScheduler(A),
            G = bh0.popNumber(A, 1 / 0);
        return vx9.operate(function(Z, Y) {
            kx9.mergeAll(G)(bx9.from(yx9([Z], xx9(A)), B)).subscribe(Y)
        })
    }
    Cc.merge = fx9
});
