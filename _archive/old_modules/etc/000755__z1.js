var _z1 = U((pb0) => {
    Object.defineProperty(pb0, "__esModule", {
        value: !0
    });
    pb0.scanInternals = void 0;
    var wT9 = H9();

    function qT9(A, Q, B, G, Z) {
        return function(Y, J) {
            var X = B,
                I = Q,
                W = 0;
            Y.subscribe(wT9.createOperatorSubscriber(J, function(K) {
                var V = W++;
                I = X ? A(I, K, V) : (X = !0, K), G && J.next(I)
            }, Z && function() {
                X && J.next(I), J.complete()
            }))
        }
    }
    pb0.scanInternals = qT9
});
