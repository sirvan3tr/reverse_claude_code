async function NJ1(A, Q, B, G, Z = !1) {
    try {
        if (A.length === 0) throw Error(YyA);
        let Y = gK(A),
            J = uj2(A),
            X = {};
        try {
            X = mj2(J)
        } catch (d) {
            t(d)
        }
        let I = await Q.getAppState();
        n71(I.toolPermissionContext, "summary"), Q.setSpinnerColor?.("claudeBlue_FOR_SYSTEM_SPINNER"), Q.setSpinnerShimmerColor?.("claudeBlueShimmer_FOR_SYSTEM_SPINNER"), Q.setSpinnerMessage?.("Running PreCompact hooks..."), Q.setSDKStatus?.("compacting");
        let W = await _H0({
            trigger: Z ? "auto" : "manual",
            customInstructions: G ?? null
        }, Q.abortController.signal);
        if (W.newCustomInstructions) G = G ? `${G}

${W.newCustomInstructions}` : W.newCustomInstructions;
        let K = W.userDisplayMessage;
        Q.setStreamMode?.("requesting"), Q.setResponseLength?.(() => 0), Q.setSpinnerMessage?.("Compacting conversation");
        let V = aY0(G),
            H = f0({
                content: V
            }),
            F = streamLLMResponse({
                messages: GJ([...QS(A), H]),
                systemPrompt: ["You are a helpful AI assistant tasked with summarizing conversations."],
                maxThinkingTokens: 0,
                tools: jc([W3, ...I.mcp.tools], "name"),
                signal: Q.abortController.signal,
                options: {
                    async getToolPermissionContext() {
                        return (await Q.getAppState()).toolPermissionContext
                    },
                    model: p3(),
                    toolChoice: void 0,
                    isNonInteractiveSession: Q.options.isNonInteractiveSession,
                    hasAppendSystemPrompt: !!Q.options.appendSystemPrompt,
                    maxOutputTokensOverride: gF1,
                    querySource: "compact",
                    agents: Q.options.agentDefinitions.activeAgents,
                    mcpTools: []
                }
            })[Symbol.asyncIterator](),
            E = await F.next(),
            z = !1,
            $;
        while (!E.done) {
            let d = E.value;
            if (!z && d.type === "stream_event" && d.event.type === "content_block_start" && d.event.content_block.type === "text") z = !0, Q.setStreamMode?.("responding");
            if (d.type === "stream_event" && d.event.type === "content_block_delta" && d.event.delta.type === "text_delta") {
                let e = d.event.delta.text.length;
                Q.setResponseLength?.((QA) => QA + e)
            }
            if (d.type === "assistant") $ = d;
            E = await F.next()
        }
        if (!$) throw Error("Failed to get summary response from streaming");
        let L = _9A($);
        if (!L) throw n("tengu_compact_failed", {
            reason: "no_summary",
            preCompactTokenCount: Y
        }), Error("Failed to generate conversation summary - response did not contain valid text content");
        else if (L.startsWith(SV)) throw n("tengu_compact_failed", {
            reason: "api_error",
            preCompactTokenCount: Y
        }), Error(L);
        else if (L.startsWith(uKA)) throw n("tengu_compact_failed", {
            reason: "prompt_too_long",
            preCompactTokenCount: Y
        }), Error(Yy5);
        let N = CY2(Q.readFileState);
        Q.readFileState.clear();
        let [M, R] = await Promise.all([Xy5(N, Q, By5), Ky5(Q)]), j = [...M, ...R], P = Iy5(Q.agentId ?? h0());
        if (P) j.push(P);
        let b = RH0(Q.agentId);
        if (b) j.push(b);
        let S = Wy5();
        if (S) j.push(S);
        Q.setSpinnerMessage?.("Running SessionStart hooks...");
        let u = await KL("compact"),
            g = gK([$]),
            s = jo($);
        n("tengu_compact", {
            preCompactTokenCount: Y,
            postCompactTokenCount: g,
            compactionInputTokens: s?.input_tokens,
            compactionOutputTokens: s?.output_tokens,
            compactionCacheReadTokens: s?.cache_read_input_tokens ?? 0,
            compactionCacheCreationTokens: s?.cache_creation_input_tokens ?? 0,
            compactionTotalTokens: s ? s.input_tokens + (s.cache_creation_input_tokens ?? 0) + (s.cache_read_input_tokens ?? 0) + s.output_tokens : 0,
            ...X
        });
        let c = LJ1(Z ? "auto" : "manual", Y ?? 0),
            v = [f0({
                content: l71(L, B),
                isCompactSummary: !0,
                isVisibleInTranscriptOnly: !0
            })];
        return {
            boundaryMarker: c,
            summaryMessages: v,
            attachments: j,
            hookResults: u,
            userDisplayMessage: K,
            preCompactTokenCount: Y,
            postCompactTokenCount: g,
            compactionUsage: s
        }
    } catch (Y) {
        throw Jy5(Y, Q), Y
    } finally {
        Q.setStreamMode?.("requesting"), Q.setResponseLength?.(() => 0), Q.setSpinnerMessage?.(null), Q.setSDKStatus?.(null), Q.setSpinnerColor?.(null), Q.setSpinnerShimmerColor?.(null)
    }
}
