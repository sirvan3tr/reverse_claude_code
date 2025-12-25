var F3A = U((Of0) => {
    Object.defineProperty(Of0, "__esModule", {
        value: !0
    });
    Of0.take = void 0;
    var SP9 = Wj(),
        xP9 = L2(),
        yP9 = H9();

    function vP9(A) {
        return A <= 0 ? function() {
            return SP9.EMPTY
        } : xP9.operate(function(Q, B) {
            var G = 0;
            Q.subscribe(yP9.createOperatorSubscriber(B, function(Z) {
                if (++G <= A) {
                    if (B.next(Z), A <= G) B.complete()
                }
            }))
        })
    }
    Of0.take = vP9
});
