async function MK7(A, Q, B, G) {
    let Z = {},
        Y = {};
    for (let [F, E] of Object.entries(A))
        if (E.type === "sdk") Z[F] = E;
        else Y[F] = E;
    let J = new Set(Object.keys(Q.configs)),
        X = new Set(Object.keys(Z)),
        I = [],
        W = [],
        K = {
            ...Q.configs
        },
        V = [...Q.clients],
        H = [...Q.tools];
    for (let F of J)
        if (!X.has(F)) {
            let E = V.find(($) => $.name === F);
            if (E && E.type === "connected") await E.cleanup();
            V = V.filter(($) => $.name !== F);
            let z = `mcp__${F}__`;
            H = H.filter(($) => !$.name.startsWith(z)), delete K[F], W.push(F)
        } for (let [F, E] of Object.entries(Z))
        if (!J.has(F)) {
            K[F] = E;
            let z = {
                type: "pending",
                name: F,
                config: {
                    ...E,
                    scope: "dynamic"
                }
            };
            V = [...V, z], I.push(F)
        } let D = await RK7(Y, B, G);
    return {
        response: {
            added: [...I, ...D.response.added],
            removed: [...W, ...D.response.removed],
            errors: D.response.errors
        },
        newSdkState: {
            configs: K,
            clients: V,
            tools: H
        },
        newDynamicState: D.newState,
        sdkServersChanged: I.length > 0 || W.length > 0
    }
}
