function $X1(A) {
    return async (Q) => {
        try {
            if (!await A.shouldRun(Q)) return;
            let G = Tg5(),
                Z = A.buildMessages(Q);
            Q.queryMessageCount = Z.length;
            let Y = A.systemPrompt ? [A.systemPrompt] : Q.systemPrompt,
                X = A.useTools ?? !0 ? Q.toolUseContext.options.tools : [],
                I = A.getModel(),
                W = await Cd({
                    messages: Z,
                    systemPrompt: Y,
                    maxThinkingTokens: 0,
                    tools: X,
                    signal: r9().signal,
                    options: {
                        getToolPermissionContext: async () => {
                            return (await Q.toolUseContext.getAppState()).toolPermissionContext
                        },
                        model: I,
                        toolChoice: void 0,
                        isNonInteractiveSession: Q.toolUseContext.options.isNonInteractiveSession,
                        hasAppendSystemPrompt: !!Q.toolUseContext.options.appendSystemPrompt,
                        temperatureOverride: 0,
                        agents: Q.toolUseContext.options.agentDefinitions.activeAgents,
                        querySource: A.name,
                        mcpTools: [],
                        agentId: Q.toolUseContext.agentId
                    }
                }),
                K = W.message.content.filter((V) => V.type === "text").map((V) => V.text).join("").trim();
            try {
                let V = A.parseResponse(K, Q);
                A.logResult({
                    type: "success",
                    queryName: A.name,
                    result: V,
                    messageId: W.message.id,
                    model: I,
                    uuid: G
                }, Q)
            } catch (V) {
                A.logResult({
                    type: "error",
                    queryName: A.name,
                    error: V,
                    uuid: G
                }, Q)
            }
        } catch (B) {
            t(B instanceof Error ? B : Error(`API query hook ${A.name} failed`))
        }
    }
}
