function kg2({
    toolUseConfirm: A,
    onDone: Q,
    onReject: B,
    verbose: G
}) {
    let [Z] = A2(), {
        url: Y
    } = A.input, J = new URL(Y).hostname, X = j$.useMemo(() => ({
        completion_type: "tool_use_single",
        language_name: "none"
    }), []);
    I_(A, X);
    let I = [{
        label: "Yes",
        value: "yes"
    }, {
        label: j$.default.createElement(C, null, "Yes, and don't ask again for ", j$.default.createElement(C, {
            bold: !0
        }, J)),
        value: "yes-dont-ask-again-domain"
    }, {
        label: j$.default.createElement(C, null, "No, and tell Claude what to do differently ", j$.default.createElement(C, {
            bold: !0
        }, "(esc)")),
        value: "no"
    }];

    function W(K) {
        switch (K) {
            case "yes":
                kr("tool_use_single", A, "accept"), A.onAllow(A.input, []), Q();
                break;
            case "yes-dont-ask-again-domain": {
                kr("tool_use_single", A, "accept");
                let V = Li5(A.input),
                    H = {
                        toolName: A.tool.name,
                        ruleContent: V
                    };
                A.onAllow(A.input, [{
                    type: "addRules",
                    rules: [H],
                    behavior: "allow",
                    destination: "localSettings"
                }]), Q();
                break
            }
            case "no":
                kr("tool_use_single", A, "reject"), A.onReject(), B(), Q();
                break
        }
    }
    return j$.default.createElement(WJ, {
        title: "Fetch"
    }, j$.default.createElement(T, {
        flexDirection: "column",
        paddingX: 2,
        paddingY: 1
    }, j$.default.createElement(C, null, $D.renderToolUseMessage(A.input, {
        theme: Z,
        verbose: G
    })), j$.default.createElement(C, {
        dimColor: !0
    }, A.description)), j$.default.createElement(T, {
        flexDirection: "column"
    }, j$.default.createElement(Gq, {
        permissionResult: A.permissionResult,
        toolType: "tool"
    }), j$.default.createElement(C, null, "Do you want to allow Claude to fetch this content?"), j$.default.createElement(x0, {
        options: I,
        onChange: W,
        onCancel: () => W("no")
    })))
}
