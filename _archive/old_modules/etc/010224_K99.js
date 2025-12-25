function K99({
    ideSelection: A,
    mcpClients: Q,
    ideInstallationStatus: B
}) {
    let {
        addNotification: G
    } = l8(), Z = KDA(Q), Y = B ? XP(B?.ideType) : !1, J = B?.error || Y, X = Z === "connected" && (A?.filePath || A?.text && A.lineCount > 0), I = Z === "connected" && !X, W = J && !Y && !I && !X, K = J && Y && !I && !X;
    ZbA.useEffect(() => {
        if (yK() || Z !== null || K) return;
        LTA(!0).then((V) => {
            let H = V[0]?.name;
            if (H) G({
                key: "ide-status-hint",
                text: `${G1.circle} /ide for ${H}`,
                priority: "low"
            })
        })
    }, [G, Z, K]), ZbA.useEffect(() => {
        if (W || K || Z !== "disconnected") return;
        G({
            key: "ide-status-disconnected",
            text: `${G1.circle} IDE disconnected`,
            color: "error",
            priority: "medium"
        })
    }, [G, Z, W, K]), ZbA.useEffect(() => {
        if (!K) return;
        G({
            key: "ide-status-jetbrains-disconnected",
            text: "IDE plugin not connected · /status for info",
            priority: "medium"
        })
    }, [G, K]), ZbA.useEffect(() => {
        if (!W) return;
        G({
            key: "ide-status-install-error",
            text: "IDE extension install failed (see /status for info)",
            color: "error",
            priority: "medium"
        })
    }, [G, W])
}
