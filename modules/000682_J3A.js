var J3A = U((dy0) => {
    Object.defineProperty(dy0, "__esModule", {
        value: !0
    });
    dy0.subscribeOn = void 0;
    var mO9 = L2();

    function dO9(A, Q) {
        if (Q === void 0) Q = 0;
        return mO9.operate(function(B, G) {
            G.add(A.schedule(function() {
                return B.subscribe(G)
            }, Q))
        })
    }
    dy0.subscribeOn = dO9
});
