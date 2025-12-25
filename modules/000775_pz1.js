var pz1 = U((zc) => {
    var qS9 = zc && zc.__read || function(A, Q) {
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
        NS9 = zc && zc.__spreadArray || function(A, Q) {
            for (var B = 0, G = Q.length, Z = A.length; B < G; B++, Z++) A[Z] = Q[B];
            return A
        };
    Object.defineProperty(zc, "__esModule", {
        value: !0
    });
    zc.endWith = void 0;
    var LS9 = cEA(),
        OS9 = UgA();

    function MS9() {
        var A = [];
        for (var Q = 0; Q < arguments.length; Q++) A[Q] = arguments[Q];
        return function(B) {
            return LS9.concat(B, OS9.of.apply(void 0, NS9([], qS9(A))))
        }
    }
    zc.endWith = MS9
});
