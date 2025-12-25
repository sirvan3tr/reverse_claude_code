var Wz1 = U((Wc) => {
    var FR9 = Wc && Wc.__read || function(A, Q) {
            var B = typeof Symbol === "function" && A[Symbol.iterator];
            if (!B) return A;
            var G = B.call(A),
                Z, Y = [],
                J;
            try {
                while ((Q === void 0 || Q-- > 0) && !(Z = G.next()).done) Y.push(Z.value)
            } catch (X) {
                J = {
                    error: X
                }
            } finally {
                try {
                    if (Z && !Z.done && (B = G.return)) B.call(G)
                } finally {
                    if (J) throw J.error
                }
            }
            return Y
        },
        lv0 = Wc && Wc.__spreadArray || function(A, Q) {
            for (var B = 0, G = Q.length, Z = A.length; B < G; B++, Z++) A[Z] = Q[B];
            return A
        };
    Object.defineProperty(Wc, "__esModule", {
        value: !0
    });
    Wc.bindCallbackInternals = void 0;
    var ER9 = mEA(),
        zR9 = JZ(),
        CR9 = J3A(),
        $R9 = Ic(),
        UR9 = Y3A(),
        wR9 = EgA();

    function Iz1(A, Q, B, G) {
        if (B)
            if (ER9.isScheduler(B)) G = B;
            else return function() {
                var Z = [];
                for (var Y = 0; Y < arguments.length; Y++) Z[Y] = arguments[Y];
                return Iz1(A, Q, G).apply(this, Z).pipe($R9.mapOneOrManyArgs(B))
            };
        if (G) return function() {
            var Z = [];
            for (var Y = 0; Y < arguments.length; Y++) Z[Y] = arguments[Y];
            return Iz1(A, Q).apply(this, Z).pipe(CR9.subscribeOn(G), UR9.observeOn(G))
        };
        return function() {
            var Z = this,
                Y = [];
            for (var J = 0; J < arguments.length; J++) Y[J] = arguments[J];
            var X = new wR9.AsyncSubject,
                I = !0;
            return new zR9.Observable(function(W) {
                var K = X.subscribe(W);
                if (I) {
                    I = !1;
                    var V = !1,
                        H = !1;
                    if (Q.apply(Z, lv0(lv0([], FR9(Y)), [function() {
                            var D = [];
                            for (var F = 0; F < arguments.length; F++) D[F] = arguments[F];
                            if (A) {
                                var E = D.shift();
                                if (E != null) {
                                    X.error(E);
                                    return
                                }
                            }
                            if (X.next(1 < D.length ? D : D[0]), H = !0, V) X.complete()
                        }])), H) X.complete();
                    V = !0
                }
                return K
            })
        }
    }
    Wc.bindCallbackInternals = Iz1
});
