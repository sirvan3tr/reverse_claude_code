function Og1() {
    hZ((A) => ({
        ...A,
        lastCost: mD(),
        lastAPIDuration: LO(),
        lastAPIDurationWithoutRetries: RT0(),
        lastToolDuration: _T0(),
        lastDuration: MEA(),
        lastLinesAdded: R8A(),
        lastLinesRemoved: _8A(),
        lastTotalInputTokens: yhA(),
        lastTotalOutputTokens: vhA(),
        lastTotalCacheCreationInputTokens: TT0(),
        lastTotalCacheReadInputTokens: jT0(),
        lastTotalWebSearchRequests: PT0(),
        lastModelUsage: Object.fromEntries(Object.entries(mf()).map(([Q, B]) => [Q, {
            inputTokens: B.inputTokens,
            outputTokens: B.outputTokens,
            cacheReadInputTokens: B.cacheReadInputTokens,
            cacheCreationInputTokens: B.cacheCreationInputTokens,
            webSearchRequests: B.webSearchRequests,
            costUSD: B.costUSD
        }])),
        lastSessionId: h0()
    }))
}

