var mz1 = U((pf0) => {
    Object.defineProperty(pf0, "__esModule", {
        value: !0
    });
    pf0.distinctUntilKeyChanged = void 0;
    var WS9 = xgA();

    function KS9(A, Q) {
        return WS9.distinctUntilChanged(function(B, G) {
            return Q ? Q(B[A], G[A]) : B[A] === G[A]
        })
    }
    pf0.distinctUntilKeyChanged = KS9
});
