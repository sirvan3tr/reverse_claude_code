function d29() {
    let {
        addNotification: A
    } = l8(), [Q] = LQ(), {
        installationStatus: B
    } = Q.plugins, {
        totalFailed: G,
        failedMarketplacesCount: Z,
        failedPluginsCount: Y
    } = qV1.useMemo(() => {
        if (!B) return {
            totalFailed: 0,
            failedMarketplacesCount: 0,
            failedPluginsCount: 0
        };
        let J = B.marketplaces.filter((I) => I.status === "failed"),
            X = B.plugins.filter((I) => I.status === "failed");
        return {
            totalFailed: J.length + X.length,
            failedMarketplacesCount: J.length,
            failedPluginsCount: X.length
        }
    }, [B]);
    qV1.useEffect(() => {
        if (!B) {
            k("No installation status to monitor");
            return
        }
        if (G === 0) return;
        if (k(`Plugin installation status: ${Z} failed marketplaces, ${Y} failed plugins`), G === 0) return;
        k(`Adding notification for ${G} failed installations`), A({
            key: "plugin-install-failed",
            jsx: mb.createElement(mb.Fragment, null, mb.createElement(C, {
                color: "error"
            }, G, " plugin", G === 1 ? "" : "s", " failed to install"), mb.createElement(C, {
                dimColor: !0
            }, " · /plugin for details")),
            priority: "medium"
        })
    }, [A, G, Z, Y])
}
