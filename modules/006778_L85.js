async function L85(A, Q, B) {
    let {
        content: G,
        type: Z,
        schema: Y
    } = await FZ0(A, Q, B);
    if (B === "ide") return G;
    if (!await OTA(G)) return G;
    if (AI(process.env.ENABLE_MCP_LARGE_OUTPUT_FILES)) return await Y50(G);
    if (!G) return G;
    if (N85(G)) return await Y50(G);
    let J = Date.now(),
        X = `mcp-${B7(B)}-${B7(Q)}-${J}`,
        I = typeof G === "string" ? G : JSON.stringify(G, null, 2),
        W = await mBA(I, X);
    if (dBA(W)) return `Error: result (${I.length.toLocaleString()} characters) exceeds maximum allowed tokens. Failed to save output to file: ${W.error}. If this MCP server provides pagination or filtering tools, use them to retrieve specific portions of the data.`;
    let K = d81(Z, Y);
    return p81(W.filepath, W.originalSize, K)
}
