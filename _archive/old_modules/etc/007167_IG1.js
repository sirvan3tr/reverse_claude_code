function IG1({
    agentId: A,
    description: Q,
    prompt: B,
    selectedAgent: G,
    setAppState: Z
}) {
    bu(A);
    let Y = r9(),
        J = {
            ...fm(A, "local_agent", Q),
            type: "local_agent",
            status: "running",
            agentId: A,
            prompt: B,
            selectedAgent: G,
            agentType: G.agentType ?? "general-purpose",
            abortController: Y,
            retrieved: !1,
            lastReportedToolCount: 0,
            lastReportedTokenCount: 0
        },
        X = B3(async () => {
            lKA(A, Z)
        });
    return J.unregisterCleanup = X, gm(J, Z), J
}
