async function g62(A, Q, B) {
    try {
        k(`Loading MCP servers from MCPB: ${Q}`);
        let G = A.repository,
            Z = await zPA(Q, A.path, G, (X) => {
                k(`MCPB [${A.name}]: ${X}`)
            });
        if ("status" in Z && Z.status === "needs-config") return k(`MCPB ${Q} requires user configuration. ` + `User can configure via: /plugin → Manage plugins → ${A.name} → Configure`), null;
        let Y = Z,
            J = Y.manifest.name;
        return k(`Loaded MCP server "${J}" from MCPB (extracted to ${Y.extractedPath})`), {
            [J]: Y.mcpConfig
        }
    } catch (G) {
        let Z = G instanceof Error ? G.message : String(G);
        k(`Failed to load MCPB ${Q}: ${Z}`, {
            level: "error"
        });
        let Y = `${A.name}@${A.repository}`;
        if (Q.startsWith("http") && (Z.includes("download") || Z.includes("network"))) B.push({
            type: "mcpb-download-failed",
            source: Y,
            plugin: A.name,
            url: Q,
            reason: Z
        });
        else if (Z.includes("manifest") || Z.includes("user configuration")) B.push({
            type: "mcpb-invalid-manifest",
            source: Y,
            plugin: A.name,
            mcpbPath: Q,
            validationError: Z
        });
        else B.push({
            type: "mcpb-extract-failed",
            source: Y,
            plugin: A.name,
            mcpbPath: Q,
            reason: Z
        });
        return null
    }
}
