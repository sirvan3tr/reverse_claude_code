function cVA() {
    let A = Ug(),
        Q = h0(),
        B = {
            "user.id": A
        };
    if (AV0("OTEL_METRICS_INCLUDE_SESSION_ID")) B["session.id"] = Q;
    if (AV0("OTEL_METRICS_INCLUDE_VERSION")) B["app.version"] = {
        ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
        PACKAGE_URL: "@anthropic-ai/claude-code",
        README_URL: "https://code.claude.com/docs/en/overview",
        VERSION: "2.0.76",
        FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
        BUILD_TIME: "2025-12-22T23:56:12Z"
    }.VERSION;
    let G = Y3();
    if (G) {
        let {
            organizationUuid: Z,
            emailAddress: Y,
            accountUuid: J
        } = G;
        if (Z) B["organization.id"] = Z;
        if (Y) B["user.email"] = Y;
        if (J && AV0("OTEL_METRICS_INCLUDE_ACCOUNT_UUID")) B["user.account_uuid"] = J
    }
    if (wU.terminal) B["terminal.type"] = wU.terminal;
    return B
}
