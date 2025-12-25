function Lp2({
    isUpdating: A,
    onChangeIsUpdating: Q,
    onAutoUpdaterResult: B,
    autoUpdaterResult: G,
    showSuccessMessage: Z,
    verbose: Y
}) {
    let [J, X] = wW1.useState({}), I = UW1(G?.version), W = Y7.useCallback(async () => {
        if (A) return;
        let K = {
                ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
                PACKAGE_URL: "@anthropic-ai/claude-code",
                README_URL: "https://code.claude.com/docs/en/overview",
                VERSION: "2.0.76",
                FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
                BUILD_TIME: "2025-12-22T23:56:12Z"
            }.VERSION,
            V = v5()?.autoUpdatesChannel ?? "latest",
            H = await I4A(V),
            D = xL();
        if (X({
                global: K,
                latest: H
            }), !D && K && H && !Np2.gte(K, H, {
                loose: !0
            }) && !JDA(H)) {
            let F = Date.now();
            Q(!0);
            let E = b1();
            if (E.installMethod !== "native") mvA();
            let z = await Bs();
            if (k(`AutoUpdater: Detected installation type: ${z}`), z === "development") {
                k("AutoUpdater: Cannot auto-update development build"), Q(!1);
                return
            }
            let $, L;
            if (z === "npm-local") k("AutoUpdater: Using local update method"), L = "local", $ = await vZA(V);
            else if (z === "npm-global") k("AutoUpdater: Using global update method"), L = "global", $ = await IDA();
            else if (z === "native") {
                k("AutoUpdater: Unexpected native installation in non-native updater"), Q(!1);
                return
            } else {
                k("AutoUpdater: Unknown installation type, falling back to config");
                let N = E.installMethod === "local";
                if (L = N ? "local" : "global", N) $ = await vZA(V);
                else $ = await IDA()
            }
            if (Q(!1), $ === "success") E1A(), n("tengu_auto_updater_success", {
                fromVersion: K,
                toVersion: H,
                durationMs: Date.now() - F,
                wasMigrated: L === "local",
                installationType: z
            });
            else n("tengu_auto_updater_fail", {
                fromVersion: K,
                attemptedVersion: H,
                status: $,
                durationMs: Date.now() - F,
                wasMigrated: L === "local",
                installationType: z
            });
            B({
                version: H,
                status: $
            })
        }
    }, [B]);
    if (wW1.useEffect(() => {
            W()
        }, [W]), s7(W, 1800000), !G?.version && (!J.global || !J.latest)) return null;
    if (!G?.version && !A) return null;
    return Y7.createElement(T, {
        flexDirection: "row",
        gap: 1
    }, Y && Y7.createElement(C, {
        dimColor: !0
    }, "globalVersion: ", J.global, " · latestVersion:", " ", J.latest), A ? Y7.createElement(Y7.Fragment, null, Y7.createElement(T, null, Y7.createElement(C, {
        color: "text",
        dimColor: !0,
        wrap: "end"
    }, "Auto-updating…"))) : G?.status === "success" && Z && I && Y7.createElement(C, {
        color: "success"
    }, "✓ Update installed · Restart to apply"), (G?.status === "install_failed" || G?.status === "no_permissions") && Y7.createElement(C, {
        color: "error"
    }, "✗ Auto-update failed · Try ", Y7.createElement(C, {
        bold: !0
    }, "claude doctor"), !Hg() && Y7.createElement(Y7.Fragment, null, " ", "or ", Y7.createElement(C, {
        bold: !0
    }, "npm i -g ", {
        ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
        PACKAGE_URL: "@anthropic-ai/claude-code",
        README_URL: "https://code.claude.com/docs/en/overview",
        VERSION: "2.0.76",
        FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
        BUILD_TIME: "2025-12-22T23:56:12Z"
    }.PACKAGE_URL)), Hg() && Y7.createElement(Y7.Fragment, null, " ", "or", " ", Y7.createElement(C, {
        bold: !0
    }, "cd ~/.claude/local && npm update ", {
        ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
        PACKAGE_URL: "@anthropic-ai/claude-code",
        README_URL: "https://code.claude.com/docs/en/overview",
        VERSION: "2.0.76",
        FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
        BUILD_TIME: "2025-12-22T23:56:12Z"
    }.PACKAGE_URL))))
}
