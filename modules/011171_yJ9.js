function yJ9() {
    let {
        goNext: A,
        updateWizardData: Q,
        cancel: B
    } = qJ();
    return Ts.default.createElement(bI, {
        subtitle: "Choose location",
        footerText: Ts.default.createElement(uB, null, Ts.default.createElement(M0, {
            shortcut: "↑↓",
            action: "navigate"
        }), Ts.default.createElement(M0, {
            shortcut: "Enter",
            action: "select"
        }), Ts.default.createElement(M0, {
            shortcut: "Esc",
            action: "cancel"
        }))
    }, Ts.default.createElement(T, {
        marginTop: 1
    }, Ts.default.createElement(x0, {
        key: "location-select",
        options: [{
            label: "Project (.claude/agents/)",
            value: "projectSettings"
        }, {
            label: "Personal (~/.claude/agents/)",
            value: "userSettings"
        }],
        onChange: (Z) => {
            Q({
                location: Z
            }), A()
        },
        onCancel: () => B()
    })))
}
