function p9A(A) {
    let Q = A.match(/^mcp-cli\s+(call|read)\s+([a-zA-Z0-9_-]+)\/([a-zA-Z0-9_-]+)(?:\s+([\s\S]+))?$/);
    if (!Q) return null;
    let [, B, G, Z, Y = ""] = Q;
    if (!B || !G || !Z) return null;
    return {
        command: B,
        server: G,
        tool: Z,
        toolName: Z,
        args: Y,
        fullCommand: A
    }
}

