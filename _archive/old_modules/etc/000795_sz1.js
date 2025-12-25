var sz1 = U((qh0) => {
    Object.defineProperty(qh0, "__esModule", {
        value: !0
    });
    qh0.isEmpty = void 0;
    var Yx9 = L2(),
        Jx9 = H9();

    function Xx9() {
        return Yx9.operate(function(A, Q) {
            A.subscribe(Jx9.createOperatorSubscriber(Q, function() {
                Q.next(!1), Q.complete()
            }, function() {
                Q.next(!0), Q.complete()
            }))
        })
    }
    qh0.isEmpty = Xx9
});
