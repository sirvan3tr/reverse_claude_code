function kH0(A) {
    let Q = A.toLowerCase(),
        B;
    if (Q.includes("3-5")) B = 8192;
    else if (Q.includes("claude-3-opus")) B = 4096;
    else if (Q.includes("claude-3-sonnet")) B = 8192;
    else if (Q.includes("claude-3-haiku")) B = 4096;
    else if (Q.includes("opus-4-5")) B = 64000;
    else if (Q.includes("opus-4")) B = 32000;
    else if (Q.includes("sonnet-4") || Q.includes("haiku-4")) B = 64000;
    else B = 32000;
    let G = ShA.validate(process.env.CLAUDE_CODE_MAX_OUTPUT_TOKENS);
    if (G.status === "capped") k(`CLAUDE_CODE_MAX_OUTPUT_TOKENS ${G.message}`);
    else if (G.status === "invalid") k(`CLAUDE_CODE_MAX_OUTPUT_TOKENS ${G.message}`);
    return Math.min(G.effective, B)
}
