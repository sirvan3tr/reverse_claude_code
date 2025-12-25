function kJ9() {
    let {
        goNext: A,
        goBack: Q,
        updateWizardData: B,
        goToStep: G
    } = qJ();
    return Ps.default.createElement(bI, {
        subtitle: "Creation method",
        footerText: Ps.default.createElement(uB, null, Ps.default.createElement(M0, {
            shortcut: "↑↓",
            action: "navigate"
        }), Ps.default.createElement(M0, {
            shortcut: "Enter",
            action: "select"
        }), Ps.default.createElement(M0, {
            shortcut: "Esc",
            action: "go back"
        }))
    }, Ps.default.createElement(T, {
        marginTop: 1
    }, Ps.default.createElement(x0, {
        key: "method-select",
        options: [{
            label: "Generate with Claude (recommended)",
            value: "generate"
        }, {
            label: "Manual configuration",
            value: "manual"
        }],
        onChange: (Y) => {
            let J = Y;
            if (B({
                    method: J,
                    wasGenerated: J === "generate"
                }), J === "generate") A();
            else G(3)
        },
        onCancel: () => Q()
    })))
}
