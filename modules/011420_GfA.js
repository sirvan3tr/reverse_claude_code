function GfA(A, Q, B) {
    let G = new Map;
    for (let V of A.dailyActivity) G.set(V.date, {
        ...V
    });
    for (let V of Q.dailyActivity) {
        let H = G.get(V.date);
        if (H) H.messageCount += V.messageCount, H.sessionCount += V.sessionCount, H.toolCallCount += V.toolCallCount;
        else G.set(V.date, {
            ...V
        })
    }
    let Z = new Map;
    for (let V of A.dailyModelTokens) Z.set(V.date, {
        ...V.tokensByModel
    });
    for (let V of Q.dailyModelTokens) {
        let H = Z.get(V.date);
        if (H)
            for (let [D, F] of Object.entries(V.tokensByModel)) H[D] = (H[D] || 0) + F;
        else Z.set(V.date, {
            ...V.tokensByModel
        })
    }
    let Y = {
        ...A.modelUsage
    };
    for (let [V, H] of Object.entries(Q.modelUsage))
        if (Y[V]) Y[V] = {
            inputTokens: Y[V].inputTokens + H.inputTokens,
            outputTokens: Y[V].outputTokens + H.outputTokens,
            cacheReadInputTokens: Y[V].cacheReadInputTokens + H.cacheReadInputTokens,
            cacheCreationInputTokens: Y[V].cacheCreationInputTokens + H.cacheCreationInputTokens,
            webSearchRequests: Y[V].webSearchRequests + H.webSearchRequests,
            costUSD: Y[V].costUSD + H.costUSD,
            contextWindow: Math.max(Y[V].contextWindow, H.contextWindow)
        };
        else Y[V] = {
            ...H
        };
    let J = {
        ...A.hourCounts
    };
    for (let [V, H] of Object.entries(Q.hourCounts)) {
        let D = parseInt(V, 10);
        J[D] = (J[D] || 0) + H
    }
    let X = A.totalSessions + Q.sessionStats.length,
        I = A.totalMessages + Q.sessionStats.reduce((V, H) => V + H.messageCount, 0),
        W = A.longestSession;
    for (let V of Q.sessionStats)
        if (!W || V.duration > W.duration) W = V;
    let K = A.firstSessionDate;
    for (let V of Q.sessionStats)
        if (!K || V.timestamp < K) K = V.timestamp;
    return {
        version: GD1,
        lastComputedDate: B,
        dailyActivity: Array.from(G.values()).sort((V, H) => V.date.localeCompare(H.date)),
        dailyModelTokens: Array.from(Z.entries()).map(([V, H]) => ({
            date: V,
            tokensByModel: H
        })).sort((V, H) => V.date.localeCompare(H.date)),
        modelUsage: Y,
        totalSessions: X,
        totalMessages: I,
        longestSession: W,
        firstSessionDate: K,
        hourCounts: J
    }
}

