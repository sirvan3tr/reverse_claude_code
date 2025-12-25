function Mp2({
    isUpdating: A,
    onChangeIsUpdating: Q,
    onAutoUpdaterResult: B,
    autoUpdaterResult: G,
    showSuccessMessage: Z,
    verbose: Y
}) {
    let [J, X] = qW1.useState({}), I = UW1(G?.version), W = uV.useRef(!1), K = uV.useCallback(async () => {
        if (A || xL()) return;
        Q(!0);
        let V = Date.now();
        n("tengu_native_auto_updater_start", {});
        try {
            let H = v5()?.autoUpdatesChannel ?? "latest",
                D = await Tb(H),
                F = {
                    ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
                    PACKAGE_URL: "@anthropic-ai/claude-code",
                    README_URL: "https://code.claude.com/docs/en/overview",
                    VERSION: "2.0.76",
                    FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
                    BUILD_TIME: "2025-12-22T23:56:12Z"
                }.VERSION,
                E = Date.now() - V;
            if (D.lockFailed) {
                n("tengu_native_auto_updater_lock_contention", {
                    latency_ms: E
                });
                return
            }
            if (X({
                    current: F,
                    latest: D.latestVersion
                }), D.wasUpdated) E1A(), n("tengu_native_auto_updater_success", {
                latency_ms: E
            }), B({
                version: D.latestVersion,
                status: "success"
            });
            else n("tengu_native_auto_updater_up_to_date", {
                latency_ms: E
            })
        } catch (H) {
            let D = Date.now() - V,
                F = H instanceof Error ? H.message : String(H);
            t(H instanceof Error ? H : Error(String(H)));
            let E = $o5(F);
            n("tengu_native_auto_updater_fail", {
                latency_ms: D,
                error_timeout: E === "timeout",
                error_checksum: E === "checksum_mismatch",
                error_not_found: E === "not_found",
                error_permission: E === "permission_denied",
                error_disk_full: E === "disk_full",
                error_npm: E === "npm_error",
                error_network: E === "network_error"
            }), B({
                version: null,
                status: "install_failed"
            })
        } finally {
            Q(!1)
        }
    }, [A, Q, B]);
    if (qW1.useEffect(() => {
            if (!W.current) W.current = !0, K()
        }), s7(K, 1800000), !G?.version && (!J.current || !J.latest)) return null;
    if (!G?.version && !A) return null;
    return uV.createElement(T, {
        flexDirection: "row",
        gap: 1
    }, Y && uV.createElement(C, {
        dimColor: !0
    }, "current: ", J.current, " · latest: ", J.latest), A ? uV.createElement(T, null, uV.createElement(C, {
        dimColor: !0,
        wrap: "end"
    }, "Checking for updates")) : G?.status === "success" && Z && I && uV.createElement(C, {
        color: "success"
    }, "✓ Update installed · Restart to update"), G?.status === "install_failed" && uV.createElement(C, {
        color: "error"
    }, "✗ Auto-update failed · Try ", uV.createElement(C, {
        bold: !0
    }, "/status")))
}
