var EC1 = U((Gg0) => {
    Object.defineProperty(Gg0, "__esModule", {
        value: !0
    });
    Gg0.repeat = void 0;
    var Ny9 = Wj(),
        Ly9 = L2(),
        Bg0 = H9(),
        Oy9 = D8(),
        My9 = Kc();

    function Ry9(A) {
        var Q, B = 1 / 0,
            G;
        if (A != null)
            if (typeof A === "object") Q = A.count, B = Q === void 0 ? 1 / 0 : Q, G = A.delay;
            else B = A;
        return B <= 0 ? function() {
            return Ny9.EMPTY
        } : Ly9.operate(function(Z, Y) {
            var J = 0,
                X, I = function() {
                    if (X === null || X === void 0 || X.unsubscribe(), X = null, G != null) {
                        var K = typeof G === "number" ? My9.timer(G) : Oy9.innerFrom(G(J)),
                            V = Bg0.createOperatorSubscriber(Y, function() {
                                V.unsubscribe(), W()
                            });
                        K.subscribe(V)
                    } else W()
                },
                W = function() {
                    var K = !1;
                    if (X = Z.subscribe(Bg0.createOperatorSubscriber(Y, void 0, function() {
                            if (++J < B)
                                if (X) I();
                                else K = !0;
                            else Y.complete()
                        })), K) I()
                };
            W()
        })
    }
    Gg0.repeat = Ry9
});
