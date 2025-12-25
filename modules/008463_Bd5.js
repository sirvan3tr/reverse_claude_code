function Bd5({
    toolUseConfirm: A,
    toolUseContext: Q,
    onDone: B,
    onReject: G,
    verbose: Z,
    command: Y,
    description: J
}) {
    let [X] = A2(), [I, W] = N7.useState(!1), [K, V] = N7.useState(""), [H, D] = N7.useState(""), [F, E] = N7.useState(!1), [z, $] = N7.useState(!1), [L, N] = N7.useState("yes"), M = $M(TX1, !1), R = _B.isSandboxingEnabled(), j = R && mHA(A.input), P = N7.useMemo(() => ({
        completion_type: "tool_use_single",
        language_name: "none"
    }), []);
    I_(A, P);
    let b = N7.useMemo(() => gk2({
        suggestions: A.permissionResult.behavior === "ask" ? A.permissionResult.suggestions : void 0,
        onRejectFeedbackChange: V,
        onAcceptFeedbackChange: D,
        yesInputMode: F,
        noInputMode: z,
        acceptFeedbackEnabled: M
    }), [A, F, z, M]);
    x1((s, c) => {
        if (c.ctrl && s === "d") W((v) => !v)
    });

    function S(s) {
        if (!M) return;
        if (s === "yes")
            if (F) E(!1);
            else E(!0), n("tengu_accept_feedback_mode_entered", {});
        else if (s === "no")
            if (z) $(!1);
            else $(!0), n("tengu_reject_feedback_mode_entered", {})
    }

    function u(s) {
        let c = s?.trim(),
            v = !!c;
        if (!v) n("tengu_permission_request_escape", {});
        if (kr("tool_use_single", A, "reject", v), c) A.onReject(c);
        else A.onReject();
        G(), B()
    }

    function g(s) {
        let c = s;
        switch (n("tengu_permission_request_option_selected", {
                option_index: {
                    yes: 1,
                    "yes-apply-suggestions": 2,
                    no: 3
                } [c]
            }), c) {
            case "yes": {
                let d = H.trim();
                if (kr("tool_use_single", A, "accept"), d) n("tengu_accept_with_instructions_submitted", {
                    instructions_length: d.length
                });
                A.onAllow(A.input, [], d || void 0), B();
                break
            }
            case "yes-apply-suggestions": {
                kr("tool_use_single", A, "accept");
                let d = "suggestions" in A.permissionResult ? A.permissionResult.suggestions || [] : [];
                A.onAllow(A.input, d), B();
                break
            }
            case "no": {
                let d = K.trim();
                if (!M && !d) return;
                u(d || void 0);
                break
            }
        }
    }
    return N7.default.createElement(WJ, {
        title: R && !j ? "Bash command (unsandboxed)" : "Bash command"
    }, N7.default.createElement(T, {
        flexDirection: "column",
        paddingX: 2,
        paddingY: 1
    }, N7.default.createElement(C, null, M9.renderToolUseMessage({
        command: Y,
        description: J
    }, {
        theme: X,
        verbose: !0
    })), N7.default.createElement(C, {
        dimColor: !0
    }, A.description)), I ? N7.default.createElement(N7.default.Fragment, null, N7.default.createElement(dk2, {
        permissionResult: A.permissionResult
    }), A.toolUseContext.options.debug && N7.default.createElement(T, {
        justifyContent: "flex-end",
        marginTop: 1
    }, N7.default.createElement(C, {
        dimColor: !0
    }, "Ctrl-D to hide debug info"))) : N7.default.createElement(N7.default.Fragment, null, N7.default.createElement(T, {
        flexDirection: "column"
    }, N7.default.createElement(Gq, {
        permissionResult: A.permissionResult,
        toolType: "command"
    }), N7.default.createElement(T, {
        flexDirection: "row",
        gap: 1
    }, N7.default.createElement(C, null, "Do you want to proceed?"), M && (L === "yes" || L === "no") && N7.default.createElement(C, {
        dimColor: !0
    }, "(Tab to add further instructions)")), N7.default.createElement(x0, {
        options: b,
        inlineDescriptions: M,
        onChange: g,
        onCancel: () => u(),
        onFocus: (s) => N(s),
        onInputModeToggle: S
    })), N7.default.createElement(T, {
        justifyContent: "space-between",
        marginTop: 1
    }, N7.default.createElement(C, {
        dimColor: !0
    }, "Esc to cancel"), A.toolUseContext.options.debug && N7.default.createElement(C, {
        dimColor: !0
    }, "Ctrl+d to show debug info"))))
}
