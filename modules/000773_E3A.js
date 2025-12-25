var E3A = U((lf0) => {
    Object.defineProperty(lf0, "__esModule", {
        value: !0
    });
    lf0.throwIfEmpty = void 0;
    var VS9 = Jc(),
        HS9 = L2(),
        DS9 = H9();

    function FS9(A) {
        if (A === void 0) A = ES9;
        return HS9.operate(function(Q, B) {
            var G = !1;
            Q.subscribe(DS9.createOperatorSubscriber(B, function(Z) {
                G = !0, B.next(Z)
            }, function() {
                return G ? B.complete() : B.error(A())
            }))
        })
    }
    lf0.throwIfEmpty = FS9;

    function ES9() {
        return new VS9.EmptyError
    }
});
