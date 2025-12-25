var xq0 = O(() => {
    o2();
    j0A();
    CZ();
    EB();
    J9();
    WK();
    c1();
    X49();
    dB7 = m.strictObject({
        query: m.string().min(2).describe("The search query to use"),
        allowed_domains: m.array(m.string()).optional().describe("Only include search results from these domains"),
        blocked_domains: m.array(m.string()).optional().describe("Never include search results from these domains")
    }), pB7 = m.object({
        title: m.string().describe("The title of the search result"),
        url: m.string().describe("The URL of the search result")
    }), cB7 = m.object({
        tool_use_id: m.string().describe("ID of the tool use"),
        content: m.array(pB7).describe("Array of search hits")
    }), lB7 = m.object({
        query: m.string().describe("The search query that was executed"),
        results: m.array(m.union([cB7, m.string()])).describe("Search results and/or text commentary from the model"),
        durationSeconds: m.number().describe("Time taken to complete the search operation")
    });
    hV1 = {
        name: iM,
        async description(A) {
            return `Claude wants to search the web for: ${A.query}`
        },
        userFacingName() {
            return "Web Search"
        },
        getToolUseSummary: J49,
        isEnabled() {
            let A = x4(),
                Q = p3();
            if (A === "firstParty") return !0;
            if (A === "vertex") return Q.includes("claude-opus-4") || Q.includes("claude-sonnet-4") || Q.includes("claude-haiku-4");
            if (A === "foundry") return !0;
            return !1
        },
        inputSchema: dB7,
        outputSchema: lB7,
        isConcurrencySafe() {
            return !0
        },
        isReadOnly() {
            return !0
        },
        async checkPermissions(A) {
            return {
                behavior: "passthrough",
                message: "WebSearchTool requires permission."
            }
        },
        async prompt() {
            return kzB()
        },
        renderToolUseMessage: Q49,
        renderToolUseRejectedMessage: B49,
        renderToolUseErrorMessage: G49,
        renderToolUseProgressMessage: Z49,
        renderToolResultMessage: Y49,
        async validateInput(A) {
            let {
                query: Q,
                allowed_domains: B,
                blocked_domains: G
            } = A;
            if (!Q.length) return {
                result: !1,
                message: "Error: Missing query",
                errorCode: 1
            };
            if (B && G) return {
                result: !1,
                message: "Error: Cannot specify both allowed_domains and blocked_domains in the same request",
                errorCode: 2
            };
            return {
                result: !0
            }
        },
        async call(A, Q, B, G, Z) {
            let Y = performance.now(),
                {
                    query: J
                } = A,
                X = f0({
                    content: "Perform a web search for the query: " + J
                }),
                I = iB7(A),
                W = streamLLMResponse({
                    messages: [X],
                    systemPrompt: ["You are an assistant for performing a web search tool use"],
                    maxThinkingTokens: Q.options.maxThinkingTokens,
                    tools: [],
                    signal: Q.abortController.signal,
                    options: {
                        getToolPermissionContext: async () => {
                            return (await Q.getAppState()).toolPermissionContext
                        },
                        model: p3(),
                        toolChoice: void 0,
                        isNonInteractiveSession: Q.options.isNonInteractiveSession,
                        hasAppendSystemPrompt: !!Q.options.appendSystemPrompt,
                        extraToolSchemas: [I],
                        querySource: "web_search_tool",
                        agents: Q.options.agentDefinitions.activeAgents,
                        mcpTools: [],
                        agentId: Q.agentId
                    }
                }),
                K = [],
                V = null,
                H = "",
                D = 0,
                F = new Map;
            for await (let M of W) {
                if (K.push(M), M.type === "stream_event" && M.event?.type === "content_block_start") {
                    let R = M.event.content_block;
                    if (R && R.type === "server_tool_use") {
                        V = R.id, H = "";
                        continue
                    }
                }
                if (V && M.type === "stream_event" && M.event?.type === "content_block_delta") {
                    let R = M.event.delta;
                    if (R?.type === "input_json_delta" && R.partial_json) {
                        H += R.partial_json;
                        try {
                            let j = H.match(/"query"\s*:\s*"((?:[^"\\]|\\.)*)"/);
                            if (j && j[1]) {
                                let P = JSON.parse('"' + j[1] + '"');
                                if (!F.has(V) || F.get(V) !== P) {
                                    if (F.set(V, P), D++, Z) Z({
                                        toolUseID: `search-progress-${D}`,
                                        data: {
                                            type: "query_update",
                                            query: P
                                        }
                                    })
                                }
                            }
                        } catch {}
                    }
                }
                if (M.type === "stream_event" && M.event?.type === "content_block_start") {
                    let R = M.event.content_block;
                    if (R && R.type === "web_search_tool_result") {
                        let j = R.tool_use_id,
                            P = F.get(j) || J,
                            b = R.content;
                        if (D++, Z) Z({
                            toolUseID: j || `search-progress-${D}`,
                            data: {
                                type: "search_results_received",
                                resultCount: Array.isArray(b) ? b.length : 0,
                                query: P
                            }
                        })
                    }
                }
            }
            let z = K.filter((M) => M.type === "assistant").flatMap((M) => M.message.content),
                L = (performance.now() - Y) / 1000;
            return {
                data: nB7(z, J, L)
            }
        },
        mapToolResultToToolResultBlockParam(A, Q) {
            let {
                query: B,
                results: G
            } = A, Z = `Web search results for query: "${B}"

`;
            return G.forEach((Y) => {
                if (typeof Y === "string") Z += Y + `

`;
                else if (Y.content.length > 0) Z += `Links: ${JSON.stringify(Y.content)}

`;
                else Z += `No links found.

`
            }), Z += `
REMINDER: You MUST include the sources above in your response to the user using markdown hyperlinks.`, {
                tool_use_id: Q,
                type: "tool_result",
                content: Z.trim()
            }
        }
    }
});
