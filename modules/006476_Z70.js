async function Z70() {
    let Q = zQ().enabledPlugins || {};
    if (Object.keys(Q).length === 0) return;
    let B = e50(),
        G = B !== null;
    if (G && B?.version === 2 && B) {
        let D = bTA.safeParse(B.data);
        if (D?.success) {
            let F = D.data.plugins;
            if (Object.keys(Q).filter((z) => z.includes("@")).every((z) => {
                    let $ = F[z];
                    return $ && $.length > 0
                })) {
                k("All plugins already exist, skipping migration");
                return
            }
        }
    }
    k(G ? "Syncing installed_plugins.json with enabledPlugins from all settings.json files" : "Creating installed_plugins.json from settings.json files");
    let Y = jA(),
        J = new Date().toISOString(),
        X = t1(),
        I = new Map,
        W = ["userSettings", "projectSettings", "localSettings"];
    for (let D of W) {
        let E = gB(D)?.enabledPlugins || {};
        for (let z of Object.keys(E)) {
            if (!z.includes("@")) continue;
            let $ = VQ2(D);
            I.set(z, {
                scope: $,
                projectPath: $ === "user" ? void 0 : X
            })
        }
    }
    let K = {};
    if (G) K = {
        ...TR().plugins
    };
    let V = 0,
        H = 0;
    for (let [D, F] of I) {
        let E = K[D];
        if (E && E.length > 0) {
            let z = E[0];
            if (z && (z.scope !== F.scope || z.projectPath !== F.projectPath)) {
                if (z.scope = F.scope, F.projectPath) z.projectPath = F.projectPath;
                else delete z.projectPath;
                z.lastUpdated = J, V++, k(`Updated ${D} scope to ${F.scope} (settings.json is source of truth)`)
            }
        } else {
            let z = D.split("@"),
                $ = z[0];
            if (!$ || z.length !== 2) continue;
            try {
                let L = await jV(D);
                if (!L) {
                    k(`Plugin ${D} not found in any marketplace, skipping`);
                    continue
                }
                let {
                    entry: N,
                    marketplaceInstallLocation: M
                } = L, R, j = "unknown", P = void 0, b = !1;
                if (typeof N.source === "string") b = !0, R = ua(M, N.source), j = DQ2(R, D), P = await R31(R);
                else {
                    let S = da(),
                        u = $.replace(/[^a-zA-Z0-9-_]/g, "-"),
                        g = ua(S, u);
                    if (!Y.existsSync(g)) {
                        k(`External plugin ${D} not in cache, skipping`);
                        continue
                    }
                    R = g, j = DQ2(g, D), P = await R31(g)
                }
                if (j === "unknown" && N.version) j = N.version;
                if (j === "unknown" && P) j = P.substring(0, 12);
                K[D] = [{
                    scope: F.scope,
                    installPath: Fk(D, j),
                    version: j,
                    installedAt: J,
                    lastUpdated: J,
                    gitCommitSha: P,
                    isLocal: b,
                    ...F.projectPath && {
                        projectPath: F.projectPath
                    }
                }], H++, k(`Added ${D} with scope ${F.scope}`)
            } catch (L) {
                k(`Failed to add plugin ${D}: ${L}`)
            }
        }
    }
    if (!G || V > 0 || H > 0) Q70({
        version: 2,
        plugins: K
    }), k(`Sync completed: ${H} added, ${V} updated in installed_plugins.json`)
}
