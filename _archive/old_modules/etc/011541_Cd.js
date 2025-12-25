async function Cd({
    messages: A,
    systemPrompt: Q,
    maxThinkingTokens: B,
    tools: G,
    signal: Z,
    options: Y
}) {
    let J;
    for await (let X of d00(A, async function* () {
        yield* coreApiCall(A, Q, B, G, Z, Y)
    })) if (X.type === "assistant") J = X;
    if (!J) throw Error("No assistant message found");
    return J
}
