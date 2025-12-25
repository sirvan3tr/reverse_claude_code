async function gH9(A, Q, B) {
    let Z = ym(100);
    kL(A);
    let Y = new ikA({
        name: "claude/tengu",
        version: {
            ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
            PACKAGE_URL: "@anthropic-ai/claude-code",
            README_URL: "https://code.claude.com/docs/en/overview",
            VERSION: "2.0.76",
            FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
            BUILD_TIME: "2025-12-22T23:56:12Z"
        }.VERSION
    }, {
        capabilities: {
            tools: {}
        }
    });
    Y.setRequestHandler(zjA, async () => {
        let X = TN(),
            I = Mz(X);
        return {
            tools: await Promise.all(I.map(async (W) => {
                let K;
                if (W.outputSchema) {
                    let V = wHA(W.outputSchema);
                    if (typeof V === "object" && V !== null && "type" in V && V.type === "object") K = V
                }
                return {
                    ...W,
                    description: await W.prompt({
                        getToolPermissionContext: async () => X,
                        tools: I,
                        agents: []
                    }),
                    inputSchema: wHA(W.inputSchema),
                    outputSchema: K
                }
            }))
        }
    }), Y.setRequestHandler(wBA, async ({
        params: {
            name: X,
            arguments: I
        }
    }) => {
        let W = TN(),
            K = Mz(W),
            V = K.find((H) => H.name === X);
        if (!V) throw Error(`Tool ${X} not found`);
        try {
            if (!V.isEnabled()) throw Error(`Tool ${X} is not enabled`);
            let H = p3(),
                D = await V.validateInput?.(I ?? {}, {
                    abortController: r9(),
                    options: {
                        commands: hH9,
                        tools: K,
                        mainLoopModel: H,
                        maxThinkingTokens: 0,
                        mcpClients: [],
                        mcpResources: {},
                        isNonInteractiveSession: !0,
                        debug: Q,
                        verbose: B,
                        agentDefinitions: {
                            activeAgents: [],
                            allAgents: []
                        }
                    },
                    getAppState: async () => gs(),
                    setAppState: () => {},
                    messages: [],
                    setMessages: () => {},
                    readFileState: Z,
                    setInProgressToolUseIDs: () => {},
                    setResponseLength: () => {},
                    updateFileHistoryState: () => {}
                });
            if (D && !D.result) throw Error(`Tool ${X} input is invalid: ${D.message}`);
            let F = await V.call(I ?? {}, {
                abortController: r9(),
                options: {
                    commands: hH9,
                    tools: K,
                    mainLoopModel: p3(),
                    maxThinkingTokens: 0,
                    mcpClients: [],
                    mcpResources: {},
                    isNonInteractiveSession: !0,
                    debug: Q,
                    verbose: B,
                    agentDefinitions: {
                        activeAgents: [],
                        allAgents: []
                    }
                },
                getAppState: async () => gs(),
                setAppState: () => {},
                messages: [],
                setMessages: () => {},
                readFileState: Z,
                setInProgressToolUseIDs: () => {},
                setResponseLength: () => {},
                updateFileHistoryState: () => {}
            }, V$, TF({
                content: []
            }));
            return {
                content: [{
                    type: "text",
                    text: typeof F === "string" ? F : JSON.stringify(F.data)
                }]
            }
        } catch (H) {
            return t(H instanceof Error ? H : Error(String(H))), {
                isError: !0,
                content: [{
                    type: "text",
                    text: (H instanceof Error ? hF0(H) : [String(H)]).filter(Boolean).join(`
`).trim() || "Error"
                }]
            }
        }
    });
    async function J() {
        let X = new _fA;
        await Y.connect(X)
    }
    return await J()
}
