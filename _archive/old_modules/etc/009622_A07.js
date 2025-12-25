function A07(A, Q) {
    return ht2.useCallback(async (B, G, Z, Y, J, X) => {
        return new Promise((I) => {
            function W() {
                n("tengu_tool_use_cancelled", {
                    messageID: Y.message.id,
                    toolName: B.name
                })
            }

            function K(H) {
                let D = H ? `${IkA}${H}` : b9A;
                if (I({
                        behavior: "ask",
                        message: D
                    }), !H) Z.abortController.abort()
            }
            if (Z.abortController.signal.aborted) {
                W(), K();
                return
            }
            return (X !== void 0 ? Promise.resolve(X) : V$(B, G, Z, Y, J)).then(async (H) => {
                if (H.behavior === "allow") {
                    bt2(B, G, Z, Y.message.id, J), I({
                        ...H,
                        updatedInput: G,
                        userModified: !1
                    });
                    return
                }
                let D = await Z.getAppState(),
                    F = await B.description(G, {
                        isNonInteractiveSession: Z.options.isNonInteractiveSession,
                        toolPermissionContext: D.toolPermissionContext,
                        tools: Z.options.tools
                    });
                if (Z.abortController.signal.aborted) {
                    W(), K();
                    return
                }
                switch (H.behavior) {
                    case "deny": {
                        if (n("tengu_tool_use_denied_in_config", {
                                messageID: Y.message.id,
                                toolName: B.name,
                                sandboxEnabled: _B.isSandboxingEnabled()
                            }), mK1(B.name)) {
                            let E = pK1(B, G, "reject", "config");
                            TEA()?.add(1, E)
                        }
                        dK1(Z, J, "reject", "config"), cK1(B.name, "reject", "config"), I(H);
                        return
                    }
                    case "ask": {
                        let E = !1,
                            z = Date.now();
                        A((L) => [...L, {
                            assistantMessage: Y,
                            tool: B,
                            description: F,
                            input: G,
                            toolUseContext: Z,
                            toolUseID: J,
                            permissionResult: H,
                            permissionPromptStartTimeMs: z,
                            onAbort() {
                                if (E) return;
                                E = !0, W(), Xw0(B, G, Z, Y.message.id, J, {
                                    type: "user_abort"
                                }, z), K()
                            },
                            async onAllow(N, M, R) {
                                if (E) return;
                                E = !0, wLA(M);
                                let j = await Z.getAppState(),
                                    P = li(j.toolPermissionContext, M);
                                Q(P);
                                let b = M.some((g) => jA1(g.destination));
                                ft2(B, N, Z, Y.message.id, J, {
                                    type: "user",
                                    permanent: b
                                }, z);
                                let S = B.inputsEquivalent ? !B.inputsEquivalent(G, N) : !1,
                                    u = R?.trim();
                                I({
                                    behavior: "allow",
                                    updatedInput: N,
                                    userModified: S,
                                    acceptFeedback: u || void 0
                                })
                            },
                            onReject(N) {
                                if (E) return;
                                E = !0, Xw0(B, G, Z, Y.message.id, J, {
                                    type: "user_reject",
                                    hasFeedback: !!N
                                }, z), K(N)
                            },
                            async recheckPermission() {
                                if (E) return;
                                let N = await V$(B, G, Z, Y, J);
                                if (N.behavior === "allow") A((M) => M.filter((R) => R.toolUseID !== J)), bt2(B, G, Z, Y.message.id, J), E = !0, I({
                                    behavior: "allow",
                                    updatedInput: N.updatedInput || G,
                                    userModified: !1
                                })
                            }
                        }]);
                        let $ = await Z.getAppState();
                        (async () => {
                            for await (let L of xHA([Iw0(B.name, J, G, Z, $.toolPermissionContext.mode, H.suggestions, Z.abortController.signal)])) {
                                if (E) return;
                                if (L.permissionRequestResult && (L.permissionRequestResult.behavior === "allow" || L.permissionRequestResult.behavior === "deny")) {
                                    E = !0, A((M) => M.filter((R) => R.toolUseID !== J));
                                    let N = L.permissionRequestResult;
                                    if (N.behavior === "allow") {
                                        let M = N.updatedInput || G,
                                            R = N.updatedPermissions ?? [];
                                        if (R.length > 0) {
                                            wLA(R);
                                            let P = await Z.getAppState(),
                                                b = li(P.toolPermissionContext, R);
                                            Q(b)
                                        }
                                        let j = R.some((P) => jA1(P.destination));
                                        ft2(B, M, Z, Y.message.id, J, {
                                            type: "hook",
                                            permanent: j
                                        }, z), I({
                                            behavior: "allow",
                                            updatedInput: M,
                                            userModified: !1,
                                            decisionReason: {
                                                type: "hook",
                                                hookName: "PermissionRequest"
                                            }
                                        });
                                        return
                                    } else if (N.behavior === "deny") {
                                        if (Xw0(B, G, Z, Y.message.id, J, {
                                                type: "hook"
                                            }, z), I({
                                                behavior: "deny",
                                                message: N.message || "Permission denied by hook",
                                                decisionReason: {
                                                    type: "hook",
                                                    hookName: "PermissionRequest",
                                                    reason: N.message
                                                }
                                            }), N.interrupt) Z.abortController.abort();
                                        return
                                    }
                                }
                            }
                        })();
                        return
                    }
                }
            }).catch((H) => {
                if (H instanceof DX) W(), K();
                else t(H)
            })
        })
    }, [A, Q])
}
