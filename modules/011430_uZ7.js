function uZ7(A, Q) {
    let B = new Map;
    for (let $ of A.dailyActivity) B.set($.date, {
        ...$
    });
    if (Q)
        for (let $ of Q.dailyActivity) {
            let L = B.get($.date);
            if (L) L.messageCount += $.messageCount, L.sessionCount += $.sessionCount, L.toolCallCount += $.toolCallCount;
            else B.set($.date, {
                ...$
            })
        }
    let G = new Map;
    for (let $ of A.dailyModelTokens) G.set($.date, {
        ...$.tokensByModel
    });
    if (Q)
        for (let $ of Q.dailyModelTokens) {
            let L = G.get($.date);
            if (L)
                for (let [N, M] of Object.entries($.tokensByModel)) L[N] = (L[N] || 0) + M;
            else G.set($.date, {
                ...$.tokensByModel
            })
        }
    let Z = {
        ...A.modelUsage
    };
    if (Q)
        for (let [$, L] of Object.entries(Q.modelUsage))
            if (Z[$]) Z[$] = {
                inputTokens: Z[$].inputTokens + L.inputTokens,
                outputTokens: Z[$].outputTokens + L.outputTokens,
                cacheReadInputTokens: Z[$].cacheReadInputTokens + L.cacheReadInputTokens,
                cacheCreationInputTokens: Z[$].cacheCreationInputTokens + L.cacheCreationInputTokens,
                webSearchRequests: Z[$].webSearchRequests + L.webSearchRequests,
                costUSD: Z[$].costUSD + L.costUSD,
                contextWindow: Math.max(Z[$].contextWindow, L.contextWindow)
            };
            else Z[$] = {
                ...L
            };
    let Y = new Map;
    for (let [$, L] of Object.entries(A.hourCounts)) Y.set(parseInt($, 10), L);
    if (Q)
        for (let [$, L] of Object.entries(Q.hourCounts)) {
            let N = parseInt($, 10);
            Y.set(N, (Y.get(N) || 0) + L)
        }
    let J = Array.from(B.values()).sort(($, L) => $.date.localeCompare(L.date)),
        X = mZ7(J),
        I = Array.from(G.entries()).map(([$, L]) => ({
            date: $,
            tokensByModel: L
        })).sort(($, L) => $.date.localeCompare(L.date)),
        W = A.totalSessions + (Q?.sessionStats.length || 0),
        K = A.totalMessages + (Q?.totalMessages || 0),
        V = A.longestSession;
    if (Q) {
        for (let $ of Q.sessionStats)
            if (!V || $.duration > V.duration) V = $
    }
    let H = A.firstSessionDate,
        D = null;
    if (Q)
        for (let $ of Q.sessionStats) {
            if (!H || $.timestamp < H) H = $.timestamp;
            if (!D || $.timestamp > D) D = $.timestamp
        }
    if (!D && J.length > 0) D = J[J.length - 1].date;
    let F = J.length > 0 ? J.reduce(($, L) => L.messageCount > $.messageCount ? L : $).date : null,
        E = Y.size > 0 ? Array.from(Y.entries()).reduce(($, [L, N]) => N > $[1] ? [L, N] : $)[0] : null,
        z = H && D ? Math.ceil((new Date(D).getTime() - new Date(H).getTime()) / 86400000) + 1 : 0;
    return {
        totalSessions: W,
        totalMessages: K,
        totalDays: z,
        activeDays: B.size,
        streaks: X,
        dailyActivity: J,
        dailyModelTokens: I,
        longestSession: V,
        modelUsage: Z,
        firstSessionDate: H,
        lastSessionDate: D,
        peakActivityDay: F,
        peakActivityHour: E
    }
}
