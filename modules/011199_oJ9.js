function oJ9({
    tools: A
}) {
    let {
        goNext: Q,
        goBack: B,
        updateWizardData: G,
        wizardData: Z
    } = qJ(), Y = (X) => {
        G({
            selectedTools: X
        }), Q()
    }, J = Z.selectedTools;
    return B6A.default.createElement(bI, {
        subtitle: "Select tools",
        footerText: B6A.default.createElement(uB, null, B6A.default.createElement(M0, {
            shortcut: "Enter",
            action: "toggle selection"
        }), B6A.default.createElement(M0, {
            shortcut: "↑↓",
            action: "navigate"
        }), B6A.default.createElement(M0, {
            shortcut: "Esc",
            action: "go back"
        }))
    }, B6A.default.createElement(cH1, {
        tools: A,
        initialTools: J,
        onComplete: Y,
        onCancel: B
    }))
}
