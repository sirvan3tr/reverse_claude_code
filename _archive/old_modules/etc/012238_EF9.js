function EF9(A) {
    let Q = p3(),
        B = qZA(A.model, Q);
    if (!WD1(B)) return;
    try {
        Mo.call({
            prompt: "Warmup",
            subagent_type: A.agentType,
            description: "Warmup"
        }, {
            options: {
                agentDefinitions: {
                    allAgents: [A],
                    activeAgents: [A]
                },
                commands: [],
                debug: !1,
                mainLoopModel: p3(),
                tools: [],
                verbose: !1,
                maxThinkingTokens: 1000,
                mcpClients: [],
                mcpResources: {},
                isNonInteractiveSession: !1
            },
            abortController: new AbortController,
            readFileState: new hO({
                max: 1000
            }),
            getAppState: async () => gs(),
            setAppState: async () => {},
            setMessages: async () => {},
            setInProgressToolUseIDs: async () => {},
            setResponseLength: async () => {},
            updateFileHistoryState: async () => {},
            agentId: Y$("warmup"),
            messages: []
        }, async () => ({
            behavior: "deny",
            message: "Warmup",
            decisionReason: {
                type: "other",
                reason: "Warmup"
            }
        }), TF({
            content: "Warmup"
        }), () => {}).catch(() => {})
    } catch {}
}
