function Wu5(A) {
    if (A.isMeta) return 0;
    if (A.thinkingMetadata) {
        let {
            level: G,
            disabled: Z
        } = A.thinkingMetadata;
        if (Z) return 0;
        let Y = Iu5(G);
        if (Y > 0) n("tengu_thinking", {
            provider: wj(),
            tokenCount: Y
        });
        return Y
    }
    let Q = Ku5(A),
        {
            tokens: B
        } = cyA(Q);
    if (B > 0) n("tengu_thinking", {
        provider: wj(),
        tokenCount: B
    });
    return B
}

