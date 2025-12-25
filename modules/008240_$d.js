function $d(A, Q) {
    if (process.env.MAX_THINKING_TOKENS) {
        let B = parseInt(process.env.MAX_THINKING_TOKENS, 10);
        if (B > 0) n("tengu_thinking", {
            provider: wj(),
            tokenCount: B
        });
        return B
    }
    return Math.max(...A.filter((B) => B.type === "user" && !B.isMeta).map(Wu5), Q ?? 0)
}

