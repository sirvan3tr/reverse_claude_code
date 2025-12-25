var PRB = U((TRB) => {
    Object.defineProperty(TRB, "__esModule", {
        value: !0
    });
    TRB.getRetryConfig = PV3;
    async function PV3(A) {
        let Q = jRB(A);
        if (!A || !A.config || !Q && !A.config.retry) return {
            shouldRetry: !1
        };
        Q = Q || {}, Q.currentRetryAttempt = Q.currentRetryAttempt || 0, Q.retry = Q.retry === void 0 || Q.retry === null ? 3 : Q.retry, Q.httpMethodsToRetry = Q.httpMethodsToRetry || ["GET", "HEAD", "PUT", "OPTIONS", "DELETE"], Q.noResponseRetries = Q.noResponseRetries === void 0 || Q.noResponseRetries === null ? 2 : Q.noResponseRetries, Q.retryDelayMultiplier = Q.retryDelayMultiplier ? Q.retryDelayMultiplier : 2, Q.timeOfFirstRequest = Q.timeOfFirstRequest ? Q.timeOfFirstRequest : Date.now(), Q.totalTimeout = Q.totalTimeout ? Q.totalTimeout : Number.MAX_SAFE_INTEGER, Q.maxRetryDelay = Q.maxRetryDelay ? Q.maxRetryDelay : Number.MAX_SAFE_INTEGER;
        let B = [
            [100, 199],
            [408, 408],
            [429, 429],
            [500, 599]
        ];
        if (Q.statusCodesToRetry = Q.statusCodesToRetry || B, A.config.retryConfig = Q, !await (Q.shouldRetry || SV3)(A)) return {
            shouldRetry: !1,
            config: A.config
        };
        let Z = xV3(Q);
        A.config.retryConfig.currentRetryAttempt += 1;
        let Y = Q.retryBackoff ? Q.retryBackoff(A, Z) : new Promise((J) => {
            setTimeout(J, Z)
        });
        if (Q.onRetryAttempt) Q.onRetryAttempt(A);
        return await Y, {
            shouldRetry: !0,
            config: A.config
        }
    }

    function SV3(A) {
        var Q;
        let B = jRB(A);
        if (A.name === "AbortError" || ((Q = A.error) === null || Q === void 0 ? void 0 : Q.name) === "AbortError") return !1;
        if (!B || B.retry === 0) return !1;
        if (!A.response && (B.currentRetryAttempt || 0) >= B.noResponseRetries) return !1;
        if (!A.config.method || B.httpMethodsToRetry.indexOf(A.config.method.toUpperCase()) < 0) return !1;
        if (A.response && A.response.status) {
            let G = !1;
            for (let [Z, Y] of B.statusCodesToRetry) {
                let J = A.response.status;
                if (J >= Z && J <= Y) {
                    G = !0;
                    break
                }
            }
            if (!G) return !1
        }
        if (B.currentRetryAttempt = B.currentRetryAttempt || 0, B.currentRetryAttempt >= B.retry) return !1;
        return !0
    }

    function jRB(A) {
        if (A && A.config && A.config.retryConfig) return A.config.retryConfig;
        return
    }

    function xV3(A) {
        var Q;
        let G = (A.currentRetryAttempt ? 0 : (Q = A.retryDelay) !== null && Q !== void 0 ? Q : 100) + (Math.pow(A.retryDelayMultiplier, A.currentRetryAttempt) - 1) / 2 * 1000,
            Z = A.totalTimeout - (Date.now() - A.timeOfFirstRequest);
        return Math.min(G, Z, A.maxRetryDelay)
    }
});
