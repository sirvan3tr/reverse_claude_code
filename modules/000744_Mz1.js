var Mz1 = U((hb0) => {
    Object.defineProperty(hb0, "__esModule", {
        value: !0
    });
    hb0.bufferWhen = void 0;
    var DT9 = L2(),
        FT9 = dD(),
        fb0 = H9(),
        ET9 = D8();

    function zT9(A) {
        return DT9.operate(function(Q, B) {
            var G = null,
                Z = null,
                Y = function() {
                    Z === null || Z === void 0 || Z.unsubscribe();
                    var J = G;
                    G = [], J && B.next(J), ET9.innerFrom(A()).subscribe(Z = fb0.createOperatorSubscriber(B, Y, FT9.noop))
                };
            Y(), Q.subscribe(fb0.createOperatorSubscriber(B, function(J) {
                return G === null || G === void 0 ? void 0 : G.push(J)
            }, function() {
                G && B.next(G), B.complete()
            }, void 0, function() {
                return G = Z = null
            }))
        })
    }
    hb0.bufferWhen = zT9
});
