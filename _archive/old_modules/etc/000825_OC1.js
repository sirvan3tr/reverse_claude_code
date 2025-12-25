var OC1 = U((jg0) => {
    Object.defineProperty(jg0, "__esModule", {
        value: !0
    });
    jg0.single = void 0;
    var Wv9 = Jc(),
        Kv9 = Xz1(),
        Vv9 = Jz1(),
        Hv9 = L2(),
        Dv9 = H9();

    function Fv9(A) {
        return Hv9.operate(function(Q, B) {
            var G = !1,
                Z, Y = !1,
                J = 0;
            Q.subscribe(Dv9.createOperatorSubscriber(B, function(X) {
                if (Y = !0, !A || A(X, J++, Q)) G && B.error(new Kv9.SequenceError("Too many matching values")), G = !0, Z = X
            }, function() {
                if (G) B.next(Z), B.complete();
                else B.error(Y ? new Vv9.NotFoundError("No matching values") : new Wv9.EmptyError)
            }))
        })
    }
    jg0.single = Fv9
});
