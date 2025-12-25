function v9(A) {
    if (!QeA()) return;
    let G = (b1().featureUsage ?? {})[A],
        Z = {
            firstUsedAt: G?.firstUsedAt ?? Date.now(),
            usageCount: (G?.usageCount ?? 0) + 1
        };
    if (!G || G.usageCount !== Z.usageCount) d0((Y) => ({
        ...Y,
        featureUsage: {
            ...Y.featureUsage,
            [A]: Z
        }
    }))
}
