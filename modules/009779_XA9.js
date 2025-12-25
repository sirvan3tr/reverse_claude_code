function XA9() {
    let {
        addNotification: A
    } = l8(), Q = dL.useRef(!1);
    dL.useEffect(() => {
        if (Q.current) return;
        Q.current = !0, YA9().then((B) => {
            if (B.configSaveFailed) k("Showing marketplace config save failure notification"), A({
                key: "marketplace-config-save-failed",
                jsx: dL.createElement(C, {
                    color: "error"
                }, "Failed to save marketplace retry info · Check ~/.claude.json permissions"),
                priority: "immediate",
                timeoutMs: 1e4
            });
            if (B.installed) k("Showing marketplace installation success notification"), A({
                key: "marketplace-installed",
                jsx: dL.createElement(C, {
                    color: "success"
                }, "✓ Anthropic marketplace installed · /plugin to see available plugins"),
                priority: "immediate",
                timeoutMs: 7000
            });
            else if (B.skipped && B.reason === "unknown") k("Showing marketplace installation failure notification"), A({
                key: "marketplace-install-failed",
                jsx: dL.createElement(C, {
                    color: "warning"
                }, "Failed to install Anthropic marketplace · Will retry on next startup"),
                priority: "immediate",
                timeoutMs: 8000
            });
            else if (B.skipped && B.reason === "git_unavailable") k("Showing marketplace git unavailable notification"), A({
                key: "marketplace-git-unavailable",
                jsx: dL.createElement(C, {
                    color: "warning"
                }, "Anthropic marketplace requires git · Install git and restart"),
                priority: "immediate",
                timeoutMs: 8000
            })
        }).catch((B) => {
            t(B instanceof Error ? B : Error(String(B)))
        })
    }, [A])
}
