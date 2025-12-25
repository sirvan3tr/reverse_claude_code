class Ou {
    static generateThrottlingStorageKey(A) {
        return `${dv.THROTTLING_PREFIX}.${JSON.stringify(A)}`
    }
    static preProcess(A, Q, B) {
        let G = Ou.generateThrottlingStorageKey(Q),
            Z = A.getThrottlingCache(G);
        if (Z) {
            if (Z.throttleTime < Date.now()) {
                A.removeItem(G, B);
                return
            }
            throw new cC(Z.errorCodes?.join(" ") || c0.EMPTY_STRING, Z.errorMessage, Z.subError)
        }
    }
    static postProcess(A, Q, B, G) {
        if (Ou.checkResponseStatus(B) || Ou.checkResponseForRetryAfter(B)) {
            let Z = {
                throttleTime: Ou.calculateThrottleTime(parseInt(B.headers[MY.RETRY_AFTER])),
                error: B.body.error,
                errorCodes: B.body.error_codes,
                errorMessage: B.body.error_description,
                subError: B.body.suberror
            };
            A.setThrottlingCache(Ou.generateThrottlingStorageKey(Q), Z, G)
        }
    }
    static checkResponseStatus(A) {
        return A.status === 429 || A.status >= 500 && A.status < 600
    }
    static checkResponseForRetryAfter(A) {
        if (A.headers) return A.headers.hasOwnProperty(MY.RETRY_AFTER) && (A.status < 200 || A.status >= 300);
        return !1
    }
    static calculateThrottleTime(A) {
        let Q = A <= 0 ? 0 : A,
            B = Date.now() / 1000;
        return Math.floor(Math.min(B + (Q || dv.DEFAULT_THROTTLE_TIME_SECONDS), B + dv.DEFAULT_MAX_THROTTLE_TIME_SECONDS) * 1000)
    }
    static removeThrottle(A, Q, B, G) {
        let Z = uXA(Q, B, G),
            Y = this.generateThrottlingStorageKey(Z);
        A.removeItem(Y, B.correlationId)
    }
}
