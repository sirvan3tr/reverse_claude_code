var gz1 = U((bf0) => {
    Object.defineProperty(bf0, "__esModule", {
        value: !0
    });
    bf0.dematerialize = void 0;
    var rP9 = wgA(),
        sP9 = L2(),
        tP9 = H9();

    function eP9() {
        return sP9.operate(function(A, Q) {
            A.subscribe(tP9.createOperatorSubscriber(Q, function(B) {
                return rP9.observeNotification(B, Q)
            }))
        })
    }
    bf0.dematerialize = eP9
});
