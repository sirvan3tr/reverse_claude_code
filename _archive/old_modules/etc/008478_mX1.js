function mX1({
    toolUseConfirm: A,
    onDone: Q,
    onReject: B,
    verbose: G
}) {
    let [Z] = A2(), Y = A.tool.userFacingName(A.input), J = Y.endsWith(" (MCP)") ? Y.slice(0, -6) : Y, X = ED.useMemo(() => ({
        completion_type: "tool_use_single",
        language_name: "none"
    }), []);
    I_(A, X);
    let I = (V) => {
            switch (V) {
                case "yes":
                    bV({
                        completion_type: "tool_use_single",
                        event: "accept",
                        metadata: {
                            language_name: "none",
                            message_id: A.assistantMessage.message.id,
                            platform: DQ.platform
                        }
                    }), A.onAllow(A.input, []), Q();
                    break;
                case "yes-dont-ask-again": {
                    bV({
                        completion_type: "tool_use_single",
                        event: "accept",
                        metadata: {
                            language_name: "none",
                            message_id: A.assistantMessage.message.id,
                            platform: DQ.platform
                        }
                    }), A.onAllow(A.input, [{
                        type: "addRules",
                        rules: [{
                            toolName: A.tool.name
                        }],
                        behavior: "allow",
                        destination: "localSettings"
                    }]), Q();
                    break
                }
                case "no":
                    bV({
                        completion_type: "tool_use_single",
                        event: "reject",
                        metadata: {
                            language_name: "none",
                            message_id: A.assistantMessage.message.id,
                            platform: DQ.platform
                        }
                    }), A.onReject(), B(), Q();
                    break
            }
        },
        W = nQ(),
        K = ED.useMemo(() => {
            return [{
                label: "Yes",
                value: "yes"
            }, {
                label: ED.default.createElement(C, null, "Yes, and don't ask again for ", ED.default.createElement(C, {
                    bold: !0
                }, J), " ", "commands in ", ED.default.createElement(C, {
                    bold: !0
                }, W)),
                value: "yes-dont-ask-again"
            }, {
                label: ED.default.createElement(C, null, "No, and tell Claude what to do differently ", ED.default.createElement(C, {
                    bold: !0
                }, "(esc)")),
                value: "no"
            }]
        }, [J, W]);
    return ED.default.createElement(WJ, {
        title: "Tool use"
    }, ED.default.createElement(T, {
        flexDirection: "column",
        paddingX: 2,
        paddingY: 1
    }, ED.default.createElement(C, null, J, "(", A.tool.renderToolUseMessage(A.input, {
        theme: Z,
        verbose: G
    }), ")", Y.endsWith(" (MCP)") ? ED.default.createElement(C, {
        dimColor: !0
    }, " (MCP)") : ""), ED.default.createElement(C, {
        dimColor: !0
    }, A.description)), ED.default.createElement(T, {
        flexDirection: "column"
    }, ED.default.createElement(Gq, {
        permissionResult: A.permissionResult,
        toolType: "tool"
    }), ED.default.createElement(C, null, "Do you want to proceed?"), ED.default.createElement(x0, {
        options: K,
        onChange: I,
        onCancel: () => I("no")
    })))
}
