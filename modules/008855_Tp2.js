function Tp2({
    verbose: A
}) {
    let [Q, B] = jp2.useState(!1), G = WDA(), Z = yz.useCallback(async () => {
        if (xL()) return;
        let J = v5()?.autoUpdatesChannel ?? "latest",
            X = await I4A(J),
            I = X && !_p2.gte({
                ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
                PACKAGE_URL: "@anthropic-ai/claude-code",
                README_URL: "https://code.claude.com/docs/en/overview",
                VERSION: "2.0.76",
                FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
                BUILD_TIME: "2025-12-22T23:56:12Z"
            }.VERSION, X, {
                loose: !0
            }) && !JDA(X);
        if (B(!!I), I) k(`PackageManagerAutoUpdater: Update available ${{ISSUES_EXPLAINER:"report the issue at https://github.com/anthropics/claude-code/issues",PACKAGE_URL:"@anthropic-ai/claude-code",README_URL:"https://code.claude.com/docs/en/overview",VERSION:"2.0.76",FEEDBACK_CHANNEL:"https://github.com/anthropics/claude-code/issues",BUILD_TIME:"2025-12-22T23:56:12Z"}.VERSION} -> ${X}`)
    }, []);
    if (yz.useEffect(() => {
            Z()
        }, [Z]), s7(Z, 1800000), !Q) return null;
    let Y = G === "homebrew" ? "brew upgrade claude-code" : "your package manager update command";
    return yz.createElement(yz.Fragment, null, A && yz.createElement(C, {
        dimColor: !0
    }, "currentVersion: ", {
        ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
        PACKAGE_URL: "@anthropic-ai/claude-code",
        README_URL: "https://code.claude.com/docs/en/overview",
        VERSION: "2.0.76",
        FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
        BUILD_TIME: "2025-12-22T23:56:12Z"
    }.VERSION), yz.createElement(C, {
        color: "warning"
    }, "Update available! Run: ", yz.createElement(C, {
        bold: !0
    }, Y)))
}
