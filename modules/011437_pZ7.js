function pZ7(A) {
    let Q = A.map((B) => B.messageCount).filter((B) => B > 0).sort((B, G) => B - G);
    if (Q.length === 0) return null;
    return {
        p25: Q[Math.floor(Q.length * 0.25)],
        p50: Q[Math.floor(Q.length * 0.5)],
        p75: Q[Math.floor(Q.length * 0.75)]
    }
}

