var iC1 = U((qc) => {
    var Tu0 = qc && qc.__read || function(A, Q) {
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
        Pu0 = qc && qc.__spreadArray || function(A, Q) {
            for (var B = 0, G = Q.length, Z = A.length; B < G; B++, Z++) A[Z] = Q[B];
            return A
        };
    Object.defineProperty(qc, "__esModule", {
        value: !0
    });
    qc.withLatestFrom = void 0;
    var ik9 = L2(),
        Su0 = H9(),
        nk9 = D8(),
        ak9 = pD(),
        ok9 = dD(),
        rk9 = KU();

    function sk9() {
        var A = [];
        for (var Q = 0; Q < arguments.length; Q++) A[Q] = arguments[Q];
        var B = rk9.popResultSelector(A);
        return ik9.operate(function(G, Z) {
            var Y = A.length,
                J = Array(Y),
                X = A.map(function() {
                    return !1
                }),
                I = !1,
                W = function(V) {
                    nk9.innerFrom(A[V]).subscribe(Su0.createOperatorSubscriber(Z, function(H) {
                        if (J[V] = H, !I && !X[V]) X[V] = !0, (I = X.every(ak9.identity)) && (X = null)
                    }, ok9.noop))
                };
            for (var K = 0; K < Y; K++) W(K);
            G.subscribe(Su0.createOperatorSubscriber(Z, function(V) {
                if (I) {
                    var H = Pu0([V], Tu0(J));
                    Z.next(B ? B.apply(void 0, Pu0([], Tu0(H))) : H)
                }
            }))
        })
    }
    qc.withLatestFrom = sk9
});
