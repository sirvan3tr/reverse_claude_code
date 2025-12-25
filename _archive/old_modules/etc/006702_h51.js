async function h51({
    pluginId: A,
    entry: Q,
    marketplaceName: B,
    scope: G = "user"
}) {
    try {
        let Z = Hk(G),
            Y = G !== "user" ? t1() : void 0,
            J, {
                source: X
            } = Q;
        if (DP(X)) {
            let K = await jV(A);
            if (K) J = JZ0(K.marketplaceInstallLocation, X)
        }
        await Dz(A, Q, G, Y, J);
        let W = {
            ...gB(Z)?.enabledPlugins,
            [A]: !0
        };
        return nB(Z, {
            enabledPlugins: W
        }), n("tengu_plugin_installed", {
            plugin_id: A,
            marketplace_name: B
        }), sZ(), {
            success: !0,
            message: `✓ Installed ${Q.name}. Restart Claude Code to load new plugins.`
        }
    } catch (Z) {
        let Y = Z instanceof Error ? Z.message : String(Z);
        return t(Z instanceof Error ? Z : Error(`Failed to install plugin: ${String(Z)}`)), {
            success: !1,
            error: `Failed to install: ${Y}`
        }
    }
}
