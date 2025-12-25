function VAQ(A, Q, B) {
    if (A.user.trackedExperiments) {
        let Z = GmA(Q, B);
        if (A.user.trackedExperiments.has(Z)) return [];
        A.user.trackedExperiments.add(Z)
    }
    if (A.user.enableDevMode && A.user.devLogs) A.user.devLogs.push({
        experiment: Q,
        result: B,
        timestamp: Date.now().toString(),
        logType: "experiment"
    });
    let G = [];
    if (A.global.trackingCallback) {
        let Z = A.global.trackingCallback;
        G.push(h3A(() => Z(Q, B, A.user)))
    }
    if (A.user.trackingCallback) {
        let Z = A.user.trackingCallback;
        G.push(h3A(() => Z(Q, B)))
    }
    if (A.global.eventLogger) {
        let Z = A.global.eventLogger;
        G.push(h3A(() => Z(CA4, {
            experimentId: Q.key,
            variationId: B.key,
            hashAttribute: B.hashAttribute,
            hashValue: B.hashValue
        }, A.user)))
    }
    return G
}

