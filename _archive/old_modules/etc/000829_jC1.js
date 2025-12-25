var jC1 = U((fg0) => {
    Object.defineProperty(fg0, "__esModule", {
        value: !0
    });
    fg0.skipWhile = void 0;
    var Mv9 = L2(),
        Rv9 = H9();

    function _v9(A) {
        return Mv9.operate(function(Q, B) {
            var G = !1,
                Z = 0;
            Q.subscribe(Rv9.createOperatorSubscriber(B, function(Y) {
                return (G || (G = !A(Y, Z++))) && B.next(Y)
            }))
        })
    }
    fg0.skipWhile = _v9
});
