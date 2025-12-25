var Rx0 = U((jx) => {
    var Ox0 = jx && jx.__read || function(A, Q) {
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
        Mx0 = jx && jx.__spreadArray || function(A, Q) {
            for (var B = 0, G = Q.length, Z = A.length; B < G; B++, Z++) A[Z] = Q[B];
            return A
        };
    Object.defineProperty(jx, "__esModule", {
        value: !0
    });
    jx.intervalProvider = void 0;
    jx.intervalProvider = {
        setInterval: function(A, Q) {
            var B = [];
            for (var G = 2; G < arguments.length; G++) B[G - 2] = arguments[G];
            var Z = jx.intervalProvider.delegate;
            if (Z === null || Z === void 0 ? void 0 : Z.setInterval) return Z.setInterval.apply(Z, Mx0([A, Q], Ox0(B)));
            return setInterval.apply(void 0, Mx0([A, Q], Ox0(B)))
        },
        clearInterval: function(A) {
            var Q = jx.intervalProvider.delegate;
            return ((Q === null || Q === void 0 ? void 0 : Q.clearInterval) || clearInterval)(A)
        },
        delegate: void 0
    }
});
