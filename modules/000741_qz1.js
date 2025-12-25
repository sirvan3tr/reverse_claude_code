var qz1 = U((K3A) => {
    var wz1 = K3A && K3A.__values || function(A) {
        var Q = typeof Symbol === "function" && Symbol.iterator,
            B = Q && A[Q],
            G = 0;
        if (B) return B.call(A);
        if (A && typeof A.length === "number") return {
            next: function() {
                if (A && G >= A.length) A = void 0;
                return {
                    value: A && A[G++],
                    done: !A
                }
            }
        };
        throw TypeError(Q ? "Object is not iterable." : "Symbol.iterator is not defined.")
    };
    Object.defineProperty(K3A, "__esModule", {
        value: !0
    });
    K3A.bufferCount = void 0;
    var rj9 = L2(),
        sj9 = H9(),
        tj9 = pf();

    function ej9(A, Q) {
        if (Q === void 0) Q = null;
        return Q = Q !== null && Q !== void 0 ? Q : A, rj9.operate(function(B, G) {
            var Z = [],
                Y = 0;
            B.subscribe(sj9.createOperatorSubscriber(G, function(J) {
                var X, I, W, K, V = null;
                if (Y++ % Q === 0) Z.push([]);
                try {
                    for (var H = wz1(Z), D = H.next(); !D.done; D = H.next()) {
                        var F = D.value;
                        if (F.push(J), A <= F.length) V = V !== null && V !== void 0 ? V : [], V.push(F)
                    }
                } catch ($) {
                    X = {
                        error: $
                    }
                } finally {
                    try {
                        if (D && !D.done && (I = H.return)) I.call(H)
                    } finally {
                        if (X) throw X.error
                    }
                }
                if (V) try {
                    for (var E = wz1(V), z = E.next(); !z.done; z = E.next()) {
                        var F = z.value;
                        tj9.arrRemove(Z, F), G.next(F)
                    }
                } catch ($) {
                    W = {
                        error: $
                    }
                } finally {
                    try {
                        if (z && !z.done && (K = E.return)) K.call(E)
                    } finally {
                        if (W) throw W.error
                    }
                }
            }, function() {
                var J, X;
                try {
                    for (var I = wz1(Z), W = I.next(); !W.done; W = I.next()) {
                        var K = W.value;
                        G.next(K)
                    }
                } catch (V) {
                    J = {
                        error: V
                    }
                } finally {
                    try {
                        if (W && !W.done && (X = I.return)) X.call(I)
                    } finally {
                        if (J) throw J.error
                    }
                }
                G.complete()
            }, void 0, function() {
                Z = null
            }))
        })
    }
    K3A.bufferCount = ej9
});
