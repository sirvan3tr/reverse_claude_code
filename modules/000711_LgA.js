var LgA = U((Kk0) => {
    Object.defineProperty(Kk0, "__esModule", {
        value: !0
    });
    Kk0.mergeInternals = void 0;
    var uR9 = D8(),
        mR9 = cf(),
        Wk0 = H9();

    function dR9(A, Q, B, G, Z, Y, J, X) {
        var I = [],
            W = 0,
            K = 0,
            V = !1,
            H = function() {
                if (V && !I.length && !W) Q.complete()
            },
            D = function(E) {
                return W < G ? F(E) : I.push(E)
            },
            F = function(E) {
                Y && Q.next(E), W++;
                var z = !1;
                uR9.innerFrom(B(E, K++)).subscribe(Wk0.createOperatorSubscriber(Q, function($) {
                    if (Z === null || Z === void 0 || Z($), Y) D($);
                    else Q.next($)
                }, function() {
                    z = !0
                }, void 0, function() {
                    if (z) try {
                        W--;
                        var $ = function() {
                            var L = I.shift();
                            if (J) mR9.executeSchedule(Q, J, function() {
                                return F(L)
                            });
                            else F(L)
                        };
                        while (I.length && W < G) $();
                        H()
                    } catch (L) {
                        Q.error(L)
                    }
                }))
            };
        return A.subscribe(Wk0.createOperatorSubscriber(Q, D, function() {
                V = !0, H()
            })),
            function() {
                X === null || X === void 0 || X()
            }
    }
    Kk0.mergeInternals = dR9
});
