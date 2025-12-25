function dJ9(A) {
    let {
        goNext: Q,
        goBack: B,
        updateWizardData: G,
        wizardData: Z
    } = qJ(), [Y, J] = gz.useState(Z.agentType || ""), [X, I] = gz.useState(null), [W, K] = gz.useState(Y.length);
    return x1((H, D) => {
        if (D.escape) B()
    }), gz.default.createElement(bI, {
        subtitle: "Agent type (identifier)",
        footerText: gz.default.createElement(uB, null, gz.default.createElement(M0, {
            shortcut: "Type",
            action: "enter text"
        }), gz.default.createElement(M0, {
            shortcut: "Enter",
            action: "continue"
        }), gz.default.createElement(M0, {
            shortcut: "Esc",
            action: "go back"
        }))
    }, gz.default.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, gz.default.createElement(C, null, "Enter a unique identifier for your agent:"), gz.default.createElement(T, {
        marginTop: 1
    }, gz.default.createElement(C6, {
        value: Y,
        onChange: J,
        onSubmit: (H) => {
            let D = H.trim(),
                F = qO0(D);
            if (F) {
                I(F);
                return
            }
            I(null), G({
                agentType: D
            }), Q()
        },
        placeholder: "e.g., code-reviewer, tech-lead, etc",
        columns: 60,
        cursorOffset: W,
        onChangeCursorOffset: K,
        focus: !0,
        showCursor: !0
    })), X && gz.default.createElement(T, {
        marginTop: 1
    }, gz.default.createElement(C, {
        color: "error"
    }, X))))
}
