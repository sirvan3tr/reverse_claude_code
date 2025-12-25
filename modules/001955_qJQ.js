var qJQ = U((wJQ) => {
    Object.defineProperty(wJQ, "__esModule", {
        value: !0
    });
    var CJQ = G6(),
        ac = CQ(),
        F_4 = dCA(),
        $JQ = "ExtraErrorData",
        E_4 = (A = {}) => {
            let Q = A.depth || 3,
                B = A.captureErrorCause || !1;
            return {
                name: $JQ,
                setupOnce() {},
                processEvent(G, Z) {
                    return C_4(G, Z, Q, B)
                }
            }
        },
        UJQ = CJQ.defineIntegration(E_4),
        z_4 = CJQ.convertIntegrationFnToClass($JQ, UJQ);

    function C_4(A, Q = {}, B, G) {
        if (!Q.originalException || !ac.isError(Q.originalException)) return A;
        let Z = Q.originalException.name || Q.originalException.constructor.name,
            Y = $_4(Q.originalException, G);
        if (Y) {
            let J = {
                    ...A.contexts
                },
                X = ac.normalize(Y, B);
            if (ac.isPlainObject(X)) ac.addNonEnumerableProperty(X, "__sentry_skip_normalization__", !0), J[Z] = X;
            return {
                ...A,
                contexts: J
            }
        }
        return A
    }

    function $_4(A, Q) {
        try {
            let B = ["name", "message", "stack", "line", "column", "fileName", "lineNumber", "columnNumber", "toJSON"],
                G = {};
            for (let Z of Object.keys(A)) {
                if (B.indexOf(Z) !== -1) continue;
                let Y = A[Z];
                G[Z] = ac.isError(Y) ? Y.toString() : Y
            }
            if (Q && A.cause !== void 0) G.cause = ac.isError(A.cause) ? A.cause.toString() : A.cause;
            if (typeof A.toJSON === "function") {
                let Z = A.toJSON();
                for (let Y of Object.keys(Z)) {
                    let J = Z[Y];
                    G[Y] = ac.isError(J) ? J.toString() : J
                }
            }
            return G
        } catch (B) {
            F_4.DEBUG_BUILD && ac.logger.error("Unable to extract extra data from the Error object:", B)
        }
        return null
    }
    wJQ.ExtraErrorData = z_4;
    wJQ.extraErrorDataIntegration = UJQ
});
