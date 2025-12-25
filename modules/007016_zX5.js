function zX5(A, Q) {
    for (let [B, G] of Object.entries(DX5)) {
        let Z = A.get(`anthropic-ratelimit-unified-${B}-surpassed-threshold`);
        if (Z !== null) {
            let Y = A.get(`anthropic-ratelimit-unified-${B}-utilization`),
                J = A.get(`anthropic-ratelimit-unified-${B}-reset`),
                X = Y ? Number(Y) : void 0;
            return {
                status: "allowed_warning",
                resetsAt: J ? Number(J) : void 0,
                rateLimitType: G,
                utilization: X,
                unifiedRateLimitFallbackAvailable: Q,
                isUsingOverage: !1,
                surpassedThreshold: Number(Z)
            }
        }
    }
    return null
}

