function f0({
    content: A,
    isMeta: Q,
    isVisibleInTranscriptOnly: B,
    isCompactSummary: G,
    toolUseResult: Z,
    uuid: Y,
    thinkingMetadata: J,
    timestamp: X,
    todos: I,
    imagePasteIds: W
}) {
    return {
        type: "user",
        message: {
            role: "user",
            content: A || XL
        },
        isMeta: Q,
        isVisibleInTranscriptOnly: B,
        isCompactSummary: G,
        uuid: Y ?? U_(),
        timestamp: X ?? new Date().toISOString(),
        toolUseResult: Z,
        thinkingMetadata: J,
        todos: I,
        imagePasteIds: W
    }
}

