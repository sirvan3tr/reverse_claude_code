var Uz1 = U((xb0) => {
    Object.defineProperty(xb0, "__esModule", {
        value: !0
    });
    xb0.buffer = void 0;
    var ij9 = L2(),
        nj9 = dD(),
        Sb0 = H9(),
        aj9 = D8();

    function oj9(A) {
        return ij9.operate(function(Q, B) {
            var G = [];
            return Q.subscribe(Sb0.createOperatorSubscriber(B, function(Z) {
                    return G.push(Z)
                }, function() {
                    B.next(G), B.complete()
                })), aj9.innerFrom(A).subscribe(Sb0.createOperatorSubscriber(B, function() {
                    var Z = G;
                    G = [], B.next(Z)
                }, nj9.noop)),
                function() {
                    G = null
                }
        })
    }
    xb0.buffer = oj9
});
