var _E1 = U((Rx) => {
    var jS0 = Rx && Rx.__read || function(A, Q) {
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
        TS0 = Rx && Rx.__spreadArray || function(A, Q) {
            for (var B = 0, G = Q.length, Z = A.length; B < G; B++, Z++) A[Z] = Q[B];
            return A
        };
    Object.defineProperty(Rx, "__esModule", {
        value: !0
    });
    Rx.timeoutProvider = void 0;
    Rx.timeoutProvider = {
        setTimeout: function(A, Q) {
            var B = [];
            for (var G = 2; G < arguments.length; G++) B[G - 2] = arguments[G];
            var Z = Rx.timeoutProvider.delegate;
            if (Z === null || Z === void 0 ? void 0 : Z.setTimeout) return Z.setTimeout.apply(Z, TS0([A, Q], jS0(B)));
            return setTimeout.apply(void 0, TS0([A, Q], jS0(B)))
        },
        clearTimeout: function(A) {
            var Q = Rx.timeoutProvider.delegate;
            return ((Q === null || Q === void 0 ? void 0 : Q.clearTimeout) || clearTimeout)(A)
        },
        delegate: void 0
    }
});
