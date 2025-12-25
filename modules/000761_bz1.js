var bz1 = U(($f0) => {
    Object.defineProperty($f0, "__esModule", {
        value: !0
    });
    $f0.debounce = void 0;
    var wP9 = L2(),
        qP9 = dD(),
        Cf0 = H9(),
        NP9 = D8();

    function LP9(A) {
        return wP9.operate(function(Q, B) {
            var G = !1,
                Z = null,
                Y = null,
                J = function() {
                    if (Y === null || Y === void 0 || Y.unsubscribe(), Y = null, G) {
                        G = !1;
                        var X = Z;
                        Z = null, B.next(X)
                    }
                };
            Q.subscribe(Cf0.createOperatorSubscriber(B, function(X) {
                Y === null || Y === void 0 || Y.unsubscribe(), G = !0, Z = X, Y = Cf0.createOperatorSubscriber(B, J, qP9.noop), NP9.innerFrom(A(X)).subscribe(Y)
            }, function() {
                J(), B.complete()
            }, void 0, function() {
                Z = Y = null
            }))
        })
    }
    $f0.debounce = LP9
});
