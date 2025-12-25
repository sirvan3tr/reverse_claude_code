function CK7(A, Q, B, G, Z, Y, J, X, I, W, K) {
    let V = !1,
        H = !1,
        D, F = new uyA;
    if (K.enableAuthStatus) iE.getInstance().subscribe((d) => {
        F.enqueue({
            type: "auth_status",
            isAuthenticating: d.isAuthenticating,
            output: d.output,
            error: d.error,
            uuid: eD1(),
            session_id: h0()
        })
    });
    let E = Cr2(Z),
        z = [],
        $ = !1,
        L = Z;
    for (let v of E)
        if (v.type === "system" && v.subtype === "hook_response" && v.hook_event === "SessionStart") z.push(v);
    let M = OrA().map((v) => {
            return {
                value: v.value === null ? "default" : v.value,
                displayName: v.label,
                description: v.description
            }
        }),
        R = K.userSpecifiedModel,
        j = [],
        P = [];
    async function b() {
        let v = new Set(Object.keys(J)),
            d = new Set(j.map((zA) => zA.name)),
            e = Array.from(v).some((zA) => !d.has(zA)),
            QA = Array.from(d).some((zA) => !v.has(zA)),
            TA = j.some((zA) => zA.type === "pending");
        if (e || QA || TA) {
            for (let SA of j)
                if (!v.has(SA.name)) {
                    if (SA.type === "connected") await SA.cleanup()
                } let zA = await y82(J, (SA, _A) => A.sendMcpMessage(SA, _A));
            j = zA.clients, P = zA.tools, pD9(j)
        }
    }
    b();
    let S = {
            clients: [],
            tools: [],
            configs: {}
        },
        u = hD9(() => !V),
        g = async () => {
            if (V) return;
            if (V = !0, u.stop(), !$) {
                $ = !0;
                for (let QA of z) F.enqueue(QA)
            }
            await b();
            let v = [...Q, ...j, ...S.clients],
                d = [...G, ...P, ...S.tools],
                e = eF1();
            if (e && !K.jsonSchema) {
                let QA = aI1(e);
                if (QA) d = [...d, QA]
            }
            try {
                let QA;
                while (QA = await sY2(X, I)) {
                    if (QA.mode !== "prompt" && QA.mode !== "orphaned-permission") throw Error("only prompt commands are supported in streaming mode");
                    let TA = QA.value;
                    D = r9();
                    for await (let wA of qe2({
                        commands: B,
                        prompt: TA,
                        promptUuid: QA.uuid,
                        cwd: zK7(),
                        tools: d,
                        verbose: K.verbose,
                        mcpClients: v,
                        maxThinkingTokens: K.maxThinkingTokens,
                        maxTurns: K.maxTurns,
                        maxBudgetUsd: K.maxBudgetUsd,
                        canUseTool: Y,
                        userSpecifiedModel: R,
                        fallbackModel: K.fallbackModel,
                        jsonSchema: eF1() ?? K.jsonSchema,
                        sdkBetas: K.sdkBetas,
                        mutableMessages: L,
                        customSystemPrompt: K.systemPrompt,
                        appendSystemPrompt: K.appendSystemPrompt,
                        getAppState: X,
                        setAppState: I,
                        abortController: D,
                        replayUserMessages: K.replayUserMessages,
                        includePartialMessages: K.includePartialMessages,
                        agents: W,
                        orphanedPermission: QA.orphanedPermission,
                        setSDKStatus: (zA) => {
                            F.enqueue({
                                type: "system",
                                subtype: "status",
                                status: zA,
                                session_id: h0(),
                                uuid: eD1()
                            })
                        }
                    })) {
                        let zA = (wA.type === "assistant" || wA.type === "user") && wA.parent_tool_use_id,
                            SA = wA.type === "user" && "isReplay" in wA && wA.isReplay;
                        if (!zA && !SA && wA.type !== "stream_event") E.push(wA);
                        F.enqueue(wA)
                    }
                    RF0(), MF0()
                }
            } catch (QA) {
                try {
                    A.write({
                        type: "result",
                        subtype: "error_during_execution",
                        duration_ms: 0,
                        duration_api_ms: 0,
                        is_error: !0,
                        num_turns: 0,
                        session_id: h0(),
                        total_cost_usd: 0,
                        usage: Y_,
                        modelUsage: {},
                        permission_denials: [],
                        uuid: eD1(),
                        errors: [QA instanceof Error ? QA.message : String(QA), ...h8A().map((TA) => TA.error)]
                    })
                } catch {}
                c6(1);
                return
            } finally {
                V = !1, u.start()
            }
            if (H) F.done()
        }, s = function(v, d) {
            F.enqueue({
                type: "control_response",
                response: {
                    subtype: "success",
                    request_id: v.request_id,
                    response: d
                }
            })
        }, c = function(v, d) {
            F.enqueue({
                type: "control_response",
                response: {
                    subtype: "error",
                    request_id: v.request_id,
                    error: d
                }
            })
        };
    return A.setUnexpectedResponseCallback(async (v) => {
        await OK7({
            message: v,
            setAppState: I,
            onEnqueued: () => {
                g()
            }
        })
    }), (async () => {
        let v = !1;
        for await (let d of A.structuredInput) {
            if (d.type === "control_request") {
                if (d.request.subtype === "interrupt") {
                    if (D) D.abort();
                    s(d)
                } else if (d.request.subtype === "initialize") {
                    if (d.request.sdkMcpServers && d.request.sdkMcpServers.length > 0)
                        for (let e of d.request.sdkMcpServers) J[e] = {
                            type: "sdk",
                            name: e
                        };
                    await wK7(d.request, d.request_id, v, F, B, M, A, !!K.enableAuthStatus, K, W), v = !0
                } else if (d.request.subtype === "set_permission_mode") {
                    let e = d.request;
                    I((QA) => ({
                        ...QA,
                        toolPermissionContext: qK7(e, d.request_id, QA.toolPermissionContext, F)
                    })), s(d)
                } else if (d.request.subtype === "set_model") {
                    let e = d.request.model === "default" ? Ii() : d.request.model;
                    R = e, ut(e), s(d)
                } else if (d.request.subtype === "set_max_thinking_tokens") {
                    if (d.request.max_thinking_tokens === null) K.maxThinkingTokens = void 0;
                    else K.maxThinkingTokens = d.request.max_thinking_tokens;
                    s(d)
                } else if (d.request.subtype === "mcp_status") {
                    let e = [...Q, ...j, ...S.clients].map((QA) => {
                        return {
                            name: QA.name,
                            status: QA.type,
                            serverInfo: QA.type === "connected" ? QA.serverInfo : void 0
                        }
                    });
                    s(d, {
                        mcpServers: e
                    })
                } else if (d.request.subtype === "mcp_message") {
                    let e = d.request,
                        QA = j.find((TA) => TA.name === e.server_name);
                    if (QA && QA.type === "connected" && QA.client?.transport?.onmessage) QA.client.transport.onmessage(e.message);
                    s(d)
                } else if (d.request.subtype === "rewind_files") {
                    let e = await X(),
                        QA = await aD9(d.request.user_message_id, e, I);
                    if (!QA) s(d);
                    else c(d, QA)
                } else if (d.request.subtype === "mcp_set_servers") {
                    let e = await MK7(d.request.servers, {
                        configs: J,
                        clients: j,
                        tools: P
                    }, S, I);
                    for (let QA of Object.keys(J)) delete J[QA];
                    if (Object.assign(J, e.newSdkState.configs), j = e.newSdkState.clients, P = e.newSdkState.tools, S = e.newDynamicState, s(d, e.response), e.sdkServersChanged) b()
                }
                continue
            } else if (d.type === "control_response") {
                if (K.replayUserMessages) F.enqueue(d);
                continue
            } else if (d.type === "keep_alive") continue;
            if (v = !0, d.uuid) {
                let e = h0();
                if (await z12(e, d.uuid) || lD9.has(d.uuid)) {
                    if (k(`Skipping duplicate user message: ${d.uuid}`), K.replayUserMessages) k(`Sending acknowledgment for duplicate user message: ${d.uuid}`), F.enqueue({
                        type: "user",
                        message: d.message,
                        session_id: e,
                        parent_tool_use_id: null,
                        uuid: d.uuid,
                        isReplay: !0
                    });
                    continue
                }
                lD9.add(d.uuid)
            }
            I((e) => ({
                ...e,
                queuedCommands: [...e.queuedCommands, {
                    mode: "prompt",
                    value: d.message.content,
                    uuid: d.uuid
                }]
            })), g()
        }
        if (H = !0, !V) F.done()
    })(), F
}

