var rz1 = U((Uh0) => {
    Object.defineProperty(Uh0, "__esModule", {
        value: !0
    });
    Uh0.groupBy = void 0;
    var Ax9 = JZ(),
        Qx9 = D8(),
        Bx9 = cD(),
        Gx9 = L2(),
        $h0 = H9();

    function Zx9(A, Q, B, G) {
        return Gx9.operate(function(Z, Y) {
            var J;
            if (!Q || typeof Q === "function") J = Q;
            else B = Q.duration, J = Q.element, G = Q.connector;
            var X = new Map,
                I = function(F) {
                    X.forEach(F), F(Y)
                },
                W = function(F) {
                    return I(function(E) {
                        return E.error(F)
                    })
                },
                K = 0,
                V = !1,
                H = new $h0.OperatorSubscriber(Y, function(F) {
                    try {
                        var E = A(F),
                            z = X.get(E);
                        if (!z) {
                            X.set(E, z = G ? G() : new Bx9.Subject);
                            var $ = D(E, z);
                            if (Y.next($), B) {
                                var L = $h0.createOperatorSubscriber(z, function() {
                                    z.complete(), L === null || L === void 0 || L.unsubscribe()
                                }, void 0, void 0, function() {
                                    return X.delete(E)
                                });
                                H.add(Qx9.innerFrom(B($)).subscribe(L))
                            }
                        }
                        z.next(J ? J(F) : F)
                    } catch (N) {
                        W(N)
                    }
                }, function() {
                    return I(function(F) {
                        return F.complete()
                    })
                }, W, function() {
                    return X.clear()
                }, function() {
                    return V = !0, K === 0
                });
            Z.subscribe(H);

            function D(F, E) {
                var z = new Ax9.Observable(function($) {
                    K++;
                    var L = E.subscribe($);
                    return function() {
                        L.unsubscribe(), --K === 0 && V && H.unsubscribe()
                    }
                });
                return z.key = F, z
            }
        })
    }
    Uh0.groupBy = Zx9
});
