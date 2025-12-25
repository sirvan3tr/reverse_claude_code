function aG0(A, Q) {
    let B = jA(),
        G = D65(A, Q);
    if (!B.existsSync(G)) return null;
    try {
        let Z = B.readFileSync(G, {
                encoding: "utf-8"
            }),
            Y = JSON.parse(Z),
            J = Y.mcpServers || Y,
            X = {};
        for (let [I, W] of Object.entries(J)) {
            let K = ba.safeParse(W);
            if (K.success) X[I] = K.data;
            else k(`Invalid MCP server config for ${I} in ${G}: ${K.error.message}`, {
                level: "error"
            })
        }
        return X
    } catch (Z) {
        return k(`Failed to load MCP servers from ${G}: ${Z}`, {
            level: "error"
        }), null
    }
}

