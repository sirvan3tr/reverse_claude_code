var fz1 = U((wf0) => {
    Object.defineProperty(wf0, "__esModule", {
        value: !0
    });
    wf0.debounceTime = void 0;
    var OP9 = WU(),
        MP9 = L2(),
        RP9 = H9();

    function _P9(A, Q) {
        if (Q === void 0) Q = OP9.asyncScheduler;
        return MP9.operate(function(B, G) {
            var Z = null,
                Y = null,
                J = null,
                X = function() {
                    if (Z) {
                        Z.unsubscribe(), Z = null;
                        var W = Y;
                        Y = null, G.next(W)
                    }
                };

            function I() {
                var W = J + A,
                    K = Q.now();
                if (K < W) {
                    Z = this.schedule(void 0, W - K), G.add(Z);
                    return
                }
                X()
            }
            B.subscribe(RP9.createOperatorSubscriber(G, function(W) {
                if (Y = W, J = Q.now(), !Z) Z = Q.schedule(I, A), G.add(Z)
            }, function() {
                X(), G.complete()
            }, void 0, function() {
                Y = Z = null
            }))
        })
    }
    wf0.debounceTime = _P9
});
