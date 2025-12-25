function CX5(A, Q, B) {
    let {
        rateLimitType: G,
        claimAbbrev: Z,
        windowSeconds: Y,
        thresholds: J
    } = Q, X = A.get(`anthropic-ratelimit-unified-${Z}-utilization`), I = A.get(`anthropic-ratelimit-unified-${Z}-reset`);
    if (X === null || I === null) return null;
    let W = Number(X),
        K = Number(I),
        V = FX5(K, Y);
    if (!J.some((D) => W >= D.utilization && V <= D.timePct)) return null;
    return {
        status: "allowed_warning",
        resetsAt: K,
        rateLimitType: G,
        utilization: W,
        unifiedRateLimitFallbackAvailable: B,
        isUsingOverage: !1
    }
}

