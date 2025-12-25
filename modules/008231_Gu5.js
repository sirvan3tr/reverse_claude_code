async function* Gu5(A, Q, B, G, Z, Y, J) {
    let X = Date.now();
    try {
        let I = await A.getAppState();
        for await (let W of dF0(Q.name, G, B, A, I.toolPermissionContext.mode, A.abortController.signal)) try {
            if (W.message) yield {
                type: "message",
                message: {
                    message: W.message
                }
            };
            if (W.blockingError) {
                let K = uF0(`PreToolUse:${Q.name}`, W.blockingError);
                yield {
                    type: "hookPermissionResult",
                    hookPermissionResult: {
                        behavior: "deny",
                        message: K,
                        decisionReason: {
                            type: "hook",
                            hookName: `PreToolUse:${Q.name}`,
                            reason: K
                        }
                    }
                }
            }
            if (W.preventContinuation) {
                if (yield {
                        type: "preventContinuation",
                        shouldPreventContinuation: !0
                    }, W.stopReason) yield {
                    type: "stopReason",
                    stopReason: W.stopReason
                }
            }
            if (W.permissionBehavior !== void 0) {
                k(`Hook result has permissionBehavior=${W.permissionBehavior}`);
                let K = {
                    type: "hook",
                    hookName: `PreToolUse:${Q.name}`,
                    reason: W.hookPermissionDecisionReason
                };
                if (W.permissionBehavior === "allow") yield {
                    type: "hookPermissionResult",
                    hookPermissionResult: {
                        behavior: "allow",
                        updatedInput: W.updatedInput || B,
                        decisionReason: K
                    }
                };
                else yield {
                    type: "hookPermissionResult",
                    hookPermissionResult: {
                        behavior: W.permissionBehavior,
                        message: W.hookPermissionDecisionReason || `Hook PreToolUse:${Q.name} ${BY2(W.permissionBehavior)} this tool`,
                        decisionReason: K
                    }
                }
            }
            if (A.abortController.signal.aborted) {
                n("tengu_pre_tool_hooks_cancelled", {
                    toolName: Q.name,
                    queryChainId: A.queryTracking?.chainId,
                    queryDepth: A.queryTracking?.depth
                }), yield {
                    type: "message",
                    message: {
                        message: Q4({
                            type: "hook_cancelled",
                            hookName: `PreToolUse:${Q.name}`,
                            toolUseID: G,
                            hookEvent: "PreToolUse"
                        })
                    }
                }, yield {
                    type: "stop"
                };
                return
            }
        } catch (K) {
            t(K instanceof Error ? K : Error(String(K)));
            let V = Date.now() - X;
            n("tengu_pre_tool_hook_error", {
                messageID: Z,
                toolName: Q.name,
                isMcp: Q.isMcp ?? !1,
                duration: V,
                queryChainId: A.queryTracking?.chainId,
                queryDepth: A.queryTracking?.depth,
                ...J ? {
                    mcpServerType: J
                } : {},
                ...Y ? {
                    requestId: Y
                } : {}
            }), yield {
                type: "message",
                message: {
                    message: Q4({
                        type: "hook_error_during_execution",
                        content: NX1(K),
                        hookName: `PreToolUse:${Q.name}`,
                        toolUseID: G,
                        hookEvent: "PreToolUse"
                    })
                }
            }, yield {
                type: "stop"
            }
        }
    } catch (I) {
        t(I instanceof Error ? I : Error(String(I))), yield {
            type: "stop"
        };
        return
    }
}

