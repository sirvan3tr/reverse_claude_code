async function* ms({
    hookInput: A,
    toolUseID: Q,
    matchQuery: B,
    signal: G,
    timeoutMs: Z = sL,
    toolUseContext: Y,
    messages: J
}) {
    if (zQ().disableAllHooks) return;
    let X = A.hook_event_name,
        I = B ? `${X}:${B}` : X;
    if (GK9()) {
        k(`Skipping ${I} hook execution - workspace trust not accepted`);
        return
    }
    let W = Y ? await Y.getAppState() : void 0,
        K = qM0(W, X, A);
    if (K.length === 0) return;
    if (G?.aborted) return;
    n("tengu_run_hook", {
        hookName: I,
        numCommands: K.length
    });
    let V = HD() ? BK9(K) : [];
    if (HD()) VD("hook_execution_start", {
        hook_event: X,
        hook_name: I,
        num_hooks: String(K.length),
        managed_only: String(yo()),
        hook_definitions: JSON.stringify(V),
        hook_source: yo() ? "policySettings" : "merged"
    });
    let H = hO2(X, I, K.length, JSON.stringify(V));
    for (let z of K) yield {
        message: {
            type: "progress",
            data: {
                type: "hook_progress",
                hookEvent: X,
                hookName: I,
                command: d$(z),
                promptText: z.type === "prompt" ? z.prompt : void 0,
                statusMessage: "statusMessage" in z ? z.statusMessage : void 0
            },
            parentToolUseID: Q,
            toolUseID: Q,
            timestamp: new Date().toISOString(),
            uuid: MFA()
        }
    };
    let D = K.map(async function*(z, $) {
            if (z.type === "callback") {
                let R = z.timeout ? z.timeout * 1000 : Z,
                    {
                        signal: j,
                        cleanup: P
                    } = tb(AbortSignal.timeout(R), G);
                yield RJ7({
                    toolUseID: Q,
                    hook: z,
                    hookEvent: X,
                    hookInput: A,
                    signal: j,
                    hookIndex: $
                }).finally(P);
                return
            }
            if (z.type === "function") {
                if (!J) {
                    yield {
                        message: Q4({
                            type: "hook_error_during_execution",
                            hookName: I,
                            toolUseID: Q,
                            hookEvent: X,
                            content: "Messages not provided for function hook"
                        }),
                        outcome: "non_blocking_error",
                        hook: z
                    };
                    return
                }
                yield MJ7({
                    hook: z,
                    messages: J,
                    hookName: I,
                    toolUseID: Q,
                    hookEvent: X,
                    timeoutMs: Z,
                    signal: G
                });
                return
            }
            let L = z.timeout ? z.timeout * 1000 : Z,
                {
                    signal: N,
                    cleanup: M
                } = tb(AbortSignal.timeout(L), G);
            try {
                let R;
                try {
                    R = JSON.stringify(A)
                } catch (u) {
                    t(Error(`Failed to stringify hook ${I} input`, {
                        cause: u
                    })), yield {
                        message: Q4({
                            type: "hook_error_during_execution",
                            hookName: I,
                            toolUseID: Q,
                            hookEvent: X,
                            content: `Failed to prepare hook input: ${u instanceof Error?u.message:String(u)}`
                        }),
                        outcome: "non_blocking_error",
                        hook: z
                    };
                    return
                }
                if (z.type === "prompt") {
                    if (!Y) throw Error("ToolUseContext is required for prompt hooks. This is a bug.");
                    yield await sW9(z, I, X, R, N, Y, J, Q), M?.();
                    return
                }
                if (z.type === "agent") {
                    if (!Y) throw Error("ToolUseContext is required for agent hooks. This is a bug.");
                    if (!J) throw Error("Messages are required for agent hooks. This is a bug.");
                    yield await AK9(z, I, X, R, N, Y, Q, J), M?.();
                    return
                }
                let j = await FD1(z, X, I, R, N, $);
                if (M?.(), j.aborted) {
                    yield {
                        message: Q4({
                            type: "hook_cancelled",
                            hookName: I,
                            toolUseID: Q,
                            hookEvent: X
                        }),
                        outcome: "cancelled",
                        hook: z
                    };
                    return
                }
                let {
                    json: P,
                    plainText: b,
                    validationError: S
                } = ZK9(j.stdout);
                if (S) {
                    yield {
                        message: Q4({
                            type: "hook_non_blocking_error",
                            hookName: I,
                            toolUseID: Q,
                            hookEvent: X,
                            stderr: `JSON validation failed: ${S}`,
                            stdout: j.stdout,
                            exitCode: 1
                        }),
                        outcome: "non_blocking_error",
                        hook: z
                    };
                    return
                }
                if (P) {
                    if (OFA(P)) {
                        yield {
                            outcome: "success",
                            hook: z
                        };
                        return
                    }
                    let u = YK9({
                        json: P,
                        command: z.type === "command" ? z.command : "prompt",
                        hookName: I,
                        toolUseID: Q,
                        hookEvent: X,
                        expectedHookEvent: X,
                        stdout: j.stdout,
                        stderr: j.stderr,
                        exitCode: j.status
                    });
                    if (rW9(P) && !P.suppressOutput && b && j.status === 0) {
                        let g = `${V1.bold(I)} completed`;
                        yield {
                            ...u,
                            message: u.message || Q4({
                                type: "hook_success",
                                hookName: I,
                                toolUseID: Q,
                                hookEvent: X,
                                content: g,
                                stdout: j.stdout,
                                stderr: j.stderr,
                                exitCode: j.status
                            }),
                            outcome: "success",
                            hook: z
                        };
                        return
                    }
                    yield {
                        ...u,
                        outcome: "success",
                        hook: z
                    };
                    return
                }
                if (j.status === 0) {
                    yield {
                        message: Q4({
                            type: "hook_success",
                            hookName: I,
                            toolUseID: Q,
                            hookEvent: X,
                            content: j.stdout.trim(),
                            stdout: j.stdout,
                            stderr: j.stderr,
                            exitCode: j.status
                        }),
                        outcome: "success",
                        hook: z
                    };
                    return
                }
                if (j.status === 2) {
                    yield {
                        blockingError: {
                            blockingError: `[${z.command}]: ${j.stderr||"No stderr output"}`,
                            command: z.command
                        },
                        outcome: "blocking",
                        hook: z
                    };
                    return
                }
                yield {
                    message: Q4({
                        type: "hook_non_blocking_error",
                        hookName: I,
                        toolUseID: Q,
                        hookEvent: X,
                        stderr: `Failed with non-blocking status code: ${j.stderr.trim()||"No stderr output"}`,
                        stdout: j.stdout,
                        exitCode: j.status
                    }),
                    outcome: "non_blocking_error",
                    hook: z
                };
                return
            } catch (R) {
                M?.();
                let j = R instanceof Error ? R.message : String(R);
                yield {
                    message: Q4({
                        type: "hook_non_blocking_error",
                        hookName: I,
                        toolUseID: Q,
                        hookEvent: X,
                        stderr: `Failed to run: ${j}`,
                        stdout: "",
                        exitCode: 1
                    }),
                    outcome: "non_blocking_error",
                    hook: z
                };
                return
            }
        }),
        F = {
            success: 0,
            blocking: 0,
            non_blocking_error: 0,
            cancelled: 0
        },
        E;
    for await (let z of xHA(D)) {
        if (F[z.outcome]++, z.preventContinuation) yield {
            preventContinuation: !0,
            stopReason: z.stopReason
        };
        if (z.blockingError) yield {
            blockingError: z.blockingError
        };
        if (z.message) yield {
            message: z.message
        };
        if (z.systemMessage) yield {
            message: Q4({
                type: "hook_system_message",
                content: z.systemMessage,
                hookName: I,
                toolUseID: Q,
                hookEvent: X
            })
        };
        if (z.additionalContext) yield {
            additionalContexts: [z.additionalContext]
        };
        if (z.updatedMCPToolOutput) yield {
            updatedMCPToolOutput: z.updatedMCPToolOutput
        };
        if (z.permissionBehavior) switch (z.permissionBehavior) {
            case "deny":
                E = "deny";
                break;
            case "ask":
                if (E !== "deny") E = "ask";
                break;
            case "allow":
                if (!E) E = "allow";
                break;
            case "passthrough":
                break
        }
        if (E !== void 0) yield {
            permissionBehavior: E,
            hookPermissionDecisionReason: z.hookPermissionDecisionReason,
            updatedInput: z.updatedInput && z.permissionBehavior === "allow" ? z.updatedInput : void 0
        };
        if (z.permissionRequestResult) yield {
            permissionRequestResult: z.permissionRequestResult
        };
        if (W && z.hook.type !== "callback") {
            let $ = h0(),
                N = Yu2(W, $, X, B ?? "", z.hook);
            if (N?.onHookSuccess && z.outcome === "success") try {
                N.onHookSuccess(z.hook, z)
            } catch (M) {
                t(Error("Session hook success callback failed", {
                    cause: M
                }))
            }
        }
    }
    if (n("tengu_repl_hook_finished", {
            hookName: I,
            numCommands: K.length,
            numSuccess: F.success,
            numBlocking: F.blocking,
            numNonBlockingError: F.non_blocking_error,
            numCancelled: F.cancelled
        }), HD()) {
        let z = BK9(K);
        VD("hook_execution_complete", {
            hook_event: X,
            hook_name: I,
            num_hooks: String(K.length),
            num_success: String(F.success),
            num_blocking: String(F.blocking),
            num_non_blocking_error: String(F.non_blocking_error),
            num_cancelled: String(F.cancelled),
            managed_only: String(yo()),
            hook_definitions: JSON.stringify(z),
            hook_source: yo() ? "policySettings" : "merged"
        })
    }
    gO2(H, {
        numSuccess: F.success,
        numBlocking: F.blocking,
        numNonBlockingError: F.non_blocking_error,
        numCancelled: F.cancelled
    })
}
