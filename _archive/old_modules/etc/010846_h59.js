function h59({
    useExistingSecret: A,
    secretName: Q,
    onToggleUseExistingSecret: B,
    onSecretNameChange: G,
    onSubmit: Z
}) {
    let [Y, J] = ZX.useState(0), X = KB(), [I] = A2();
    return x1((W, K) => {
        if (K.upArrow) B(!0);
        else if (K.downArrow) B(!1);
        else if (K.return) Z()
    }), ZX.default.createElement(ZX.default.Fragment, null, ZX.default.createElement(T, {
        flexDirection: "column",
        borderStyle: "round",
        borderDimColor: !0,
        paddingX: 1
    }, ZX.default.createElement(T, {
        flexDirection: "column",
        marginBottom: 1
    }, ZX.default.createElement(C, {
        bold: !0
    }, "Install GitHub App"), ZX.default.createElement(C, {
        dimColor: !0
    }, "Setup API key secret")), ZX.default.createElement(T, {
        marginBottom: 1
    }, ZX.default.createElement(C, {
        color: "warning"
    }, "ANTHROPIC_API_KEY already exists in repository secrets!")), ZX.default.createElement(T, {
        marginBottom: 1
    }, ZX.default.createElement(C, null, "Would you like to:")), ZX.default.createElement(T, {
        marginBottom: 1
    }, ZX.default.createElement(C, null, A ? sQ("success", I)("> ") : "  ", "Use the existing API key")), ZX.default.createElement(T, {
        marginBottom: 1
    }, ZX.default.createElement(C, null, !A ? sQ("success", I)("> ") : "  ", "Create a new secret with a different name")), !A && ZX.default.createElement(ZX.default.Fragment, null, ZX.default.createElement(T, {
        marginBottom: 1
    }, ZX.default.createElement(C, null, "Enter new secret name (alphanumeric with underscores):")), ZX.default.createElement(C6, {
        value: Q,
        onChange: G,
        onSubmit: Z,
        focus: !0,
        placeholder: "e.g., CLAUDE_API_KEY",
        columns: X.columns,
        cursorOffset: Y,
        onChangeCursorOffset: J,
        showCursor: !0
    }))), ZX.default.createElement(T, {
        marginLeft: 3
    }, ZX.default.createElement(C, {
        dimColor: !0
    }, "↑/↓ to select · Enter to continue")))
}
