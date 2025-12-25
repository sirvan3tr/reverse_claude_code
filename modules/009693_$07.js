function $07() {
    return pG("cache_warming", "config", {
        enabled: !1,
        idleThresholdMs: 240000,
        subsequentWarmupIntervalMs: 300000,
        maxRequests: 1
    })
}

