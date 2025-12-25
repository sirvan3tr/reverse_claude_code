var C3A = U((pg0) => {
    Object.defineProperty(pg0, "__esModule", {
        value: !0
    });
    pg0.switchMap = void 0;
    var Sv9 = D8(),
        xv9 = L2(),
        dg0 = H9();

    function yv9(A, Q) {
        return xv9.operate(function(B, G) {
            var Z = null,
                Y = 0,
                J = !1,
                X = function() {
                    return J && !Z && G.complete()
                };
            B.subscribe(dg0.createOperatorSubscriber(G, function(I) {
                Z === null || Z === void 0 || Z.unsubscribe();
                var W = 0,
                    K = Y++;
                Sv9.innerFrom(A(I, K)).subscribe(Z = dg0.createOperatorSubscriber(G, function(V) {
                    return G.next(Q ? Q(I, V, K, W++) : V)
                }, function() {
                    Z = null, X()
                }))
            }, function() {
                J = !0, X()
            }))
        })
    }
    pg0.switchMap = yv9
});
