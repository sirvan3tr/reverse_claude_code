var lC1 = U((_u0) => {
    Object.defineProperty(_u0, "__esModule", {
        value: !0
    });
    _u0.windowWhen = void 0;
    var dk9 = cD(),
        pk9 = L2(),
        Ru0 = H9(),
        ck9 = D8();

    function lk9(A) {
        return pk9.operate(function(Q, B) {
            var G, Z, Y = function(X) {
                    G.error(X), B.error(X)
                },
                J = function() {
                    Z === null || Z === void 0 || Z.unsubscribe(), G === null || G === void 0 || G.complete(), G = new dk9.Subject, B.next(G.asObservable());
                    var X;
                    try {
                        X = ck9.innerFrom(A())
                    } catch (I) {
                        Y(I);
                        return
                    }
                    X.subscribe(Z = Ru0.createOperatorSubscriber(B, J, J, Y))
                };
            J(), Q.subscribe(Ru0.createOperatorSubscriber(B, function(X) {
                return G.next(X)
            }, function() {
                G.complete(), B.complete()
            }, Y, function() {
                Z === null || Z === void 0 || Z.unsubscribe(), G = null
            }))
        })
    }
    _u0.windowWhen = lk9
});
