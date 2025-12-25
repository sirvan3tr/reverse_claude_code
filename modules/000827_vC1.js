var vC1 = U((Au0) => {
    Object.defineProperty(Au0, "__esModule", {
        value: !0
    });
    Au0.takeWhile = void 0;
    var nv9 = L2(),
        av9 = H9();

    function ov9(A, Q) {
        if (Q === void 0) Q = !1;
        return nv9.operate(function(B, G) {
            var Z = 0;
            B.subscribe(av9.createOperatorSubscriber(G, function(Y) {
                var J = A(Y, Z++);
                (J || Q) && G.next(Y), !J && G.complete()
            }))
        })
    }
    Au0.takeWhile = ov9
});
