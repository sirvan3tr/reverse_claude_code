var D3A = U((Nf0) => {
    Object.defineProperty(Nf0, "__esModule", {
        value: !0
    });
    Nf0.defaultIfEmpty = void 0;
    var jP9 = L2(),
        TP9 = H9();

    function PP9(A) {
        return jP9.operate(function(Q, B) {
            var G = !1;
            Q.subscribe(TP9.createOperatorSubscriber(B, function(Z) {
                G = !0, B.next(Z)
            }, function() {
                if (!G) B.next(A);
                B.complete()
            }))
        })
    }
    Nf0.defaultIfEmpty = PP9
});
