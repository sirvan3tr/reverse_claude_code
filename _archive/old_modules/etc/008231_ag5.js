async function* ag5(A, Q, B, G, Z, Y, J, X, I, W, K) {
    let V = Date.now(),
        H = {
            messages: [...A, ...Q],
            systemPrompt: B,
            userContext: G,
            systemContext: Z,
            toolUseContext: J,
            querySource: X
        };
    if (Gv2(H), process.env.CLAUDE_CODE_ENABLE_PROMPT_SUGGESTION !== "false") Wv2(H);
    try {
        let D = [],
            E = (await J.getAppState()).toolPermissionContext.mode,
            z = lF0(E, J.abortController.signal, void 0, K ?? !1, J.agentId, J, [...A, ...Q]),
            $ = "",
            L = 0,
            N = !1,
            M = "",
            R = !1,
            j = [],
            P = [];
        for await (let b of z) {
            if (b.message) {
                if (yield b.message, b.message.type === "progress" && b.message.toolUseID) {
                    $ = b.message.toolUseID, L++;
                    let S = b.message.data;
                    if (S.command) P.push({
                        command: S.command,
                        promptText: S.promptText
                    })
                }
                if (b.message.type === "attachment") {
                    let S = b.message.attachment;
                    if ("hookEvent" in S && (S.hookEvent === "Stop" || S.hookEvent === "SubagentStop")) {
                        if (S.type === "hook_non_blocking_error") j.push(S.stderr || `Exit code ${S.exitCode}`), R = !0;
                        else if (S.type === "hook_error_during_execution") j.push(S.content), R = !0;
                        else if (S.type === "hook_success") {
                            if (S.stdout && S.stdout.trim() || S.stderr && S.stderr.trim()) R = !0
                        }
                    }
                }
            }
            if (b.blockingError) {
                let S = f0({
                    content: mF0(b.blockingError),
                    isMeta: !0
                });
                D.push(S), yield S, R = !0, j.push(b.blockingError.blockingError)
            }
            if (b.preventContinuation) N = !0, M = b.stopReason || "Stop hook prevented continuation", yield Q4({
                type: "hook_stopped_continuation",
                message: M,
                hookName: "Stop",
                toolUseID: $,
                hookEvent: "Stop"
            });
            if (J.abortController.signal.aborted) {
                n("tengu_pre_stop_hooks_cancelled", {
                    queryChainId: J.queryTracking?.chainId,
                    queryDepth: J.queryTracking?.depth
                }), yield myA({
                    toolUse: !1
                });
                return
            }
        }
        if (L > 0) {
            if (yield $v2(L, P, j, N, M, R, "suggestion", $), j.length > 0) J.addNotification?.({
                key: "stop-hook-error",
                text: "Stop hook error occurred · ctrl+o to see",
                priority: "immediate"
            })
        }
        if (N) return;
        if (D.length > 0) yield* agentQueryLoop({
            messages: [...A, ...Q, ...D],
            systemPrompt: B,
            userContext: G,
            systemContext: Z,
            canUseTool: Y,
            toolUseContext: J,
            autoCompactTracking: I,
            fallbackModel: W,
            stopHookActive: !0,
            querySource: X
        })
    } catch (D) {
        let F = Date.now() - V;
        n("tengu_stop_hook_error", {
            duration: F,
            queryChainId: J.queryTracking?.chainId,
            queryDepth: J.queryTracking?.depth
        }), yield eP(`Stop hook failed: ${D instanceof Error ? D.message : String(D)}`, "warning")
    }
}
