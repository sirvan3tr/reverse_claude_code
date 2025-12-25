var cC1 = U((U3A) => {
    var bk9 = U3A && U3A.__values || function(A) {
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
    Object.defineProperty(U3A, "__esModule", {
        value: !0
    });
    U3A.windowToggle = void 0;
    var fk9 = cD(),
        hk9 = uq(),
        gk9 = L2(),
        Ou0 = D8(),
        pC1 = H9(),
        Mu0 = dD(),
        uk9 = pf();

    function mk9(A, Q) {
        return gk9.operate(function(B, G) {
            var Z = [],
                Y = function(J) {
                    while (0 < Z.length) Z.shift().error(J);
                    G.error(J)
                };
            Ou0.innerFrom(A).subscribe(pC1.createOperatorSubscriber(G, function(J) {
                var X = new fk9.Subject;
                Z.push(X);
                var I = new hk9.Subscription,
                    W = function() {
                        uk9.arrRemove(Z, X), X.complete(), I.unsubscribe()
                    },
                    K;
                try {
                    K = Ou0.innerFrom(Q(J))
                } catch (V) {
                    Y(V);
                    return
                }
                G.next(X.asObservable()), I.add(K.subscribe(pC1.createOperatorSubscriber(G, W, Mu0.noop, Y)))
            }, Mu0.noop)), B.subscribe(pC1.createOperatorSubscriber(G, function(J) {
                var X, I, W = Z.slice();
                try {
                    for (var K = bk9(W), V = K.next(); !V.done; V = K.next()) {
                        var H = V.value;
                        H.next(J)
                    }
                } catch (D) {
                    X = {
                        error: D
                    }
                } finally {
                    try {
                        if (V && !V.done && (I = K.return)) I.call(K)
                    } finally {
                        if (X) throw X.error
                    }
                }
            }, function() {
                while (0 < Z.length) Z.shift().complete();
                G.complete()
            }, Y, function() {
                while (0 < Z.length) Z.shift().unsubscribe()
            }))
        })
    }
    U3A.windowToggle = mk9
});
