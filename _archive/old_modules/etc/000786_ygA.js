var ygA = U((Qh0) => {
    Object.defineProperty(Qh0, "__esModule", {
        value: !0
    });
    Qh0.exhaustMap = void 0;
    var TS9 = nf(),
        tf0 = D8(),
        PS9 = L2(),
        ef0 = H9();

    function Ah0(A, Q) {
        if (Q) return function(B) {
            return B.pipe(Ah0(function(G, Z) {
                return tf0.innerFrom(A(G, Z)).pipe(TS9.map(function(Y, J) {
                    return Q(G, Y, Z, J)
                }))
            }))
        };
        return PS9.operate(function(B, G) {
            var Z = 0,
                Y = null,
                J = !1;
            B.subscribe(ef0.createOperatorSubscriber(G, function(X) {
                if (!Y) Y = ef0.createOperatorSubscriber(G, void 0, function() {
                    Y = null, J && G.complete()
                }), tf0.innerFrom(A(X, Z++)).subscribe(Y)
            }, function() {
                J = !0, !Y && G.complete()
            }))
        })
    }
    Qh0.exhaustMap = Ah0
});
