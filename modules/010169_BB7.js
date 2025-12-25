async function BB7({
    pluginId: A,
    pluginName: Q,
    entry: B,
    marketplaceInstallLocation: G,
    installation: Z,
    scope: Y,
    projectPath: J
}) {
    let X = jA(),
        I = Z.version,
        W, K, V = !1;
    if (typeof B.source !== "string") {
        let H = await C2A(B.source, {
            manifest: {
                name: B.name
            }
        });
        W = H.path, V = !0, K = await tBA(A, B.source, H.manifest, H.path, B.version)
    } else {
        if (!X.existsSync(G)) return {
            success: !1,
            message: `Marketplace directory not found at ${G}`,
            pluginId: A,
            scope: Y
        };
        let H = X.statSync(G).isDirectory() ? G : eQ7(G);
        if (W = Yq0(H, B.source), !X.existsSync(W)) return {
            success: !1,
            message: `Plugin source not found at ${W}`,
            pluginId: A,
            scope: Y
        };
        let D, F = Yq0(W, ".claude-plugin", "plugin.json");
        try {
            D = u51(F, B.name, B.source)
        } catch {}
        K = await tBA(A, B.source, D, W, B.version)
    }
    try {
        let H = Fk(A, K);
        if (Z.version === K || Z.installPath === H) return {
            success: !0,
            message: `${Q} is already at the latest version (${K}).`,
            pluginId: A,
            newVersion: K,
            oldVersion: I,
            alreadyUpToDate: !0,
            scope: Y
        };
        if (!X.existsSync(H)) await g51(W, A, K, B);
        let F = Z.installPath;
        if (EQ2(A, Y, J, H, K), F && F !== H) {
            let $ = ma();
            if (!Object.values($.plugins).some((N) => N.some((M) => M.installPath === F)) && X.existsSync(F)) f51(F)
        }
        let E = J ? `${Y} (${J})` : Y;
        return {
            success: !0,
            message: `Plugin "${Q}" updated from ${I||"unknown"} to ${K} for scope ${E}. Restart to apply changes.`,
            pluginId: A,
            newVersion: K,
            oldVersion: I,
            scope: Y
        }
    } finally {
        if (V && W !== Fk(A, K)) X.rmSync(W, {
            recursive: !0,
            force: !0
        })
    }
}
