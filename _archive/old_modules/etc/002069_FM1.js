var FM1 = U((qWQ) => {
    Object.defineProperty(qWQ, "__esModule", {
        value: !0
    });
    qWQ._getFullUserHash = qWQ._normalizeUser = void 0;
    var ty4 = B7A(),
        ey4 = jE();

    function Av4(A, Q, B) {
        try {
            let G = JSON.parse(JSON.stringify(A));
            if (Q != null && Q.environment != null) G.statsigEnvironment = Q.environment;
            else if (B != null) G.statsigEnvironment = {
                tier: B
            };
            return G
        } catch (G) {
            return ey4.Log.error("Failed to JSON.stringify user"), {
                statsigEnvironment: void 0
            }
        }
    }
    qWQ._normalizeUser = Av4;

    function Qv4(A) {
        return A ? (0, ty4._DJB2Object)(A) : null
    }
    qWQ._getFullUserHash = Qv4
});
