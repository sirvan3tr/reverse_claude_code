var uz1 = U((gf0) => {
    Object.defineProperty(gf0, "__esModule", {
        value: !0
    });
    gf0.distinct = void 0;
    var AS9 = L2(),
        hf0 = H9(),
        QS9 = dD(),
        BS9 = D8();

    function GS9(A, Q) {
        return AS9.operate(function(B, G) {
            var Z = new Set;
            B.subscribe(hf0.createOperatorSubscriber(G, function(Y) {
                var J = A ? A(Y) : Y;
                if (!Z.has(J)) Z.add(J), G.next(Y)
            })), Q && BS9.innerFrom(Q).subscribe(hf0.createOperatorSubscriber(G, function() {
                return Z.clear()
            }, QS9.noop))
        })
    }
    gf0.distinct = GS9
});
