var Ic = U((Xc) => {
    var IR9 = Xc && Xc.__read || function(A, Q) {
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
        WR9 = Xc && Xc.__spreadArray || function(A, Q) {
            for (var B = 0, G = Q.length, Z = A.length; B < G; B++, Z++) A[Z] = Q[B];
            return A
        };
    Object.defineProperty(Xc, "__esModule", {
        value: !0
    });
    Xc.mapOneOrManyArgs = void 0;
    var KR9 = nf(),
        VR9 = Array.isArray;

    function HR9(A, Q) {
        return VR9(Q) ? A.apply(void 0, WR9([], IR9(Q))) : A(Q)
    }

    function DR9(A) {
        return KR9.map(function(Q) {
            return HR9(A, Q)
        })
    }
    Xc.mapOneOrManyArgs = DR9
});
