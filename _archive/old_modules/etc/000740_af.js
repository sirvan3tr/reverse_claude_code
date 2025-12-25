var af = U((Xb0) => {
    Object.defineProperty(Xb0, "__esModule", {
        value: !0
    });
    Xb0.filter = void 0;
    var Dj9 = L2(),
        Fj9 = H9();

    function Ej9(A, Q) {
        return Dj9.operate(function(B, G) {
            var Z = 0;
            B.subscribe(Fj9.createOperatorSubscriber(G, function(Y) {
                return A.call(Q, Y, Z++) && G.next(Y)
            }))
        })
    }
    Xb0.filter = Ej9
});
