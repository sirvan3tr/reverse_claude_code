function sJ9() {
    let {
        goNext: A,
        goBack: Q,
        updateWizardData: B,
        wizardData: G
    } = qJ(), Z = (Y) => {
        B({
            selectedModel: Y
        }), A()
    };
    return G6A.default.createElement(bI, {
        subtitle: "Select model",
        footerText: G6A.default.createElement(uB, null, G6A.default.createElement(M0, {
            shortcut: "↑↓",
            action: "navigate"
        }), G6A.default.createElement(M0, {
            shortcut: "Enter",
            action: "select"
        }), G6A.default.createElement(M0, {
            shortcut: "Esc",
            action: "go back"
        }))
    }, G6A.default.createElement(lH1, {
        initialModel: G.selectedModel,
        onComplete: Z,
        onCancel: Q
    }))
}
