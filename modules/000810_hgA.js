var hgA = U((Eg0) => {
    Object.defineProperty(Eg0, "__esModule", {
        value: !0
    });
    Eg0.sample = void 0;
    var uy9 = D8(),
        my9 = L2(),
        dy9 = dD(),
        Fg0 = H9();

    function py9(A) {
        return my9.operate(function(Q, B) {
            var G = !1,
                Z = null;
            Q.subscribe(Fg0.createOperatorSubscriber(B, function(Y) {
                G = !0, Z = Y
            })), uy9.innerFrom(A).subscribe(Fg0.createOperatorSubscriber(B, function() {
                if (G) {
                    G = !1;
                    var Y = Z;
                    Z = null, B.next(Y)
                }
            }, dy9.noop))
        })
    }
    Eg0.sample = py9
});
