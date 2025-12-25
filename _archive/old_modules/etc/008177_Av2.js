async function Av2(A, Q, B, G, Z, Y) {
    let J = {
        messages: A,
        systemPrompt: Q,
        userContext: B,
        systemContext: G,
        toolUseContext: Z,
        querySource: Y
    };
    for (let X of ey2) try {
        await X(J)
    } catch (I) {
        t(I instanceof Error ? I : Error(`Post-sampling hook failed: ${I}`))
    }
}
