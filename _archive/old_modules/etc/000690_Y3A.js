var Y3A = U((uy0) => {
    Object.defineProperty(uy0, "__esModule", {
        value: !0
    });
    uy0.observeOn = void 0;
    var Az1 = cf(),
        hO9 = L2(),
        gO9 = H9();

    function uO9(A, Q) {
        if (Q === void 0) Q = 0;
        return hO9.operate(function(B, G) {
            B.subscribe(gO9.createOperatorSubscriber(G, function(Z) {
                return Az1.executeSchedule(G, A, function() {
                    return G.next(Z)
                }, Q)
            }, function() {
                return Az1.executeSchedule(G, A, function() {
                    return G.complete()
                }, Q)
            }, function(Z) {
                return Az1.executeSchedule(G, A, function() {
                    return G.error(Z)
                }, Q)
            }))
        })
    }
    uy0.observeOn = uO9
});
