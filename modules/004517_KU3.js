function KU3(A, Q, B) {
    try {
        let {
            span: G,
            updatedOptions: Z
        } = A.startSpan(`HTTP ${Q.method}`, {
            tracingOptions: Q.tracingOptions
        }, {
            spanKind: "client",
            spanAttributes: B
        });
        if (!G.isRecording()) {
            G.end();
            return
        }
        let Y = A.createRequestHeaders(Z.tracingOptions.tracingContext);
        for (let [J, X] of Object.entries(Y)) Q.headers.set(J, X);
        return {
            span: G,
            tracingContext: Z.tracingOptions.tracingContext
        }
    } catch (G) {
        Iu.warning(`Skipping creating a tracing span due to an error: ${CXA(G)}`);
        return
    }
}

