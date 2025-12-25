function $P0() {
    if (!rhA) return "Startup profiling not enabled";
    let Q = JE1().getEntriesByType("mark");
    if (Q.length === 0) return "No profiling checkpoints recorded";
    let B = [];
    B.push("=".repeat(80)), B.push("STARTUP PROFILING REPORT"), B.push("=".repeat(80)), B.push("");
    let G = 0;
    for (let J of Q) {
        let X = YE1(J.startTime),
            I = YE1(J.startTime - G),
            W = qP0.get(J.name),
            K = W ? ` | RSS: ${CP0(W.rss)}MB, Heap: ${CP0(W.heapUsed)}MB` : "";
        B.push(`[+${X.padStart(8)}ms] (+${I.padStart(7)}ms) ${J.name}${K}`), G = J.startTime
    }
    let Z = Q[Q.length - 1],
        Y = YE1(Z?.startTime ?? 0);
    return B.push(""), B.push(`Total startup time: ${Y}ms`), B.push("=".repeat(80)), B.join(`
`)
}

