async function* qe2({
    commands: A,
    prompt: Q,
    promptUuid: B,
    cwd: G,
    tools: Z,
    mcpClients: Y,
    verbose: J = !1,
    maxThinkingTokens: X,
    maxTurns: I,
    maxBudgetUsd: W,
    canUseTool: K,
    mutableMessages: V = [],
    customSystemPrompt: H,
    appendSystemPrompt: D,
    userSpecifiedModel: F,
    fallbackModel: E,
    sdkBetas: z,
    jsonSchema: $,
    getAppState: L,
    setAppState: N,
    abortController: M,
    replayUserMessages: R = !1,
    includePartialMessages: j = !1,
    agents: P = [],
    setSDKStatus: b,
    orphanedPermission: S
}) {
    kL(G);
    let u = !mt(),
        g = Date.now(),
        s = [],
        c = async (k1, MQ, F1, $1, a1, z0) => {
            let m0 = await K(k1, MQ, F1, $1, a1, z0);
            if (m0.behavior !== "allow") {
                let j0 = {
                    tool_name: k1.name,
                    tool_use_id: a1,
                    tool_input: MQ
                };
                s.push(j0)
            }
            return m0
        }, v = await L(), d = F ? $K(F) : p3(), [e, QA, TA] = await Promise.all([zb(Z, d, Array.from(v.toolPermissionContext.additionalWorkingDirectories.keys()), Y, v.toolPermissionContext), lK(), typeof H === "string" ? Promise.resolve({}) : kV()]), wA = [...typeof H === "string" ? [H] : e, ...D ? [D] : []], zA = Z.some((k1) => k1.name === xz);
    if ($ && zA) SvA(N, h0());
    let SA = {
        messages: V,
        setMessages: () => {},
        onChangeAPIKey: () => {},
        options: {
            commands: A,
            debug: !1,
            tools: Z,
            verbose: J,
            mainLoopModel: d,
            maxThinkingTokens: X ?? 0,
            mcpClients: Y,
            mcpResources: {},
            ideInstallationStatus: null,
            isNonInteractiveSession: !0,
            customSystemPrompt: H,
            appendSystemPrompt: D,
            agentDefinitions: {
                activeAgents: P,
                allAgents: []
            },
            theme: b1().theme,
            maxBudgetUsd: W,
            sdkBetas: z
        },
        getAppState: L,
        setAppState: N,
        abortController: M ?? r9(),
        readFileState: QV1(V, G),
        setInProgressToolUseIDs: () => {},
        setResponseLength: () => {},
        updateFileHistoryState: (k1) => {
            N((MQ) => ({
                ...MQ,
                fileHistory: k1(MQ.fileHistory)
            }))
        },
        setSDKStatus: b
    };
    if (S)
        for await (let k1 of D07(S, Z, V, SA)) yield k1;
    let {
        messages: _A,
        shouldQuery: YA,
        allowedTools: RA,
        maxThinkingTokens: EA,
        model: xA
    } = await ub({
        input: Q,
        mode: "prompt",
        setIsLoading: () => {},
        setToolJSX: () => {},
        context: {
            ...SA,
            messages: V
        },
        messages: V,
        uuid: B,
        querySource: "sdk"
    });
    V.push(..._A);
    let DA = X ?? EA ?? 0,
        mA = [...V],
        AA = _A.filter((k1) => k1.type === "user" && !k1.isMeta && !k1.toolUseResult || k1.type === "system" && k1.subtype === "compact_boundary"),
        WA = R ? AA : [];
    N((k1) => ({
        ...k1,
        toolPermissionContext: {
            ...k1.toolPermissionContext,
            alwaysAllowRules: {
                ...k1.toolPermissionContext.alwaysAllowRules,
                command: RA
            }
        }
    }));
    let qA = xA ?? d,
        $A = QV1(mA, G),
        KA = i71($A, SA.readFileState);
    SA = {
        messages: mA,
        setMessages: () => {},
        onChangeAPIKey: () => {},
        options: {
            commands: A,
            debug: !1,
            tools: Z,
            verbose: J,
            mainLoopModel: qA,
            maxThinkingTokens: DA,
            mcpClients: Y,
            mcpResources: {},
            ideInstallationStatus: null,
            isNonInteractiveSession: !0,
            customSystemPrompt: H,
            appendSystemPrompt: D,
            theme: b1().theme,
            agentDefinitions: {
                activeAgents: P,
                allAgents: []
            },
            maxBudgetUsd: W,
            sdkBetas: z
        },
        getAppState: L,
        setAppState: N,
        abortController: M || r9(),
        readFileState: KA,
        setInProgressToolUseIDs: () => {},
        setResponseLength: () => {},
        updateFileHistoryState: SA.updateFileHistoryState,
        setSDKStatus: b
    };
    let kA = zQ()?.outputStyle ?? qD,
        [fA, {
            enabled: Q1
        }] = await Promise.all([KX1(t1()), u7()]);
    if (yield {
            type: "system",
            subtype: "init",
            cwd: G,
            session_id: h0(),
            tools: Z.map((k1) => k1.name),
            mcp_servers: Y.map((k1) => ({
                name: k1.name,
                status: k1.type
            })),
            model: qA,
            permissionMode: v.toolPermissionContext.mode,
            slash_commands: A.map((k1) => k1.name),
            apiKeySource: nE().source,
            betas: z,
            claude_code_version: {
                ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
                PACKAGE_URL: "@anthropic-ai/claude-code",
                README_URL: "https://code.claude.com/docs/en/overview",
                VERSION: "2.0.76",
                FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
                BUILD_TIME: "2025-12-22T23:56:12Z"
            }.VERSION,
            output_style: kA,
            agents: P.map((k1) => k1.agentType),
            skills: fA.map((k1) => k1.name),
            plugins: Q1.map((k1) => ({
                name: k1.name,
                path: k1.path
            })),
            uuid: Fs()
        }, k9A("system_message_yielded"), !YA) {
        for (let k1 of AA) {
            if (k1.type === "user" && typeof k1.message.content === "string" && (k1.message.content.includes("<local-command-stdout>") || k1.message.content.includes("<local-command-stderr>") || k1.isCompactSummary)) mA.push(k1), yield {
                type: "user",
                message: {
                    ...k1.message,
                    content: wX(k1.message.content)
                },
                session_id: h0(),
                parent_tool_use_id: null,
                uuid: k1.uuid,
                isReplay: !k1.isCompactSummary
            };
            if (k1.type === "system" && k1.subtype === "compact_boundary") mA.push(k1), yield {
                type: "system",
                subtype: "compact_boundary",
                session_id: h0(),
                uuid: k1.uuid,
                compact_metadata: {
                    trigger: k1.compactMetadata.trigger,
                    pre_tokens: k1.compactMetadata.preTokens
                }
            }
        }
        if (u) await uBA(mA);
        yield {
            type: "result",
            subtype: "success",
            is_error: !1,
            duration_ms: Date.now() - g,
            duration_api_ms: LO(),
            num_turns: mA.length - 1,
            result: "",
            session_id: h0(),
            total_cost_usd: mD(),
            usage: Y_,
            modelUsage: {},
            permission_denials: s,
            uuid: Fs()
        };
        return
    }
    if (oG() && u) _A.filter(yr).forEach((k1) => {
        $KA((MQ) => {
            N((F1) => ({
                ...F1,
                fileHistory: MQ(F1.fileHistory)
            }))
        }, k1.uuid)
    });
    let W1 = Y_,
        MA = Y_,
        tA = 1,
        m1 = !1,
        _1, H0 = $ ? Lw0(V, xz) : 0;
    for await (let k1 of agentQueryLoop({
        messages: mA,
        systemPrompt: wA,
        userContext: QA,
        systemContext: TA,
        canUseTool: c,
        toolUseContext: SA,
        fallbackModel: E,
        querySource: "sdk"
    })) {
        if (k1.type === "assistant" || k1.type === "user" || k1.type === "system" && k1.subtype === "compact_boundary") {
            if (mA.push(k1), u) await uBA(mA);
            if (!m1 && WA.length > 0) {
                m1 = !0;
                for (let MQ of WA)
                    if (MQ.type === "user") yield {
                        type: "user",
                        message: MQ.message,
                        session_id: h0(),
                        parent_tool_use_id: null,
                        uuid: MQ.uuid,
                        isReplay: !0
                    }
            }
        }
        if (k1.type === "user") tA++;
        switch (k1.type) {
            case "tombstone":
                break;
            case "assistant":
            case "progress":
            case "user":
                V.push(k1), yield* C07(k1);
                break;
            case "stream_event":
                if (k1.event.type === "message_start") MA = Y_, MA = pkA(MA, k1.event.message.usage);
                if (k1.event.type === "message_delta") MA = pkA(MA, k1.event.usage);
                if (k1.event.type === "message_stop") W1 = UX1(W1, MA);
                if (j) yield {
                    type: "stream_event",
                    event: k1.event,
                    session_id: h0(),
                    parent_tool_use_id: null,
                    uuid: Fs()
                };
                break;
            case "attachment":
                if (V.push(k1), fj2(k1.attachment)) yield {
                    type: "system",
                    subtype: "hook_response",
                    session_id: h0(),
                    uuid: k1.uuid,
                    hook_name: k1.attachment.hookName,
                    hook_event: k1.attachment.hookEvent,
                    stdout: k1.attachment.stdout,
                    stderr: k1.attachment.stderr,
                    exit_code: k1.attachment.exitCode
                };
                else if (wJ1(k1.attachment)) yield {
                    type: "system",
                    subtype: "hook_response",
                    session_id: h0(),
                    uuid: k1.uuid,
                    hook_name: k1.attachment.hookName,
                    hook_event: k1.attachment.hookEvent,
                    stdout: k1.attachment.stdout || "",
                    stderr: k1.attachment.stderr || "",
                    exit_code: k1.attachment.exitCode
                };
                else if (R && UJ1(k1)) {
                    let MQ = k1.attachment;
                    if (MQ.type === "queued_command") yield {
                        type: "user",
                        message: {
                            role: "user",
                            content: typeof MQ.prompt === "string" ? MQ.prompt : MQ.prompt
                        },
                        session_id: h0(),
                        parent_tool_use_id: null,
                        uuid: MQ.source_uuid || k1.uuid,
                        isReplay: !0
                    }
                } else if (k1.attachment.type === "structured_output") _1 = k1.attachment.data;
                break;
            case "stream_request_start":
                break;
            case "system":
                if (V.push(k1), k1.subtype === "compact_boundary" && k1.compactMetadata) yield {
                    type: "system",
                    subtype: "compact_boundary",
                    session_id: h0(),
                    uuid: k1.uuid,
                    compact_metadata: {
                        trigger: k1.compactMetadata.trigger,
                        pre_tokens: k1.compactMetadata.preTokens
                    }
                };
                break
        }
        if (k1.type === "user" && I && tA >= I) {
            yield {
                type: "result",
                subtype: "error_max_turns",
                duration_ms: Date.now() - g,
                duration_api_ms: LO(),
                is_error: !1,
                num_turns: tA,
                session_id: h0(),
                total_cost_usd: mD(),
                usage: W1,
                modelUsage: mf(),
                permission_denials: s,
                uuid: Fs(),
                errors: []
            };
            return
        }
        if (W !== void 0 && mD() >= W) {
            yield {
                type: "result",
                subtype: "error_max_budget_usd",
                duration_ms: Date.now() - g,
                duration_api_ms: LO(),
                is_error: !1,
                num_turns: tA,
                session_id: h0(),
                total_cost_usd: mD(),
                usage: W1,
                modelUsage: mf(),
                permission_denials: s,
                uuid: Fs(),
                errors: []
            };
            return
        }
        if (k1.type === "user" && $) {
            let F1 = Lw0(V, xz) - H0,
                $1 = parseInt(process.env.MAX_STRUCTURED_OUTPUT_RETRIES || "5", 10);
            if (F1 >= $1) {
                yield {
                    type: "result",
                    subtype: "error_max_structured_output_retries",
                    duration_ms: Date.now() - g,
                    duration_api_ms: LO(),
                    is_error: !1,
                    num_turns: tA,
                    session_id: h0(),
                    total_cost_usd: mD(),
                    usage: W1,
                    modelUsage: mf(),
                    permission_denials: s,
                    uuid: Fs(),
                    errors: [`Failed to provide valid structured output after ${$1} attempts`]
                };
                return
            }
        }
    }
    let AQ = KC(mA);
    if (!F07(AQ)) {
        yield {
            type: "result",
            subtype: "error_during_execution",
            duration_ms: Date.now() - g,
            duration_api_ms: LO(),
            is_error: !1,
            num_turns: tA,
            session_id: h0(),
            total_cost_usd: mD(),
            usage: W1,
            modelUsage: mf(),
            permission_denials: s,
            uuid: Fs(),
            errors: h8A().map((k1) => k1.error)
        };
        return
    }
    let l0 = "",
        XQ = !1;
    if (AQ.type === "assistant") {
        let k1 = KC(AQ.message.content);
        if (k1?.type === "text") l0 = k1.text;
        XQ = Boolean(AQ.isApiErrorMessage)
    }
    yield {
        type: "result",
        subtype: "success",
        is_error: XQ,
        duration_ms: Date.now() - g,
        duration_api_ms: LO(),
        num_turns: tA,
        result: l0,
        session_id: h0(),
        total_cost_usd: mD(),
        usage: W1,
        modelUsage: mf(),
        permission_denials: s,
        structured_output: _1,
        uuid: Fs()
    }
}
