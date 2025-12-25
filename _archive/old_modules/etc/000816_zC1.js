var zC1 = U((Jg0) => {
    Object.defineProperty(Jg0, "__esModule", {
        value: !0
    });
    Jg0.repeatWhen = void 0;
    var _y9 = D8(),
        jy9 = cD(),
        Ty9 = L2(),
        Yg0 = H9();

    function Py9(A) {
        return Ty9.operate(function(Q, B) {
            var G, Z = !1,
                Y, J = !1,
                X = !1,
                I = function() {
                    return X && J && (B.complete(), !0)
                },
                W = function() {
                    if (!Y) Y = new jy9.Subject, _y9.innerFrom(A(Y)).subscribe(Yg0.createOperatorSubscriber(B, function() {
                        if (G) K();
                        else Z = !0
                    }, function() {
                        J = !0, I()
                    }));
                    return Y
                },
                K = function() {
                    if (X = !1, G = Q.subscribe(Yg0.createOperatorSubscriber(B, void 0, function() {
                            X = !0, !I() && W().next()
                        })), Z) G.unsubscribe(), G = null, Z = !1, K()
                };
            K()
        })
    }
    Jg0.repeatWhen = Py9
});
