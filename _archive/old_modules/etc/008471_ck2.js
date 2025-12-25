function ck2({
    toolUseConfirm: A,
    onDone: Q,
    onReject: B,
    serverName: G,
    toolName: Z,
    args: Y
}) {
    let J = `${G} - ${Z}`,
        X = `mcp__${G}__${Z}`,
        I = hV.useMemo(() => ({
            ...A,
            tool: {
                ...A.tool,
                name: X,
                isMcp: !0
            }
        }), [A, X]),
        W = hV.useMemo(() => ({
            completion_type: "tool_use_single",
            language_name: "none"
        }), []);
    I_(I, W);
    let K = (D) => {
            switch (D) {
                case "yes":
                    bV({
                        completion_type: "tool_use_single",
                        event: "accept",
                        metadata: {
                            language_name: "none",
                            message_id: I.assistantMessage.message.id,
                            platform: DQ.platform
                        }
                    }), I.onAllow(I.input, []), Q();
                    break;
                case "yes-dont-ask-again": {
                    bV({
                        completion_type: "tool_use_single",
                        event: "accept",
                        metadata: {
                            language_name: "none",
                            message_id: I.assistantMessage.message.id,
                            platform: DQ.platform
                        }
                    });
                    let F = I.permissionResult.behavior === "ask" ? I.permissionResult.suggestions || [] : [];
                    if (F.length === 0) t(Error(`MCPCliPermissionRequest: No MCP suggestions found for ${G}/${Z}`)), I.onAllow(I.input, []);
                    else I.onAllow(I.input, F);
                    Q();
                    break
                }
                case "no":
                    bV({
                        completion_type: "tool_use_single",
                        event: "reject",
                        metadata: {
                            language_name: "none",
                            message_id: I.assistantMessage.message.id,
                            platform: DQ.platform
                        }
                    }), I.onReject(), B(), Q();
                    break
            }
        },
        V = nQ(),
        H = hV.useMemo(() => {
            return [{
                label: "Yes",
                value: "yes"
            }, {
                label: hV.default.createElement(C, null, "Yes, and don't ask again for ", hV.default.createElement(C, {
                    bold: !0
                }, J), " ", "commands in ", hV.default.createElement(C, {
                    bold: !0
                }, V)),
                value: "yes-dont-ask-again"
            }, {
                label: hV.default.createElement(C, null, "No, and tell Claude what to do differently ", hV.default.createElement(C, {
                    bold: !0
                }, "(esc)")),
                value: "no"
            }]
        }, [J, V]);
    return hV.default.createElement(WJ, {
        title: "Tool use"
    }, hV.default.createElement(T, {
        flexDirection: "column",
        paddingX: 2,
        paddingY: 1
    }, hV.default.createElement(C, null, J, "(", Y || "{}", ")", hV.default.createElement(C, {
        dimColor: !0
    }, " (MCP)")), hV.default.createElement(C, {
        dimColor: !0
    }, I.description)), hV.default.createElement(T, {
        flexDirection: "column"
    }, hV.default.createElement(Gq, {
        permissionResult: I.permissionResult,
        toolType: "tool"
    }), hV.default.createElement(C, null, "Do you want to proceed?"), hV.default.createElement(x0, {
        options: H,
        onChange: K,
        onCancel: () => K("no")
    })))
}
