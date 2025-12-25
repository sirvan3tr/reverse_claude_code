var cz1 = U((rf0) => {
    Object.defineProperty(rf0, "__esModule", {
        value: !0
    });
    rf0.every = void 0;
    var RS9 = L2(),
        _S9 = H9();

    function jS9(A, Q) {
        return RS9.operate(function(B, G) {
            var Z = 0;
            B.subscribe(_S9.createOperatorSubscriber(G, function(Y) {
                if (!A.call(Q, Y, Z++, B)) G.next(!1), G.complete()
            }, function() {
                G.next(!0), G.complete()
            }))
        })
    }
    rf0.every = jS9
});
