async function ol2({
    question: A,
    cacheSafeParams: Q
}) {
    let B = {
            ...Q.toolUseContext,
            options: {
                ...Q.toolUseContext.options,
                maxThinkingTokens: 0
            }
        },
        G = await f9A({
            promptMessages: [f0({
                content: A
            })],
            cacheSafeParams: {
                ...Q,
                toolUseContext: B
            },
            canUseTool: async () => ({
                behavior: "deny",
                message: "Side questions cannot use tools",
                decisionReason: {
                    type: "other",
                    reason: "side_question"
                }
            }),
            querySource: "side_question",
            forkLabel: "side_question"
        }),
        Y = G.messages.find((X) => X.type === "assistant")?.message?.content?.find((X) => X.type === "text");
    return {
        response: Y && Y.type === "text" ? Y.text.trim() : null,
        usage: G.totalUsage
    }
}
