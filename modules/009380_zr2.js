function zr2(A) {
    return A.flatMap((Q) => {
        switch (Q.type) {
            case "assistant":
                return [{
                    type: "assistant",
                    message: Q.message,
                    uuid: Q.uuid,
                    requestId: void 0,
                    timestamp: new Date().toISOString()
                }];
            case "user":
                return [{
                    type: "user",
                    message: Q.message,
                    uuid: Q.uuid ?? aA7(),
                    timestamp: new Date().toISOString(),
                    isMeta: Q.isSynthetic
                }];
            case "system":
                if (Q.subtype === "compact_boundary") {
                    let B = Q;
                    return [{
                        type: "system",
                        content: "Conversation compacted",
                        level: "info",
                        subtype: "compact_boundary",
                        compactMetadata: {
                            trigger: B.compact_metadata.trigger,
                            preTokens: B.compact_metadata.pre_tokens
                        },
                        uuid: Q.uuid,
                        timestamp: new Date().toISOString()
                    }]
                }
                return [];
            default:
                return []
        }
    })
}

