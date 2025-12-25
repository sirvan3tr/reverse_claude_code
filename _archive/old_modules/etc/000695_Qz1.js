var Qz1 = U((Av0) => {
    Object.defineProperty(Av0, "__esModule", {
        value: !0
    });
    Av0.scheduleIterable = void 0;
    var eO9 = JZ(),
        AM9 = rE1(),
        QM9 = vG(),
        ey0 = cf();

    function BM9(A, Q) {
        return new eO9.Observable(function(B) {
            var G;
            return ey0.executeSchedule(B, Q, function() {
                    G = A[AM9.iterator](), ey0.executeSchedule(B, Q, function() {
                        var Z, Y, J;
                        try {
                            Z = G.next(), Y = Z.value, J = Z.done
                        } catch (X) {
                            B.error(X);
                            return
                        }
                        if (J) B.complete();
                        else B.next(Y)
                    }, 0, !0)
                }),
                function() {
                    return QM9.isFunction(G === null || G === void 0 ? void 0 : G.return) && G.return()
                }
        })
    }
    Av0.scheduleIterable = BM9
});
