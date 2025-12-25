async function G99(A, Q) {
    let B = [],
        G = [],
        Z = A99(),
        Y = new Map;
    for (let J of A) {
        Vq0(Q, J, "installing");
        try {
            let X = await jV(J);
            if (!X) throw Error("Plugin not found in any marketplace");
            let I = Z.get(J),
                {
                    entry: W,
                    marketplaceInstallLocation: K
                } = X,
                V = DP(W.source) ? XB7(K, W.source) : void 0;
            if (I === "flag") {
                let H = V ?? W.source;
                await C2A(H, {
                    manifest: W
                })
            } else {
                let H = I || "user",
                    D = md(H);
                if (await Dz(J, W, H, D, V), H !== "managed") {
                    if (zQ().enabledPlugins?.[J] !== !0) {
                        let z = Y.get(H) ?? {};
                        z[J] = !0, Y.set(H, z)
                    }
                }
            }
            B.push(J), Vq0(Q, J, "installed")
        } catch (X) {
            let I = X instanceof Error ? X.message : String(X);
            G.push({
                name: J,
                error: I
            }), Vq0(Q, J, "failed", I), t(X instanceof Error ? X : Error(String(X)))
        }
    }
    for (let [J, X] of Y)
        if (Object.keys(X).length > 0) {
            let I = Hk(J),
                W = gB(I);
            nB(I, {
                ...W,
                enabledPlugins: {
                    ...W?.enabledPlugins,
                    ...X
                }
            })
        } return {
        installed: B,
        failed: G
    }
}
