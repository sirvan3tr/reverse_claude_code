class sQA {
    constructor() {
        this.exponentialRetryStrategy = new B00(sQA.MIN_EXPONENTIAL_BACKOFF_MS, sQA.MAX_EXPONENTIAL_BACKOFF_MS, sQA.EXPONENTIAL_DELTA_BACKOFF_MS)
    }
    static get MIN_EXPONENTIAL_BACKOFF_MS() {
        return Uj3
    }
    static get MAX_EXPONENTIAL_BACKOFF_MS() {
        return wj3
    }
    static get EXPONENTIAL_DELTA_BACKOFF_MS() {
        return qj3
    }
    static get HTTP_STATUS_GONE_RETRY_AFTER_MS() {
        return Nj3
    }
    set isNewRequest(A) {
        this._isNewRequest = A
    }
    async pauseForRetry(A, Q, B) {
        if (this._isNewRequest) this._isNewRequest = !1, this.maxRetries = A === R6.GONE ? $j3 : Cj3;
        if ((zj3.includes(A) || A >= R6.SERVER_ERROR_RANGE_START && A <= R6.SERVER_ERROR_RANGE_END && Q < this.maxRetries) && Q < this.maxRetries) {
            let G = A === R6.GONE ? sQA.HTTP_STATUS_GONE_RETRY_AFTER_MS : this.exponentialRetryStrategy.calculateDelay(Q);
            return B.verbose(`Retrying request in ${G}ms (retry attempt: ${Q+1})`), await new Promise((Z) => {
                return setTimeout(Z, G)
            }), !0
        }
        return !1
    }
}
