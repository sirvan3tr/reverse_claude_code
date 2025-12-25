function qD8() {
    let A = mf();
    if (Object.keys(A).length === 0) return "Usage:                 0 input, 0 output, 0 cache read, 0 cache write";
    let Q = {};
    for (let [G, Z] of Object.entries(A)) {
        let Y = $N(G);
        if (!Q[Y]) Q[Y] = {
            inputTokens: 0,
            outputTokens: 0,
            cacheReadInputTokens: 0,
            cacheCreationInputTokens: 0,
            webSearchRequests: 0,
            costUSD: 0,
            contextWindow: 0
        };
        let J = Q[Y];
        J.inputTokens += Z.inputTokens, J.outputTokens += Z.outputTokens, J.cacheReadInputTokens += Z.cacheReadInputTokens, J.cacheCreationInputTokens += Z.cacheCreationInputTokens, J.webSearchRequests += Z.webSearchRequests, J.costUSD += Z.costUSD
    }
    let B = "Usage by model:";
    for (let [G, Z] of Object.entries(Q)) {
        let Y = `  ${L3(Z.inputTokens)} input, ${L3(Z.outputTokens)} output, ${L3(Z.cacheReadInputTokens)} cache read, ${L3(Z.cacheCreationInputTokens)} cache write` + (Z.webSearchRequests > 0 ? `, ${L3(Z.webSearchRequests)} web search` : "") + ` (${EqA(Z.costUSD)})`;
        B += `
` + `${G}:`.padStart(21) + Y
    }
    return B
}

