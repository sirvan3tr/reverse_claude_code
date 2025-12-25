var RC1 = U((xg0) => {
    Object.defineProperty(xg0, "__esModule", {
        value: !0
    });
    xg0.skipLast = void 0;
    var Cv9 = pD(),
        $v9 = L2(),
        Uv9 = H9();

    function wv9(A) {
        return A <= 0 ? Cv9.identity : $v9.operate(function(Q, B) {
            var G = Array(A),
                Z = 0;
            return Q.subscribe(Uv9.createOperatorSubscriber(B, function(Y) {
                    var J = Z++;
                    if (J < A) G[J] = Y;
                    else {
                        var X = J % A,
                            I = G[X];
                        G[X] = Y, B.next(I)
                    }
                })),
                function() {
                    G = null
                }
        })
    }
    xg0.skipLast = wv9
});
