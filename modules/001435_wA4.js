function wA4(A, Q, B) {
    if (A.user.trackedFeatureUsage) {
        let G = JSON.stringify(B.value);
        if (A.user.trackedFeatureUsage[Q] === G) return;
        if (A.user.trackedFeatureUsage[Q] = G, A.user.enableDevMode && A.user.devLogs) A.user.devLogs.push({
            featureKey: Q,
            result: B,
            timestamp: Date.now().toString(),
            logType: "feature"
        })
    }
    if (A.global.onFeatureUsage) {
        let G = A.global.onFeatureUsage;
        h3A(() => G(Q, B, A.user))
    }
    if (A.user.onFeatureUsage) {
        let G = A.user.onFeatureUsage;
        h3A(() => G(Q, B))
    }
    if (A.global.eventLogger) {
        let G = A.global.eventLogger;
        h3A(() => G(zA4, {
            feature: Q,
            source: B.source,
            value: B.value,
            ruleId: B.source === "defaultValue" ? "$default" : B.ruleId || "",
            variationId: B.experimentResult ? B.experimentResult.key : ""
        }, A.user))
    }
}

