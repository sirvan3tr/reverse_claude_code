async function g4A(A, Q) {
    let {
        name: B,
        marketplace: G
    } = TWA(A), Z = G ? `${B}@${G}` : A, Y = await jV(A);
    if (!Y) return {
        success: !1,
        message: `Plugin "${B}" not found`,
        pluginId: Z,
        scope: Q
    };
    let {
        entry: J,
        marketplaceInstallLocation: X
    } = Y, W = ma().plugins[Z];
    if (!W || W.length === 0) return {
        success: !1,
        message: `Plugin "${B}" is not installed`,
        pluginId: Z,
        scope: Q
    };
    let K = md(Q),
        V = W.find((H) => H.scope === Q && H.projectPath === K);
    if (!V) {
        let H = K ? `${Q} (${K})` : Q;
        return {
            success: !1,
            message: `Plugin "${B}" is not installed at scope ${H}`,
            pluginId: Z,
            scope: Q
        }
    }
    return BB7({
        pluginId: Z,
        pluginName: B,
        entry: J,
        marketplaceInstallLocation: X,
        installation: V,
        scope: Q,
        projectPath: K
    })
}
