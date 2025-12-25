function qe1(A) {
    var Q;
    let B = HMA();
    if (DMA) {
        if (A.agent) B.addPolicy(xyB(A.agent));
        if (A.tlsOptions) B.addPolicy(vyB(A.tlsOptions));
        B.addPolicy(TyB(A.proxyOptions)), B.addPolicy(LyB())
    }
    if (B.addPolicy(iyB()), B.addPolicy(_yB(), {
            beforePolicies: [$e1]
        }), B.addPolicy(KyB(A.userAgentOptions)), B.addPolicy(SyB((Q = A.telemetryOptions) === null || Q === void 0 ? void 0 : Q.clientRequestIdHeaderName)), B.addPolicy(qyB(), {
            afterPhase: "Deserialize"
        }), B.addPolicy(MyB(A.retryOptions), {
            phase: "Retry"
        }), B.addPolicy(cyB(Object.assign(Object.assign({}, A.userAgentOptions), A.loggingOptions)), {
            afterPhase: "Retry"
        }), DMA) B.addPolicy(ByB(A.redirectOptions), {
        afterPhase: "Retry"
    });
    return B.addPolicy(AyB(A.loggingOptions), {
        afterPhase: "Sign"
    }), B
}
