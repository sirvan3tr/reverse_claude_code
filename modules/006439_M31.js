async function M31(A) {
    let Q = await t3();
    if (!Q[A]) throw Error(`Marketplace '${A}' not found`);
    delete Q[A], await jWA(Q);
    let B = jA(),
        G = YQ2(),
        Z = K$(G, A);
    if (B.existsSync(Z)) B.rmSync(Z, {
        recursive: !0,
        force: !0
    });
    let Y = K$(G, `${A}.json`);
    if (B.existsSync(Y)) B.rmSync(Y, {
        force: !0
    });
    let J = ["userSettings", "projectSettings", "localSettings"];
    for (let X of J) {
        let I = gB(X);
        if (!I) continue;
        let W = !1,
            K = {};
        if (I.extraKnownMarketplaces?.[A]) {
            let V = {
                ...I.extraKnownMarketplaces
            };
            delete V[A], K.extraKnownMarketplaces = V, W = !0
        }
        if (I.enabledPlugins) {
            let V = `@${A}`,
                H = {
                    ...I.enabledPlugins
                },
                D = !1;
            for (let F in H)
                if (F.endsWith(V)) delete H[F], D = !0;
            if (D) K.enabledPlugins = H, W = !0
        }
        if (W) {
            let V = nB(X, K);
            if (V.error) t(V.error), k(`Failed to clean up marketplace '${A}' from ${X} settings: ${V.error.message}`);
            else k(`Cleaned up marketplace '${A}' from ${X} settings`)
        }
    }
    k(`Removed marketplace source: ${A}`)
}

