async function* CX1(A, Q, B, G) {
    let Z = A.name,
        Y = HA1(G.options.tools, Z),
        J = Q.message.id,
        X = Q.requestId,
        I = tg5(Z, G.options.mcpClients);
    if (!Y) {
        n("tengu_tool_use_error", {
            error: `No such tool available: ${Z}`,
            toolName: Z,
            toolUseID: A.id,
            isMcp: Z.startsWith("mcp__"),
            queryChainId: G.queryTracking?.chainId,
            queryDepth: G.queryTracking?.depth,
            ...I ? {
                mcpServerType: I
            } : {},
            ...X ? {
                requestId: X
            } : {}
        }), yield {
            message: f0({
                content: [{
                    type: "tool_result",
                    content: `<tool_use_error>Error: No such tool available: ${Z}</tool_use_error>`,
                    is_error: !0,
                    tool_use_id: A.id
                }],
                toolUseResult: `Error: No such tool available: ${Z}`
            })
        };
        return
    }
    let W = A.input;
    try {
        if (G.abortController.signal.aborted) {
            n("tengu_tool_use_cancelled", {
                toolName: Y.name,
                toolUseID: A.id,
                isMcp: Y.isMcp ?? !1,
                queryChainId: G.queryTracking?.chainId,
                queryDepth: G.queryTracking?.depth,
                ...I ? {
                    mcpServerType: I
                } : {},
                ...X ? {
                    requestId: X
                } : {}
            });
            let K = gF0(A.id);
            yield {
                message: f0({
                    content: [K],
                    toolUseResult: vHA
                })
            };
            return
        }
        for await (let K of eg5(Y, A.id, W, G, B, Q, J, X, I)) yield K
    } catch (K) {
        t(K instanceof Error ? K : Error(String(K)));
        let V = K instanceof Error ? K.message : String(K),
            D = `Error calling tool${Y?` (${Y.name})`:""}: ${V}`;
        yield {
            message: f0({
                content: [{
                    type: "tool_result",
                    content: `<tool_use_error>${D}</tool_use_error>`,
                    is_error: !0,
                    tool_use_id: A.id
                }],
                toolUseResult: D
            })
        }
    }
}

