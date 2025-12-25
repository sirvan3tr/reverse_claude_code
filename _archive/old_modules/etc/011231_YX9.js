function YX9({
    tools: A,
    existingAgents: Q,
    onComplete: B,
    onCancel: G
}) {
    return obA.default.createElement(zO0, {
        steps: [yJ9, kJ9, gJ9, () => obA.default.createElement(dJ9, {
            existingAgents: Q
        }), cJ9, iJ9, () => obA.default.createElement(oJ9, {
            tools: A
        }), sJ9, eJ9, () => obA.default.createElement(GX9, {
            tools: A,
            existingAgents: Q,
            onComplete: B
        })],
        initialData: {},
        onComplete: () => {},
        onCancel: G,
        title: "Create new agent",
        showStepCounter: !1
    })
}
