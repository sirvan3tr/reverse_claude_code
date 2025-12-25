async function OV1(A) {
    k("performBackgroundPluginInstallations called");
    try {
        let Q = [],
            B = [],
            G = await t3(),
            Z = await s29();
        if (Z.size > 0) {
            k(`Found ${Z.size} extra marketplaces in settings`);
            let X = await t29(Z);
            if (X.length > 0) {
                k(`Installing ${X.length} marketplaces automatically`);
                for (let I of X) {
                    let W = Z.get(I);
                    if (W) Q.push({
                        name: I,
                        marketplace: W
                    })
                }
            }
        }
        let Y = await Xq0(),
            J = [];
        if (Y.length > 0) {
            k(`Found ${Y.length} enabled plugins`);
            let X = await Iq0(),
                I = Y.filter((K) => !X.includes(K));
            k(`Found ${I.length} missing plugins (not installed): ${I.join(", ")}`);
            let W = [];
            for (let K of I) {
                let [, V] = K.split("@");
                if (!V) W.push(K);
                else if (V in G || Z.has(V) || Q.some((H) => H.name === V)) W.push(K);
                else J.push(K)
            }
            if (J.length > 0) {
                let K = [...new Set(J.map((V) => V.split("@")[1]))];
                k(`Cannot install ${J.length} plugins because their marketplaces are not installed or configured: ${K.join(", ")}`), k(`Uninstallable plugins: ${J.join(", ")}`)
            }
            if (W.length > 0) k(`Installing ${W.length} plugins automatically`), B.push(...W)
        }
        if (k(`Setting installation status: ${Q.length} marketplaces, ${B.length} installable plugins, ${J.length} uninstallable plugins`), A((X) => ({
                ...X,
                plugins: {
                    ...X.plugins,
                    installationStatus: {
                        marketplaces: Q.map(({
                            name: I
                        }) => ({
                            name: I,
                            status: "pending"
                        })),
                        plugins: [...B.map((I) => {
                            let [W] = I.split("@");
                            return {
                                id: I,
                                name: W || I,
                                status: "pending"
                            }
                        }), ...J.map((I) => {
                            let [W, K] = I.split("@");
                            return {
                                id: I,
                                name: W || I,
                                status: "failed",
                                error: `Marketplace '${K}' is not installed or configured`
                            }
                        })]
                    }
                }
            })), Q.length > 0) IB7(Q.map((X) => X.name), Z, A).catch((X) => {
            t(X instanceof Error ? X : Error(String(X)))
        });
        if (B.length > 0) {
            let X = B.filter((I) => {
                let [, W] = I.split("@");
                return !Q.some((K) => K.name === W)
            });
            if (X.length > 0) G99(X, A).catch((I) => {
                t(I instanceof Error ? I : Error(String(I)))
            })
        }
    } catch (Q) {
        t(Q instanceof Error ? Q : Error(String(Q)))
    }
}
