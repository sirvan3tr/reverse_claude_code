async function* ew({
    messages: A,
    systemPrompt: Q,
    userContext: B,
    systemContext: G,
    canUseTool: Z,
    toolUseContext: Y,
    autoCompactTracking: J,
    fallbackModel: X,
    stopHookActive: I,
    querySource: W,
    maxOutputTokensOverride: K
}) {
    let V = Y.options.sdkBetas;
    if (yield {
            type: "stream_request_start"
        }, !Y.agentId) k9A("query_started");
    let H = Y.queryTracking ? {
            chainId: Y.queryTracking.chainId,
            depth: Y.queryTracking.depth + 1
        } : {
            chainId: Fv2(),
            depth: 0
        },
        D = H.chainId;
    Y = {
        ...Y,
        queryTracking: H
    };
    let F = QS(A),
        E = J,
        z = await Vd(F, void 0, Y);
    if (F = z.messages, z.compactionInfo?.systemMessage) yield z.compactionInfo.systemMessage;
    let {
        compactionResult: $
    } = await CT2(F, Y, W);
    if ($) {
        let {
            preCompactTokenCount: SA,
            postCompactTokenCount: _A,
            compactionUsage: YA
        } = $;
        if (n("tengu_auto_compact_succeeded", {
                originalMessageCount: A.length,
                compactedMessageCount: $.summaryMessages.length + $.attachments.length + $.hookResults.length,
                preCompactTokenCount: SA,
                postCompactTokenCount: _A,
                compactionInputTokens: YA?.input_tokens,
                compactionOutputTokens: YA?.output_tokens,
                compactionCacheReadTokens: YA?.cache_read_input_tokens ?? 0,
                compactionCacheCreationTokens: YA?.cache_creation_input_tokens ?? 0,
                compactionTotalTokens: YA ? YA.input_tokens + (YA.cache_creation_input_tokens ?? 0) + (YA.cache_read_input_tokens ?? 0) + YA.output_tokens : 0,
                queryChainId: D,
                queryDepth: H.depth
            }), !E?.compacted) E = {
            compacted: !0,
            turnId: Fv2(),
            turnCounter: 0
        };
        let RA = [$.boundaryMarker, ...$.summaryMessages, ...$.attachments, ...$.hookResults, ...$.messagesToKeep ?? []];
        for (let EA of RA) yield EA;
        F = RA
    }
    Y = {
        ...Y,
        messages: F
    };
    let L = [],
        N = [],
        R = await $X("tengu_streaming_tool_execution2") ? new _F0(Y.options.tools, Z, Y) : null,
        j = await Y.getAppState(),
        P = j.toolPermissionContext.mode,
        b = D1A({
            permissionMode: P,
            mainLoopModel: Y.options.mainLoopModel,
            exceeds200kTokens: P === "plan" && c71(F)
        }),
        S = dy2(Q, G),
        u = void 0,
        g = !0;
    try {
        while (g) {
            g = !1;
            try {
                let SA = !1;
                for await (let _A of zHA({
                    messages: v9A(F, B),
                    systemPrompt: S,
                    maxThinkingTokens: Y.options.maxThinkingTokens,
                    tools: Y.options.tools,
                    signal: Y.abortController.signal,
                    options: {
                        async getToolPermissionContext() {
                            return (await Y.getAppState()).toolPermissionContext
                        },
                        model: b,
                        toolChoice: void 0,
                        isNonInteractiveSession: Y.options.isNonInteractiveSession,
                        fallbackModel: X,
                        sdkBetas: V,
                        onStreamingFallback: () => {
                            SA = !0
                        },
                        querySource: W,
                        agents: Y.options.agentDefinitions.activeAgents,
                        hasAppendSystemPrompt: !!Y.options.appendSystemPrompt,
                        maxOutputTokensOverride: K,
                        fetchOverride: u,
                        mcpTools: j.mcp.tools,
                        queryTracking: H,
                        taskIntensityOverride: hH0(),
                        agentId: Y.agentId
                    }
                })) {
                    if (SA) {
                        for (let YA of L) yield {
                            type: "tombstone",
                            message: YA
                        };
                        n("tengu_orphaned_messages_tombstoned", {
                            orphanedMessageCount: L.length,
                            queryChainId: D,
                            queryDepth: H.depth
                        }), L.length = 0
                    }
                    if (yield _A, _A.type === "assistant") {
                        if (L.push(_A), R) {
                            let YA = _A.message.content.filter((RA) => RA.type === "tool_use");
                            for (let RA of YA) R.addTool(RA, _A)
                        }
                    }
                    if (R) {
                        for (let YA of R.getCompletedResults())
                            if (YA.message) yield YA.message, N.push(...GJ([YA.message], Y.options.tools).filter((RA) => RA.type === "user"))
                    }
                }
            } catch (SA) {
                if (SA instanceof m71 && X) {
                    b = X, g = !0, yield* kF0(L, "Model fallback triggered"), L.length = 0, Y.options.mainLoopModel = X, n("tengu_model_fallback_triggered", {
                        original_model: SA.originalModel,
                        fallback_model: X,
                        entrypoint: "cli",
                        queryChainId: D,
                        queryDepth: H.depth
                    }), yield eP(`Model fallback triggered: switching from ${SA.originalModel} to ${SA.fallbackModel}`, "info");
                    continue
                }
                throw SA
            }
        }
    } catch (SA) {
        t(SA instanceof Error ? SA : Error(String(SA)));
        let _A = SA instanceof Error ? SA.message : String(SA);
        n("tengu_query_error", {
            assistantMessages: L.length,
            toolUses: L.flatMap((YA) => YA.message.content.filter((RA) => RA.type === "tool_use")).length,
            queryChainId: D,
            queryDepth: H.depth
        }), yield* kF0(L, _A), yield myA({
            toolUse: !1
        }), OO("Query error", SA);
        return
    }
    if (L.length > 0) Av2([...F, ...L], Q, B, G, Y, W);
    if (L.some((SA) => SA.message.content.some((_A) => _A.type === "text" && sy2(_A.text)))) n("tengu_model_response_keyword_detected", {
        is_overly_agreeable: !0,
        queryChainId: D,
        queryDepth: H.depth
    });
    if (Y.abortController.signal.aborted) {
        if (R) {
            for await (let SA of R.getRemainingResults()) if (SA.message) yield SA.message
        } else yield* kF0(L, "Interrupted by user");
        yield myA({
            toolUse: !1
        });
        return
    }
    let c = L.flatMap((SA) => SA.message.content.filter((_A) => _A.type === "tool_use"));
    if (!L.length || !c.length) {
        yield* ag5(F, L, Q, B, G, Z, Y, W, E, X, I), yield* ng5(F, L, Q, B, G, Z, Y, W, E, X);
        return
    }
    let v = !1,
        d = Y;
    if (R) {
        n("tengu_streaming_tool_execution_used", {
            tool_count: c.length,
            queryChainId: D,
            queryDepth: H.depth
        });
        for await (let SA of R.getRemainingResults()) {
            let _A = SA.message;
            if (!_A) continue;
            if (yield _A, _A && _A.type === "attachment" && _A.attachment.type === "hook_stopped_continuation") v = !0;
            N.push(...GJ([_A], Y.options.tools).filter((YA) => YA.type === "user"))
        }
        d = {
            ...R.getUpdatedContext(),
            queryTracking: H
        }
    } else {
        n("tengu_streaming_tool_execution_not_used", {
            tool_count: c.length,
            queryChainId: D,
            queryDepth: H.depth
        });
        for await (let SA of fF0(c, L, Z, Y)) {
            if (SA.message) {
                if (yield SA.message, SA.message.type === "attachment" && SA.message.attachment.type === "hook_stopped_continuation") v = !0;
                N.push(...GJ([SA.message], Y.options.tools).filter((_A) => _A.type === "user"))
            }
            if (SA.newContext) d = {
                ...SA.newContext,
                queryTracking: H
            }
        }
    }
    if (Y.abortController.signal.aborted) {
        yield myA({
            toolUse: !0
        });
        return
    }
    if (v) return;
    if (E?.compacted) E.turnCounter++, n("tengu_post_autocompact_turn", {
        turnId: E.turnId,
        turnCounter: E.turnCounter,
        queryChainId: D,
        queryDepth: H.depth
    });
    let QA = [...(await d.getAppState()).queuedCommands],
        TA = [];
    n("tengu_query_before_attachments", {
        messagesForQueryCount: F.length,
        assistantMessagesCount: L.length,
        toolResultsCount: N.length,
        queryChainId: D,
        queryDepth: H.depth
    });
    for await (let SA of FHA(null, d, null, QA, [...F, ...L, ...N], W)) if (yield SA, N.push(SA), UJ1(SA)) TA.push(SA);
    let wA = N.filter((SA) => SA.type === "attachment" && SA.attachment.type === "edited_text_file").length;
    n("tengu_query_after_attachments", {
        totalToolResultsCount: N.length,
        fileChangeAttachmentCount: wA,
        queryChainId: D,
        queryDepth: H.depth
    }), eY2(QA, d.setAppState);
    let zA = {
        ...d,
        pendingSteeringAttachments: TA.length > 0 ? TA : void 0,
        queryTracking: H
    };
    yield* ew({
        messages: [...F, ...L, ...N],
        systemPrompt: Q,
        userContext: B,
        systemContext: G,
        canUseTool: Z,
        toolUseContext: zA,
        autoCompactTracking: E,
        fallbackModel: X,
        stopHookActive: I,
        querySource: W
    })
}
