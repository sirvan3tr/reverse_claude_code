async function* SW9(A, Q, B, G, Z, Y) {
    if (!zB() && (await iy("tengu-off-switch", {
            activated: !1
        })).activated && UZA(Y.model)) {
        n("tengu_off_switch_query", {}), yield cY0(Error(y2A), Y.model);
        return
    }
    let J = x4() === "bedrock" && Y.model.includes("application-inference-profile") ? await IrA(Y.model) ?? Y.model : Y.model;
    _G("query_tool_schema_build_start");
    let X = wiQ(Y.model, Y.sdkBetas),
        I = rv(),
        W = I ? UiQ() : null;
    if (W && x4() !== "bedrock") {
        if (!X.includes(W)) X.push(W)
    }
    let K = await Promise.all(G.map((wA) => HX1(wA, {
        getToolPermissionContext: Y.getToolPermissionContext,
        tools: G,
        agents: Y.agents,
        model: Y.model,
        betas: X,
        deferLoading: I && (wA.isMcp === !0 || lY7(wA))
    })));
    if (I) {
        let wA = G.filter((zA) => zA.isMcp).length;
        k(`Tool search enabled: ${wA} MCP tools will be deferred`)
    }
    _G("query_tool_schema_build_end"), n("tengu_api_before_normalize", {
        preNormalizedMessageCount: A.length
    }), _G("query_message_normalization_start");
    let V = GJ(A, G);
    _G("query_message_normalization_end"), n("tengu_api_after_normalize", {
        postNormalizedMessageCount: V.length
    });
    let H = czB(V);
    Q = [pzB(H), K11({
        isNonInteractive: Y.isNonInteractiveSession,
        hasAppendSystemPrompt: Y.hasAppendSystemPrompt
    }), ...Q, jW9(Y.mcpTools)].filter(Boolean), my2(Q);
    let D = Y.enablePromptCaching ?? WD1(Y.model),
        F = nY7(Q, D),
        E = X.length > 0,
        z = [...K, ...Y.extraToolSchemas ?? []],
        $ = HD() ? {
            systemPrompt: Q.join(`

`),
            querySource: Y.querySource,
            tools: JSON.stringify(z)
        } : void 0,
        L = yO2(Y.model, $, V);
    Y.getToolPermissionContext().then((wA) => {
        Yv2({
            model: Y.model,
            messagesLength: JSON.stringify([...F, ...V, ...K, ...Y.extraToolSchemas ?? []]).length,
            temperature: Y.temperatureOverride ?? 1,
            betas: E ? X : [],
            permissionMode: wA.mode,
            querySource: Y.querySource,
            queryTracking: Y.queryTracking
        })
    });
    let N = Date.now(),
        M = Date.now(),
        R = 0,
        j = void 0,
        P = (wA) => {
            let zA = wA.maxTokensOverride ? Math.min(B, wA.maxTokensOverride - 1) : B,
                SA = x4() === "bedrock" ? [...gg1(wA.model), ...W ? [W] : []] : [],
                _A = Z91(SA);
            dY7(Y.taskIntensityOverride, _A, X);
            let YA = B > 0 ? {
                    budget_tokens: zA,
                    type: "enabled"
                } : void 0,
                RA = B > 0,
                EA = hzB({
                    hasThinking: RA
                }),
                xA = wA?.maxTokensOverride || Y.maxOutputTokensOverride || Math.max(B + 1, kH0(Y.model)),
                DA = Y.enablePromptCaching ?? WD1(wA.model);
            return {
                model: Jg(Y.model),
                messages: iY7(V, DA),
                system: F,
                tools: [...K, ...Y.extraToolSchemas ?? []],
                tool_choice: Y.toolChoice,
                ...E ? {
                    betas: X
                } : {},
                metadata: Ja(),
                max_tokens: xA,
                thinking: YA,
                ...EA && E && X.includes(WcA) ? {
                    context_management: EA
                } : {},
                ..._A
            }
        },
        b = [],
        S = 0,
        u = void 0,
        g = [],
        s = Y_,
        c = 0,
        v = null,
        d = !1,
        e = 0,
        QA = void 0,
        TA = void 0;
    try {
        _G("query_client_creation_start");
        let wA = d71(() => oC({
                maxRetries: 0,
                model: Y.model,
                fetchOverride: Y.fetchOverride
            }), async (SA, _A, YA) => {
                R = _A, M = Date.now();
                let RA = P(YA);
                return wE1(RA, Y.querySource), e = RA.max_tokens, SA.beta.messages.stream(RA, {
                    signal: Z
                })
            }, {
                model: Y.model,
                fallbackModel: Y.fallbackModel,
                maxThinkingTokens: B,
                signal: Z
            }),
            zA;
        do
            if (zA = await wA.next(), !(zA.value instanceof _0A)) yield zA.value; while (!zA.done);
        if (j = zA.value, _G("query_client_creation_end"), b.length = 0, S = 0, u = void 0, g.length = 0, s = Y_, _G("query_api_request_sent"), !Y.agentId) k9A("api_request_sent");
        try {
            let SA = !0,
                _A = null,
                YA = 30000,
                RA = 0,
                EA = 0;
            for await (let DA of j) {
                let mA = Date.now();
                if (_A !== null) {
                    let AA = mA - _A;
                    if (AA > YA) EA++, RA += AA, k(`Streaming stall detected: ${(AA/1000).toFixed(1)}s gap between events (stall #${EA})`, {
                        level: "warn"
                    }), n("tengu_streaming_stall", {
                        stall_duration_ms: AA,
                        stall_count: EA,
                        total_stall_time_ms: RA,
                        event_type: DA.type,
                        model: Y.model,
                        request_id: j.request_id ?? "unknown"
                    })
                }
                if (_A = mA, SA) {
                    if (k("Stream started - received first chunk"), _G("query_first_chunk_received"), !Y.agentId) k9A("first_chunk");
                    Qe2(), SA = !1
                }
                switch (DA.type) {
                    case "message_start": {
                        u = DA.message, S = Date.now() - M, s = pkA(s, DA.message.usage);
                        break
                    }
                    case "content_block_start":
                        switch (DA.content_block.type) {
                            case "tool_use":
                                g[DA.index] = {
                                    ...DA.content_block,
                                    input: ""
                                };
                                break;
                            case "server_tool_use":
                                g[DA.index] = {
                                    ...DA.content_block,
                                    input: ""
                                };
                                break;
                            case "text":
                                g[DA.index] = {
                                    ...DA.content_block,
                                    text: ""
                                };
                                break;
                            case "thinking":
                                g[DA.index] = {
                                    ...DA.content_block,
                                    thinking: ""
                                };
                                break;
                            default:
                                g[DA.index] = {
                                    ...DA.content_block
                                };
                                break
                        }
                        break;
                    case "content_block_delta": {
                        let AA = g[DA.index];
                        if (!AA) throw n("tengu_streaming_error", {
                            error_type: "content_block_not_found_delta",
                            part_type: DA.type,
                            part_index: DA.index
                        }), RangeError("Content block not found");
                        switch (DA.delta.type) {
                            case "citations_delta":
                                break;
                            case "input_json_delta":
                                if (AA.type !== "tool_use" && AA.type !== "server_tool_use") throw n("tengu_streaming_error", {
                                    error_type: "content_block_type_mismatch_input_json",
                                    expected_type: "tool_use",
                                    actual_type: AA.type
                                }), Error("Content block is not a input_json block");
                                if (typeof AA.input !== "string") throw n("tengu_streaming_error", {
                                    error_type: "content_block_input_not_string",
                                    input_type: typeof AA.input
                                }), Error("Content block input is not a string");
                                AA.input += DA.delta.partial_json;
                                break;
                            case "text_delta":
                                if (AA.type !== "text") throw n("tengu_streaming_error", {
                                    error_type: "content_block_type_mismatch_text",
                                    expected_type: "text",
                                    actual_type: AA.type
                                }), Error("Content block is not a text block");
                                AA.text += DA.delta.text;
                                break;
                            case "signature_delta":
                                if (AA.type !== "thinking") throw n("tengu_streaming_error", {
                                    error_type: "content_block_type_mismatch_thinking_signature",
                                    expected_type: "thinking",
                                    actual_type: AA.type
                                }), Error("Content block is not a thinking block");
                                AA.signature = DA.delta.signature;
                                break;
                            case "thinking_delta":
                                if (AA.type !== "thinking") throw n("tengu_streaming_error", {
                                    error_type: "content_block_type_mismatch_thinking_delta",
                                    expected_type: "thinking",
                                    actual_type: AA.type
                                }), Error("Content block is not a thinking block");
                                AA.thinking += DA.delta.thinking;
                                break
                        }
                        break
                    }
                    case "content_block_stop": {
                        let AA = g[DA.index];
                        if (!AA) throw n("tengu_streaming_error", {
                            error_type: "content_block_not_found_stop",
                            part_type: DA.type,
                            part_index: DA.index
                        }), RangeError("Content block not found");
                        if (!u) throw n("tengu_streaming_error", {
                            error_type: "partial_message_not_found",
                            part_type: DA.type
                        }), Error("Message not found");
                        let WA = {
                            message: {
                                ...u,
                                content: cq0([AA], G, Y.agentId)
                            },
                            requestId: j.request_id ?? void 0,
                            type: "assistant",
                            uuid: PW9(),
                            timestamp: new Date().toISOString(),
                            ...{}
                        };
                        b.push(WA), yield WA;
                        break
                    }
                    case "message_delta": {
                        s = pkA(s, DA.usage), v = DA.delta.stop_reason;
                        let AA = zrA(J, s);
                        HrA(AA, s, Y.model), c += AA;
                        let WA = KY2(DA.delta.stop_reason, Y.model);
                        if (WA) yield WA;
                        if (v === "max_tokens") n("tengu_max_tokens_reached", {
                            max_tokens: e
                        }), yield eJ({
                            content: `${SV}: Claude's response exceeded the ${e} output token maximum. To configure this behavior, set the CLAUDE_CODE_MAX_OUTPUT_TOKENS environment variable.`
                        });
                        if (v === "model_context_window_exceeded") n("tengu_context_window_exceeded", {
                            max_tokens: e,
                            output_tokens: s.output_tokens
                        }), yield eJ({
                            content: `${SV}: The model has reached its context window limit.`
                        });
                        break
                    }
                    case "message_stop":
                        break
                }
                yield {
                    type: "stream_event",
                    event: DA
                }
            }
            if (EA > 0) k(`Streaming completed with ${EA} stall(s), total stall time: ${(RA/1000).toFixed(1)}s`, {
                level: "warn"
            }), n("tengu_streaming_stall_summary", {
                stall_count: EA,
                total_stall_time_ms: RA,
                model: Y.model,
                request_id: j.request_id ?? "unknown"
            });
            let xA = (await j.withResponse()).response;
            mY0(xA.headers), QA = xA.headers
        } catch (SA) {
            if (SA instanceof LX)
                if (Z.aborted) throw k(`Streaming aborted by user: ${SA instanceof Error?SA.message:String(SA)}`), SA;
                else throw k(`Streaming timeout (SDK abort): ${SA.message}`, {
                    level: "error"
                }), new Ov({
                    message: "Request timed out"
                });
            if (k(`Error streaming, falling back to non-streaming mode: ${SA instanceof Error?SA.message:String(SA)}`, {
                    level: "error"
                }), d = !0, Y.onStreamingFallback) Y.onStreamingFallback();
            n("tengu_streaming_fallback_to_non_streaming", {
                model: Y.model,
                error: SA instanceof Error ? SA.name : String(SA),
                attemptNumber: R,
                maxOutputTokens: e,
                maxThinkingTokens: B
            });
            let _A = d71(() => oC({
                    maxRetries: 0,
                    model: Y.model
                }), async (EA, xA, DA) => {
                    R = xA;
                    let mA = P(DA);
                    wE1(mA, Y.querySource), e = mA.max_tokens;
                    let AA = oY7(mA, aY7);
                    return await EA.beta.messages.create({
                        ...AA,
                        model: Jg(AA.model),
                        temperature: Y.temperatureOverride ?? 1
                    })
                }, {
                    model: Y.model,
                    maxThinkingTokens: B,
                    signal: Z
                }),
                YA;
            do
                if (YA = await _A.next(), YA.value.type === "system") yield YA.value; while (!YA.done);
            let RA = {
                message: {
                    ...YA.value,
                    content: cq0(YA.value.content, G, Y.agentId)
                },
                requestId: j.request_id ?? void 0,
                type: "assistant",
                uuid: PW9(),
                timestamp: new Date().toISOString(),
                ...{}
            };
            b.push(RA), yield RA
        }
    } catch (wA) {
        k(`Error in non-streaming fallback: ${wA instanceof Error?wA.message:String(wA)}`, {
            level: "error"
        });
        let zA = wA,
            SA = Y.model;
        if (wA instanceof _o) zA = wA.originalError, SA = wA.retryContext.model;
        if (zA instanceof F9) dY0(zA);
        let _A = j?.request_id || (zA instanceof F9 ? zA.requestID : void 0) || (zA instanceof F9 ? zA.error?.request_id : void 0);
        if (Jv2({
                error: zA,
                model: SA,
                messageCount: V.length,
                messageTokens: gK(V),
                durationMs: Date.now() - M,
                durationMsIncludingRetries: Date.now() - N,
                attempt: R,
                requestId: _A,
                didFallBackToNonStreaming: d,
                queryTracking: Y.queryTracking,
                querySource: Y.querySource,
                llmSpan: L
            }), zA instanceof LX) {
            JM0(j);
            return
        }
        yield cY0(zA, SA, {
            messages: A,
            messagesForAPI: V
        }), JM0(j);
        return
    }
    Y.getToolPermissionContext().then((wA) => {
        Xv2({
            model: b[0]?.message.model ?? u?.model ?? Y.model,
            preNormalizedModel: Y.model,
            usage: s,
            start: M,
            startIncludingRetries: N,
            attempt: R,
            messageCount: V.length,
            messageTokens: gK(V),
            requestId: j?.request_id ?? null,
            stopReason: v,
            ttftMs: S,
            didFallBackToNonStreaming: d,
            querySource: Y.querySource,
            headers: QA,
            costUSD: c,
            queryTracking: Y.queryTracking,
            permissionMode: wA.mode,
            newMessages: b,
            llmSpan: L
        })
    }), JM0(j)
}

