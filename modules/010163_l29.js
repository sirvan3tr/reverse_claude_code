async function l29(A, Q = "user") {
    NV1(Q);
    let {
        name: B,
        marketplace: G
    } = TWA(A), Z, Y, J;
    if (G) {
        let z = await jV(A);
        if (z) Z = z.entry, Y = G, J = z.marketplaceInstallLocation
    } else {
        let z = await t3();
        for (let [$, L] of Object.entries(z)) try {
            let M = (await W$($)).plugins.find((R) => R.name === B);
            if (M) {
                Z = M, Y = $, J = L.installLocation;
                break
            }
        } catch (N) {
            t(N instanceof Error ? N : Error(`Failed to load marketplace "${$}": ${N}`));
            continue
        }
    }
    if (!Z || !Y) {
        let z = G ? `marketplace "${G}"` : "any configured marketplace";
        return {
            success: !1,
            message: `Plugin "${B}" not found in ${z}`
        }
    }
    let X = Z,
        I = `${X.name}@${Y}`,
        W = md(Q),
        K, {
            source: V
        } = X;
    if (DP(V)) {
        if (!J) return {
            success: !1,
            message: `Cannot install local plugin "${B}" without marketplace install location`
        };
        K = Yq0(J, V)
    }
    await Dz(I, X, Q, W, K);
    let H = Hk(Q),
        F = {
            ...gB(H)?.enabledPlugins,
            [I]: !0
        },
        {
            error: E
        } = nB(H, {
            enabledPlugins: F
        });
    if (E) return {
        success: !1,
        message: `Failed to update settings: ${E.message}`
    };
    return sZ(), {
        success: !0,
        message: `Successfully installed plugin: ${I} (scope: ${Q})`,
        pluginId: I,
        pluginName: X.name,
        scope: Q
    }
}
