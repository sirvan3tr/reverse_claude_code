var xgA = U((mf0) => {
    Object.defineProperty(mf0, "__esModule", {
        value: !0
    });
    mf0.distinctUntilChanged = void 0;
    var ZS9 = pD(),
        YS9 = L2(),
        JS9 = H9();

    function XS9(A, Q) {
        if (Q === void 0) Q = ZS9.identity;
        return A = A !== null && A !== void 0 ? A : IS9, YS9.operate(function(B, G) {
            var Z, Y = !0;
            B.subscribe(JS9.createOperatorSubscriber(G, function(J) {
                var X = Q(J);
                if (Y || !A(Z, X)) Y = !1, Z = X, G.next(J)
            }))
        })
    }
    mf0.distinctUntilChanged = XS9;

    function IS9(A, Q) {
        return A === Q
    }
});
