function xZ7({
    environments: A,
    selectedEnvironment: Q,
    selectedEnvironmentSource: B,
    loadingState: G,
    onSelect: Z,
    onCancel: Y
}) {
    let J = B && B !== "localSettings" ? ` (from ${ci(B)} settings)` : "",
        X = f9.createElement(C, null, "Currently using: ", f9.createElement(C, {
            bold: !0
        }, Q.name), J);
    return f9.createElement(I6, {
        title: QfA,
        subtitle: X,
        onCancel: Y,
        hideInputGuide: !0
    }, f9.createElement(C, {
        dimColor: !0
    }, gO0), G === "updating" ? f9.createElement(fI9, {
        message: "Updating…"
    }) : f9.createElement(x0, {
        options: A.map((I) => ({
            label: f9.createElement(C, null, I.name, " ", f9.createElement(C, {
                dimColor: !0
            }, "(", I.environment_id, ")")),
            value: I.environment_id
        })),
        defaultValue: Q.environment_id,
        onChange: Z,
        onCancel: () => Z("cancel"),
        layout: "compact-vertical"
    }), f9.createElement(C, {
        dimColor: !0
    }, f9.createElement(uB, null, f9.createElement(M0, {
        shortcut: "Enter",
        action: "select"
    }), f9.createElement(M0, {
        shortcut: "Esc",
        action: "cancel"
    }))))
}
