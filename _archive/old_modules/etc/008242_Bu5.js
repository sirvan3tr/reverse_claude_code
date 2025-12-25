async function* Bu5(A, Q, B, G, Z, Y, J, X, I) {
    let W = Date.now();
    try {
        let V = (await A.getAppState()).toolPermissionContext.mode;
        for await (let H of cF0(Q.name, B, Z, Y, A, J, V, A.abortController.signal)) try {
            if (H.message?.type === "attachment" && H.message.attachment.type === "hook_cancelled") {
                n("tengu_post_tool_failure_hooks_cancelled", {
                    toolName: Q.name,
                    queryChainId: A.queryTracking?.chainId,
                    queryDepth: A.queryTracking?.depth
                }), yield {
                    message: Q4({
                        type: "hook_cancelled",
                        hookName: `PostToolUseFailure:${Q.name}`,
                        toolUseID: B,
                        hookEvent: "PostToolUseFailure"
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
                    hookName: `PostToolUseFailure:${Q.name}`,
                    toolUseID: B,
                    hookEvent: "PostToolUseFailure",
                    blockingError: H.blockingError
                })
            };
            if (H.additionalContexts && H.additionalContexts.length > 0) yield {
                message: Q4({
                    type: "hook_additional_context",
                    content: H.additionalContexts,
                    hookName: `PostToolUseFailure:${Q.name}`,
                    toolUseID: B,
                    hookEvent: "PostToolUseFailure"
                })
            }
        } catch (D) {
            let F = Date.now() - W;
            n("tengu_post_tool_failure_hook_error", {
                messageID: G,
                toolName: Q.name,
                isMcp: Q.isMcp ?? !1,
                duration: F,
                queryChainId: A.queryTracking?.chainId,
                queryDepth: A.queryTracking?.depth,
                ...I ? {
                    mcpServerType: I
                } : {},
                ...X ? {
                    requestId: X
                } : {}
            }), yield {
                message: Q4({
                    type: "hook_error_during_execution",
                    content: NX1(D),
                    hookName: `PostToolUseFailure:${Q.name}`,
                    toolUseID: B,
                    hookEvent: "PostToolUseFailure"
                })
            }
        }
    } catch (K) {
        t(K instanceof Error ? K : Error(String(K)))
    }
}
