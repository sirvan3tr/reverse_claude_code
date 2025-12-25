async function U50(A) {
    let Q = await OR().getLastLog(A);
    if (Q !== null && Q !== void 0) {
        let B = Q[Q.length - 1],
            {
                summaries: G,
                customTitles: Z,
                tags: Y,
                fileHistorySnapshots: J
            } = await $50(A),
            X = B ? G.get(B.uuid) : void 0,
            I = B ? Z.get(B.sessionId) : void 0,
            W = B ? Y.get(B.sessionId) : void 0;
        return V12(Q, 0, X, I, _TA(J, Q), W)
    }
    return null
}
