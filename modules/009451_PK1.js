function PK1() {
    let A = process.env.DEMO_VERSION ?? {
            ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
            PACKAGE_URL: "@anthropic-ai/claude-code",
            README_URL: "https://code.claude.com/docs/en/overview",
            VERSION: "2.0.76",
            FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
            BUILD_TIME: "2025-12-22T23:56:12Z"
        }.VERSION,
        Q = process.env.DEMO_VERSION ? "/code/claude" : r3(t1()),
        B = p3(),
        G = slQ(B),
        Z = zB() ? vm1() : "API Usage Billing",
        Y = v5().agent;
    return {
        version: A,
        cwd: Q,
        modelDisplayName: G,
        billingType: Z,
        agentName: Y
    }
}

