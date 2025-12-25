var IC1 = U((Sx) => {
    var ax9 = Sx && Sx.__read || function(A, Q) {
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
        ox9 = Sx && Sx.__spreadArray || function(A, Q) {
            for (var B = 0, G = Q.length, Z = A.length; B < G; B++, Z++) A[Z] = Q[B];
            return A
        };
    Object.defineProperty(Sx, "__esModule", {
        value: !0
    });
    Sx.onErrorResumeNext = Sx.onErrorResumeNextWith = void 0;
    var rx9 = nt(),
        sx9 = Ez1();

    function dh0() {
        var A = [];
        for (var Q = 0; Q < arguments.length; Q++) A[Q] = arguments[Q];
        var B = rx9.argsOrArgArray(A);
        return function(G) {
            return sx9.onErrorResumeNext.apply(void 0, ox9([G], ax9(B)))
        }
    }
    Sx.onErrorResumeNextWith = dh0;
    Sx.onErrorResumeNext = dh0
});
