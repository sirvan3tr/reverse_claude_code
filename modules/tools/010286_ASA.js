var ASA = O(() => {
    y3A();
    o2();
    EB();
    QY2();
    kP();
    J9();
    SJ();
    N0();
    fyA();
    mw();
    EB();
    Nq0();
    ESA();
    Fw();
    WS();
    g9A();
    Uw0();
    Vk();
    C8();
    Rq0();
    Q0();
    zd();
    yg1();
    Tq0 = l(JA(), 1), Lq0 = m.object({
        description: m.string().describe("A short (3-5 word) description of the task"),
        prompt: m.string().describe("The task for the agent to perform"),
        subagent_type: m.string().describe("The type of specialized agent to use for this task"),
        model: m.enum(["sonnet", "opus", "haiku"]).optional().describe("Optional model to use for this agent. If not specified, inherits from parent. Prefer haiku for quick, straightforward tasks to minimize cost and latency."),
        resume: m.string().optional().describe("Optional agent ID to resume from. If provided, the agent will continue from the previous execution transcript."),
        run_in_background: m.boolean().optional().describe("Set to true to run this agent in the background. Use TaskOutput to read the output later.")
    }), PB7 = m.object({
        agentId: m.string(),
        content: m.array(m.object({
            type: m.literal("text"),
            text: m.string()
        })),
        totalToolUseCount: m.number(),
        totalDurationMs: m.number(),
        totalTokens: m.number(),
        usage: m.object({
            input_tokens: m.number(),
            output_tokens: m.number(),
            cache_creation_input_tokens: m.number().nullable(),
            cache_read_input_tokens: m.number().nullable(),
            server_tool_use: m.object({
                web_search_requests: m.number(),
                web_fetch_requests: m.number()
            }).nullable(),
            service_tier: m.enum(["standard", "priority", "batch"]).nullable(),
            cache_creation: m.object({
                ephemeral_1h_input_tokens: m.number(),
                ephemeral_5m_input_tokens: m.number()
            }).nullable()
        })
    }), SB7 = PB7.extend({
        status: m.literal("completed"),
        prompt: m.string()
    }), xB7 = m.object({
        status: m.literal("async_launched"),
        agentId: m.string().describe("The ID of the async agent"),
        description: m.string().describe("The description of the task"),
        prompt: m.string().describe("The prompt for the agent")
    }), yB7 = m.union([SB7, xB7, wv2]);
    Mo = {
        async prompt({
            agents: A
        }) {
            return await AY2(A)
        },
        name: n3,
        async description() {
            return "Launch a new task"
        },
        inputSchema: Lq0,
        outputSchema: yB7,
        async call({
            prompt: A,
            subagent_type: Q,
            description: B,
            model: G,
            resume: Z,
            run_in_background: Y
        }, J, X, I, W) {
            let K = Date.now(),
                V = J.options.agentDefinitions.activeAgents,
                H = V.find((j) => j.agentType === Q);
            if (!H) throw Error(`Agent type '${Q}' not found. Available agents: ${V.map((j)=>j.agentType).join(", ")}`);
            if (H.color) kKA(Q, H.color);
            let D = await J.getAppState(),
                F = D.toolPermissionContext.mode,
                E = qZA(H.model, J.options.mainLoopModel, G, F);
            n("tengu_agent_tool_selected", {
                agent_type: H.agentType,
                model: E,
                source: H.source,
                color: H.color,
                is_built_in_agent: Z_(H)
            });
            let z;
            if (Z) {
                let j = await s81(Y$(Z));
                if (!j) throw Error(`No transcript found for agent ID: ${Z}`);
                z = j
            }
            let $ = H?.forkContext ? J.messages : void 0,
                L;
            try {
                let j = Array.from(D.toolPermissionContext.additionalWorkingDirectories.keys()),
                    P = H.getSystemPrompt({
                        toolUseContext: J
                    });
                L = await XbA([P], E, j)
            } catch (j) {
                k(`Failed to get system prompt for agent ${H.agentType}: ${j instanceof Error?j.message:String(j)}`)
            }
            let N = H?.forkContext ? qv2(A, I) : [f0({
                    content: A
                })],
                M = {
                    prompt: A,
                    resolvedAgentModel: E,
                    isBuiltInAgent: Z_(H),
                    startTime: K
                },
                R = {
                    agentDefinition: H,
                    promptMessages: z ? [...z, ...N] : N,
                    toolUseContext: J,
                    canUseTool: X,
                    forkContextMessages: $,
                    isAsync: Y === !0,
                    querySource: He2(H.agentType, Z_(H)),
                    model: G,
                    override: L ? {
                        systemPrompt: L
                    } : void 0
                };
            if (Y === !0) {
                let j = Z || hBA(),
                    P = IG1({
                        agentId: j,
                        description: B,
                        prompt: A,
                        selectedAgent: H,
                        setAppState: J.setAppState
                    }),
                    b = {
                        agentId: j,
                        parentSessionId: process.env.CLAUDE_CODE_PARENT_SESSION_ID,
                        agentType: "subagent"
                    };
                return RrA(b, async () => {
                    try {
                        let S = [],
                            u = i99();
                        for await (let s of B4A({
                            ...R,
                            override: {
                                ...R.override,
                                agentId: Y$(P.agentId),
                                abortController: P.abortController
                            }
                        })) if (S.push(s), s.type === "assistant") jq0(u, s), zJ0(P.agentId, n99(u), J.setAppState);
                        let g = _q0(S, P.agentId, M);
                        CJ0(g, J.setAppState), p2A(P.agentId, B, "completed", void 0, J.setAppState)
                    } catch (S) {
                        if (S instanceof DX) {
                            lKA(P.agentId, J.setAppState), p2A(P.agentId, B, "killed", void 0, J.setAppState);
                            return
                        }
                        let u = S instanceof Error ? S.message : String(S);
                        $J0(P.agentId, u, J.setAppState), p2A(P.agentId, B, "failed", u, J.setAppState)
                    }
                }), {
                    data: {
                        isAsync: !0,
                        status: "async_launched",
                        agentId: P.agentId,
                        description: B,
                        prompt: A,
                        outputFile: Dw(P.agentId)
                    }
                }
            } else {
                let j = Z ? Y$(Z) : hBA(),
                    P = {
                        agentId: j,
                        parentSessionId: process.env.CLAUDE_CODE_PARENT_SESSION_ID,
                        agentType: "subagent"
                    };
                return RrA(P, async () => {
                    let b = [],
                        S = Date.now();
                    if (N[0] && N[0].type === "user") {
                        let wA = GX(N),
                            zA = wA.find((SA) => SA.type === "user");
                        if (zA && zA.type === "user" && W) W({
                            toolUseID: `agent_${I.message.id}`,
                            data: {
                                message: zA,
                                normalizedMessages: wA,
                                type: "agent_progress",
                                prompt: A,
                                resume: Z,
                                agentId: j
                            }
                        })
                    }
                    let u, g = new Promise((wA) => {
                            u = wA
                        }),
                        s = () => {
                            u()
                        },
                        c = !1,
                        d = setInterval(() => {
                            let wA = Date.now() - S;
                            if (!c && wA >= TB7 && J.setToolJSX) c = !0, clearInterval(d), J.setToolJSX({
                                jsx: Tq0.createElement(yV1, {
                                    onBackground: s
                                }),
                                shouldHidePromptInput: !1,
                                shouldContinueAnimation: !0,
                                showSpinner: !0
                            })
                        }, 100),
                        e = B4A({
                            ...R,
                            override: {
                                ...R.override,
                                agentId: j
                            }
                        })[Symbol.asyncIterator]();
                    try {
                        while (!0) {
                            let wA = e.next(),
                                zA = await Promise.race([wA.then((RA) => ({
                                    type: "message",
                                    result: RA
                                })), g.then(() => ({
                                    type: "background"
                                }))]);
                            if (zA.type === "background") {
                                let RA = IG1({
                                    agentId: j,
                                    description: B,
                                    prompt: A,
                                    selectedAgent: H,
                                    setAppState: J.setAppState
                                });
                                return RrA(P, async () => {
                                    try {
                                        let EA = i99();
                                        for (let DA of b)
                                            if (DA.type === "assistant") jq0(EA, DA);
                                        for await (let DA of B4A({
                                            ...R,
                                            isAsync: !0,
                                            override: {
                                                ...R.override,
                                                agentId: Y$(RA.agentId),
                                                abortController: RA.abortController
                                            }
                                        })) if (b.push(DA), DA.type === "assistant") jq0(EA, DA), zJ0(RA.agentId, n99(EA), J.setAppState);
                                        let xA = _q0(b, RA.agentId, M);
                                        CJ0(xA, J.setAppState), p2A(RA.agentId, B, "completed", void 0, J.setAppState)
                                    } catch (EA) {
                                        if (EA instanceof DX) {
                                            lKA(RA.agentId, J.setAppState), p2A(RA.agentId, B, "killed", void 0, J.setAppState);
                                            return
                                        }
                                        let xA = EA instanceof Error ? EA.message : String(EA);
                                        $J0(RA.agentId, xA, J.setAppState), p2A(RA.agentId, B, "failed", xA, J.setAppState)
                                    }
                                }), {
                                    data: {
                                        isAsync: !0,
                                        status: "async_launched",
                                        agentId: RA.agentId,
                                        description: B,
                                        prompt: A
                                    }
                                }
                            }
                            let {
                                result: SA
                            } = zA;
                            if (SA.done) break;
                            let _A = SA.value;
                            if (b.push(_A), _A.type !== "assistant" && _A.type !== "user") continue;
                            m4A(_A, () => {}, (RA) => J.setResponseLength((EA) => EA + RA.length), () => {}, () => {});
                            let YA = GX(b);
                            for (let RA of GX([_A]))
                                for (let EA of RA.message.content) {
                                    if (EA.type !== "tool_use" && EA.type !== "tool_result") continue;
                                    if (W) W({
                                        toolUseID: `agent_${I.message.id}`,
                                        data: {
                                            message: RA,
                                            normalizedMessages: YA,
                                            type: "agent_progress",
                                            prompt: A,
                                            resume: Z,
                                            agentId: j
                                        }
                                    })
                                }
                        }
                    } finally {
                        if (d) clearInterval(d);
                        if (J.setToolJSX) J.setToolJSX(null)
                    }
                    let QA = KC(b.filter((wA) => wA.type !== "system" && wA.type !== "progress"));
                    if (QA && MX1(QA)) throw new DX;
                    let TA = _q0(b, j, M);
                    return {
                        data: {
                            status: "completed",
                            prompt: A,
                            ...TA
                        }
                    }
                })
            }
        },
        isReadOnly() {
            return !0
        },
        isConcurrencySafe() {
            return !0
        },
        isEnabled() {
            return !0
        },
        userFacingName: wq0,
        userFacingNameBackgroundColor: qq0,
        async checkPermissions(A) {
            return {
                behavior: "allow",
                updatedInput: A
            }
        },
        mapToolResultToToolResultBlockParam(A, Q) {
            if (A.status === "async_launched") return {
                tool_use_id: Q,
                type: "tool_result",
                content: [{
                    type: "text",
                    text: `Async agent launched successfully.
agentId: ${A.agentId} (This is an internal ID for your use, do not mention it to the user. Use this ID to retrieve results with ${uw} when the agent finishes).
The agent is currently working in the background. If you have other tasks you you should continue working on them now. Wait to call ${uw} until either:
- If you want to check on the agent's progress - call ${uw} with block=false to get an immediate update on the agent's status
- If you run out of things to do and the agent is still running - call ${uw} with block=true to idle and wait for the agent's result (do not use block=true unless you completely run out of things to do as it will waste time).`
                }]
            };
            if (A.status === "completed") return {
                tool_use_id: Q,
                type: "tool_result",
                content: [...A.content, {
                    type: "text",
                    text: `agentId: ${A.agentId} (for resuming to continue this agent's work if needed)`
                }]
            };
            throw Error(`Unexpected agent tool result status: ${A.status}`)
        },
        renderToolResultMessage: T99,
        renderToolUseMessage: P99,
        renderToolUseTag: S99,
        renderToolUseProgressMessage: PV1,
        renderToolUseRejectedMessage: x99,
        renderToolUseErrorMessage: y99,
        renderGroupedToolUse: v99
    }
});
