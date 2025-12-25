async function B99(A, Q, B = "user") {
    let G = B !== "user" ? t1() : void 0,
        Z = Hk(B),
        Y = gB(Z),
        J = {
            ...Y?.enabledPlugins
        },
        X = [],
        I = [];
    for (let W = 0; W < A.length; W++) {
        let K = A[W];
        if (!K) continue;
        if (Q) Q(K, W + 1, A.length);
        try {
            let V = await jV(K);
            if (!V) {
                I.push({
                    name: K,
                    error: "Plugin not found in any marketplace"
                });
                continue
            }
            let {
                entry: H,
                marketplaceInstallLocation: D
            } = V;
            if (!DP(H.source)) await Dz(K, H, B, G);
            else Z82({
                pluginId: K,
                installPath: JB7(D, H.source),
                version: H.version
            }, B, G);
            J[K] = !0, X.push(K)
        } catch (V) {
            let H = V instanceof Error ? V.message : String(V);
            I.push({
                name: K,
                error: H
            }), t(V instanceof Error ? V : Error(String(V)))
        }
    }
    return nB(Z, {
        ...Y,
        enabledPlugins: J
    }), {
        installed: X,
        failed: I
    }
}
