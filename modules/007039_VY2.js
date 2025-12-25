function VY2(A) {
    if (A.status !== 400 || !A.message) return;
    if (!A.message.includes("input length and `max_tokens` exceed context limit")) return;
    let Q = /input length and `max_tokens` exceed context limit: (\d+) \+ (\d+) > (\d+)/,
        B = A.message.match(Q);
    if (!B || B.length !== 4) return;
    if (!B[1] || !B[2] || !B[3]) {
        t(Error("Unable to parse max_tokens from max_tokens exceed context limit error message"));
        return
    }
    let G = parseInt(B[1], 10),
        Z = parseInt(B[2], 10),
        Y = parseInt(B[3], 10);
    if (isNaN(G) || isNaN(Z) || isNaN(Y)) return;
    return {
        inputTokens: G,
        maxTokens: Z,
        contextLimit: Y
    }
}

