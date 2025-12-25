var OgA = U((Vc) => {
    var Pj9 = Vc && Vc.__read || function(A, Q) {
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
        Sj9 = Vc && Vc.__spreadArray || function(A, Q) {
            for (var B = 0, G = Q.length, Z = A.length; B < G; B++, Z++) A[Z] = Q[B];
            return A
        };
    Object.defineProperty(Vc, "__esModule", {
        value: !0
    });
    Vc.zip = void 0;
    var xj9 = JZ(),
        yj9 = D8(),
        vj9 = nt(),
        kj9 = Wj(),
        bj9 = H9(),
        fj9 = KU();

    function hj9() {
        var A = [];
        for (var Q = 0; Q < arguments.length; Q++) A[Q] = arguments[Q];
        var B = fj9.popResultSelector(A),
            G = vj9.argsOrArgArray(A);
        return G.length ? new xj9.Observable(function(Z) {
            var Y = G.map(function() {
                    return []
                }),
                J = G.map(function() {
                    return !1
                });
            Z.add(function() {
                Y = J = null
            });
            var X = function(W) {
                yj9.innerFrom(G[W]).subscribe(bj9.createOperatorSubscriber(Z, function(K) {
                    if (Y[W].push(K), Y.every(function(H) {
                            return H.length
                        })) {
                        var V = Y.map(function(H) {
                            return H.shift()
                        });
                        if (Z.next(B ? B.apply(void 0, Sj9([], Pj9(V))) : V), Y.some(function(H, D) {
                                return !H.length && J[D]
                            })) Z.complete()
                    }
                }, function() {
                    J[W] = !0, !Y[W].length && Z.complete()
                }))
            };
            for (var I = 0; !Z.closed && I < G.length; I++) X(I);
            return function() {
                Y = J = null
            }
        }) : kj9.EMPTY
    }
    Vc.zip = hj9
});
