function jF(A) {
    let Q = A.split("__"),
        [B, G, ...Z] = Q;
    if (B !== "mcp" || !G) return null;
    let Y = Z.length > 0 ? Z.join("__") : void 0;
    return {
        serverName: G,
        toolName: Y
    }
}

