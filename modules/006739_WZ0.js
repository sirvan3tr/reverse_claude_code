function WZ0(A, Q) {
    switch (Q) {
        case "project": {
            let {
                servers: B
            } = IZ0();
            if (!B[A]) throw Error(`No MCP server found with name: ${A} in .mcp.json`);
            let G = {};
            for (let [Y, J] of Object.entries(B))
                if (Y !== A) {
                    let {
                        scope: X,
                        ...I
                    } = J;
                    G[Y] = I
                } let Z = {
                mcpServers: G
            };
            try {
                C82(Z)
            } catch (Y) {
                throw Error(`Failed to remove from .mcp.json: ${Y}`)
            }
            break
        }
        case "user": {
            if (!b1().mcpServers?.[A]) throw Error(`No user-scoped MCP server found with name: ${A}`);
            d0((G) => {
                let {
                    [A]: Z, ...Y
                } = G.mcpServers ?? {};
                return {
                    ...G,
                    mcpServers: Y
                }
            });
            break
        }
        case "local": {
            if (!dG().mcpServers?.[A]) throw Error(`No project-local MCP server found with name: ${A}`);
            hZ((G) => {
                let {
                    [A]: Z, ...Y
                } = G.mcpServers ?? {};
                return {
                    ...G,
                    mcpServers: Y
                }
            });
            break
        }
        default:
            throw Error(`Cannot remove MCP server from scope: ${Q}`)
    }
}

