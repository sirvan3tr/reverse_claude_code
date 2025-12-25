function Lg1(A) {
    let Q = dG();
    if (Q.lastSessionId !== A) return;
    let B;
    if (Q.lastModelUsage) B = Object.fromEntries(Object.entries(Q.lastModelUsage).map(([G, Z]) => [G, {
        ...Z,
        contextWindow: NO(G)
    }]));
    return {
        totalCostUSD: Q.lastCost ?? 0,
        totalAPIDuration: Q.lastAPIDuration ?? 0,
        totalAPIDurationWithoutRetries: Q.lastAPIDurationWithoutRetries ?? 0,
        totalToolDuration: Q.lastToolDuration ?? 0,
        totalLinesAdded: Q.lastLinesAdded ?? 0,
        totalLinesRemoved: Q.lastLinesRemoved ?? 0,
        lastDuration: Q.lastDuration,
        modelUsage: B
    }
}

