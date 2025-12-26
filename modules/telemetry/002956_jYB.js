function jYB() {
    if (x9("1p_event_logging_start"), !WNA()) return;
    let Q = TrA("tengu_1p_event_batch_config", {});
    x9("1p_event_after_statsig_config");
    let B = Q.scheduledDelayMillis || parseInt(process.env.OTEL_LOGS_EXPORT_INTERVAL || Do8.toString()),
        G = Q.maxExportBatchSize || Fo8,
        Z = Q.maxQueueSize || Eo8,
        Y = kQ(),
        J = {
            [osA.ATTR_SERVICE_NAME]: "claude-code",
            [osA.ATTR_SERVICE_VERSION]: {
                ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
                PACKAGE_URL: "@anthropic-ai/claude-code",
                README_URL: "https://code.claude.com/docs/en/overview",
                VERSION: "2.0.76",
                FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
                BUILD_TIME: "2025-12-22T23:56:12Z"
            }.VERSION
        };
    if (Y === "wsl") {
        let W = Qe();
        if (W) J["wsl.version"] = W
    }
    let X = RYB.resourceFromAttributes(J),
        I = new yp1({
            maxQueuedEvents: Z,
            maxBatchSize: G
        });
    oZA = new asA.LoggerProvider({
        resource: X,
        processors: [new asA.BatchLogRecordProcessor(I, {
            scheduledDelayMillis: B,
            maxExportBatchSize: G,
            maxQueueSize: Z
        })]
    }), INA = oZA.getLogger("com.anthropic.claude_code.events", {
        ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
        PACKAGE_URL: "@anthropic-ai/claude-code",
        README_URL: "https://code.claude.com/docs/en/overview",
        VERSION: "2.0.76",
        FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
        BUILD_TIME: "2025-12-22T23:56:12Z"
    }.VERSION), B3(async () => {
        await oZA?.forceFlush()
    }), process.on("beforeExit", async () => {
        await oZA?.forceFlush()
    })
}
