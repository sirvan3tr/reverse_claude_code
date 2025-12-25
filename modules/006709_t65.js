async function t65() {
    let Q = zQ().enabledPlugins || {},
        B = [],
        G = [],
        Z = Object.entries(Q).filter(([J, X]) => {
            return lBA.safeParse(J).success && X !== void 0
        }),
        Y = await t3();
    for (let [J, X] of Z) try {
        let [I, W] = J.split("@"), K = Y[W];
        if (K && !rBA(K.source)) {
            let D = hTA(K.source),
                F = MWA() || [];
            G.push({
                type: "marketplace-blocked-by-policy",
                source: J,
                plugin: I,
                marketplace: W,
                blockedByBlocklist: D,
                allowedSources: D ? [] : F.map((E) => RWA(E))
            });
            continue
        }
        let V = o50(J);
        if (!V) {
            G.push({
                type: "plugin-not-found",
                source: J,
                pluginId: I,
                marketplace: W
            });
            continue
        }
        let H = await e65(V.entry, V.marketplaceInstallLocation, J, X === !0, G);
        if (H) B.push(H)
    } catch (I) {
        let W = I instanceof Error ? I : Error(String(I));
        t(W), G.push({
            type: "generic-error",
            source: J,
            error: W.message
        })
    }
    return {
        plugins: B,
        errors: G
    }
}
