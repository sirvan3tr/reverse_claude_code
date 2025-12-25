function eJ9() {
    let {
        goNext: A,
        goBack: Q,
        updateWizardData: B,
        wizardData: G
    } = qJ();
    x1((Y, J) => {
        if (J.escape) Q()
    });
    let Z = (Y) => {
        B({
            selectedColor: Y,
            finalAgent: {
                agentType: G.agentType,
                whenToUse: G.whenToUse,
                getSystemPrompt: () => G.systemPrompt,
                tools: G.selectedTools,
                ...G.selectedModel ? {
                    model: G.selectedModel
                } : {},
                ...Y ? {
                    color: Y
                } : {},
                source: G.location
            }
        }), A()
    };
    return Ss.default.createElement(bI, {
        subtitle: "Choose background color",
        footerText: Ss.default.createElement(uB, null, Ss.default.createElement(M0, {
            shortcut: "↑↓",
            action: "navigate"
        }), Ss.default.createElement(M0, {
            shortcut: "Enter",
            action: "select"
        }), Ss.default.createElement(M0, {
            shortcut: "Esc",
            action: "go back"
        }))
    }, Ss.default.createElement(T, {
        marginTop: 1
    }, Ss.default.createElement(iH1, {
        agentName: G.agentType || "agent",
        currentColor: "automatic",
        onConfirm: Z
    })))
}
