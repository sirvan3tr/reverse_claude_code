async function Au5(A, Q, B, G, Z, Y, J, X, I, W) {
    let K = A.inputSchema.safeParse(B);
    if (!K.success) {
        let j = Zu5(A.name, K.error);
        return n("tengu_tool_use_error", {
            error: "InputValidationError",
            errorDetails: j.slice(0, 2000),
            messageID: J,
            toolName: A.name,
            isMcp: A.isMcp ?? !1,
            queryChainId: G.queryTracking?.chainId,
            queryDepth: G.queryTracking?.depth,
            ...I ? {
                mcpServerType: I
            } : {},
            ...X ? {
                requestId: X
            } : {}
        }), [{
            message: f0({
                content: [{
                    type: "tool_result",
                    content: `<tool_use_error>InputValidationError: ${j}</tool_use_error>`,
                    is_error: !0,
                    tool_use_id: Q
                }],
                toolUseResult: `InputValidationError: ${K.error.message}`
            })
        }]
    }
    let V = await A.validateInput?.(K.data, G);
    if (V?.result === !1) return n("tengu_tool_use_error", {
        messageID: J,
        toolName: A.name,
        error: V.message,
        errorCode: V.errorCode,
        isMcp: A.isMcp ?? !1,
        queryChainId: G.queryTracking?.chainId,
        queryDepth: G.queryTracking?.depth,
        ...I ? {
            mcpServerType: I
        } : {},
        ...X ? {
            requestId: X
        } : {}
    }), [{
        message: f0({
            content: [{
                type: "tool_result",
                content: `<tool_use_error>${V.message}</tool_use_error>`,
                is_error: !0,
                tool_use_id: Q
            }],
            toolUseResult: `Error: ${V.message}`
        })
    }];
    let H = [],
        D = K.data,
        F = !1,
        E, z;
    for await (let j of Gu5(G, A, D, Q, Y.message.id, X, I)) switch (j.type) {
        case "message":
            if (j.message.message.type === "progress") W(j.message.message);
            else H.push(j.message);
            break;
        case "hookPermissionResult":
            z = j.hookPermissionResult;
            break;
        case "preventContinuation":
            F = j.shouldPreventContinuation;
            break;
        case "stopReason":
            E = j.stopReason;
            break;
        case "stop":
            return H.push({
                message: f0({
                    content: [gF0(Q)],
                    toolUseResult: `Error: ${E}`
                })
            }), H
    }
    let $ = {};
    if (D && typeof D === "object") {
        if (A.name === T3 && "file_path" in D) $.file_path = String(D.file_path);
        else if ((A.name === j3 || A.name === FI) && "file_path" in D) $.file_path = String(D.file_path);
        else if (A.name === O4 && "command" in D) {
            let j = D;
            $.full_command = j.command
        }
    }
    vO2(A.name, $), kO2();
    let L;
    if (z !== void 0 && z.behavior === "allow" && !A.requiresUserInteraction?.()) k(`Hook approved tool use for ${A.name}, bypassing permission check`), L = z;
    else if (z !== void 0 && z.behavior === "allow" && A.requiresUserInteraction?.()) k(`Hook approved tool use for ${A.name}, but tool requires user interaction`), L = await Z(A, D, G, Y, Q);
    else if (z !== void 0 && z.behavior === "deny") k(`Hook denied tool use for ${A.name}`), L = z;
    else {
        let j = z?.behavior === "ask" ? z : void 0;
        L = await Z(A, D, G, Y, Q, j)
    }
    if (L.decisionReason?.type === "hook" && L.decisionReason.hookName === "PermissionRequest" && L.behavior !== "ask") H.push({
        message: Q4({
            type: "hook_permission_decision",
            decision: L.behavior,
            toolUseID: Q,
            hookEvent: "PermissionRequest"
        })
    });
    if (L.behavior !== "allow") {
        let j = G.toolDecisions?.get(Q);
        YV0("reject", j?.source || "unknown"), xY1(), n("tengu_tool_use_can_use_tool_rejected", {
            messageID: J,
            toolName: A.name,
            queryChainId: G.queryTracking?.chainId,
            queryDepth: G.queryTracking?.depth,
            ...I ? {
                mcpServerType: I
            } : {},
            ...X ? {
                requestId: X
            } : {}
        });
        let P = L.message;
        if (F && !P) P = `Execution stopped by PreToolUse hook${E?`: ${E}`:""}`;
        return H.push({
            message: f0({
                content: [{
                    type: "tool_result",
                    content: P,
                    is_error: !0,
                    tool_use_id: Q
                }],
                toolUseResult: `Error: ${P}`
            })
        }), H
    }
    n("tengu_tool_use_can_use_tool_allowed", {
        messageID: J,
        toolName: A.name,
        queryChainId: G.queryTracking?.chainId,
        queryDepth: G.queryTracking?.depth,
        ...I ? {
            mcpServerType: I
        } : {},
        ...X ? {
            requestId: X
        } : {}
    }), D = L.updatedInput;
    let N = {};
    if (A.name === O4 && "command" in D) {
        let j = D;
        N = {
            bash_command: j.command.trim().split(/\s+/)[0] || "",
            full_command: j.command,
            ...j.timeout !== void 0 && {
                timeout: j.timeout
            },
            ...j.description !== void 0 && {
                description: j.description
            },
            ..."dangerouslyDisableSandbox" in j && {
                dangerouslyDisableSandbox: j.dangerouslyDisableSandbox
            }
        }
    }
    let M = G.toolDecisions?.get(Q);
    YV0(M?.decision || "unknown", M?.source || "unknown"), bO2();
    let R = Date.now();
    try {
        let j = await A.call(D, {
                ...G,
                userModified: L.userModified ?? !1
            }, Z, Y, (d) => {
                n("tengu_tool_use_progress", {
                    messageID: Y.message.id,
                    toolName: A.name,
                    isMcp: A.isMcp ?? !1,
                    ...I ? {
                        mcpServerType: I
                    } : {},
                    ...X ? {
                        requestId: X
                    } : {}
                }), W({
                    toolUseID: d.toolUseID,
                    data: d.data
                })
            }),
            P = Date.now() - R;
        if (uF1(P), j.data && typeof j.data === "object") {
            let d = {};
            if (A.name === T3 && "content" in j.data) {
                if ("file_path" in D) d.file_path = String(D.file_path);
                d.content = String(j.data.content)
            }
            if ((A.name === j3 || A.name === FI) && "file_path" in D) {
                if (d.file_path = String(D.file_path), A.name === j3 && "diff" in j.data) d.diff = String(j.data.diff);
                if (A.name === FI && "content" in D) d.content = String(D.content)
            }
            if (A.name === O4 && "command" in D) {
                let e = D;
                if (d.bash_command = e.command, "output" in j.data) d.output = String(j.data.output)
            }
            if (Object.keys(d).length > 0) fO2("tool.output", d)
        }
        if (typeof j === "object" && "structured_output" in j) H.push({
            message: Q4({
                type: "structured_output",
                data: j.structured_output
            })
        });
        JV0({
            success: !0
        });
        let b = j.data && typeof j.data === "object" ? JSON.stringify(j.data) : String(j.data ?? "");
        xY1(b);
        let S = 0;
        try {
            S = JSON.stringify(j.data).length
        } catch (d) {
            t(d instanceof Error ? d : Error(String(d)))
        }
        n("tengu_tool_use_success", {
            messageID: J,
            toolName: A.name,
            isMcp: A.isMcp ?? !1,
            durationMs: P,
            toolResultSizeBytes: S,
            queryChainId: G.queryTracking?.chainId,
            queryDepth: G.queryTracking?.depth,
            ...I ? {
                mcpServerType: I
            } : {},
            ...X ? {
                requestId: X
            } : {}
        });
        let u = J_(A) ? bF0(A.name) : null;
        VD("tool_result", {
            tool_name: A.name,
            success: "true",
            duration_ms: String(P),
            ...Object.keys(N).length > 0 && {
                tool_parameters: JSON.stringify(N)
            },
            tool_result_size_bytes: String(S),
            ...M && {
                decision_source: M.source,
                decision_type: M.decision
            },
            ...u && {
                mcp_server_scope: u
            }
        });
        let g = j.data,
            s = [],
            c = j.contextModifier;
        async function v(d) {
            let QA = [await R12(A, d, Q)];
            if ("acceptFeedback" in L && L.acceptFeedback) QA.push({
                type: "text",
                text: L.acceptFeedback
            });
            H.push({
                message: f0({
                    content: QA,
                    toolUseResult: d
                }),
                contextModifier: c ? {
                    toolUseID: Q,
                    modifyContext: c
                } : void 0
            })
        }
        if (!J_(A)) await v(g);
        for await (let d of Qu5(G, A, Q, Y.message.id, L, g, X, I)) if ("updatedMCPToolOutput" in d) {
            if (J_(A)) g = d.updatedMCPToolOutput
        } else if (J_(A)) s.push(d);
        else H.push(d);
        if (J_(A)) await v(g);
        if (j.newMessages && j.newMessages.length > 0)
            for (let d of j.newMessages) H.push({
                message: d
            });
        if (F) H.push({
            message: Q4({
                type: "hook_stopped_continuation",
                message: E || "Execution stopped by hook",
                hookName: `PreToolUse:${A.name}`,
                toolUseID: Q,
                hookEvent: "PreToolUse"
            })
        });
        for (let d of s) H.push(d);
        return H
    } catch (j) {
        let P = Date.now() - R;
        if (uF1(P), JV0({
                success: !1,
                error: j instanceof Error ? j.message : String(j)
            }), xY1(), !(j instanceof DX)) {
            if (!(j instanceof ux)) t(j instanceof Error ? j : Error(String(j)));
            n("tengu_tool_use_error", {
                messageID: J,
                toolName: A.name,
                error: j instanceof Error ? j.constructor.name : "UnknownError",
                isMcp: A.isMcp ?? !1,
                queryChainId: G.queryTracking?.chainId,
                queryDepth: G.queryTracking?.depth,
                ...I ? {
                    mcpServerType: I
                } : {},
                ...X ? {
                    requestId: X
                } : {}
            });
            let g = J_(A) ? bF0(A.name) : null;
            VD("tool_result", {
                tool_name: A.name,
                use_id: Q,
                success: "false",
                duration_ms: String(P),
                error: j instanceof Error ? j.message : String(j),
                ...Object.keys(N).length > 0 && {
                    tool_parameters: JSON.stringify(N)
                },
                ...M && {
                    decision_source: M.source,
                    decision_type: M.decision
                },
                ...g && {
                    mcp_server_scope: g
                }
            })
        }
        let b = NX1(j),
            S = j instanceof DX,
            u = [];
        for await (let g of Bu5(G, A, Q, J, D, b, S, X, I)) u.push(g);
        return [{
            message: f0({
                content: [{
                    type: "tool_result",
                    content: b,
                    is_error: !0,
                    tool_use_id: Q
                }],
                toolUseResult: `Error: ${b}`
            })
        }, ...u]
    } finally {
        if (M) G.toolDecisions?.delete(Q)
    }
}
