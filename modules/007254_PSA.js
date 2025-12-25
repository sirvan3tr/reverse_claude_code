var PSA = U((ZK2) => {
    Object.defineProperty(ZK2, "__esModule", {
        value: !0
    });
    ZK2.getSharedConfigurationDefaults = ZK2.mergeOtlpSharedConfigurationWithDefaults = ZK2.wrapStaticHeadersInFunction = ZK2.validateTimeoutMillis = void 0;

    function GK2(A) {
        if (Number.isFinite(A) && A > 0) return A;
        throw Error(`Configuration: timeoutMillis is invalid, expected number greater than 0 (actual: '${A}')`)
    }
    ZK2.validateTimeoutMillis = GK2;

    function lV5(A) {
        if (A == null) return;
        return async () => A
    }
    ZK2.wrapStaticHeadersInFunction = lV5;

    function iV5(A, Q, B) {
        return {
            timeoutMillis: GK2(A.timeoutMillis ?? Q.timeoutMillis ?? B.timeoutMillis),
            concurrencyLimit: A.concurrencyLimit ?? Q.concurrencyLimit ?? B.concurrencyLimit,
            compression: A.compression ?? Q.compression ?? B.compression
        }
    }
    ZK2.mergeOtlpSharedConfigurationWithDefaults = iV5;

    function nV5() {
        return {
            timeoutMillis: 1e4,
            concurrencyLimit: 30,
            compression: "none"
        }
    }
    ZK2.getSharedConfigurationDefaults = nV5
});
