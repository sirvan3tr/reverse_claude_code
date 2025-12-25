var jk0 = U((Rk0) => {
    Object.defineProperty(Rk0, "__esModule", {
        value: !0
    });
    Rk0.forkJoin = void 0;
    var V_9 = JZ(),
        H_9 = Kz1(),
        D_9 = D8(),
        F_9 = KU(),
        E_9 = H9(),
        z_9 = Ic(),
        C_9 = Vz1();

    function $_9() {
        var A = [];
        for (var Q = 0; Q < arguments.length; Q++) A[Q] = arguments[Q];
        var B = F_9.popResultSelector(A),
            G = H_9.argsArgArrayOrObject(A),
            Z = G.args,
            Y = G.keys,
            J = new V_9.Observable(function(X) {
                var I = Z.length;
                if (!I) {
                    X.complete();
                    return
                }
                var W = Array(I),
                    K = I,
                    V = I,
                    H = function(F) {
                        var E = !1;
                        D_9.innerFrom(Z[F]).subscribe(E_9.createOperatorSubscriber(X, function(z) {
                            if (!E) E = !0, V--;
                            W[F] = z
                        }, function() {
                            return K--
                        }, void 0, function() {
                            if (!K || !E) {
                                if (!V) X.next(Y ? C_9.createObject(Y, W) : W);
                                X.complete()
                            }
                        }))
                    };
                for (var D = 0; D < I; D++) H(D)
            });
        return B ? J.pipe(z_9.mapOneOrManyArgs(B)) : J
    }
    Rk0.forkJoin = $_9
});
