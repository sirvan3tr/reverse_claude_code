var uC1 = U(($u0) => {
    Object.defineProperty($u0, "__esModule", {
        value: !0
    });
    $u0.window = void 0;
    var zu0 = cD(),
        wk9 = L2(),
        Cu0 = H9(),
        qk9 = dD(),
        Nk9 = D8();

    function Lk9(A) {
        return wk9.operate(function(Q, B) {
            var G = new zu0.Subject;
            B.next(G.asObservable());
            var Z = function(Y) {
                G.error(Y), B.error(Y)
            };
            return Q.subscribe(Cu0.createOperatorSubscriber(B, function(Y) {
                    return G === null || G === void 0 ? void 0 : G.next(Y)
                }, function() {
                    G.complete(), B.complete()
                }, Z)), Nk9.innerFrom(A).subscribe(Cu0.createOperatorSubscriber(B, function() {
                    G.complete(), B.next(G = new zu0.Subject)
                }, qk9.noop, Z)),
                function() {
                    G === null || G === void 0 || G.unsubscribe(), G = null
                }
        })
    }
    $u0.window = Lk9
});
