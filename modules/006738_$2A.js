function $2A(A, Q, B) {
    if (A.match(/[^a-zA-Z0-9_-]/)) throw Error(`Invalid name ${A}. Names can only contain letters, numbers, hyphens, and underscores.`);
    if (GKA(A)) throw Error(`Cannot add MCP server "${A}": this name is reserved.`);
    let G = ba.safeParse(Q);
    if (!G.success) {
        let Y = G.error.errors.map((J) => `${J.path.join(".")}: ${J.message}`).join(", ");
        throw Error(`Invalid configuration: ${Y}`)
    }
    let Z = G.data;
    if (N82(A, Z)) throw Error(`Cannot add MCP server "${A}": server is explicitly blocked by enterprise policy`);
    if (!XZ0(A, Z)) throw Error(`Cannot add MCP server "${A}": not allowed by enterprise policy`);
    switch (B) {
        case "project": {
            let {
                servers: Y
            } = IZ0();
            if (Y[A]) throw Error(`MCP server ${A} already exists in .mcp.json`);
            break
        }
        case "user": {
            if (b1().mcpServers?.[A]) throw Error(`MCP server ${A} already exists in user config`);
            break
        }
        case "local": {
            if (dG().mcpServers?.[A]) throw Error(`MCP server ${A} already exists in local config`);
            break
        }
        case "dynamic":
            throw Error("Cannot add MCP server to scope: dynamic");
        case "enterprise":
            throw Error("Cannot add MCP server to scope: enterprise");
        case "claudeai":
            throw Error("Cannot add MCP server to scope: claudeai")
    }
    switch (B) {
        case "project": {
            let {
                servers: Y
            } = IZ0(), J = {};
            for (let [I, W] of Object.entries(Y)) {
                let {
                    scope: K,
                    ...V
                } = W;
                J[I] = V
            }
            J[A] = Z;
            let X = {
                mcpServers: J
            };
            try {
                C82(X)
            } catch (I) {
                throw Error(`Failed to write to .mcp.json: ${I}`)
            }
            break
        }
        case "user": {
            d0((Y) => ({
                ...Y,
                mcpServers: {
                    ...Y.mcpServers,
                    [A]: Z
                }
            }));
            break
        }
        case "local": {
            hZ((Y) => ({
                ...Y,
                mcpServers: {
                    ...Y.mcpServers,
                    [A]: Z
                }
            }));
            break
        }
        default:
            throw Error(`Cannot add MCP server to scope: ${B}`)
    }
}

