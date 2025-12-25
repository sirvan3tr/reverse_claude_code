var CC1 = U((Wg0) => {
    Object.defineProperty(Wg0, "__esModule", {
        value: !0
    });
    Wg0.retry = void 0;
    var Sy9 = L2(),
        Ig0 = H9(),
        xy9 = pD(),
        yy9 = Kc(),
        vy9 = D8();

    function ky9(A) {
        if (A === void 0) A = 1 / 0;
        var Q;
        if (A && typeof A === "object") Q = A;
        else Q = {
            count: A
        };
        var B = Q.count,
            G = B === void 0 ? 1 / 0 : B,
            Z = Q.delay,
            Y = Q.resetOnSuccess,
            J = Y === void 0 ? !1 : Y;
        return G <= 0 ? xy9.identity : Sy9.operate(function(X, I) {
            var W = 0,
                K, V = function() {
                    var H = !1;
                    if (K = X.subscribe(Ig0.createOperatorSubscriber(I, function(D) {
                            if (J) W = 0;
                            I.next(D)
                        }, void 0, function(D) {
                            if (W++ < G) {
                                var F = function() {
                                    if (K) K.unsubscribe(), K = null, V();
                                    else H = !0
                                };
                                if (Z != null) {
                                    var E = typeof Z === "number" ? yy9.timer(Z) : vy9.innerFrom(Z(D, W)),
                                        z = Ig0.createOperatorSubscriber(I, function() {
                                            z.unsubscribe(), F()
                                        }, function() {
                                            I.complete()
                                        });
                                    E.subscribe(z)
                                } else F()
                            } else I.error(D)
                        })), H) K.unsubscribe(), K = null, V()
                };
            V()
        })
    }
    Wg0.retry = ky9
});
