function u59({
    existingApiKey: A,
    apiKeyOrOAuthToken: Q,
    onApiKeyChange: B,
    onSubmit: G,
    onToggleUseExistingKey: Z,
    onCreateOAuthToken: Y,
    selectedOption: J = A ? "existing" : Y ? "oauth" : "new",
    onSelectOption: X
}) {
    let [I, W] = OD.useState(0), K = KB(), [V] = A2();
    return x1((H, D) => {
        if (D.upArrow) {
            if (J === "new" && Y) X?.("oauth");
            else if (J === "oauth" && A) X?.("existing"), Z(!0)
        } else if (D.downArrow) {
            if (J === "existing") X?.(Y ? "oauth" : "new"), Z(!1);
            else if (J === "oauth") X?.("new")
        }
        if (D.return)
            if (J === "oauth" && Y) Y();
            else G()
    }), OD.default.createElement(OD.default.Fragment, null, OD.default.createElement(T, {
        flexDirection: "column",
        borderStyle: "round",
        borderDimColor: !0,
        paddingX: 1
    }, OD.default.createElement(T, {
        flexDirection: "column",
        marginBottom: 1
    }, OD.default.createElement(C, {
        bold: !0
    }, "Install GitHub App"), OD.default.createElement(C, {
        dimColor: !0
    }, "Choose API key")), A && OD.default.createElement(T, {
        marginBottom: 1
    }, OD.default.createElement(C, null, J === "existing" ? sQ("success", V)("> ") : "  ", "Use your existing Claude Code API key")), Y && OD.default.createElement(T, {
        marginBottom: 1
    }, OD.default.createElement(C, null, J === "oauth" ? sQ("success", V)("> ") : "  ", "Create a long-lived token with your Claude subscription")), OD.default.createElement(T, {
        marginBottom: 1
    }, OD.default.createElement(C, null, J === "new" ? sQ("success", V)("> ") : "  ", "Enter a new API key")), J === "new" && OD.default.createElement(C6, {
        value: Q,
        onChange: B,
        onSubmit: G,
        onPaste: B,
        focus: !0,
        placeholder: "sk-ant… (Create a new key at https://console.anthropic.com/settings/keys)",
        mask: "*",
        columns: K.columns,
        cursorOffset: I,
        onChangeCursorOffset: W,
        showCursor: !0
    })), OD.default.createElement(T, {
        marginLeft: 3
    }, OD.default.createElement(C, {
        dimColor: !0
    }, "↑/↓ to select · Enter to continue")))
}
