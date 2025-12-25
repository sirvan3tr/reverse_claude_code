function WP5(A) {
    let Q = process.env.BETA_TRACING_ENDPOINT;
    if (!Q) return;
    let B = {
            url: `${Q}/v1/traces`
        },
        G = {
            url: `${Q}/v1/logs`
        },
        Z = new VV0.OTLPTraceExporter(B),
        Y = new Wr.BatchSpanProcessor(Z, {
            scheduledDelayMillis: oO2
        }),
        J = new Wr.BasicTracerProvider({
            resource: A,
            spanProcessors: [Y]
        });
    U9A.trace.setGlobalTracerProvider(J), rF1(J);
    let X = new KV0.OTLPLogExporter(G),
        I = new Ir.LoggerProvider({
            resource: A,
            processors: [new Ir.BatchLogRecordProcessor(X, {
                scheduledDelayMillis: aO2
            })]
        });
    yxA.logs.setGlobalLoggerProvider(I), nF1(I);
    let W = yxA.logs.getLogger("com.anthropic.claude_code.events", {
        ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
        PACKAGE_URL: "@anthropic-ai/claude-code",
        README_URL: "https://code.claude.com/docs/en/overview",
        VERSION: "2.0.76",
        FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
        BUILD_TIME: "2025-12-22T23:56:12Z"
    }.VERSION);
    aF1(W), process.on("beforeExit", async () => {
        await I?.forceFlush()
    }), process.on("exit", () => {
        I?.forceFlush()
    })
}

