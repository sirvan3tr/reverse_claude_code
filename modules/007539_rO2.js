function rO2() {
    x9("telemetry_init_start"), GP5(), U9A.diag.setLogger(new rK0, U9A.DiagLogLevel.ERROR);
    let A = [];
    if (XV0()) A.push(...ZP5());
    if (IP5()) A.push(XP5());
    let Q = kQ(),
        B = {
            [Xr.ATTR_SERVICE_NAME]: "claude-code",
            [Xr.ATTR_SERVICE_VERSION]: {
                ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
                PACKAGE_URL: "@anthropic-ai/claude-code",
                README_URL: "https://code.claude.com/docs/en/overview",
                VERSION: "2.0.76",
                FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
                BUILD_TIME: "2025-12-22T23:56:12Z"
            }.VERSION
        };
    if (Q === "wsl") {
        let H = Qe();
        if (H) B["wsl.version"] = H
    }
    let G = oP.resourceFromAttributes(B),
        Z = oP.resourceFromAttributes(oP.osDetector.detect().attributes || {}),
        Y = oP.hostDetector.detect(),
        J = Y.attributes?.[Xr.SEMRESATTRS_HOST_ARCH] ? {
            [Xr.SEMRESATTRS_HOST_ARCH]: Y.attributes[Xr.SEMRESATTRS_HOST_ARCH]
        } : {},
        X = oP.resourceFromAttributes(J),
        I = oP.resourceFromAttributes(oP.envDetector.detect().attributes || {}),
        W = G.merge(Z).merge(X).merge(I);
    if (HD()) {
        WP5(W);
        let H = new vxA.MeterProvider({
            resource: W,
            views: [],
            readers: A
        });
        return oF1(H), B3(async () => {
            let F = parseInt(process.env.CLAUDE_CODE_OTEL_SHUTDOWN_TIMEOUT_MS || "2000");
            try {
                xxA();
                let E = [H.shutdown()],
                    z = ghA();
                if (z) E.push(z.shutdown());
                let $ = uhA();
                if ($) E.push($.shutdown());
                await Promise.race([Promise.all(E), new Promise((L, N) => setTimeout(() => N(Error("OpenTelemetry shutdown timeout")), F))])
            } catch {}
        }), H.getMeter("com.anthropic.claude_code", {
            ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
            PACKAGE_URL: "@anthropic-ai/claude-code",
            README_URL: "https://code.claude.com/docs/en/overview",
            VERSION: "2.0.76",
            FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
            BUILD_TIME: "2025-12-22T23:56:12Z"
        }.VERSION)
    }
    let K = new vxA.MeterProvider({
        resource: W,
        views: [],
        readers: A
    });
    if (oF1(K), XV0()) {
        let H = YP5();
        if (H.length > 0) {
            let D = new Ir.LoggerProvider({
                resource: W,
                processors: H.map((E) => new Ir.BatchLogRecordProcessor(E, {
                    scheduledDelayMillis: parseInt(process.env.OTEL_LOGS_EXPORT_INTERVAL || aO2.toString())
                }))
            });
            yxA.logs.setGlobalLoggerProvider(D), nF1(D);
            let F = yxA.logs.getLogger("com.anthropic.claude_code.events", {
                ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
                PACKAGE_URL: "@anthropic-ai/claude-code",
                README_URL: "https://code.claude.com/docs/en/overview",
                VERSION: "2.0.76",
                FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
                BUILD_TIME: "2025-12-22T23:56:12Z"
            }.VERSION);
            aF1(F), process.on("beforeExit", async () => {
                await D?.forceFlush()
            }), process.on("exit", () => {
                D?.forceFlush()
            })
        }
    }
    if (XV0()) {
        if (F0(process.env.ENABLE_ENHANCED_TELEMETRY_BETA)) {
            let H = JP5();
            if (H.length > 0) {
                let D = H.map((E) => new Wr.BatchSpanProcessor(E, {
                        scheduledDelayMillis: parseInt(process.env.OTEL_TRACES_EXPORT_INTERVAL || oO2.toString())
                    })),
                    F = new Wr.BasicTracerProvider({
                        resource: W,
                        spanProcessors: D
                    });
                U9A.trace.setGlobalTracerProvider(F), rF1(F)
            }
        }
    }
    return B3(async () => {
        let H = parseInt(process.env.CLAUDE_CODE_OTEL_SHUTDOWN_TIMEOUT_MS || "2000");
        try {
            xxA();
            let D = [K.shutdown()],
                F = ghA();
            if (F) D.push(F.shutdown());
            let E = uhA();
            if (E) D.push(E.shutdown());
            await Promise.race([Promise.all(D), new Promise((z, $) => setTimeout(() => $(Error("OpenTelemetry shutdown timeout")), H))])
        } catch (D) {
            if (D instanceof Error && D.message.includes("timeout")) k(`
OpenTelemetry telemetry flush timed out after ${H}ms

To resolve this issue, you can:
1. Increase the timeout by setting CLAUDE_CODE_OTEL_SHUTDOWN_TIMEOUT_MS env var (e.g., 5000 for 5 seconds)
2. Check if your OpenTelemetry backend is experiencing scalability issues
3. Disable OpenTelemetry by unsetting CLAUDE_CODE_ENABLE_TELEMETRY env var

Current timeout: ${H}ms
`, {
                level: "error"
            });
            throw D
        }
    }), K.getMeter("com.anthropic.claude_code", {
        ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
        PACKAGE_URL: "@anthropic-ai/claude-code",
        README_URL: "https://code.claude.com/docs/en/overview",
        VERSION: "2.0.76",
        FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
        BUILD_TIME: "2025-12-22T23:56:12Z"
    }.VERSION)
}
