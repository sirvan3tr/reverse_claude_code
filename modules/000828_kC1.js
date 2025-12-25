var kC1 = U((Bu0) => {
    Object.defineProperty(Bu0, "__esModule", {
        value: !0
    });
    Bu0.tap = void 0;
    var rv9 = vG(),
        sv9 = L2(),
        tv9 = H9(),
        ev9 = pD();

    function Ak9(A, Q, B) {
        var G = rv9.isFunction(A) || Q || B ? {
            next: A,
            error: Q,
            complete: B
        } : A;
        return G ? sv9.operate(function(Z, Y) {
            var J;
            (J = G.subscribe) === null || J === void 0 || J.call(G);
            var X = !0;
            Z.subscribe(tv9.createOperatorSubscriber(Y, function(I) {
                var W;
                (W = G.next) === null || W === void 0 || W.call(G, I), Y.next(I)
            }, function() {
                var I;
                X = !1, (I = G.complete) === null || I === void 0 || I.call(G), Y.complete()
            }, function(I) {
                var W;
                X = !1, (W = G.error) === null || W === void 0 || W.call(G, I), Y.error(I)
            }, function() {
                var I, W;
                if (X)(I = G.unsubscribe) === null || I === void 0 || I.call(G);
                (W = G.finalize) === null || W === void 0 || W.call(G)
            }))
        }) : ev9.identity
    }
    Bu0.tap = Ak9
});
