var WC1 = U((ph0) => {
    Object.defineProperty(ph0, "__esModule", {
        value: !0
    });
    ph0.pairwise = void 0;
    var tx9 = L2(),
        ex9 = H9();

    function Ay9() {
        return tx9.operate(function(A, Q) {
            var B, G = !1;
            A.subscribe(ex9.createOperatorSubscriber(Q, function(Z) {
                var Y = B;
                B = Z, G && Q.next([Y, Z]), G = !0
            }))
        })
    }
    ph0.pairwise = Ay9
});
