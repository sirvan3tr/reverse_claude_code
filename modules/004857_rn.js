class rn {
    constructor(A, Q) {
        this.cacheOutcome = cZ.NOT_APPLICABLE, this.cacheManager = Q, this.apiId = A.apiId, this.correlationId = A.correlationId, this.wrapperSKU = A.wrapperSKU || c0.EMPTY_STRING, this.wrapperVer = A.wrapperVer || c0.EMPTY_STRING, this.telemetryCacheKey = LV.CACHE_KEY + Vu.CACHE_KEY_SEPARATOR + A.clientId
    }
    generateCurrentRequestHeaderValue() {
        let A = `${this.apiId}${LV.VALUE_SEPARATOR}${this.cacheOutcome}`,
            Q = [this.wrapperSKU, this.wrapperVer],
            B = this.getNativeBrokerErrorCode();
        if (B?.length) Q.push(`broker_error=${B}`);
        let G = Q.join(LV.VALUE_SEPARATOR),
            Z = this.getRegionDiscoveryFields(),
            Y = [A, Z].join(LV.VALUE_SEPARATOR);
        return [LV.SCHEMA_VERSION, Y, G].join(LV.CATEGORY_SEPARATOR)
    }
    generateLastRequestHeaderValue() {
        let A = this.getLastRequests(),
            Q = rn.maxErrorsToSend(A),
            B = A.failedRequests.slice(0, 2 * Q).join(LV.VALUE_SEPARATOR),
            G = A.errors.slice(0, Q).join(LV.VALUE_SEPARATOR),
            Z = A.errors.length,
            Y = Q < Z ? LV.OVERFLOW_TRUE : LV.OVERFLOW_FALSE,
            J = [Z, Y].join(LV.VALUE_SEPARATOR);
        return [LV.SCHEMA_VERSION, A.cacheHits, B, G, J].join(LV.CATEGORY_SEPARATOR)
    }
    cacheFailedRequest(A) {
        let Q = this.getLastRequests();
        if (Q.errors.length >= LV.MAX_CACHED_ERRORS) Q.failedRequests.shift(), Q.failedRequests.shift(), Q.errors.shift();
        if (Q.failedRequests.push(this.apiId, this.correlationId), A instanceof Error && !!A && A.toString())
            if (A instanceof _6)
                if (A.subError) Q.errors.push(A.subError);
                else if (A.errorCode) Q.errors.push(A.errorCode);
        else Q.errors.push(A.toString());
        else Q.errors.push(A.toString());
        else Q.errors.push(LV.UNKNOWN_ERROR);
        this.cacheManager.setServerTelemetry(this.telemetryCacheKey, Q, this.correlationId);
        return
    }
    incrementCacheHits() {
        let A = this.getLastRequests();
        return A.cacheHits += 1, this.cacheManager.setServerTelemetry(this.telemetryCacheKey, A, this.correlationId), A.cacheHits
    }
    getLastRequests() {
        let A = {
            failedRequests: [],
            errors: [],
            cacheHits: 0
        };
        return this.cacheManager.getServerTelemetry(this.telemetryCacheKey) || A
    }
    clearTelemetryCache() {
        let A = this.getLastRequests(),
            Q = rn.maxErrorsToSend(A),
            B = A.errors.length;
        if (Q === B) this.cacheManager.removeItem(this.telemetryCacheKey, this.correlationId);
        else {
            let G = {
                failedRequests: A.failedRequests.slice(Q * 2),
                errors: A.errors.slice(Q),
                cacheHits: 0
            };
            this.cacheManager.setServerTelemetry(this.telemetryCacheKey, G, this.correlationId)
        }
    }
    static maxErrorsToSend(A) {
        let Q, B = 0,
            G = 0,
            Z = A.errors.length;
        for (Q = 0; Q < Z; Q++) {
            let Y = A.failedRequests[2 * Q] || c0.EMPTY_STRING,
                J = A.failedRequests[2 * Q + 1] || c0.EMPTY_STRING,
                X = A.errors[Q] || c0.EMPTY_STRING;
            if (G += Y.toString().length + J.toString().length + X.length + 3, G < LV.MAX_LAST_HEADER_BYTES) B += 1;
            else break
        }
        return B
    }
    getRegionDiscoveryFields() {
        let A = [];
        return A.push(this.regionUsed || c0.EMPTY_STRING), A.push(this.regionSource || c0.EMPTY_STRING), A.push(this.regionOutcome || c0.EMPTY_STRING), A.join(",")
    }
    updateRegionDiscoveryMetadata(A) {
        this.regionUsed = A.region_used, this.regionSource = A.region_source, this.regionOutcome = A.region_outcome
    }
    setCacheOutcome(A) {
        this.cacheOutcome = A
    }
    setNativeBrokerErrorCode(A) {
        let Q = this.getLastRequests();
        Q.nativeBrokerErrorCode = A, this.cacheManager.setServerTelemetry(this.telemetryCacheKey, Q, this.correlationId)
    }
    getNativeBrokerErrorCode() {
        return this.getLastRequests().nativeBrokerErrorCode
    }
    clearNativeBrokerErrorCode() {
        let A = this.getLastRequests();
        delete A.nativeBrokerErrorCode, this.cacheManager.setServerTelemetry(this.telemetryCacheKey, A, this.correlationId)
    }
    static makeExtraSkuString(A) {
        return dw3(A)
    }
}
