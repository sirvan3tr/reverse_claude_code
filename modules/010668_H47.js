function H47({
    appState: A,
    theme: Q,
    context: B
}) {
    return [{
        label: "Model",
        value: Q39(A.mainLoopModel)
    }, ...n89(A.mcp.clients, B.options.ideInstallationStatus, Q), ...a89(A.mcp.clients, Q), {
        label: "Memory",
        value: r8.createElement(c89, {
            context: B,
            flat: !0
        })
    }, ...i89(), ...r89()]
}
