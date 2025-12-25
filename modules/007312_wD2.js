var wD2 = U(($D2) => {
    Object.defineProperty($D2, "__esModule", {
        value: !0
    });
    $D2.convertLegacyHttpOptions = void 0;
    var tF5 = y9(),
        CD2 = hG1(),
        eF5 = dm(),
        AE5 = DD2(),
        QE5 = zD2();

    function BE5(A) {
        if (typeof A.httpAgentOptions === "function") return A.httpAgentOptions;
        let Q = A.httpAgentOptions;
        if (A.keepAlive != null) Q = {
            keepAlive: A.keepAlive,
            ...Q
        };
        if (Q != null) return (0, eF5.httpAgentFactoryFromOptions)(Q);
        else return
    }

    function GE5(A, Q, B, G) {
        if (A.metadata) tF5.diag.warn("Metadata cannot be set when using http");
        return (0, CD2.mergeOtlpNodeHttpConfigurationWithDefaults)({
            url: A.url,
            headers: (0, QE5.convertLegacyHeaders)(A),
            concurrencyLimit: A.concurrencyLimit,
            timeoutMillis: A.timeoutMillis,
            compression: A.compression,
            agentFactory: BE5(A),
            userAgent: A.userAgent
        }, (0, AE5.getNodeHttpConfigurationFromEnvironment)(Q, B), (0, CD2.getNodeHttpConfigurationDefaults)(G, B))
    }
    $D2.convertLegacyHttpOptions = GE5
});
