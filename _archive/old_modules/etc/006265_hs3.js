async function hs3(A) {
    let Q = new Map,
        B = 0;
    for (let J of A) {
        let X = rJ(J);
        if (X) {
            let I = (Q.get(X) || 0) + 1;
            Q.set(X, I), B = Math.max(I, B)
        }
    }
    if (B <= 1) return;
    let G = Array.from(Q.values()).filter((J) => J > 1),
        Z = G.length,
        Y = G.reduce((J, X) => J + X, 0);
    n("tengu_session_forked_branches_fetched", {
        total_sessions: Q.size,
        sessions_with_branches: Z,
        max_branches_per_session: Math.max(...G),
        avg_branches_per_session: Math.round(Y / Z),
        total_transcript_count: A.length
    })
}
