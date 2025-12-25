var nf = U((pv0) => {
    Object.defineProperty(pv0, "__esModule", {
        value: !0
    });
    pv0.map = void 0;
    var YR9 = L2(),
        JR9 = H9();

    function XR9(A, Q) {
        return YR9.operate(function(B, G) {
            var Z = 0;
            B.subscribe(JR9.createOperatorSubscriber(G, function(Y) {
                G.next(A.call(Q, Y, Z++))
            }))
        })
    }
    pv0.map = XR9
});
