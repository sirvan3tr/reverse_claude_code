var NgA = U((Xk0) => {
    Object.defineProperty(Xk0, "__esModule", {
        value: !0
    });
    Xk0.combineLatestInit = Xk0.combineLatest = void 0;
    var xR9 = JZ(),
        yR9 = Kz1(),
        Zk0 = lf(),
        Yk0 = pD(),
        vR9 = Ic(),
        Bk0 = KU(),
        kR9 = Vz1(),
        bR9 = H9(),
        fR9 = cf();

    function hR9() {
        var A = [];
        for (var Q = 0; Q < arguments.length; Q++) A[Q] = arguments[Q];
        var B = Bk0.popScheduler(A),
            G = Bk0.popResultSelector(A),
            Z = yR9.argsArgArrayOrObject(A),
            Y = Z.args,
            J = Z.keys;
        if (Y.length === 0) return Zk0.from([], B);
        var X = new xR9.Observable(Jk0(Y, B, J ? function(I) {
            return kR9.createObject(J, I)
        } : Yk0.identity));
        return G ? X.pipe(vR9.mapOneOrManyArgs(G)) : X
    }
    Xk0.combineLatest = hR9;

    function Jk0(A, Q, B) {
        if (B === void 0) B = Yk0.identity;
        return function(G) {
            Gk0(Q, function() {
                var Z = A.length,
                    Y = Array(Z),
                    J = Z,
                    X = Z,
                    I = function(K) {
                        Gk0(Q, function() {
                            var V = Zk0.from(A[K], Q),
                                H = !1;
                            V.subscribe(bR9.createOperatorSubscriber(G, function(D) {
                                if (Y[K] = D, !H) H = !0, X--;
                                if (!X) G.next(B(Y.slice()))
                            }, function() {
                                if (!--J) G.complete()
                            }))
                        }, G)
                    };
                for (var W = 0; W < Z; W++) I(W)
            }, G)
        }
    }
    Xk0.combineLatestInit = Jk0;

    function Gk0(A, Q, B) {
        if (A) fR9.executeSchedule(B, A, Q);
        else Q()
    }
});
