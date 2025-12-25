function bd2(A) {
    let {
        toolUseConfirm: Q,
        onDone: B,
        onReject: G,
        verbose: Z
    } = A, J = ((z) => {
        let $ = sr.inputSchema.safeParse(z);
        if (!$.success) return t(Error(`Failed to parse skill tool input: ${$.error.message}`)), "";
        return $.data.skill
    })(Q.input), X = Q.permissionResult.behavior === "ask" && Q.permissionResult.metadata && "command" in Q.permissionResult.metadata ? Q.permissionResult.metadata.command : void 0, I = nK.useMemo(() => ({
        completion_type: "tool_use_single",
        language_name: "none"
    }), []);
    I_(Q, I);
    let W = nQ(),
        K = nK.useMemo(() => {
            let z = [{
                    label: "Yes",
                    value: "yes"
                }],
                $ = {
                    label: nK.default.createElement(C, null, "Yes, and don't ask again for ", nK.default.createElement(C, {
                        bold: !0
                    }, J), " in", " ", nK.default.createElement(C, {
                        bold: !0
                    }, W)),
                    value: "yes-exact"
                },
                L = J.indexOf(" "),
                N = [];
            if (L > 0) {
                let R = J.substring(0, L);
                N.push({
                    label: nK.default.createElement(C, null, "Yes, and don't ask again for", " ", nK.default.createElement(C, {
                        bold: !0
                    }, R + ":*"), " commands in", " ", nK.default.createElement(C, {
                        bold: !0
                    }, W)),
                    value: "yes-prefix"
                })
            }
            let M = {
                label: nK.default.createElement(C, null, "No, and tell Claude what to do differently ", nK.default.createElement(C, {
                    bold: !0
                }, "(esc)")),
                value: "no"
            };
            return [...z, $, ...N, M]
        }, [J, W]),
        V = (z) => {
            switch (z) {
                case "yes":
                    bV({
                        completion_type: "tool_use_single",
                        event: "accept",
                        metadata: {
                            language_name: "none",
                            message_id: Q.assistantMessage.message.id,
                            platform: DQ.platform
                        }
                    }), Q.onAllow(Q.input, []), B();
                    break;
                case "yes-exact": {
                    bV({
                        completion_type: "tool_use_single",
                        event: "accept",
                        metadata: {
                            language_name: "none",
                            message_id: Q.assistantMessage.message.id,
                            platform: DQ.platform
                        }
                    }), Q.onAllow(Q.input, [{
                        type: "addRules",
                        rules: [{
                            toolName: Oz,
                            ruleContent: J
                        }],
                        behavior: "allow",
                        destination: "localSettings"
                    }]), B();
                    break
                }
                case "yes-prefix": {
                    bV({
                        completion_type: "tool_use_single",
                        event: "accept",
                        metadata: {
                            language_name: "none",
                            message_id: Q.assistantMessage.message.id,
                            platform: DQ.platform
                        }
                    });
                    let $ = J.indexOf(" "),
                        L = $ > 0 ? J.substring(0, $) : J;
                    Q.onAllow(Q.input, [{
                        type: "addRules",
                        rules: [{
                            toolName: Oz,
                            ruleContent: `${L}:*`
                        }],
                        behavior: "allow",
                        destination: "localSettings"
                    }]), B();
                    break
                }
                case "no":
                    bV({
                        completion_type: "tool_use_single",
                        event: "reject",
                        metadata: {
                            language_name: "none",
                            message_id: Q.assistantMessage.message.id,
                            platform: DQ.platform
                        }
                    }), Q.onReject(), G(), B();
                    break
            }
        },
        D = X?.loadedFrom !== "commands_DEPRECATED",
        F = D ? "skill" : "slash command",
        E = D ? "Skill" : "Slash Command";
    return nK.default.createElement(WJ, {
        title: `Use ${F} "${J}"?`
    }, nK.default.createElement(C, null, "Claude may use instructions, code, or files from this", " ", E, "."), nK.default.createElement(T, {
        flexDirection: "column",
        paddingX: 2,
        paddingY: 1
    }, nK.default.createElement(C, {
        dimColor: !0
    }, X?.description)), nK.default.createElement(T, {
        flexDirection: "column"
    }, nK.default.createElement(Gq, {
        permissionResult: Q.permissionResult,
        toolType: "tool"
    }), nK.default.createElement(C, null, "Do you want to proceed?"), nK.default.createElement(x0, {
        options: K,
        onChange: V,
        onCancel: () => V("no")
    })))
}
