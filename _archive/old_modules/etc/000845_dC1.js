var dC1 = U((Nu0) => {
    Object.defineProperty(Nu0, "__esModule", {
        value: !0
    });
    Nu0.windowTime = void 0;
    var jk9 = cD(),
        Tk9 = WU(),
        Pk9 = uq(),
        Sk9 = L2(),
        xk9 = H9(),
        yk9 = pf(),
        vk9 = KU(),
        qu0 = cf();

    function kk9(A) {
        var Q, B, G = [];
        for (var Z = 1; Z < arguments.length; Z++) G[Z - 1] = arguments[Z];
        var Y = (Q = vk9.popScheduler(G)) !== null && Q !== void 0 ? Q : Tk9.asyncScheduler,
            J = (B = G[0]) !== null && B !== void 0 ? B : null,
            X = G[1] || 1 / 0;
        return Sk9.operate(function(I, W) {
            var K = [],
                V = !1,
                H = function(z) {
                    var {
                        window: $,
                        subs: L
                    } = z;
                    $.complete(), L.unsubscribe(), yk9.arrRemove(K, z), V && D()
                },
                D = function() {
                    if (K) {
                        var z = new Pk9.Subscription;
                        W.add(z);
                        var $ = new jk9.Subject,
                            L = {
                                window: $,
                                subs: z,
                                seen: 0
                            };
                        K.push(L), W.next($.asObservable()), qu0.executeSchedule(z, Y, function() {
                            return H(L)
                        }, A)
                    }
                };
            if (J !== null && J >= 0) qu0.executeSchedule(W, Y, D, J, !0);
            else V = !0;
            D();
            var F = function(z) {
                    return K.slice().forEach(z)
                },
                E = function(z) {
                    F(function($) {
                        var L = $.window;
                        return z(L)
                    }), z(W), W.unsubscribe()
                };
            return I.subscribe(xk9.createOperatorSubscriber(W, function(z) {
                    F(function($) {
                        $.window.next(z), X <= ++$.seen && H($)
                    })
                }, function() {
                    return E(function(z) {
                        return z.complete()
                    })
                }, function(z) {
                    return E(function($) {
                        return $.error(z)
                    })
                })),
                function() {
                    K = null
                }
        })
    }
    Nu0.windowTime = kk9
});
