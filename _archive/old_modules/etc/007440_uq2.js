var uq2 = U((hq2) => {
    Object.defineProperty(hq2, "__esModule", {
        value: !0
    });
    hq2.convertLegacyOtlpGrpcOptions = void 0;
    var i_5 = y9(),
        fq2 = Tq2(),
        n_5 = _xA(),
        a_5 = bq2();

    function o_5(A, Q) {
        if (A.headers) i_5.diag.warn("Headers cannot be set when using grpc");
        let B = A.credentials;
        return (0, fq2.mergeOtlpGrpcConfigurationWithDefaults)({
            url: A.url,
            metadata: () => {
                return A.metadata ?? (0, n_5.createEmptyMetadata)()
            },
            compression: A.compression,
            timeoutMillis: A.timeoutMillis,
            concurrencyLimit: A.concurrencyLimit,
            credentials: B != null ? () => B : void 0,
            userAgent: A.userAgent
        }, (0, a_5.getOtlpGrpcConfigurationFromEnv)(Q), (0, fq2.getOtlpGrpcDefaultConfiguration)())
    }
    hq2.convertLegacyOtlpGrpcOptions = o_5
});
