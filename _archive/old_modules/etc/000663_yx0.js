var yx0 = U((Tx) => {
    var VL9 = Tx && Tx.__read || function(A, Q) {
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
        HL9 = Tx && Tx.__spreadArray || function(A, Q) {
            for (var B = 0, G = Q.length, Z = A.length; B < G; B++, Z++) A[Z] = Q[B];
            return A
        };
    Object.defineProperty(Tx, "__esModule", {
        value: !0
    });
    Tx.immediateProvider = void 0;
    var xx0 = Sx0(),
        DL9 = xx0.Immediate.setImmediate,
        FL9 = xx0.Immediate.clearImmediate;
    Tx.immediateProvider = {
        setImmediate: function() {
            var A = [];
            for (var Q = 0; Q < arguments.length; Q++) A[Q] = arguments[Q];
            var B = Tx.immediateProvider.delegate;
            return ((B === null || B === void 0 ? void 0 : B.setImmediate) || DL9).apply(void 0, HL9([], VL9(A)))
        },
        clearImmediate: function(A) {
            var Q = Tx.immediateProvider.delegate;
            return ((Q === null || Q === void 0 ? void 0 : Q.clearImmediate) || FL9)(A)
        },
        delegate: void 0
    }
});
