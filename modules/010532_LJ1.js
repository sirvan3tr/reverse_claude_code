function LJ1(A, Q) {
    return {
        type: "system",
        subtype: "compact_boundary",
        content: "Conversation compacted",
        isMeta: !1,
        timestamp: new Date().toISOString(),
        uuid: U_(),
        level: "info",
        compactMetadata: {
            trigger: A,
            preTokens: Q
        }
    }
}

