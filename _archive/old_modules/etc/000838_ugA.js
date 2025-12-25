var ugA = U((Yu0) => {
    Object.defineProperty(Yu0, "__esModule", {
        value: !0
    });
    Yu0.throttle = void 0;
    var Qk9 = L2(),
        Zu0 = H9(),
        Bk9 = D8();

    function Gk9(A, Q) {
        return Qk9.operate(function(B, G) {
            var Z = Q !== null && Q !== void 0 ? Q : {},
                Y = Z.leading,
                J = Y === void 0 ? !0 : Y,
                X = Z.trailing,
                I = X === void 0 ? !1 : X,
                W = !1,
                K = null,
                V = null,
                H = !1,
                D = function() {
                    if (V === null || V === void 0 || V.unsubscribe(), V = null, I) z(), H && G.complete()
                },
                F = function() {
                    V = null, H && G.complete()
                },
                E = function($) {
                    return V = Bk9.innerFrom(A($)).subscribe(Zu0.createOperatorSubscriber(G, D, F))
                },
                z = function() {
                    if (W) {
                        W = !1;
                        var $ = K;
                        K = null, G.next($), !H && E($)
                    }
                };
            B.subscribe(Zu0.createOperatorSubscriber(G, function($) {
                W = !0, K = $, !(V && !V.closed) && (J ? z() : E($))
            }, function() {
                H = !0, !(I && W && V && !V.closed) && G.complete()
            }))
        })
    }
    Yu0.throttle = Gk9
});
