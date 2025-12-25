async function LP() {
    let {
        servers: A
    } = $W("enterprise");
    if (KZ0()) {
        let H = {};
        for (let [D, F] of Object.entries(A)) {
            if (!XZ0(D, F)) continue;
            H[D] = F
        }
        return n("tengu_mcp_servers", {
            enterprise: Object.keys(H).length,
            global: 0,
            project: 0,
            user: 0,
            plugin: 0
        }), {
            servers: H,
            errors: []
        }
    }
    let {
        servers: Q
    } = $W("user"), {
        servers: B
    } = $W("project"), {
        servers: G
    } = $W("local"), Z = {}, Y = {}, J = await u7(), X = [];
    if (J.errors.length > 0)
        for (let H of J.errors)
            if (H.type === "mcp-config-invalid" || H.type === "mcpb-download-failed" || H.type === "mcpb-extract-failed" || H.type === "mcpb-invalid-manifest") {
                let D = `Plugin MCP loading error - ${H.type}: ${PR(H)}`;
                t(Error(D))
            } else {
                let D = H.type;
                k(`Plugin not available for MCP: ${H.source} - error type: ${D}`)
            } for (let H of J.enabled) {
        let D = await u62(H, X);
        if (D) Object.assign(Y, D)
    }
    if (X.length > 0)
        for (let H of X) {
            let D = `Plugin MCP server error - ${H.type}: ${PR(H)}`;
            t(Error(D))
        }
    let I = {};
    for (let [H, D] of Object.entries(B))
        if (p51(H) === "approved") I[H] = D;
    let W = Object.assign({}, Z, Y, Q, I, G),
        K = {};
    for (let [H, D] of Object.entries(W)) {
        if (!XZ0(H, D)) continue;
        K[H] = D
    }
    let V = {
        enterprise: 0,
        global: 0,
        project: 0,
        user: 0,
        plugin: 0,
        claudeai: 0
    };
    for (let H of Object.values(K))
        if (H.scope === "enterprise") V.enterprise++;
        else if (H.scope === "user") V.global++;
    else if (H.scope === "project") V.project++;
    else if (H.scope === "local") V.user++;
    else if (H.scope === "dynamic") V.plugin++;
    else if (H.scope === "claudeai") V.claudeai++;
    return n("tengu_mcp_servers", V), {
        servers: K,
        errors: X
    }
}

