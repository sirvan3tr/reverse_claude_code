async function AKA(A) {
    let {
        manifest: Q,
        extensionPath: B,
        systemDirs: G,
        userConfig: Z,
        pathSeparator: Y,
        logger: J
    } = A, X = Q.server?.mcp_config;
    if (!X) return;
    let I = {
        ...X
    };
    if (X.platform_overrides) {
        if (process.platform in X.platform_overrides) {
            let V = X.platform_overrides[process.platform];
            I.command = V.command || I.command, I.args = V.args || I.args, I.env = V.env || I.env
        }
    }
    if (Z65({
            manifest: Q,
            userConfig: Z
        })) {
        J?.warn(`Extension ${Q.name} has missing required configuration, skipping MCP config`);
        return
    }
    let W = {
            __dirname: B,
            pathSeparator: Y,
            "/": Y,
            ...G
        },
        K = {};
    if (Q.user_config) {
        for (let [V, H] of Object.entries(Q.user_config))
            if (H.default !== void 0) K[V] = H.default
    }
    if (Z) Object.assign(K, Z);
    for (let [V, H] of Object.entries(K)) {
        let D = `user_config.${V}`;
        if (Array.isArray(H)) W[D] = H.map(String);
        else if (typeof H === "boolean") W[D] = H ? "true" : "false";
        else W[D] = String(H)
    }
    return I = mG0(I, W), I
}

