async function SD8() {
    let A = Y3()?.organizationUuid;
    if (!A) return;
    if (!zB()) {
        let Q = await ZcA();
        if (!Q) return;
        let {
            uuid: B,
            rate_limit_tier: G
        } = Q.organization, Z = {
            hasAccess: G === "auto_prepaid_tier_3" || G === "manual_tier_3",
            timestamp: Date.now()
        };
        d0((Y) => ({
            ...Y,
            s1mNonSubscriberAccessCache: {
                ...Y.s1mNonSubscriberAccessCache,
                [B]: Z
            }
        }));
        return
    }
    try {
        let {
            hasAccess: Q,
            hasAccessNotAsDefault: B
        } = await TD8(), G = {
            hasAccess: Q,
            hasAccessNotAsDefault: B,
            timestamp: Date.now()
        };
        d0((Z) => ({
            ...Z,
            s1mAccessCache: {
                ...Z.s1mAccessCache,
                [A]: G
            }
        }))
    } catch (Q) {
        k("Failed to fetch and cache Sonnet-1M access"), t(Q)
    }
}
