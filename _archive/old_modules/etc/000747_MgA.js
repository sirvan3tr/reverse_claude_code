var MgA = U((_b0) => {
    Object.defineProperty(_b0, "__esModule", {
        value: !0
    });
    _b0.audit = void 0;
    var gj9 = L2(),
        uj9 = D8(),
        Rb0 = H9();

    function mj9(A) {
        return gj9.operate(function(Q, B) {
            var G = !1,
                Z = null,
                Y = null,
                J = !1,
                X = function() {
                    if (Y === null || Y === void 0 || Y.unsubscribe(), Y = null, G) {
                        G = !1;
                        var W = Z;
                        Z = null, B.next(W)
                    }
                    J && B.complete()
                },
                I = function() {
                    Y = null, J && B.complete()
                };
            Q.subscribe(Rb0.createOperatorSubscriber(B, function(W) {
                if (G = !0, Z = W, !Y) uj9.innerFrom(A(W)).subscribe(Y = Rb0.createOperatorSubscriber(B, X, I))
            }, function() {
                J = !0, (!G || !Y || Y.closed) && B.complete()
            }))
        })
    }
    _b0.audit = mj9
});
