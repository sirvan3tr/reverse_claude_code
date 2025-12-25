async function _yA(A, Q, B, G) {
    let Z = await Promise.all(A.map((Y) => HX1(Y, {
        getToolPermissionContext: Q,
        tools: A,
        agents: B?.activeAgents ?? [],
        model: G
    })));
    return await RyA([], Z) ?? 0
}
