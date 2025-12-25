async function* Qu5(A, Q, B, G, Z, Y, J, X) {
    let I = Date.now();
    try {
        let K = (await A.getAppState()).toolPermissionContext.mode,
            V = Y;
        for await (let H of pF0(Q.name, B, Z.updatedInput, V, A, K, A.abortController.signal)) try {
            if (H.message?.type === "attachment" && H.message.attachment.type === "hook_cancelled") {
                n("tengu_post_tool_hooks_cancelled", {
                    toolName: Q.name,
                    queryChainId: A.queryTracking?.chainId,
                    queryDepth: A.queryTracking?.depth
                }), yield {
                    message: Q4({
                        type: "hook_cancelled",
                        hookName: `PostToolUse:${Q.name}`,
                        toolUseID: B,
                        hookEvent: "PostToolUse"
                    })
                };
                continue
            }
            if (H.message) yield {
                message: H.message
            };
            if (H.blockingError) yield {
                message: Q4({
                    type: "hook_blocking_error",
                    hookName: `PostToolUse:${Q.name}`,
                    toolUseID: B,
                    hookEvent: "PostToolUse",
                    blockingError: H.blockingError
                })
            };
            if (H.preventContinuation) {
                yield {
                    message: Q4({
                        type: "hook_stopped_continuation",
                        message: H.stopReason || "Execution stopped by PostToolUse hook",
                        hookName: `PostToolUse:${Q.name}`,
                        toolUseID: B,
                        hookEvent: "PostToolUse"
                    })
                };
                return
            }
            if (H.additionalContexts && H.additionalContexts.length > 0) yield {
                message: Q4({
                    type: "hook_additional_context",
                    content: H.additionalContexts,
                    hookName: `PostToolUse:${Q.name}`,
                    toolUseID: B,
                    hookEvent: "PostToolUse"
                })
            };
            if (H.updatedMCPToolOutput && J_(Q)) V = H.updatedMCPToolOutput, yield {
                updatedMCPToolOutput: V
            }
        } catch (D) {
            let F = Date.now() - I;
            n("tengu_post_tool_hook_error", {
                messageID: G,
                toolName: Q.name,
                isMcp: Q.isMcp ?? !1,
                duration: F,
                queryChainId: A.queryTracking?.chainId,
                queryDepth: A.queryTracking?.depth,
                ...X ? {
                    mcpServerType: X
                } : {},
                ...J ? {
                    requestId: J
                } : {}
            }), yield {
                message: Q4({
                    type: "hook_error_during_execution",
                    content: NX1(D),
                    hookName: `PostToolUse:${Q.name}`,
                    toolUseID: B,
                    hookEvent: "PostToolUse"
                })
            }
        }
    } catch (W) {
        t(W instanceof Error ? W : Error(String(W)))
    }
}
