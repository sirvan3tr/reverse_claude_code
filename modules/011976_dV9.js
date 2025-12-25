function dV9() {
    let A = !(F0(process.env.CLAUDE_CODE_USE_BEDROCK) || F0(process.env.CLAUDE_CODE_USE_VERTEX) || F0(process.env.CLAUDE_CODE_USE_FOUNDRY) || process.env.CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC || process.env.DISABLE_ERROR_REPORTING);
    os.init({
        dsn: NAQ,
        enabled: A,
        environment: "external",
        release: {
            ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
            PACKAGE_URL: "@anthropic-ai/claude-code",
            README_URL: "https://code.claude.com/docs/en/overview",
            VERSION: "2.0.76",
            FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
            BUILD_TIME: "2025-12-22T23:56:12Z"
        }.VERSION,
        integrations: [new os.Integrations.OnUncaughtException({
            exitEvenIfOtherHandlersAreRegistered: !1
        }), new os.Integrations.OnUnhandledRejection({
            mode: "warn"
        }), new os.Integrations.Http({
            tracing: !0
        }), os.rewriteFramesIntegration()],
        tracesSampleRate: 1,
        tracePropagationTargets: ["localhost"],
        beforeSend(Q) {
            try {
                let B = Vi();
                if (B.userID) {
                    let G = ZW7("sha256").update(B.userID).digest("hex");
                    Q.user = {
                        id: G
                    }
                }
            } catch {}
            try {
                Q.tags = {
                    ...Q.tags,
                    terminal: DQ.terminal,
                    userType: "external",
                    ...FiQ()
                }
            } catch {}
            try {
                Q.extra = {
                    ...Q.extra,
                    sessionId: h0()
                }
            } catch {}
            return Q
        }
    })
}
