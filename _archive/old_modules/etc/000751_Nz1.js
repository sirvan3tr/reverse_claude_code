var Nz1 = U((V3A) => {
    var AT9 = V3A && V3A.__values || function(A) {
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
    Object.defineProperty(V3A, "__esModule", {
        value: !0
    });
    V3A.bufferTime = void 0;
    var QT9 = uq(),
        BT9 = L2(),
        GT9 = H9(),
        ZT9 = pf(),
        YT9 = WU(),
        JT9 = KU(),
        vb0 = cf();

    function XT9(A) {
        var Q, B, G = [];
        for (var Z = 1; Z < arguments.length; Z++) G[Z - 1] = arguments[Z];
        var Y = (Q = JT9.popScheduler(G)) !== null && Q !== void 0 ? Q : YT9.asyncScheduler,
            J = (B = G[0]) !== null && B !== void 0 ? B : null,
            X = G[1] || 1 / 0;
        return BT9.operate(function(I, W) {
            var K = [],
                V = !1,
                H = function(E) {
                    var {
                        buffer: z,
                        subs: $
                    } = E;
                    $.unsubscribe(), ZT9.arrRemove(K, E), W.next(z), V && D()
                },
                D = function() {
                    if (K) {
                        var E = new QT9.Subscription;
                        W.add(E);
                        var z = [],
                            $ = {
                                buffer: z,
                                subs: E
                            };
                        K.push($), vb0.executeSchedule(E, Y, function() {
                            return H($)
                        }, A)
                    }
                };
            if (J !== null && J >= 0) vb0.executeSchedule(W, Y, D, J, !0);
            else V = !0;
            D();
            var F = GT9.createOperatorSubscriber(W, function(E) {
                var z, $, L = K.slice();
                try {
                    for (var N = AT9(L), M = N.next(); !M.done; M = N.next()) {
                        var R = M.value,
                            j = R.buffer;
                        j.push(E), X <= j.length && H(R)
                    }
                } catch (P) {
                    z = {
                        error: P
                    }
                } finally {
                    try {
                        if (M && !M.done && ($ = N.return)) $.call(N)
                    } finally {
                        if (z) throw z.error
                    }
                }
            }, function() {
                while (K === null || K === void 0 ? void 0 : K.length) W.next(K.shift().buffer);
                F === null || F === void 0 || F.unsubscribe(), W.complete(), W.unsubscribe()
            }, void 0, function() {
                return K = null
            });
            I.subscribe(F)
        })
    }
    V3A.bufferTime = XT9
});
