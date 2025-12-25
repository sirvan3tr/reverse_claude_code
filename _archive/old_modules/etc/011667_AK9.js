async function AK9(A, Q, B, G, Z, Y, J, X) {
    let I = J || `hook-${eW9()}`,
        W = Y.agentId ? DWA(Y.agentId) : VP(),
        K = Date.now();
    try {
        let V = oI1(A.prompt(X), G);
        k(`Hooks: Processing agent hook with prompt: ${V}`);
        let H = {
                ...Y,
                onChangeAPIKey: () => {},
                onChangeDynamicMcpConfig: void 0,
                onInstallIDEExtension: void 0,
                resume: void 0,
                options: {
                    ...Y.options,
                    dynamicMcpConfig: void 0,
                    ideInstallationStatus: null,
                    theme: "dark"
                }
            },
            D = await ub({
                input: V,
                mode: "prompt",
                setIsLoading: () => {},
                setToolJSX: () => {},
                context: H
            });
        if (!D.shouldQuery) {
            let R = D.messages.map((j) => {
                if (j.type === "user" && j.message?.content) {
                    if (typeof j.message.content === "string") return j.message.content;
                    return j.message.content.filter((P) => P.type === "text").map((P) => P.text).join("")
                }
                return ""
            }).join(`
`);
            return {
                hook: A,
                outcome: "success",
                message: Q4({
                    type: "hook_success",
                    hookName: Q,
                    toolUseID: I,
                    hookEvent: B,
                    content: R
                })
            }
        }
        let F = D.messages;
        k(`Hooks: Starting agent query with ${F.length} messages`);
        let E = A.timeout ? A.timeout * 1000 : 60000,
            z = r9(),
            {
                signal: $,
                cleanup: L
            } = tb(Z, AbortSignal.timeout(E)),
            N = () => z.abort();
        $.addEventListener("abort", N);
        let M = z.signal;
        try {
            let R = SC0(),
                P = [...Y.options.tools.filter((e) => e.name !== xz).filter((e) => !lyA.has(e.name)), R],
                b = [`You are verifying a stop condition in Claude Code. Your task is to verify that the agent completed the given plan. The conversation transcript is available at: ${W}
You can read this file to analyze the conversation history if needed.

Use the available tools to inspect the codebase and verify the condition.
Use as few steps as possible - be efficient and direct.

When done, return your result using the ${xz} tool with:
- ok: true if the condition is met
- ok: false with reason if the condition is not met`],
                S = A.model ?? UK(),
                u = 50,
                g = Y$(`hook-agent-${eW9()}`),
                s = {
                    ...Y,
                    agentId: g,
                    abortController: z,
                    options: {
                        ...Y.options,
                        tools: P,
                        mainLoopModel: S,
                        isNonInteractiveSession: !0,
                        maxThinkingTokens: 0
                    },
                    setInProgressToolUseIDs: () => {},
                    async getAppState() {
                        let e = await Y.getAppState(),
                            QA = e.toolPermissionContext.alwaysAllowRules.session ?? [];
                        return {
                            ...e,
                            toolPermissionContext: {
                                ...e.toolPermissionContext,
                                mode: "dontAsk",
                                alwaysAllowRules: {
                                    ...e.toolPermissionContext.alwaysAllowRules,
                                    session: [...QA, `Read(/${W})`]
                                }
                            }
                        }
                    }
                };
            SvA(Y.setAppState, g);
            let c = null,
                v = 0,
                d = !1;
            for await (let e of agentQueryLoop({
                messages: F,
                systemPrompt: b,
                userContext: {},
                systemContext: {},
                canUseTool: V$,
                toolUseContext: s,
                querySource: "hook_agent"
            })) {
                if (m4A(e, () => {}, (QA) => Y.setResponseLength((TA) => TA + QA.length), Y.setStreamMode ?? (() => {}), () => {}), e.type === "stream_event" || e.type === "stream_request_start") continue;
                if (e.type === "assistant") {
                    if (v++, v >= 50) {
                        d = !0, k(`Hooks: Agent turn ${v} hit max turns, aborting`), z.abort();
                        break
                    }
                }
                if (e.type === "attachment" && e.attachment.type === "structured_output") {
                    let QA = ZDA.safeParse(e.attachment.data);
                    if (QA.success) {
                        c = QA.data, k(`Hooks: Got structured output: ${JSON.stringify(c)}`), z.abort();
                        break
                    }
                }
            }
            if ($.removeEventListener("abort", N), L(), jvA(Y.setAppState, g), !c) {
                if (d) return k("Hooks: Agent hook did not complete within 50 turns"), n("tengu_agent_stop_hook_max_turns", {
                    durationMs: Date.now() - K,
                    turnCount: v
                }), {
                    hook: A,
                    outcome: "cancelled"
                };
                return k("Hooks: Agent hook did not return structured output"), n("tengu_agent_stop_hook_error", {
                    durationMs: Date.now() - K,
                    turnCount: v,
                    errorType: 1
                }), {
                    hook: A,
                    outcome: "cancelled"
                }
            }
            if (!c.ok) return k(`Hooks: Agent hook condition was not met: ${c.reason}`), {
                hook: A,
                outcome: "blocking",
                blockingError: {
                    blockingError: `Agent hook condition was not met: ${c.reason}`,
                    command: A.prompt(X)
                }
            };
            return k("Hooks: Agent hook condition was met"), n("tengu_agent_stop_hook_success", {
                durationMs: Date.now() - K,
                turnCount: v
            }), {
                hook: A,
                outcome: "success",
                message: Q4({
                    type: "hook_success",
                    hookName: Q,
                    toolUseID: I,
                    hookEvent: B,
                    content: "Condition met"
                })
            }
        } catch (R) {
            if ($.removeEventListener("abort", N), L(), M.aborted) return {
                hook: A,
                outcome: "cancelled"
            };
            throw R
        }
    } catch (V) {
        let H = V instanceof Error ? V.message : String(V);
        return k(`Hooks: Agent hook error: ${H}`), n("tengu_agent_stop_hook_error", {
            durationMs: Date.now() - K,
            errorType: 2
        }), {
            hook: A,
            outcome: "non_blocking_error",
            message: Q4({
                type: "hook_non_blocking_error",
                hookName: Q,
                toolUseID: I,
                hookEvent: B,
                stderr: `Error executing agent hook: ${H}`,
                stdout: "",
                exitCode: 1
            })
        }
    }
}
