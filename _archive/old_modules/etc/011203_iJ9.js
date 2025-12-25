function iJ9() {
    let {
        goNext: A,
        goBack: Q,
        updateWizardData: B,
        wizardData: G
    } = qJ(), [Z, Y] = uz.useState(G.whenToUse || ""), [J, X] = uz.useState(Z.length), [I, W] = uz.useState(null);
    return x1((V, H) => {
        if (H.escape) Q()
    }), uz.default.createElement(bI, {
        subtitle: "Description (tell Claude when to use this agent)",
        footerText: uz.default.createElement(uB, null, uz.default.createElement(M0, {
            shortcut: "Type",
            action: "enter text"
        }), uz.default.createElement(M0, {
            shortcut: "Enter",
            action: "continue"
        }), uz.default.createElement(M0, {
            shortcut: "Esc",
            action: "go back"
        }))
    }, uz.default.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, uz.default.createElement(C, null, "When should Claude use this agent?"), uz.default.createElement(T, {
        marginTop: 1
    }, uz.default.createElement(C6, {
        value: Z,
        onChange: Y,
        onSubmit: (V) => {
            let H = V.trim();
            if (!H) {
                W("Description is required");
                return
            }
            W(null), B({
                whenToUse: H
            }), A()
        },
        placeholder: "e.g., use this agent after you're done writing code...",
        columns: 80,
        cursorOffset: J,
        onChangeCursorOffset: X,
        focus: !0,
        showCursor: !0
    })), I && uz.default.createElement(T, {
        marginTop: 1
    }, uz.default.createElement(C, {
        color: "error"
    }, I))))
}
