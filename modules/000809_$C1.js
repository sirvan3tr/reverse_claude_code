var $C1 = U((Hg0) => {
    Object.defineProperty(Hg0, "__esModule", {
        value: !0
    });
    Hg0.retryWhen = void 0;
    var by9 = D8(),
        fy9 = cD(),
        hy9 = L2(),
        Vg0 = H9();

    function gy9(A) {
        return hy9.operate(function(Q, B) {
            var G, Z = !1,
                Y, J = function() {
                    if (G = Q.subscribe(Vg0.createOperatorSubscriber(B, void 0, void 0, function(X) {
                            if (!Y) Y = new fy9.Subject, by9.innerFrom(A(Y)).subscribe(Vg0.createOperatorSubscriber(B, function() {
                                return G ? J() : Z = !0
                            }));
                            if (Y) Y.next(X)
                        })), Z) G.unsubscribe(), G = null, Z = !1, J()
                };
            J()
        })
    }
    Hg0.retryWhen = gy9
});
