async function sQ7(A, Q, B) {
    try {
        k(`[useLspPluginRecommendation] Installing plugin: ${A}`);
        let G = await jV(A);
        if (!G) throw Error(`Plugin ${A} not found in marketplace`);
        let Z = typeof G.entry.source === "string" ? oQ7(G.marketplaceInstallLocation, G.entry.source) : void 0;
        await Dz(A, G.entry, "user", void 0, Z);
        let Y = gB("userSettings");
        nB("userSettings", {
            enabledPlugins: {
                ...Y?.enabledPlugins,
                [A]: !0
            }
        }), k(`[useLspPluginRecommendation] Plugin installed: ${A}`), B({
            key: "lsp-plugin-installed",
            jsx: Dq.createElement(C, {
                color: "success"
            }, G1.tick, " ", Q, " installed · restart to apply"),
            priority: "immediate",
            timeoutMs: 5000
        })
    } catch (G) {
        t(G instanceof Error ? G : Error(String(G))), B({
            key: "lsp-plugin-install-failed",
            jsx: Dq.createElement(C, {
                color: "error"
            }, "Failed to install ", Q),
            priority: "immediate",
            timeoutMs: 5000
        })
    }
}
