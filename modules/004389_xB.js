function _xB(A = {}) {
    var Q, B;
    let G = (Q = A.retryDelayInMs) !== null && Q !== void 0 ? Q : D$3,
        Z = (B = A.maxRetryDelayInMs) !== null && B !== void 0 ? B : F$3;
    return {
        name: "exponentialRetryStrategy",
        retry({
            retryCount: Y,
            response: J,
            responseError: X
        }) {
            let I = z$3(X),
                W = I && A.ignoreSystemErrors,
                K = E$3(J),
                V = K && A.ignoreHttpStatusCodes;
            if (J && (MxB(J) || !K) || V || W) return {
                skipStrategy: !0
            };
            if (X && !I && !K) return {
                errorToThrow: X
            };
            return KMA(Y, {
                retryDelayInMs: G,
                maxRetryDelayInMs: Z
            })
        }
    }
}

