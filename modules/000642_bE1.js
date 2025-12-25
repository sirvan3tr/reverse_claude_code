var bE1 = U((Ij) => {
    var Kx0 = Ij && Ij.__read || function(A, Q) {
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
        Vx0 = Ij && Ij.__spreadArray || function(A, Q) {
            for (var B = 0, G = Q.length, Z = A.length; B < G; B++, Z++) A[Z] = Q[B];
            return A
        };
    Object.defineProperty(Ij, "__esModule", {
        value: !0
    });
    Ij.animationFrameProvider = void 0;
    var fN9 = uq();
    Ij.animationFrameProvider = {
        schedule: function(A) {
            var Q = requestAnimationFrame,
                B = cancelAnimationFrame,
                G = Ij.animationFrameProvider.delegate;
            if (G) Q = G.requestAnimationFrame, B = G.cancelAnimationFrame;
            var Z = Q(function(Y) {
                B = void 0, A(Y)
            });
            return new fN9.Subscription(function() {
                return B === null || B === void 0 ? void 0 : B(Z)
            })
        },
        requestAnimationFrame: function() {
            var A = [];
            for (var Q = 0; Q < arguments.length; Q++) A[Q] = arguments[Q];
            var B = Ij.animationFrameProvider.delegate;
            return ((B === null || B === void 0 ? void 0 : B.requestAnimationFrame) || requestAnimationFrame).apply(void 0, Vx0([], Kx0(A)))
        },
        cancelAnimationFrame: function() {
            var A = [];
            for (var Q = 0; Q < arguments.length; Q++) A[Q] = arguments[Q];
            var B = Ij.animationFrameProvider.delegate;
            return ((B === null || B === void 0 ? void 0 : B.cancelAnimationFrame) || cancelAnimationFrame).apply(void 0, Vx0([], Kx0(A)))
        },
        delegate: void 0
    }
});
