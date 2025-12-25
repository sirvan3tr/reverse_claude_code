function B07() {
    if (!hkA) return "Query profiling not enabled (set CLAUDE_CODE_PROFILE_QUERY=1)";
    let Q = Ew0().getEntriesByType("mark");
    if (Q.length === 0) return "No query profiling checkpoints recorded";
    let B = [];
    B.push("=".repeat(80)), B.push(`QUERY PROFILING REPORT - Query #${et2}`), B.push("=".repeat(80)), B.push("");
    let G = Q[0]?.startTime ?? 0,
        Z = G,
        Y = 0,
        J = 0;
    for (let W of Q) {
        let K = W.startTime - G,
            V = TDA(K),
            H = W.startTime - Z,
            D = TDA(H),
            F = Fw0.get(W.name),
            E = Q07(H, W.name),
            z = F ? ` | RSS: ${tt2(F.rss)}MB, Heap: ${tt2(F.heapUsed)}MB` : "";
        if (B.push(`[+${V.padStart(10)}ms] (+${D.padStart(9)}ms) ${W.name}${E}${z}`), W.name === "query_api_request_sent") Y = K;
        if (W.name === "query_first_chunk_received") J = K;
        Z = W.startTime
    }
    let X = Q[Q.length - 1],
        I = X ? X.startTime - G : 0;
    if (B.push(""), B.push("-".repeat(80)), J > 0) {
        let W = Y,
            K = J - Y,
            V = (W / J * 100).toFixed(1),
            H = (K / J * 100).toFixed(1);
        B.push(`Total TTFT: ${TDA(J)}ms`), B.push(`  - Pre-request overhead: ${TDA(W)}ms (${V}%)`), B.push(`  - Network latency: ${TDA(K)}ms (${H}%)`)
    } else B.push(`Total time: ${TDA(I)}ms`);
    return B.push("=".repeat(80)), B.join(`
`)
}

