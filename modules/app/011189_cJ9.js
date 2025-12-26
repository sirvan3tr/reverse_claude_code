function cJ9() {
    let {
        goNext: A,
        goBack: Q,
        updateWizardData: B,
        wizardData: G
    } = qJ(), [Z, Y] = GE.useState(G.systemPrompt || ""), [J, X] = GE.useState(Z.length), [I, W] = GE.useState(null);
    return x1((V, H) => {
        if (H.escape) Q()
    }), GE.default.createElement(bI, {
        subtitle: "System prompt",
        footerText: GE.default.createElement(uB, null, GE.default.createElement(M0, {
            shortcut: "Type",
            action: "enter text"
        }), GE.default.createElement(M0, {
            shortcut: "Enter",
            action: "continue"
        }), GE.default.createElement(M0, {
            shortcut: "Esc",
            action: "go back"
        }))
    }, GE.default.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, GE.default.createElement(C, null, "Enter the system prompt for your agent:"), GE.default.createElement(C, {
        dimColor: !0
    }, "Be comprehensive for best results"), GE.default.createElement(T, {
        marginTop: 1
    }, GE.default.createElement(C6, {
        value: Z,
        onChange: Y,
        onSubmit: () => {
            let V = Z.trim();
            if (!V) {
                W("System prompt is required");
                return
            }
            W(null), B({
                systemPrompt: V
            }), A()
        },
        placeholder: "You are a helpful code reviewer who...",
        columns: 80,
        cursorOffset: J,
        onChangeCursorOffset: X,
        focus: !0,
        showCursor: !0
    })), I && GE.default.createElement(T, {
        marginTop: 1
    }, GE.default.createElement(C, {
        color: "error"
    }, I))))
}
