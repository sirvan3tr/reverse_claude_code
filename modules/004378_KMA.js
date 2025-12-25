function KMA(A, Q) {
    let B = Q.retryDelayInMs * Math.pow(2, A),
        G = Math.min(Q.maxRetryDelayInMs, B);
    return {
        retryAfterInMs: G / 2 + ct1(0, G / 2)
    }
}
