var Pz1 = U((Hc) => {
    var Qf0 = Hc && Hc.__read || function(A, Q) {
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
        Bf0 = Hc && Hc.__spreadArray || function(A, Q) {
            for (var B = 0, G = Q.length, Z = A.length; B < G; B++, Z++) A[Z] = Q[B];
            return A
        };
    Object.defineProperty(Hc, "__esModule", {
        value: !0
    });
    Hc.combineLatest = void 0;
    var gT9 = NgA(),
        uT9 = L2(),
        mT9 = nt(),
        dT9 = Ic(),
        pT9 = gEA(),
        cT9 = KU();

    function Gf0() {
        var A = [];
        for (var Q = 0; Q < arguments.length; Q++) A[Q] = arguments[Q];
        var B = cT9.popResultSelector(A);
        return B ? pT9.pipe(Gf0.apply(void 0, Bf0([], Qf0(A))), dT9.mapOneOrManyArgs(B)) : uT9.operate(function(G, Z) {
            gT9.combineLatestInit(Bf0([G], Qf0(mT9.argsOrArgArray(A))))(Z)
        })
    }
    Hc.combineLatest = Gf0
});
