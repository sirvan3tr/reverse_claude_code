async function* B4A({
    agentDefinition: A,
    promptMessages: Q,
    toolUseContext: B,
    canUseTool: G,
    isAsync: Z,
    forkContextMessages: Y,
    querySource: J,
    override: X,
    model: I
}) {
    v9("subagents");
    let W = await B.getAppState(),
        K = W.toolPermissionContext.mode,
        V = qZA(A.model, B.options.mainLoopModel, I, K),
        H = X?.agentId ? X.agentId : hBA(),
        F = [...Y ? yF0(Y) : [], ...Q],
        E = Y !== void 0 ? k2A(B.readFileState) : ym(jV1),
        [z, $] = await Promise.all([X?.userContext ?? lK(), X?.systemContext ?? kV()]),
        L = A.permissionMode,
        N = async () => {
            let d = await B.getAppState(),
                e = d.toolPermissionContext;
            if (L && d.toolPermissionContext.mode !== "bypassPermissions") e = {
                ...e,
                mode: L
            };
            if (Z) e = {
                ...e,
                shouldAvoidPermissionPrompts: !0
            };
            return {
                ...d,
                toolPermissionContext: e,
                queuedCommands: []
            }
        }, R = Sr(A, B.options.tools, Z).resolvedTools, j = Array.from(W.toolPermissionContext.additionalWorkingDirectories.keys()), P = X?.systemPrompt ? X.systemPrompt : await CB7(A, B, V, j), b = [], S = X?.abortController ? X.abortController : Z ? new AbortController : B.abortController, u = [];
    for await (let d of $q0(H, A.agentType, S.signal)) if (d.additionalContexts && d.additionalContexts.length > 0) u.push(...d.additionalContexts);
    if (u.length > 0) {
        let d = Q4({
            type: "hook_additional_context",
            content: u,
            hookName: "SubagentStart",
            toolUseID: zB7(),
            hookEvent: "SubagentStart"
        });
        F.push(d)
    }
    let g = A.skills ?? [];
    if (g.length > 0) {
        let d = await Eb(t1()),
            e = [];
        for (let QA of g) {
            if (!Y4A(QA, d)) {
                k(`[Agent: ${A.agentType}] Warning: Skill '${QA}' specified in frontmatter was not found`, {
                    level: "warn"
                });
                continue
            }
            let TA = wS(QA, d);
            if (TA.type !== "prompt") {
                k(`[Agent: ${A.agentType}] Warning: Skill '${QA}' is not a prompt-based skill`, {
                    level: "warn"
                });
                continue
            }
            e.push({
                skillName: QA,
                skill: TA
            })
        }
        for (let {
                skillName: QA,
                skill: TA
            }
            of e) {
            let wA = await TA.getPromptForCommand("", B);
            k(`[Agent: ${A.agentType}] Preloaded skill '${QA}'`);
            let zA = fC0(QA, TA.progressMessage);
            F.push(f0({
                content: [{
                    type: "text",
                    text: zA
                }, ...wA]
            }))
        }
    }
    let s = {
            isNonInteractiveSession: Z ? !0 : B.options.isNonInteractiveSession ?? !1,
            appendSystemPrompt: B.options.appendSystemPrompt,
            tools: R,
            commands: [],
            debug: B.options.debug,
            verbose: B.options.verbose,
            mainLoopModel: V,
            maxThinkingTokens: $d(F),
            mcpClients: B.options.mcpClients,
            mcpResources: B.options.mcpResources,
            agentDefinitions: B.options.agentDefinitions
        },
        c = byA(B, {
            options: s,
            agentId: H,
            messages: F,
            readFileState: E,
            abortController: S,
            getAppState: N,
            shareSetAppState: !Z,
            shareSetResponseLength: !0,
            criticalSystemReminder_EXPERIMENTAL: A.criticalSystemReminder_EXPERIMENTAL
        });
    await D50(F, H).catch((d) => k(`Failed to record sidechain transcript: ${d}`));
    let v = F.length > 0 ? F[F.length - 1].uuid : null;
    for await (let d of ew({
        messages: F,
        systemPrompt: P,
        userContext: z,
        systemContext: $,
        canUseTool: G,
        toolUseContext: c,
        querySource: J
    })) if (d.type === "assistant" || d.type === "user" || d.type === "progress" || d.type === "system" && d.subtype === "compact_boundary") b.push(d), await D50([d], H, v).catch((e) => k(`Failed to record sidechain transcript: ${e}`)), v = d.uuid, yield d;
    if (S.signal.aborted) throw new DX;
    if (Z_(A) && A.callback) A.callback()
}

