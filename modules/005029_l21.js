class l21 {
    constructor() {
        this.linearRetryStrategy = new Q00
    }
    static get DEFAULT_MANAGED_IDENTITY_RETRY_DELAY_MS() {
        return Xj3
    }
    async pauseForRetry(A, Q, B, G) {
        if (Ij3.includes(A) && Q < Jj3) {
            let Z = this.linearRetryStrategy.calculateDelay(G, l21.DEFAULT_MANAGED_IDENTITY_RETRY_DELAY_MS);
            return B.verbose(`Retrying request in ${Z}ms (retry attempt: ${Q+1})`), await new Promise((Y) => {
                return setTimeout(Y, Z)
            }), !0
        }
        return !1
    }
}
