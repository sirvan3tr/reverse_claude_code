var ggA = U((wc) => {
    var Qv9 = wc && wc.__read || function(A, Q) {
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
        Bv9 = wc && wc.__spreadArray || function(A, Q) {
            for (var B = 0, G = Q.length, Z = A.length; B < G; B++, Z++) A[Z] = Q[B];
            return A
        };
    Object.defineProperty(wc, "__esModule", {
        value: !0
    });
    wc.share = void 0;
    var Og0 = D8(),
        Gv9 = cD(),
        Mg0 = m8A(),
        Zv9 = L2();

    function Yv9(A) {
        if (A === void 0) A = {};
        var Q = A.connector,
            B = Q === void 0 ? function() {
                return new Gv9.Subject
            } : Q,
            G = A.resetOnError,
            Z = G === void 0 ? !0 : G,
            Y = A.resetOnComplete,
            J = Y === void 0 ? !0 : Y,
            X = A.resetOnRefCountZero,
            I = X === void 0 ? !0 : X;
        return function(W) {
            var K, V, H, D = 0,
                F = !1,
                E = !1,
                z = function() {
                    V === null || V === void 0 || V.unsubscribe(), V = void 0
                },
                $ = function() {
                    z(), K = H = void 0, F = E = !1
                },
                L = function() {
                    var N = K;
                    $(), N === null || N === void 0 || N.unsubscribe()
                };
            return Zv9.operate(function(N, M) {
                if (D++, !E && !F) z();
                var R = H = H !== null && H !== void 0 ? H : B();
                if (M.add(function() {
                        if (D--, D === 0 && !E && !F) V = NC1(L, I)
                    }), R.subscribe(M), !K && D > 0) K = new Mg0.SafeSubscriber({
                    next: function(j) {
                        return R.next(j)
                    },
                    error: function(j) {
                        E = !0, z(), V = NC1($, Z, j), R.error(j)
                    },
                    complete: function() {
                        F = !0, z(), V = NC1($, J), R.complete()
                    }
                }), Og0.innerFrom(N).subscribe(K)
            })(W)
        }
    }
    wc.share = Yv9;

    function NC1(A, Q) {
        var B = [];
        for (var G = 2; G < arguments.length; G++) B[G - 2] = arguments[G];
        if (Q === !0) {
            A();
            return
        }
        if (Q === !1) return;
        var Z = new Mg0.SafeSubscriber({
            next: function() {
                Z.unsubscribe(), A()
            }
        });
        return Og0.innerFrom(Q.apply(void 0, Bv9([], Qv9(B)))).subscribe(Z)
    }
});
