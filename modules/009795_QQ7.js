function QQ7(A) {
    if (A.length === 0) return;
    if (A.length === 1) return A[0];
    let Q = A.map((B) => ({
        tip: B,
        sessions: VV1(B.id)
    }));
    return Q.sort((B, G) => G.sessions - B.sessions), Q[0]?.tip
}
