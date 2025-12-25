function XY2(A) {
    let Q = A.get("anthropic-ratelimit-unified-status") || "allowed",
        B = A.get("anthropic-ratelimit-unified-reset"),
        G = B ? Number(B) : void 0,
        Z = A.get("anthropic-ratelimit-unified-fallback") === "available",
        Y = A.get("anthropic-ratelimit-unified-representative-claim"),
        J = A.get("anthropic-ratelimit-unified-overage-status"),
        X = A.get("anthropic-ratelimit-unified-overage-reset"),
        I = X ? Number(X) : void 0,
        W = A.get("anthropic-ratelimit-unified-overage-disabled-reason"),
        K = Q === "rejected" && (J === "allowed" || J === "allowed_warning"),
        V = Q;
    if (Q === "allowed" || Q === "allowed_warning") {
        let H = $X5(A, Z);
        if (H) return H;
        V = "allowed"
    }
    return {
        status: V,
        resetsAt: G,
        unifiedRateLimitFallbackAvailable: Z,
        ...Y && {
            rateLimitType: Y
        },
        ...J && {
            overageStatus: J
        },
        ...I && {
            overageResetsAt: I
        },
        ...W && {
            overageDisabledReason: W
        },
        isUsingOverage: K
    }
}

