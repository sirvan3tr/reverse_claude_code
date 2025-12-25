var qN1 = U((E4Q) => {
    Object.defineProperty(E4Q, "__esModule", {
        value: !0
    });
    var w54 = mx(),
        q54 = SO(),
        N54 = Fj(),
        L54 = "baggage",
        wN1 = "sentry-",
        D4Q = /^sentry-/,
        F4Q = 8192;

    function O54(A) {
        if (!q54.isString(A) && !Array.isArray(A)) return;
        let Q = {};
        if (Array.isArray(A)) Q = A.reduce((G, Z) => {
            let Y = H4Q(Z);
            for (let J of Object.keys(Y)) G[J] = Y[J];
            return G
        }, {});
        else {
            if (!A) return;
            Q = H4Q(A)
        }
        let B = Object.entries(Q).reduce((G, [Z, Y]) => {
            if (Z.match(D4Q)) {
                let J = Z.slice(wN1.length);
                G[J] = Y
            }
            return G
        }, {});
        if (Object.keys(B).length > 0) return B;
        else return
    }

    function M54(A) {
        if (!A) return;
        let Q = Object.entries(A).reduce((B, [G, Z]) => {
            if (Z) B[`${wN1}${G}`] = Z;
            return B
        }, {});
        return R54(Q)
    }

    function H4Q(A) {
        return A.split(",").map((Q) => Q.split("=").map((B) => decodeURIComponent(B.trim()))).reduce((Q, [B, G]) => {
            return Q[B] = G, Q
        }, {})
    }

    function R54(A) {
        if (Object.keys(A).length === 0) return;
        return Object.entries(A).reduce((Q, [B, G], Z) => {
            let Y = `${encodeURIComponent(B)}=${encodeURIComponent(G)}`,
                J = Z === 0 ? Y : `${Q},${Y}`;
            if (J.length > F4Q) return w54.DEBUG_BUILD && N54.logger.warn(`Not adding key: ${B} with val: ${G} to baggage header due to exceeding baggage size limits.`), Q;
            else return J
        }, "")
    }
    E4Q.BAGGAGE_HEADER_NAME = L54;
    E4Q.MAX_BAGGAGE_STRING_LENGTH = F4Q;
    E4Q.SENTRY_BAGGAGE_KEY_PREFIX = wN1;
    E4Q.SENTRY_BAGGAGE_KEY_PREFIX_REGEX = D4Q;
    E4Q.baggageHeaderToDynamicSamplingContext = O54;
    E4Q.dynamicSamplingContextToSentryBaggageHeader = M54
});
