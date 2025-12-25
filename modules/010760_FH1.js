function FH1({
    onDone: A
}) {
    let [Q] = LQ(), B = Q.agentDefinitions, G = SB.useMemo(() => {
        return Q?.mcp?.tools || []
    }, [Q?.mcp?.tools]), [Z, Y] = SB.useState(null), [J, X] = SB.useState(null), [I, W] = SB.useState(null), [K, V] = SB.useState(null), D = wV1().filter((E) => E.mcpErrorMetadata === void 0), F = SB.useMemo(() => h39(), []);
    if (SB.useEffect(() => {
            n4A().then(Y), (async () => {
                let E = jA(),
                    z = zN0(vQ(), "agents"),
                    $ = zN0(nQ(), ".claude", "agents"),
                    {
                        activeAgents: L,
                        allAgents: N,
                        failedFiles: M
                    } = B,
                    R = {
                        activeAgents: L.map((P) => ({
                            agentType: P.agentType,
                            source: P.source
                        })),
                        userAgentsDir: z,
                        projectAgentsDir: $,
                        userDirExists: E.existsSync(z),
                        projectDirExists: E.existsSync($),
                        failedFiles: M
                    };
                X(R);
                let j = await u39(G, {
                    activeAgents: L,
                    allAgents: N,
                    failedFiles: M
                }, async () => Q.toolPermissionContext);
                if (W(j), As()) {
                    let P = zN0(WW1(), "claude", "locks"),
                        b = zW1(P),
                        S = oC0(P);
                    V({
                        enabled: !0,
                        locks: S,
                        locksDir: P,
                        staleLocksCleaned: b
                    })
                } else V({
                    enabled: !1,
                    locks: [],
                    locksDir: "",
                    staleLocksCleaned: 0
                })
            })()
        }, [Q.toolPermissionContext, G, B]), x1((E, z) => {
            if (z.return || z.escape || z.ctrl && E === "c") A("Claude Code diagnostics dismissed", {
                display: "system"
            })
        }), !Z) return SB.default.createElement(T, {
        paddingX: 1,
        paddingTop: 1
    }, SB.default.createElement(C, {
        dimColor: !0
    }, "Checking installation status…"));
    return SB.default.createElement(T, {
        flexDirection: "column",
        gap: 1,
        paddingX: 1,
        paddingTop: 1
    }, SB.default.createElement(T, {
        flexDirection: "column"
    }, SB.default.createElement(C, {
        bold: !0
    }, "Diagnostics"), SB.default.createElement(C, null, "└ Currently running: ", Z.installationType, " (", Z.version, ")"), Z.packageManager && SB.default.createElement(C, null, "└ Package manager: ", Z.packageManager), SB.default.createElement(C, null, "└ Path: ", Z.installationPath), SB.default.createElement(C, null, "└ Invoked: ", Z.invokedBinary), SB.default.createElement(C, null, "└ Config install method: ", Z.configInstallMethod), SB.default.createElement(C, null, "└ Auto-updates:", " ", Z.packageManager ? "Managed by package manager" : Z.autoUpdates), Z.hasUpdatePermissions !== null && SB.default.createElement(C, null, "└ Update permissions:", " ", Z.hasUpdatePermissions ? "Yes" : "No (requires sudo)"), SB.default.createElement(C, null, "└ Search: ", Z.ripgrepStatus.working ? "OK" : "Not working", " (", Z.ripgrepStatus.mode === "builtin" ? DG() ? "bundled" : "vendor" : Z.ripgrepStatus.systemPath || "system", ")"), Z.recommendation && SB.default.createElement(SB.default.Fragment, null, SB.default.createElement(C, null), SB.default.createElement(C, {
        color: "warning"
    }, "Recommendation: ", Z.recommendation.split(`
`)[0]), SB.default.createElement(C, {
        dimColor: !0
    }, Z.recommendation.split(`
`)[1])), Z.multipleInstallations.length > 1 && SB.default.createElement(SB.default.Fragment, null, SB.default.createElement(C, null), SB.default.createElement(C, {
        color: "warning"
    }, "Warning: Multiple installations found"), Z.multipleInstallations.map((E, z) => SB.default.createElement(C, {
        key: z
    }, "└ ", E.type, " at ", E.path))), Z.warnings.length > 0 && SB.default.createElement(SB.default.Fragment, null, SB.default.createElement(C, null), Z.warnings.map((E, z) => SB.default.createElement(T, {
        key: z,
        flexDirection: "column"
    }, SB.default.createElement(C, {
        color: "warning"
    }, "Warning: ", E.issue), SB.default.createElement(C, null, "Fix: ", E.fix)))), D.length > 0 && SB.default.createElement(T, {
        flexDirection: "column",
        marginTop: 1,
        marginBottom: 1
    }, SB.default.createElement(C, {
        bold: !0
    }, "Invalid Settings"), SB.default.createElement(VH1, {
        errors: D
    }))), SB.default.createElement(DH1, null), F.length > 0 && SB.default.createElement(T, {
        flexDirection: "column"
    }, SB.default.createElement(C, {
        bold: !0
    }, "Environment Variables"), F.map((E, z) => SB.default.createElement(C, {
        key: z
    }, "└ ", E.name, ":", " ", SB.default.createElement(C, {
        color: E.status === "capped" ? "warning" : "error"
    }, E.message)))), K?.enabled && SB.default.createElement(T, {
        flexDirection: "column"
    }, SB.default.createElement(C, {
        bold: !0
    }, "Version Locks"), K.staleLocksCleaned > 0 && SB.default.createElement(C, {
        dimColor: !0
    }, "└ Cleaned ", K.staleLocksCleaned, " stale lock(s)"), K.locks.length === 0 ? SB.default.createElement(C, {
        dimColor: !0
    }, "└ No active version locks") : K.locks.map((E, z) => SB.default.createElement(C, {
        key: z
    }, "└ ", E.version, ": PID ", E.pid, " ", E.isProcessRunning ? SB.default.createElement(C, null, "(running)") : SB.default.createElement(C, {
        color: "warning"
    }, "(stale)")))), J?.failedFiles && J.failedFiles.length > 0 && SB.default.createElement(T, {
        flexDirection: "column"
    }, SB.default.createElement(C, {
        bold: !0,
        color: "error"
    }, "Agent Parse Errors"), SB.default.createElement(C, {
        color: "error"
    }, "└ Failed to parse ", J.failedFiles.length, " agent file(s):"), J.failedFiles.map((E, z) => SB.default.createElement(C, {
        key: z,
        dimColor: !0
    }, "  ", "└ ", E.path, ": ", E.error))), Q.plugins.errors.length > 0 && SB.default.createElement(T, {
        flexDirection: "column"
    }, SB.default.createElement(C, {
        bold: !0,
        color: "error"
    }, "Plugin Errors"), SB.default.createElement(C, {
        color: "error"
    }, "└ ", Q.plugins.errors.length, " plugin error(s) detected:"), Q.plugins.errors.map((E, z) => SB.default.createElement(C, {
        key: z,
        dimColor: !0
    }, "  ", "└ ", E.source || "unknown", "plugin" in E && E.plugin ? ` [${E.plugin}]` : "", ":", " ", PR(E)))), I && (I.claudeMdWarning || I.agentWarning || I.mcpWarning) && SB.default.createElement(T, {
        flexDirection: "column"
    }, SB.default.createElement(C, {
        bold: !0
    }, "Context Usage Warnings"), I.claudeMdWarning && SB.default.createElement(SB.default.Fragment, null, SB.default.createElement(C, null, "└", " ", SB.default.createElement(C, {
        color: "warning"
    }, G1.warning, " ", I.claudeMdWarning.message)), SB.default.createElement(C, null, "  ", "└ Files:"), I.claudeMdWarning.details.map((E, z) => SB.default.createElement(C, {
        key: z,
        dimColor: !0
    }, "    ", "└ ", E))), I.agentWarning && SB.default.createElement(SB.default.Fragment, null, SB.default.createElement(C, null, "└", " ", SB.default.createElement(C, {
        color: "warning"
    }, G1.warning, " ", I.agentWarning.message)), SB.default.createElement(C, null, "  ", "└ Top contributors:"), I.agentWarning.details.map((E, z) => SB.default.createElement(C, {
        key: z,
        dimColor: !0
    }, "    ", "└ ", E))), I.mcpWarning && SB.default.createElement(SB.default.Fragment, null, SB.default.createElement(C, null, "└", " ", SB.default.createElement(C, {
        color: "warning"
    }, G1.warning, " ", I.mcpWarning.message)), SB.default.createElement(C, null, "  ", "└ MCP servers:"), I.mcpWarning.details.map((E, z) => SB.default.createElement(C, {
        key: z,
        dimColor: !0
    }, "    ", "└ ", E)))), SB.default.createElement(T, null, SB.default.createElement(l4A, null)))
}
