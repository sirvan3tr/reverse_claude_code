async function ub({
    input: A,
    mode: Q,
    setIsLoading: B,
    setToolJSX: G,
    context: Z,
    pastedContents: Y,
    ideSelection: J,
    messages: X,
    setUserInputOnProcessing: I,
    uuid: W,
    isAlreadyProcessing: K,
    thinkingMetadata: V,
    manualThinkingTokens: H,
    querySource: D
}) {
    let F = typeof A === "string" ? A : null;
    if (Q === "prompt" && F !== null) I?.(F);
    try {
        _G("query_process_user_input_base_start");
        let E = await Z.getAppState(),
            z = await Z07(A, Q, B, G, Z, Y, J, X, W, K, V, H, D, E.todos[Z.agentId ?? h0()]);
        if (_G("query_process_user_input_base_end"), !z.shouldQuery) return z;
        _G("query_hooks_start");
        let $ = O4A(A) || "";
        for await (let L of $w0($, E.toolPermissionContext.mode, Z)) {
            if (L.message?.type === "progress") continue;
            if (L.blockingError) {
                let N = Cw0(L.blockingError);
                return {
                    messages: [eP(`${N}

Original prompt: ${A}`, "warning")],
                    shouldQuery: !1,
                    allowedTools: z.allowedTools,
                    maxThinkingTokens: z.maxThinkingTokens
                }
            }
            if (L.preventContinuation) {
                let N = L.stopReason ? `Operation stopped by hook: ${L.stopReason}` : "Operation stopped by hook";
                return z.messages.push(f0({
                    content: N
                })), z.shouldQuery = !1, z
            }
            if (L.additionalContexts && L.additionalContexts.length > 0) z.messages.push(Q4({
                type: "hook_additional_context",
                content: L.additionalContexts.map(Ge2),
                hookName: "UserPromptSubmit",
                toolUseID: `hook-${G07()}`,
                hookEvent: "UserPromptSubmit"
            }));
            if (L.message) switch (L.message.attachment.type) {
                case "hook_success":
                    if (!L.message.attachment.content) break;
                    z.messages.push({
                        ...L.message,
                        attachment: {
                            ...L.message.attachment,
                            content: Ge2(L.message.attachment.content)
                        }
                    });
                    break;
                default:
                    z.messages.push(L.message);
                    break
            }
        }
        return _G("query_hooks_end"), z
    } finally {
        I?.(void 0)
    }
}

