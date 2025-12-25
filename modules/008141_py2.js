async function py2(A, Q) {
    if (ViQ()) return;
    let [{
        tools: B
    }, G, Z, Y] = await Promise.all([n51(A), Mz(Q), lK(), kV()]), J = Y.gitStatus?.length ?? 0, X = Z.claudeMd?.length ?? 0, I = J + X, W = r9();
    setTimeout(() => W.abort(), 1000);
    let K = t1(),
        V = yKA(Q),
        H = xKA(V, K),
        D = await HuA(K, W.signal, H),
        F = 0,
        E = 0,
        z = 0,
        $ = 0,
        L = 0,
        N = G.filter((R) => !R.isMcp);
    F = B.length, $ = N.length;
    let M = new Set;
    for (let R of B) {
        let j = R.name.split("__");
        if (j.length >= 3 && j[1]) M.add(j[1])
    }
    E = M.size;
    try {
        if (B.length > 0) {
            let {
                mcpToolTokens: R
            } = await jyA(B, async () => Q, null);
            z = R
        }
        if (N.length > 0) L = await uy2(G, async () => Q, null)
    } catch {}
    n("tengu_context_size", {
        git_status_size: J,
        claude_md_size: X,
        total_context_size: I,
        project_file_count_rounded: D,
        mcp_tools_count: F,
        mcp_servers_count: E,
        mcp_tools_tokens: z,
        non_mcp_tools_count: $,
        non_mcp_tools_tokens: L
    })
}

