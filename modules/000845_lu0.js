var lu0 = U((Oc) => {
    var Dg9 = Oc && Oc.__read || function(A, Q) {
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
        Fg9 = Oc && Oc.__spreadArray || function(A, Q) {
            for (var B = 0, G = Q.length, Z = A.length; B < G; B++, Z++) A[Z] = Q[B];
            return A
        };
    Object.defineProperty(Oc, "__esModule", {
        value: !0
    });
    Oc.race = void 0;
    var Eg9 = nt(),
        zg9 = fgA();

    function Cg9() {
        var A = [];
        for (var Q = 0; Q < arguments.length; Q++) A[Q] = arguments[Q];
        return zg9.raceWith.apply(void 0, Fg9([], Dg9(Eg9.argsOrArgArray(A))))
    }
    Oc.race = Cg9
});
